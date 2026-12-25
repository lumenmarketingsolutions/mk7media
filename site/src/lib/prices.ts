import type { Plan } from "@/components/site/price-block";

/* MK7's published prices, in US dollars, the same in every country. One place for the numbers and the card text,
   so every country page (and its translations) shows the same prices. The Lebanon pages keep their own copies
   of the same numbers. Non-English text is listed in INTL-PRICE-REVIEW.md for a native speaker to check. */

export type PriceLang = "en" | "ar" | "fr" | "el" | "ro" | "ru";

export const PRICE = {
  website: [300, 500, 1000],
  ads: 400,
  seoSetup: 650,
  seoMonthly: 300,
  social: 300,
  video7: 700,
  video13: 1200,
} as const;

/* UAE dirham. The AED is pegged at 3.6725 per US dollar; amounts are rounded to the nearest 10 (300 -> AED 1,100).
   Only the UAE pages show it (withAed + priceNotes({ aed: true })). Schema prices stay in USD. */
export const AED_PER_USD = 3.6725;
export const aed = (usd: number) => Math.round((usd * AED_PER_USD) / 10) * 10;
export const fmtAed = (usd: number) => `AED ${aed(usd).toLocaleString("en-US")}`;

/* Unit labels and the "monthly" flag. English uses "/month" (offerSchema reads it); the others set monthly: true. */
const MONTH: Record<PriceLang, Pick<Plan, "unit" | "monthly">> = {
  en: { unit: "/month" },
  ar: { unit: "شهرياً", monthly: true },
  fr: { unit: "/mois", monthly: true },
  el: { unit: "/μήνα", monthly: true },
  ro: { unit: "/lună", monthly: true },
  ru: { unit: "/мес.", monthly: true },
};

