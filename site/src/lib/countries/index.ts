import en from "./en.json";
import ar from "./ar.json";
import el from "./el.json";
import ro from "./ro.json";
import ru from "./ru.json";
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
export type Locale = "en" | "ar" | "el" | "ro" | "ru";

export const COUNTRIES: Record<Locale, Country[]> = { en, ar, el, ro, ru };

/* Lebanese city and area pages (/marketing-agency-lebanon/<slug>), English only for now */
export const CITIES: Country[] = cities;
export const cityPath = (slug: string) => `/marketing-agency-lebanon/${slug}`;

/* ISO codes for schema areaServed */
export const ISO: Record<string, string> = {
  uae: "AE", "saudi-arabia": "SA", qatar: "QA", kuwait: "KW", cyprus: "CY", usa: "US", uk: "GB", canada: "CA", australia: "AU", jordan: "JO", iraq: "IQ", oman: "OM", bahrain: "BH", romania: "RO",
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
  (["ar", "el", "ro", "ru"] as const).forEach((l) => {
    if (getCountry(l, slug)) langs[l] = countryPath(l, slug);
  });
  return langs;
}

/* Price section on the country pages: heading, one honest line above the cards, and the prefilled WhatsApp text
   (inWhere is the country's "in" phrase, e.g. "in the UAE"). The prices themselves come from lib/prices.ts. */
export const PRICE_SECTION: Record<Locale, { prices: string; intro: string; wa: (inWhere: string) => string }> = {
  en: {
    prices: "Our prices",
    intro: "Our prices are the same in every country we work in, in US dollars. Ad budgets are paid directly to the platforms, separate from our fee.",
    wa: (i) => `Hi MK7, I'm ${i} and I'd like to know which of your services fit my business.`,
  },
  ar: {
    prices: "أسعارنا",
    intro: "أسعارنا هي نفسها في كل البلدان التي نعمل فيها، بالدولار الأميركي. ميزانيات الإعلانات تُدفع مباشرةً إلى المنصات، بشكل منفصل عن رسومنا.",
    wa: (i) => `مرحبا MK7، أنا ${i} وأريد أن أعرف أي خدماتكم تناسب عملي.`,
  },
  el: {
    prices: "Οι τιμές μας",
    intro: "Οι τιμές μας είναι ίδιες σε όλες τις χώρες όπου δραστηριοποιούμαστε, σε δολάρια ΗΠΑ. Ο προϋπολογισμός διαφήμισης πληρώνεται απευθείας στις πλατφόρμες, χωριστά από την αμοιβή μας.",
    wa: (i) => `Γεια σας, MK7! Είμαι ${i} και θα ήθελα να μάθω ποιες υπηρεσίες σας ταιριάζουν στην επιχείρησή μου.`,
  },
  ru: {
    prices: "Наши цены",
    intro: "Наши цены одинаковы во всех странах, где мы работаем, в долларах США. Рекламный бюджет оплачивается напрямую платформам, отдельно от нашей оплаты.",
    wa: (i) => `Здравствуйте, MK7! Мой бизнес ${i}, хочу узнать, какие ваши услуги мне подойдут.`,
  },
  ro: {
    prices: "Prețurile noastre",
    intro: "Prețurile noastre sunt aceleași în toate țările în care lucrăm, în dolari americani. Bugetul de reclame se plătește direct platformelor, separat de onorariul nostru.",
    wa: (i) => `Bună ziua, MK7! Sunt ${i} și aș vrea să aflu ce servicii mi se potrivesc.`,
  },
};

export const LABELS: Record<Locale, { why: string; whyAccent: string; sectors: string; sectorsAccent: string; local: string; faq: string; ready: string; others: string; lang: string; cta: string }> = {
  en: { why: "Why work with", whyAccent: "MK7.", sectors: "Where we", sectorsAccent: "can help.", local: "Money and rules", faq: "Common", ready: "Ready to grow", others: "Other countries we work in", lang: "English", cta: "Book a free strategy call" },
  ar: { why: "لماذا تعمل مع", whyAccent: "MK7؟", sectors: "القطاعات التي", sectorsAccent: "نخدمها.", local: "الأسعار والقوانين", faq: "أسئلة", ready: "جاهز للنمو", others: "دول أخرى نعمل فيها", lang: "العربية", cta: "احجز مكالمة استراتيجية مجانية" },
  el: { why: "Γιατί να συνεργαστείτε με", whyAccent: "την MK7.", sectors: "Πού μπορούμε", sectorsAccent: "να βοηθήσουμε.", local: "Τιμές και κανόνες", faq: "Συχνές", ready: "Έτοιμοι να αναπτυχθείτε", others: "Άλλες χώρες όπου δραστηριοποιούμαστε", lang: "Ελληνικά", cta: "Κλείστε δωρεάν κλήση στρατηγικής" },
  ru: { why: "Почему стоит работать с", whyAccent: "MK7.", sectors: "Где мы", sectorsAccent: "можем помочь.", local: "Цены и правила", faq: "Частые вопросы", ready: "Готовы расти", others: "Другие страны, где мы работаем", lang: "Русский", cta: "Записаться на бесплатную консультацию" },
  ro: { why: "De ce să lucrați cu", whyAccent: "MK7.", sectors: "Unde vă putem", sectorsAccent: "ajuta.", local: "Bani și reguli", faq: "Întrebări frecvente", ready: "Pregătiți să creșteți", others: "Alte țări în care lucrăm", lang: "Română", cta: "Programați un apel de strategie gratuit" },
};
