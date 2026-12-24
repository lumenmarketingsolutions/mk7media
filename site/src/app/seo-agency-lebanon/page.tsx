import type { Metadata } from "next";
import Link from "next/link";
import { Shell } from "@/components/site/shell";
import { RevealHeading, FadeUp } from "@/components/site/reveal";
import { Cta } from "@/components/site/cta";
import { PriceBlock, offerSchema, type Plan } from "@/components/site/price-block";
import { SITE, CTA_HREF, CTA_LABEL } from "@/lib/site";
import type { Part } from "@/lib/services";

/* Landing page for "seo agency lebanon" and "seo services in lebanon" searches. */

const PATH = "/seo-agency-lebanon";

export const metadata: Metadata = {
  title: { absolute: "SEO Company in Lebanon: SEO Agency and Services in Beirut" },
  description:
    "SEO company in Lebanon, based in Beirut: technical SEO, Google Business Profile, content that ranks and AI search (GEO) visibility.",
  alternates: { canonical: PATH, languages: { en: PATH, ar: `/ar${PATH}`, fr: `/fr${PATH}`, "x-default": PATH } },
};

const EYEBROW = "SEO · Beirut, Lebanon";
const UPDATED = "22 December 2026";
const LEDE =
  "SEO services in Lebanon that get your business found on Google, on Google Maps and in AI answers, by the people already searching for what you sell.";
const PLANS: Plan[] = [
  {
    "name": "SEO setup",
    "price": 650,
    "unit": "one-time",
    "features": [
      "[NEEDS INFO: what the setup covers]"
    ]
  },
  {
    "name": "Monthly SEO",
    "price": 300,
    "unit": "/month",
    "features": [
      "[NEEDS INFO: what is done each month]"
    ]
  }
];
const PRICE_NOTES = [
  "Prices in US dollars. [NEEDS INFO: minimum number of months, if any]"
];
const WHO = [
  "Businesses that want to show up on Google and Google Maps in Lebanon",
  "Online stores that want product and category pages to rank",
  "Companies that want to be mentioned in AI answers like ChatGPT",
  "Sites that lost traffic after a redesign or never ranked at all"
];
const WA_TEXT = "Hi MK7, I'd like help with SEO.";
const H = {
  h1: ["SEO company", { t: "in Lebanon.", accent: true }],
  intro: ["Search is where", "buying starts."],
  get: ["What our SEO services", { t: "include.", accent: true }],
  steps: ["How we", { t: "work.", accent: true }],
  choose: ["How to choose an SEO company", { t: "in Lebanon.", accent: true }],
  local: ["Local SEO", "across Lebanon."],
  pricing: ["SEO pricing", "in Lebanon."],
  faq: ["SEO in Lebanon,", { t: "answered.", accent: true }],
  closer: ["Let's get you", { t: "found on Google.", accent: true }],
} satisfies Record<string, Part[]>;

const INTRO = [
  "When someone in Lebanon needs a dentist in Jounieh, a caterer in Beirut or a supplier in Zahle, they type it into Google or ask ChatGPT. The businesses that show up in those first answers get the call. Everyone else waits for the next ad to run.",
  "MK7 Media is an SEO company based in Beirut. We make your website easy for Google to read, put your business on the map where local buyers look, write the pages that answer their questions, and give AI tools clear facts they can repeat about you. The goal is simple: more customers who find you on their own, without paying for every click.",
];

const GET = [
  {
    n: "Technical SEO audit and fixes",
    l: "Site speed, page structure, sitemaps, broken links and schema markup. We fix what stops Google from crawling and understanding your pages before anything else.",
  },
  {
    n: "Google Business Profile",
    l: "Your listing on Google Maps set up properly: categories, hours, photos, services and a steady flow of reviews, so you appear when people search near them.",
  },
  {
    n: "Content that ranks",
    l: "Service pages and articles written around what your customers actually type, from price questions to comparisons, so your site answers before a competitor does.",
  },
  {
    n: "AI search visibility",
    l: "More buyers ask ChatGPT, Perplexity and Google's AI for a recommendation. We make your business facts clear and consistent so those tools can find and quote them.",
  },
  {
    n: "Monthly reporting in plain words",
    l: "Which searches you rank for, how many visitors came from Google and which pages brought enquiries. No jargon, just what moved and what comes next.",
  },
];