const T = {
  en: {
    web: ["Up to 200 products", "Larger catalog", "Unlimited products + management"],
    shopifyPrefix: "Shopify store: ",
    webF: ["Website or online store with up to 200 products", "For catalogs of more than 200 products", "Unlimited products", "3 months of website management included"],
    ads: "Ads management",
    adsF: ["Campaigns planned, built and managed", "New creative tested regularly", "Weekly report on spend, cost per result and sales"],
    seo: ["SEO setup", "one-time", "Paid once, at the start", "Monthly SEO", "Ongoing SEO work after the setup"],
    social: ["Social media management", "Static posts and stories", "Content: 7 videos", "7 videos", "Content: 13 videos", "13 videos"],
    ov: {
      from: "From",
      web: "Website or online store",
      webF: ["$300: up to 200 products", "$500: larger catalog", "$1,000: unlimited products + 3 months of website management"],
      adsF: ["Meta, Google, TikTok or Snapchat ads", "Ad budget paid directly to the platform, separately"],
      seo: "SEO",
      seoUnit: "setup",
      seoExtra: "+ $300/month",
      seoF: ["One-time setup, then monthly SEO"],
      video: "Video content",
      videoF: ["7 videos: $700", "13 videos: $1,200"],
    },
    usd: "Prices in US dollars, the same in every country we work in.",
    aedNote: "AED amounts are approximate: the UAE dirham is pegged at 3.6725 per US dollar.",
    budget: (p: string) => `Your ad budget is paid directly to ${p}, separate from our management fee.`,
    which: "Not sure which package fits? Send us on WhatsApp what you sell and roughly how many products you have, and we will tell you.",
  },
  ar: {
    web: ["حتى 200 منتج", "كتالوج أكبر", "منتجات غير محدودة + إدارة"],
    shopifyPrefix: "متجر Shopify: ",
    webF: ["موقع أو متجر إلكتروني حتى 200 منتج", "لكتالوج يضم أكثر من 200 منتج", "عدد غير محدود من المنتجات", "3 أشهر من إدارة الموقع مشمولة"],
    ads: "إدارة الإعلانات",
    adsF: ["تخطيط الحملات وبناؤها وإدارتها", "اختبار إعلانات جديدة بشكل منتظم", "تقرير أسبوعي عن الإنفاق وتكلفة كل نتيجة والمبيعات"],
    seo: ["إعداد SEO", "مرة واحدة", "تُدفع مرة واحدة في البداية", "SEO شهري", "عمل SEO مستمر بعد الإعداد"],
    social: ["إدارة السوشيال ميديا", "منشورات ثابتة وستوريز", "محتوى: 7 فيديوهات", "7 فيديوهات", "محتوى: 13 فيديو", "13 فيديو"],
    ov: {
      from: "ابتداءً من",
      web: "موقع أو متجر إلكتروني",
      webF: ["300$: حتى 200 منتج", "500$: كتالوج أكبر", "1,000$: منتجات غير محدودة + 3 أشهر من إدارة الموقع"],
      adsF: ["إعلانات Meta أو Google أو TikTok أو Snapchat", "ميزانية الإعلانات تُدفع مباشرةً إلى المنصة بشكل منفصل"],
      seo: "SEO",
      seoUnit: "إعداد",
      seoExtra: "+ 300$ شهرياً",
      seoF: ["إعداد لمرة واحدة، ثم SEO شهري"],
      video: "محتوى فيديو",
      videoF: ["7 فيديوهات: 700$", "13 فيديو: 1,200$"],
    },
    usd: "الأسعار بالدولار الأميركي، وهي نفسها في كل البلدان التي نعمل فيها.",
    aedNote: "المبالغ بالدرهم الإماراتي تقريبية، فالدرهم مربوط بالدولار الأميركي بسعر ثابت قدره 3.6725 درهم للدولار.",
    budget: (p: string) => `ميزانية الإعلانات تُدفع مباشرةً إلى ${p}، وهي منفصلة عن رسوم الإدارة.`,
    which: "لست متأكداً أي باقة تناسبك؟ أخبرنا على WhatsApp بما تبيعه وبعدد منتجاتك تقريباً، وسنقترح عليك الباقة المناسبة.",
  },
  fr: {
    web: ["Jusqu’à 200 produits", "Catalogue plus grand", "Produits illimités + gestion"],
    shopifyPrefix: "Boutique Shopify : ",
    webF: ["Site ou boutique en ligne jusqu’à 200 produits", "Pour les catalogues de plus de 200 produits", "Produits illimités", "3 mois de gestion du site inclus"],
    ads: "Gestion des publicités",
    adsF: ["Campagnes planifiées, créées et gérées", "Nouvelles créations testées régulièrement", "Rapport hebdomadaire sur les dépenses, le coût par résultat et les ventes"],
    seo: ["Mise en place SEO", "une fois", "Payée une seule fois, au départ", "SEO mensuel", "Travail SEO continu après la mise en place"],
    social: ["Gestion des réseaux sociaux", "Publications statiques et stories", "Contenu : 7 vidéos", "7 vidéos", "Contenu : 13 vidéos", "13 vidéos"],
    ov: {
      from: "À partir de",
      web: "Site ou boutique en ligne",
      webF: ["300 $ : jusqu’à 200 produits", "500 $ : catalogue plus grand", "1 000 $ : produits illimités + 3 mois de gestion du site"],
      adsF: ["Publicités Meta, Google, TikTok ou Snapchat", "Budget publicitaire payé séparément, directement à la plateforme"],
      seo: "SEO",
      seoUnit: "mise en place",
      seoExtra: "+ 300 $/mois",
      seoF: ["Mise en place unique, puis SEO mensuel"],
      video: "Contenu vidéo",
      videoF: ["7 vidéos : 700 $", "13 vidéos : 1 200 $"],
    },
    usd: "Prix en dollars américains, identiques dans tous les pays où nous travaillons.",
    budget: (p: string) => `Votre budget publicitaire est payé directement à ${p}, séparément de nos frais de gestion.`,
    which: "Vous ne savez pas quel forfait choisir ? Dites-nous sur WhatsApp ce que vous vendez et combien de produits vous avez environ, et nous vous indiquerons le bon forfait.",
  },
  el: {
    web: ["Έως 200 προϊόντα", "Μεγαλύτερος κατάλογος", "Απεριόριστα προϊόντα + διαχείριση"],
    shopifyPrefix: "Κατάστημα Shopify: ",
    webF: ["Ιστοσελίδα ή ηλεκτρονικό κατάστημα έως 200 προϊόντα", "Για καταλόγους με περισσότερα από 200 προϊόντα", "Απεριόριστα προϊόντα", "Περιλαμβάνονται 3 μήνες διαχείρισης της ιστοσελίδας"],
    ads: "Διαχείριση διαφημίσεων",
    adsF: ["Σχεδιασμός, στήσιμο και διαχείριση καμπανιών", "Τακτικές δοκιμές νέων διαφημίσεων", "Εβδομαδιαία αναφορά για τη δαπάνη, το κόστος ανά αποτέλεσμα και τις πωλήσεις"],
    seo: ["Αρχική ρύθμιση SEO", "εφάπαξ", "Πληρώνεται μία φορά, στην αρχή", "Μηνιαίο SEO", "Συνεχής εργασία SEO μετά τη ρύθμιση"],
    social: ["Διαχείριση social media", "Στατικές αναρτήσεις και stories", "Περιεχόμενο: 7 βίντεο", "7 βίντεο", "Περιεχόμενο: 13 βίντεο", "13 βίντεο"],
    ov: {
      from: "Από",
      web: "Ιστοσελίδα ή ηλεκτρονικό κατάστημα",
      webF: ["$300: έως 200 προϊόντα", "$500: μεγαλύτερος κατάλογος", "$1.000: απεριόριστα προϊόντα + 3 μήνες διαχείρισης της ιστοσελίδας"],
      adsF: ["Διαφημίσεις σε Meta, Google, TikTok ή Snapchat", "Ο προϋπολογισμός διαφήμισης πληρώνεται χωριστά, απευθείας στην πλατφόρμα"],
      seo: "SEO",
      seoUnit: "ρύθμιση",
      seoExtra: "+ $300/μήνα",
      seoF: ["Εφάπαξ ρύθμιση, μετά μηνιαίο SEO"],
      video: "Περιεχόμενο βίντεο",
      videoF: ["7 βίντεο: $700", "13 βίντεο: $1.200"],
    },
    usd: "Τιμές σε δολάρια ΗΠΑ, ίδιες σε όλες τις χώρες όπου δραστηριοποιούμαστε.",
    budget: (p: string) => `Ο προϋπολογισμός διαφήμισης πληρώνεται απευθείας στην πλατφόρμα ${p}, χωριστά από την αμοιβή διαχείρισης.`,
    which: "Δεν είστε σίγουροι ποιο πακέτο σας ταιριάζει; Στείλτε μας στο WhatsApp τι πουλάτε και περίπου πόσα προϊόντα έχετε, και θα σας προτείνουμε το κατάλληλο πακέτο.",
  },
  ro: {
    web: ["Până la 200 de produse", "Catalog mai mare", "Produse nelimitate + administrare"],
    shopifyPrefix: "Magazin Shopify: ",
    webF: ["Site sau magazin online cu până la 200 de produse", "Pentru cataloage cu peste 200 de produse", "Produse nelimitate", "3 luni de administrare a site-ului incluse"],
    ads: "Administrarea reclamelor",
    adsF: ["Campanii planificate, construite și administrate", "Reclame noi testate regulat", "Raport săptămânal despre bugetul cheltuit, costul pe rezultat și vânzări"],
    seo: ["Configurare SEO", "o singură dată", "Se plătește o singură dată, la început", "SEO lunar", "Optimizare SEO continuă după configurare"],
    social: ["Administrare social media", "Postări statice și stories", "Conținut: 7 videoclipuri", "7 videoclipuri", "Conținut: 13 videoclipuri", "13 videoclipuri"],
    ov: {
      from: "De la",
      web: "Site sau magazin online",
      webF: ["$300: până la 200 de produse", "$500: catalog mai mare", "$1.000: produse nelimitate + 3 luni de administrare a site-ului"],
      adsF: ["Reclame pe Meta, Google, TikTok sau Snapchat", "Bugetul de reclame se plătește separat, direct platformei"],
      seo: "SEO",
      seoUnit: "configurare",
      seoExtra: "+ $300/lună",
      seoF: ["Configurare o singură dată, apoi SEO lunar"],
      video: "Conținut video",
      videoF: ["7 videoclipuri: $700", "13 videoclipuri: $1.200"],
    },
    usd: "Prețuri în dolari americani, aceleași în toate țările în care lucrăm.",
    budget: (p: string) => `Bugetul de reclame se plătește direct către ${p}, separat de onorariul nostru de administrare.`,
    which: "Nu știți ce pachet vi se potrivește? Scrieți-ne pe WhatsApp ce vindeți și cam câte produse aveți, și vă recomandăm pachetul potrivit.",
  },
  ru: {
    web: ["До 200 товаров", "Большой каталог", "Без ограничений + сопровождение"],
    shopifyPrefix: "Магазин Shopify: ",
    webF: ["Сайт или интернет-магазин до 200 товаров", "Для каталогов больше 200 товаров", "Без ограничения по количеству товаров", "3 месяца сопровождения сайта включены"],
    ads: "Ведение рекламы",
    adsF: ["Планирование, запуск и ведение кампаний", "Регулярное тестирование новых объявлений", "Еженедельный отчёт о расходах, стоимости результата и продажах"],
    seo: ["Настройка SEO", "разово", "Оплачивается один раз, в начале работы", "Ежемесячное SEO", "Постоянная работа над SEO после настройки"],
    social: ["Ведение соцсетей", "Статичные посты и stories", "Контент: 7 видео", "7 видео", "Контент: 13 видео", "13 видео"],
    ov: {
      from: "От",
      web: "Сайт или интернет-магазин",
      webF: ["$300: до 200 товаров", "$500: большой каталог", "$1.000: без ограничений + 3 месяца сопровождения сайта"],
      adsF: ["Реклама в Meta, Google, TikTok или Snapchat", "Рекламный бюджет оплачивается отдельно, напрямую платформе"],
      seo: "SEO",
      seoUnit: "настройка",
      seoExtra: "+ $300/мес.",
      seoF: ["Разовая настройка, затем ежемесячное SEO"],
      video: "Видеоконтент",
      videoF: ["7 видео: $700", "13 видео: $1.200"],
    },
    usd: "Цены в долларах США, одинаковые во всех странах, где мы работаем.",
    budget: (p: string) => `Рекламный бюджет вы оплачиваете напрямую ${p}, отдельно от нашей оплаты за ведение.`,
    which: "Не знаете, какой пакет вам подходит? Напишите нам в WhatsApp, что вы продаёте и примерно сколько у вас товаров, и мы подскажем подходящий пакет.",
  },
} as const;

