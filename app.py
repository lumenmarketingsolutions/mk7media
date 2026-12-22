import os
import json
import hashlib
import threading
import time
import uuid
import sqlite3
from datetime import datetime, timedelta
from functools import wraps
from flask import Flask, render_template, request, jsonify, session, redirect, url_for, Response

from agents.whatsapp_agent import agent as wa  # which profile is live: see ACTIVE_PROFILE in agents/whatsapp_agent/__init__.py
from agents.whatsapp_agent.profiles.fgc_agent_v1_00 import agent as fgc_wa
# FGC agent on Marykate's +961 79 018 107: a separate instance, FGC-ads-only gate.
from agents.whatsapp_agent.profiles.fgc_mk_number_v1_00 import agent as fgcmk_wa
from agents.whatsapp_agent.profiles.fgc_syria_v1_00 import agent as fgcsy_wa
from agents.whatsapp_agent.profiles.lumen_ai_agent_v1_00 import agent as lumenai_wa
from agents.whatsapp_observer import observer as wa_observer, config as observer_config  # no-reply attribution clients
from agents.whatsapp_observer.api import bp as observer_api_bp
app_observer_bp = observer_api_bp  # FGC number (coexistence); dormant until FGC_WHATSAPP_PHONE_NUMBER_ID is set
from agents.order_entry import fgc_orders  # Mary's WhatsApp -> Shopify order bot; dormant until FGC_ORDER_SENDERS is set

app = Flask(__name__)
app.register_blueprint(app_observer_bp)

# Session secret — set FLASK_SECRET_KEY in Railway. Random fallback for local dev only.
app.secret_key = os.environ.get("FLASK_SECRET_KEY", "dev-" + uuid.uuid4().hex)

# Session config — keep admin sessions usable across the mk7media subdomains
# (mk7media.com + whatsapp.mk7media.com) and durable on mobile browsers.
# On Railway we set the cookie domain to .mk7media.com so logging in on either
# host gives you a session valid on both, and mark sessions permanent with a
# 30-day lifetime so phone browsers can't aggressively expire them. Skipped
# locally so dev on 127.0.0.1 still works.
app.permanent_session_lifetime = timedelta(days=30)
if os.environ.get("RAILWAY_PROJECT_ID") or os.environ.get("RAILWAY_ENVIRONMENT"):
    app.config["SESSION_COOKIE_DOMAIN"] = ".mk7media.com"
    app.config["SESSION_COOKIE_SECURE"] = True
    app.config["SESSION_COOKIE_SAMESITE"] = "Lax"
    app.config["SESSION_COOKIE_HTTPONLY"] = True

# Admin login credentials. Override via Railway env vars. Two accounts are accepted
# so both Marykate (analytics) and Kendall (WhatsApp portal) can log in.
ADMIN_EMAIL = os.environ.get("ADMIN_EMAIL", "mary@mk7media.com")
ADMIN_PASSWORD = os.environ.get("ADMIN_PASSWORD", "Ghazarian123$$")
ADMIN_EMAIL_2 = os.environ.get("ADMIN_EMAIL_2", "kendall@lumenmarketing.co")
ADMIN_PASSWORD_2 = os.environ.get("ADMIN_PASSWORD_2", "Wifimoney420!")
_ADMIN_ACCOUNTS = {(ADMIN_EMAIL.strip().lower(), ADMIN_PASSWORD)}
if ADMIN_EMAIL_2 and ADMIN_PASSWORD_2:
    _ADMIN_ACCOUNTS.add((ADMIN_EMAIL_2.strip().lower(), ADMIN_PASSWORD_2))

# IPs to log but exclude from analytics averages (Kendall's phone, etc.)
ANALYTICS_IGNORE_IPS = {"209.127.238.130"}

# Local SQLite analytics store
ANALYTICS_DB = os.environ.get("ANALYTICS_DB_PATH", "mk7_analytics.db")

def _analytics_conn():
    conn = sqlite3.connect(ANALYTICS_DB)
    conn.row_factory = sqlite3.Row
    return conn

def _init_analytics_db():
    conn = _analytics_conn()
    conn.execute("""
        CREATE TABLE IF NOT EXISTS analytics_events (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            event_type TEXT NOT NULL,
            page_path TEXT NOT NULL,
            session_id TEXT,
            ip TEXT,
            user_agent TEXT,
            referrer TEXT,
            time_on_page INTEGER,
            button_source TEXT,
            event_metadata TEXT,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    """)
    conn.execute("CREATE INDEX IF NOT EXISTS idx_events_path_created ON analytics_events(page_path, created_at)")
    conn.execute("CREATE INDEX IF NOT EXISTS idx_events_session ON analytics_events(session_id)")
    conn.execute("CREATE INDEX IF NOT EXISTS idx_events_type ON analytics_events(event_type)")
    conn.commit()
    conn.close()

_init_analytics_db()


def admin_required(view):
    @wraps(view)
    def wrapper(*args, **kwargs):
        if not session.get("admin_logged_in"):
            # Save where they were trying to go so login bounces them back to it
            # (so a /admin/whatsapp?id=... deep-link from a WhatsApp ping survives).
            if request.method == "GET":
                session["next_url"] = request.full_path.rstrip("?")
            return redirect(url_for("admin_login"))
        return view(*args, **kwargs)
    return wrapper

# ── Config ──
RESEND_API_KEY = os.environ.get("RESEND_API_KEY", "")
NOTIFY_EMAIL = os.environ.get("NOTIFY_EMAIL", "marykatezarehghazarian@gmail.com")
NOTIFY_RECIPIENTS = [NOTIFY_EMAIL, "mary@mk7media.com", "kendall@lumenmarketing.co"]

# Meta Conversions API — DPSmgmt dataset
META_DATASET_ID = os.environ.get("META_DATASET_ID", "2251653638703742")
META_CAPI_ACCESS_TOKEN = os.environ.get("META_CAPI_ACCESS_TOKEN", "")
META_TEST_EVENT_CODE = os.environ.get("META_TEST_EVENT_CODE", "")  # optional, for Events Manager Test Events tab

# Meta Conversions API — Lumen Marketing dataset (used to fire a Lead event
# whenever a brand-new cold WhatsApp conversation starts on +1 623 512 6504,
# so the Lumen ad set driving /lumenlb can optimise on actual convo-starts).
# Inert until LUMEN_META_CAPI_TOKEN is set on the Railway service.
LUMEN_META_DATASET_ID = os.environ.get("LUMEN_META_DATASET_ID", "1119566303064711")
LUMEN_META_CAPI_TOKEN = os.environ.get("LUMEN_META_CAPI_TOKEN", "")
# Test event code is PER-DATASET in Events Manager, so the Lumen dataset needs
# its own. Pull this code from Events Manager → Lumen dataset → Test Events tab.
# Leave empty for production firing into the dataset's Overview.
LUMEN_META_TEST_EVENT_CODE = os.environ.get("LUMEN_META_TEST_EVENT_CODE", "")

# Payhip purchase webhook — secret comes from the "Paid" webhook config in Payhip dashboard
PAYHIP_WEBHOOK_SECRET = os.environ.get("PAYHIP_WEBHOOK_SECRET", "")

# Map Payhip product IDs to product display names + landing page URLs (used for richer Purchase events)
PAYHIP_PRODUCTS = {
    "J0xhM": {
        "name": "Land Your First 5 Ad Clients",
        "page": "https://mk7media.com/playbooks/land-5-clients",
    },
    "29jwK": {
        "name": "Double Your Clients in 30 Days",
        "page": "https://mk7media.com/playbooks/double-clients",
    },
}


def _hash(value):
    if not value:
        return None
    return hashlib.sha256(value.strip().lower().encode("utf-8")).hexdigest()


# Meta CAPI reserves these top-level keys in custom_data with strict types.
# Anything else gets nested into custom_properties so we never trip type validation.
_CAPI_STANDARD_KEYS = {
    "value", "currency", "content_name", "content_category", "content_ids",
    "contents", "content_type", "order_id", "predicted_ltv", "num_items",
    "search_string", "status", "delivery_category",
}


def _sanitize_custom_data(custom_data):
    """Coerce reserved Meta keys to valid types and bundle the rest under custom_properties."""
    if not custom_data:
        return {}
    clean = {}
    extras = {}
    for k, v in custom_data.items():
        if v is None or v == "":
            continue
        if k in _CAPI_STANDARD_KEYS:
            if k == "value":
                try:
                    clean["value"] = float(v)
                except (TypeError, ValueError):
                    continue  # drop invalid value rather than letting Meta reject the event
            elif k == "currency":
                s = str(v).strip().upper()
                if len(s) == 3 and s.isalpha():
                    clean["currency"] = s
            elif k == "num_items":
                try:
                    clean["num_items"] = int(v)
                except (TypeError, ValueError):
                    continue
            elif k in ("content_ids", "contents"):
                if isinstance(v, list):
                    clean[k] = v
            else:
                clean[k] = str(v)
        else:
            extras[k] = v
    if extras:
        clean["custom_properties"] = extras
    return clean


def _send_capi_event(event_name, event_id, user_data, custom_data=None, event_source_url=None,
                     dataset_id=None, access_token=None, test_event_code=None):
    """POST a server-side event to Meta Conversions API. Safe-fail: returns silently on any error.

    `dataset_id` + `access_token` override the module-level MK7 dataset (used so the
    WhatsApp webhook can fire Lead events into the Lumen dataset on cold-inbound convos).
    `test_event_code` overrides the module-level META_TEST_EVENT_CODE — Test Events
    codes are per-dataset in Meta Events Manager, so cross-dataset firing needs the
    matching code or no code at all (NOT the MK7 dataset's code on a Lumen event).
    Pass an explicit value (including "") to opt out of the module-level fallback."""
    dataset = dataset_id or META_DATASET_ID
    token = access_token or META_CAPI_ACCESS_TOKEN
    if not token or not dataset:
        return
    try:
        import requests as req
        ud = {}
        if user_data.get("email"):
            ud["em"] = [_hash(user_data["email"])]
        if user_data.get("phone"):
            digits = "".join(c for c in user_data["phone"] if c.isdigit())
            if digits:
                ud["ph"] = [_hash(digits)]
        if user_data.get("first_name"):
            ud["fn"] = [_hash(user_data["first_name"])]
        if user_data.get("last_name"):
            ud["ln"] = [_hash(user_data["last_name"])]
        if user_data.get("client_ip"):
            ud["client_ip_address"] = user_data["client_ip"]
        if user_data.get("client_ua"):
            ud["client_user_agent"] = user_data["client_ua"]
        if user_data.get("fbp"):
            ud["fbp"] = user_data["fbp"]
        if user_data.get("fbc"):
            ud["fbc"] = user_data["fbc"]

        event = {
            "event_name": event_name,
            "event_time": int(time.time()),
            "event_id": event_id,
            "action_source": "website",
            "user_data": ud,
        }
        if event_source_url:
            event["event_source_url"] = event_source_url
        cleaned = _sanitize_custom_data(custom_data)
        if cleaned:
            event["custom_data"] = cleaned

        payload = {"data": [event]}
        # If the caller passed test_event_code explicitly (incl. empty string) honour
        # that. Otherwise fall back to the module-level MK7 code.
        tec = test_event_code if test_event_code is not None else META_TEST_EVENT_CODE
        if tec:
            payload["test_event_code"] = tec

        url = f"https://graph.facebook.com/v19.0/{dataset}/events?access_token={token}"
        r = req.post(url, json=payload, timeout=5)
        if r.status_code >= 400:
            print(f"[capi] {event_name} failed {r.status_code}: {r.text[:300]}")
        else:
            print(f"[capi] {event_name} sent event_id={event_id}")
    except Exception as e:
        print(f"[capi] {event_name} exception: {e}")


def _client_ctx():
    """Pull IP/UA/cookies from the current request for CAPI user_data."""
    ip = request.headers.get("X-Forwarded-For", request.remote_addr or "").split(",")[0].strip()
    return {
        "client_ip": ip,
        "client_ua": request.headers.get("User-Agent", ""),
    }

# New marketing site (Next.js static export in site_build/). The old homepage is kept at
# templates/legacy_home_2026-11.html and git tag legacy-site-2026-11-13.
SITE_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "site_build")


_GZIP_TYPES = (".html", ".css", ".js", ".json", ".svg", ".txt", ".xml", ".webmanifest")


def _site_file(rel, status=200):
    from flask import send_from_directory
    # Text files of the marketing site are sent gzip-compressed when the browser accepts it (faster pages,
    # better Google page-experience). Only affects site_build/ files; bots, webhooks and proposals are untouched.
    full = os.path.join(SITE_DIR, rel)
    if rel.endswith(_GZIP_TYPES) and "gzip" in (request.headers.get("Accept-Encoding") or "") and os.path.isfile(full):
        import gzip, mimetypes
        with open(full, "rb") as f:
            data = f.read()
        if len(data) > 1024:
            body = gzip.compress(data, compresslevel=6)
            mime = mimetypes.guess_type(full)[0] or "application/octet-stream"
            if mime.startswith("text/") or mime in ("application/javascript", "application/json", "image/svg+xml", "application/xml"):
                mime += "; charset=utf-8" if "charset" not in mime and not mime.startswith("image/") else ""
            resp = app.response_class(body, status=status, mimetype=None, content_type=mime)
            resp.headers["Content-Encoding"] = "gzip"
            resp.headers["Vary"] = "Accept-Encoding"
            resp.headers["Cache-Control"] = "public, max-age=300" if rel.endswith(".html") else "public, max-age=86400"
            return resp
    resp = send_from_directory(SITE_DIR, rel)
    resp.status_code = status
    if rel.endswith(".html"):
        resp.headers["Cache-Control"] = "public, max-age=300"
    return resp


