import type { Metadata } from "next";
import Link from "next/link";
import { Shell } from "@/components/site/shell";
import { RevealHeading, FadeUp } from "@/components/site/reveal";
import { Cta } from "@/components/site/cta";
import { SITE, CTA_HREF, CTA_LABEL } from "@/lib/site";
import type { Part } from "@/lib/services";

/* Landing page for "meta ads agency cyprus", "facebook ads limassol" and "instagram ads nicosia" searches.
   English only (the Greek version exists only for /el/marketing-agency/cyprus). MK7 has no office in Cyprus:
   the team works remotely from Beirut, on the same clock, and the copy says so. */

const PATH = "/meta-ads-agency-cyprus";

export const metadata: Metadata = {
  title: { absolute: "Meta Ads Agency for Cyprus Brands | Limassol & Nicosia" },
  description:
    "Facebook and Instagram ads for businesses in Limassol, Nicosia, Larnaca and Paphos, run remotely from Beirut on the same clock as Cyprus by MK7 Media, with Conversions API and WhatsApp enquiry tracking.",
  alternates: { canonical: PATH },
};

const UPDATED = "22 December 2026";
const EYEBROW = "Meta ads · Cyprus, run from Beirut";
const LEDE =
  "Facebook and Instagram ads for Cyprus businesses in Limassol, Nicosia, Larnaca and Paphos, planned and managed remotely by our Meta certified team in Beirut, on the same clock as you, and measured by the bookings, enquiries and sales they bring in.";
const PRICING =
  "The cost of Meta ads in Cyprus has two parts: the budget you pay to Meta for the ads themselves, and the work needed to run them well. Our side depends on how many products or services you advertise, how many languages and how much creative you need each month, how seasonal your business is and how your tracking is set up today. We do not publish one price for everyone. On a free strategy call we look at your goal and your numbers, suggest a realistic starting budget and give you a clear quote for our work before anything starts.";
const H = {
  h1: ["Meta ads agency", { t: "for Cyprus brands.", accent: true }],
  intro: ["Meta ads in Cyprus,", "run from Beirut."],
  get: ["What our Meta ads team", { t: "does for Cyprus brands.", accent: true }],
  steps: ["How we work with you", { t: "remotely.", accent: true }],
  pricing: ["How much do Meta ads", "cost in Cyprus?"],
  faq: ["Meta ads in Cyprus,", { t: "answered.", accent: true }],
  closer: ["Let's make your Cyprus ads", { t: "pay for themselves.", accent: true }],
} satisfies Record<string, Part[]>;

const INTRO = [
  "Meta ads are the paid ads people see on Facebook, Instagram and Messenger, and the ads that open a chat on WhatsApp. Cyprus is a mixed market: locals often prefer Greek, residents and visitors use English, and a sizeable international community speaks Russian and other languages. The same business may need several versions of one message, each shown to the right people in the right place.",
  "Demand moves with the seasons. Tourism shapes the summer, Easter and the shoulder months for hotels, restaurants, rentals and activities, while property, relocation and services enquiries arrive from abroad all year. We plan budgets and creative around your own calendar, so spend rises when your customers are looking and drops when they are not.",
  "MK7 Media is a digital marketing agency based in Beirut, Lebanon. We do not have an office in Cyprus and we do not pretend to. Cyprus and Beirut share the same time zone, so our working day matches yours exactly, and calls, approvals and quick questions fit your normal hours. Everything happens in your own ad account, on calls, on WhatsApp and in shared reports, so you see what we see.",
  "Many enquiries in Cyprus arrive as a WhatsApp message or an Instagram DM before anyone books or pays. We set up Meta ads so the booking, the purchase or the qualified enquiry is what gets reported back to Meta, not just the click. As Cyprus is in the EU, we also make sure cookie consent and tracking are set up properly for your website.",
];

const GET = [
  {
    n: "Campaigns built around one goal",
    l: "Bookings, sales, leads or WhatsApp conversations. Each campaign has a single job, the right objective in Ads Manager, and a budget that matches it.",
  },
  {
    n: "Pixel and Conversions API",
    l: "Tracking checked and fixed before we spend, with proper EU cookie consent. Purchases and leads are sent back to Meta from your server too, so results that browsers block are still counted.",
  },
  {
    n: "WhatsApp enquiry tracking",
    l: "MK7 runs its own Meta approved app that tells your pixel when a WhatsApp chat turns into a booking or an order, so the ads look for buyers and not just people who like to chat.",
  },
  {
    n: "Ads in the right language",
    l: "English ad copy and scripts as standard, with Greek and other language versions when your buyers need them. For Greek we recommend a native reviewer checks final wording, so it reads naturally.",
  },
  {
    n: "Targeting by city, season and audience",
    l: "Limassol, Nicosia, Larnaca, Paphos or the whole island, visitors planning a trip, plus website visitors, past customers and lookalikes of your best buyers.",
  },
  {
    n: "Weekly reports in plain words",
    l: "Spend, cost per result, bookings or sales and what we are changing next, written for a business owner and sent where you prefer, by email or WhatsApp.",
  },
];

