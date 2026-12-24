import type { Metadata } from "next";
import Link from "next/link";
import { Shell } from "@/components/site/shell";
import { RevealHeading, FadeUp } from "@/components/site/reveal";
import { Cta } from "@/components/site/cta";
import { GoogleRating } from "@/components/site/google-rating";
import { SITE, CTA_HREF, CTA_LABEL } from "@/lib/site";
import type { Part } from "@/lib/services";

/* Industry page: marketing for US home service businesses (cleaning, roofing, HVAC, plumbing, landscaping, pest control...). No client case studies or prices claimed here. */

const PATH = "/industries/home-services-usa";

export const metadata: Metadata = {
  title: { absolute: "Home Service Marketing Agency (US): Ads, Leads and Google" },
  description:
    "Marketing for US home service businesses: Facebook and Google ads that bring booked jobs, Google Business Profile, fast follow-up and websites that get calls.",
  alternates: { canonical: PATH },
};

const UPDATED = "22 December 2026";
const EYEBROW = "Home services · United States";
const LEDE =
  "MK7 Media is a marketing agency for home service businesses in the United States. We run Facebook, Instagram and Google ads, grow your Google Business Profile and reviews, and set up instant lead follow-up, so more calls turn into booked jobs.";
const PRICING =
  "A solo cleaner in one town and a roofing company covering three counties need very different things. Our published prices are in US dollars: ads management is $400 per month plus your ad budget, and websites start at $300. On a free strategy call we look at your service area, your Google listing, your website and how leads come in today, then give you a clear scope and quote.";
const H = {
  h1: ["Marketing for", { t: "home service businesses.", accent: true }],
  intro: ["Homeowners hire", "the business that answers first."],
  get: ["What do we do for", { t: "home service companies?", accent: true }],
  steps: ["How does a", { t: "project run?", accent: true }],
  pricing: ["How much does it cost", "to get started?"],
  faq: ["Home service marketing,", { t: "answered.", accent: true }],
  closer: ["Let's fill your", { t: "schedule.", accent: true }],
} satisfies Record<string, Part[]>;

const INTRO = [
  "When a pipe bursts, the AC stops or the lawn gets out of hand, homeowners in the US do the same few things. They search Google, check the map results and the reviews, ask a neighbor or a Facebook group, and call or message two or three businesses. The one that looks trustworthy and replies fastest usually gets the job.",
  "So home service marketing comes down to three things: being visible where homeowners look, looking like the safe choice when they compare, and answering every lead within minutes. Ads only pay off when all three work together.",
  "We work with cleaning companies, roofers, HVAC and plumbing contractors, landscapers, pest control, painters, pressure washing and handyman businesses across the United States. We are a remote team based in Beirut, and everything runs online: calls, reporting and access to your accounts.",
];

const GET = [
  {
    n: "Facebook and Instagram lead ads",
    l: "Local ads shown to homeowners in your service area, with offers and before-and-after creative that make people request a quote. Leads go straight to your phone and CRM.",
  },
  {
    n: "Google Search ads",
    l: "Ads for high-intent searches like \u201cemergency plumber near me\u201d or \u201croof repair\u201d plus your town, with tight keywords and negative lists so you pay for real jobs, not curiosity.",
  },
  {
    n: "Google Business Profile and reviews",
    l: "A complete map listing with the right categories, service areas, photos and services, plus a simple routine for asking happy customers for reviews, so you show up in the map results.",
  },
  {
    n: "Instant lead follow-up",
    l: "Missed-call text back, an instant reply to every form and ad lead, and reminders for quotes that went quiet, so no lead waits hours for an answer.",
  },
  {
    n: "A website that gets calls",
    l: "A fast mobile site with click-to-call, a short quote form, your service areas, reviews and photos of real work, built so Google and AI assistants understand exactly what you do and where.",
  },
];

const STEPS = [
  { n: "Review", l: "We look at your service area, Google listing, reviews, website and how leads are handled today." },
  { n: "Fix the basics", l: "Google Business Profile, tracking, the website and instant lead follow-up set up properly first." },
  { n: "Launch ads", l: "Facebook, Instagram and Google ads built around the jobs you want most and the areas you cover." },
  { n: "Grow and report", l: "Budget moves to what books jobs, with a short report on leads, cost per lead and booked jobs." },
];

const FAQ = [
  {
    q: "What is the best way to get leads for a home service business?",
    a: "For most home service businesses, the strongest mix is a complete Google Business Profile with steady reviews, Google Search ads for urgent jobs, Facebook and Instagram ads for planned work like cleaning, landscaping or roofing, and instant follow-up on every lead. Answer speed matters as much as the ads.",
  },
  {
    q: "Do Facebook ads work for home service businesses?",
    a: "Yes, especially for services people plan ahead, like house cleaning, landscaping, roofing, painting, pressure washing and HVAC tune-ups. Lead ads with a clear offer and real before-and-after photos work well. For emergency jobs, Google Search usually comes first.",
  },
  {
    q: "Should I use Google ads or Facebook ads for my home service business?",
    a: "Google catches people already searching for your service, which suits urgent and high-intent jobs. Facebook and Instagram reach homeowners before they search, which suits planned and seasonal work. Many businesses run both, with budget moved to whichever brings booked jobs at the lowest cost.",
  },
  {
    q: "How do I get more Google reviews for my home service business?",
    a: "Ask every happy customer right after the job, by text, with a direct link to your review page. Make it one tap. Reply to every review, good or bad. A steady flow of recent reviews matters more than a big batch once a year.",
  },
  {
    q: "Can a remote agency market a local business in the US?",
    a: "Yes. Ads, Google Business Profile, websites and lead follow-up are all managed online. What matters is that the agency understands your service area and your customers, reports clearly and gives you full ownership of every account.",
  },
  {
    q: "Who owns the ad accounts and the website?",
    a: "You do. Ad accounts, your Google Business Profile, your domain and website stay in your name. We work inside them with access you can remove at any time.",
  },
];

const SVC = {
  name: "Home service marketing in the United States",
  type: "Home service marketing, paid ads and local SEO",
  description: "Facebook, Instagram and Google ads, Google Business Profile and reviews, instant lead follow-up and websites for US home service businesses.",
  crumb: "Home services (US)",
};

const LINKS = [
  { href: "/industries/cleaning-business-marketing", n: "Cleaning business marketing", l: "Ads, reviews and follow-up for residential and commercial cleaners." },
  { href: "/marketing-agency/usa", n: "Marketing agency for US businesses", l: "How MK7 works with clients in the United States." },
  { href: "/services/paid-ads", n: "Paid ads", l: "Facebook, Instagram and Google ads tracked to real jobs." },
  { href: "/services/crm", n: "CRM and lead follow-up", l: "Every lead answered and followed up automatically." },
  { href: "/services/websites", n: "Websites", l: "Fast sites built to get calls and quote requests." },
  { href: "/blog/home-service-marketing-agencies-usa", n: "Agencies compared", l: "8 home service marketing agencies in the US, compared fairly." },
  { href: "/blog/meta-ads-learning-phase", n: "Meta ads learning phase", l: "Why new ad sets swing, and how to fix learning limited." },
  { href: "/white-label", n: "White label for agencies", l: "Ads and websites delivered under your agency's brand." },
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

export default function HomeServicesUsa() {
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
