import type { Metadata } from "next";
import Link from "next/link";
import { Shell } from "@/components/site/shell";
import { RevealHeading, FadeUp } from "@/components/site/reveal";
import { Cta } from "@/components/site/cta";
import { SITE, CTA_HREF, CTA_LABEL } from "@/lib/site";
import type { Part } from "@/lib/services";

/* Landing page for "meta ads agency romania", "agentie facebook ads bucuresti" (English). MK7 has no office in Romania: remote from Beirut, same time zone. No prices (MaryKate rule). */

const PATH = "/meta-ads-agency-romania";

export const metadata: Metadata = {
  title: { absolute: "Meta Ads Agency for Romanian Brands | Bucharest & Romania" },
  description:
    "Facebook and Instagram ads for Romanian brands in Romanian, with cash on delivery (ramburs) tracking and Conversions API, run by MK7 Media from Beirut on the same clock as Bucharest.",
  alternates: { canonical: PATH },
};

const UPDATED = "22 December 2026";
const EYEBROW = "Meta ads · Romania, run from Beirut";
const LEDE =
  "Facebook and Instagram ads for brands in Bucharest, Cluj-Napoca, Timișoara and across Romania, planned and managed by our Meta certified team in Beirut, on the same time zone as you, and measured by the orders that are actually delivered and paid.";
const PRICING =
  "The cost of Meta ads in Romania has two parts: the budget you pay to Meta for the ads themselves, and the work needed to run them well. Our side depends on how many products or services you advertise, how much Romanian creative you need each month, whether you sell with cash on delivery and how your tracking is set up today. We do not publish one price for everyone. On a free strategy call we look at your goal and your numbers, suggest a realistic starting budget in lei or euros and give you a clear quote for our work before anything starts.";
const H = {
  h1: [  "Meta ads agency",  {    "t": "for Romanian brands.",    "accent": true  }],
  intro: [  "Meta ads in Romania,",  "run from Beirut."],
  get: [  "What our Meta ads team",  {    "t": "does for Romanian brands.",    "accent": true  }],
  steps: [  "How we work with you",  {    "t": "remotely.",    "accent": true  }],
  pricing: [  "How much do Meta ads",  "cost in Romania?"],
  faq: [  "Meta ads in Romania,",  {    "t": "answered.",    "accent": true  }],
  closer: [  "Let's make your Romanian ads",  {    "t": "pay for themselves.",    "accent": true  }],
} satisfies Record<string, Part[]>;

const INTRO = [
  "Meta ads are the paid ads people see on Facebook, Instagram and Messenger, and the ads that open a chat on WhatsApp. In Romania, Facebook and Instagram are where many shoppers first see a new brand, and a large share of online orders is still paid in cash on delivery, known as ramburs. That changes how ads should be measured.",
  "With cash on delivery, an order placed is not a sale yet. Some orders are never confirmed, some parcels are refused at the door. If Meta only sees placed orders, it learns to find people who order easily, not people who pay. We set up campaigns so delivered and paid orders are sent back to Meta through the Conversions API, so the ads optimise for real buyers.",
  "MK7 Media is a digital marketing agency based in Beirut, Lebanon. We do not have an office in Romania and we do not pretend to. Romania and Lebanon share the same time zone, so our working day matches yours exactly. Everything happens in your own ad account, on calls and in shared reports, so you see what we see.",
  "Romania is in the European Union, so tracking needs proper GDPR cookie consent. We set up consent mode and server-side events together, so you stay compliant and still measure your results."
];

const GET = [
  {
    "n": "Campaigns built around one goal",
    "l": "Sales, leads or messages. Each campaign has a single job, the right objective in Ads Manager and a budget that matches it."
  },
  {
    "n": "Delivered sales, not just orders",
    "l": "Confirmed, delivered and refused orders tracked and the paid ones sent back to Meta, so cash on delivery campaigns learn from buyers who actually pay."
  },
  {
    "n": "Pixel, Conversions API and consent",
    "l": "Tracking checked and fixed before we spend, with GDPR cookie consent in place. Server-side events keep results that browsers block."
  },
  {
    "n": "Romanian creative",
    "l": "Ad copy, hooks and video scripts in Romanian, tested against each other. We recommend a native reviewer for final wording."
  },
  {
    "n": "Targeting by city and audience",
    "l": "Bucharest, Cluj-Napoca, Timișoara or the whole country, plus website visitors, past buyers, Instagram engagers and lookalikes of your best customers."
  },
  {
    "n": "Weekly reports in plain words",
    "l": "Spend, cost per delivered order, sales and what we are changing next, written for a business owner."
  }
];

