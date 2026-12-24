import type { Metadata } from "next";
import Link from "next/link";
import { Shell } from "@/components/site/shell";
import { RevealHeading, FadeUp } from "@/components/site/reveal";
import { Cta } from "@/components/site/cta";
import { PriceBlock, WorkStrip, offerSchema, type Plan } from "@/components/site/price-block";
import { SITE, CTA_HREF, CTA_LABEL } from "@/lib/site";
import type { Part } from "@/lib/services";

/* Landing page for "shopify developer lebanon" and "shopify lebanon" searches. */

const PATH = "/shopify-developer-lebanon";

export const metadata: Metadata = {
  title: { absolute: "Shopify Developer in Lebanon: Shopify Store Design and Setup" },
  description:
    "Shopify developer in Lebanon. MK7 Media builds Shopify stores with cash on delivery, WhatsApp orders, Arabic and English, ready to sell.",
  alternates: { canonical: PATH, languages: { en: PATH, ar: `/ar${PATH}`, fr: `/fr${PATH}`, "x-default": PATH } },
};

const EYEBROW = "Shopify · Beirut, Lebanon";
const LEDE =
  "Shopify stores built in Lebanon for Lebanese and Gulf buyers: fast, easy to manage, and set up for how people here actually pay and order.";
const PLANS: Plan[] = [
  {
    "name": "Shopify store: up to 200 products",
    "price": 300,
    "features": [
      "Website or online store with up to 200 products",
      "[NEEDS INFO: pages, Arabic/English, delivery time]"
    ]
  },
  {
    "name": "Shopify store: larger catalog",
    "price": 500,
    "features": [
      "[NEEDS INFO: up to how many products?]",
      "[NEEDS INFO: what else is included]"
    ]
  },
  {
    "name": "Shopify store: unlimited products + management",
    "price": 1000,
    "features": [
      "Unlimited products",
      "3 months of website management included",
      "[NEEDS INFO: what management covers]"
    ]
  }
];
const PRICE_NOTES = [
  "Prices in US dollars. [NEEDS INFO: payment terms, e.g. 50% upfront]",
  "[NEEDS INFO: who pays the Shopify plan, domain and hosting each month]",
  "[NEEDS INFO: price for a site without products, like a clinic or company site]"
];
const WHO = [
  "Brands selling on Instagram or WhatsApp that are ready for a real online store",
  "Stores moving to Shopify from another platform",
  "Shops with a big catalog that need it organised and easy to browse",
  "Owners who want to add products and handle orders themselves after launch"
];
const WA_TEXT = "Hi MK7, I'd like a Shopify store. Can you tell me which package fits?";
const H = {
  h1: ["Shopify developer", { t: "in Lebanon.", accent: true }],
  intro: ["A store that", "sells while you sleep."],
  get: ["What our Shopify", "builds", { t: "include.", accent: true }],
  steps: ["How we", { t: "build.", accent: true }],
  pricing: ["Shopify pricing", "in Lebanon."],
  faq: ["Shopify in Lebanon,", { t: "answered.", accent: true }],
  closer: ["Let's build", { t: "your store.", accent: true }],
} satisfies Record<string, Part[]>;

const INTRO = [
  "Selling online in Lebanon has its own rules. Many customers pay cash on delivery, ask questions on WhatsApp before they buy, and switch between Arabic and English. A store built for another market misses all of that.",
  "MK7 Media builds Shopify stores in Beirut for brands in Lebanon and the Gulf. We design the store, set up products, delivery and payment options, connect WhatsApp, and add tracking for your ads, so the store is ready to take orders and to scale with paid traffic.",
];

const GET = [
  {
    n: "Store design",
    l: "A clean, fast Shopify theme set up around your brand and your products, built mobile first because most of your buyers shop on their phones.",
  },
  {
    n: "Products, delivery and payments",
    l: "Products, variants, collections, delivery zones and rates, plus cash on delivery and the payment options that suit your market.",
  },
  {
    n: "WhatsApp ordering",
    l: "WhatsApp buttons and order flows so buyers can ask a question or confirm an order in the app they already use.",
  },
  {
    n: "Arabic and English",
    l: "A store that works in both languages, so every customer reads it in the one they are comfortable with.",
  },
  {
    n: "Tracking for ads",
    l: "Meta pixel, Conversions API and Google tags installed properly, so your ads learn from real purchases from the first day.",
  },
];

