import type { Metadata } from "next";
import Link from "next/link";
import { Shell } from "@/components/site/shell";
import { RevealHeading, FadeUp } from "@/components/site/reveal";
import { Cta } from "@/components/site/cta";
import { PriceBlock, offerSchema, type Plan } from "@/components/site/price-block";
import { SITE, CTA_HREF, CTA_LABEL } from "@/lib/site";
import type { Part } from "@/lib/services";

/* Landing page for "google ads agency lebanon" searches. */

const PATH = "/google-ads-agency-lebanon";

export const metadata: Metadata = {
  title: { absolute: "Google Ads Agency in Lebanon: PPC Management in Beirut" },
  description:
    "Google Ads agency in Lebanon: Search, Shopping, Performance Max and YouTube campaigns run from Beirut, with conversion tracking set up before launch.",
  alternates: { canonical: PATH, languages: { en: PATH, ar: `/ar${PATH}`, fr: `/fr${PATH}`, "x-default": PATH } },
};

const UPDATED = "20 December 2026";
const EYEBROW = "Google Ads · Beirut, Lebanon";
const LEDE =
  "Google Ads management in Lebanon for businesses that want to show up the moment someone searches for what they sell, and pay only for clicks that can turn into customers.";
const PLANS: Plan[] = [
  {
    "name": "Ads management",
    "price": 400,
    "unit": "/month",
    "features": [
      "Campaigns planned, built and managed",
      "New creative tested regularly",
      "Weekly report on spend, cost per result and sales"
    ]
  }
];
const PRICE_NOTES = [
  "Your ad budget is paid directly to Google, separate from our management fee.",
  "Prices in US dollars."
];
const WHO = [
  "Businesses people already search for on Google, like clinics, contractors and services",
  "Online stores that want their products on Google Shopping",
  "Companies that want calls and enquiries from people ready to buy",
  "Brands running Google Ads today without clear results"
];
const WA_TEXT = "Hi MK7, I'd like help with Google Ads.";
const H = {
  h1: ["Google Ads agency", { t: "in Lebanon.", accent: true }],
  intro: ["People search.", "You show up."],
  get: ["What does Google Ads", "management", { t: "include?", accent: true }],
  steps: ["How does Google Ads", { t: "management work?", accent: true }],
  pricing: ["How much does Google Ads", "cost in Lebanon?"],
  faq: ["Google Ads in Lebanon,", { t: "answered.", accent: true }],
  closer: ["Let's get you", { t: "in front of buyers.", accent: true }],
} satisfies Record<string, Part[]>;

const INTRO = [
  "Someone in Lebanon who types \"furniture store Beirut\" or \"best dentist in Jounieh\" into Google is ready to act. Google Ads puts your business at the top of that page, on YouTube and across Google Shopping, at the moment the buyer is looking.",
  "MK7 Media is a digital marketing agency in Beirut that runs Google Ads around sales, not clicks. We set up conversion tracking first, build campaigns around the searches that bring buyers, and report what each campaign returned, so every dollar you give Google has a job."
];

const GET = [
  {
    n: "Search campaigns",
    l: "Ads on the Google results page for the exact searches your buyers use, with keyword research, negative keywords and ad copy that matches what people are looking for.",
  },
  {
    n: "Shopping and Performance Max",
    l: "For online stores: your products with photos and prices on Google Shopping, YouTube and across Google, fed from your product catalog.",
  },
  {
    n: "YouTube ads",
    l: "Video ads in front of the right audience in Lebanon and the Gulf, for launches, brand awareness and retargeting people who visited your site.",
  },
  {
    n: "Conversion tracking",
    l: "Google tags and conversion events set up properly, including WhatsApp clicks, calls and purchases, so Google optimises for real customers.",
  },
  {
    n: "Monthly reporting in plain words",
    l: "What you spent, what it brought in and what we change next. No jargon, just the numbers that matter for your business.",
  }
];

const STEPS = [
  { n: "Audit", l: "We review your account or your plans, your competitors and the searches that bring buyers in your market." },
  { n: "Track first", l: "Conversion tracking goes in before money is spent, so every campaign is judged on results." },
  { n: "Launch and test", l: "Campaigns go live with clear budgets, and we test keywords, ads and landing pages to find what converts." },
  { n: "Scale and report", l: "We move budget to what works, cut what does not, and send a short report every month." }
];

const FIRST = [
  "Conversion tracking for calls, WhatsApp clicks, forms and purchases, checked before launch",
  "A keyword and competitor review for your market in Lebanon",
  "Search campaigns live with negative keywords and ad copy written for your buyers",
  "A landing page review, with fixes if the page loses visitors",
  "A short written report on spend, results and what we change next"
];

