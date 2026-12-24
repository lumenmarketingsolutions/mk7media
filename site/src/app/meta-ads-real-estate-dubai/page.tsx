import type { Metadata } from "next";
import Link from "next/link";
import { Shell } from "@/components/site/shell";
import { RevealHeading, FadeUp } from "@/components/site/reveal";
import { Cta } from "@/components/site/cta";
import { SITE, CTA_HREF, CTA_LABEL } from "@/lib/site";
import type { Part } from "@/lib/services";
import { PriceBlock, offerSchema } from "@/components/site/price-block";
import { adsPlans, priceNotes, withAed } from "@/lib/prices";

/* Landing page for "real estate marketing agency dubai", "meta ads for dubai real estate",
   "facebook ads for off-plan projects" searches. MK7 has no office in the UAE: the team works remotely
   from Beirut, and the copy says so. No prices or client results: MaryKate has not given any to publish. */

const PATH = "/meta-ads-real-estate-dubai";

export const metadata: Metadata = {
  title: { absolute: "Meta Ads for Dubai Real Estate: Off-Plan & Investor Leads" },
  description:
    "Facebook and Instagram ads for Dubai brokerages and developers: off-plan launches, investor leads to WhatsApp, EN/AR/RU creative and landing pages.",
  alternates: { canonical: PATH, languages: { en: PATH, ar: `/ar${PATH}`, "x-default": PATH } },
};

const UPDATED = "22 December 2026";
const EYEBROW = "Real estate marketing · Dubai";
const LEDE =
  "Meta ads for Dubai brokerages, independent agents and developers: off-plan launches and ready units advertised to buyers and investors in the UAE and abroad, with every lead sent to WhatsApp and qualified before it reaches your sales team.";
const PRICING =
  "A real estate campaign in Dubai has two costs: the ad budget you pay directly to Meta, and our ads management, which is $400 per month (about AED 1,470), in US dollars, the same price in every country we work in. Most clients start with one or two projects as a test, so you can judge the lead quality before you scale. On a free strategy call we look at your projects and your numbers and suggest a starting budget.";
const PLANS = withAed(adsPlans());
const PRICE_NOTES = priceNotes("en", { platform: "Meta", aed: true });
const WA_TEXT = "Hi MK7, I'd like help with Meta ads for Dubai real estate.";
const H = {
  h1: ["Meta ads for", { t: "Dubai real estate.", accent: true }],
  intro: ["Property leads from Dubai", "and from abroad."],
  get: ["What we do for", { t: "brokerages and developers.", accent: true }],
  steps: ["How a launch", { t: "comes together.", accent: true }],
  pricing: ["How much does real estate", "advertising cost in Dubai?"],
  faq: ["Dubai real estate ads,", { t: "answered.", accent: true }],
  closer: ["Let's fill your calendar", { t: "with viewings.", accent: true }],
} satisfies Record<string, Part[]>;

const INTRO = [
  "Most Dubai property buyers find a project on Instagram or Facebook long before they call a broker. Many of them do not live in the UAE: investors from the UK and Europe, Russian speaking buyers, Indian and Pakistani families, and buyers from the other Gulf countries all browse Dubai launches on their phones. Meta ads let a brokerage or developer reach each of these groups in their own language, with the right project, at a cost you control every day.",
  "The hard part is not getting leads. It is getting leads that answer the phone, have a budget and are ready to view or reserve. That is why we plan every campaign around the conversation that follows the click: a lead form or a WhatsApp chat that asks the right questions, a fast reply, and tracking that tells Meta which leads became real viewings, so the ads look for more people like them.",
  "MK7 Media is a digital marketing agency based in Beirut, Lebanon. We do not have an office in Dubai and we do not pretend to. We work remotely, inside your own ad account, on calls and on WhatsApp, and Beirut is only one to two hours behind Dubai. Our team writes in English and Arabic, and we prepare Russian versions of ads and landing pages for brokerages that sell to Russian speaking investors.",
  "Advertising property in Dubai has its own rules. Property ads need an advertising permit from the Dubai Land Department (Trakheesi), and buyers expect to see the permit details, the developer and a clear payment plan. We build the permit number and the project facts into every ad and landing page, so the campaign is compliant and buyers trust what they see.",
];

const GET = [
  {
    n: "Off-plan launch campaigns",
    l: "A campaign for each launch: teaser, payment plan, location and handover date, with lead forms or WhatsApp chats that collect budget, timeline and nationality before your agents call.",
  },
  {
    n: "International investor targeting",
    l: "Separate campaigns for buyers in the UAE, the UK and Europe, Russian speaking markets, India and the GCC, each with its own language, angle and budget, so you see which market brings real buyers.",
  },
  {
    n: "Leads straight to WhatsApp",
    l: "Click to WhatsApp ads and instant forms that land in your sales team's WhatsApp, with an optional auto reply that greets the buyer, asks the first questions and books a call, in English, Arabic or Russian.",
  },
  {
    n: "Landing pages per project",
    l: "Fast pages for each project with the brochure, floor plans, payment plan, location and permit details, built to load quickly on a phone and to track every enquiry.",
  },
  {
    n: "Tracking that learns from viewings",
    l: "Pixel and Conversions API set up so qualified leads, viewings and reservations are reported back to Meta, and the ads learn to find buyers instead of form fillers.",
  },
  {
    n: "Weekly lead reports",
    l: "Spend, cost per lead, cost per qualified lead by market and by project, and what we change next, sent by email or WhatsApp in plain words.",
  },
];