def _is_whatsapp_host():
    return (request.host or "").lower().split(":")[0].startswith("whatsapp.")


@app.route("/")
def home():
    # whatsapp.mk7media.com is the WhatsApp portal's front door — drop straight into it.
    if _is_whatsapp_host():
        return redirect(url_for("admin_whatsapp"))
    return _site_file("index.html")

@app.route("/saas0801")
def saas0801_proposal():
    return render_template("saas0801.html")


@app.route("/112026")
def proposal_112026():
    return render_template("proposal_112026.html")


# ---- Fixaligner landing page mockup + website review: /112026/landing/ (Nov 2026) ----
# Static files live in static/112026-landing/ (index.html, styles.css, app.js, images/, downloads/).
LANDING_112026_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "static", "112026-landing")

@app.route("/112026/landing")
def landing_112026_slash():
    return redirect("/112026/landing/", code=301)

@app.route("/112026/landing/")
@app.route("/112026/landing/<path:fname>")
def landing_112026(fname="index.html"):
    from flask import send_from_directory
    resp = send_from_directory(LANDING_112026_DIR, fname)
    resp.headers["X-Robots-Tag"] = "noindex, nofollow"
    return resp


# ---- Client onboarding: /112026/onboarding/<key> (clear aligner clinic, Nov 2026) ----
# Shared form state lives as JSON on the Railway volume; uploads sit next to it.
ONBOARD_KEY_112026 = "22f5014f"
ONBOARD_DIR = os.environ.get("ONBOARD_DIR") or ("/data/onboarding" if os.path.isdir("/data") else "onboarding_data")
_onboard_lock = threading.Lock()

def _onboard_paths():
    base = os.path.join(ONBOARD_DIR, "112026")
    os.makedirs(os.path.join(base, "files"), exist_ok=True)
    return base, os.path.join(base, "state.json"), os.path.join(base, "files")

def _onboard_load():
    _, sp, _ = _onboard_paths()
    try:
        with open(sp) as fh:
            return json.load(fh)
    except Exception:
        return {"data": {}, "updated": None}

def _onboard_save(st):
    _, sp, _ = _onboard_paths()
    tmp = sp + ".tmp"
    with open(tmp, "w") as fh:
        json.dump(st, fh, ensure_ascii=False, indent=1)
    os.replace(tmp, sp)

def _onboard_check(key):
    if key != ONBOARD_KEY_112026:
        from flask import abort
        abort(404)

@app.route("/112026/onboarding/<key>")
def onboarding_112026(key):
    _onboard_check(key)
    return render_template("onboarding_112026.html")

@app.route("/112026/onboarding/<key>/state", methods=["GET", "POST"])
def onboarding_112026_state(key):
    _onboard_check(key)
    with _onboard_lock:
        st = _onboard_load()
        if request.method == "POST":
            body = request.get_json(force=True, silent=True) or {}
            patch = body.get("patch") or {}
            if not isinstance(patch, dict):
                return jsonify({"error": "bad patch"}), 400
            for k, v in patch.items():
                if isinstance(k, str) and len(k) < 80 and not (isinstance(v, str) and len(v) > 20000):
                    st["data"][k] = v
            st["updated"] = datetime.utcnow().isoformat() + "Z"
            _onboard_save(st)
    return jsonify(st)

@app.route("/112026/onboarding/<key>/upload", methods=["POST"])
def onboarding_112026_upload(key):
    _onboard_check(key)
    from werkzeug.utils import secure_filename
    f = request.files.get("file")
    field = (request.form.get("field") or "").strip()
    if not f or not field or len(field) > 40 or not field.replace("_", "").isalnum():
        return jsonify({"error": "No file received"}), 400
    _, _, fdir = _onboard_paths()
    name = secure_filename(f.filename or "file") or "file"
    stored = f"{uuid.uuid4().hex[:8]}_{name}"
    path = os.path.join(fdir, stored)
    f.save(path)
    if os.path.getsize(path) > 200 * 1024 * 1024:
        os.remove(path)
        return jsonify({"error": "File is over 200 MB, use a Drive link"}), 400
    with _onboard_lock:
        st = _onboard_load()
        lst = st["data"].get(field) or []
        if not isinstance(lst, list):
            lst = []
        lst.append({"name": f.filename or name, "url": f"/112026/onboarding/{key}/file/{stored}", "size": os.path.getsize(path)})
        st["data"][field] = lst
        st["updated"] = datetime.utcnow().isoformat() + "Z"
        _onboard_save(st)
    return jsonify({"ok": True, "files": lst})

@app.route("/112026/onboarding/<key>/file/<path:fname>")
def onboarding_112026_file(key, fname):
    _onboard_check(key)
    from flask import send_from_directory
    _, _, fdir = _onboard_paths()
    return send_from_directory(fdir, fname)

def _onboard_fmt(v):
    if isinstance(v, list):
        return ", ".join(x.get("name", "") if isinstance(x, dict) else str(x) for x in v)
    if v is True:
        return "Done"
    if v in (False, None):
        return ""
    return str(v)

def _onboard_answers(data):
    """Flatten form data into {field: display text}, folding in 'send later' flags."""
    out = {}
    for k, v in data.items():
        if k.startswith("later_") or k.startswith("zz_"):
            continue
        t = _onboard_fmt(v)
        if data.get("later_" + k):
            t = f"{t} (will send later)" if t else "Will send later"
        if t:
            out[k] = t
    for k, v in data.items():
        if k.startswith("later_") and v and k[6:] not in out:
            out[k[6:]] = "Will send later"
    return out

@app.route("/112026/onboarding/<key>/submit", methods=["POST"])
def onboarding_112026_submit(key):
    _onboard_check(key)
    import html as _h
    body = request.get_json(force=True, silent=True) or {}
    by = str(body.get("by") or "").strip()[:80] or "Not given"
    labels = body.get("labels") if isinstance(body.get("labels"), dict) else {}
    base, _, _ = _onboard_paths()
    sdir = os.path.join(base, "submissions")
    os.makedirs(sdir, exist_ok=True)
    now = datetime.utcnow().isoformat() + "Z"
    with _onboard_lock:
        st = _onboard_load()
        subs = st.get("submissions") or []
        answers = _onboard_answers(st["data"])
        prev = {}
        if subs:
            try:
                with open(os.path.join(sdir, f"{subs[-1]['n']}.json")) as fh:
                    prev = json.load(fh).get("answers", {})
            except Exception:
                prev = {}
        n = (subs[-1]["n"] + 1) if subs else 1
        changes = []
        for k in list(answers.keys()) + [k for k in prev if k not in answers]:
            a, b = prev.get(k, ""), answers.get(k, "")
            if a != b:
                changes.append({"field": k, "before": a, "after": b})
        with open(os.path.join(sdir, f"{n}.json"), "w") as fh:
            json.dump({"n": n, "at": now, "by": by, "answers": answers, "changes": changes}, fh, ensure_ascii=False, indent=1)
        subs.append({"n": n, "at": now, "by": by, "changes": len(changes)})
        st["submissions"] = subs
        st["submitted"] = now
        _onboard_save(st)

    lab = lambda k: _h.escape(str(labels.get(k) or k))
    td = "padding:8px 14px 8px 0;vertical-align:top;border-bottom:1px solid #eee"
    if n == 1:
        change_html = ""
    elif changes:
        rows = "".join(f"<tr><td style='{td};color:#666'>{lab(c['field'])}</td><td style='{td};color:#999;white-space:pre-wrap'>{_h.escape(c['before']) or '(empty)'}</td><td style='{td};white-space:pre-wrap'>{_h.escape(c['after']) or '(removed)'}</td></tr>" for c in changes)
        change_html = f"<h3>What changed since submission #{n-1}</h3><table style='font-family:sans-serif;font-size:14px;border-collapse:collapse'><tr><th align='left'>Question</th><th align='left'>Before</th><th align='left'>Now</th></tr>{rows}</table>"
    else:
        change_html = f"<h3>No changes since submission #{n-1}</h3>"
    full = "".join(f"<tr><td style='{td};color:#666'>{lab(k)}</td><td style='{td};white-space:pre-wrap'>{_h.escape(v)}</td></tr>" for k, v in answers.items())
    link = f"https://mk7media.com/112026/onboarding/{key}"
    html_body = (f"<p>Submission #{n} from <strong>{_h.escape(by)}</strong>.</p><p><a href='{link}'>{link}</a></p>"
                 f"{change_html}<h3>All answers</h3><table style='font-family:sans-serif;font-size:14px;border-collapse:collapse'>{full}</table>")
    subject = (f"Onboarding submitted: clear aligner clinic" if n == 1
               else f"Onboarding resubmitted #{n}: {len(changes)} change{'s' if len(changes) != 1 else ''} ({by})")
    sent = False
    if RESEND_API_KEY:
        try:
            import requests as req
            r = req.post("https://api.resend.com/emails",
                headers={"Authorization": f"Bearer {RESEND_API_KEY}", "Content-Type": "application/json"},
                json={"from": "MK7 Media <notifications@lumenmarketing.co>", "to": ["kendall@lumenmarketing.co"],
                      "subject": subject, "html": html_body}, timeout=10)
            sent = r.status_code < 300
            if not sent:
                print(f"[email] Onboarding email rejected {r.status_code}: {r.text[:200]}")
        except Exception as e:
            print(f"[email] Onboarding email failed: {e}")
    return jsonify({"ok": True, "n": n, "changes": len(changes), "emailed": sent})

@app.route("/112026/onboarding/<key>/submissions")
def onboarding_112026_submissions(key):
    _onboard_check(key)
    base, _, _ = _onboard_paths()
    sdir = os.path.join(base, "submissions")
    out = []
    for s in (_onboard_load().get("submissions") or []):
        try:
            with open(os.path.join(sdir, f"{s['n']}.json")) as fh:
                out.append(json.load(fh))
        except Exception:
            out.append(s)
    return jsonify(out)


@app.route("/marlatabet")
def marlatabet_proposal():
    return render_template("marlatabet.html")


@app.route("/marlatabet/reel")
def marlatabet_reel():
    return render_template("marlatabet_reel.html")

@app.route("/webportfolio")
def webportfolio():
    return render_template("webportfolio.html")

def _whatsapp_digits(value):
    return "".join(c for c in (value or "") if c.isdigit())


# ── Website giveaway (/giveaway) ──
# One-week Lebanon giveaway: winner gets a free website + first month of ads.
# Every entry is kept (not just emailed) because the non-winners are the real
# list: MK follows up with each one after the draw with a runner-up offer.
GIVEAWAY_DRAW_ISO = "2026-11-06T18:00:00+02:00"  # Fri Nov 6, 6 PM Beirut
GIVEAWAY_DRAW_LABEL = "Friday, November 6 at 6 PM Beirut time"
GIVEAWAY_DRAW_SHORT = "Fri, Nov 6"

def _init_giveaway_db():
    conn = _analytics_conn()
    conn.execute("""
        CREATE TABLE IF NOT EXISTS giveaway_entries (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT,
            business TEXT,
            whatsapp TEXT,
            wa_digits TEXT UNIQUE,
            ip TEXT,
            user_agent TEXT,
            page_url TEXT,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    """)
    cols = {r[1] for r in conn.execute("PRAGMA table_info(giveaway_entries)")}
    if "ghl_opp_id" not in cols:
        conn.execute("ALTER TABLE giveaway_entries ADD COLUMN ghl_opp_id TEXT")
    conn.commit()
    conn.close()

_init_giveaway_db()

# Every entry also lands in MK7's GHL as a contact + an opportunity in the
# "MK7 Website Giveaway Leads" pipeline, stage New Entry. Inert until
# GHL_MK7_TOKEN (the MK7 sub-account Private Integration token) is set.
GHL_MK7_TOKEN = os.environ.get("GHL_MK7_TOKEN", "")
GHL_MK7_LOCATION = os.environ.get("GHL_MK7_LOCATION", "6b4I6ILHBVcWQYlmPj3i")
GIVEAWAY_GHL_PIPELINE = "q1z0HrE8MvK4AqBKtNWw"
GIVEAWAY_GHL_STAGE_NEW = "e13d2908-a7a2-4d03-add2-b4d82fed5725"

def _giveaway_to_ghl(entry_id, name, business, whatsapp):
    """Upsert the contact and open an opportunity at New Entry. Returns the opp id or None."""
    if not GHL_MK7_TOKEN:
        return None
    import requests as req
    base = "https://services.leadconnectorhq.com"
    headers = {"Authorization": f"Bearer {GHL_MK7_TOKEN}", "Version": "2021-07-28",
               "Content-Type": "application/json", "Accept": "application/json"}
    digits = _whatsapp_digits(whatsapp)
    parts = (name or "").split(" ", 1)
    try:
        r = req.post(f"{base}/contacts/upsert", headers=headers, timeout=15, json={
            "locationId": GHL_MK7_LOCATION,
            "firstName": parts[0],
            "lastName": parts[1] if len(parts) > 1 else "",
            "phone": f"+{digits}",
            "companyName": business,
            "source": "MK7 Website Giveaway",
            "tags": ["mk7 website giveaway"],
        })
        if r.status_code >= 400:
            print(f"[ghl] giveaway contact upsert failed {r.status_code}: {r.text[:300]}")
            return None
        contact_id = r.json()["contact"]["id"]
        r = req.post(f"{base}/opportunities/", headers=headers, timeout=15, json={
            "locationId": GHL_MK7_LOCATION,
            "pipelineId": GIVEAWAY_GHL_PIPELINE,
            "pipelineStageId": GIVEAWAY_GHL_STAGE_NEW,
            "contactId": contact_id,
            "name": f"{business} ({name})",
            "status": "open",
            "source": "MK7 Website Giveaway",
        })
        if r.status_code >= 400:
            # GHL allows one open opp per contact per pipeline; a repeat just means it's already there.
            print(f"[ghl] giveaway opportunity failed {r.status_code}: {r.text[:300]}")
            return None
        opp_id = r.json()["opportunity"]["id"]
        conn = _analytics_conn()
        conn.execute("UPDATE giveaway_entries SET ghl_opp_id = ? WHERE id = ?", (opp_id, entry_id))
        conn.commit()
        conn.close()
        print(f"[ghl] giveaway entry {entry_id} -> opp {opp_id}")
        return opp_id
    except Exception as e:
        print(f"[ghl] giveaway sync exception: {e}")
        return None

