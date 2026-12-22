import type { Metadata } from "next";
import Link from "next/link";
import { Shell } from "@/components/site/shell";
import { RevealHeading, FadeUp } from "@/components/site/reveal";
import { Cta } from "@/components/site/cta";
import { SITE, CTA_HREF, CTA_LABEL } from "@/lib/site";
import type { Part } from "@/lib/services";

/* Landing page for "meta ads agency australia", "facebook ads agency sydney" and "instagram ads melbourne" searches.
   English only. MK7 has no office in Australia: the team works remotely from Beirut, and the copy says so,
   including the honest time difference. */

const PATH = "/meta-ads-agency-australia";

export const metadata: Metadata = {
  title: { absolute: "Meta Ads Agency for Australian Brands | Facebook & Instagram Ads" },
  description:
    "Facebook and Instagram ads for brands in Sydney, Melbourne, Brisbane and across Australia, run remotely from Beirut by MK7 Media, with Conversions API tracking and sale periods planned early.",
  alternates: { canonical: PATH },
};

const UPDATED = "22 December 2026";
const EYEBROW = "Meta ads · Australia, run from Beirut";
const LEDE =
  "Facebook and Instagram ads for Australian brands in Sydney, Melbourne, Brisbane, Perth and beyond, planned and managed remotely by our Meta certified team in Beirut, and measured by the sales they bring in.";
const PRICING =
  "The cost of Meta ads in Australia has two parts: the budget you pay to Meta for the ads themselves, and the work needed to run them well. Our side depends on how many products or services you advertise, how much creative you need each month, how many sale periods you plan for and how your tracking is set up today. We do not publish one price for everyone. On a free strategy call we look at your goal and your numbers, suggest a realistic starting budget and give you a clear quote for our work before anything starts. Because our team is in Beirut, our fees are usually lower than a Sydney or Melbourne agency's.";
const H = {
  h1: ["Meta ads agency", { t: "for Australian brands.", accent: true }],
  intro: ["Meta ads in Australia,", "run from Beirut."],
  get: ["What our Meta ads team", { t: "does for Australian brands.", accent: true }],
  steps: ["How we work across", { t: "the time difference.", accent: true }],
  pricing: ["How much do Meta ads", "cost in Australia?"],
  faq: ["Meta ads in Australia,", { t: "answered.", accent: true }],
  closer: ["Let's make your Australian ads", { t: "pay for themselves.", accent: true }],
} satisfies Record<string, Part[]>;

const INTRO = [
  "Meta ads are the paid ads people see on Facebook, Instagram and Messenger. Australian shoppers research before they buy, compare on Google, Instagram, TikTok and YouTube, and expect fast delivery, easy returns and familiar ways to pay such as Afterpay, Zip, PayPal and Apple Pay. Ads that win here show the product clearly, answer the obvious questions and make the offer easy to trust.",
  "The sales calendar is different from the northern hemisphere. Click Frenzy, Black Friday and Cyber Monday, Boxing Day, end of financial year sales in June and Mother's Day all matter, and Christmas arrives in summer. We plan creative, offers and audiences for those periods weeks ahead, so your ads are ready and learning before the rush, not launched on the day.",
  "MK7 Media is a digital marketing agency based in Beirut, Lebanon. We do not have an office in Australia and we do not pretend to. We work remotely with Australian brands the same way many of them already work with designers, developers and media buyers overseas. Everything happens in your own ad account, on calls and in shared reports, so you see what we see.",
  "We are honest about the time difference: Sydney is seven to nine hours ahead of Beirut depending on the season, so this is our narrowest overlap. Our morning is your late afternoon or evening. We fix a regular weekly call at a time that suits you, keep a written log of every change, and make campaign changes during our day so they are live when you wake up.",
];

const GET = [
  {
    n: "Campaigns built around one goal",
    l: "Sales, leads or messages. Each campaign has a single job, the right objective in Ads Manager, and a budget that matches it.",
  },
  {
    n: "Pixel and Conversions API",
    l: "Tracking checked and fixed before we spend. Purchases and leads are sent back to Meta from your server too, so results that browsers and phones block are still counted.",
  },
  {
    n: "Sale periods planned early",
    l: "Click Frenzy, Black Friday, Boxing Day and end of financial year mapped out in advance, with creative, offers and budgets ready before each one starts.",
  },
  {
    n: "Creative in an Australian tone",
    l: "Hooks, ad copy and video scripts written to sound natural to Australian buyers, and tested against each other so you learn what actually sells.",
  },
  {
    n: "Targeting by city and audience",
    l: "Sydney, Melbourne, Brisbane or the whole country, plus website visitors, past buyers, Instagram engagers and lookalikes of your best customers, kept clean so the algorithm learns from the right data.",
  },
  {
    n: "Weekly reports in plain words",
    l: "Spend, cost per result, sales and what we are changing next, written for a business owner and waiting in your inbox at the start of your day.",
  },
];