/* Website or online store packages ($300 / $500 / $1,000). shopify adds "Shopify store: " to the names. */
export function websitePlans(lang: PriceLang = "en", { shopify = false } = {}): Plan[] {
  const t = T[lang];
  /* fr/el/ro write the word after a colon in lower case ("Boutique Shopify : jusqu’à…"). */
  const n = (s: string) =>
    !shopify ? s : t.shopifyPrefix + (lang === "en" ? s : s.charAt(0).toLocaleLowerCase(lang) + s.slice(1));
  return [
    { name: n(t.web[0]), price: PRICE.website[0], features: [t.webF[0]] },
    { name: n(t.web[1]), price: PRICE.website[1], features: [t.webF[1]] },
    { name: n(t.web[2]), price: PRICE.website[2], features: [t.webF[2], t.webF[3]] },
  ];
}

/* Ads management, $400/month, for any paid ads platform. */
export function adsPlans(lang: PriceLang = "en"): Plan[] {
  const t = T[lang];
  return [{ name: t.ads, price: PRICE.ads, ...MONTH[lang], features: [...t.adsF] }];
}

/* SEO: $650 setup, then $300/month. */
export function seoPlans(lang: PriceLang = "en"): Plan[] {
  const s = T[lang].seo;
  return [
    { name: s[0], price: PRICE.seoSetup, unit: s[1], features: [s[2]] },
    { name: s[3], price: PRICE.seoMonthly, ...MONTH[lang], features: [s[4]] },
  ];
}