const STEPS = [
  {
    "n": "Strategy call",
    "l": "A video call about your offer, your margins, your delivery and refusal rates and what a good result looks like for you."
  },
  {
    "n": "Tracking and consent first",
    "l": "Pixel, Conversions API, consent mode and delivered-sales tracking set up before any budget goes out."
  },
  {
    "n": "Launch",
    "l": "Campaigns, audiences and Romanian creative set up around one clear objective, in your own ad account."
  },
  {
    "n": "Improve every week",
    "l": "Budget moves to what sells, new creative goes in, and you get a weekly report and a call when you need one."
  }
];

const FAQ = [
  {
    "q": "How much do Meta ads cost in Romania?",
    "a": "There is no single price. Your ad budget depends on your goal, your product, how competitive your category is and how fast you want to grow, and our fee depends on the scope of work. Book a free strategy call and we will recommend a realistic starting budget and quote our part honestly."
  },
  {
    "q": "Can an agency in Lebanon run ads for a Romanian brand?",
    "a": "Yes. Meta ads are managed online. You add us as a partner to your Business Manager, the ads run from your own ad account and you keep ownership of the account, the pixel and the data. Romania and Lebanon share a time zone, so we work the same hours as you."
  },
  {
    "q": "How do you run Meta ads when customers pay cash on delivery?",
    "a": "We track which orders are confirmed, delivered and refused, and send the delivered and paid orders back to Meta through the Conversions API. The campaigns then learn to find people who pay, which lowers refusals and the real cost per sale."
  },
  {
    "q": "Do you write the ads in Romanian?",
    "a": "Yes. Ads and landing pages are written in Romanian. We recommend that you or a native editor review the final text, so it sounds natural to Romanian shoppers."
  },
  {
    "q": "Is Meta tracking allowed under GDPR in Romania?",
    "a": "Yes, with consent. We set up a cookie banner and consent mode so tracking only runs when visitors agree, and use server-side events in line with that consent."
  },
  {
    "q": "Who owns the ad account and the data?",
    "a": "You do. We work inside your Meta Business Manager as a partner. If we ever stop working together, the account, the pixel, the audiences and the history stay with you."
  },
  {
    "q": "Do you also build the online store?",
    "a": "Yes. MK7 builds Shopify stores with prices in lei, cash on delivery, courier and locker delivery options, so the ads, the store and the tracking are planned together."
  }
];

const SVC = {
  "name": "Meta ads management for Romanian brands",
  "type": "Facebook and Instagram advertising",
  "description": "Meta, Facebook and Instagram ad campaigns in Romanian for Romanian brands, with cash on delivery tracking and Conversions API, run from Beirut on the same time zone.",
  "crumb": "Meta ads agency for Romanian brands"
};

const LINKS = [
  {
    "href": "/marketing-agency/romania",
    "n": "Marketing agency for Romania",
    "l": "Everything MK7 does for Romanian brands."
  },
  {
    "href": "/blog/cash-on-delivery-ecommerce-ads",
    "n": "Cash on delivery ecommerce ads",
    "l": "How to measure delivered sales and cut refusals."
  },
  {
    "href": "/blog/meta-ads-learning-phase",
    "n": "Meta ads learning phase",
    "l": "Why new campaigns wobble and how to fix learning limited."
  },
  {
    "href": "/blog/meta-ads-for-beginners",
    "n": "Meta ads explained in plain words",
    "l": "Campaigns, ad sets, ads, pixel and events."
  },
  {
    "href": "/services/ecommerce",
    "n": "Ecommerce services",
    "l": "Shopify stores built for cash on delivery and fast checkout."
  },
  {
    "href": "/services/paid-ads",
    "n": "Paid ads services",
    "l": "Meta, Google, YouTube and TikTok ads, built around sales."
  }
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
      areaServed: { "@type": "Country", name: "Romania" },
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

export default function MetaAdsAgencyRomania() {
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
