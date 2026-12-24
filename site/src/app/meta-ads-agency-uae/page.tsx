import type { Metadata } from "next";
import Link from "next/link";
import { Shell } from "@/components/site/shell";
import { RevealHeading, FadeUp } from "@/components/site/reveal";
import { Cta } from "@/components/site/cta";
import { SITE, CTA_HREF, CTA_LABEL } from "@/lib/site";
import type { Part } from "@/lib/services";
import { PriceBlock, offerSchema } from "@/components/site/price-block";
import { adsPlans, priceNotes, withAed } from "@/lib/prices";

/* Landing page for "meta ads agency uae", "facebook ads agency dubai" and "instagram ads abu dhabi" searches.
   MK7 has no office in the UAE: the team works remotely from Beirut, and the copy says so. */

const PATH = "/meta-ads-agency-uae";

export const metadata: Metadata = {
  title: { absolute: "Meta Ads Agency for UAE Brands | Dubai & Abu Dhabi" },
  description:
    "Facebook and Instagram ads for brands in Dubai, Abu Dhabi and across the UAE, run remotely by MK7 Media, with Conversions API and WhatsApp sales tracking.",
  alternates: { canonical: PATH, languages: { en: PATH, ar: `/ar${PATH}`, "x-default": PATH } },
};

const UPDATED = "22 December 2026";
const EYEBROW = "Meta ads · UAE, run from Beirut";
const LEDE =
  "Facebook and Instagram ads for brands in Dubai, Abu Dhabi and the other emirates, planned and managed remotely by our Meta certified team in Beirut, in Arabic and English, and measured by the sales they bring in.";
const PRICING =
  "Our ads management is $400 per month (about AED 1,470), in US dollars, and the price is the same in every country we work in. Your ad budget is separate: you pay it directly to Meta from your own account, and on a free strategy call we look at your goal and your numbers and suggest a realistic starting budget.";
const PLANS = withAed(adsPlans());
const PRICE_NOTES = priceNotes("en", { platform: "Meta", aed: true });
const WA_TEXT = "Hi MK7, I'm in the UAE and I'd like help with Meta ads (Facebook and Instagram).";
const H = {
  h1: ["Meta ads agency", { t: "for UAE brands.", accent: true }],
  intro: ["Meta ads in the UAE,", "run from Beirut."],
  get: ["What our Meta ads team", { t: "does for UAE brands.", accent: true }],
  steps: ["How we work with you", { t: "remotely.", accent: true }],
  pricing: ["How much do Meta ads", "cost in the UAE?"],
  faq: ["Meta ads in the UAE,", { t: "answered.", accent: true }],
  closer: ["Let's make your UAE ads", { t: "pay for themselves.", accent: true }],
} satisfies Record<string, Part[]>;

const INTRO = [
  "Meta ads are the paid ads people see on Facebook, Instagram and Messenger, and the ads that open a chat on WhatsApp. In the UAE they reach a mixed audience: Emiratis, Arabic speaking residents from across the region, and a large English speaking expat population. One campaign can speak to all of them, but only if the targeting, the language and the creative are planned for it.",
  "MK7 Media is a digital marketing agency based in Beirut, Lebanon. We do not have an office in the UAE and we do not pretend to. We work remotely with brands in Dubai, Abu Dhabi, Sharjah and the other emirates, the same way many UAE businesses already work with designers, developers and media buyers in other cities. Everything happens in your own ad account, on calls, on WhatsApp and in shared reports, so you see what we see.",
  "The time difference is small. Beirut is one to two hours behind the UAE depending on the season, so our working day overlaps with yours. Our team speaks Arabic and English, which helps when you need ad copy, scripts and replies that sound natural to Gulf buyers and to expats at the same time.",
  "Like in Lebanon, many sales in the UAE start as an Instagram DM or a WhatsApp chat before the customer pays. A campaign that only counts clicks or messages misses the real result. We set up Meta ads so the purchase itself, on your website or in a chat, is what gets reported back to Meta and optimised for.",
];

const GET = [
  {
    n: "Campaigns built around one goal",
    l: "Sales, leads or WhatsApp conversations. Each campaign has a single job, the right objective in Ads Manager, and a budget that matches it.",
  },
  {
    n: "Pixel and Conversions API",
    l: "Tracking checked and fixed before we spend. Purchases and leads are sent back to Meta from your server too, so results that browsers and phones block are still counted.",
  },
  {
    n: "WhatsApp sales tracking",
    l: "MK7 runs its own Meta approved app that tells your pixel when a WhatsApp chat turns into an order, so the ads look for buyers and not just people who like to chat.",
  },
  {
    n: "Arabic and English creative",
    l: "Ad copy, hooks and video scripts written in both languages and tested against each other, so you learn which version your UAE buyers respond to.",
  },
  {
    n: "Targeting by emirate and audience",
    l: "Dubai, Abu Dhabi or the whole country, plus website visitors, past buyers, Instagram engagers and lookalikes of your best customers, kept clean so the algorithm learns from the right data.",
  },
  {
    n: "Weekly reports in plain words",
    l: "Spend, cost per result, sales and what we are changing next, written for a business owner and sent where you prefer, by email or WhatsApp.",
  },
];

