import type { Metadata } from "next";
import Link from "next/link";
import { Shell } from "@/components/site/shell";
import { RevealHeading, FadeUp } from "@/components/site/reveal";
import { Cta } from "@/components/site/cta";
import { SITE, CTA_HREF, CTA_LABEL } from "@/lib/site";
import type { Part } from "@/lib/services";
import { PriceBlock, offerSchema } from "@/components/site/price-block";
import { websitePlans, priceNotes, withAed } from "@/lib/prices";

/* Landing page for "shopify developer uae", "shopify expert dubai" and "shopify store abu dhabi" searches.
   MK7 has no office or trade licence in the UAE: the team builds remotely from Beirut, and the copy says so. */

const PATH = "/shopify-developer-uae";

export const metadata: Metadata = {
  title: { absolute: "Shopify Developer for UAE Brands: Dubai Store Setup" },
  description:
    "Shopify stores for Dubai, Abu Dhabi and Sharjah brands: Arabic and English storefront, AED pricing, Tabby, Tamara, cash on delivery and WhatsApp ordering.",
  alternates: { canonical: PATH, languages: { en: PATH, ar: `/ar${PATH}`, "x-default": PATH } },
};

const EYEBROW = "Shopify · UAE, built from Beirut";
const LEDE =
  "Shopify stores for brands selling in Dubai, Abu Dhabi, Sharjah and the other emirates, built remotely by our team in Beirut: Arabic and English, priced in dirhams, set up for how UAE customers pay and ready for paid traffic from day one.";
const PRICING =
  "Our Shopify store packages are $300 (about AED 1,100) for up to 200 products, $500 (about AED 1,840) for a larger catalog and $1,000 (about AED 3,670) for unlimited products with 3 months of store management included. Prices are in US dollars and the same in every country we work in. Shopify also charges its own monthly plan, and payment providers, buy now pay later apps and courier apps have their own fees and terms, paid directly to them.";
const PLANS = withAed(websitePlans("en", { shopify: true }));
const PRICE_NOTES = priceNotes("en", { which: true, aed: true });
const WA_TEXT = "Hi MK7, I'm in the UAE and I'd like a Shopify store. Can you tell me which package fits?";
const H = {
  h1: ["Shopify developer", { t: "for UAE brands.", accent: true }],
  intro: ["A UAE store,", "in two languages."],
  get: ["What our Shopify builds", "for the UAE", { t: "include.", accent: true }],
  steps: ["How we", { t: "build.", accent: true }],
  pricing: ["How much does a Shopify", "store cost in the UAE?"],
  faq: ["Shopify in the UAE,", { t: "answered.", accent: true }],
  closer: ["Let's build", { t: "your UAE store.", accent: true }],
} satisfies Record<string, Part[]>;

const INTRO = [
  "Selling online in the UAE means selling to more than one audience at once. Emiratis, Arabic speaking residents from across the region and a large English speaking expat population often shop from the same store, mostly on their phones. Some want to read the store in English, some in Arabic from right to left. Many pay by card or Apple Pay, many like to split a payment with Tabby or Tamara, and some still prefer cash on delivery. A lot of buyers also want to ask a quick question on WhatsApp before they order.",
  "MK7 Media is a digital marketing agency based in Beirut, Lebanon. We do not have an office or a trade licence in the UAE. We build Shopify stores remotely for brands that sell in Dubai, Abu Dhabi, Sharjah and the wider Gulf. Our team speaks Arabic and English, so we can write and check both versions of the store ourselves instead of sending everything to a translator. Beirut is one to two hours behind the UAE depending on the season, so our working days overlap.",
  "Shopify suits many UAE brands because it handles hosting, security and checkout for you, supports more than one language and currency, and connects to payment gateways, buy now pay later apps and courier apps through the Shopify App Store. That means the store can grow with you, from a small first collection to a full catalogue, without a custom build every time you add a feature.",
  "We build every store with advertising in mind. UAE brands often run Instagram, TikTok and Snapchat ads at the same time, so we install the Meta pixel and Conversions API, the TikTok pixel, the Snapchat pixel and Google tags during the build and test them with real test orders. When the ads start, every platform sees actual purchases from the first day, not just visits.",
];

const GET = [
  {
    n: "English and Arabic storefront",
    l: "A clean, fast Shopify theme with an English version and an Arabic version that reads right to left, built mobile first, with a language switcher that keeps buyers on the same product.",
  },
  {
    n: "AED pricing and checkout",
    l: "Prices shown in UAE dirhams, a checkout that accepts cards and Apple Pay through a payment provider that works for your business, and Tabby or Tamara if splitting a payment suits your products.",
  },
  {
    n: "Cash on delivery and WhatsApp orders",
    l: "Cash on delivery as a payment option where you want it, plus WhatsApp buttons and order confirmation so buyers can ask a question or confirm an order in the app they already use.",
  },
  {
    n: "Delivery set up by emirate",
    l: "Shipping zones and rates for Dubai, Abu Dhabi, Sharjah and the other emirates, and a courier app connected so orders and tracking numbers move without copying and pasting.",
  },
  {
    n: "Tracking for Meta, TikTok and Snap",
    l: "Meta pixel and Conversions API, TikTok pixel, Snapchat pixel and Google tags installed and tested, so every ad platform sees real purchases.",
  },
  {
    n: "A store you can run yourself",
    l: "We show you how to add products, change prices, run discounts and handle orders in Shopify, so you do not need a developer for everyday changes.",
  },
];