const FAQ = [
  {
    q: "What is pay-per-click (PPC) advertising?",
    a: "Pay-per-click means you pay only when someone clicks your ad, not when they see it. Google Ads is the biggest PPC platform: your ad shows when someone in Lebanon searches for what you sell, and you pay for the visit. Done well, PPC is the fastest way to reach people who are ready to buy today.",
  },
  {
    q: "Do you manage PPC campaigns in Lebanon outside Google?",
    a: "Yes. Besides Google Search, Shopping, Performance Max and YouTube, we run Meta ads on Facebook and Instagram, which most Lebanese businesses use alongside Google. We plan the budget across both based on where your buyers are.",
  },
  {
    q: "How much does Google Ads cost in Lebanon?",
    a: "Our ads management is $400 per month. Your ad budget is paid directly to Google, separate from our fee, and we recommend a starting budget once we know your goal.",
  },
  {
    q: "Google Ads or Meta ads: which is better?",
    a: "Google Ads catches people who are already searching for what you sell. Meta ads on Facebook and Instagram create demand by showing your product to people who match your buyers. Many businesses use both, and we help you decide where to start.",
  },
  {
    q: "How fast do Google Ads bring results?",
    a: "Ads can bring visits and enquiries in the first days. The first weeks are for learning which searches and ads convert, then results improve as we optimise.",
  },
  {
    q: "Can you run ads for customers outside Lebanon?",
    a: "Yes. We run campaigns for Lebanon, the Gulf and other markets, in English, Arabic or French.",
  },
  {
    q: "Do I need a new website for Google Ads?",
    a: "Not always. The page people land on has to load fast and make it easy to buy or contact you. If it does not, we can build a landing page that converts.",
  },
  {
    q: "Can you take over an existing Google Ads account?",
    a: "Yes. We audit what is running, keep what works, fix the tracking and restructure what wastes budget.",
  },
  {
    q: "What does a Google Ads agency in Lebanon do?",
    a: "A Google Ads agency plans, builds and manages your campaigns on Google Search, Shopping, Performance Max and YouTube. At MK7 Media, a digital marketing agency in Beirut, that means keyword research, ad copy, landing page advice, conversion tracking and a monthly report on what the ads brought in.",
  },
  {
    q: "How do I choose the best Google Ads agency in Lebanon?",
    a: "Ask four things. Will they set up conversion tracking (calls, WhatsApp clicks, forms, purchases) before spending your budget? Will the ad account stay in your name, so you keep the data if you leave? Will they report what the ads brought in, not just clicks and impressions? And can they fix the landing page the ads send people to? An agency that says yes to all four is worth a call. Our guide to digital marketing agencies in Beirut compares the main options fairly.",
  },
  {
    q: "Do you write Google ads in Arabic?",
    a: "Yes. We write and run ads in English, Arabic and French, and we often run separate Arabic and English campaigns because people in Lebanon search in both.",
  },
  {
    q: "Do you work with businesses outside Beirut?",
    a: "Yes. We run Google Ads for businesses across Lebanon, from Jounieh and Byblos to Tripoli, Saida and Zahle, and we can target the exact areas your customers live in.",
  },
  {
    q: "Do you run Google Ads for other agencies (white label)?",
    a: "Yes. We manage Google Ads and build websites under your agency's name for your clients, so you can offer the service without hiring a team.",
  },
  {
    q: "How much should I spend on Google Ads in Lebanon?",
    a: "Our management fee is $400 per month. The ad budget is separate and paid to Google. The right starting budget depends on how many people search for what you sell and what a customer is worth to you, so we recommend a figure after a short call, not before.",
  },
  {
    q: "Can Google Ads send people to WhatsApp?",
    a: "Yes. We track clicks on your WhatsApp button and calls as conversions, so you can see which searches and ads bring chats, not only visits.",
  },
  {
    q: "Who owns the Google Ads account?",
    a: "You do. The account stays in your name, so you keep the campaigns and data if we ever stop working together.",
  },
];

const SVC = {
  name: "Google Ads management in Lebanon",
  type: "Pay-per-click advertising",
  description: "Google Search, Shopping, Performance Max and YouTube ads with conversion tracking for businesses in Lebanon.",
  crumb: "Google Ads agency in Lebanon",
};