@app.route("/giveaway")
def giveaway_page():
    return render_template("giveaway.html", draw_iso=GIVEAWAY_DRAW_ISO, draw_label=GIVEAWAY_DRAW_LABEL, draw_short=GIVEAWAY_DRAW_SHORT)

@app.route("/giveaway/entered")
def giveaway_entered():
    return render_template("giveaway_entered.html", draw_iso=GIVEAWAY_DRAW_ISO, draw_label=GIVEAWAY_DRAW_LABEL,
                           first_name=(request.args.get("n") or "").strip()[:40])

def _build_giveaway_email(name, business, whatsapp, total):
    from html import escape
    from urllib.parse import quote
    wa_digits = _whatsapp_digits(whatsapp)
    first_name = (name or "there").split(" ", 1)[0]
    prefill = f"Hey {first_name}, MaryKate from MK7. You're in the website giveaway for {business or 'your business'}!"
    wa_url = f"https://wa.me/{wa_digits}?text={quote(prefill)}"
    row = '<tr><td style="padding: 8px 0; color: #888; width: 140px;">{}</td><td style="padding: 8px 0; color: #111; font-weight: 600;">{}</td></tr>'
    return (
        '<div style="font-family: sans-serif; max-width: 560px; margin: 0 auto; padding: 32px;">'
        '<h2 style="margin: 0 0 8px; color: #111;">New Giveaway Entry</h2>'
        f'<p style="margin: 0 0 24px; color: #888;">Entry #{total} · draw is {GIVEAWAY_DRAW_LABEL}</p>'
        '<table style="width: 100%; border-collapse: collapse;">'
        + row.format("Name", escape(name)) + row.format("Business", escape(business)) + row.format("WhatsApp", escape(whatsapp)) +
        '</table>'
        '<div style="margin-top: 28px; text-align: center;">'
        f'<a href="{wa_url}" style="display: inline-block; background: #25D366; color: #ffffff; text-decoration: none; padding: 14px 28px; border-radius: 10px; font-weight: 600; font-size: 15px;">Message on WhatsApp</a>'
        '</div>'
        '<p style="margin: 24px 0 0; color: #888; font-size: 12px; text-align: center;">All entries: mk7media.com/admin/giveaway</p>'
        '</div>'
    )

@app.route("/api/giveaway/enter", methods=["POST"])
def giveaway_enter():
    data = request.get_json(silent=True) or {}
    name = (data.get("name") or "").strip()[:120]
    business = (data.get("business") or "").strip()[:160]
    whatsapp = (data.get("whatsapp") or "").strip()[:32]
    wa_digits = _whatsapp_digits(whatsapp)

    if not name or not business or len(wa_digits) < 10:
        return jsonify({"error": "Name, business name and a full WhatsApp number are required"}), 400

    ctx = _client_ctx()
    conn = _analytics_conn()
    cur = conn.execute(
        "INSERT OR IGNORE INTO giveaway_entries (name, business, whatsapp, wa_digits, ip, user_agent, page_url) VALUES (?,?,?,?,?,?,?)",
        (name, business, whatsapp, wa_digits, ctx["client_ip"], ctx["client_ua"][:300], (data.get("page_url") or "")[:500]),
    )
    is_new = cur.rowcount == 1
    entry_id = cur.lastrowid
    conn.commit()
    total = conn.execute("SELECT COUNT(*) FROM giveaway_entries").fetchone()[0]
    conn.close()

    # A repeat entry from the same number is a no-op: no second email, no second Lead.
    if not is_new:
        return jsonify({"ok": True, "duplicate": True})

    if RESEND_API_KEY:
        try:
            import requests as req
            r = req.post("https://api.resend.com/emails",
                headers={"Authorization": f"Bearer {RESEND_API_KEY}", "Content-Type": "application/json"},
                json={"from": "MK7 Media <notifications@lumenmarketing.co>", "to": NOTIFY_RECIPIENTS,
                      "subject": f"Giveaway Entry #{total}: {name} ({business})",
                      "html": _build_giveaway_email(name, business, whatsapp, total)},
                timeout=10)
            if r.status_code >= 300:
                print(f"[email] Giveaway notification rejected {r.status_code}: {r.text[:200]}")
        except Exception as e:
            print(f"[email] Giveaway notification failed: {e}")

    threading.Thread(target=_giveaway_to_ghl, args=(entry_id, name, business, whatsapp), daemon=True).start()

    event_id = (data.get("event_id") or str(uuid.uuid4())).strip()
    parts = name.split(" ", 1)
    _send_capi_event(
        event_name="Lead",
        event_id=event_id,
        user_data={
            "phone": whatsapp,
            "first_name": parts[0],
            "last_name": parts[1] if len(parts) > 1 else "",
            "client_ip": ctx["client_ip"],
            "client_ua": ctx["client_ua"],
            "fbp": (data.get("fbp") or "").strip() or None,
            "fbc": (data.get("fbc") or "").strip() or None,
        },
        custom_data={"lead_source": "website_giveaway", "content_name": "Website giveaway entry"},
        event_source_url=data.get("page_url") or "https://mk7media.com/giveaway",
    )
    return jsonify({"ok": True})

@app.route("/admin/giveaway/sync-ghl")
@admin_required
def admin_giveaway_sync_ghl():
    """Push any entries that aren't in GHL yet (entries from before the token was set, or failed syncs)."""
    if not GHL_MK7_TOKEN:
        return jsonify({"error": "GHL_MK7_TOKEN not set"}), 503
    conn = _analytics_conn()
    rows = conn.execute("SELECT id, name, business, whatsapp FROM giveaway_entries WHERE ghl_opp_id IS NULL ORDER BY id").fetchall()
    conn.close()
    synced = [r["id"] for r in rows if _giveaway_to_ghl(r["id"], r["name"], r["business"], r["whatsapp"])]
    return jsonify({"pending": len(rows), "synced": len(synced), "failed": [r["id"] for r in rows if r["id"] not in synced]})

@app.route("/admin/giveaway")
@admin_required
def admin_giveaway():
    import csv, io
    conn = _analytics_conn()
    rows = conn.execute("SELECT id, created_at, name, business, whatsapp FROM giveaway_entries ORDER BY id").fetchall()
    conn.close()
    buf = io.StringIO()
    w = csv.writer(buf)
    w.writerow(["entry", "entered_at_utc", "name", "business", "whatsapp"])
    for r in rows:
        w.writerow([r["id"], r["created_at"], r["name"], r["business"], r["whatsapp"]])
    return Response(buf.getvalue(), mimetype="text/csv",
                    headers={"Content-Disposition": "attachment; filename=mk7-giveaway-entries.csv"})

@app.route("/admin/giveaway/stats")
@admin_required
def admin_giveaway_stats():
    """Giveaway funnel numbers as JSON, per Beirut day and in total: visits, form starts, submits, entries.
    Counts are unique sessions. ?since=YYYY-MM-DD (default: launch day)."""
    from urllib.parse import urlparse, parse_qs
    since = request.args.get("since") or "2026-10-30"
    day = "date(datetime(created_at, '+2 hours'))"  # Beirut, UTC+2 for the giveaway window
    conn = _analytics_conn()

    def sessions(where, *args):
        q = f"""SELECT {day} AS d, COUNT(DISTINCT session_id) AS n FROM analytics_events
                WHERE {day} >= ? AND {where} GROUP BY d"""
        return {r["d"]: r["n"] for r in conn.execute(q, (since, *args)).fetchall()}

    steps = {
        "page_views": sessions("event_type = 'pageview' AND page_path = 'mk7media.com/giveaway'"),
        "from_ads": sessions("event_type = 'pageview' AND page_path = 'mk7media.com/giveaway' AND event_metadata LIKE '%\"utm_source\": \"meta\"%'"),
        "form_starts": sessions("event_type = 'form_start' AND page_path = 'mk7media.com/giveaway'"),
        "submit_clicks": sessions("event_type = 'button_click' AND button_source = 'giveaway_submit'"),
        "thank_you_views": sessions("event_type = 'pageview' AND page_path = 'mk7media.com/giveaway/entered'"),
        "whatsapp_hello_clicks": sessions("event_type = 'button_click' AND button_source = 'giveaway_wa_hello'"),
    }
    entries = conn.execute(f"SELECT {day} AS d, page_url FROM giveaway_entries WHERE {day} >= ?", (since,)).fetchall()
    conn.close()
    steps["entries"] = {}
    by_creative = {}
    for e in entries:
        steps["entries"][e["d"]] = steps["entries"].get(e["d"], 0) + 1
        qs = parse_qs(urlparse(e["page_url"] or "").query)
        key = (qs.get("utm_content") or ["not from an ad"])[0]
        by_creative[key] = by_creative.get(key, 0) + 1

    days = sorted({d for s in steps.values() for d in s})
    totals = {k: sum(v.values()) for k, v in steps.items()}
    return jsonify({
        "since": since,
        "totals": totals,
        "by_day": [{"day": d, **{k: v.get(d, 0) for k, v in steps.items()}} for d in days],
        "entries_by_creative": dict(sorted(by_creative.items(), key=lambda kv: -kv[1])),
        "note": "Unique sessions per step. Entries are new WhatsApp numbers only (repeats are ignored).",
    })

def _build_inquiry_email(name, whatsapp, website, email="", business="", service_type="", goals="", enrichment=False):
    """Lead notification in the new MK7 brand: dark, roomy, one column, nothing cluttered."""
    from html import escape
    from urllib.parse import quote

    font = "'Inter Tight','Inter','Helvetica Neue',Helvetica,Arial,sans-serif"
    wa_digits = _whatsapp_digits(whatsapp)
    first_name = (name or "there").split(" ", 1)[0]

    rows = [
        ("WhatsApp", whatsapp),
        ("Email", email),
        ("Business", business or website),
        ("Needs help with", service_type),
        ("Six month goal", goals),
    ]
    rows_html = "".join(
        '<tr><td style="padding:18px 0;border-top:1px solid #222228;">'
        f'<div style="font-family:{font};font-size:12px;line-height:16px;color:#8D8D96;">{escape(label)}</div>'
        f'<div style="font-family:{font};font-size:16px;line-height:24px;color:#F2F2F3;margin-top:4px;">{escape(str(value))}</div>'
        '</td></tr>'
        for label, value in rows if value
    )

    button = ""
    if wa_digits:
        prefill = f"Hey {first_name}, MaryKate from MK7. Quick one: are you running ads now or starting fresh?"
        wa_url = f"https://wa.me/{wa_digits}?text={quote(prefill)}"
        button = (
            '<tr><td style="padding-top:32px;">'
            f'<a href="{wa_url}" style="display:inline-block;background:#F2F2F3;color:#09090B;text-decoration:none;'
            f'font-family:{font};font-size:15px;font-weight:600;padding:14px 28px;border-radius:999px;">Reply on WhatsApp</a>'
            f'<div style="font-family:{font};font-size:12px;color:#5C5C66;margin-top:12px;">Opens a chat with {escape(first_name)}, message ready to send.</div>'
            '</td></tr>'
        )

    tag = "Lead details" if enrichment else "New lead"
    line = "Added what they need and where they want to be." if enrichment else "Wants a free strategy call. Reach out on WhatsApp."

    return (
        '<!doctype html><html><body style="margin:0;padding:0;background:#09090B;">'
        '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#09090B;">'
        '<tr><td align="center" style="padding:40px 16px;">'
        '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;">'
        f'<tr><td style="font-family:{font};font-size:22px;font-weight:800;letter-spacing:-1px;color:#F2F2F3;padding-bottom:28px;">'
        'MK<span style="color:#B9A7FF;">7</span></td></tr>'
        '<tr><td style="background:#111114;border:1px solid #222228;border-radius:12px;padding:36px 32px;">'
        '<table role="presentation" width="100%" cellpadding="0" cellspacing="0">'
        f'<tr><td style="font-family:{font};font-size:13px;color:#B9A7FF;">{tag}</td></tr>'
        f'<tr><td style="font-family:{font};font-size:30px;line-height:36px;font-weight:700;letter-spacing:-1px;color:#F2F2F3;padding-top:8px;">{escape(name or "Someone")}</td></tr>'
        f'<tr><td style="font-family:{font};font-size:15px;line-height:22px;color:#8D8D96;padding:8px 0 24px;">{line}</td></tr>'
        f'{rows_html}'
        f'{button}'
        '</table></td></tr>'
        f'<tr><td style="font-family:{font};font-size:12px;color:#5C5C66;padding-top:24px;text-align:center;">From mk7media.com · Beirut, Lebanon</td></tr>'
        '</table></td></tr></table></body></html>'
    )