const STEPS = [
  { n: "Plan", l: "On a video call we agree on the products, pages, languages, payment options and delivery setup before design starts." },
  { n: "Design and build", l: "We build the store in English and Arabic, load your products and connect payments, WhatsApp, delivery and tracking." },
  { n: "Test", l: "Card payments, Tabby or Tamara, cash on delivery, delivery rates, emails and tracking are tested end to end on phone and desktop." },
  { n: "Launch and grow", l: "The store goes live, we walk you through running it, and we can bring traffic with Meta, TikTok, Snapchat and Google ads." },
];

const FAQ = [
  {
    q: "How much does it cost to build a Shopify store in Dubai?",
    a: "Our Shopify packages are $300 (about AED 1,100) for up to 200 products, $500 (about AED 1,840) for a larger catalog and $1,000 (about AED 3,670) for unlimited products with 3 months of store management included, in US dollars. Shopify charges its own monthly plan, and payment and delivery apps have their own fees. The dirham amounts are approximate, at the pegged rate of 3.6725 AED per US dollar.",
  },
  {
    q: "Can a Shopify store in the UAE be in Arabic and English?",
    a: "Yes. Shopify supports more than one language on the same store, and many themes support right to left layouts for Arabic. We set it up so menus, product pages, cart and checkout read correctly in both languages, and buyers can switch without losing their place.",
  },
  {
    q: "Can I add Tabby or Tamara to my Shopify store?",
    a: "Tabby and Tamara both offer Shopify integrations for merchants they approve. Each has its own application, eligibility rules and fees, so check their current terms. We help you apply, connect the app and show the split payment option on product pages and at checkout.",
  },
  {
    q: "Does Shopify support cash on delivery in the UAE?",
    a: "Yes. Cash on delivery can be added as a payment method on Shopify, and you can limit it to certain areas or order values. Many UAE stores offer it alongside cards, and we often add WhatsApp order confirmation to reduce orders that are refused at the door.",
  },
  {
    q: "Which payment gateway should a UAE Shopify store use?",
    a: "It depends on how your business is registered, where your bank account is and which cards and wallets you want to accept. Shopify Payments availability and local gateway options change over time, so we check what is currently available for your business and set up the one that fits.",
  },
  {
    q: "Do I need VAT registration to sell on Shopify in the UAE?",
    a: "That depends on your business and your sales, and the rules are set by the UAE tax authority, not by Shopify. Check with an accountant before launch. Once you know your position, we set up Shopify's tax settings and the way prices are shown to match it.",
  },
  {
    q: "Can a Shopify developer in Lebanon build a store for a Dubai brand?",
    a: "Yes. Shopify is fully online, so the store can be built from anywhere. We work over video calls and WhatsApp, the store and all its accounts stay in your name, and our Arabic speaking team writes and checks the Arabic content. We do not have an office in the UAE, and we tell you that up front.",
  },
  {
    q: "Can you run ads for the store after it launches?",
    a: "Yes. MK7 runs Meta, Google, TikTok and Snapchat ads for UAE brands. Because we built the store and its tracking, the ads, the landing pages and the checkout are planned together.",
  },
];

const SVC = {
  name: "Shopify store development for the UAE",
  type: "E-commerce website development",
  description: "Shopify store design and setup for brands selling in the UAE: English and Arabic storefront, AED pricing, Tabby and Tamara, cash on delivery, WhatsApp ordering and ad tracking.",
  crumb: "Shopify developer for UAE brands",
};

const LINKS = [
  { href: "/blog/shopify-store-uae-guide", n: "Starting a Shopify store in the UAE", l: "Payments, delivery, Arabic and tracking: what to set up first." },
  { href: "/blog/shopify-store-cost-uae", n: "How much a Shopify store costs in the UAE", l: "Build prices, Shopify plan fees, Tabby, Tamara and domain costs in AED." },
  { href: "/meta-ads-agency-uae", n: "Meta ads agency for UAE brands", l: "Facebook and Instagram ads with Conversions API and WhatsApp tracking." },
  { href: "/tiktok-snapchat-ads-uae", n: "TikTok and Snapchat ads for UAE brands", l: "Vertical video ads with Events API and Snap Conversions API." },
  { href: "/whatsapp-marketing-uae", n: "WhatsApp marketing for UAE businesses", l: "Click to WhatsApp ads, automated replies and sales tracking." },
  { href: "/ecommerce-website-dubai", n: "Ecommerce websites in Dubai", l: "Online stores for Dubai businesses." },
  { href: "/blog/hiring-a-marketing-agency-dubai", n: "How to choose a marketing agency in Dubai", l: "Questions to ask, and red flags to watch for." },
  { href: "/marketing-agency/uae", n: "Marketing agency for UAE businesses", l: "Everything MK7 does for brands in Dubai and the UAE." },
  { href: "/shopify-developer-saudi-arabia", n: "Shopify developer for Saudi stores", l: "Arabic stores for brands selling in KSA." },
  { href: "/blog/track-whatsapp-sales-meta-ads", n: "How to track WhatsApp sales back to your ads", l: "Click IDs and the Conversions API, explained." },
  { href: "/blog/marketing-agency-cost-dubai", n: "How much a marketing agency costs in Dubai", l: "2026 market ranges in AED, with sources, next to our prices." },
  { href: "/blog/digital-marketing-agency-dubai-vs-lebanon", n: "Hiring a Lebanon agency for a Dubai business", l: "What to check before you work with a remote team." },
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
      areaServed: { "@type": "Country", name: "United Arab Emirates" },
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

export default function ShopifyDeveloperUae() {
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
