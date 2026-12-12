/* Fixaligner landing page: qualifier form, attribution and tracking.
   SETUP: put the n8n webhook address that should receive leads in WEBHOOK_URL.
   While it is empty the form runs in demo mode: it fires the tracking events and
   shows the thank you message, but sends the lead nowhere. */
(function () {
  "use strict";

  var CONFIG = {
    WEBHOOK_URL: "", // for example "https://n8n.fixaligner.com/webhook/aligner-landing"
    WHATSAPP: "96170000557",
    QUESTIONS: 3
  };

  function track(meta, ga, params, eventId) {
    try { if (window.fbq) fbq("track", meta, params || {}, eventId ? { eventID: eventId } : undefined); } catch (e) {}
    try { if (window.gtag) gtag("event", ga, params || {}); } catch (e) {}
  }

  /* 1. Attribution: keep UTMs and fbclid from the ad link, also across page reloads */
  var form = document.getElementById("quiz");
  var params = new URLSearchParams(location.search);
  ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "fbclid"].forEach(function (k) {
    var v = params.get(k);
    try { if (v) sessionStorage.setItem("fx_" + k, v); else v = sessionStorage.getItem("fx_" + k); } catch (e) {}
    if (v && form.elements[k]) form.elements[k].value = v;
  });

  /* 2. Click tracking for WhatsApp, calls and buttons */
  document.addEventListener("click", function (e) {
    var a = e.target.closest("[data-track]");
    if (!a) return;
    var t = a.getAttribute("data-track");
    if (t.indexOf("whatsapp") === 0) track("Contact", "whatsapp_click", { method: "whatsapp", location: t });
    else if (t === "call") track("Contact", "phone_click", { method: "phone" });
    else try { if (window.gtag) gtag("event", "cta_click", { location: t }); } catch (err) {}
  });

  /* 3. Qualifier */
  var steps = Array.prototype.slice.call(form.querySelectorAll(".q"));
  var bar = form.querySelector(".quiz-progress i");
  var back = document.getElementById("back");
  var count = document.getElementById("count");
  var nav = document.getElementById("quiz-nav");
  var answers = {};
  var current = 0;
  var started = false;

  function show(i) {
    steps.forEach(function (s, n) { s.classList.toggle("active", n === i); });
    current = i;
    bar.style.width = ((i + 1) / steps.length * 100) + "%";
    back.hidden = i === 0;
    count.textContent = i < CONFIG.QUESTIONS ? "Question " + (i + 1) + " of " + CONFIG.QUESTIONS : "Last step";
  }

  steps.forEach(function (step, i) {
    step.querySelectorAll(".opt").forEach(function (btn) {
      btn.addEventListener("click", function () {
        step.querySelectorAll(".opt").forEach(function (b) { b.classList.remove("picked"); });
        btn.classList.add("picked");
        answers[step.getAttribute("data-name")] = btn.textContent.trim();
        if (!started) { started = true; try { if (window.gtag) gtag("event", "quiz_start"); } catch (e) {} }
        setTimeout(function () {
          show(i + 1);
          if (i + 1 === CONFIG.QUESTIONS) { var n = document.getElementById("f-name"); if (window.innerWidth > 900) n.focus(); }
        }, 180);
      });
    });
  });
  back.addEventListener("click", function () { if (current > 0) show(current - 1); });

  /* A lead counts as qualified when they accept the price or the deposit */
  function qualified() {
    return answers.budget !== "I need to think about it";
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = form.elements.name.value.trim();
    var phone = form.elements.phone.value.replace(/[^\d+]/g, "");
    var err = document.getElementById("err");
    if (name.length < 2 || phone.replace(/\D/g, "").length < 7) { err.classList.add("show"); return; }
    err.classList.remove("show");

    var submit = document.getElementById("submit");
    submit.disabled = true; submit.textContent = "Sending...";

    var eventId = "lead_" + Date.now() + "_" + Math.random().toString(36).slice(2, 8);
    var payload = {
      source: "aligner_landing",
      name: name,
      phone: phone,
      concern: answers.concern || "",
      age: answers.age || "",
      timing: answers.timing || "",
      budget: answers.budget || "",
      qualified: qualified(),
      event_id: eventId,
      page: location.href.split("#")[0],
      submitted_at: new Date().toISOString()
    };
    ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "fbclid"].forEach(function (k) { payload[k] = form.elements[k].value; });

    function finish() {
      track("Lead", "generate_lead", { content_name: "smile_design_visit", qualified: payload.qualified }, eventId);
      steps.forEach(function (s) { s.classList.remove("active"); });
      nav.style.display = "none";
      bar.style.width = "100%";
      document.getElementById("done").classList.add("active");
      /* Until a webhook is connected, the thank you button carries the answers to WhatsApp so no lead is lost */
      var msg = "Hi Fixaligner, I would like to book my 10 minute scan.\nName: " + payload.name + "\nWould like to improve: " + payload.concern + "\nStart: " + payload.timing + "\nPrice: " + payload.budget;
      var wa = document.querySelector("#done a[href*=\"wa.me\"]");
      if (wa) wa.href = "https://wa.me/" + CONFIG.WHATSAPP + "?text=" + encodeURIComponent(msg);
      toForm();
    }

    if (!CONFIG.WEBHOOK_URL) { setTimeout(finish, 400); return; }
    fetch(CONFIG.WEBHOOK_URL, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) })
      .then(function (r) { if (!r.ok) throw new Error(r.status); finish(); })
      .catch(function () {
        submit.disabled = false; submit.textContent = "Request my visit";
        err.textContent = "Something went wrong. Please try again, or message us on WhatsApp.";
        err.classList.add("show");
      });
  });

  show(0);

  /* 4. Every "book" button goes straight to the form, centered on the screen */
  var quiz = form;
  /* centers the whole booking block (headline + form) in the space under the sticky header */
  function toForm() {
    var target = document.querySelector("#book .book-grid") || quiz;
    var header = document.querySelector(".top");
    var head = header ? header.getBoundingClientRect().height : 64;
    var vh = window.visualViewport ? window.visualViewport.height : window.innerHeight;
    var r = target.getBoundingClientRect(), avail = vh - head;
    var gap = r.height < avail ? (avail - r.height) / 2 : 12;
    window.scrollTo({ top: window.scrollY + r.top - head - gap, behavior: "smooth" });
  }
  document.querySelectorAll('a[href="#book"]').forEach(function (a) {
    a.addEventListener("click", function (e) { e.preventDefault(); toForm(); });
  });

  /* 5. Booking bar on phones: shows after the hero, hides while another book button
     (price card, form, final section) is on screen. The floating WhatsApp glides into the bar. */
  var stickyBar = document.getElementById("bar");
  var hero = document.querySelector(".hero");
  var blockers = [document.querySelector(".price-card .btn"), quiz, document.querySelector(".final")].filter(Boolean);
  var pastHero = false, seen = new Set();
  function update() {
    var on = pastHero && seen.size === 0;
    stickyBar.classList.toggle("show", on);
    document.body.classList.toggle("bar-on", on);
  }
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (en) { pastHero = !en[0].isIntersecting; update(); }).observe(hero);
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (x) { if (x.isIntersecting) seen.add(x.target); else seen.delete(x.target); });
      update();
    });
    blockers.forEach(function (el) { io.observe(el); });
    /* the closing section has its own WhatsApp button, so the floating one steps aside there */
    var waFloat = document.getElementById("wa-float"), fin = document.querySelector(".final");
    /* it also steps aside while the form is on screen, so it never covers the form */
    if (waFloat && fin) {
      var away = new Set();
      var wio = new IntersectionObserver(function (en) {
        en.forEach(function (x) { if (x.isIntersecting) away.add(x.target); else away.delete(x.target); });
        waFloat.classList.toggle("away", away.size > 0);
      }, { threshold: 0.25 });
      wio.observe(fin); wio.observe(quiz);
    }
  }
})();
