"use client";

import Script from "next/script";
import { useEffect } from "react";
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

export function trackFormSubmit(service?: string) {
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

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a) return;
      const href = a.getAttribute("href") || "";
      const base = { page_path: location.pathname, link_location: where(a) };
      if (/wa\.me|whatsapp\.com/.test(href)) {
        window.gtag?.("event", "whatsapp_click", { ...base, package: a.getAttribute("data-package") || "" });
        adsConversion(TRACKING.adsLabels.whatsapp);
        window.fbq?.("track", "Contact", { content_name: "WhatsApp", content_category: location.pathname });
      } else if (href.startsWith("tel:")) {
        window.gtag?.("event", "call_click", base);
        adsConversion(TRACKING.adsLabels.call);
        window.fbq?.("track", "Contact", { content_name: "Phone", content_category: location.pathname });
      } else if (href.startsWith("mailto:")) {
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