const STEPS = [
  { n: "Audit", l: "We look at your site, your Google listing and your competitors to see what Google sees today and what is holding you back." },
  { n: "Fix the foundations", l: "Speed, structure, indexing and schema come first, because content cannot rank on a site Google struggles to read." },
  { n: "Build visibility", l: "Business profile, service pages, articles and the facts AI tools rely on, planned around the searches that bring buyers." },
  { n: "Grow and report", l: "New content every month, links where they make sense, and a short report on rankings, traffic and leads." },
];

const CHOOSE = [
  { n: "They show you what they would fix first", l: "A good SEO agency looks at your site before quoting and names the real problems: pages Google cannot index, a weak Google Business Profile, missing content. Vague promises without an audit are a warning sign." },
  { n: "They never guarantee first place", l: "Nobody controls Google's rankings. An honest company promises the work and clear reporting, not a position by a date." },
  { n: "They write for Lebanese searches", l: "People in Lebanon search in English, Arabic and Arabizi, and often by area, like Achrafieh, Jounieh or Zahle. Your content should match how your customers actually type." },
  { n: "They cover Google Maps, not only the website", l: "For most local businesses, the map listing and reviews bring more calls than the website itself. Ask how they handle your Google Business Profile." },
  { n: "They report in plain words", l: "You should see which searches you rank for, how many visitors came from Google and which pages brought enquiries, every month, without jargon." },
  { n: "You own everything", l: "Your website, your Google listing and your content stay yours. If you ever leave, nothing should be locked in the agency's name." },
];

const LOCAL = [
  { href: "/marketing-agency-lebanon/beirut", n: "Beirut" },
  { href: "/marketing-agency-lebanon/metn", n: "Metn" },
  { href: "/marketing-agency-lebanon/jounieh", n: "Jounieh" },
  { href: "/marketing-agency-lebanon/kesrouan", n: "Kesrouan" },
  { href: "/marketing-agency-lebanon/byblos", n: "Byblos (Jbeil)" },
  { href: "/marketing-agency-lebanon/tripoli", n: "Tripoli" },
  { href: "/marketing-agency-lebanon/saida", n: "Saida" },
  { href: "/marketing-agency-lebanon/zahle", n: "Zahle" },
];

const FAQ = [
  {
    q: "What does an SEO company in Lebanon do?",
    a: "It makes your business easier to find on Google without paying for each click. That means fixing technical problems on your website, setting up and growing your Google Business Profile, writing pages around what Lebanese customers search, and making your business facts clear for AI tools like ChatGPT.",
  },
  {
    q: "How do I choose the best SEO company in Lebanon?",
    a: "Ask for an audit before a quote, avoid anyone who guarantees first place, check that they handle Google Maps and reviews as well as the website, and make sure you keep ownership of your site and listing. A clear monthly report in plain words matters more than a long list of services.",
  },
  {
    q: "How much does SEO cost in Lebanon?",
    a: "Our SEO is a one-time $650 setup, then $300 per month. [NEEDS INFO: what is included]",
  },
  {
    q: "How long does SEO take to work?",
    a: "Technical fixes and Google Business Profile changes can help within weeks. Content builds up over a few months. SEO is a long game, and we tell you upfront what to expect at each stage.",
  },
  {
    q: "What is the difference between local SEO and regular SEO?",
    a: "Local SEO is about showing up for searches near a place, like a shop in Achrafieh or a clinic in Jbeil, mostly through Google Maps and your business profile. Regular SEO is about ranking your website pages for what people search across the country or beyond. Most Lebanese businesses need both.",
  },
  {
    q: "Can you do SEO on a website another company built?",
    a: "Yes. We audit what you have and work with it. If the site itself is the problem, we tell you, and our web team can rebuild it without losing the rankings you already earned.",
  },
  {
    q: "Do you guarantee first place on Google?",
    a: "No, and nobody honest can. Google decides rankings. What we promise is the work: a site Google can read, content that answers real searches, and clear reporting on what changed.",
  },
  {
    q: "Should I do SEO or run ads first?",
    a: "Ads bring customers this week. SEO brings customers you do not pay for each month, but it takes time. Many businesses start ads for quick sales while SEO builds underneath. We help you decide on the strategy call.",
  },
  {
    q: "Do you do SEO in Arabic?",
    a: "Yes. We write and optimise pages in English and Arabic, and in French when your customers search in French. We plan content around the way people in Lebanon really search, including Arabizi spellings.",
  },
  {
    q: "Do you work with businesses outside Beirut?",
    a: "Yes. We work with businesses all over Lebanon, from Jounieh and Byblos to Tripoli, Saida and Zahle. Local SEO is set up around the areas you serve, and all the work is done online.",
  },
  {
    q: "Do you write the content yourselves?",
    a: "Yes. We plan and write the pages and articles around what your customers search, then publish them on your site.",
  },
];

