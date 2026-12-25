import type { Metadata } from "next";
import Link from "next/link";
import { Shell } from "@/components/site/shell";
import { RevealHeading, FadeUp } from "@/components/site/reveal";
import { Cta } from "@/components/site/cta";
import { PriceBlock, offerSchema, type Plan } from "@/components/site/price-block";
import { SITE, CTA_HREF, CTA_LABEL } from "@/lib/site";
import type { Part } from "@/lib/services";

/* Landing page for "meta ads agency lebanon", "facebook ads agency lebanon" and "instagram ads lebanon" searches. */

const PATH = "/meta-ads-agency-lebanon";

export const metadata: Metadata = {
  title: { absolute: "Meta Ads Agency in Lebanon: Facebook and Instagram Ads" },
  description:
    "Meta ads agency in Beirut, Lebanon: Facebook and Instagram ads that bring WhatsApp chats and sales, with Conversions API and WhatsApp sales tracking.",
  alternates: { canonical: PATH, languages: { en: PATH, ar: `/ar${PATH}`, fr: `/fr${PATH}`, "x-default": PATH } },
};

const UPDATED = "20 December 2026";
const EYEBROW = "Meta ads · Beirut, Lebanon";
const LEDE =
  "Facebook and Instagram ads for businesses in Lebanon, planned, built and managed by a Meta certified team in Beirut, and measured by the sales they bring in.";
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
  "Your ad budget is paid directly to Meta, separate from our management fee.",
  "Prices in US dollars."
];
const WHO = [
  "Online stores that want sales, not just likes and messages",
  "Businesses that close sales on WhatsApp or Instagram DMs",
  "Restaurants, clinics and services that want bookings and leads",
  "Brands that boosted posts before and could not tell what worked"
];
const WA_TEXT = "Hi MK7, I'd like help with Meta ads (Facebook and Instagram).";
const H = {
  h1: ["Meta ads agency", { t: "in Lebanon.", accent: true }],
  intro: ["What are", "Meta ads?"],
  get: ["What does our Meta ads", { t: "team do for you?", accent: true }],
  steps: ["How does a campaign", { t: "get built?", accent: true }],
  pricing: ["How much do Meta ads", "cost in Lebanon?"],
  faq: ["Facebook and Instagram ads,", { t: "answered.", accent: true }],
  closer: ["Let's make your ads", { t: "pay for themselves.", accent: true }],
} satisfies Record<string, Part[]>;

const INTRO = [
  "Meta ads are the paid ads you see on Facebook, Instagram and Messenger. They all run from one place, Meta Ads Manager, and you choose who sees them by location, age, interests and behaviour, or by people who already visited your website or messaged your page.",
  "Every Meta ad sits inside three layers. The campaign sets the goal, like sales, leads or messages. The ad set decides the audience, the budget and where the ads appear. The ad is what people actually see: a video, a photo or a carousel with a caption and a button. The pixel and the Conversions API report back what people did after they clicked, so Meta learns who to show your ads to next.",
  "In Lebanon this matters more than most places. A large share of sales start as an Instagram DM or a WhatsApp chat and end with cash on delivery, so a campaign that only counts clicks misses the real result. We set up Meta ads so the sale itself is what gets reported and optimised."
];

const GET = [
  {
    n: "Campaigns built around one goal",
    l: "Sales, leads or WhatsApp conversations. Each campaign has a single job, the right objective in Ads Manager, and a budget that matches it.",
  },
  {
    n: "Pixel and Conversions API",
    l: "Tracking checked and fixed before we spend. Purchases and leads are sent back to Meta, including the ones browsers and phones block.",
  },
  {
    n: "WhatsApp sales tracking",
    l: "MK7 runs its own Meta approved app that tells your pixel when a WhatsApp chat turns into an order, so ads find buyers and not just people who like to chat.",
  },
  {
    n: "Audiences that learn",
    l: "Website visitors, past buyers, people who engaged on Instagram and lookalikes of your best customers, kept clean so the algorithm learns from the right data.",
  },
  {
    n: "Creative testing every week",
    l: "New hooks, angles and formats tested against each other. Losers get cut quickly and winners get more budget. Our content team can shoot and edit the creative.",
  },
  {
    n: "Weekly reports in plain words",
    l: "Spend, cost per result, sales and what we are changing next, written for a business owner and not an ads specialist.",
  }
];

const STEPS = [
  { n: "Strategy call", l: "Your offer, your margins, your market and what a good result looks like for you." },
  { n: "Tracking first", l: "Pixel, Conversions API, events and WhatsApp tracking checked before a single dollar goes out." },
  { n: "Launch", l: "Campaigns, audiences and creative set up around one clear objective, in your own ad account." },
  { n: "Improve every week", l: "Budget moves to what sells, new creative goes in, and you get a report on what changed." }
];

const FIRST = [
  "Pixel and Conversions API checked or installed before launch",
  "WhatsApp sales tracking, so a chat that becomes an order is reported back to Meta",
  "Campaigns built around one goal: sales, leads or messages",
  "A first round of creative with several angles to test",
  "A weekly report on spend, cost per result and sales"
];