const LINKS = [
  { href: "/meta-ads-agency-lebanon", n: "Meta ads agency in Lebanon", l: "Facebook and Instagram ads that create demand." },
  { href: "/services/paid-ads", n: "Paid ads", l: "How we run Meta, Google, YouTube and TikTok ads." },
  { href: "/tools/roas-calculator", n: "ROAS calculator", l: "Work out your break-even ROAS before you spend." },
  { href: "/seo-agency-lebanon", n: "SEO company in Lebanon", l: "Rank on Google without paying for every click." },
  { href: "/website-design-lebanon", n: "Website design in Lebanon", l: "Landing pages that turn clicks into customers." },
  { href: "/work", n: "Our work", l: "Results from MK7 clients." },
  { href: "/blog/google-ads-basics", n: "Google Ads basics", l: "When search ads beat social ads, in plain words." },
  { href: "/blog/meta-ads-vs-google-ads-lebanon", n: "Meta ads vs Google Ads in Lebanon", l: "Where to start with your budget." },
  { href: "/blog/track-whatsapp-sales-meta-ads", n: "Track WhatsApp sales from your ads", l: "See which ad each buyer came from." },
  { href: "/blog/digital-marketing-agencies-beirut", n: "Digital marketing agencies in Beirut, compared", l: "A fair look at your options before you hire." }
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${SITE.url}${PATH}#service`,
      name: SVC.name,
      serviceType: SVC.type,
      description: SVC.description,
      url: `${SITE.url}${PATH}`,
      provider: { "@type": "MarketingAgency", "@id": `${SITE.url}/#org`, name: SITE.name, url: SITE.url },
      areaServed: { "@type": "Country", name: "Lebanon" },
      offers: offerSchema(PLANS),
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
        { "@type": "ListItem", position: 2, name: SVC.crumb, item: `${SITE.url}${PATH}` }
      ],
    }
  ],
};

