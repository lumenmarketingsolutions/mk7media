import type { Metadata } from "next";
import Link from "next/link";
import { Shell } from "@/components/site/shell";
import { RevealHeading, FadeUp } from "@/components/site/reveal";
import { Cta } from "@/components/site/cta";
import { SITE, CTA_HREF, CTA_LABEL } from "@/lib/site";
import type { Part } from "@/lib/services";

/* Landing page for "meta ads agency uk", "facebook ads agency london" and "instagram ads agency manchester" searches.
   English only. MK7 has no office in the UK: the team works remotely from Beirut, two hours ahead, and the copy says so. */

const PATH = "/meta-ads-agency-uk";

export const metadata: Metadata = {
  title: { absolute: "Meta Ads Agency for UK Brands | Facebook & Instagram Ads" },
  description:
    "Facebook and Instagram ads for brands in London, Manchester, Birmingham and across the UK, run remotely from Beirut by MK7 Media, with consent-aware Conversions API tracking and sale periods planned early.",
  alternates: { canonical: PATH },
};

const UPDATED = "22 December 2026";
const EYEBROW = "Meta ads · UK, run from Beirut";
const LEDE =
  "Facebook and Instagram ads for UK brands in London, Manchester, Birmingham, Leeds, Edinburgh and beyond, planned and managed remotely by our Meta certified team in Beirut, and measured by the sales they bring in.";
const PRICING =
  "The cost of Meta ads in the UK has two parts: the budget you pay to Meta for the ads themselves, and the work needed to run them well. Our side depends on how many products or services you advertise, how much creative you need each month, how many sale periods you plan for and how your tracking and consent setup look today. We do not publish one price for everyone. On a free strategy call we look at your goal and your numbers, suggest a realistic starting budget and give you a clear quote for our work before anything starts. Because our team is in Beirut, our fees are usually lower than a London or Manchester agency's.";
const H = {
  h1: ["Meta ads agency", { t: "for UK brands.", accent: true }],
  intro: ["Meta ads in the UK,", "run from Beirut."],
  get: ["What our Meta ads team", { t: "does for UK brands.", accent: true }],
  steps: ["How we work with you", { t: "remotely.", accent: true }],
  pricing: ["How much do Meta ads", "cost in the UK?"],
  faq: ["Meta ads in the UK,", { t: "answered.", accent: true }],
  closer: ["Let's make your UK ads", { t: "pay for themselves.", accent: true }],
} satisfies Record<string, Part[]>;

const INTRO = [
  "Meta ads are the paid ads people see on Facebook, Instagram and Messenger. UK shoppers compare prices, read reviews and check delivery and returns before they buy, and they expect a quick checkout with PayPal, Apple Pay, Klarna or Clearpay. Ads that work here are plain and specific: show the product, say what it costs and why it is worth it, and skip the hype.",
  "The retail year has its own rhythm: Black Friday and Cyber Monday, the run up to Christmas, Boxing Day and the January sales, then Mother's Day in March and spring. We plan creative, offers and audiences for those weeks in advance, so campaigns are ready and learning before the rush, not launched on the day.",
  "Privacy rules shape how tracking works. UK GDPR and cookie consent limit what browsers can pass to Meta, so a consent setup that works and server-side events through the Conversions API are part of the job, not an extra. Ads also need to follow the UK advertising rules set by the ASA and the CAP Code, so claims, prices and offers in your creative have to be accurate and clear.",
  "MK7 Media is a digital marketing agency based in Beirut, Lebanon. We do not have an office in the UK and we do not pretend to. Beirut is two hours ahead of London, so our afternoon is your morning and most of your working day overlaps with ours. Everything happens in your own ad account, on calls and in shared reports, so you see what we see.",
];

const GET = [
  {
    n: "Campaigns built around one goal",
    l: "Sales, leads or messages. Each campaign has a single job, the right objective in Ads Manager, and a budget that matches it.",
  },
  {
    n: "Consent-aware tracking",
    l: "Pixel, Conversions API and cookie consent checked and fixed before we spend, so purchases are counted and your setup still follows UK rules.",
  },
  {
    n: "Sale periods planned early",
    l: "Black Friday, Christmas, Boxing Day and the January sales mapped out in advance, with creative, offers and budgets ready before each one starts.",
  },
  {
    n: "Creative in a British tone",
    l: "Hooks, ad copy and video scripts that are plain, specific and light on hype, with prices and claims written to stay within the UK advertising rules.",
  },
  {
    n: "Targeting by city and audience",
    l: "London, Manchester, Birmingham or the whole country, plus website visitors, past buyers, Instagram engagers and lookalikes of your best customers.",
  },
  {
    n: "Weekly reports in plain words",
    l: "Spend, cost per result, sales and what we are changing next, written for a business owner and sent where you prefer.",
  },
];