@app.route("/api/inquiry", methods=["POST"])
def inquiry():
    data = request.get_json()
    name = data.get("name", "").strip()
    email = data.get("email", "").strip()
    whatsapp = data.get("whatsapp", "").strip()
    business = data.get("business", "").strip()
    website = data.get("website", "").strip()
    service_type = data.get("service_type", "").strip()
    budget = data.get("budget", "").strip()
    goals = data.get("goals", "").strip()

    # Min 10 digits guarantees an international number with a country code.
    # An 8-digit Lebanon local sneaking through here is what caused the
    # "can't message the lead" bug — frontend now forces a country code,
    # backend enforces it as a second line of defense.
    if not name or len(_whatsapp_digits(whatsapp)) < 10:
        return jsonify({"error": "Name and a full WhatsApp number with country code are required"}), 400

    # Two-stage capture: step 1 sends a "new inquiry" email + fires Lead CAPI;
    # step 5 sends an "enrichment" email with the qualifying answers and skips the CAPI re-fire.
    is_enrichment = bool(data.get("is_enrichment"))

    # Send notification email
    if RESEND_API_KEY:
        try:
            import resend
            resend.api_key = RESEND_API_KEY
            subject_prefix = "Lead details" if is_enrichment else "New lead"
            resend.Emails.send({
                "from": "MK7 Media <notifications@lumenmarketing.co>",
                "to": NOTIFY_RECIPIENTS,
                "subject": f"{subject_prefix}: {name}" + (f" · {service_type}" if service_type else ""),
                "html": _build_inquiry_email(name, whatsapp, website, email=email, business=business,
                                             service_type=service_type, goals=goals, enrichment=is_enrichment)
            })
        except Exception as e:
            print(f"[email] Failed to send notification: {e}")

    # On enrichment, return early without re-firing the CAPI Lead event
    if is_enrichment:
        return jsonify({"ok": True, "stage": "enrichment"})

    # Meta CAPI — Lead event (deduped against browser Pixel via event_id)
    event_id = (data.get("event_id") or str(uuid.uuid4())).strip()
    parts = name.split(" ", 1)
    first_name = parts[0] if parts else ""
    last_name = parts[1] if len(parts) > 1 else ""
    ctx = _client_ctx()
    _send_capi_event(
        event_name="Lead",
        event_id=event_id,
        user_data={
            "email": email,
            "phone": whatsapp,
            "first_name": first_name,
            "last_name": last_name,
            "client_ip": ctx["client_ip"],
            "client_ua": ctx["client_ua"],
            "fbp": (data.get("fbp") or "").strip() or None,
            "fbc": (data.get("fbc") or "").strip() or None,
        },
        custom_data={
            "lead_source": "homepage_quiz",
            "service_type": service_type,
            "budget": budget,
            "content_name": "MK7 Media inquiry",
        },
        event_source_url=data.get("page_url") or "https://mk7media.com/",
    )

    return jsonify({"ok": True})


# Lightweight CAPI passthrough for funnel-stage events fired before the form
# submit (ViewContent on form-in-viewport, InitiateCheckout on first
# qualifier tap). Each event is deduped with the browser Pixel via the
# shared event_id sent from the client. Kept narrow on purpose — only the
# specific events we want feeding the algorithm are allowed.
_ALLOWED_FUNNEL_EVENTS = {"ViewContent", "InitiateCheckout"}

@app.route("/api/event", methods=["POST"])
def fire_funnel_event():
    data = request.get_json(silent=True) or {}
    event_name = (data.get("event_name") or "").strip()
    if event_name not in _ALLOWED_FUNNEL_EVENTS:
        return jsonify({"error": "unsupported event"}), 400

    event_id = (data.get("event_id") or str(uuid.uuid4())).strip()
    ctx = _client_ctx()
    _send_capi_event(
        event_name=event_name,
        event_id=event_id,
        user_data={
            "client_ip": ctx["client_ip"],
            "client_ua": ctx["client_ua"],
            "fbp": (data.get("fbp") or "").strip() or None,
            "fbc": (data.get("fbc") or "").strip() or None,
        },
        custom_data={
            "content_name": (data.get("content_name") or "").strip() or "MK7 Media inquiry form",
            "lead_source": (data.get("lead_source") or "homepage_inquiry").strip(),
        },
        event_source_url=data.get("page_url") or "https://mk7media.com/",
    )
    return jsonify({"ok": True})


@app.route("/playbooks")
def playbooks_catalog():
    return render_template("playbooks_catalog.html")


@app.route("/playbooks/land-5-clients")
def playbook_land_5():
    return render_template("playbook_land_5.html")


@app.route("/playbooks/double-clients")
def playbook_double_clients():
    return render_template("playbook_double_clients.html")


@app.route("/api/playbook-waitlist", methods=["POST"])
def playbook_waitlist():
    """Capture emails for coming-soon Vol 03/04 playbooks. Notifies team via Resend, fires CAPI Lead."""
    data = request.get_json(silent=True) or {}
    email = (data.get("email") or "").strip()
    product_id = (data.get("product_id") or "").strip()
    page_url = (data.get("page_url") or "").strip()

    if not email or "@" not in email:
        return jsonify({"error": "Valid email required"}), 400

    # Send notification email
    if RESEND_API_KEY:
        try:
            import resend
            resend.api_key = RESEND_API_KEY
            resend.Emails.send({
                "from": "MK7 Media <notifications@lumenmarketing.co>",
                "to": NOTIFY_RECIPIENTS,
                "subject": f"Playbook waitlist: {product_id}",
                "html": (
                    f'<div style="font-family:Inter,sans-serif;color:#1a1a1a;padding:20px;">'
                    f'<h2 style="margin:0 0 16px;">New Playbook Waitlist Signup</h2>'
                    f'<p><strong>Email:</strong> {email}</p>'
                    f'<p><strong>Product:</strong> {product_id}</p>'
                    f'<p><strong>Source:</strong> {page_url}</p>'
                    f'</div>'
                )
            })
        except Exception as e:
            print(f"[email] Waitlist notification failed: {e}")

    # CAPI Lead event
    event_id = (data.get("event_id") or str(uuid.uuid4())).strip()
    ctx = _client_ctx()
    _send_capi_event(
        event_name="Lead",
        event_id=event_id,
        user_data={
            "email": email,
            "client_ip": ctx["client_ip"],
            "client_ua": ctx["client_ua"],
            "fbp": (data.get("fbp") or "").strip() or None,
            "fbc": (data.get("fbc") or "").strip() or None,
        },
        custom_data={
            "lead_source": "playbook_waitlist",
            "content_name": f"Waitlist: {product_id}",
        },
        event_source_url=page_url or "https://mk7media.com/playbooks",
    )

    return jsonify({"ok": True})


@app.route("/grow")
@app.route("/grow/<market>")
def grow_page(market=None):
    valid = {"lb": "Lebanon", "gcc": "GCC"}
    if market not in valid:
        market = "lb"
    return render_template("grow.html", market=market, market_name=valid[market])


@app.route("/api/grow/lead", methods=["POST"])
def grow_lead_submit():
    data = request.get_json() or {}
    whatsapp = (data.get("whatsapp") or "").strip()
    name = (data.get("name") or "").strip()
    business = (data.get("business") or "").strip()
    need = (data.get("need") or "").strip()
    source_page = (data.get("source_page") or "").strip()
    market = (data.get("market") or "").strip()

    # Min 10 digits = country code + reasonable national number
    if len(_whatsapp_digits(whatsapp)) < 10:
        return jsonify({"error": "Valid WhatsApp number with country code is required"}), 400

    market_labels = {"lb": "Lebanon", "gcc": "GCC/Dubai", "": "Unknown"}
    ml = market_labels.get(market, market)
    subject = f"New Lead from Grow Page ({ml})"
    body = (
        '<div style="font-family:Inter,sans-serif;color:#1a1a1a;padding:20px;">'
        f'<h2 style="margin:0 0 16px;">New Lead — {ml}</h2>'
        f'<p><strong>WhatsApp:</strong> {whatsapp}</p>'
        f'<p><strong>Name:</strong> {name or "Not provided"}</p>'
        f'<p><strong>Business:</strong> {business or "Not provided"}</p>'
        f'<p><strong>Need:</strong> {need or "Not provided"}</p>'
        f'<p><strong>Source:</strong> {source_page}</p>'
        '</div>'
    )

    if RESEND_API_KEY:
        try:
            import requests as req
            for email in NOTIFY_RECIPIENTS:
                req.post("https://api.resend.com/emails",
                    headers={"Authorization": f"Bearer {RESEND_API_KEY}", "Content-Type": "application/json"},
                    json={"from": "MK7 Media <notifications@lumenmarketing.co>", "to": [email], "subject": subject, "html": body})
        except Exception as e:
            print(f"[email] Failed: {e}")

    # Meta CAPI — only fire Lead on full submit (not on the partial whatsapp blur capture)
    is_full_submit = bool(name)
    if is_full_submit:
        event_id = (data.get("event_id") or str(uuid.uuid4())).strip()
        parts = name.split(" ", 1)
        first_name = parts[0] if parts else ""
        last_name = parts[1] if len(parts) > 1 else ""
        ctx = _client_ctx()
        _send_capi_event(
            event_name="Lead",
            event_id=event_id,
            user_data={
                "phone": whatsapp,
                "first_name": first_name,
                "last_name": last_name,
                "client_ip": ctx["client_ip"],
                "client_ua": ctx["client_ua"],
                "fbp": (data.get("fbp") or "").strip() or None,
                "fbc": (data.get("fbc") or "").strip() or None,
            },
            custom_data={
                "lead_source": "grow_page",
                "market": ml,
                "need": need,
                "content_name": f"Grow page lead — {ml}",
            },
            event_source_url=data.get("page_url") or f"https://mk7media.com{source_page}",
        )

    return jsonify({"ok": True})


@app.route("/api/payhip-webhook", methods=["POST"])
def payhip_webhook():
    """Receive Payhip purchase webhooks and fire Meta CAPI Purchase events server-side.

    Payhip sends form-encoded POST data with a `signature` field that's the SHA1 HMAC
    of the body (excluding the signature itself), keyed by the webhook secret.
    Reference: https://payhip.com/docs/webhook
    """
    import hmac

    raw_body = request.get_data(as_text=True) or ""
    print(f"[payhip] webhook received, body length={len(raw_body)}")

    # Payhip sends form-encoded by default. We'll also accept JSON if they ever change it.
    payload = {}
    if request.content_type and "application/json" in request.content_type:
        payload = request.get_json(silent=True) or {}
    else:
        payload = request.form.to_dict()

    event_type = (payload.get("type") or payload.get("event") or "").lower()
    signature_in = payload.get("signature") or request.headers.get("X-Payhip-Signature", "")

    # Verify signature when a secret is configured. SHA1 HMAC of the body without the signature param.
    if PAYHIP_WEBHOOK_SECRET:
        try:
            # Build the canonical body Payhip signed: same body but without the `signature=...` field
            if request.content_type and "application/json" in request.content_type:
                # JSON path: hash the body that omits the signature key
                pl_no_sig = {k: v for k, v in payload.items() if k != "signature"}
                canonical = json.dumps(pl_no_sig, separators=(",", ":"), sort_keys=True)
            else:
                # Form path: rebuild query string without the signature param, in original order
                from urllib.parse import urlencode
                pairs = [(k, v) for k, v in request.form.items(multi=True) if k != "signature"]
                canonical = urlencode(pairs)

            expected_sha1 = hmac.new(
                PAYHIP_WEBHOOK_SECRET.encode("utf-8"),
                canonical.encode("utf-8"),
                hashlib.sha1,
            ).hexdigest()
            expected_sha256 = hmac.new(
                PAYHIP_WEBHOOK_SECRET.encode("utf-8"),
                canonical.encode("utf-8"),
                hashlib.sha256,
            ).hexdigest()

            if signature_in not in (expected_sha1, expected_sha256):
                print(f"[payhip] signature mismatch (got {signature_in[:12]}..., expected SHA1 {expected_sha1[:12]}... or SHA256 {expected_sha256[:12]}...)")
                # Don't 401 in production yet — Payhip might use a slightly different canonicalization.
                # Log it but accept the event so we don't lose conversions while we tune the verifier.
                # Once we confirm the canonical form matches, flip this to a 401.
        except Exception as e:
            print(f"[payhip] signature verify exception: {e}")

    # Only fire Purchase on the paid event. Refund/dispute logic can come later.
    if event_type not in ("paid", "purchase", "sale"):
        print(f"[payhip] ignoring event type='{event_type}'")
        return jsonify({"ok": True, "ignored": event_type})

    # Pull what we need to construct the Purchase event
    product_id = (payload.get("product_link") or payload.get("product_id") or payload.get("items_link") or "").strip()
    # Payhip sometimes sends the full URL in product_link — extract the trailing slug
    if "/" in product_id:
        product_id = product_id.rstrip("/").split("/")[-1]

    customer_email = (payload.get("email") or payload.get("customer_email") or "").strip()
    customer_name = (payload.get("name") or payload.get("customer_name") or "").strip()
    parts = customer_name.split(" ", 1)
    first_name = parts[0] if parts else ""
    last_name = parts[1] if len(parts) > 1 else ""

    # Payhip sends amounts in the smallest currency unit (cents for USD).
    # A $5.00 sale arrives as 500 in `price`/`amount`/`total`. Divide by 100 to get dollars.
    try:
        raw_amount = float(payload.get("price") or payload.get("amount") or payload.get("total") or 0)
    except (TypeError, ValueError):
        raw_amount = 0.0
    amount = raw_amount / 100.0
    currency = (payload.get("currency") or "USD").upper()
    print(f"[payhip] sale parsed: product={product_id} amount=${amount:.2f} {currency} email={customer_email}")
    transaction_id = (payload.get("transaction_id") or payload.get("order_id") or payload.get("id") or str(uuid.uuid4())).strip()

    product_meta = PAYHIP_PRODUCTS.get(product_id, {})
    product_name = product_meta.get("name") or payload.get("product_name") or "MK7 Media Playbook"
    page_url = product_meta.get("page") or "https://mk7media.com/playbooks"

    # Server-side Purchase event. event_id matches Payhip's transaction_id so any future browser
    # Purchase event we add (e.g. from the post-purchase thank-you page) will dedupe against this.
    _send_capi_event(
        event_name="Purchase",
        event_id=transaction_id,
        user_data={
            "email": customer_email,
            "first_name": first_name,
            "last_name": last_name,
            # No fbp/fbc available server-to-server; email match handles attribution.
        },
        custom_data={
            "value": amount,
            "currency": currency,
            "content_name": product_name,
            "content_ids": [product_id] if product_id else [],
            "content_type": "product",
            "order_id": transaction_id,
            "num_items": 1,
        },
        event_source_url=page_url,
    )

    # Notify the team via email. Useful both for live sales and for spotting silent failures.
    if RESEND_API_KEY and customer_email:
        try:
            import resend
            resend.api_key = RESEND_API_KEY
            resend.Emails.send({
                "from": "MK7 Media <notifications@lumenmarketing.co>",
                "to": NOTIFY_RECIPIENTS,
                "subject": f"Sale: {product_name} (${amount:.2f}) — {customer_email}",
                "html": (
                    f'<div style="font-family:Inter,sans-serif;color:#1a1a1a;padding:20px;">'
                    f'<h2 style="margin:0 0 16px;">New Playbook Sale</h2>'
                    f'<p><strong>Product:</strong> {product_name}</p>'
                    f'<p><strong>Customer:</strong> {customer_name or customer_email}</p>'
                    f'<p><strong>Email:</strong> {customer_email}</p>'
                    f'<p><strong>Amount:</strong> ${amount:.2f} {currency}</p>'
                    f'<p><strong>Transaction:</strong> {transaction_id}</p>'
                    f'</div>'
                )
            })
        except Exception as e:
            print(f"[email] Sale notification failed: {e}")

    return jsonify({"ok": True, "event_id": transaction_id})


