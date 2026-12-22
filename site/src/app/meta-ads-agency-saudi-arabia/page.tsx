import type { Metadata } from "next";
import Link from "next/link";
import { Shell } from "@/components/site/shell";
import { RevealHeading, FadeUp } from "@/components/site/reveal";
import { Cta } from "@/components/site/cta";
import { SITE, CTA_HREF, CTA_LABEL } from "@/lib/site";
import type { Part } from "@/lib/services";

/* Landing page for "meta ads agency saudi arabia", "facebook ads agency riyadh" and "instagram ads ksa" searches.
   MK7 has no office in Saudi Arabia: the team runs ads remotely from Beirut, and the copy says so. */

const PATH = "/meta-ads-agency-saudi-arabia";

export const metadata: Metadata = {
  title: { absolute: "Meta Ads Agency for Saudi Brands: Facebook and Instagram Ads in KSA" },
  description:
    "Facebook and Instagram ads for Saudi brands, run remotely from Beirut: Arabic and English creative, Conversions API, WhatsApp sales tracking, and cash on delivery and Tabby or Tamara checkout tracking.",
  alternates: { canonical: PATH, languages: { en: PATH, ar: `/ar${PATH}`, "x-default": PATH } },
};

const EYEBROW = "Meta ads · Saudi Arabia, run from Beirut";
const LEDE =
  "Facebook and Instagram ads for brands selling in Saudi Arabia, run remotely by our team in Beirut: Arabic and English creative, tracking that sees real sales, and reports you can read in five minutes.";
const PRICING =
  "There is no fixed price for Meta ads in Saudi Arabia. Your ad budget depends on what you sell, how competitive your category is, which cities you target and how fast you want to grow. Our management fee depends on the scope: how many campaigns, how much creative, and whether we also set up tracking, WhatsApp or the store. On a free strategy call we look at your numbers and recommend a realistic starting budget, then quote our part clearly before any work starts.";
const H = {
  h1: ["Meta ads agency", { t: "for Saudi brands.", accent: true }],
  intro: ["Ads built for", "how Saudi Arabia buys."],
  get: ["What our Meta ads", "work for KSA", { t: "includes.", accent: true }],
  steps: ["How we", { t: "work.", accent: true }],
  pricing: ["How much do Meta ads", "cost in Saudi Arabia?"],
  faq: ["Meta ads in Saudi Arabia,", { t: "answered.", accent: true }],
  closer: ["Let's grow", { t: "your Saudi sales.", accent: true }],
} satisfies Record<string, Part[]>;

const INTRO = [
  "Saudi Arabia is a large, mobile first market where people discover brands on Instagram, Snapchat and TikTok and then buy in many different ways. Some pay with Mada or Apple Pay on the website. Some choose buy now pay later with Tabby or Tamara. Many still prefer cash on delivery, and a lot of customers want to ask a question on WhatsApp before they order. Meta ads that only count website purchases miss a big part of this, and the campaigns end up optimizing for the wrong people.",
  "MK7 Media is a digital marketing agency based in Beirut, Lebanon. We do not have an office in Saudi Arabia. We run Facebook and Instagram ads remotely for brands that sell in KSA and the wider Gulf. Our team speaks Arabic and English, so we write and check ad copy in both languages ourselves. Beirut shares Riyadh's time zone for part of the year and is one hour behind for the rest, so our working hours overlap with yours.",
  "Before we spend on ads, we fix the tracking. We set up the Meta pixel with the Conversions API so purchases are sent from your store's server as well as the browser, which helps Meta match more of your buyers. For brands that sell on WhatsApp, we connect click to WhatsApp ads to your WhatsApp Business setup so chats that turn into orders can be reported back to Meta. For cash on delivery and buy now pay later orders, we make sure the order is counted once and at the right step, so the numbers in Ads Manager match your real sales as closely as possible.",
  "Then we build campaigns around your calendar and your buyers. Ramadan, Eid, Saudi National Day, Founding Day and the White Friday sales season change how people shop, and the creative and budgets should change with them. We plan Arabic and English versions of each idea, test hooks and offers in short videos and Reels, and move budget toward what brings sales, not just clicks or messages.",
];

const GET = [
  {
    n: "Arabic and English creative",
    l: "Ad copy, hooks and on screen text written in Arabic and English for Saudi buyers, with Reels, Stories and feed formats sized for each placement. Your team can review the Arabic before anything goes live.",
  },
  {
    n: "Pixel and Conversions API",
    l: "Meta pixel plus Conversions API set up and tested on Shopify, Salla, Zid or a custom site, with event deduplication so each purchase is counted once.",
  },
  {
    n: "WhatsApp sales tracking",
    l: "Click to WhatsApp campaigns connected to your WhatsApp Business setup, so chats that become orders can be reported back to Meta and the campaign learns who actually buys.",
  },
  {
    n: "Cash on delivery and BNPL tracking",
    l: "Checkout events checked for cash on delivery, Mada, Apple Pay, Tabby and Tamara orders, so ads are judged on real orders and not on half the picture.",
  },
  {
    n: "Campaigns planned around the Saudi calendar",
    l: "Ramadan, Eid, National Day, Founding Day and White Friday planned ahead, with creative and budgets ready before demand peaks.",
  },
  {
    n: "Weekly reporting in plain language",
    l: "A short weekly report with spend, sales, cost per order and what we are changing next, plus a call when you want one. You keep full access to the ad account at all times.",
  },
];

