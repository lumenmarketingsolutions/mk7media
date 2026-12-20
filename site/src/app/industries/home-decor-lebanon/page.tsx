import type { Metadata } from "next";
import Link from "next/link";
import { Shell } from "@/components/site/shell";
import { RevealHeading, FadeUp } from "@/components/site/reveal";
import { Cta } from "@/components/site/cta";
import { SITE, CTA_HREF, CTA_LABEL } from "@/lib/site";
import type { Part } from "@/lib/services";

/* Industry page: websites and ads for home décor, furniture and home goods brands in Lebanon. Examples are the public case studies on /work. */

const PATH = "/industries/home-decor-lebanon";

export const metadata: Metadata = {
  title: "Home Décor and Furniture Store Websites in Lebanon",
  description:
    "Online stores, ads and WhatsApp sales for home décor, furniture and home goods brands in Lebanon, from MK7 Media in Beirut, with live stores we built.",
  alternates: { canonical: PATH },
};

const UPDATED = "20 December 2026";
const EYEBROW = "Home décor and furniture · Beirut, Lebanon";
const LEDE =
  "MK7 Media builds online stores and runs Instagram, Facebook and Google ads for home décor, furniture and home goods brands in Lebanon, with clear delivery, cash on delivery and WhatsApp ordering set up for high value pieces.";
const PRICING =
  "A home goods store with a few large pieces is a different project from a décor catalogue with hundreds of items. We don't publish one price for everyone. On a free strategy call we look at your catalogue, how you deliver today and your goals, then give you a clear scope and quote.";
const H = {
  h1: ["Websites and ads for", { t: "home décor brands in Lebanon.", accent: true }],
  intro: ["Big pieces need", "big trust."],
  get: ["What do we build for", { t: "home and décor brands?", accent: true }],
  steps: ["How does a home décor", { t: "project run?", accent: true }],
  pricing: ["How much does it cost", "to get started?"],
  faq: ["Home décor stores online,", { t: "answered.", accent: true }],
  closer: ["Let's get your pieces", { t: "into more homes.", accent: true }],
} satisfies Record<string, Part[]>;

const INTRO = [
  "Furniture, décor and home appliances are considered purchases. Before paying for a sofa, a sculpture or a fridge, buyers in Lebanon want to see it from every angle, know the exact size, and know how and when it will reach their home, especially for large items that need a delivery team.",
  "That means the store has to do more than look good. Dimensions, materials, delivery areas and costs, and what happens if something arrives damaged all need to be on the product page, with a WhatsApp button for the questions that are left.",
  "Examples we built include Nostalgia Fridge, a retro fridge brand launched in Lebanon with cash on delivery and free Beirut delivery, and MK Atelier, MK7's own brand for luxury sculpture and statement décor, which we use to test what works before bringing it to clients.",
];

const GET = [
  {
    n: "A store built for big pieces",
    l: "Large photos and video, dimensions and materials on every product, collections by room and style, and a checkout with cash on delivery.",
  },
  {
    n: "Delivery that is clear up front",
    l: "Delivery areas, costs and timing on the product page, plus assembly or installation notes where they apply, so buyers know what to expect.",
  },
  {
    n: "Ads that show the piece in a home",
    l: "Instagram and Facebook ads with the product styled in real rooms, retargeting for people who viewed a piece, and Google ads for people searching for it.",
  },
  {
    n: "WhatsApp for the last questions",
    l: "Buyers ask about size, colour or delivery on WhatsApp from any product, and orders are confirmed before the delivery team goes out.",
  },
  {
    n: "Tracking for long buying cycles",
    l: "People often look several times before buying something big, so we track views, chats and orders back to the ads that started it.",
  },
];

const STEPS = [
  { n: "Review", l: "We look at your catalogue, your best sellers, how you deliver today and where your buyers come from." },
  { n: "Build or fix the store", l: "Product pages with sizes and delivery info, collections by room, WhatsApp and cash on delivery, tested on phones." },
  { n: "Launch ads", l: "Tracking first, then Meta, Instagram and Google campaigns built around the pieces that sell." },
  { n: "Grow", l: "Budget moved to what sells, seasonal campaigns, and a short monthly report." },
];

const FAQ = [
  {
    q: "Do you build online stores for furniture and décor brands in Lebanon?",
    a: "Yes. MK7 Media, a digital marketing agency in Beirut, builds home décor, furniture and home goods stores with clear delivery info, cash on delivery and WhatsApp ordering. You can see Nostalgia Fridge and MK Atelier in our case studies.",
  },
  {
    q: "How do you sell large items like furniture online?",
    a: "Answer the buyer's questions before they ask: exact dimensions, materials, photos and video from every angle, delivery areas and costs, and what happens if something arrives damaged. Then make it one tap to ask on WhatsApp.",
  },
  {
    q: "Can customers pay cash on delivery for expensive pieces?",
    a: "Yes, many stores in Lebanon offer it. For high value items, some brands ask for a deposit or confirm the order on WhatsApp before sending a delivery team. We set up whichever fits how you work.",
  },
  {
    q: "Is MK Atelier one of your clients?",
    a: "MK Atelier is MK7's own brand. We built and run it ourselves and use it to test store design, content and organic growth before bringing what works to client stores.",
  },
  {
    q: "Do you work with home brands outside Lebanon?",
    a: "Yes. We work with brands in Lebanon, the Gulf and further abroad, in English, Arabic and French.",
  },
];

const SVC = {
  name: "Websites and ads for home décor and furniture brands in Lebanon",
  type: "Ecommerce website development and digital marketing",
  description: "Online stores, Meta and Google ads, WhatsApp ordering and sales tracking for home décor, furniture and home goods brands in Lebanon.",
  crumb: "Home décor brands in Lebanon",
};

const LINKS = [
  { href: "/work/nostalgia-fridge", n: "Case study: Nostalgia Fridge", l: "Launching a retro fridge brand in Lebanon." },
  { href: "/work/mk-atelier", n: "Case study: MK Atelier", l: "MK7's own Shopify store for luxury sculpture and décor." },
  { href: "/ecommerce-website-lebanon", n: "Ecommerce websites in Lebanon", l: "Stores built to sell, with cash on delivery." },
  { href: "/industries/jewellery-lebanon", n: "Jewellery brands in Lebanon", l: "Websites and ads for jewellery stores." },
  { href: "/blog/how-to-sell-online-in-lebanon", n: "How to sell online in Lebanon", l: "Payments, delivery and WhatsApp." },
  { href: "/blog/shopify-vs-wix-vs-woocommerce-lebanon", n: "Shopify vs Wix vs WooCommerce", l: "Which platform fits a Lebanese store." },
  { href: "/industries/fashion-lebanon", n: "Clothing brands in Lebanon", l: "Websites and ads for fashion stores." },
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

export default function HomeDecorLebanon() {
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
