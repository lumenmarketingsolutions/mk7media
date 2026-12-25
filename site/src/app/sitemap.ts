import type { MetadataRoute } from "next";
export const dynamic = "force-static";
import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { SERVICE_DEFS } from "@/lib/services";
import { getPosts, getPostSlugsIn } from "@/lib/blog";
import { BUILDS } from "@/lib/builds";
import { COUNTRIES, CITIES, countryPath, cityPath, type Locale } from "@/lib/countries";

const BASE = "https://mk7media.com";
// Lebanon landing pages (one per search MK7 already shows up for) and free tools
const LANDING = ["/seo-agency-lebanon", "/meta-ads-agency-lebanon", "/website-design-lebanon", "/ecommerce-website-lebanon", "/social-media-marketing-lebanon"];
// Lebanon pages added 2026-12-09 (Arabic versions under /ar too)
const LANDING_EN = ["/google-ads-agency-lebanon", "/shopify-developer-lebanon", "/geo-services-lebanon"];
// Gulf pages added 2026-12-22 (English + Arabic, no French)
const GULF = ["/meta-ads-agency-kuwait", "/website-design-kuwait", "/seo-agency-kuwait", "/social-media-marketing-kuwait", "/google-ads-agency-kuwait", "/ecommerce-website-kuwait", "/whatsapp-marketing-kuwait", "/meta-ads-agency-uae", "/meta-ads-real-estate-dubai", "/industries/restaurants-dubai", "/industries/clinics-dubai", "/industries/beauty-salons-dubai", "/industries/home-services-dubai", "/website-design-dubai", "/seo-agency-dubai", "/social-media-marketing-dubai", "/google-ads-agency-dubai", "/ecommerce-website-dubai", "/whatsapp-marketing-dubai", "/shopify-developer-saudi-arabia", "/meta-ads-agency-qatar", "/website-design-qatar", "/seo-agency-qatar", "/social-media-marketing-qatar", "/google-ads-agency-qatar", "/ecommerce-website-qatar", "/whatsapp-marketing-qatar", "/meta-ads-agency-saudi-arabia", "/snapchat-ads-saudi-arabia", "/shopify-developer-uae", "/tiktok-snapchat-ads-uae", "/whatsapp-marketing-uae", "/meta-ads-agency-jordan", "/website-design-jordan", "/seo-agency-jordan", "/social-media-marketing-jordan", "/google-ads-agency-jordan", "/ecommerce-website-jordan", "/whatsapp-marketing-jordan", "/meta-ads-agency-iraq", "/website-design-iraq", "/seo-agency-iraq", "/social-media-marketing-iraq", "/google-ads-agency-iraq", "/ecommerce-website-iraq", "/whatsapp-marketing-iraq", "/website-design-saudi-arabia", "/seo-agency-saudi-arabia", "/social-media-marketing-saudi-arabia", "/google-ads-agency-saudi-arabia", "/whatsapp-marketing-saudi-arabia", "/website-design-cyprus", "/seo-agency-cyprus", "/social-media-marketing-cyprus", "/google-ads-agency-cyprus", "/ecommerce-website-cyprus", "/whatsapp-marketing-cyprus", "/website-design-uk", "/seo-agency-uk", "/google-ads-agency-uk", "/social-media-marketing-uk", "/ecommerce-website-uk", "/website-design-usa", "/seo-agency-usa", "/google-ads-agency-usa", "/meta-ads-agency-usa", "/crm-automation-usa", "/meta-ads-agency-oman", "/website-design-oman", "/seo-agency-oman", "/social-media-marketing-oman", "/google-ads-agency-oman", "/ecommerce-website-oman", "/whatsapp-marketing-oman", "/meta-ads-agency-bahrain", "/website-design-bahrain", "/seo-agency-bahrain", "/social-media-marketing-bahrain", "/google-ads-agency-bahrain", "/ecommerce-website-bahrain", "/whatsapp-marketing-bahrain"];
/* Gulf pages that also have an Arabic version (/ar/...). */
const GULF_AR = ["/meta-ads-real-estate-dubai", "/ecommerce-website-dubai", "/whatsapp-marketing-dubai", "/industries/restaurants-dubai", "/industries/clinics-dubai", "/industries/beauty-salons-dubai", "/industries/home-services-dubai", "/meta-ads-agency-kuwait", "/website-design-kuwait", "/seo-agency-kuwait", "/social-media-marketing-kuwait", "/google-ads-agency-kuwait", "/ecommerce-website-kuwait", "/whatsapp-marketing-kuwait", "/website-design-qatar", "/seo-agency-qatar", "/social-media-marketing-qatar", "/google-ads-agency-qatar", "/ecommerce-website-qatar", "/whatsapp-marketing-qatar", "/website-design-dubai", "/seo-agency-dubai", "/social-media-marketing-dubai", "/google-ads-agency-dubai", "/meta-ads-agency-uae", "/shopify-developer-saudi-arabia", "/meta-ads-agency-qatar", "/meta-ads-agency-saudi-arabia", "/snapchat-ads-saudi-arabia", "/shopify-developer-uae", "/tiktok-snapchat-ads-uae", "/whatsapp-marketing-uae", "/meta-ads-agency-jordan", "/website-design-jordan", "/seo-agency-jordan", "/social-media-marketing-jordan", "/google-ads-agency-jordan", "/ecommerce-website-jordan", "/whatsapp-marketing-jordan", "/meta-ads-agency-iraq", "/website-design-iraq", "/seo-agency-iraq", "/social-media-marketing-iraq", "/google-ads-agency-iraq", "/ecommerce-website-iraq", "/whatsapp-marketing-iraq", "/website-design-saudi-arabia", "/seo-agency-saudi-arabia", "/social-media-marketing-saudi-arabia", "/google-ads-agency-saudi-arabia", "/whatsapp-marketing-saudi-arabia", "/meta-ads-agency-oman", "/website-design-oman", "/seo-agency-oman", "/social-media-marketing-oman", "/google-ads-agency-oman", "/ecommerce-website-oman", "/whatsapp-marketing-oman", "/meta-ads-agency-bahrain", "/website-design-bahrain", "/seo-agency-bahrain", "/social-media-marketing-bahrain", "/google-ads-agency-bahrain", "/ecommerce-website-bahrain", "/whatsapp-marketing-bahrain"];
/* English-only country service pages outside the Gulf. */
const WORLD_EN = ["/meta-ads-agency-australia", "/meta-ads-agency-uk", "/meta-ads-agency-cyprus", "/meta-ads-agency-canada", "/shopify-developer-canada", "/meta-ads-agency-romania"];
const TOOLS = ["/tools", "/tools/meta-ads-budget-calculator", "/tools/roas-calculator", "/tools/website-cost-calculator"];

