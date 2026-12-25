import type { DubaiPage } from "@/lib/dubai";
import type { ServiceArea } from "@/components/site/dubai-service";
import { websitePlans, adsPlans, seoPlans, socialPlans, priceNotes } from "@/lib/prices";
import EL from "@/lib/cyprus-ru.json";

/* Greek versions of the 6 Cyprus service pages (2026-12-25), served at /ru/<slug>.
   Copy in lib/cyprus-ru.json: Haiku translation of lib/cyprus.ts, titles set by hand to Russian search terms.
   Same rules as the English pages: no office in Cyprus, no client names, published USD prices only.
   Russian copy still needs a native reviewer. Never claim the team speaks Russian: client calls are in English. */

type Copy = Omit<DubaiPage, "plans" | "priceNotes">;
const P = EL.pages as unknown as Record<string, Copy>;

const PRICES: Record<string, Pick<DubaiPage, "plans" | "priceNotes">> = {
  "website-design-cyprus": { plans: websitePlans("ru"), priceNotes: priceNotes("ru", { which: true }) },
  "seo-agency-cyprus": { plans: seoPlans("ru"), priceNotes: priceNotes("ru") },
  "social-media-marketing-cyprus": { plans: socialPlans("ru"), priceNotes: priceNotes("ru") },
  "google-ads-agency-cyprus": { plans: adsPlans("ru"), priceNotes: priceNotes("ru", { platform: "Google" }) },
  "ecommerce-website-cyprus": { plans: websitePlans("ru"), priceNotes: priceNotes("ru", { which: true }) },
  "whatsapp-marketing-cyprus": {},
};

export const CYPRUS_RU_SLUGS = Object.keys(PRICES);

export const CYPRUS_RU: Record<string, DubaiPage> = Object.fromEntries(
  CYPRUS_RU_SLUGS.map((slug) => [slug, { ...P[slug], ...PRICES[slug] }]),
);

export const CYPRUS_RU_PAGES = [
  { href: "/ru/marketing-agency/cyprus", name: "Маркетинговое агентство на Кипре" },
  { href: "/ru/website-design-cyprus", name: "Создание сайтов" },
  { href: "/ru/seo-agency-cyprus", name: "SEO-продвижение" },
  { href: "/ru/social-media-marketing-cyprus", name: "Ведение соцсетей (SMM)" },
  { href: "/ru/google-ads-agency-cyprus", name: "Реклама Google Ads" },
  { href: "/ru/ecommerce-website-cyprus", name: "Интернет-магазины и Shopify" },
  { href: "/ru/whatsapp-marketing-cyprus", name: "WhatsApp-маркетинг" },
  { href: "/meta-ads-agency-cyprus", name: "Реклама в Meta (на английском)" },
];

export const CYPRUS_RU_AREA: ServiceArea = {
  city: "Limassol",
  country: "Cyprus",
  hub: { href: "/ru/marketing-agency/cyprus", name: "Маркетинговое агентство на Кипре" },
  pages: CYPRUS_RU_PAGES,
  businesses: EL.businesses,
  inPlace: "на Кипре",
  langs: "на нужных вам языках",
};