const STEPS = [
  { n: "Strategy call", l: "A video call about your offer, your margins, your customers in the UAE and what a good result looks like for you." },
  { n: "Tracking first", l: "Pixel, Conversions API, events and WhatsApp tracking checked in your accounts before any budget goes out." },
  { n: "Launch", l: "Campaigns, audiences and Arabic and English creative set up around one clear objective, in your own ad account." },
  { n: "Improve every week", l: "Budget moves to what sells, new creative goes in, and you get a weekly report and a call when you need one." },
];

const FAQ = [
  {
    q: "How much do Meta ads cost in the UAE?",
    a: "Our ads management is $400 per month (about AED 1,470), in US dollars. Your ad budget is paid directly to Meta, separate from our fee, and we suggest a realistic starting budget on a free strategy call once we know your goal. The dirham amounts are approximate, at the pegged rate of 3.6725 AED per US dollar.",
  },
  {
    q: "Can a Lebanese agency run ads for a Dubai brand?",
    a: "Yes. Meta ads are managed online, so the agency does not need to be in the same city as you. You add us as a partner to your Business Manager, the ads run from your own ad account and you keep full ownership of the account, the pixel and the data. Many Dubai businesses already work with remote teams this way.",
  },
  {
    q: "Do you have an office in Dubai or Abu Dhabi?",
    a: "No. Our team is in Beirut and works remotely with UAE brands. We meet on video calls, talk on WhatsApp and share live reports. Beirut is only one to two hours behind the UAE, so our hours overlap with yours.",
  },
  {
    q: "Should UAE ads be in Arabic or English?",
    a: "Often both. It depends on who buys from you. Some brands sell mostly to Arabic speakers, others mostly to English speaking expats, and many to a mix. We write ads in both languages and let the results show which version works for each audience.",
  },
  {
    q: "Can Meta ads send UAE customers straight to WhatsApp?",
    a: "Yes. Click to WhatsApp ads open a chat with your business. With our approved app, the chats that turn into sales are reported back to Meta, so the campaign learns to find buyers and not only people who message.",
  },
  {
    q: "Who owns the ad account and the data?",
    a: "You do. We work inside your Meta Business Manager as a partner. If we ever stop working together, the account, the pixel, the audiences and the history stay with you.",
  },
  {
    q: "How fast will I see results from Meta ads in the UAE?",
    a: "You see real data in the first week. Most campaigns need a few weeks of learning before they settle, and we report every week along the way so you always know what is happening.",
  },
  {
    q: "Do you also build the website or store the ads send people to?",
    a: "Yes. MK7 builds websites and Shopify stores too, so the ad, the landing page and the tracking are planned together. That matters because a slow page or broken tracking wastes ad budget no matter how good the ads are.",
  },
];

const SVC = {
  name: "Meta ads management for UAE brands",
  type: "Facebook and Instagram advertising",
  description: "Meta, Facebook and Instagram ad campaigns for brands in the UAE, run remotely from Beirut, with pixel, Conversions API and WhatsApp sales tracking.",
  crumb: "Meta ads agency for UAE brands",
};

const LINKS = [
  { href: "/tiktok-snapchat-ads-uae", n: "TikTok and Snapchat ads for UAE brands", l: "Vertical video ads in English and Arabic with server side tracking." },
  { href: "/whatsapp-marketing-uae", n: "WhatsApp marketing for UAE businesses", l: "Click to WhatsApp ads, automated replies and WhatsApp sales tracking." },
  { href: "/shopify-developer-uae", n: "Shopify developer for UAE brands", l: "English and Arabic stores with Tabby, Tamara and cash on delivery." },
  { href: "/blog/hiring-a-marketing-agency-dubai", n: "How to choose a marketing agency in Dubai", l: "Questions to ask, and red flags to watch for." },
  { href: "/meta-ads-real-estate-dubai", n: "Meta ads for Dubai real estate", l: "Off-plan launches and investor leads for brokerages and developers." },
  { href: "/marketing-agency/uae", n: "Marketing agency for UAE businesses", l: "Everything MK7 does for brands in Dubai and the UAE." },
  { href: "/blog/marketing-agency-cost-dubai", n: "How much a marketing agency costs in Dubai", l: "2026 market ranges in AED, with sources, next to our prices." },
  { href: "/blog/digital-marketing-agency-dubai-vs-lebanon", n: "Hiring a Lebanon agency for a Dubai business", l: "What to check before you work with a remote team." },
  { href: "/meta-ads-agency-qatar", n: "Meta ads agency for Qatar brands", l: "Facebook and Instagram ads for brands in Doha." },
  { href: "/shopify-developer-saudi-arabia", n: "Shopify developer for Saudi stores", l: "Stores built to sell across the Gulf." },
  { href: "/meta-ads-agency-lebanon", n: "Meta ads agency in Lebanon", l: "How we run Meta ads for brands at home in Beirut." },
  { href: "/blog/track-whatsapp-sales-meta-ads", n: "How to track WhatsApp sales back to your Meta ads", l: "Click IDs and the Conversions API, explained." },
  { href: "/blog/click-to-whatsapp-ads", n: "Click to WhatsApp ads", l: "How ads that open a chat work and when to use them." },
  { href: "/blog/meta-ads-for-beginners", n: "Meta ads explained in plain words", l: "Campaigns, ad sets, ads, pixel and events." },
  { href: "/services/paid-ads", n: "Paid ads services", l: "Meta, Google, YouTube and TikTok ads, built around sales." },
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

export default function MetaAdsAgencyUae() {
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
