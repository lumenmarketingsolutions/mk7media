import type { Metadata } from "next";
import Link from "next/link";
import { Shell } from "@/components/site/shell";
import { RevealHeading, FadeUp } from "@/components/site/reveal";
import { Cta } from "@/components/site/cta";
import { SITE, CTA_HREF, CTA_LABEL } from "@/lib/site";
import type { Part } from "@/lib/services";

/* White-label websites and ads for agencies (MaryKate confirmed MK7 offers both, 2026-12-20). */

const PATH = "/white-label";

export const metadata: Metadata = {
  title: "White Label Web Development and Meta Ads for Agencies",
  description:
    "White label Shopify and website builds and Meta and Google ads management for agencies, delivered under your brand by MK7 Media in Beirut, Lebanon.",
  alternates: { canonical: PATH },
};

const UPDATED = "20 December 2026";
const EYEBROW = "For agencies · White label";
const LEDE =
  "MK7 Media builds websites and Shopify stores and runs Meta and Google ads for other agencies, under the agency's own brand, so you can sell more services to your clients without hiring a team.";
const PRICING =
  "White label work is priced per project or per account, depending on what you resell and how much support your clients need. We don't publish one price for everyone. Tell us what you sell and the kind of clients you have, and we will send a clear scope and quote for each type of job.";
const H = {
  h1: ["White label websites and ads", { t: "for agencies.", accent: true }],
  intro: ["Your brand.", "Our team."],
  get: ["What can we deliver", { t: "under your brand?", accent: true }],
  steps: ["How does white label", { t: "work with us?", accent: true }],
  pricing: ["How is white label", "work priced?"],
  faq: ["White label work,", { t: "answered.", accent: true }],
  closer: ["Let's grow your agency", { t: "without growing payroll.", accent: true }],
} satisfies Record<string, Part[]>;

const INTRO = [
  "Many agencies win clients who need a website, a Shopify store or paid ads, but don't have the people in house to deliver them well. White label means we do the work and you present it as your own: your brand, your client relationship, our builders and ad managers in the background.",
  "MK7 Media is a digital marketing agency in Beirut, Lebanon, founded by Marykate Ghazarian, a web developer who builds the sites herself. We work remotely with agencies in the Gulf, Europe, North America and Australia, in English, Arabic and French.",
];

const GET = [
  {
    n: "Websites and landing pages",
    l: "Fast, mobile first business sites and landing pages built to your brief or your designs, with WhatsApp, forms and tracking set up.",
  },
  {
    n: "Shopify and ecommerce stores",
    l: "Store setup or custom builds with collections, product pages, payments including cash on delivery, and the Meta and Google tracking ads need.",
  },
  {
    n: "Meta ads management",
    l: "Facebook and Instagram campaigns planned, launched and optimised for your clients, with the pixel, Conversions API and WhatsApp tracking in place.",
  },
  {
    n: "Google ads management",
    l: "Search, Shopping, Performance Max and YouTube campaigns with conversion tracking, for clients who need to be found when buyers search.",
  },
  {
    n: "Reports you can rebrand",
    l: "Plain language reports on what was done and what it brought in, ready for you to send under your agency's name.",
  },
];

const STEPS = [
  { n: "Brief", l: "You share the client's goal, assets and deadline. We confirm scope, timeline and who talks to the client." },
  { n: "Build or launch", l: "We build the site or set up tracking and campaigns, and share progress with you, not your client, unless you prefer otherwise." },
  { n: "Review", l: "You review everything before it goes live or before reports go out." },
  { n: "Run and report", l: "For ongoing ads work, we optimise every week and send a monthly report for you to forward." },
];

const FAQ = [
  {
    q: "What is white label web development?",
    a: "It means an agency builds websites that you sell and deliver to your clients under your own brand. The client deals with you; the agency works in the background. MK7 Media offers white label websites, Shopify stores and Meta and Google ads.",
  },
  {
    q: "Will my clients know you are involved?",
    a: "Not unless you want them to. We work under your brand, and we can join calls as part of your team or stay fully in the background.",
  },
  {
    q: "Which agencies do you work with?",
    a: "Marketing, design and branding agencies, freelancers who have more clients than time, and consultants who sell digital services, in Lebanon, the Gulf and further abroad.",
  },
  {
    q: "Can you work with our designs?",
    a: "Yes. We can build from your Figma designs, follow your brand guidelines, or design from scratch if you prefer.",
  },
  {
    q: "Do you take on ads for our clients' existing accounts?",
    a: "Yes. We can work inside accounts your clients already own, or set up new ones under their business, so the client keeps ownership of their data.",
  },
  {
    q: "Who builds the websites?",
    a: "MK7 Media's founder, Marykate Ghazarian, is a web developer with 8 years of experience and builds the sites herself, with the team handling ads and content.",
  },
];

const SVC = {
  name: "White label websites and ads for agencies",
  type: "White label web development and paid ads management",
  description: "White label websites, Shopify stores and Meta and Google ads management delivered under the partner agency's brand.",
  crumb: "White label for agencies",
};

const LINKS = [
  { href: "/services/websites", n: "Websites", l: "How we build fast sites that turn visitors into leads." },
  { href: "/services/ecommerce", n: "Ecommerce", l: "Shopify stores built to sell." },
  { href: "/services/paid-ads", n: "Paid ads", l: "Meta, Google, YouTube and TikTok ads built around sales." },
  { href: "/work", n: "Our work", l: "Live websites and stores we built." },
  { href: "/about#facts", n: "About MK7 Media", l: "Who we are, in plain facts." },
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
      areaServed: ["LB", "AE", "SA", "QA", "KW", "JO", "CY", "US", "CA", "GB", "AU"],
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

export default function WhiteLabel() {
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
