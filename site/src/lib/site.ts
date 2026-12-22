export const SITE = {
  name: "MK7 Media",
  url: "https://mk7media.com",
  city: "Beirut, Lebanon",
  whatsapp: "96179018107",
  whatsappPretty: "+961 79 018 107",
  instagram: "mk7_media",
  email: "mary@mk7media.com",
};

export type Service = {
  slug: string;
  name: string;
  short: string; // one line, outcome first
  group: "Grow" | "Sell" | "Systems";
};

export const SERVICES: Service[] = [
  { slug: "paid-ads", name: "Paid Ads", short: "Meta, Google, YouTube and TikTok ads built around sales.", group: "Grow" },
  { slug: "meta-ads", name: "Meta Ads", short: "Facebook, Instagram and click to WhatsApp ads judged by sales.", group: "Grow" },
  { slug: "google-ads", name: "Google Ads", short: "Search, Shopping and Performance Max for people ready to buy.", group: "Grow" },
  { slug: "ecommerce", name: "Ecommerce Growth", short: "More profitable sales from the store you already run.", group: "Sell" },
  { slug: "shopify-development", name: "Shopify Development", short: "Shopify stores built, customised and fixed to sell.", group: "Sell" },
  { slug: "whatsapp-automation", name: "WhatsApp Marketing", short: "Chats that answer themselves and sales your pixel can see.", group: "Systems" },
  { slug: "websites", name: "Websites", short: "Fast sites that turn visitors into calls, orders and leads.", group: "Sell" },
  { slug: "ai-automation", name: "AI Automation", short: "Your tools talking to each other, so your team stops copy pasting.", group: "Systems" },
  { slug: "ai-agents", name: "AI Agents", short: "AI teammates that answer, qualify and book on WhatsApp.", group: "Systems" },
  { slug: "crm", name: "CRM Development", short: "A HighLevel setup where no lead slips through.", group: "Systems" },
  { slug: "custom-software", name: "Custom Software", short: "Web apps, portals and SaaS built around your business.", group: "Systems" },
  { slug: "content-social", name: "Content & Social", short: "Reels and ad creative people stop scrolling for.", group: "Grow" },
  { slug: "seo", name: "SEO", short: "Found on Google and in AI answers when buyers go looking.", group: "Grow" },
];

export const NAV = [
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
];

export const CTA_HREF = "/contact";
export const CTA_LABEL = "Book a free strategy call";

/* Long titles drop the " | MK7 Media" suffix so Google does not cut them off (about 60 characters fit; 48 + 12-character suffix = 60). */
export const seoTitle = (t: string) => (t.length > 48 ? { absolute: t } : t);

/* Google tracking (GA4 + Google Ads). Empty values = the tag is not loaded. */
export const TRACKING = {
  gaId: "G-8FMRK14CVZ", // GA4 property "mk7media.com" (564339247)
  adsId: "",
  adsLabels: { whatsapp: "", form: "", call: "" },
};

/* Google Business Profile rating. Update rating/count when new reviews come in. */
/* The one factual description of MK7 used across the site, schema and llms.txt, so AI tools see the same facts everywhere. */
export const ABOUT_MK7 =
  "MK7 Media is an AI-powered digital marketing agency based in Beirut, Lebanon, that helps businesses grow through ads, websites, content and AI automation, for clients in Lebanon and worldwide.";
export const TEAM_SIZE = 12;

export const GOOGLE_REVIEWS = {
  rating: "5.0",
  count: 6,
  url: "https://www.google.com/maps/place/?q=place_id:ChIJJdggsfPYXWsRp1JNB1LKinE",
};