const FAQ = [
  {
    q: "How much do Facebook and Instagram ads cost in Lebanon?",
    a: "Our ads management is $400 per month. Your ad budget is paid directly to Meta, separate from our fee, and we recommend a starting budget once we know your goal.",
  },
  {
    q: "What is the difference between Facebook ads and Meta ads?",
    a: "They are the same thing. Meta is the company behind Facebook, Instagram, Messenger and WhatsApp, and one Meta campaign can run across all of them from Ads Manager.",
  },
  {
    q: "Should I run ads on Instagram or Facebook in Lebanon?",
    a: "Usually both, and we let Meta's placements show where your buyers are. Some brands do better on Instagram, others on Facebook. The data decides, not habit.",
  },
  {
    q: "Can Meta ads send customers straight to WhatsApp?",
    a: "Yes. Click to WhatsApp ads open a chat with your business. With our approved app, the chats that turn into sales are reported back to Meta, so the campaign optimises for buyers.",
  },
  {
    q: "Can you take over my existing ad account?",
    a: "Yes. We usually keep your current account so its history and data are not lost, then clean up the tracking, audiences and campaigns.",
  },
  {
    q: "How fast will I see results from Meta ads?",
    a: "You see real data in the first week. Most campaigns need a few weeks of learning before they settle, and we report every week along the way.",
  },
  {
    q: "Do you also run Google and TikTok ads?",
    a: "Yes. Meta is our home turf, and we also run Google Search, Performance Max, YouTube and TikTok when they fit your goal.",
  },
  {
    q: "What does a Meta ads agency in Lebanon do?",
    a: "A Meta ads agency plans, builds and manages your Facebook and Instagram ads. At MK7 Media, a digital marketing agency in Beirut, that covers strategy, ad creative, audiences, the pixel and Conversions API, WhatsApp and DM tracking, daily checks and a clear monthly report.",
  },
  {
    q: "How do I choose the best Meta ads agency in Lebanon?",
    a: "Look past the cost per message. Most sales in Lebanon close on WhatsApp or in Instagram DMs, so ask whether the agency tracks which ads turn into paid orders, not just chats. Also ask who owns the ad account (it should be you), who makes the ad creative, and what a monthly report shows. Our guide on how to choose a Meta ads agency in Lebanon lists the questions to ask.",
  },
  {
    q: "Do you run Facebook and Instagram ads in Arabic?",
    a: "Yes. We plan, write and design ads in English, Arabic and French, and test which language works best for your audience in Lebanon.",
  },
  {
    q: "Do you work with businesses outside Beirut?",
    a: "Yes. We run Meta ads for businesses across Lebanon, from Jounieh and Byblos to Tripoli, Saida and Zahle, and we target the areas where your customers are.",
  },
  {
    q: "Do you run Meta ads for other agencies (white label)?",
    a: "Yes. We manage Facebook and Instagram ads and build websites under your agency's name for your clients, so you can offer the service without hiring a team.",
  },
  {
    q: "Who is behind MK7's Meta ads?",
    a: "MK7 Media was founded in Beirut in 2023 by Marykate Ghazarian, who leads the paid ads work and builds the websites the ads send people to, so the ad, the page and the tracking are planned together.",
  },
  {
    q: "How much should I spend on Meta ads in Lebanon?",
    a: "Our management fee is $400 per month and the ad budget is paid to Meta separately. We suggest a starting budget after we know your product, margin and goal, then raise it only when the numbers support it.",
  },
  {
    q: "Do Meta ads work for cash on delivery businesses?",
    a: "Yes. Many Lebanese stores sell through WhatsApp and cash on delivery. We track the order when it is confirmed, not just the click, so Meta learns from real buyers.",
  },
  {
    q: "Who owns the ad account and the pixel?",
    a: "You do. The ad account, pixel and page stay in your business, and we work inside them as partners.",
  },
];

const SVC = {
  name: "Meta ads management in Lebanon",
  type: "Facebook and Instagram advertising",
  description: "Meta, Facebook and Instagram ad campaigns for businesses in Lebanon, with pixel, Conversions API and WhatsApp sales tracking.",
  crumb: "Meta ads agency in Lebanon",
};

const LINKS = [
  { href: "/google-ads-agency-lebanon", n: "Google Ads agency in Lebanon", l: "Catch buyers who are already searching." },
  { href: "/blog/how-to-choose-a-meta-ads-agency-in-lebanon", n: "How to choose a Meta ads agency in Lebanon", l: "The questions to ask and the red flags to watch for." },
  { href: "/services/paid-ads", n: "Paid ads services", l: "Meta, Google, YouTube and TikTok ads, built around sales." },
  { href: "/blog/meta-ads-lebanon-guide", n: "How to run Meta ads in Lebanon that actually sell", l: "Our 2026 guide to tracking, WhatsApp campaigns and budgets." },
  { href: "/blog/meta-ads-for-beginners", n: "Meta ads explained in plain words", l: "Campaigns, ad sets, ads, pixel and events." },
  { href: "/blog/track-whatsapp-sales-meta-ads", n: "How to track WhatsApp sales back to your Meta ads", l: "Click IDs and the Conversions API, explained." },
  { href: "/social-media-marketing-lebanon", n: "Social media marketing in Lebanon", l: "The content and creative that feeds your ads." },
  { href: "/ecommerce-website-lebanon", n: "Ecommerce websites in Lebanon", l: "A Shopify store for your ads to send buyers to." },
  { href: "/marketing-agency-lebanon", n: "Marketing agency in Lebanon", l: "Everything MK7 does for Lebanese brands." },
  { href: "/work", n: "Our work", l: "Results from MK7 ad campaigns." },
  { href: "/meta-ads-agency-uae", n: "Meta ads agency for UAE brands", l: "The same Meta ads work for brands in Dubai and Abu Dhabi." },
  { href: "/blog/instagram-ads-lebanon", n: "Instagram ads in Lebanon", l: "Formats, targeting and what works for local shops." },
  { href: "/blog/meta-ads-vs-google-ads-lebanon", n: "Meta ads vs Google Ads in Lebanon", l: "Where to start with your budget." }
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

export default function MetaAdsAgencyLebanon() {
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