@app.route("/api/track", methods=["POST"])
def track_event():
    """Generic engagement tracker: forwards browser-side events to Meta CAPI for dedup + iOS/blocker resilience."""
    data = request.get_json(silent=True) or {}
    event_name = (data.get("event_name") or "").strip()
    if not event_name:
        return jsonify({"ok": False, "error": "missing event_name"}), 400
    event_id = (data.get("event_id") or str(uuid.uuid4())).strip()
    ctx = _client_ctx()
    _send_capi_event(
        event_name=event_name,
        event_id=event_id,
        user_data={
            "client_ip": ctx["client_ip"],
            "client_ua": ctx["client_ua"],
            "fbp": (data.get("fbp") or "").strip() or None,
            "fbc": (data.get("fbc") or "").strip() or None,
        },
        custom_data=data.get("custom_data") or {},
        event_source_url=data.get("page_url") or "https://mk7media.com/",
    )
    return jsonify({"ok": True})


@app.route("/api/admin-track", methods=["POST"])
def admin_track():
    """Local analytics ingestion. Stores pageview / time_on_page / button_click events to SQLite."""
    data = request.get_json(silent=True) or {}
    event_type = (data.get("event_type") or "").strip()
    page_path = (data.get("page_path") or request.headers.get("Referer", "")).strip()
    session_id = (data.get("session_id") or "").strip()
    referrer = (data.get("referrer") or "").strip()

    if not event_type or event_type not in ("pageview", "time_on_page", "button_click", "form_start"):
        return jsonify({"ok": False, "error": "invalid event_type"}), 400

    ip = request.headers.get("X-Forwarded-For", request.remote_addr or "").split(",")[0].strip()
    ua = request.headers.get("User-Agent", "")[:500]

    time_on_page = data.get("time_on_page")
    if time_on_page is not None:
        try:
            time_on_page = int(time_on_page)
        except (TypeError, ValueError):
            time_on_page = None

    button_source = (data.get("button_source") or "").strip() or None
    metadata = data.get("metadata")
    metadata_json = json.dumps(metadata) if metadata else None

    try:
        conn = _analytics_conn()
        conn.execute(
            """INSERT INTO analytics_events
               (event_type, page_path, session_id, ip, user_agent, referrer, time_on_page, button_source, event_metadata)
               VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)""",
            (event_type, page_path, session_id, ip, ua, referrer, time_on_page, button_source, metadata_json)
        )
        conn.commit()
        conn.close()
    except Exception as e:
        print(f"[admin-track] insert failed: {e}")
        return jsonify({"ok": False}), 500

    return jsonify({"ok": True})


@app.route("/admin/login", methods=["GET", "POST"])
def admin_login():
    error = None
    if request.method == "POST":
        email = (request.form.get("email") or "").strip().lower()
        password = (request.form.get("password") or "").strip()
        ok = (email, password) in _ADMIN_ACCOUNTS
        print(f"[admin-login] attempt: ok={ok} email_known={any(e == email for e, _ in _ADMIN_ACCOUNTS)} "
              f"submitted_email_len={len(email)} submitted_pw_len={len(password)}")
        if ok:
            session["admin_logged_in"] = True
            session["admin_email"] = email
            session.permanent = True  # 30-day lifetime per app.permanent_session_lifetime
            # If they were trying to reach a specific page (e.g. a WhatsApp ping's
            # /admin/whatsapp?id=... deep-link), honour that.
            next_url = session.pop("next_url", None)
            if next_url and next_url.startswith("/") and not next_url.startswith("//"):
                return redirect(next_url)
            # Otherwise: WhatsApp subdomain -> portal; otherwise analytics dashboard.
            return redirect(url_for("admin_whatsapp" if _is_whatsapp_host() else "admin_dashboard"))
        error = "Wrong email or password."
    return render_template("admin_login.html", error=error)


@app.route("/admin/logout")
def admin_logout():
    session.clear()
    return redirect(url_for("admin_login"))


@app.route("/admin")
@admin_required
def admin_dashboard():
    """Analytics dashboard. Shows page views, time on page, button clicks, and recent visits."""
    page_filter = request.args.get("page", "").strip()
    days = int(request.args.get("days", "7"))
    days = max(1, min(days, 90))

    since = (datetime.utcnow() - timedelta(days=days)).strftime("%Y-%m-%d %H:%M:%S")
    ignore_ip_placeholders = ",".join("?" * len(ANALYTICS_IGNORE_IPS)) or "''"
    ignore_ip_list = list(ANALYTICS_IGNORE_IPS)

    conn = _analytics_conn()

    # Pages summary (counts and avg time on page; excludes ignore-IPs from avg only)
    page_rows = conn.execute(f"""
        SELECT
            page_path,
            COUNT(CASE WHEN event_type = 'pageview' THEN 1 END) as views,
            COUNT(CASE WHEN event_type = 'pageview' AND ip NOT IN ({ignore_ip_placeholders}) THEN 1 END) as views_clean,
            COUNT(CASE WHEN event_type = 'button_click' THEN 1 END) as clicks,
            ROUND(AVG(CASE WHEN event_type = 'time_on_page' AND ip NOT IN ({ignore_ip_placeholders}) THEN time_on_page END), 1) as avg_seconds,
            COUNT(DISTINCT session_id) as sessions
        FROM analytics_events
        WHERE created_at >= ?
        GROUP BY page_path
        ORDER BY views DESC
    """, ignore_ip_list + ignore_ip_list + [since]).fetchall()

    # Button click breakdown (by source)
    where_page = "AND page_path = ?" if page_filter else ""
    button_params = [since] + ([page_filter] if page_filter else [])
    button_rows = conn.execute(f"""
        SELECT button_source, COUNT(*) as clicks
        FROM analytics_events
        WHERE event_type = 'button_click' AND created_at >= ? {where_page}
        GROUP BY button_source
        ORDER BY clicks DESC
    """, button_params).fetchall()

    # Recent sessions (one row per session, with key metrics)
    session_params = [since] + ([page_filter] if page_filter else [])
    recent_rows = conn.execute(f"""
        SELECT
            session_id,
            MAX(page_path) as page_path,
            MAX(ip) as ip,
            MAX(user_agent) as user_agent,
            MAX(referrer) as referrer,
            MIN(created_at) as visited_at,
            MAX(time_on_page) as time_on_page,
            COUNT(CASE WHEN event_type = 'button_click' THEN 1 END) as clicks
        FROM analytics_events
        WHERE created_at >= ? AND session_id != '' {where_page}
        GROUP BY session_id
        ORDER BY visited_at DESC
        LIMIT 100
    """, session_params).fetchall()

    # Top-line totals (clean = excludes ignore IPs)
    totals_row = conn.execute(f"""
        SELECT
            COUNT(CASE WHEN event_type = 'pageview' AND ip NOT IN ({ignore_ip_placeholders}) THEN 1 END) as views,
            COUNT(CASE WHEN event_type = 'button_click' AND ip NOT IN ({ignore_ip_placeholders}) THEN 1 END) as clicks,
            COUNT(DISTINCT CASE WHEN ip NOT IN ({ignore_ip_placeholders}) THEN session_id END) as sessions,
            ROUND(AVG(CASE WHEN event_type = 'time_on_page' AND ip NOT IN ({ignore_ip_placeholders}) THEN time_on_page END), 1) as avg_seconds
        FROM analytics_events
        WHERE created_at >= ?
    """, ignore_ip_list * 4 + [since]).fetchone()

    conn.close()

    return render_template(
        "admin_dashboard.html",
        days=days,
        page_filter=page_filter,
        pages=[dict(r) for r in page_rows],
        buttons=[dict(r) for r in button_rows],
        recent=[dict(r) for r in recent_rows],
        totals=dict(totals_row) if totals_row else {"views": 0, "clicks": 0, "sessions": 0, "avg_seconds": 0},
    )


# ── WhatsApp agent ───────────────────────────────────────────────────────────
@app.route("/webhooks/whatsapp", methods=["GET"])
def whatsapp_verify():
    """Meta webhook verification handshake."""
    challenge = wa.verify_webhook(request.args)
    if challenge is not None:
        return challenge, 200
    return "Forbidden", 403


def _cold_inbound_wa_ids(payload):
    """Walk an inbound WhatsApp webhook payload and return the set of wa_ids whose
    contact doesn't exist in our DB yet. These are the brand-new cold convos —
    each one fires a Meta CAPI Lead into the Lumen dataset (post-handle_webhook)."""
    cold = []
    seen = set()
    try:
        for entry in payload.get("entry", []) or []:
            for change in entry.get("changes", []) or []:
                for msg in (change.get("value", {}) or {}).get("messages", []) or []:
                    wid = msg.get("from")
                    if not wid or wid in seen:
                        continue
                    seen.add(wid)
                    if not wa.get_contact(wid):
                        cold.append(wid)
    except Exception as e:
        print(f"[capi-lead] pre-pass error: {e}")
    return cold


def _fire_lumen_whatsapp_lead(wa_id):
    """Fire a Meta CAPI Lead into the Lumen dataset for a cold WhatsApp convo-start.
    Runs in a background thread so the webhook 200s fast. Safe-fail."""
    try:
        # wa_id is already E.164 digits (e.g. "16235126504"); _send_capi_event will hash it.
        _send_capi_event(
            event_name="Lead",
            event_id=f"wa-lead-{wa_id}",
            user_data={"phone": wa_id},
            custom_data={
                "content_name": "WhatsApp conversation started",
                "lead_source": "whatsapp_inbound_cold",
            },
            event_source_url="https://lumenmarketing.co/lumenlb",
            dataset_id=LUMEN_META_DATASET_ID,
            access_token=LUMEN_META_CAPI_TOKEN,
            # Use the LUMEN dataset's own test-event code (empty in prod). Never the
            # MK7/DPSmgmt code — Meta would reject it for this dataset.
            test_event_code=LUMEN_META_TEST_EVENT_CODE,
        )
    except Exception as e:
        print(f"[capi-lead] fire error for {wa_id}: {e}")


def _notify_lumen_cold_start(wa_id):
    """On a brand-new cold WhatsApp convo, ping Kendall (email + WhatsApp text)
    so he knows it's happening before Layla even replies. Fires off the request
    thread and is safe-fail: any exception just prints, never blocks the webhook."""
    try:
        contact = wa.get_contact(wa_id) or {}
        label = contact.get("profile_name") or contact.get("lead_name") or ("+" + wa_id)
        snippet = (wa._last_inbound_body(wa_id) or "").strip()[:160]
        # Email notification.
        subject = f"New Lumen WhatsApp convo — {label}"
        html = (
            f"<p><b>{label}</b> just started a new WhatsApp conversation on +1 623 512 6504.</p>"
            f"<p><b>Their first message:</b> &ldquo;{snippet}&rdquo;</p>"
            f"<p>Layla is replying now. Open the thread: "
            f"<a href='https://whatsapp.mk7media.com/admin/whatsapp?id={wa_id}'>whatsapp.mk7media.com</a> "
            f"(or reply on WhatsApp: <a href='https://wa.me/{wa_id}'>wa.me/{wa_id}</a>).</p>"
        )
        wa._notify_team(subject, html)
        # WhatsApp ping to Kendall's other phone — uses kind='cold_start' so the
        # prefix reads as an FYI ('Layla is on it') instead of the alarming
        # 'lead needs a human' wording reserved for actual handoffs.
        ping = f"{label}: \"{snippet[:120]}\""
        wa.notify_handoff_whatsapp(wa_id, ping, kind="cold_start")
        print(f"[lumen-cold-notify] notified for {wa_id} ({label})")
    except Exception as e:
        print(f"[lumen-cold-notify] error for {wa_id}: {e}")