const STEPS = [
  { n: "Plan", l: "We agree on the products, pages, languages, delivery and payment options before design starts." },
  { n: "Design and build", l: "We build the store, load your products and connect apps, WhatsApp and tracking." },
  { n: "Test", l: "Orders, delivery rates, payments and emails are tested end to end on phone and desktop." },
  { n: "Launch and grow", l: "The store goes live, we show you how to run it, and we can drive traffic with ads and SEO." },
];

const FAQ = [
  {
    q: "How much does a Shopify store cost in Lebanon?",
    a: "Our Shopify packages are $300 for up to 200 products, $500 for a larger catalog and $1,000 for unlimited products with 3 months of store management included. Shopify's own monthly plan is [NEEDS INFO: paid by the client? included?]",
  },
  {
    q: "Can Shopify stores in Lebanon take cash on delivery?",
    a: "Yes. Cash on delivery can be set up as a payment option, and many Lebanese stores rely on it. We set it up with your delivery zones and rates.",
  },
  {
    q: "Can you move my store to Shopify from another platform?",
    a: "Yes. We can move products and content from WooCommerce, Instagram shops or other platforms into Shopify.",
  },
  {
    q: "Will I be able to manage the store myself?",
    a: "Yes. Shopify is built for owners to add products, change prices and handle orders without a developer, and we show you how.",
  },
  {
    q: "Do you build stores for Gulf buyers too?",
    a: "Yes. We build stores that sell to Lebanon, the UAE, Saudi Arabia and other Gulf markets, with the right currency, language and delivery setup.",
  },
  {
    q: "Can you also run ads for the store?",
    a: "Yes. MK7 runs Meta and Google ads, and we set up tracking during the build so the store is ready for ads on day one.",
  },
];

const SVC = {
  name: "Shopify store development in Lebanon",
  type: "E-commerce website development",
  description: "Shopify store design, setup, WhatsApp ordering, Arabic and English, and ad tracking for brands in Lebanon and the Gulf.",
  crumb: "Shopify developer in Lebanon",
};

const LINKS = [
  { href: "/ecommerce-website-lebanon", n: "E-commerce website in Lebanon", l: "Online stores built to sell in Lebanon." },
  { href: "/blog/shopify-store-lebanon", n: "Shopify store in Lebanon: guide", l: "What to know before you open a Shopify store." },
  { href: "/services/ecommerce", n: "E-commerce services", l: "How we build and grow online stores." },
  { href: "/meta-ads-agency-lebanon", n: "Meta ads agency in Lebanon", l: "Bring buyers to your new store." },
  { href: "/blog/whatsapp-marketing-lebanon", n: "WhatsApp marketing in Lebanon", l: "Turn chats into orders." },
  { href: "/work", n: "Our work", l: "Stores and results from MK7 clients." },
  { href: "/shopify-developer-saudi-arabia", n: "Shopify developer for Saudi stores", l: "Arabic Shopify stores built to sell in KSA." },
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
        { "@type": "ListItem", position: 2, name: SVC.crumb, item: `${SITE.url}${PATH}` },
      ],
    },
  ],
};

export default function ShopifyDeveloperLebanon() {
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

      {/* WORK */}
      <section className="border-t border-line-soft py-16 md:py-20">
        <div className="wrap grid gap-10 md:grid-cols-[1fr_1.4fr] md:gap-20">
          <FadeUp>
            <h2 className="h-section max-w-[14ch]">
              Sites we <span className="text-brand">have built.</span>
            </h2>
          </FadeUp>
          <WorkStrip slugs={["mk-atelier", "links-beirut", "nostalgia-fridge"]} />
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
