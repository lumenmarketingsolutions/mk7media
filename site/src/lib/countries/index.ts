import en from "./en.json";
import ar from "./ar.json";
import el from "./el.json";
import ro from "./ro.json";
import cities from "./cities.json";

/* Country landing pages (/marketing-agency/<slug>), with Arabic versions for the Gulf and Greek for Cyprus.
   Copy lives in the JSON files; the page template is components/site/country-landing.tsx. */

export type Item = { n: string; l: string };
export type Country = {
  slug: string;
  country: string;
  in: string;
  cities: string[];
  title: string;
  description: string;
  eyebrow: string;
  h1a: string;
  h1b: string;
  lede: string;
  intro: string[];
  why: Item[];
  sectors: Item[];
  /* Currency, tax and advertising or data rules for this market. */
  local?: Item[];
  faq: { q: string; a: string }[];
  pages?: { href: string; name: string }[]; // country-specific service pages (English page only)
};
export type Locale = "en" | "ar" | "el" | "ro";

export const COUNTRIES: Record<Locale, Country[]> = { en, ar, el, ro };

/* Lebanese city and area pages (/marketing-agency-lebanon/<slug>), English only for now */
export const CITIES: Country[] = cities;
export const cityPath = (slug: string) => `/marketing-agency-lebanon/${slug}`;

/* ISO codes for schema areaServed */
export const ISO: Record<string, string> = {
  uae: "AE", "saudi-arabia": "SA", qatar: "QA", kuwait: "KW", cyprus: "CY", usa: "US", uk: "GB", canada: "CA", australia: "AU", jordan: "JO", iraq: "IQ", romania: "RO",
};

export function getCountry(locale: Locale, slug: string) {
  return COUNTRIES[locale].find((c) => c.slug === slug);
}

export function countryPath(locale: Locale, slug: string) {
  return `${locale === "en" ? "" : `/${locale}`}/marketing-agency/${slug}`;
}

/* hreflang map for one country: English always, plus any translation that exists */
export function countryLanguages(slug: string) {
  const langs: Record<string, string> = { en: countryPath("en", slug), "x-default": countryPath("en", slug) };
  (["ar", "el", "ro"] as const).forEach((l) => {
    if (getCountry(l, slug)) langs[l] = countryPath(l, slug);
  });
  return langs;
}

export const LABELS: Record<Locale, { why: string; whyAccent: string; sectors: string; sectorsAccent: string; local: string; faq: string; ready: string; others: string; lang: string; cta: string }> = {
  en: { why: "Why work with", whyAccent: "MK7.", sectors: "Where we", sectorsAccent: "can help.", local: "Money and rules", faq: "Common", ready: "Ready to grow", others: "Other countries we work in", lang: "English", cta: "Book a free strategy call" },
  ar: { why: "لماذا تعمل مع", whyAccent: "MK7؟", sectors: "القطاعات التي", sectorsAccent: "نخدمها.", local: "الأسعار والقوانين", faq: "أسئلة", ready: "جاهز للنمو", others: "دول أخرى نعمل فيها", lang: "العربية", cta: "احجز مكالمة استراتيجية مجانية" },
  el: { why: "Γιατί να συνεργαστείτε με", whyAccent: "την MK7.", sectors: "Πού μπορούμε", sectorsAccent: "να βοηθήσουμε.", local: "Τιμές και κανόνες", faq: "Συχνές", ready: "Έτοιμοι να αναπτυχθείτε", others: "Άλλες χώρες όπου εργαζόμαστε", lang: "Ελληνικά", cta: "Κλείστε δωρεάν κλήση στρατηγικής" },
  ro: { why: "De ce să lucrați cu", whyAccent: "MK7.", sectors: "Unde vă putem", sectorsAccent: "ajuta.", local: "Bani și reguli", faq: "Întrebări frecvente", ready: "Pregătiți să creșteți", others: "Alte țări în care lucrăm", lang: "Română", cta: "Programați un apel de strategie gratuit" },
};
