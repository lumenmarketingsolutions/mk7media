import { SITE } from "@/lib/site";

/** Structured data for search engines and AI answers (rendered as a JSON-LD script tag). */
export function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export const ORG_REF = { "@type": "MarketingAgency", "@id": `${SITE.url}/#org`, name: SITE.name, url: SITE.url };

export const crumbs = (items: [string, string][]) => ({
  "@type": "BreadcrumbList",
  itemListElement: [["Home", "/"], ...items].map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${SITE.url}${path === "/" ? "" : path}` })),
});

/* Founder (confirmed by MaryKate 2026-12-20). Referenced by @id from the home, about and blog schema. */
export const FOUNDER = {
  "@type": "Person",
  "@id": `${SITE.url}/about#founder`,
  name: "Marykate Ghazarian",
  jobTitle: "Founder",
  description: "Founder of MK7 Media and a web developer with 8 years of experience, working across websites, paid ads and AI automation.",
  url: `${SITE.url}/about`,
  worksFor: { "@id": `${SITE.url}/#org` },
  knowsAbout: ["Web development", "Shopify", "Meta Ads", "Google Ads", "AI automation", "WhatsApp automation"],
};
export const FOUNDER_REF = { "@type": "Person", "@id": `${SITE.url}/about#founder`, name: "Marykate Ghazarian", url: `${SITE.url}/about` };