const SVC = {
  name: "SEO services in Lebanon",
  type: "Search engine optimisation",
  description: "Technical SEO, local SEO with Google Business Profile, content and AI search visibility for businesses in Lebanon.",
  crumb: "SEO company in Lebanon",
};

const LINKS = [
  { href: "/blog/how-much-does-seo-cost-in-lebanon", n: "How much does SEO cost in Lebanon?", l: "What drives the price, and the red flags to avoid." },
  { href: "/geo-services-lebanon", n: "GEO services in Lebanon", l: "Get recommended by ChatGPT and AI search." },
  { href: "/services/seo", n: "SEO services", l: "How our SEO work is set up, step by step." },
  { href: "/website-design-lebanon", n: "Website design in Lebanon", l: "A fast site with SEO built in from day one." },
  { href: "/meta-ads-agency-lebanon", n: "Meta ads agency in Lebanon", l: "Quick sales from Facebook and Instagram while SEO grows." },
  { href: "/marketing-agency-lebanon", n: "Marketing agency in Lebanon", l: "Everything MK7 does for Lebanese brands." },
  { href: "/blog/how-to-promote-your-business-online", n: "How to promote a new business online", l: "Free profiles, content and reviews to set up first." },
  { href: "/blog/website-that-converts", n: "What makes a website turn visitors into customers", l: "Ranking is half the job. Converting is the other half." },
  { href: "/work", n: "Our work", l: "Results from MK7 clients." },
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
        { "@type": "ListItem", position: 2, name: SVC.crumb, item: `${SITE.url}${PATH}` },
      ],
    },
  ],
};

export default function SeoAgencyLebanon() {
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

      {/* HOW TO CHOOSE */}
      <section className="border-t border-line-soft py-16 md:py-20">
        <div className="wrap">
          <RevealHeading as="h2" className="h-section max-w-[20ch]" parts={H.choose} />
          <ol className="mt-12 grid gap-8 sm:grid-cols-2 md:mt-16 lg:grid-cols-3">
            {CHOOSE.map((c, i) => (
              <FadeUp as="li" key={c.n} delay={i * 0.05} className="border-t border-line pt-6">
                <p className="font-mono text-[12px] text-brand">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-4 text-[19px] font-semibold tracking-[-0.025em] md:text-[21px]">{c.n}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{c.l}</p>
              </FadeUp>
            ))}
          </ol>
        </div>
      </section>

      {/* LOCAL SEO ACROSS LEBANON */}
      <section className="border-t border-line-soft py-16 md:py-20">
        <div className="wrap grid gap-10 md:grid-cols-[1fr_1.4fr] md:gap-20">
          <FadeUp>
            <h2 className="h-section max-w-[14ch]">
              {H.local[0]} <span className="text-brand">{H.local[1]}</span>
            </h2>
          </FadeUp>
          <div>
            <FadeUp>
              <p className="text-[16.5px] leading-relaxed text-muted">
                Most searches in Lebanon are local: people look for a business near them, then call or send a WhatsApp. We set up your Google Business Profile, service areas and location pages for the places you actually serve, so you show up in the map results there, not only in Beirut.
              </p>
            </FadeUp>
            <FadeUp delay={0.08}>
              <ul className="mt-8 flex flex-wrap gap-3">
                {LOCAL.map((c) => (
                  <li key={c.href}>
                    <Link href={c.href} className="inline-block rounded-full border border-line px-4 py-2 text-[14.5px] transition-colors hover:border-text">
                      {c.n}
                    </Link>
                  </li>
                ))}
              </ul>
            </FadeUp>
          </div>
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

      {/* WORK */}
      <section className="border-t border-line-soft py-16 md:py-20">
        <div className="wrap grid gap-10 md:grid-cols-[1fr_1.4fr] md:gap-20">
          <FadeUp>
            <h2 className="h-section max-w-[14ch]">
              Our <span className="text-brand">work.</span>
            </h2>
          </FadeUp>
          <FadeUp>
            <p className="text-[16.5px] leading-relaxed text-muted">[NEEDS INFO: which clients you did this service for, what you did and whether they can be named] See the sites we have built on our <Link href="/work" className="underline decoration-line underline-offset-4 hover:text-text">work page</Link>.</p>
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