def _is_main_number(value):
    """True when a webhook change belongs to the active profile's own number."""
    pid = str((value.get("metadata") or {}).get("phone_number_id") or "")
    return not pid or pid == str(getattr(wa, "WHATSAPP_PHONE_NUMBER_ID", "") or "")


# Fixaligner (+961 70 000 557, coexistence): its own Bun agent on Railway service
# fixaligner-agent. Events for that number are forwarded there untouched and never
# reach any agent in this repo. Off (dropped, as before) unless FIXALIGNER_FORWARD_URL is set.
FIXALIGNER_PHONE_NUMBER_ID = os.environ.get("FIXALIGNER_PHONE_NUMBER_ID", "386045141254586")


def _is_fixaligner_event(value):
    return ((value or {}).get("metadata") or {}).get("phone_number_id") == FIXALIGNER_PHONE_NUMBER_ID


def _forward_fixaligner(body):
    url = os.environ.get("FIXALIGNER_FORWARD_URL", "")
    if not url:
        print("[fixaligner] FIXALIGNER_FORWARD_URL not set, event dropped")
        return
    import urllib.request as _ur
    try:
        req = _ur.Request(url, data=json.dumps(body).encode(), method="POST",
                          headers={"content-type": "application/json",
                                   "x-forward-key": os.environ.get("FIXALIGNER_FORWARD_SECRET", "")})
        with _ur.urlopen(req, timeout=15) as r:
            if r.status != 200:
                print(f"[fixaligner] forward got {r.status}")
    except Exception as e:
        print(f"[fixaligner] forward error: {e}")


@app.route("/webhooks/whatsapp", methods=["POST"])
def whatsapp_receive():
    """Inbound WhatsApp events. Always 200s quickly so Meta doesn't retry-storm."""
    raw = request.get_data()
    _sig = request.headers.get("X-Hub-Signature-256", "")
    # Two apps deliver to this route: MK7 messaging (MK7/Lumen number) and
    # Lumen Master Connect (FGC coexistence number) — each signs with its own
    # app secret, so accept a payload that verifies against either.
    if not (wa.verify_signature(raw, _sig) or fgc_wa.verify_signature(raw, _sig)
            or fgcmk_wa.verify_signature(raw, _sig)
            or fgcsy_wa.verify_signature(raw, _sig)
            or lumenai_wa.verify_signature(raw, _sig)):
        return "Forbidden", 403
    payload = request.get_json(silent=True) or {}

    # Multi-number routing: both WABAs (MK7/Lumen number + the FGC coexistence
    # number) subscribe to this same app, so every event lands here. Split the
    # payload by value.metadata.phone_number_id — FGC changes go ONLY to the FGC
    # agent, everything else goes ONLY to the active profile. Without the split
    # the active profile would answer FGC customers from the wrong number.
    fgc_entries, main_entries, observer_entries, lumenai_entries = [], [], [], []
    fgcmk_entries = []
    fgcsy_entries = []
    fixaligner_entries = []
    for entry in payload.get("entry", []) or []:
        changes = entry.get("changes", []) or []
        fx_ch = [c for c in changes if _is_fixaligner_event(c.get("value", {}) or {})]
        if fx_ch:
            fixaligner_entries.append({**entry, "changes": fx_ch})
            changes = [c for c in changes if c not in fx_ch]
        fgc_ch = [c for c in changes if fgc_wa.is_fgc_event(c.get("value", {}) or {})]
        # Marykate's number (+961 79 018 107): its own FGC instance only. It must never
        # fall through to the main profile, the observer, or the original FGC agent.
        fgcmk_ch = [c for c in changes if c not in fgc_ch
                    and fgcmk_wa.is_fgc_event(c.get("value", {}) or {})]
        # FGC Syria (+961 79 449 537): its own agent, Syrian Arabic, Syria prices.
        fgcsy_ch = [c for c in changes if c not in fgc_ch and c not in fgcmk_ch
                    and fgcsy_wa.is_fgc_event(c.get("value", {}) or {})]
        taken = fgc_ch + fgcmk_ch + fgcsy_ch
        # Lumen's OWN number (+961 70 836 908). It must be split out before the
        # fallthrough below, or ACTIVE_PROFILE would answer our prospects from the
        # wrong number with the wrong agent.
        lumenai_ch = [c for c in changes if c not in taken
                      and lumenai_wa.is_lumen_ai_event(c.get("value", {}) or {})]
        # Observer clients: numbers listed in agents/whatsapp_observer/clients/. Watched
        # for attribution only, never answered, so they must never reach either agent.
        obs_ch = [c for c in changes if c not in taken and c not in lumenai_ch
                  and wa_observer.is_observer_event(c.get("value", {}) or {})]
        rest = [c for c in changes if c not in taken
                and c not in lumenai_ch and c not in obs_ch]
        # The main profile answers ONLY its own number. Any other number subscribed to
        # the app (e.g. a client number mid-onboarding) is dropped here rather than
        # being answered by the wrong agent from the wrong number.
        main_ch = [c for c in rest if _is_main_number(c.get("value", {}) or {})]
        for c in rest:
            if c not in main_ch:
                print("[whatsapp] dropped event for unrouted number "
                      f"{((c.get('value') or {}).get('metadata') or {}).get('phone_number_id')}")
        if fgcmk_ch:
            fgcmk_entries.append({**entry, "changes": fgcmk_ch})
        if fgcsy_ch:
            fgcsy_entries.append({**entry, "changes": fgcsy_ch})
        if fgc_ch:
            fgc_entries.append({**entry, "changes": fgc_ch})
        if lumenai_ch:
            lumenai_entries.append({**entry, "changes": lumenai_ch})
        if obs_ch:
            observer_entries.append({**entry, "changes": obs_ch})
        if main_ch:
            main_entries.append({**entry, "changes": main_ch})
    if fixaligner_entries:
        threading.Thread(target=_forward_fixaligner,
                         args=({**payload, "entry": fixaligner_entries},), daemon=True).start()
    if observer_entries:
        try:
            wa_observer.handle_webhook({**payload, "entry": observer_entries})
        except Exception as e:
            print(f"[observer] webhook handler error: {e}")
    # Order-entry bot: messages from whitelisted senders (Mary/Kendall) are
    # orders for the FGC store, not leads — route them to the order bot and
    # strip them out so the sales agent never replies to an order line.
    for entry in main_entries:
        for change in entry.get("changes", []) or []:
            value = change.get("value", {}) or {}
            msgs = value.get("messages") or []
            keep = []
            for msg in msgs:
                sender = msg.get("from", "")
                text = (msg.get("text") or {}).get("body")
                doc = msg.get("document") or {}
                is_sheet = bool(doc.get("id")) and (
                    (doc.get("filename") or "").lower().endswith((".csv", ".xlsx", ".xlsm", ".tsv"))
                    or "spreadsheet" in (doc.get("mime_type") or "")
                    or (doc.get("mime_type") or "") in ("text/csv", "application/csv"))
                if fgc_orders.is_order_sender(sender) and is_sheet:
                    # Mary can drop a whole order sheet into the chat; the bot reads
                    # it, skips anything already in the store, and enters the rest.
                    print(f"[fgc-orders] order SHEET from {sender}: {doc.get('filename')!r}")
                    fgc_orders.handle_order_sheet(sender, doc["id"], doc.get("filename"),
                                                  doc.get("caption") or msg.get("caption") or "",
                                                  wa.send_text)
                elif fgc_orders.is_order_sender(sender) and text:
                    print(f"[fgc-orders] order message from {sender}: {text[:80]!r}")
                    fgc_orders.handle_order_message(sender, text, wa.send_text)
                elif fgc_orders.is_order_sender(sender):
                    keep.append(msg)  # non-text from Mary (voice etc) -> normal agent logs it
                else:
                    keep.append(msg)
            if len(keep) != len(msgs):
                value["messages"] = keep

    main_payload = {**payload, "entry": main_entries}

    if fgc_entries:
        try:
            fgc_wa.handle_webhook({**payload, "entry": fgc_entries})
        except Exception as e:
            print(f"[fgc-wa] webhook handler error: {e}")

    if fgcmk_entries:
        try:
            fgcmk_wa.handle_webhook({**payload, "entry": fgcmk_entries})
        except Exception as e:
            print(f"[fgcmk-wa] webhook handler error: {e}")
    if fgcsy_entries:
        try:
            fgcsy_wa.handle_webhook({**payload, "entry": fgcsy_entries})
        except Exception as e:
            print(f"[fgcsy-wa] webhook handler error: {e}")

    if lumenai_entries:
        try:
            lumenai_wa.handle_webhook({**payload, "entry": lumenai_entries})
        except Exception as e:
            print(f"[lumen-ai] webhook handler error: {e}")

    # Snapshot cold-inbound wa_ids BEFORE handle_webhook creates their contact rows.
    # Pre-registered leads (via register_lead / wa.me-link flow) already have a
    # wa_contacts row with lead_source != 'inbound', so they're excluded here —
    # only people who messaged us cold (e.g. tapped the WhatsApp button on
    # /lumenlb without us knowing them first) end up in this list.
    cold = _cold_inbound_wa_ids(main_payload)

    try:
        wa.handle_webhook(main_payload)
    except Exception as e:
        print(f"[whatsapp] webhook handler error: {e}")

    # On every cold convo-start: (1) fire a CAPI Lead into the Lumen dataset
    # (only if token is set), (2) notify Kendall via email + WhatsApp ping that
    # the convo is happening so he knows BEFORE the booking handoff. Both fire
    # off the request thread so we still 200 to Meta within the retry window.
    for wid in cold:
        if LUMEN_META_CAPI_TOKEN:
            threading.Thread(target=_fire_lumen_whatsapp_lead, args=(wid,), daemon=True).start()
        threading.Thread(target=_notify_lumen_cold_start, args=(wid,), daemon=True).start()

    return "EVENT_RECEIVED", 200


@app.route("/fgc-wa/unsnooze", methods=["GET", "POST"])
@admin_required
def fgc_wa_unsnooze():
    """Clear agent snoozes. The app's automated greeting used to be mistaken for
    MK taking over, which snoozed every new lead for 4h. Use after that fix, or
    any time you want the agent back on all threads."""
    import sqlite3 as _sq
    conn = _sq.connect(fgc_wa.DB_PATH)
    n = conn.execute("UPDATE wa_contacts SET human_snooze_until = NULL "
                     "WHERE human_snooze_until IS NOT NULL").rowcount
    m = 0
    if request.args.get("release_handoffs") == "1":
        m = conn.execute("UPDATE wa_contacts SET status = 'active' "
                         "WHERE status = 'handed_off'").rowcount
    conn.commit()
    conn.close()
    return jsonify({"snoozes_cleared": n, "handoffs_released": m})


@app.route("/fgc-wa/ad-map")
@admin_required
def fgc_wa_ad_map():
    """Every ad the webhook has seen, how its product was decided, and which ones are
    still unverified (not in product_map.json). Check this after launching new ads."""
    return jsonify(fgc_wa.ad_registry())


@app.route("/fgc-wa/backfill-products")
@admin_required
def fgc_wa_backfill_products():
    """Resolve product for past contacts that never got one, from each click's
    ad set / campaign. One-time cleanup after the ad-set-id mapping went in."""
    limit = request.args.get("limit", default=500, type=int)
    fixed = fgc_wa.backfill_products(limit=limit)
    from collections import Counter
    return jsonify({"fixed_count": len(fixed),
                    "by_product": dict(Counter(fixed.values()))})


@app.route("/fgc-wa/reengage")
@admin_required
def fgc_wa_reengage():
    """Recovery sweep control. Default is a DRY RUN — shows exactly who is in the
    24h recovery band and what each would be sent, without sending anything.
    Pass ?run=1 to actually send this batch now."""
    dry = request.args.get("run") != "1"
    acted = fgc_wa.reengage_sweep(dry=dry)
    return jsonify({
        "mode": "dry_run" if dry else "sent",
        "reengage_enabled_env": fgc_wa.REENGAGE_ON,
        "window_hours": [fgc_wa.REENGAGE_MIN_H, fgc_wa.REENGAGE_MAX_H],
        "count": len(acted),
        "contacts": acted,
    })


@app.route("/observer/<slug>/report")
@admin_required
def observer_report(slug):
    """Per-client observer report: states, events (with dry-run decisions), by campaign."""
    for c in observer_config.load_all().values():
        if c.slug == slug:
            return jsonify(wa_observer.report(c))
    return jsonify({"error": "unknown client", "known": [c.slug for c in observer_config.load_all().values()]}), 404


@app.route("/fgc-wa/debug")
@admin_required
def fgc_wa_debug():
    """FGC WhatsApp agent: DB state + coexistence history-sync status."""
    import sqlite3 as _sq
    out = {"db_path": fgc_wa.DB_PATH,
           "config": {"phone_number_id": fgc_wa.FGC_PHONE_NUMBER_ID,
                      "auto_reply": fgc_wa.AUTO_REPLY,
                      "reply_delay": fgc_wa.REPLY_DELAY,
                      "snooze_hours": fgc_wa.HUMAN_SNOOZE_HOURS,
                      "greeting_mode": getattr(fgc_wa, "GREETING_MODE", None),
                      "greeting_wait": getattr(fgc_wa, "GREETING_WAIT", None),
                      "greeting_text": getattr(fgc_wa, "GREETING_TEXT", None)}}
    try:
        conn = _sq.connect(fgc_wa.DB_PATH); conn.row_factory = _sq.Row
        tables = [r[0] for r in conn.execute(
            "SELECT name FROM sqlite_master WHERE type='table'")]
        out["tables"] = tables
        def count(t):
            try: return conn.execute(f"SELECT COUNT(*) FROM {t}").fetchone()[0]
            except Exception: return None
        out["counts"] = {t: count(t) for t in tables}
        if "wa_messages" in tables:
            out["by_status"] = {r["status"]: r["n"] for r in conn.execute(
                "SELECT COALESCE(status,'live') AS status, COUNT(*) AS n "
                "FROM wa_messages GROUP BY 1")}
            out["recent"] = [dict(r) for r in conn.execute(
                "SELECT * FROM wa_messages ORDER BY id DESC LIMIT 40")]
        if "wa_contacts" in tables:
            out["contacts"] = [dict(r) for r in conn.execute(
                "SELECT * FROM wa_contacts ORDER BY wa_id")]
        conn.close()
    except Exception as e:
        out["error"] = str(e)
    return jsonify(out)