const STEPS = [
  { n: "Audit", l: "We review your ad account, tracking, store and past results on a video call, and agree on goals and a starting budget." },
  { n: "Fix tracking", l: "We set up or repair the pixel, Conversions API, WhatsApp and checkout events before scaling spend." },
  { n: "Launch and test", l: "We launch Arabic and English creative, test offers and audiences, and cut what does not sell." },
  { n: "Scale and report", l: "Budget moves to the winners, new creative goes out every few weeks, and you get a clear report each week." },
];

const FAQ = [
  {
    q: "How much does a Meta ads agency cost in Saudi Arabia?",
    a: "There is no single price. Your ad budget is paid to Meta and depends on your goal, your product and your competition. Our management fee depends on the scope of work. Book a free strategy call and we will recommend a realistic budget and quote our part before you commit.",
  },
  {
    q: "Can an agency in Lebanon run Facebook and Instagram ads for a Saudi brand?",
    a: "Yes. Meta ads are managed online. You add us as a partner in your Meta Business Manager, the ads run from your own ad account, and you keep ownership of the account, the pixel and the data. We do not have an office in Saudi Arabia, and we say that up front.",
  },
  {
    q: "Should my ads in Saudi Arabia be in Arabic or English?",
    a: "For most Saudi brands, Arabic should lead, because most of your buyers read Arabic first. Many brands also sell to English speaking residents, so we often run both and let the results show which version works for each audience.",
  },
  {
    q: "Can Meta ads track sales that close on WhatsApp?",
    a: "Yes, with the right setup. Click to WhatsApp ads carry a click ID into the chat. When your WhatsApp setup runs on the WhatsApp Business Platform, chats that turn into orders can be sent back to Meta through the Conversions API, so the ads learn from buyers and not only from people who message.",
  },
  {
    q: "How do you track cash on delivery orders from ads?",
    a: "A cash on delivery order is usually counted as a purchase when it is placed. We make sure that event fires once with the right value, and where your setup allows it we also look at confirmed and delivered orders, so we judge campaigns on orders that actually reach customers.",
  },
  {
    q: "Do Tabby and Tamara orders show up in Meta Ads Manager?",
    a: "They can. When a buyer completes checkout with Tabby or Tamara and lands back on your order confirmation page, the purchase event fires like any other order. We test this on your store, because a broken redirect can make buy now pay later sales disappear from your reports.",
  },
  {
    q: "Should a Saudi brand use Meta ads or Snapchat ads?",
    a: "Often both. Snapchat is one of the biggest ad channels in Saudi Arabia, while Instagram and Facebook give you strong targeting, retargeting and WhatsApp ads. We usually start where your buyers already spend time and test the second channel once tracking is in place.",
  },
  {
    q: "Who owns the ad account if we stop working together?",
    a: "You do. We work inside your Business Manager as a partner. If we stop working together, the ad account, pixel, audiences and history stay with you.",
  },
];

const SVC = {
  name: "Meta ads management for Saudi Arabia",
  type: "Social media advertising",
  description: "Facebook and Instagram ads for brands selling in Saudi Arabia: Arabic and English creative, Conversions API, WhatsApp sales tracking and cash on delivery and BNPL checkout tracking.",
  crumb: "Meta ads agency for Saudi brands",
};

const LINKS = [
  { href: "/snapchat-ads-saudi-arabia", n: "Snapchat and TikTok ads for Saudi brands", l: "Vertical video ads with Snap Pixel and Conversions API." },
  { href: "/shopify-developer-saudi-arabia", n: "Shopify developer for Saudi stores", l: "Arabic stores with cash on delivery, Mada, Tabby and Tamara." },
  { href: "/marketing-agency/saudi-arabia", n: "Marketing agency for Saudi businesses", l: "Everything MK7 does for brands in Riyadh, Jeddah and KSA." },
  { href: "/blog/hiring-a-marketing-agency-saudi-arabia", n: "How to choose a marketing agency for a Saudi brand", l: "Questions to ask, and red flags to watch for." },
  { href: "/blog/salla-vs-zid-vs-shopify-saudi-arabia", n: "Salla vs Zid vs Shopify", l: "Which store platform fits a Saudi brand." },
  { href: "/blog/track-whatsapp-sales-meta-ads", n: "How to track WhatsApp sales back to your ads", l: "Click IDs and the Conversions API, explained." },
  { href: "/blog/cash-on-delivery-ecommerce-ads", n: "Running ads for a cash on delivery store", l: "How to judge ads when buyers pay at the door." },
  { href: "/meta-ads-agency-uae", n: "Meta ads agency for UAE brands", l: "Facebook and Instagram ads for Dubai and Abu Dhabi." },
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

export default function MetaAdsAgencySaudiArabia() {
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