const STEPS = [
  { n: "Strategy call", l: "A video call at a time that suits you, about your offer, your margins, your Australian customers and what a good result looks like." },
  { n: "Tracking first", l: "Pixel, Conversions API and events checked in your accounts before any budget goes out." },
  { n: "Launch", l: "Campaigns, audiences and creative set up around one clear objective, in your own ad account." },
  { n: "Improve every week", l: "Budget moves to what sells, new creative goes in, changes go live overnight your time, and you get a weekly report and call." },
];

const FAQ = [
  {
    q: "How much do Meta ads cost in Australia?",
    a: "There is no single price. Your ad budget depends on your goal, your product, how competitive your category is and how fast you want to grow, and our management fee depends on the scope of work. Book a free strategy call and we will recommend a realistic starting budget and quote our part honestly.",
  },
  {
    q: "Can an agency in Lebanon really run ads for an Australian brand?",
    a: "Yes. Meta ads are managed online, so the agency does not need to be in the same city as you. You add us as a partner to your Business Manager, the ads run from your own ad account and you keep full ownership of the account, the pixel and the data.",
  },
  {
    q: "How do you handle the time difference?",
    a: "Sydney is seven to nine hours ahead of Beirut, so we plan for it. We set a regular weekly call in your afternoon or evening, which is our morning, keep a written log of every change, and make changes during our day so they are live by your next morning. Urgent questions get a reply by email or message as soon as our day starts.",
  },
  {
    q: "Do you have an office in Sydney or Melbourne?",
    a: "No. Our team is in Beirut and works remotely with Australian brands. We meet on video calls and share live reports. Working from Beirut is also why our fees are usually lower than a local agency's.",
  },
  {
    q: "Can you prepare ads for Click Frenzy, Black Friday and Boxing Day?",
    a: "Yes. We map out the sale periods that matter to your business weeks ahead, prepare creative and offers, and give campaigns time to learn before the rush, so you are not launching new ads on the busiest day of the year.",
  },
  {
    q: "Who owns the ad account and the data?",
    a: "You do. We work inside your Meta Business Manager as a partner. If we ever stop working together, the account, the pixel, the audiences and the history stay with you.",
  },
  {
    q: "How fast will I see results from Meta ads in Australia?",
    a: "You see real data in the first week. Most campaigns need a few weeks of learning before they settle, and we report every week along the way so you always know what is happening.",
  },
  {
    q: "Do you also build the Shopify store the ads send people to?",
    a: "Yes. MK7 builds and improves Shopify stores too, so the ad, the landing page and the tracking are planned together. That matters because a slow page or broken tracking wastes ad budget no matter how good the ads are.",
  },
];

const SVC = {
  name: "Meta ads management for Australian brands",
  type: "Facebook and Instagram advertising",
  description: "Meta, Facebook and Instagram ad campaigns for brands in Australia, run remotely from Beirut, with pixel and Conversions API tracking and sale periods planned early.",
  crumb: "Meta ads agency for Australian brands",
};

const LINKS = [
  { href: "/marketing-agency/australia", n: "Marketing agency for Australian businesses", l: "Everything MK7 does for brands in Sydney, Melbourne and across Australia." },
  { href: "/blog/meta-ads-learning-phase", n: "The Meta ads learning phase", l: "Why new campaigns wobble at first and how to get through it." },
  { href: "/blog/meta-ads-for-beginners", n: "Meta ads explained in plain words", l: "Campaigns, ad sets, ads, pixel and events." },
  { href: "/tools/meta-ads-budget-calculator", n: "Meta ads budget calculator", l: "Work out a starting budget from your numbers." },
  { href: "/tools/roas-calculator", n: "ROAS calculator", l: "Check whether your ads are actually making money." },
  { href: "/services/paid-ads", n: "Paid ads services", l: "Meta, Google, YouTube and TikTok ads, built around sales." },
  { href: "/meta-ads-agency-uae", n: "Meta ads agency for UAE brands", l: "How we run Meta ads for brands in Dubai and Abu Dhabi." },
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
      areaServed: { "@type": "Country", name: "Australia" },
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

export default function MetaAdsAgencyAustralia() {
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
