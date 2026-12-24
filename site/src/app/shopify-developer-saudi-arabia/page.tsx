import type { Metadata } from "next";
import Link from "next/link";
import { Shell } from "@/components/site/shell";
import { RevealHeading, FadeUp } from "@/components/site/reveal";
import { Cta } from "@/components/site/cta";
import { SITE, CTA_HREF, CTA_LABEL } from "@/lib/site";
import type { Part } from "@/lib/services";
import { PriceBlock, offerSchema } from "@/components/site/price-block";
import { websitePlans, priceNotes } from "@/lib/prices";

/* Landing page for "shopify developer saudi arabia", "shopify expert ksa" and "shopify store riyadh" searches.
   MK7 has no office in Saudi Arabia: the team builds remotely from Beirut, and the copy says so. */

const PATH = "/shopify-developer-saudi-arabia";

export const metadata: Metadata = {
  title: { absolute: "Shopify Developer for Saudi Arabia: KSA Store Setup" },
  description:
    "Shopify stores built to sell in Saudi Arabia: Arabic RTL design, cash on delivery, WhatsApp ordering, Mada, Tabby, Tamara and ad tracking for Meta and Snapchat.",
  alternates: { canonical: PATH, languages: { en: PATH, ar: `/ar${PATH}`, "x-default": PATH } },
};

const EYEBROW = "Shopify · Saudi Arabia, built from Beirut";
const LEDE =
  "Shopify stores for brands selling in Saudi Arabia, built remotely by our team in Beirut: Arabic first, set up for how Saudi customers pay and order, and ready for paid traffic from day one.";
const PRICING =
  "Our Shopify store packages are $300 for up to 200 products, $500 for a larger catalog and $1,000 for unlimited products with 3 months of store management included. Prices are in US dollars and the same in every country we work in. Shopify also charges its own monthly plan, and some payment and delivery apps have their own fees, paid directly to them.";
const PLANS = websitePlans("en", { shopify: true });
const PRICE_NOTES = priceNotes("en", { which: true });
const WA_TEXT = "Hi MK7, I'm in Saudi Arabia and I'd like a Shopify store. Can you tell me which package fits?";
const H = {
  h1: ["Shopify developer", { t: "for Saudi stores.", accent: true }],
  intro: ["A Saudi store", "built the Saudi way."],
  get: ["What our Shopify builds", "for KSA", { t: "include.", accent: true }],
  steps: ["How we", { t: "build.", accent: true }],
  pricing: ["How much does a Shopify", "store cost in KSA?"],
  faq: ["Shopify in Saudi Arabia,", { t: "answered.", accent: true }],
  closer: ["Let's build", { t: "your Saudi store.", accent: true }],
} satisfies Record<string, Part[]>;

const INTRO = [
  "Selling online in Saudi Arabia has its own habits. Most shoppers browse on their phones, many expect to read the store in Arabic from right to left, and the way people pay varies a lot: Mada debit cards, Apple Pay, credit cards, buy now pay later with Tabby or Tamara, and cash on delivery are all common. Many customers also want to ask a question on WhatsApp before they order. A store copied from a European or American template misses most of this.",
  "MK7 Media is a digital marketing agency based in Beirut, Lebanon. We do not have an office in Saudi Arabia. We build Shopify stores remotely for brands that sell in KSA and the wider Gulf, and our team speaks Arabic and English, so we can set up the store, the product pages and the checkout in natural Arabic without sending everything to a translator.",
  "Shopify works well for Saudi stores because it handles hosting, security and checkout for you, and it supports Arabic storefronts with right to left layouts. Payment gateways that accept Mada and Apple Pay, buy now pay later apps like Tabby and Tamara, and courier apps connect through the Shopify App Store, so the store grows with you without a custom build every time.",
  "We also build every store with advertising in mind. In Saudi Arabia, Snapchat and TikTok matter as much as Instagram for many brands, so we install the Meta pixel and Conversions API, the Snapchat pixel, the TikTok pixel and Google tags during the build. When you start running ads, they learn from real purchases from the first day.",
];

const GET = [
  {
    n: "Arabic RTL store design",
    l: "A clean, fast Shopify theme set up in Arabic with a right to left layout, with an English version too if you sell to expats, built mobile first because most Saudi buyers shop on their phones.",
  },
  {
    n: "Payments Saudi buyers use",
    l: "Cash on delivery plus a payment gateway that accepts Mada cards, Apple Pay and credit cards, and buy now pay later with Tabby or Tamara if they suit your products.",
  },
  {
    n: "WhatsApp ordering",
    l: "WhatsApp buttons and order flows so buyers can ask a question or confirm a cash on delivery order in the app they already use.",
  },
  {
    n: "Products, delivery and VAT",
    l: "Products, variants, collections, prices in Saudi riyals, delivery zones and rates by city, and tax settings for Saudi VAT, set up before launch.",
  },
  {
    n: "Tracking for Meta, Snap and TikTok",
    l: "Meta pixel and Conversions API, Snapchat pixel, TikTok pixel and Google tags installed and tested, so every ad platform sees real purchases.",
  },
  {
    n: "A store you can run yourself",
    l: "We show you how to add products, change prices and handle orders in Shopify, so you do not need a developer for everyday changes.",
  },
];

const STEPS = [
  { n: "Plan", l: "On a video call we agree on the products, pages, languages, payment options and delivery setup before design starts." },
  { n: "Design and build", l: "We build the store in Arabic, load your products and connect payments, WhatsApp, delivery and tracking." },
  { n: "Test", l: "Orders, cash on delivery, card payments, delivery rates and emails are tested end to end on phone and desktop." },
  { n: "Launch and grow", l: "The store goes live, we walk you through running it, and we can bring traffic with Meta ads and SEO." },
];

