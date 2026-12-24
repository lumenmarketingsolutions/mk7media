import type { Metadata } from "next";
import Link from "next/link";
import { Shell } from "@/components/site/shell";
import { RevealHeading, FadeUp } from "@/components/site/reveal";
import { Cta } from "@/components/site/cta";
import { GoogleRating } from "@/components/site/google-rating";
import { SITE, CTA_HREF, CTA_LABEL } from "@/lib/site";
import type { Part } from "@/lib/services";

/* Industry page: marketing for US residential and commercial cleaning companies. No client case studies or prices claimed here. */

const PATH = "/industries/cleaning-business-marketing";

export const metadata: Metadata = {
  title: { absolute: "Cleaning Business Marketing Agency: Ads, Google and Booked Cleans" },
  description:
    "Marketing for US cleaning companies: Facebook and Google ads, Google Business Profile, reviews and fast lead follow-up that turns quotes into recurring clients.",
  alternates: { canonical: PATH },
};

const UPDATED = "22 December 2026";
const EYEBROW = "Cleaning companies · United States";
const LEDE =
  "MK7 Media is a marketing agency for cleaning businesses in the United States. We run Facebook, Instagram and Google ads, grow your Google Business Profile and reviews, and follow up every quote request within minutes, so more first cleans turn into recurring clients.";
const PRICING =
  "A solo house cleaner, a growing residential team and a commercial janitorial company need very different things. Our published prices are in US dollars: ads management is $400 per month plus your ad budget, and websites start at $300. On a free strategy call we look at your service area, your Google listing, your website and how quote requests are handled today, then give you a clear scope and quote.";
const H = {
  h1: ["Marketing for", { t: "cleaning businesses.", accent: true }],
  intro: ["Cleaning clients are won once", "and kept for years."],
  get: ["What do we do for", { t: "cleaning companies?", accent: true }],
  steps: ["How does a", { t: "project run?", accent: true }],
  pricing: ["How much does it cost", "to get started?"],
  faq: ["Cleaning business marketing,", { t: "answered.", accent: true }],
  closer: ["Let's fill your", { t: "cleaning schedule.", accent: true }],
} satisfies Record<string, Part[]>;

const INTRO = [
  "Cleaning is different from most home services. Nobody needs a house cleaner in an emergency. People decide over weeks, often after seeing an ad on a busy evening or getting a recommendation in a neighborhood Facebook group. Then they ask two or three companies for a quote and book whoever answers first and feels trustworthy.",
  "The real value is in what happens next. A one-time deep clean is nice, but a client on a weekly or biweekly plan is worth many cleans a year. So cleaning marketing has two jobs: win the first clean at a sensible cost, and turn it into a recurring client.",
  "We work with residential cleaning companies, maid services, move-in and move-out cleaners, Airbnb turnover teams and commercial cleaning and janitorial businesses across the United States. We are a remote team based in Beirut, and everything runs online.",
];

const GET = [
  {
    n: "Facebook and Instagram ads for first cleans",
    l: "Local ads in the ZIP codes you serve, with a clear first-clean offer, real before-and-after photos and quote forms that ask the right questions: home size, frequency and timing.",
  },
  {
    n: "Google ads for high-intent cleaning searches",
    l: "Search ads for move-out cleaning, deep cleaning, post-construction and commercial cleaning, where people are actively looking and ready to book.",
  },
  {
    n: "Google Business Profile and reviews",
    l: "The right categories and service areas, photos of real cleans and a simple routine for asking happy clients for reviews by text after every job.",
  },
  {
    n: "Instant quote follow-up",
    l: "An instant text reply to every quote request, missed-call text back and a short follow-up for quotes that go quiet, so you win the job before a competitor calls back.",
  },
  {
    n: "From first clean to recurring plan",
    l: "Follow-up messages after the first clean, offers for weekly or biweekly plans and referral requests, so each new client is worth more than one job.",
  },
];

const STEPS = [
  { n: "Review", l: "We look at your service area, Google listing, reviews, website, offers and how quote requests are handled." },
  { n: "Fix the basics", l: "Google Business Profile, tracking, quote forms and instant follow-up set up first." },
  { n: "Launch ads", l: "Facebook, Instagram and Google ads built around your best services and the neighborhoods you want." },
  { n: "Grow recurring clients", l: "Budget moves to what books cleans, and follow-up turns first cleans into recurring plans." },
];

const FAQ = [
  {
    q: "What is the best way to market a cleaning business?",
    a: "For most residential cleaning companies, the strongest mix is a complete Google Business Profile with steady reviews, Facebook and Instagram ads with a clear first-clean offer, Google ads for move-out and deep cleaning searches, and instant follow-up on every quote request. Then turn first cleans into recurring plans.",
  },
  {
    q: "Do Facebook ads work for cleaning businesses?",
    a: "Yes. House cleaning is a planned purchase people are happy to discover in their feed, and before-and-after photos make strong ads. Lead forms with one or two qualifying questions work well. Read our full guide to Facebook ads for cleaning businesses for offers, creative and targeting.",
  },
  {
    q: "How do cleaning companies get recurring clients?",
    a: "Make the first clean excellent, follow up the same week with a simple offer for weekly or biweekly cleaning, and make booking easy. Ask happy clients for a review and a referral. Recurring clients usually come from the follow-up, not the ad.",
  },
  {
    q: "Do you work with commercial cleaning and janitorial companies?",
    a: "Yes. Commercial cleaning needs a different approach from residential: Google ads for business searches, a website that speaks to office and facility managers, and follow-up suited to larger contracts. We plan it separately from residential campaigns.",
  },
  {
    q: "Can a remote agency market a local cleaning business?",
    a: "Yes. Ads, Google Business Profile, websites and lead follow-up are all managed online. What matters is understanding your service area and your clients, clear reporting and full ownership of every account.",
  },
  {
    q: "Who owns the ad accounts and the website?",
    a: "You do. Ad accounts, your Google Business Profile, your domain and website stay in your name. We work inside them with access you can remove at any time.",
  },
];

const SVC = {
  name: "Cleaning business marketing in the United States",
  type: "Cleaning business marketing, paid ads and local SEO",
  description: "Facebook, Instagram and Google ads, Google Business Profile and reviews, instant quote follow-up and recurring-client campaigns for US cleaning companies.",
  crumb: "Cleaning businesses (US)",
};

const LINKS = [
  { href: "/blog/facebook-ads-for-cleaning-business", n: "Facebook ads for cleaning businesses", l: "Offers, creative, targeting and tracking booked cleans." },
  { href: "/industries/home-services-usa", n: "Home service marketing (US)", l: "Roofing, HVAC, plumbing, landscaping and more." },
  { href: "/blog/speed-to-lead-home-services", n: "Speed to lead", l: "Why replying in minutes wins more jobs." },
  { href: "/blog/google-business-profile-for-contractors", n: "Google Business Profile guide", l: "How to show up in the map results." },
  { href: "/blog/how-to-choose-a-home-service-marketing-agency", n: "How to choose a marketing agency", l: "Questions to ask and red flags to avoid." },
  { href: "/marketing-agency/usa", n: "Marketing agency for US businesses", l: "How MK7 works with clients in the United States." },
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
      areaServed: { "@type": "Country", name: "United States" },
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

export default function CleaningBusinessMarketing() {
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
          <FadeUp instant delay={0.7} className="mt-6">
            <GoogleRating />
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