/* Real last-modified dates: the latest git commit that touched the files a page is built from.
   Falls back to the build time if git history is not available. */
const BUILD_TIME = new Date();
const cache = new Map<string, Date>();
// CI checks out a shallow clone (one commit); fetch the full history once so dates are real.
try {
  if (execFileSync("git", ["rev-parse", "--is-shallow-repository"], { encoding: "utf8" }).trim() === "true") {
    execFileSync("git", ["fetch", "--unshallow", "--quiet"], { stdio: "ignore", timeout: 60_000 });
  }
} catch {
  /* offline or no git: dates fall back to the build time */
}
function changed(...files: string[]): Date {
  const list = files.filter((f) => existsSync(f));
  const key = list.join("|");
  if (cache.has(key)) return cache.get(key)!;
  let d = BUILD_TIME;
  if (list.length) {
    try {
      const out = execFileSync("git", ["log", "-1", "--format=%cI", "--", ...list], { encoding: "utf8" }).trim();
      if (out) d = new Date(out);
    } catch {
      /* no git: keep build time */
    }
  }
  cache.set(key, d);
  return d;
}
const page = (route: string) => `src/app${route === "/" ? "" : route}/page.tsx`;
const SVC_FILES = ["src/lib/services.ts", "src/lib/service-guides.json", "src/app/services/[slug]/page.tsx"];
const COUNTRY_TEMPLATE = "src/components/site/country-landing.tsx";