const FAQ = [
  {
    q: "How much does a Shopify store cost in Saudi Arabia?",
    a: "Our Shopify packages are $300 for up to 200 products, $500 for a larger catalog and $1,000 for unlimited products with 3 months of store management included, in US dollars. Shopify also charges its own monthly plan, and some apps have their own fees.",
  },
  {
    q: "Does Shopify support Arabic and right to left stores?",
    a: "Yes. Shopify supports Arabic storefronts, and many themes support right to left layouts. We set up the theme so menus, product pages, cart and checkout read correctly in Arabic, and we can add English as a second language.",
  },
  {
    q: "Can a Shopify store in Saudi Arabia take cash on delivery?",
    a: "Yes. Cash on delivery can be set up as a payment method on Shopify, and it is still common in KSA. We set it up with your delivery zones and rates, and we can add WhatsApp order confirmation to cut down on fake or forgotten orders.",
  },
  {
    q: "Can I accept Mada, Apple Pay, Tabby and Tamara on Shopify?",
    a: "Yes, through payment apps and gateways that work in Saudi Arabia. Mada and Apple Pay come through a local payment gateway, and Tabby and Tamara have their own Shopify apps. Each provider has its own approval process and fees, and we help you choose and connect the ones that fit your business.",
  },
  {
    q: "Can a developer in Lebanon build a store for a Saudi brand?",
    a: "Yes. Shopify is fully online, so the store can be built from anywhere. We work on video calls and WhatsApp, the store and all its accounts are in your name, and our Arabic speaking team writes and checks the Arabic content. We do not have an office in Saudi Arabia, and we tell you that up front.",
  },
  {
    q: "Can you move my store to Shopify from Salla, Zid or WooCommerce?",
    a: "Yes. We can move products, collections and content from other platforms into Shopify, and set up redirects so old links keep working.",
  },
  {
    q: "Will the store be ready for Snapchat and TikTok ads?",
    a: "Yes. We install and test the Snapchat pixel, the TikTok pixel, the Meta pixel with Conversions API and Google tags during the build, so you can start ads on any of them with purchases already tracked.",
  },
  {
    q: "Can you also run ads for the store?",
    a: "Yes. MK7 runs Meta ads and Google ads, and Snapchat and TikTok campaigns for Saudi brands. Because we built the store and the tracking, the ads and the store are planned together.",
  },
];

const SVC = {
  name: "Shopify store development for Saudi Arabia",
  type: "E-commerce website development",
  description: "Shopify store design and setup for brands selling in Saudi Arabia: Arabic RTL, cash on delivery, WhatsApp ordering, local payment options and ad tracking.",
  crumb: "Shopify developer for Saudi stores",
};

const LINKS = [
  { href: "/marketing-agency/saudi-arabia", n: "Marketing agency for Saudi businesses", l: "Everything MK7 does for brands in Riyadh, Jeddah and KSA." },
  { href: "/meta-ads-agency-saudi-arabia", n: "Meta ads agency for Saudi brands", l: "Facebook and Instagram ads with WhatsApp and cash on delivery tracking." },
  { href: "/snapchat-ads-saudi-arabia", n: "Snapchat and TikTok ads for Saudi brands", l: "Vertical video ads with Snap Pixel and Conversions API." },
  { href: "/blog/salla-vs-zid-vs-shopify-saudi-arabia", n: "Salla vs Zid vs Shopify", l: "Which store platform fits a Saudi brand." },
  { href: "/blog/hiring-a-marketing-agency-saudi-arabia", n: "How to choose a marketing agency for a Saudi brand", l: "Questions to ask, and red flags to watch for." },
  { href: "/meta-ads-agency-uae", n: "Meta ads agency for UAE brands", l: "Facebook and Instagram ads for Gulf buyers." },
  { href: "/shopify-developer-lebanon", n: "Shopify developer in Lebanon", l: "How we build stores for Lebanese brands." },
  { href: "/services/ecommerce", n: "E-commerce services", l: "How we build and grow online stores." },
  { href: "/blog/shopify-vs-wix-vs-woocommerce-lebanon", n: "Shopify vs Wix vs WooCommerce", l: "Which platform fits a growing store." },
  { href: "/blog/track-whatsapp-sales-meta-ads", n: "How to track WhatsApp sales back to your ads", l: "Click IDs and the Conversions API, explained." },
  { href: "/blog/digital-marketing-agency-dubai-vs-lebanon", n: "Hiring a Lebanon agency for a Gulf business", l: "What to check before you work with a remote team." },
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
      areaServed: { "@type": "Country", name: "Saudi Arabia" },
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
        { "@type": "ListItem", position: 2, name: SVC.crumb, item: `${SITE.url}${PATH}` },
      ],
    },
  ],
};

export default function ShopifyDeveloperSaudiArabia() {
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

      {/* PRICING */}
      <section className="border-t border-line-soft py-16 md:py-20">
        <div className="wrap grid gap-10 md:grid-cols-[1fr_1.4fr] md:gap-20">
          <FadeUp>
            <h2 className="h-section max-w-[14ch]">
              {H.pricing[0]} <span className="text-brand">{H.pricing[1]}</span>
            </h2>
          </FadeUp>
          <div>
            <FadeUp>
              <p className="text-[16.5px] leading-relaxed text-muted">
                {PRICING}
              </p>
            </FadeUp>
            <div className="mt-8">
              <PriceBlock plans={PLANS} notes={PRICE_NOTES} waText={WA_TEXT} />
            </div>
          </div>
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
