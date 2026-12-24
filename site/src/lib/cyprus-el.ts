import type { DubaiPage } from "@/lib/dubai";
import type { ServiceArea } from "@/components/site/dubai-service";
import { websitePlans, adsPlans, seoPlans, socialPlans, priceNotes } from "@/lib/prices";
import EL from "@/lib/cyprus-el.json";

/* Greek versions of the 6 Cyprus service pages (2026-12-25), served at /el/<slug>.
   Copy in lib/cyprus-el.json: Haiku translation of lib/cyprus.ts, titles set by hand to Greek search terms.
   Same rules as the English pages: no office in Cyprus, no client names, published USD prices only.
   Greek copy still needs a native reviewer (see INTL-PRICE-REVIEW.md). */

type Copy = Omit<DubaiPage, "plans" | "priceNotes">;
const P = EL.pages as unknown as Record<string, Copy>;

const PRICES: Record<string, Pick<DubaiPage, "plans" | "priceNotes">> = {
  "website-design-cyprus": { plans: websitePlans("el"), priceNotes: priceNotes("el", { which: true }) },
  "seo-agency-cyprus": { plans: seoPlans("el"), priceNotes: priceNotes("el") },
  "social-media-marketing-cyprus": { plans: socialPlans("el"), priceNotes: priceNotes("el") },
  "google-ads-agency-cyprus": { plans: adsPlans("el"), priceNotes: priceNotes("el", { platform: "Google" }) },
  "ecommerce-website-cyprus": { plans: websitePlans("el"), priceNotes: priceNotes("el", { which: true }) },
  "whatsapp-marketing-cyprus": {},
};

export const CYPRUS_EL_SLUGS = Object.keys(PRICES);

export const CYPRUS_EL: Record<string, DubaiPage> = Object.fromEntries(
  CYPRUS_EL_SLUGS.map((slug) => [slug, { ...P[slug], ...PRICES[slug] }]),
);

export const CYPRUS_EL_PAGES = [
  { href: "/el/marketing-agency/cyprus", name: "Εταιρεία marketing στην Κύπρο" },
  { href: "/el/website-design-cyprus", name: "Κατασκευή ιστοσελίδων" },
  { href: "/el/seo-agency-cyprus", name: "SEO" },
  { href: "/el/social-media-marketing-cyprus", name: "Social media marketing" },
  { href: "/el/google-ads-agency-cyprus", name: "Διαφήμιση Google Ads" },
  { href: "/el/ecommerce-website-cyprus", name: "Ηλεκτρονικά καταστήματα και Shopify" },
  { href: "/el/whatsapp-marketing-cyprus", name: "WhatsApp marketing" },
  { href: "/meta-ads-agency-cyprus", name: "Διαφήμιση Meta (στα αγγλικά)" },
];

export const CYPRUS_EL_AREA: ServiceArea = {
  city: "Limassol",
  country: "Cyprus",
  hub: { href: "/el/marketing-agency/cyprus", name: "Εταιρεία marketing στην Κύπρο" },
  pages: CYPRUS_EL_PAGES,
  businesses: EL.businesses,
  inPlace: "στην Κύπρο",
  langs: "στα ελληνικά και στα αγγλικά",
};
