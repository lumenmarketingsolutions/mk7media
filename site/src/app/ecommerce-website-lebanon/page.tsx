import type { Metadata } from "next";
import Link from "next/link";
import { Shell } from "@/components/site/shell";
import { RevealHeading, FadeUp } from "@/components/site/reveal";
import { Cta } from "@/components/site/cta";
import { SITE, CTA_HREF, CTA_LABEL } from "@/lib/site";
import type { Part } from "@/lib/services";

/* Landing page for "ecommerce website agency lebanon" and "shopify store lebanon" searches. */

const PATH = "/ecommerce-website-lebanon";

export const metadata: Metadata = {
  title: { absolute: "Ecommerce Website Development in Lebanon: Shopify Agency" },
  description:
    "MK7 Media builds Shopify stores in Lebanon with cash on delivery, WhatsApp orders and full Meta tracking, then runs the ads that bring buyers in.",
  alternates: { canonical: PATH, languages: { en: PATH, ar: `/ar${PATH}`, fr: `/fr${PATH}`, "x-default": PATH } },
};

const EYEBROW = "Ecommerce · Shopify · Lebanon";
const UPDATED = "22 December 2026";
const LEDE =
  "Shopify stores built for how people in Lebanon actually buy: cash on delivery, WhatsApp orders and a phone in one hand. Then the ads to fill them.";
const PRICING =
  "The cost of an ecommerce website depends on the size of your catalogue, how custom the design is, which payment and delivery options you need, and whether you want us to run the ads after launch. A brand launching ten products and a store moving hundreds of items across markets need very different work. Book a free strategy call and we will scope the store with you and send a clear quote, with Shopify's own plan costs explained separately.";
const H = {
  h1: ["Ecommerce website development", { t: "in Lebanon.", accent: true }],
  intro: ["Selling online", "the Lebanese way."],
  get: ["What goes into", { t: "every store.", accent: true }],
  steps: ["How your store", { t: "comes together.", accent: true }],
  choose: ["How to choose an ecommerce website agency", { t: "in Lebanon.", accent: true }],
  pricing: ["Ecommerce website pricing", "in Lebanon."],
  faq: ["Online stores in Lebanon,", { t: "answered.", accent: true }],
  closer: ["Let's build the store", { t: "and the sales.", accent: true }],
} satisfies Record<string, Part[]>;

const INTRO = [
  "An online store in Lebanon has to handle things a store in Europe rarely thinks about. Many customers prefer to pay cash on delivery. Many would rather send a WhatsApp message than fill in a checkout form. Delivery fees change by area, and most visits come from a phone, straight from an Instagram ad.",
  "MK7 Media is an ecommerce website agency in Beirut. We build every online store on Shopify, because it is the most reliable way to run one, and we custom code the theme so it looks and loads like your brand. Checkout is set up for cards, cash on delivery and WhatsApp orders. The pixel and Conversions API are installed before launch, so every order teaches your ads who to find next.",
  "Then we stay. Most of our ecommerce clients have us run the Meta and Google ads too, so one team owns the store and the sales that come through it.",
  "Recent Lebanese stores we built include Nostalgia Fridge, a retro fridge brand launched with cash on delivery and free Beirut delivery, and Links Beirut, a waterproof jewellery brand with free delivery across Lebanon and a lifetime warranty. We also run our own Shopify brand, MK Atelier, which is where we test new store layouts and growth ideas before we bring them to clients.",
];

const GET = [
  {
    n: "Custom coded Shopify theme",
    l: "Your brand, not a template. Product pages, collections and a cart designed for the thumb and quick on every phone.",
  },
  {
    n: "Cash on delivery and WhatsApp orders",
    l: "Checkout that offers cash on delivery, card payments and the option to order over WhatsApp, made as simple as possible.",
  },
  {
    n: "Every order tracked",
    l: "Meta pixel, Conversions API and analytics set up so your ads learn from real purchases, including COD orders.",
  },
  {
    n: "Automations that follow up",
    l: "Abandoned cart reminders on WhatsApp, order confirmations, delivery updates and review requests, sent on their own.",
  },
  {
    n: "Bigger orders",
    l: "Bundles, upsells and reviews placed where buyers look, so each visitor spends more without a bigger ad budget.",
  },
  {
    n: "Ads that scale what sells",
    l: "Meta and Performance Max campaigns built for purchases once the store is live, with budget moving to the products that sell.",
  },
];

const STEPS = [
  { n: "Brand and plan", l: "Your products, pricing, offer, delivery zones and the look of the store." },
  { n: "Build on Shopify", l: "Custom coded theme, product pages that sell, payments and cash on delivery set up." },
  { n: "Track everything", l: "Pixel, Conversions API and analytics checked before launch day." },
  { n: "Launch and grow", l: "Ads go live, winning products get more budget and the store keeps improving." },
];

const CHOOSE = [
  { n: "Ask to see live Lebanese stores", l: "Screenshots are easy. Open stores they built, add something to the cart on your phone and see how fast and simple the checkout feels." },
  { n: "Check cash on delivery and WhatsApp", l: "Most Lebanese buyers want to pay on delivery or order by message. If the agency treats these as an afterthought, you lose orders." },
  { n: "Make sure tracking is included", l: "The Meta pixel, Conversions API and analytics should be set up before launch, or your ads will not know which visitors buy." },
  { n: "Know who owns the store", l: "The Shopify account, domain and product data should be in your name from day one, so you are never locked in." },
  { n: "Ask what happens after launch", l: "A store needs ads, updates and new products. Find out whether the agency stays to grow sales or hands over the keys and leaves." },
];

