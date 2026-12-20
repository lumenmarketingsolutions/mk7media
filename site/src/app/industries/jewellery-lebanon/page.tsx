import type { Metadata } from "next";
import Link from "next/link";
import { Shell } from "@/components/site/shell";
import { RevealHeading, FadeUp } from "@/components/site/reveal";
import { Cta } from "@/components/site/cta";
import { SITE, CTA_HREF, CTA_LABEL } from "@/lib/site";
import type { Part } from "@/lib/services";

/* Industry page: websites and ads for jewellery brands in Lebanon. Examples are the public case studies on /work. */

const PATH = "/industries/jewellery-lebanon";

export const metadata: Metadata = {
  title: "Jewellery Store Websites and Ads in Lebanon",
  description:
    "Online stores, Instagram and Meta ads and WhatsApp sales for jewellery brands in Lebanon, from MK7 Media in Beirut, with live jewellery stores we built.",
  alternates: { canonical: PATH },
};

const UPDATED = "20 December 2026";
const EYEBROW = "Jewellery brands · Beirut, Lebanon";
const LEDE =
  "MK7 Media builds online stores and runs Instagram, Facebook and Google ads for jewellery brands in Lebanon, with WhatsApp ordering and cash on delivery set up so browsers turn into buyers.";
const PRICING =
  "Every jewellery brand starts from a different place: some need a full store, some need ads for a store they already have, some need both plus content. We don't publish one price for everyone. On a free strategy call we look at your catalogue, your current sales channels and your goals, then give you a clear scope and quote.";
const H = {
  h1: ["Websites and ads for", { t: "jewellery brands in Lebanon.", accent: true }],
  intro: ["Jewellery is bought", "with the eyes and on trust."],
  get: ["What do we build for", { t: "jewellery brands?", accent: true }],
  steps: ["How does a jewellery", { t: "project run?", accent: true }],
  pricing: ["How much does it cost", "to get started?"],
  faq: ["Jewellery stores online,", { t: "answered.", accent: true }],
  closer: ["Let's make your pieces", { t: "easy to buy.", accent: true }],
} satisfies Record<string, Part[]>;

const INTRO = [
  "Selling jewellery online in Lebanon comes down to two questions every buyer asks before paying: will it look as good as the photo, and what happens if something goes wrong? A store that answers both on the first screen, with close-up photos, materials, sizing, delivery and a clear exchange or warranty policy, sells far more than one that leaves people to ask in DMs.",
  "Jewellery also sells in seasons. Valentine's Day, Mother's Day on 21 March, Eid, graduations and the Christmas and New Year period bring most of the year's gift orders, so the store, the ads and the content need to be ready a few weeks before each one.",
  "We have built jewellery stores for brands including Links Beirut and Silvaura, which you can see in our case studies below.",
];

const GET = [
  {
    n: "An online store made for jewellery",
    l: "Shopify or custom coded stores with large, sharp product photos, collections by type and style, sizing guides, materials and care info, and a checkout with cash on delivery.",
  },
  {
    n: "Trust on the first screen",
    l: "Warranty, waterproof or tarnish info, delivery areas and exchange rules shown up front, so buyers don't have to ask before they order.",
  },
  {
    n: "Instagram and Meta ads",
    l: "Reels and carousel ads that show pieces being worn, retargeting for people who viewed a product, and seasonal campaigns planned ahead of gifting dates.",
  },
  {
    n: "WhatsApp ordering",
    l: "A WhatsApp button on every product so buyers can ask about size or stock, with order confirmations that cut failed cash on delivery orders.",
  },
  {
    n: "Tracking that sees the sale",
    l: "Pixel, Conversions API and WhatsApp tracking set up so you know which ads and posts actually sell, not just which get likes.",
  },
];

const STEPS = [
  { n: "Review", l: "We look at your pieces, your current store or Instagram, your best sellers and your competitors." },
  { n: "Build or fix the store", l: "Collections, product pages, trust info, WhatsApp and cash on delivery, tested on real phones." },
  { n: "Launch ads", l: "Tracking first, then Meta and Instagram campaigns with creative built around your best pieces." },
  { n: "Grow by season", l: "Gifting campaigns planned ahead, budget moved to what sells, and a short monthly report." },
];

const FAQ = [
  {
    q: "Do you build online stores for jewellery brands in Lebanon?",
    a: "Yes. MK7 Media, a digital marketing agency in Beirut, builds jewellery stores on Shopify and as custom coded sites, with cash on delivery, WhatsApp ordering and tracking. You can see Links Beirut and Silvaura in our case studies.",
  },
  {
    q: "Which platform is best for a jewellery store?",
    a: "For most jewellery brands that plan to run ads, Shopify is the safest choice. Brands that want full control over design and speed can go custom coded. We explain the trade-offs in our Shopify vs Wix vs WooCommerce guide.",
  },
  {
    q: "How do you get jewellery to sell on Instagram?",
    a: "Show pieces being worn, in good light and close up, use Reels for reach and carousels for detail, and make it one tap to ask on WhatsApp or buy on the store. Ads then retarget people who looked at a piece but did not buy.",
  },
  {
    q: "Can you help with product photos?",
    a: "We guide you on the shots that sell jewellery online, like close-ups, on-body photos and scale, and we produce video and ad creative. Professional photo shoots are quoted separately if you need them.",
  },
  {
    q: "Do you work with jewellery brands outside Lebanon?",
    a: "Yes. We work with jewellery and accessories brands in Lebanon, the Gulf and further abroad, in English, Arabic and French.",
  },
  {
    q: "Can I keep selling on WhatsApp and Instagram DMs?",
    a: "Yes, and you should. The store handles browsing and checkout, while WhatsApp and DMs handle questions and confirmations. We connect them so you can see which ad each sale came from.",
  },
];

const SVC = {
  name: "Websites and ads for jewellery brands in Lebanon",
  type: "Ecommerce website development and digital marketing",
  description: "Online stores, Instagram and Meta ads, WhatsApp ordering and sales tracking for jewellery brands in Lebanon.",
  crumb: "Jewellery brands in Lebanon",
};

const LINKS = [
  { href: "/work/links-beirut", n: "Case study: Links Beirut", l: "A Shopify jewellery store for Lebanon with a lifetime warranty up front." },
  { href: "/work/silvaura", n: "Case study: Silvaura", l: "A custom jewellery store with collections and categories." },
  { href: "/ecommerce-website-lebanon", n: "Ecommerce websites in Lebanon", l: "Stores built to sell, with cash on delivery." },
  { href: "/meta-ads-agency-lebanon", n: "Meta ads agency in Lebanon", l: "Facebook and Instagram ads tracked to sales." },
  { href: "/blog/shopify-vs-wix-vs-woocommerce-lebanon", n: "Shopify vs Wix vs WooCommerce", l: "Which platform fits a Lebanese store." },
  { href: "/blog/how-to-sell-online-in-lebanon", n: "How to sell online in Lebanon", l: "Payments, delivery and WhatsApp." },
  { href: "/industries/home-decor-lebanon", n: "Home décor brands in Lebanon", l: "Websites and ads for furniture and décor stores." },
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

export default function JewelleryLebanon() {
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
