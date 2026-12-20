"use client";

import Script from "next/script";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { TRACKING } from "@/lib/site";

/* GA4 + Google Ads tag, plus click tracking for WhatsApp, phone and email links on every page.
   Events: whatsapp_click, call_click, email_click (GA4, also sent to Google Ads as conversions when labels are set)
   and Meta "Contact". form_submit is fired by the contact form via trackFormSubmit(). */

type Gtag = (...args: unknown[]) => void;
declare global {
  interface Window {
    gtag?: Gtag;
    dataLayer?: unknown[];
  }
}

function adsConversion(label: string) {
  if (TRACKING.adsId && label) window.gtag?.("event", "conversion", { send_to: `${TRACKING.adsId}/${label}` });
}

/* Telegram alerts (same bot as the other sites): beacons to the alerts service, which drops bots and repeats. */
const ALERTS = "https://mkatelier-alerts-production.up.railway.app/ev";
function store(kind: "local" | "session") {
  try { return kind === "local" ? localStorage : sessionStorage; } catch { return null; }
}
function sid() {
  const s = store("session");
  let id = s?.getItem("mk7_sid");
  if (!id) { id = Math.random().toString(36).slice(2, 12); s?.setItem("mk7_sid", id); }
  return id;
}
export function beacon(e: string, extra: Record<string, unknown> = {}) {
  try {
    const body = JSON.stringify({ s: "mk7", e, sid: sid(), p: location.pathname, t: document.title, ...extra });
    if (!navigator.sendBeacon?.(ALERTS, new Blob([body], { type: "text/plain" }))) fetch(ALERTS, { method: "POST", body, keepalive: true }).catch(() => {});
  } catch {}
}

export function trackFormSubmit(service?: string) {
  beacon("form");
  window.gtag?.("event", "form_submit", { page_path: location.pathname, service: service || "" });
  adsConversion(TRACKING.adsLabels.form);
}

/** Where on the page a link sits: the nearest data-cta attribute ("float", "contact"...), else footer or page. */
function where(el: Element) {
  const tagged = el.closest("[data-cta]")?.getAttribute("data-cta");
  if (tagged) return tagged;
  return el.closest("footer") ? "footer" : "page";
}

export function Analytics() {
  const pathname = usePathname();

  // Telegram: one "visit" per browser session (source, landing page), then a page view on every navigation.
  useEffect(() => {
    const s = store("session");
    if (!s?.getItem("mk7_v")) {
      s?.setItem("mk7_v", "1");
      const q = new URLSearchParams(location.search);
      const l = store("local");
      const ret = !!l?.getItem("mk7_seen");
      l?.setItem("mk7_seen", "1");
      beacon("visit", { r: document.referrer, u: q.get("utm_source") || (q.get("gclid") ? "google ads" : q.get("fbclid") ? "facebook / instagram" : ""), um: q.get("utm_medium") || "", c: q.get("utm_campaign") || "", ret, lang: navigator.language, tz: Intl.DateTimeFormat().resolvedOptions().timeZone });
    }
    beacon("pv");
  }, [pathname]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a) return;
      const href = a.getAttribute("href") || "";
      const base = { page_path: location.pathname, link_location: where(a) };
      if (/wa\.me|whatsapp\.com/.test(href)) {
        beacon("wa", { loc: where(a) });
        window.gtag?.("event", "whatsapp_click", { ...base, package: a.getAttribute("data-package") || "" });
        adsConversion(TRACKING.adsLabels.whatsapp);
        window.fbq?.("track", "Contact", { content_name: "WhatsApp", content_category: location.pathname });
      } else if (href.startsWith("tel:")) {
        beacon("call", { loc: where(a) });
        window.gtag?.("event", "call_click", base);
        adsConversion(TRACKING.adsLabels.call);
        window.fbq?.("track", "Contact", { content_name: "Phone", content_category: location.pathname });
      } else if (href.startsWith("mailto:")) {
        beacon("email", { loc: where(a) });
        window.gtag?.("event", "email_click", base);
      }
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  // Page views (including client-side navigations) come from GA4 enhanced measurement, so none are sent here.

  const ids = [TRACKING.gaId, TRACKING.adsId].filter(Boolean);
  if (!ids.length) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${ids[0]}`} strategy="afterInteractive" />
      <Script id="gtag-init" strategy="afterInteractive">{`
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        window.gtag = gtag;
        gtag('js', new Date());
        ${TRACKING.gaId ? `gtag('config', '${TRACKING.gaId}');` : ""}
        ${TRACKING.adsId ? `gtag('config', '${TRACKING.adsId}');` : ""}
      `}</Script>
    </>
  );
}