const STEPS = [
  { n: "Strategy call", l: "A video call about your offer, your season, your customers in Cyprus and what a good result looks like for you." },
  { n: "Tracking first", l: "Pixel, Conversions API, cookie consent, events and WhatsApp tracking checked in your accounts before any budget goes out." },
  { n: "Launch", l: "Campaigns, audiences and creative in the right languages, set up around one clear objective, in your own ad account." },
  { n: "Improve every week", l: "Budget moves to what sells, new creative goes in, and you get a weekly report and a call when you need one." },
];

const FAQ = [
  {
    q: "How much do Meta ads cost in Cyprus?",
    a: "There is no single price. Your ad budget depends on your goal, your product, your season, how competitive your category is and how fast you want to grow, and our management fee depends on the scope of work. Book a free strategy call and we will recommend a realistic starting budget and quote our part honestly.",
  },
  {
    q: "Can an agency in Lebanon run ads for a Limassol business?",
    a: "Yes. Meta ads are managed online, so the agency does not need to be in the same city as you. You add us as a partner to your Business Manager, the ads run from your own ad account and you keep full ownership of the account, the pixel and the data. Cyprus and Beirut are also on the same clock, so working together feels local.",
  },
  {
    q: "Do you have an office in Cyprus?",
    a: "No. Our team is in Beirut and works remotely with businesses in Cyprus. We meet on video calls, talk on WhatsApp and share live reports, all within the same working hours as you.",
  },
  {
    q: "Should my ads in Cyprus be in Greek or English?",
    a: "It depends on who buys from you. Many Cyprus businesses need English for residents and visitors and Greek for locals, and some also reach Russian speakers. We test the versions against each other and let the results show which works for each audience. For Greek, a native reviewer should check the final wording.",
  },
  {
    q: "My business is seasonal. How do you handle that?",
    a: "We plan around your own calendar: warming up audiences before the season, spending more when demand peaks, and keeping a smaller always-on budget for enquiries that come in the rest of the year, such as property, relocation or bookings made months ahead.",
  },
  {
    q: "Can Meta ads send customers straight to WhatsApp?",
    a: "Yes. Click to WhatsApp ads open a chat with your business. With our approved app, the chats that turn into bookings or sales are reported back to Meta, so the campaign learns to find buyers and not only people who message.",
  },
  {
    q: "Who owns the ad account and the data?",
    a: "You do. We work inside your Meta Business Manager as a partner. If we ever stop working together, the account, the pixel, the audiences and the history stay with you.",
  },
  {
    q: "Do you also build the website the ads send people to?",
    a: "Yes. MK7 builds fast websites and Shopify stores with multilingual pages and clear booking or enquiry paths, so the ad, the landing page and the tracking are planned together.",
  },
];

const SVC = {
  name: "Meta ads management for Cyprus brands",
  type: "Facebook and Instagram advertising",
  description: "Meta, Facebook and Instagram ad campaigns for businesses in Cyprus, run remotely from Beirut on the same time zone, with pixel, Conversions API and WhatsApp enquiry tracking.",
  crumb: "Meta ads agency for Cyprus brands",
};

const LINKS = [
  { href: "/marketing-agency/cyprus", n: "Marketing agency for Cyprus businesses", l: "Everything MK7 does for businesses in Limassol and across Cyprus." },
  { href: "/blog/click-to-whatsapp-ads", n: "Click to WhatsApp ads", l: "How ads that open a chat work and when to use them." },
  { href: "/blog/track-whatsapp-sales-meta-ads", n: "How to track WhatsApp sales back to your Meta ads", l: "Click IDs and the Conversions API, explained." },
  { href: "/blog/meta-ads-for-beginners", n: "Meta ads explained in plain words", l: "Campaigns, ad sets, ads, pixel and events." },
  { href: "/tools/meta-ads-budget-calculator", n: "Meta ads budget calculator", l: "Work out a starting budget from your numbers." },
  { href: "/services/paid-ads", n: "Paid ads services", l: "Meta, Google, YouTube and TikTok ads, built around sales." },
  { href: "/meta-ads-agency-lebanon", n: "Meta ads agency in Lebanon", l: "How we run Meta ads for brands at home in Beirut." },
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
      areaServed: { "@type": "Country", name: "Cyprus" },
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

export default function MetaAdsAgencyCyprus() {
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
