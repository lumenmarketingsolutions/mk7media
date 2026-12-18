import type { MetadataRoute } from "next";
export const dynamic = "force-static";
import { SERVICE_DEFS } from "@/lib/services";
import { getPosts } from "@/lib/blog";
import { BUILDS } from "@/lib/builds";
import { COUNTRIES, CITIES, countryPath, cityPath, type Locale } from "@/lib/countries";

const BASE = "https://mk7media.com";
// Lebanon landing pages (one per search MK7 already shows up for) and free tools
const LANDING = ["/seo-agency-lebanon", "/meta-ads-agency-lebanon", "/website-design-lebanon", "/ecommerce-website-lebanon", "/social-media-marketing-lebanon"];
// Lebanon pages added 2026-12-09 (Arabic versions under /ar too)
const LANDING_EN = ["/google-ads-agency-lebanon", "/shopify-developer-lebanon", "/geo-services-lebanon"];
const TOOLS = ["/tools", "/tools/meta-ads-budget-calculator", "/tools/roas-calculator", "/tools/website-cost-calculator"];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${BASE}/`, lastModified: now, priority: 1 },
    { url: `${BASE}/marketing-agency-lebanon`, lastModified: now, priority: 0.9 },
    ...LANDING.map((p) => ({ url: `${BASE}${p}`, lastModified: now, priority: 0.9 })),
    ...LANDING_EN.map((p) => ({ url: `${BASE}${p}`, lastModified: now, priority: 0.9 })),
    { url: `${BASE}/email-sms-marketing-lebanon`, lastModified: now, priority: 0.9 },
    { url: `${BASE}/ar/email-sms-marketing-lebanon`, lastModified: now, priority: 0.8 },
    ...TOOLS.map((p) => ({ url: `${BASE}${p}`, lastModified: now, priority: 0.7 })),
    // Arabic versions of the Lebanon pages
    { url: `${BASE}/ar`, lastModified: now, priority: 0.8 },
    ...[...LANDING, ...LANDING_EN].map((p) => ({ url: `${BASE}/ar${p}`, lastModified: now, priority: 0.8 })),
    // French versions of the Lebanon pages
    { url: `${BASE}/fr`, lastModified: now, priority: 0.8 },
    ...[...LANDING, ...LANDING_EN, "/email-sms-marketing-lebanon"].map((p) => ({ url: `${BASE}/fr${p}`, lastModified: now, priority: 0.8 })),
    // Country pages (English, Arabic for the Gulf, Greek for Cyprus)
    ...(["en", "ar", "el"] as Locale[]).flatMap((l) => COUNTRIES[l].map((c) => ({ url: `${BASE}${countryPath(l, c.slug)}`, lastModified: now, priority: l === "en" ? 0.9 : 0.8 }))),
    ...CITIES.map((c) => ({ url: `${BASE}${cityPath(c.slug)}`, lastModified: now, priority: 0.8 })),
    { url: `${BASE}/services`, lastModified: now, priority: 0.9 },
    ...SERVICE_DEFS.map((s) => ({ url: `${BASE}/services/${s.slug}`, lastModified: now, priority: 0.9 })),
    { url: `${BASE}/work`, lastModified: now, priority: 0.8 },
    ...BUILDS.map((b) => ({ url: `${BASE}/work/${b.slug}`, lastModified: now, priority: 0.7 })),
    { url: `${BASE}/about`, lastModified: now, priority: 0.7 },
    { url: `${BASE}/contact`, lastModified: now, priority: 0.7 },
    { url: `${BASE}/blog`, lastModified: now, priority: 0.7 },
    ...getPosts().map((p) => ({ url: `${BASE}/blog/${p.slug}`, lastModified: new Date(p.date), priority: 0.6 })),
  ];
}