@app.route("/api/provision-number", methods=["POST"])
def api_provision_number():
    """Make a newly linked WABA start delivering to us.

    Two steps, both idempotent. Subscribing our app to the WABA is the one that
    matters: without it Meta never sends the messages and every other piece of this
    system is waiting for data that will not arrive. Creating the dataset is harmless
    to repeat — Meta returns the existing one.

    Same shared secret as the stats endpoint, and it lives here rather than in the
    portal because this is the service that holds the WhatsApp token."""
    import hmac as _hmac
    want = os.environ.get("WA_STATS_KEY", "")
    got = request.headers.get("X-Stats-Key") or ""
    if not want or not _hmac.compare_digest(str(want), str(got)):
        return jsonify({"error": "not found"}), 404

    d = request.json or {}
    waba = str(d.get("waba_id") or "").strip()
    if not waba:
        return jsonify({"ok": False, "error": "waba_id required"}), 400
    # Subscribe with the WEBHOOK app's token: subscribed_apps subscribes whichever app owns
    # the token, and only app 2107067100091646 delivers to this service.
    token = os.environ.get("WHATSAPP_ACCESS_TOKEN") or os.environ.get("FGC_CAPI_TOKEN", "")
    if not token:
        return jsonify({"ok": False, "error": "no token configured"}), 500

    import urllib.request as _u, urllib.error as _ue
    out = {}

    def call(path, label):
        try:
            req = _u.Request(f"https://graph.facebook.com/v21.0/{path}",
                             data=f"access_token={token}".encode(), method="POST")
            with _u.urlopen(req, timeout=20) as r:
                out[label] = json.loads(r.read().decode() or "{}")
        except _ue.HTTPError as e:
            out[label] = {"error": e.read().decode()[:200]}
        except Exception as e:
            out[label] = {"error": f"{type(e).__name__}: {e}"}

    call(f"{waba}/subscribed_apps", "subscribed")
    call(f"{waba}/dataset", "dataset")
    # ok reflects whether the SUBSCRIPTION actually worked, not merely that we tried.
    # Reporting success on a failed subscribe would tell an operator their number is
    # live when no message will ever reach us — the worst possible thing to be wrong
    # about here, because everything downstream looks merely quiet rather than broken.
    subscribed = bool((out.get("subscribed") or {}).get("success"))
    print(f"[provision] waba={waba} subscribed={subscribed} -> {json.dumps(out)[:300]}")
    return jsonify({"ok": subscribed, "waba_id": waba,
                    "dataset_id": (out.get("dataset") or {}).get("id"),
                    "detail": out})


@app.route("/api/wa-stats")
def api_wa_stats():
    """Aggregates for the lumen.ai client dashboard.

    Authenticated with a shared secret compared in constant time, not with the admin
    cookie — this is service-to-service and it should not depend on a human session
    existing. Returns shape only: counts, states, campaigns, idle times. Never a
    message body, because a dashboard is the thing most likely to be screenshotted."""
    import hmac as _hmac
    want = os.environ.get("WA_STATS_KEY", "")
    got = request.headers.get("X-Stats-Key") or request.args.get("key") or ""
    if not want or not _hmac.compare_digest(str(want), str(got)):
        return jsonify({"error": "not found"}), 404
    from agents.whatsapp_agent.profiles.fgc_agent_v1_00 import stats
    try:
        days = max(1, min(int(request.args.get("days", 30)), 365))
    except ValueError:
        days = 30
    try:
        value = float(request.args.get("value", 16))
    except ValueError:
        value = 16.0
    pid = (request.args.get("phone_number_id") or "").strip() or None
    try:
        out = stats.summary(fgc_wa.DB_PATH, days=days, value_per_sale=value,
                            currency=request.args.get("currency", "USD"),
                            phone_number_id=pid)
        # Always list the numbers that have traffic, so the portal can render its
        # switcher without a second round trip.
        out["numbers"] = stats.numbers(fgc_wa.DB_PATH)
        if request.args.get("events") == "1":
            out["events_detail"] = stats.events_detail(fgc_wa.DB_PATH)
        if request.args.get("attribution") == "1":
            out["attribution"] = stats.attribution(fgc_wa.DB_PATH)
        return jsonify(out)
    except Exception as e:
        print(f"[wa-stats] failed: {e}")
        return jsonify({"error": "unavailable"}), 500


@app.route("/fgc-wa/capi")
@admin_required
def fgc_wa_capi_status():
    """CAPI dispatcher state: how many conversations carry a click id, what has fired,
    and whether we are still in dry run. The click-id count is the number that matters —
    it is the ceiling on how many conversions can ever be attributed."""
    from agents.whatsapp_agent.profiles.fgc_agent_v1_00 import capi_bm
    # Repair any clicks whose campaign could not be resolved when they arrived. Cheap
    # when there is nothing to fix, and it means the numbers below are never stale.
    try:
        fgc_wa.backfill_ad_lineage()
    except Exception as e:
        print(f"[fgc-capi] backfill skipped: {e}")
    # Also settle anything whose window has closed. The webhook sweeps on every inbound
    # message, but a conversation that goes quiet right after committing has no next
    # message to trigger on — so this endpoint is the safety net for exactly the case
    # that matters most.
    try:
        sweep = capi_bm.sweep_pending()
    except Exception as e:
        sweep = {"error": str(e)}
    out = capi_bm.status()
    out["last_sweep"] = sweep
    return jsonify(out)


@app.route("/fgc-wa/test-reset", methods=["POST", "GET"])
@admin_required
def fgc_wa_test_reset():
    """Erase one contact and everything hanging off it: messages, clicks, events.

    Simulating the pipeline means writing synthetic contacts into the live database,
    and without a way to remove them they inflate the daily digest and pollute the
    corpus the intent model is measured against. Scoped to a single wa_id passed
    explicitly — there is no bulk form on purpose."""
    import sqlite3 as _sq
    wa_id = (request.args.get("wa_id") or request.form.get("wa_id") or "").strip()
    if not wa_id:
        return jsonify({"error": "wa_id required"}), 400
    deleted = {}
    conn = _sq.connect(fgc_wa.DB_PATH)
    try:
        for table, col in (("wa_messages", "wa_id"), ("wa_ctwa_clicks", "wa_id"),
                           ("wa_capi_events", "wa_id"), ("wa_contacts", "wa_id")):
            try:
                cur = conn.execute(f"DELETE FROM {table} WHERE {col} = ?", (wa_id,))
                deleted[table] = cur.rowcount
            except Exception as e:
                deleted[table] = f"error: {e}"
        conn.commit()
    finally:
        conn.close()
    print(f"[fgc-wa] test reset for {wa_id}: {deleted}")
    return jsonify({"wa_id": wa_id, "deleted": deleted})


@app.route("/fgc-wa/export")
@admin_required
def fgc_wa_export():
    """Conversation transcripts, oldest-first per contact — training corpus."""
    import sqlite3 as _sq
    from collections import defaultdict
    convos = defaultdict(list)
    try:
        conn = _sq.connect(fgc_wa.DB_PATH); conn.row_factory = _sq.Row
        for r in conn.execute(
                "SELECT wa_id, direction, body, created_at, status "
                "FROM wa_messages ORDER BY created_at ASC, id ASC"):
            if not (r["body"] or "").strip():
                continue
            convos[r["wa_id"]].append({"dir": r["direction"], "text": r["body"],
                                       "at": r["created_at"], "src": r["status"]})
        conn.close()
    except Exception as e:
        return jsonify({"error": str(e)})
    return jsonify({"conversations": convos, "n_contacts": len(convos),
                    "n_messages": sum(len(v) for v in convos.values())})


@app.route("/fgc-orders/health")
@admin_required
def fgc_orders_health():
    """Debug status for the WhatsApp order-entry bot (no secrets)."""
    return jsonify(fgc_orders.health())


@app.route("/fgc-orders/sheets/<path:name>")
@admin_required
def fgc_orders_sheet_file(name):
    """Download a sheet Mary sent (listed under kept_sheets on /fgc-orders/health)."""
    path = fgc_orders.kept_sheet_path(name)
    if not path:
        return ("not found", 404)
    with open(path, "rb") as f:
        return Response(f.read(), mimetype="application/octet-stream",
                        headers={"Content-Disposition": "attachment; filename=\"sheet.xlsx\""})


@app.route("/mk-coexistence")
@admin_required
def mk_coexistence_launcher():
    """Coexistence launcher for Marykate's +961 79 018 107, with the signup config and
    the Graph API version selectable. The Meta-hosted link failed twice at the history
    step (#4563039, on the v26 dialog), so this lets us retry on an older version / other
    config and see every event Meta posts back, including the error detail."""
    return """<!DOCTYPE html>
<html lang="en"><head><meta charset="UTF-8"><title>MK WhatsApp Coexistence</title>
<style>
  body { font-family: -apple-system, 'Helvetica Neue', Arial, sans-serif; max-width: 760px;
         margin: 48px auto; padding: 0 24px; color: #1a1a1a; line-height: 1.6; }
  h1 { font-size: 22px; }
  label { display: block; font-weight: 600; margin: 14px 0 4px; }
  select { font-size: 15px; padding: 8px; border-radius: 6px; width: 100%; }
  button { margin-top: 20px; background: #1877f2; color: #fff; border: none; border-radius: 8px;
           font-size: 16px; font-weight: 600; padding: 14px 28px; cursor: pointer; }
  #log { margin-top: 24px; background: #f5f5f5; border-radius: 8px; padding: 16px;
         font-family: Menlo, monospace; font-size: 12px; white-space: pre-wrap; word-break: break-all; }
  .warn { background: #fff6e0; border-left: 4px solid #e0a800; padding: 10px 14px;
          border-radius: 0 8px 8px 0; font-size: 14px; margin: 16px 0; }
</style></head><body>
<h1>Connect +961 79 018 107 (Marykate) to Cloud API</h1>
<div class="warn">In the Meta window: choose the <strong>Mk ghazarian</strong> business, pick
<strong>connect your existing WhatsApp Business app</strong>, choose <strong>+961 79 018 107</strong>
from the list, MK scans the QR in her WhatsApp Business app. Chat history sharing: <strong>NO</strong>.
<br>Try attempt 1 first. If it fails, reload the page and try the next one.</div>
<label>Attempt</label>
<select id="preset">
  <option value="3590341451114523|v21.0">1. Same config as FGC, API v21.0</option>
  <option value="3590341451114523|v23.0">2. Same config as FGC, API v23.0</option>
  <option value="1044616451645063|v21.0">3. Config 1044616451645063, API v21.0</option>
  <option value="2402975783516746|v21.0">4. Config 2402975783516746 (the April one), API v21.0</option>
  <option value="3590341451114523|v25.0">5. Same config as FGC, API v25.0</option>
</select>
<button onclick="launch()">Launch Meta signup flow</button>
<div id="log">Ready. Copy everything that appears here to Jarvis when done.</div>
<script>
  const APP_ID = "2107067100091646";
  let CONFIG_ID = null, inited = false;
  function log(m){ document.getElementById("log").textContent += "\\n" + m; console.log("[mk]", m); }
  window.addEventListener("message", (event) => {
    if (!String(event.origin).endsWith("facebook.com")) return;
    try {
      const d = typeof event.data === "string" ? JSON.parse(event.data) : event.data;
      if (d && d.type === "WA_EMBEDDED_SIGNUP") log("EVENT: " + JSON.stringify(d, null, 2));
    } catch (e) {}
  });
  function launch() {
    const [cfg, ver] = document.getElementById("preset").value.split("|");
    if (typeof FB === "undefined") { log("SDK not loaded yet, wait 2s and click again."); return; }
    if (inited && ver !== window._ver) { log("Reload the page to switch API version."); return; }
    if (!inited) { FB.init({ appId: APP_ID, autoLogAppEvents: true, xfbml: true, version: ver });
                   inited = true; window._ver = ver; }
    CONFIG_ID = cfg;
    log("Launching: config " + cfg + ", API " + ver);
    FB.login((r) => { log("Login response: " + JSON.stringify(r, null, 2)); }, {
      config_id: CONFIG_ID,
      response_type: "code",
      override_default_response_type: true,
      extras: { setup: {}, featureType: "whatsapp_business_app_onboarding", sessionInfoVersion: "3" },
    });
  }
</script>
<script async defer crossorigin="anonymous" src="https://connect.facebook.net/en_US/sdk.js"></script>
</body></html>"""