/* Social media management ($300/month) and video content (7 videos $700, 13 videos $1,200). */
export function socialPlans(lang: PriceLang = "en"): Plan[] {
  const s = T[lang].social;
  return [
    { name: s[0], price: PRICE.social, ...MONTH[lang], features: [s[1]] },
    { name: s[2], price: PRICE.video7, features: [s[3]] },
    { name: s[4], price: PRICE.video13, features: [s[5]] },
  ];
}

/* Every published price, for the Service JSON-LD on pages that cover all services. */
export function allPlans(lang: PriceLang = "en"): Plan[] {
  return [...websitePlans(lang), ...adsPlans(lang), ...seoPlans(lang), ...socialPlans(lang)];
}

/* One card per service, for the country pages. Show these; put allPlans() in the schema. */
export function overviewPlans(lang: PriceLang = "en"): Plan[] {
  const t = T[lang];
  const o = t.ov;
  return [
    { name: o.web, from: o.from, price: PRICE.website[0], features: [...o.webF] },
    { name: t.ads, price: PRICE.ads, ...MONTH[lang], features: [...o.adsF] },
    { name: o.seo, price: PRICE.seoSetup, unit: o.seoUnit, extra: o.seoExtra, features: [...o.seoF] },
    { name: t.social[0], price: PRICE.social, ...MONTH[lang], features: [t.social[1]] },
    { name: o.video, from: o.from, price: PRICE.video7, features: [...o.videoF] },
  ];
}