export default function GoogleAdsAgencyLebanon() {
  return (
    <Shell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="pt-32 pb-12 md:pt-44 md:pb-16">
        <div className="wrap">
          <FadeUp instant>
            <p className="eyebrow">{EYEBROW}</p>
          </FadeUp>
          <RevealHeading as="h1" onView={false} delay={0.1} className="h-display mt-5 max-w-[15ch]" parts={H.h1} />
          <FadeUp instant delay={0.4}>
            <p className="lede mt-6 max-w-[48ch]">
              {LEDE}
            </p>
            <p className="mt-5 text-[13.5px] text-faint">
              By <Link href="/about#founder" className="underline decoration-line underline-offset-4 hover:text-text">Marykate Ghazarian</Link>, founder of MK7 Media · Updated {UPDATED}
            </p>
          </FadeUp>
          <FadeUp instant delay={0.55} className="mt-10 w-full max-w-[340px] md:w-auto md:max-w-none">
            <Cta href={CTA_HREF} size="lg" className="w-full md:w-auto">
              {CTA_LABEL}
            </Cta>
          </FadeUp>
        </div>
      </section>

      {/* INTRO */}
      <section className="border-t border-line-soft py-16 md:py-20">
        <div className="wrap grid gap-10 md:grid-cols-[1fr_1.4fr] md:gap-20">
          <FadeUp>
            <h2 className="h-section max-w-[14ch]">
              {H.intro[0]} <span className="text-brand">{H.intro[1]}</span>
            </h2>
          </FadeUp>
          <div className="space-y-5">
            {INTRO.map((p) => (
              <FadeUp key={p.slice(0, 24)}>
                <p className="text-[16.5px] leading-relaxed text-muted">{p}</p>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* WHAT YOU GET */}
      <section className="border-t border-line-soft py-16 md:py-20">
        <div className="wrap">
          <RevealHeading as="h2" className="h-section max-w-[18ch]" parts={H.get} />
          <div className="mt-14 grid gap-px overflow-hidden rounded-[6px] border border-line bg-line sm:grid-cols-2 md:mt-20">
            {GET.map((b, i) => (
              <FadeUp key={b.n} delay={i * 0.06} className="bg-bg">
                <div className="h-full p-7 md:p-10">
                  <p className="font-mono text-[12px] text-brand">{String(i + 1).padStart(2, "0")}</p>
                  <h3 className="mt-10 text-[22px] font-semibold tracking-[-0.03em] md:text-[26px]">{b.n}</h3>
                  <p className="mt-3 max-w-[42ch] text-[15px] leading-relaxed text-muted">{b.l}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* HOW WE WORK */}
      <section className="border-t border-line-soft py-16 md:py-20">
        <div className="wrap">
          <RevealHeading as="h2" className="h-section max-w-[18ch]" parts={H.steps} />
          <ol className="mt-12 grid gap-8 sm:grid-cols-2 md:mt-16 lg:grid-cols-4">
            {STEPS.map((s, i) => (
              <FadeUp as="li" key={s.n} delay={i * 0.06} className="border-t border-line pt-6">
                  <p className="font-mono text-[12px] text-brand">Step {i + 1}</p>
                  <h3 className="mt-4 text-[19px] font-semibold tracking-[-0.025em] md:text-[21px]">{s.n}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{s.l}</p>
                </FadeUp>
            ))}
          </ol>
        </div>
      </section>

      {/* WHO */}
      <section className="border-t border-line-soft py-16 md:py-20">
        <div className="wrap grid gap-10 md:grid-cols-[1fr_1.4fr] md:gap-20">
          <FadeUp>
            <h2 className="h-section max-w-[14ch]">
              Who this is <span className="text-brand">for.</span>
            </h2>
          </FadeUp>
          <FadeUp>
            <ul className="space-y-3 text-[16.5px] leading-relaxed text-muted">
              {WHO.map((w) => (
                <li key={w} className="flex gap-3">
                  <span aria-hidden className="text-brand">✓</span>
                  <span>{w}</span>
                </li>
              ))}
            </ul>
          </FadeUp>
        </div>
      </section>

      {/* PRICING */}
      <section className="border-t border-line-soft py-16 md:py-20">
        <div className="wrap grid gap-10 md:grid-cols-[1fr_1.4fr] md:gap-20">
          <FadeUp>
            <h2 className="h-section max-w-[14ch]">
              {H.pricing[0]} <span className="text-brand">{H.pricing[1]}</span>
            </h2>
          </FadeUp>
          <div>
            <PriceBlock plans={PLANS} notes={PRICE_NOTES} waText={WA_TEXT} />
          </div>
        </div>
      </section>

      {/* FIRST MONTH */}
      <section className="border-t border-line-soft py-16 md:py-20">
        <div className="wrap grid gap-10 md:grid-cols-[1fr_1.4fr] md:gap-20">
          <FadeUp>
            <h2 className="h-section max-w-[14ch]">
              What you get in <span className="text-brand">the first month.</span>
            </h2>
          </FadeUp>
          <FadeUp>
            <ul className="space-y-3 text-[16.5px] leading-relaxed text-muted">
              {FIRST.map((w) => (
                <li key={w} className="flex gap-3">
                  <span aria-hidden className="text-brand">✓</span>
                  <span>{w}</span>
                </li>
              ))}
            </ul>
          </FadeUp>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-line-soft py-16 md:py-20">
        <div className="wrap max-w-3xl">
          <RevealHeading as="h2" className="h-section" parts={H.faq} />
          <div className="mt-12 divide-y divide-line border-y border-line">
            {FAQ.map((f) => (
              <FadeUp key={f.q}>
                <div className="py-7">
                  <h3 className="text-[18px] font-semibold tracking-[-0.02em] md:text-[20px]">{f.q}</h3>
                  <p className="mt-3 text-[15.5px] leading-relaxed text-muted">{f.a}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* RELATED */}
      <section className="border-t border-line-soft py-16 md:py-20">
        <div className="wrap grid gap-10 md:grid-cols-[1fr_1.4fr] md:gap-20">
          <FadeUp>
            <h2 className="h-section max-w-[14ch]">
              Keep <span className="text-brand">reading.</span>
            </h2>
          </FadeUp>
          <ul>
            {LINKS.map((s, i) => (
              <FadeUp as="li" key={s.href} delay={i * 0.04} className="border-t border-line first:border-t-0 md:first:border-t">
                  <Link href={s.href} className="group flex items-center justify-between gap-5 py-6">
                    <span>
                      <span className="block text-[19px] font-semibold tracking-[-0.025em] md:text-[22px]">{s.n}</span>
                      <span className="mt-1 block text-[14.5px] leading-relaxed text-muted">{s.l}</span>
                    </span>
                    <span className="text-faint transition-all duration-300 group-hover:translate-x-1 group-hover:text-text">→</span>
                  </Link>
                </FadeUp>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-tight border-t border-line-soft">
        <div className="wrap flex flex-col items-center text-center">
          <RevealHeading className="h-section max-w-[16ch]" parts={H.closer} />
          <FadeUp delay={0.2} className="mt-10 w-full max-w-[340px] md:w-auto md:max-w-none">
            <Cta href={CTA_HREF} size="lg" className="w-full md:w-auto">
              {CTA_LABEL}
            </Cta>
          </FadeUp>
        </div>
      </section>
    </Shell>
  );
}
