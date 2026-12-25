"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/* Footer links to the Arabic and French versions of the Lebanon service pages, shown only on pages that have them. */
const TRANSLATED = [
  "/marketing-agency-lebanon",
  "/seo-agency-lebanon",
  "/meta-ads-agency-lebanon",
  "/google-ads-agency-lebanon",
  "/website-design-lebanon",
  "/ecommerce-website-lebanon",
  "/shopify-developer-lebanon",
  "/social-media-marketing-lebanon",
  "/email-sms-marketing-lebanon",
  "/geo-services-lebanon",
];

/* Gulf pages: Arabic version only, no French. */
const AR_ONLY = ["/meta-ads-agency-kuwait", "/website-design-kuwait", "/seo-agency-kuwait", "/social-media-marketing-kuwait", "/google-ads-agency-kuwait", "/ecommerce-website-kuwait", "/whatsapp-marketing-kuwait", "/website-design-qatar", "/seo-agency-qatar", "/social-media-marketing-qatar", "/google-ads-agency-qatar", "/ecommerce-website-qatar", "/whatsapp-marketing-qatar", "/website-design-dubai", "/seo-agency-dubai", "/social-media-marketing-dubai", "/google-ads-agency-dubai", "/meta-ads-agency-uae", "/shopify-developer-saudi-arabia", "/meta-ads-agency-qatar", "/meta-ads-agency-saudi-arabia", "/snapchat-ads-saudi-arabia", "/shopify-developer-uae", "/tiktok-snapchat-ads-uae", "/whatsapp-marketing-uae", "/marketing-agency/uae", "/marketing-agency/saudi-arabia", "/marketing-agency/qatar", "/marketing-agency/kuwait", "/marketing-agency/jordan", "/marketing-agency/iraq", "/meta-ads-agency-jordan", "/website-design-jordan", "/seo-agency-jordan", "/social-media-marketing-jordan", "/google-ads-agency-jordan", "/ecommerce-website-jordan", "/whatsapp-marketing-jordan", "/meta-ads-agency-iraq", "/website-design-iraq", "/seo-agency-iraq", "/social-media-marketing-iraq", "/google-ads-agency-iraq", "/ecommerce-website-iraq", "/whatsapp-marketing-iraq", "/website-design-saudi-arabia", "/seo-agency-saudi-arabia", "/social-media-marketing-saudi-arabia", "/google-ads-agency-saudi-arabia", "/whatsapp-marketing-saudi-arabia", "/meta-ads-agency-oman", "/website-design-oman", "/seo-agency-oman", "/social-media-marketing-oman", "/google-ads-agency-oman", "/ecommerce-website-oman", "/whatsapp-marketing-oman", "/meta-ads-agency-bahrain", "/website-design-bahrain", "/seo-agency-bahrain", "/social-media-marketing-bahrain", "/google-ads-agency-bahrain", "/ecommerce-website-bahrain", "/whatsapp-marketing-bahrain", "/ecommerce-website-dubai", "/whatsapp-marketing-dubai", "/meta-ads-real-estate-dubai", "/industries/restaurants-dubai", "/industries/clinics-dubai", "/industries/beauty-salons-dubai", "/industries/home-services-dubai"];

/* Cyprus pages with Greek and Russian versions (2026-12-25). */
const CY_EL_RU = ["/marketing-agency/cyprus", "/website-design-cyprus", "/seo-agency-cyprus", "/social-media-marketing-cyprus", "/google-ads-agency-cyprus", "/ecommerce-website-cyprus", "/whatsapp-marketing-cyprus"];

/* Pages with a French version only (Canada). */
const FR_ONLY = ["/meta-ads-agency-canada", "/shopify-developer-canada"];

export function LangLinks() {
  const path = (usePathname() || "/").replace(/\/$/, "") || "/";
  if (path === "/marketing-agency/romania")
    return (
      <p className="text-[13px] text-muted">
        <Link href={`/ro${path}`} lang="ro" hrefLang="ro" className="underline decoration-line underline-offset-4 hover:text-text">
          Citiți această pagină în română
        </Link>
      </p>
    );
  if (CY_EL_RU.includes(path))
    return (
      <p className="flex flex-wrap gap-x-5 gap-y-1 text-[13px] text-muted">
        <Link href={`/el${path}`} lang="el" hrefLang="el" className="underline decoration-line underline-offset-4 hover:text-text">
          Διαβάστε αυτή τη σελίδα στα ελληνικά
        </Link>
        <Link href={`/ru${path}`} lang="ru" hrefLang="ru" className="underline decoration-line underline-offset-4 hover:text-text">
          Читать эту страницу на русском
        </Link>
      </p>
    );
  if (FR_ONLY.includes(path))
    return (
      <p className="text-[13px] text-muted">
        <Link href={`/fr${path}`} lang="fr" hrefLang="fr" className="underline decoration-line underline-offset-4 hover:text-text">
          Lire cette page en français
        </Link>
      </p>
    );
  if (AR_ONLY.includes(path))
    return (
      <p className="text-[13px] text-muted">
        <Link href={`/ar${path}`} lang="ar" dir="rtl" hrefLang="ar" className="underline decoration-line underline-offset-4 hover:text-text">
          اقرأ هذه الصفحة بالعربية
        </Link>
      </p>
    );
  if (!TRANSLATED.includes(path)) return null;
  const ar = path === "/marketing-agency-lebanon" ? "/ar" : `/ar${path}`;
  const fr = path === "/marketing-agency-lebanon" ? "/fr" : `/fr${path}`;
  return (
    <p className="text-[13px] text-muted">
      <Link href={ar} lang="ar" dir="rtl" hrefLang="ar" className="underline decoration-line underline-offset-4 hover:text-text">
        اقرأ هذه الصفحة بالعربية
      </Link>
      {" · "}
      <Link href={fr} lang="fr" hrefLang="fr" className="underline decoration-line underline-offset-4 hover:text-text">
        Lire cette page en français
      </Link>
    </p>
  );
}