/* Notes under the price cards. platform: who receives the ad budget, e.g. "Meta" or "TikTok and Snapchat". */
export function priceNotes(
  lang: PriceLang = "en",
  { platform, which = false, aed: showAed = false }: { platform?: string; which?: boolean; aed?: boolean } = {},
): string[] {
  const t = T[lang];
  const aedNote = showAed && "aedNote" in t ? [t.aedNote] : [];
  return [...(platform ? [t.budget(platform)] : []), t.usd, ...aedNote, ...(which ? [t.which] : [])];
}

/* UAE pages: adds the approximate dirham amount under each card's USD price ("About AED 1,100").
   The only card with a second price (extra) is the SEO overview card, whose extra is the monthly SEO fee. English and Arabic only. */
export function withAed(plans: Plan[], lang: "en" | "ar" = "en"): Plan[] {
  return plans.map((p) => {
    const monthly = p.unit === "/month" || p.monthly;
    const n = aed(p.price).toLocaleString("en-US");
    const m = aed(PRICE.seoMonthly).toLocaleString("en-US");
    const line =
      lang === "ar"
        ? `نحو ${n} درهم${monthly ? " شهرياً" : ""}${p.extra ? ` + ${m} درهم شهرياً` : ""}`
        : `About AED ${n}${monthly ? "/month" : ""}${p.extra ? ` + AED ${m}/month` : ""}`;
    return { ...p, aed: line };
  });
}

/* Canada pages: Canadians also use "$", so cards show "US$400" instead of "$400" (and "$300" in card text becomes "US$300"). */
const usd = (t: string) => t.replace(/(^|[^A-Z])\$(?=\d)/g, (_m, pre) => `${pre}US$`);
export function usdLabel(plans: Plan[]): Plan[] {
  return plans.map((p) => ({ ...p, cur: "US$", extra: p.extra && usd(p.extra), features: p.features.map(usd) }));
}

/* Labels for the PriceBlock buttons in each language. */
export const PRICE_LABELS: Record<PriceLang, { waLabel: string; emailLabel: string }> = {
  en: { waLabel: "Message us on WhatsApp", emailLabel: "Or send an email enquiry" },
  ar: { waLabel: "راسلنا على WhatsApp", emailLabel: "أو أرسل استفسارك بالبريد الإلكتروني" },
  fr: { waLabel: "Écrivez-nous sur WhatsApp", emailLabel: "Ou envoyez une demande par courriel" },
  el: { waLabel: "Στείλτε μας μήνυμα στο WhatsApp", emailLabel: "Ή στείλτε μας email" },
  ro: { waLabel: "Scrieți-ne pe WhatsApp", emailLabel: "Sau trimiteți-ne un e-mail" },
  ru: { waLabel: "Написать нам в WhatsApp", emailLabel: "Или отправьте запрос по email" },
};