const STEPS = [
  { n: "Strategy call", l: "Your projects, your target buyers, your agents' capacity and what a good lead means for your brokerage." },
  { n: "Build the funnel", l: "Ads, landing page, lead form or WhatsApp flow, permit details and tracking, ready in your own accounts." },
  { n: "Test one or two projects", l: "Launch to a few markets and languages, then compare cost per qualified lead before adding budget." },
  { n: "Scale what sells", l: "Move budget to the markets and messages that bring viewings, add new launches and report every week." },
];

const FAQ = [
  {
    q: "Do Meta ads work for Dubai real estate?",
    a: "Yes. Facebook and Instagram are where many Dubai buyers and overseas investors first discover projects, especially off-plan launches. The results depend on the offer, the targeting and how fast your team follows up. Ads that send leads to WhatsApp and qualify them before a call usually bring fewer but better leads than a bare lead form.",
  },
  {
    q: "Can you target overseas investors for Dubai property?",
    a: "Yes. We run separate campaigns for each market, for example the UK, Europe, Russian speaking countries, India and the GCC, with ads written for that audience. That way you see the cost per qualified lead for each market and spend where the buyers really are.",
  },
  {
    q: "Do you write ads in Russian and Arabic?",
    a: "Our team writes ads in English and Arabic. For brokerages that sell to Russian speaking investors we prepare Russian ads, landing pages and WhatsApp replies, and you review them with your Russian speaking agents before they go live.",
  },
  {
    q: "Do Dubai property ads need a permit?",
    a: "Yes. Property advertising in Dubai needs a permit from the Dubai Land Department through its Trakheesi system, and the permit details should appear on the ad. We add your permit number and the project facts to every ad and landing page. Your brokerage applies for the permit; we make sure the ads match it.",
  },
  {
    q: "How much does it cost to advertise property in Dubai on Meta?",
    a: "Our ads management is $400 per month (about AED 1,470), in US dollars. The ad budget is paid directly to Meta, separate from our fee, and depends on the projects, the markets you target and how many leads your team can handle. Most brokerages start with one or two projects as a test. The dirham amounts are approximate, at the pegged rate of 3.6725 AED per US dollar.",
  },
  {
    q: "Can a Lebanese agency run real estate ads for a Dubai brokerage?",
    a: "Yes. Meta ads are managed online in your own ad account, so the agency does not need to sit in Dubai. You add MK7 as a partner in your Business Manager and keep full ownership of the account, the pixel, the leads and the data. We meet on video calls and talk on WhatsApp, and Beirut is only one to two hours behind Dubai.",
  },
  {
    q: "Do you work with independent agents or only brokerages?",
    a: "Both. We work with independent agents who want their own flow of buyer leads, with brokerages running several projects at once, and with developers promoting a launch.",
  },
  {
    q: "Can the leads go into our CRM?",
    a: "Yes. Leads from forms and WhatsApp can be sent to your CRM or to a shared sheet, tagged by project, market and language, so your agents know who to call first.",
  },
];

const SVC = {
  name: "Meta ads for Dubai real estate",
  type: "Real estate lead generation on Facebook and Instagram",
  description: "Facebook and Instagram ads for Dubai brokerages, agents and developers: off-plan launches, international investor targeting, WhatsApp lead qualification and project landing pages.",
  crumb: "Meta ads for Dubai real estate",
};

const LINKS = [
  { href: "/meta-ads-agency-uae", n: "Meta ads agency for UAE brands", l: "Facebook and Instagram ads for every kind of business in Dubai and Abu Dhabi." },
  { href: "/marketing-agency/uae", n: "Marketing agency for UAE businesses", l: "Everything MK7 does for brands in Dubai and the UAE." },
  { href: "/blog/marketing-agency-cost-dubai", n: "How much a marketing agency costs in Dubai", l: "2026 market ranges in AED, with sources, next to our prices." },
  { href: "/blog/digital-marketing-agency-dubai-vs-lebanon", n: "Hiring a Lebanon agency for a Dubai business", l: "What to check before you work with a remote team." },
  { href: "/blog/click-to-whatsapp-ads", n: "Click to WhatsApp ads", l: "How ads that open a chat work and when to use them." },
  { href: "/blog/track-whatsapp-sales-meta-ads", n: "How to track WhatsApp sales back to your Meta ads", l: "Click IDs and the Conversions API, explained." },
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
      areaServed: [{ "@type": "City", name: "Dubai" }, { "@type": "Country", name: "United Arab Emirates" }],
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

export default function MetaAdsRealEstateDubai() {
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