const FAQ = [
  {
    q: "How much does an ecommerce website cost in Lebanon?",
    a: "It depends on the scope: the number of products, how custom the design is, the payment and delivery setup and whether we run the ads too. Book a free strategy call and we will give you a clear quote for your store.",
  },
  {
    q: "Can a Shopify store in Lebanon accept cash on delivery?",
    a: "Yes. Cash on delivery can be offered at checkout, and we set it up so COD orders are still tracked and reported to your ads.",
  },
  {
    q: "Can customers order through WhatsApp instead of checkout?",
    a: "Yes. We can add WhatsApp ordering to the store, and with our approved Meta app the chats that turn into orders are counted as sales in your ads.",
  },
  {
    q: "Why Shopify and not another platform?",
    a: "It is the most reliable way to run an online store. We custom code the theme on top of it, so you get Shopify's stability with a store that looks like your brand.",
  },
  {
    q: "What does an ecommerce website agency in Lebanon do?",
    a: "It plans, designs and builds your online store, sets up payments, delivery and tracking, and helps you get traffic to it. At MK7 that means a Shopify store with a custom coded theme, checkout for cards, cash on delivery and WhatsApp orders, the pixel and Conversions API installed before launch, and ads that fill the store once it is live.",
  },
  {
    q: "Can I see ecommerce websites you built in Lebanon?",
    a: "Yes. Our work page has case studies for Nostalgia Fridge and Links Beirut, two Lebanese Shopify stores, and for MK Atelier, our own Shopify brand. Each one shows what the brand needed and how the store was built around it.",
  },
  {
    q: "I already have an online store. Can you improve it?",
    a: "Yes. We audit the store, the tracking and the ads, then fix whatever is holding sales back.",
  },
  {
    q: "Can I sell outside Lebanon from the same store?",
    a: "Yes. Shopify supports more than one market, and we set up currencies, languages and delivery per country.",
  },
  {
    q: "How do I choose an ecommerce website agency in Lebanon?",
    a: "Look at live stores they built, test the checkout on your phone, and check that cash on delivery, WhatsApp orders and Meta tracking are part of the build. Make sure the Shopify account and domain are in your name, and ask what support you get after launch.",
  },
  {
    q: "How long does it take to build an online store?",
    a: "It depends on how many products you have, how custom the design is and how quickly product photos and texts are ready. We agree a launch date with you in the quote, before any work starts.",
  },
  {
    q: "Do you run the ads for the store as well?",
    a: "Yes. Most ecommerce clients have us build the store and run the ads, so one team is responsible for the result.",
  },
];

const SVC = {
  name: "Ecommerce website development in Lebanon",
  type: "Shopify store development",
  description: "Custom coded Shopify stores for Lebanese brands with cash on delivery, WhatsApp orders, purchase tracking and ads.",
  crumb: "Ecommerce websites in Lebanon",
};

const LINKS = [
  { href: "/shopify-developer-lebanon", n: "Shopify developer in Lebanon", l: "Shopify stores with cash on delivery and WhatsApp orders." },
  { href: "/services/ecommerce", n: "Ecommerce services", l: "Shopify stores built to sell, with the traffic behind them." },
  { href: "/blog/shopify-store-lebanon", n: "Launching a Shopify store in Lebanon", l: "Payments, cash on delivery, delivery zones and tracking." },
  { href: "/blog/track-whatsapp-sales-meta-ads", n: "How to track WhatsApp sales back to your Meta ads", l: "Count the orders that happen in chat." },
  { href: "/website-design-lebanon", n: "Website design in Lebanon", l: "Service sites, company sites and web apps." },
  { href: "/meta-ads-agency-lebanon", n: "Meta ads agency in Lebanon", l: "Facebook and Instagram ads that fill the store." },
  { href: "/marketing-agency-lebanon", n: "Marketing agency in Lebanon", l: "Everything MK7 does for Lebanese brands." },
  { href: "/work", n: "Our work", l: "Results from MK7 ecommerce and ad clients." },
  { href: "/work/nostalgia-fridge", n: "Case study: Nostalgia Fridge", l: "A Shopify launch for a retro fridge brand in Lebanon." },
  { href: "/work/links-beirut", n: "Case study: Links Beirut", l: "A Shopify jewellery store with free delivery across Lebanon." },
  { href: "/industries/jewellery-lebanon", n: "Jewellery stores in Lebanon", l: "Websites and ads built for jewellery brands." },
  { href: "/industries/home-decor-lebanon", n: "Home décor and furniture stores in Lebanon", l: "Websites and ads for big-ticket home pieces." },
  { href: "/industries/fashion-lebanon", n: "Clothing stores in Lebanon", l: "Websites and ads for fashion brands." },
  { href: "/blog/how-to-sell-online-in-lebanon", n: "How to sell online in Lebanon", l: "Payments, delivery and WhatsApp, step by step." },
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

export default function EcommerceWebsiteLebanon() {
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

      {/* HOW TO CHOOSE */}
      <section className="border-t border-line-soft py-16 md:py-20">
        <div className="wrap">
          <RevealHeading as="h2" className="h-section max-w-[22ch]" parts={H.choose} />
          <ol className="mt-12 grid gap-8 sm:grid-cols-2 md:mt-16 lg:grid-cols-3">
            {CHOOSE.map((c, i) => (
              <FadeUp as="li" key={c.n} delay={i * 0.05} className="border-t border-line pt-6">
                <p className="font-mono text-[12px] text-brand">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-4 text-[19px] font-semibold tracking-[-0.025em] md:text-[21px]">{c.n}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{c.l}</p>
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
            <FadeUp delay={0.1} className="mt-8 w-full max-w-[340px] md:w-auto md:max-w-none">
              <Cta href={CTA_HREF} size="lg" className="w-full md:w-auto">
                {CTA_LABEL}
              </Cta>
            </FadeUp>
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
