import type { Metadata } from "next";
import Link from "next/link";
import { Shell } from "@/components/site/shell";
import { RevealHeading, FadeUp } from "@/components/site/reveal";
import { Cta } from "@/components/site/cta";
import { SITE, CTA_HREF, CTA_LABEL } from "@/lib/site";
import type { Part } from "@/lib/services";

/* Industry page: websites and ads for clothing and fashion brands in Lebanon. No client names (MaryKate, 2026-12-20). */

const PATH = "/industries/fashion-lebanon";

export const metadata: Metadata = {
  title: "Clothing Store Websites and Ads in Lebanon",
  description:
    "Online stores, Instagram, TikTok and Meta ads and WhatsApp ordering for clothing and fashion brands in Lebanon, from MK7 Media, a digital agency in Beirut.",
  alternates: { canonical: PATH },
};

const UPDATED = "20 December 2026";
const EYEBROW = "Clothing and fashion · Beirut, Lebanon";
const LEDE =
  "MK7 Media builds online stores and runs Instagram, TikTok and Meta ads for clothing and fashion brands in Lebanon, with sizing, exchanges, cash on delivery and WhatsApp ordering set up so more browsers buy.";
const PRICING =
  "A new label launching its first drop and an established store with hundreds of products need very different work. We don't publish one price for everyone. On a free strategy call we look at your catalogue, your current channels and your goals, then give you a clear scope and quote.";
const H = {
  h1: ["Websites and ads for", { t: "clothing brands in Lebanon.", accent: true }],
  intro: ["Fashion sells on feeds", "and is bought on the store."],
  get: ["What do we build for", { t: "fashion brands?", accent: true }],
  steps: ["How does a fashion", { t: "project run?", accent: true }],
  pricing: ["How much does it cost", "to get started?"],
  faq: ["Clothing stores online,", { t: "answered.", accent: true }],
  closer: ["Let's turn your next drop", { t: "into orders.", accent: true }],
} satisfies Record<string, Part[]>;

const INTRO = [
  "Most clothing brands in Lebanon are discovered on Instagram and TikTok, then sold through DMs and WhatsApp. That works until you grow: the same size and stock questions repeat, orders get lost in chats, and you can't tell which post or ad actually sold.",
  "Fashion buyers worry about fit and returns more than anything else. A store that shows size guides, how each piece fits, and a clear exchange policy on the product page turns far more visits into orders than one that leaves people to ask.",
  "Fashion also sells in drops and seasons: new collections, summer, back to school, Ramadan and Eid, Black Friday and the Christmas season. The store, the content and the ads need to be ready before each one, not on the day.",
];

const GET = [
  {
    n: "An online store for clothing",
    l: "Shopify or custom coded stores with collections by drop, category and size, size guides, fit notes, and a checkout with cash on delivery.",
  },
  {
    n: "Exchanges and sizing up front",
    l: "Size charts, model measurements and a clear exchange policy on every product, so buyers order with confidence.",
  },
  {
    n: "Instagram, TikTok and Meta ads",
    l: "Reels and short videos of the clothes being worn, ads for new drops, and retargeting for people who viewed a piece or left their cart.",
  },
  {
    n: "WhatsApp ordering",
    l: "A WhatsApp button on every product for size and stock questions, with order confirmations that cut failed cash on delivery orders.",
  },
  {
    n: "Tracking that shows what sells",
    l: "Pixel, Conversions API and WhatsApp tracking so you know which drops, posts and ads bring orders, not just likes.",
  },
];

const STEPS = [
  { n: "Review", l: "We look at your pieces, your Instagram and TikTok, your best sellers and how you sell today." },
  { n: "Build or fix the store", l: "Collections, size guides, exchange policy, WhatsApp and cash on delivery, tested on real phones." },
  { n: "Launch ads", l: "Tracking first, then Meta, Instagram and TikTok campaigns built around your next drop." },
  { n: "Grow by season", l: "Drops and seasonal campaigns planned ahead, budget moved to what sells, and a short monthly report." },
];

const FAQ = [
  {
    q: "Do you build online stores for clothing brands in Lebanon?",
    a: "Yes. MK7 Media, a digital marketing agency in Beirut, builds clothing and fashion stores on Shopify and as custom coded sites, with size guides, exchanges, cash on delivery and WhatsApp ordering.",
  },
  {
    q: "Should a clothing brand sell on Instagram or a website?",
    a: "Both. Instagram and TikTok are where people discover you; the website is where they browse sizes and check out without waiting for a reply. Keep DMs and WhatsApp for questions and order confirmations.",
  },
  {
    q: "How do you reduce returns and failed orders?",
    a: "Clear size guides and fit notes, real photos of the clothes being worn, a simple exchange policy, and a WhatsApp confirmation before cash on delivery orders go out.",
  },
  {
    q: "Do you run TikTok ads for fashion brands?",
    a: "Yes, along with Meta ads on Instagram and Facebook. We test where your buyers respond best and move the budget there.",
  },
  {
    q: "Do you create the content too?",
    a: "Yes. We produce Reels, short videos and ad creative. Studio photo shoots are quoted separately if you need them.",
  },
  {
    q: "Do you work with fashion brands outside Lebanon?",
    a: "Yes. We work with brands in Lebanon, the Gulf and further abroad, in English, Arabic and French.",
  },
];

const SVC = {
  name: "Websites and ads for clothing and fashion brands in Lebanon",
  type: "Ecommerce website development and digital marketing",
  description: "Online stores, Instagram, TikTok and Meta ads, WhatsApp ordering and sales tracking for clothing and fashion brands in Lebanon.",
  crumb: "Clothing brands in Lebanon",
};

const LINKS = [
  { href: "/ecommerce-website-lebanon", n: "Ecommerce websites in Lebanon", l: "Stores built to sell, with cash on delivery." },
  { href: "/social-media-marketing-lebanon", n: "Social media marketing in Lebanon", l: "Reels and content that sell." },
  { href: "/blog/tiktok-ads-lebanon", n: "TikTok ads in Lebanon", l: "When TikTok ads make sense and how to start." },
  { href: "/industries/jewellery-lebanon", n: "Jewellery brands in Lebanon", l: "Websites and ads for jewellery stores." },
  { href: "/blog/how-to-sell-online-in-lebanon", n: "How to sell online in Lebanon", l: "Payments, delivery and WhatsApp." },
  { href: "/work", n: "Our work", l: "Live stores we built." },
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

export default function FashionLebanon() {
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
