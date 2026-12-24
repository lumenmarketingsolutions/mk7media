import type { Metadata } from "next";
import Link from "next/link";
import { Shell } from "@/components/site/shell";
import { RevealHeading, FadeUp } from "@/components/site/reveal";
import { Cta } from "@/components/site/cta";
import { PriceBlock, WorkStrip, offerSchema, type Plan } from "@/components/site/price-block";
import { SITE, CTA_HREF, CTA_LABEL } from "@/lib/site";
import type { Part } from "@/lib/services";

/* Landing page for "website design lebanon" and "web design company lebanon" searches. */

const PATH = "/website-design-lebanon";

export const metadata: Metadata = {
  title: { absolute: "Website Design in Lebanon: Website Development in Beirut" },
  description:
    "Website design in Lebanon by MK7 Media, a web design company in Beirut. Fast, mobile first sites and Shopify stores built for leads and sales.",
  alternates: { canonical: PATH, languages: { en: PATH, ar: `/ar${PATH}`, fr: `/fr${PATH}`, "x-default": PATH } },
};

const EYEBROW = "Web design · Beirut, Lebanon";
const LEDE =
  "Website design in Lebanon for businesses that want their site to bring in calls, bookings and orders. Designed, built and looked after by one team in Beirut.";
const PLANS: Plan[] = [
  {
    "name": "Up to 200 products",
    "price": 300,
    "features": [
      "Website or online store with up to 200 products",
      "[NEEDS INFO: pages, Arabic/English, delivery time]"
    ]
  },
  {
    "name": "Larger catalog",
    "price": 500,
    "features": [
      "[NEEDS INFO: up to how many products?]",
      "[NEEDS INFO: what else is included]"
    ]
  },
  {
    "name": "Unlimited products + management",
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
  "Online stores selling on Instagram or WhatsApp that want a proper store with cash on delivery",
  "Clinics, salons and restaurants that need bookings or WhatsApp messages from their site",
  "Service companies and contractors that want calls and quote requests",
  "Businesses whose current site is slow, outdated or hard to update"
];
const WA_TEXT = "Hi MK7, I'd like a website. Can you tell me which package fits?";
const H = {
  h1: ["Website design", { t: "in Lebanon.", accent: true }],
  intro: ["A website should", "earn its keep."],
  get: ["What every site", { t: "comes with.", accent: true }],
  steps: ["From first call", { t: "to launch day.", accent: true }],
  pricing: ["Website design pricing", "in Lebanon."],
  faq: ["Web design in Lebanon,", { t: "answered.", accent: true }],
  closer: ["Let's build a site", { t: "that works for you.", accent: true }],
} satisfies Record<string, Part[]>;

const INTRO = [
  "Plenty of Lebanese businesses have a website that looks fine and does nothing. It loads slowly on a phone, buries the WhatsApp button, and nobody can tell which visitors became customers. A good site is not a digital brochure. It is the place your ads, your Google listing and your Instagram bio all send people to decide.",
  "MK7 Media is a web design company in Beirut that builds sites around one question: what should a visitor do next? For a clinic that is booking an appointment. For a contractor it is sending a WhatsApp message with photos of the job. For a store it is checking out. We design the page around that action, write copy that leads to it, and track it so you know the site is doing its job.",
  "We build in two ways. Online stores run on Shopify, with a theme we custom code for your brand. Service sites, company sites, booking systems and web apps are custom coded by our developers and hosted by us.",
];

const GET = [
  {
    n: "Design that fits your brand",
    l: "A look made for your business and shown to you before we build, not a template with your logo dropped in.",
  },
  {
    n: "Mobile first and fast",
    l: "Designed for the phone first, then the desktop, and quick to load on a mobile connection in Beirut or anywhere else.",
  },
  {
    n: "Copy written to convert",
    l: "Short, clear words that explain what you do, answer the obvious questions and lead to one next step.",
  },
  {
    n: "Ready for Google",
    l: "Clean structure, page speed and schema markup from day one, so search engines can read the site properly.",
  },
  {
    n: "Tracking before launch",
    l: "Analytics, your Meta pixel and conversion events set up so every form, call and WhatsApp click is counted.",
  },
  {
    n: "Hosting and care",
    l: "For custom builds we host the site and keep it updated. Shopify stores are hosted by Shopify, and we stay on hand for changes.",
  },
];

const STEPS = [
  { n: "Plan", l: "Your goals, the pages you need and the one action every visitor should take." },
  { n: "Design", l: "A design that fits your brand, shared with you for feedback before any code is written." },
  { n: "Build", l: "Shopify or custom code, fast, mobile first and tested on real phones." },
  { n: "Launch and care", l: "Tracking, SEO basics, hosting and updates handled, so the site keeps working after launch." },
];

const FAQ = [
  {
    q: "How much does a website cost in Lebanon?",
    a: "Our website packages are $300 for a site or store with up to 200 products, $500 for a larger catalog and $1,000 for unlimited products with 3 months of website management included. [NEEDS INFO: what each package includes]",
  },
  {
    q: "How long does it take to build a website?",
    a: "It depends on the size of the project. We give you a clear timeline on the strategy call, before any work starts.",
  },
  {
    q: "Do you build websites on WordPress?",
    a: "Online stores we build on Shopify with a custom coded theme. Everything else our developers custom code and we host for you, so you get a fast site without plugins to maintain.",
  },
  {
    q: "Can you redesign my current website?",
    a: "Yes. We keep what already works for Google, so a redesign does not cost you the search traffic you have built up.",
  },
  {
    q: "Will my website have a WhatsApp button?",
    a: "If WhatsApp is how your customers like to reach you, yes, and we track those clicks. We can also connect WhatsApp to your Meta ads so chats that become sales are counted.",
  },
  {
    q: "Do you host the website?",
    a: "For custom builds, yes, we host and look after it. Shopify stores are hosted by Shopify.",
  },
  {
    q: "Can you also bring traffic to the site?",
    a: "Yes. The same team runs Meta and Google ads, SEO and content, so the site and the traffic are planned together.",
  },
];

const SVC = {
  name: "Website design in Lebanon",
  type: "Website design and development",
  description: "Custom coded websites, web apps and Shopify stores for businesses in Lebanon, built mobile first with tracking and SEO basics included.",
  crumb: "Website design in Lebanon",
};

const LINKS = [
  { href: "/services/websites", n: "Website services", l: "Shopify stores, custom sites and web apps." },
  { href: "/ecommerce-website-lebanon", n: "Ecommerce websites in Lebanon", l: "Shopify stores with cash on delivery and WhatsApp orders." },
  { href: "/seo-agency-lebanon", n: "SEO agency in Lebanon", l: "Get the new site found on Google and in AI answers." },
  { href: "/blog/website-that-converts", n: "What makes a website turn visitors into customers", l: "Headlines, speed, proof and one clear next step." },
  { href: "/meta-ads-agency-lebanon", n: "Meta ads agency in Lebanon", l: "Send the right people to your new site." },
  { href: "/marketing-agency-lebanon", n: "Marketing agency in Lebanon", l: "Everything MK7 does for Lebanese brands." },
  { href: "/work", n: "Our work", l: "Results from MK7 clients." },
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

export default function WebsiteDesignLebanon() {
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
          <WorkStrip slugs={["silvaura", "mk-atelier", "links-beirut", "nostalgia-fridge"]} />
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