const STEPS = [
  { n: "Strategy call", l: "A video call in your working day about your offer, your margins, your UK customers and what a good result looks like." },
  { n: "Tracking first", l: "Pixel, Conversions API, events and cookie consent checked in your accounts before any budget goes out." },
  { n: "Launch", l: "Campaigns, audiences and creative set up around one clear objective, in your own ad account." },
  { n: "Improve every week", l: "Budget moves to what sells, new creative goes in, and you get a weekly report and a call when you need one." },
];

const FAQ = [
  {
    q: "How much do Meta ads cost in the UK?",
    a: "There is no single price. Your ad budget depends on your goal, your product, how competitive your category is and how fast you want to grow, and our management fee depends on the scope of work. Book a free strategy call and we will recommend a realistic starting budget and quote our part honestly.",
  },
  {
    q: "Can an agency in Lebanon run ads for a UK brand?",
    a: "Yes. Meta ads are managed online, so the agency does not need to be in the same city as you. You add us as a partner to your Business Manager, the ads run from your own ad account and you keep full ownership of the account, the pixel and the data.",
  },
  {
    q: "What is the time difference with Beirut?",
    a: "Beirut is two hours ahead of London. Our afternoon is your morning, so most of your working day overlaps with ours, and calls fit comfortably into UK office hours. We are not available late in your evening.",
  },
  {
    q: "Do you have an office in London?",
    a: "No. Our team is in Beirut and works remotely with UK brands. We meet on video calls and share live reports. Working from Beirut is also why our fees are usually lower than a local agency's.",
  },
  {
    q: "How do you handle UK GDPR and cookie consent?",
    a: "We check your cookie banner and consent setup first, then connect the pixel and the Conversions API so purchases are measured within what your visitors have agreed to. We do not switch off consent to get more data.",
  },
  {
    q: "Can you prepare ads for Black Friday, Boxing Day and the January sales?",
    a: "Yes. We map out the sale periods that matter to your business weeks ahead, prepare creative and offers, and give campaigns time to learn before the rush.",
  },
  {
    q: "Who owns the ad account and the data?",
    a: "You do. We work inside your Meta Business Manager as a partner. If we ever stop working together, the account, the pixel, the audiences and the history stay with you.",
  },
  {
    q: "Do you also build the Shopify store the ads send people to?",
    a: "Yes. MK7 builds and improves Shopify stores too, so the ad, the landing page and the tracking are planned together. A slow page or broken tracking wastes ad budget no matter how good the ads are.",
  },
];

const SVC = {
  name: "Meta ads management for UK brands",
  type: "Facebook and Instagram advertising",
  description: "Meta, Facebook and Instagram ad campaigns for brands in the UK, run remotely from Beirut, with consent-aware pixel and Conversions API tracking and sale periods planned early.",
  crumb: "Meta ads agency for UK brands",
};

const LINKS = [
  { href: "/marketing-agency/uk", n: "Marketing agency for UK ecommerce brands", l: "Everything MK7 does for brands in London and across the UK." },
  { href: "/blog/meta-ads-learning-phase", n: "The Meta ads learning phase", l: "Why new campaigns wobble at first and how to get through it." },
  { href: "/blog/meta-ads-for-beginners", n: "Meta ads explained in plain words", l: "Campaigns, ad sets, ads, pixel and events." },
  { href: "/tools/meta-ads-budget-calculator", n: "Meta ads budget calculator", l: "Work out a starting budget from your numbers." },
  { href: "/tools/roas-calculator", n: "ROAS calculator", l: "Check whether your ads are actually making money." },
  { href: "/services/paid-ads", n: "Paid ads services", l: "Meta, Google, YouTube and TikTok ads, built around sales." },
  { href: "/meta-ads-agency-australia", n: "Meta ads agency for Australian brands", l: "How we run Meta ads for brands in Sydney and Melbourne." },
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
      areaServed: { "@type": "Country", name: "United Kingdom" },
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

export default function MetaAdsAgencyUk() {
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