@app.route("/fgc-coexistence")
@admin_required
def fgc_coexistence_launcher():
    """One-time launcher for the FGC WhatsApp coexistence embedded-signup flow.
    Served from mk7media.com so the FB JS SDK gets the HTTPS origin it demands.
    Admin-gated; harmless to leave in place after onboarding (reusable for
    future client coexistence setups — swap CONFIG_ID)."""
    return """<!DOCTYPE html>
<html lang="en"><head><meta charset="UTF-8"><title>FGC WhatsApp Coexistence</title>
<style>
  body { font-family: -apple-system, 'Helvetica Neue', Arial, sans-serif; max-width: 720px;
         margin: 60px auto; padding: 0 24px; color: #1a1a1a; line-height: 1.6; }
  h1 { font-size: 22px; }
  button { background: #1877f2; color: #fff; border: none; border-radius: 8px;
           font-size: 16px; font-weight: 600; padding: 14px 28px; cursor: pointer; }
  #log { margin-top: 24px; background: #f5f5f5; border-radius: 8px; padding: 16px;
         font-family: Menlo, monospace; font-size: 12px; white-space: pre-wrap; }
  .warn { background: #fff6e0; border-left: 4px solid #e0a800; padding: 10px 14px;
          border-radius: 0 8px 8px 0; font-size: 14px; margin: 16px 0; }
</style></head><body>
<h1>Feels Good Club — connect the WhatsApp app number to Cloud API</h1>
<div class="warn">In the Meta window: choose the <strong>Lumen Marketing</strong> business →
pick <strong>connect your existing WhatsApp Business app</strong> (do NOT create a new number) →
enter <strong>+961 81 873 275</strong> → QR appears → MK scans it in her WhatsApp Business app
and approves chat-history sharing.</div>
<button onclick="launch()">Launch Meta signup flow</button>
<div id="log">Ready. Copy everything that appears here to Jarvis when done.</div>
<script>
  const APP_ID = "2107067100091646";
  const CONFIG_ID = "3590341451114523";
  function log(m){ document.getElementById("log").textContent += "\\n" + m; console.log("[fgc]", m); }
  window.fbAsyncInit = function () {
    FB.init({ appId: APP_ID, autoLogAppEvents: true, xfbml: true, version: "v25.0" });
    log("SDK loaded. App " + APP_ID + ", config " + CONFIG_ID + ".");
  };
  window.addEventListener("message", (event) => {
    if (!String(event.origin).endsWith("facebook.com")) return;
    try {
      const d = JSON.parse(event.data);
      if (d.type === "WA_EMBEDDED_SIGNUP") log("EVENT: " + JSON.stringify(d, null, 2));
    } catch (e) {}
  });
  function launch() {
    if (typeof FB === "undefined") { log("SDK not loaded yet — wait 2s, click again."); return; }
    FB.login((r) => { log("Login response: " + JSON.stringify(r, null, 2)); }, {
      config_id: CONFIG_ID,
      response_type: "code",
      override_default_response_type: true,
      extras: { setup: {}, featureType: "whatsapp_business_app_onboarding", sessionInfoVersion: "3" },
    });
  }
</script>
<script async defer crossorigin="anonymous" src="https://connect.facebook.net/en_US/sdk.js"></script>
</body></html>"""


@app.route("/admin/whatsapp")
@admin_required
def admin_whatsapp():
    """Lightweight viewer for WhatsApp conversations + a form to kick off an outreach template."""
    detail_id = (request.args.get("id") or "").strip()
    convos = wa.recent_conversations(limit=60)
    detail = None
    if detail_id:
        detail = {"wa_id": detail_id, "contact": wa.get_contact(detail_id), "messages": wa.conversation(detail_id)}
    return render_template(
        "admin_whatsapp.html", convos=convos, detail=detail,
        generated_link=request.args.get("link"), registered_number=request.args.get("registered"),
    )


@app.route("/admin/whatsapp/send", methods=["POST"])
@admin_required
def admin_whatsapp_send():
    """Open a conversation with a lead by sending an approved message template.

    `params` accepts either `name=value|name=value` (named placeholders, e.g.
    customer_name=Sarah) or `a|b|c` (positional). With the default template and no
    params given, customer_name is auto-filled from the lead's first name.
    """
    if request.is_json:
        data = request.get_json(silent=True) or {}
    else:
        data = request.form.to_dict()
    to = "".join(ch for ch in (data.get("to") or "") if ch.isdigit())
    template_name = (data.get("template") or wa.DEFAULT_TEMPLATE).strip()
    lang_code = (data.get("lang") or wa.DEFAULT_TEMPLATE_LANG).strip() or wa.DEFAULT_TEMPLATE_LANG
    lead_name = (data.get("name") or "").strip() or None
    lead_business = (data.get("business") or "").strip() or None
    lead_source = (data.get("source") or "form").strip() or "form"

    raw_params = (data.get("params") or "").strip()
    parts = [p.strip() for p in raw_params.split("|") if p.strip()] if raw_params else []
    if parts and all("=" in p for p in parts):
        body_params = {p.split("=", 1)[0].strip(): p.split("=", 1)[1].strip() for p in parts}
    elif parts:
        body_params = parts
    else:
        body_params = None
    # If you left "Lead name" blank but we already know this number (they've messaged
    # in, or you pre-registered them), use the name on file.
    if not lead_name and len(to) >= 10:
        _norm = ("1" + to) if len(to) == 10 else to
        existing = wa.get_contact(_norm)
        if existing:
            lead_name = existing.get("lead_name") or existing.get("profile_name") or None
    # Our templates use a single named var {{customer_name}} — if you didn't pass any
    # params, auto-fill it from the lead name (or "there"). (If you ever make a template
    # with no variables, pass `params` = anything so this doesn't add an extra one.)
    if body_params is None:
        first_name = (lead_name or "").split(" ", 1)[0].strip() or "there"
        body_params = {"customer_name": first_name}

    if len(to) < 10 or not template_name:
        msg = "A full number with country code and a template name are required."
        if request.is_json:
            return jsonify({"error": msg}), 400
        return redirect(url_for("admin_whatsapp"))

    result = wa.start_outreach(
        to, template_name=template_name, lang_code=lang_code, body_params=body_params,
        lead_name=lead_name, lead_business=lead_business, lead_source=lead_source,
    )
    ok = bool(result)
    if request.is_json:
        return jsonify({"ok": ok, "result": result})
    return redirect(url_for("admin_whatsapp", id=to))


@app.route("/admin/whatsapp/reply", methods=["POST"])
@admin_required
def admin_whatsapp_reply():
    """A teammate replying to a lead through the MK7 number. Pauses the agent on that
    conversation (sets it to handed_off) so it doesn't reply over the human."""
    wa_id = "".join(ch for ch in (request.form.get("wa_id") or "") if ch.isdigit())
    body = (request.form.get("body") or "").strip()
    if wa_id and body:
        wa.human_reply(wa_id, body)
    return redirect(url_for("admin_whatsapp", id=wa_id))


@app.route("/admin/whatsapp/outreach-link", methods=["POST"])
@admin_required
def admin_whatsapp_outreach_link():
    """Generate a wa.me link to hand a lead so THEY message us first (the reliable
    outreach path). Optionally pre-registers the lead's number so the agent knows them."""
    data = request.form.to_dict()
    prefill = (data.get("prefill") or "").strip() or None
    lead_name = (data.get("name") or "").strip() or None
    lead_business = (data.get("business") or "").strip() or None
    number = "".join(ch for ch in (data.get("to") or "") if ch.isdigit())
    if number:
        wa.register_lead(number, lead_name=lead_name, lead_business=lead_business, lead_source="outreach")
    link = wa.wa_me_link(prefill)
    return redirect(url_for("admin_whatsapp", link=link, registered=number or None))


@app.route("/admin/whatsapp/debug")
@admin_required
def admin_whatsapp_debug():
    """Raw dump of the WhatsApp tables + config — for troubleshooting."""
    conn = sqlite3.connect(wa.WHATSAPP_DB)
    conn.row_factory = sqlite3.Row
    msgs = [dict(r) for r in conn.execute("SELECT * FROM wa_messages ORDER BY id DESC LIMIT 100")]
    cts = [dict(r) for r in conn.execute("SELECT * FROM wa_contacts ORDER BY wa_id")]
    conn.close()
    return jsonify({
        "db_path": wa.WHATSAPP_DB,
        "config": {
            "auto_reply": wa.WHATSAPP_AUTO_REPLY,
            "model": wa.WHATSAPP_AGENT_MODEL,
            "has_anthropic_key": bool(wa.ANTHROPIC_API_KEY),
            "has_access_token": bool(wa.WHATSAPP_ACCESS_TOKEN),
            "has_app_secret": bool(wa.WHATSAPP_APP_SECRET),
            "handoff_number": wa.WHATSAPP_HANDOFF_NUMBER,
            "default_template": wa.DEFAULT_TEMPLATE,
            "default_template_lang": wa.DEFAULT_TEMPLATE_LANG,
        },
        "contacts": cts,
        "messages": msgs,
    })


@app.route("/admin/whatsapp/handoff", methods=["POST"])
@admin_required
def admin_whatsapp_handoff():
    """Toggle a conversation between agent-driven ('active') and human-owned ('handed_off')."""
    wa_id = "".join(ch for ch in (request.form.get("wa_id") or "") if ch.isdigit())
    new_status = (request.form.get("status") or "handed_off").strip()
    if wa_id and new_status in ("active", "handed_off", "opted_out"):
        wa.set_contact_status(wa_id, new_status)
    return redirect(url_for("admin_whatsapp", id=wa_id))


@app.route("/admin/whatsapp/reset", methods=["POST"])
@admin_required
def admin_whatsapp_reset():
    """Delete a contact and all their stored messages. For profile-testing:
    lets you re-run a cold-lead flow from your own phone after we've swapped
    agent profiles. Does NOT touch anything on Meta's side — the lead's
    phone still shows the full thread; they just look 'new' to our DB."""
    wa_id = "".join(ch for ch in (request.form.get("wa_id") or "") if ch.isdigit())
    if not wa_id:
        return redirect(url_for("admin_whatsapp"))
    conn = sqlite3.connect(wa.WHATSAPP_DB)
    try:
        n_msgs = conn.execute("DELETE FROM wa_messages WHERE wa_id = ?", (wa_id,)).rowcount
        n_contacts = conn.execute("DELETE FROM wa_contacts WHERE wa_id = ?", (wa_id,)).rowcount
        conn.commit()
    finally:
        conn.close()
    print(f"[admin] wiped wa_id={wa_id}: {n_contacts} contact(s), {n_msgs} message(s)")
    return redirect(url_for("admin_whatsapp"))


@app.route("/api/lumen-ai/events")
def api_lumen_ai_events():
    """What the Lumen Ai agent has fired, queued and skipped.

    Exists because "is the pixel working" is otherwise unanswerable without SSH.
    Shape only -- counts, states, event names, timestamps. Never a message body:
    this is the endpoint most likely to end up on a screen in a meeting."""
    import hmac as _hmac
    want = os.environ.get("WA_STATS_KEY", "")
    got = request.headers.get("X-Stats-Key") or request.args.get("key") or ""
    if not want or not _hmac.compare_digest(str(want), str(got)):
        return jsonify({"error": "not found"}), 404
    from agents.whatsapp_agent.profiles.lumen_ai_agent_v1_00 import capi_bm, agent as la
    import sqlite3 as _sq
    out = {"config": capi_bm.status()}
    try:
        conn = _sq.connect(la.DB_PATH)
        conn.row_factory = _sq.Row
        out["recent"] = [
            {"wa": (r["wa_id"] or "")[-4:], "event": r["event_name"],
             "status": r["status"], "state": r["state"], "value": r["value"],
             "fire_after": r["fire_after"], "fired_at": r["fired_at"],
             "detail": (r["detail"] or "")[:120]}
            for r in conn.execute(
                "SELECT wa_id, event_name, status, state, value, fire_after, fired_at, detail "
                "FROM wa_capi_events ORDER BY id DESC LIMIT 40")]
        out["funnel"] = {
            "contacts": conn.execute("SELECT COUNT(*) n FROM wa_contacts").fetchone()["n"],
            "replied": conn.execute(
                "SELECT COUNT(DISTINCT wa_id) n FROM wa_messages WHERE direction='in'").fetchone()["n"],
            "booked": conn.execute(
                "SELECT COUNT(*) n FROM wa_contacts WHERE booked_start IS NOT NULL").fetchone()["n"],
        }
        conn.close()
    except Exception as e:
        out["error"] = str(e)[:200]
    return jsonify(out)


@app.route("/_next/<path:p>")
def site_next_assets(p):
    resp = _site_file(os.path.join("_next", p))
    resp.headers["Cache-Control"] = "public, max-age=31536000, immutable"
    return resp


@app.route("/<path:p>")
def site_page(p):
    """Serves the new site's pages. Every other route in this app is more specific and wins first."""
    p = p.strip("/")
    if ".." in p:
        return _site_file("404.html", 404)
    for candidate in (p, f"{p}.html", os.path.join(p, "index.html")):
        full = os.path.join(SITE_DIR, candidate)
        if os.path.isfile(full):
            return _site_file(candidate)
    return _site_file("404.html", 404)


@app.route("/api/health")
def health():
    return jsonify({"status": "ok"})

if __name__ == "__main__":
    app.run(debug=True, port=5050)
@app.route("/fgc-orders/import-leads", methods=["POST"])
def fgc_import_leads():
    import os as _os
    expected = _os.environ.get("FGC_IMPORT_SECRET", "")
    if not expected:
        return jsonify({"error": "FGC_IMPORT_SECRET not configured"}), 503
    data = request.get_json(silent=True) or {}
    if data.get("secret") != expected:
        return jsonify({"error": "unauthorized"}), 401
    product = str(data.get("product") or "strips").lower()
    leads   = data.get("leads") or []
    results = fgc_orders.import_leads_batch(leads, product=product)
    imported = sum(1 for r in results if r["status"] == "imported")
    skipped  = sum(1 for r in results if r["status"] == "skipped")
    errors   = sum(1 for r in results if r["status"] == "error")
    return jsonify({"results": results,
                    "summary": {"imported": imported, "skipped": skipped, "errors": errors}})