export default function sitemap(): MetadataRoute.Sitemap {
  const at = (route: string, extra: string[] = []) => changed(page(route), ...extra);
  return [
    { url: `${BASE}/`, lastModified: at("/", ["src/lib/faqs.ts"]), priority: 1 },
    { url: `${BASE}/marketing-agency-lebanon`, lastModified: at("/marketing-agency-lebanon"), priority: 0.9 },
    ...[...LANDING, ...LANDING_EN, "/email-sms-marketing-lebanon"].map((p) => ({ url: `${BASE}${p}`, lastModified: at(p), priority: 0.9 })),
    ...GULF.map((p) => ({ url: `${BASE}${p}`, lastModified: at(p), priority: 0.9 })),
    ...WORLD_EN.map((p) => ({ url: `${BASE}${p}`, lastModified: at(p), priority: 0.9 })),
    ...TOOLS.map((p) => ({ url: `${BASE}${p}`, lastModified: at(p), priority: 0.7 })),
    // Arabic versions of the Lebanon pages
    { url: `${BASE}/ar`, lastModified: at("/ar"), priority: 0.8 },
    ...[...LANDING, ...LANDING_EN, "/email-sms-marketing-lebanon"].map((p) => ({ url: `${BASE}/ar${p}`, lastModified: at(`/ar${p}`), priority: 0.8 })),
    ...GULF_AR.map((p) => ({ url: `${BASE}/ar${p}`, lastModified: at(`/ar${p}`), priority: 0.8 })),
    // Greek versions of the Cyprus service pages (2026-12-25)
    ...["/website-design-cyprus", "/seo-agency-cyprus", "/social-media-marketing-cyprus", "/google-ads-agency-cyprus", "/ecommerce-website-cyprus", "/whatsapp-marketing-cyprus"].map((p) => ({ url: `${BASE}/el${p}`, lastModified: changed("src/lib/cyprus-el.json", `src/app/el${p}/page.tsx`), priority: 0.8 })),
    // Greek and Russian translations of blog posts (2026-12-25)
    ...(["el", "ru"] as const).flatMap((l) => getPostSlugsIn(l).map((slug) => ({ url: `${BASE}/${l}/blog/${slug}`, lastModified: changed(`content/blog-${l}/${slug}.md`), priority: 0.6 }))),
    // Russian versions of the Cyprus service pages (2026-12-25)
    ...["/website-design-cyprus", "/seo-agency-cyprus", "/social-media-marketing-cyprus", "/google-ads-agency-cyprus", "/ecommerce-website-cyprus", "/whatsapp-marketing-cyprus"].map((p) => ({ url: `${BASE}/ru${p}`, lastModified: changed("src/lib/cyprus-ru.json", `src/app/ru${p}/page.tsx`), priority: 0.8 })),
    // French versions of the Lebanon pages
    { url: `${BASE}/fr`, lastModified: at("/fr"), priority: 0.8 },
    ...[...LANDING, ...LANDING_EN, "/email-sms-marketing-lebanon"].map((p) => ({ url: `${BASE}/fr${p}`, lastModified: at(`/fr${p}`), priority: 0.8 })),
    { url: `${BASE}/fr/meta-ads-agency-canada`, lastModified: at("/fr/meta-ads-agency-canada"), priority: 0.8 },
    { url: `${BASE}/fr/shopify-developer-canada`, lastModified: at("/fr/shopify-developer-canada"), priority: 0.8 },
    // Country pages (English, Arabic for the Gulf, Greek for Cyprus)
    ...(["en", "ar", "el", "ro", "ru"] as Locale[]).flatMap((l) =>
      COUNTRIES[l].map((c) => ({
        url: `${BASE}${countryPath(l, c.slug)}`,
        lastModified: changed(`src/lib/countries/${l}.json`, COUNTRY_TEMPLATE),
        priority: l === "en" ? 0.9 : 0.8,
      })),
    ),
    ...CITIES.map((c) => ({ url: `${BASE}${cityPath(c.slug)}`, lastModified: changed("src/lib/countries/cities.json", COUNTRY_TEMPLATE), priority: 0.8 })),
    { url: `${BASE}/services`, lastModified: at("/services", ["src/lib/services.ts"]), priority: 0.9 },
    ...SERVICE_DEFS.map((s) => ({ url: `${BASE}/services/${s.slug}`, lastModified: changed(...SVC_FILES), priority: 0.9 })),
    { url: `${BASE}/work`, lastModified: at("/work", ["src/lib/builds.ts"]), priority: 0.8 },
    ...BUILDS.map((b) => ({ url: `${BASE}/work/${b.slug}`, lastModified: changed("src/lib/builds.ts", "src/app/work/[slug]/page.tsx"), priority: 0.7 })),
    { url: `${BASE}/industries/jewellery-lebanon`, lastModified: at("/industries/jewellery-lebanon"), priority: 0.8 },
    { url: `${BASE}/industries/home-decor-lebanon`, lastModified: at("/industries/home-decor-lebanon"), priority: 0.8 },
    { url: `${BASE}/industries/fashion-lebanon`, lastModified: at("/industries/fashion-lebanon"), priority: 0.8 },
    { url: `${BASE}/industries/restaurants-lebanon`, lastModified: at("/industries/restaurants-lebanon"), priority: 0.8 },
    { url: `${BASE}/industries/home-services-usa`, lastModified: at("/industries/home-services-usa"), priority: 0.8 },
    { url: `${BASE}/industries/cleaning-business-marketing`, lastModified: at("/industries/cleaning-business-marketing"), priority: 0.8 },
    { url: `${BASE}/white-label`, lastModified: at("/white-label"), priority: 0.8 },
    { url: `${BASE}/free-audit`, lastModified: at("/free-audit"), priority: 0.8 },
    { url: `${BASE}/about`, lastModified: at("/about"), priority: 0.7 },
    { url: `${BASE}/contact`, lastModified: at("/contact"), priority: 0.7 },
    { url: `${BASE}/blog`, lastModified: changed("content/blog"), priority: 0.7 },
    ...getPosts().map((p) => ({ url: `${BASE}/blog/${p.slug}`, lastModified: changed(`content/blog/${p.slug}.md`), priority: 0.6 })),
  ];
}
