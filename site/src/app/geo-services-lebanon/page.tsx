import type { Metadata } from "next";
import Link from "next/link";
import { Shell } from "@/components/site/shell";
import { RevealHeading, FadeUp } from "@/components/site/reveal";
import { Cta } from "@/components/site/cta";
import { SITE, CTA_HREF, CTA_LABEL } from "@/lib/site";
import type { Part } from "@/lib/services";

/* Landing page for "geo services in lebanon" (generative engine optimisation) searches. */

const PATH = "/geo-services-lebanon";

export const metadata: Metadata = {
  title: { absolute: "GEO Services in Lebanon: Get Recommended by ChatGPT and AI Search" },
  description:
    "GEO services in Lebanon from MK7 Media: get your business found and recommended by ChatGPT, Perplexity, Gemini and Google AI Overviews.",
  alternates: { canonical: PATH, languages: { en: PATH, ar: `/ar${PATH}`, fr: `/fr${PATH}`, "x-default": PATH } },
};

const EYEBROW = "GEO · AI search · Beirut, Lebanon";
const UPDATED = "22 December 2026";
const LEDE =
  "GEO services in Lebanon that help ChatGPT, Perplexity, Gemini and Google's AI answers find your business, understand it and recommend it when buyers ask.";
const PRICING =
  "There is no fixed GEO package that fits every business. The work depends on how many services and locations you have, how clear your facts are online today, and how much content you need. On a free strategy call we check what AI tools say about you now, then give you a clear scope and a quote before any work starts.";
const H = {
  h1: ["GEO services", { t: "in Lebanon.", accent: true }],
  intro: ["Buyers now ask AI", "before they search."],
  get: ["What our GEO", "services", { t: "include.", accent: true }],
  steps: ["How we", { t: "work.", accent: true }],
  sources: ["Where AI tools get", { t: "their answers.", accent: true }],
  pricing: ["GEO pricing", "in Lebanon."],
  faq: ["GEO in Lebanon,", { t: "answered.", accent: true }],
  closer: ["Let's get AI", { t: "to recommend you.", accent: true }],
} satisfies Record<string, Part[]>;

const INTRO = [
  "GEO stands for generative engine optimisation. It is the work of making your business easy for AI tools like ChatGPT, Perplexity, Gemini and Google AI Overviews to find, understand and recommend. When someone asks \"what is a good clinic in Beirut\" or \"which agency builds Shopify stores in Lebanon\", the AI gives a short answer with a few names. GEO is how you become one of them.",
  "MK7 Media is a digital marketing agency in Beirut that does SEO and GEO together. We make your business facts clear and consistent across your website, Google Business Profile and directories, write pages that answer the questions buyers ask AI, and add the structured data that tools read.",
];

const GET = [
  {
    n: "AI visibility check",
    l: "We ask ChatGPT, Perplexity, Gemini and Google what they say about your business and your competitors today, and show you the gaps.",
  },
  {
    n: "Clear business facts",
    l: "Name, services, locations, contact details and proof written the same way everywhere, so AI tools trust and repeat them.",
  },
  {
    n: "Answer-first content",
    l: "Pages that answer the exact questions buyers ask AI, in plain words, with the facts up front where tools can quote them.",
  },
  {
    n: "Structured data and llms.txt",
    l: "Schema markup for your business, services and FAQs, plus an llms.txt file that points AI tools to your key pages.",
  },
  {
    n: "Profiles and mentions",
    l: "Google Business Profile, directories and listings set up and kept consistent, because AI tools check more than your own website.",
  },
];

const STEPS = [
  { n: "Check", l: "We test what AI tools say about you and your competitors for the questions your buyers ask." },
  { n: "Fix the facts", l: "Your website, profiles and listings get consistent, accurate business information." },
  { n: "Publish answers", l: "We add content and structured data that answer buyer questions clearly." },
  { n: "Track and repeat", l: "We re-check AI answers every month and report what changed." },
];

const SOURCES = [
  { n: "Your own website", l: "Clear service pages, an About page with real facts, FAQs written as questions and answers, and structured data. If your site is vague, AI tools fill the gaps with guesses or skip you." },
  { n: "Google Business Profile and reviews", l: "Your category, location, hours and especially your reviews. When people ask for the best business in an area, ratings and review counts carry a lot of weight." },
  { n: "Directories and agency lists", l: "Sites like Clutch, GoodFirms and local business directories. AI tools often cite them, so your listing there should match the facts on your own website." },
  { n: "Articles and \"best of\" lists", l: "Blog posts, news and comparison lists that mention your business by name. Every independent mention is another source that confirms who you are." },
  { n: "Forums and social profiles", l: "Discussions, social media bios and LinkedIn pages. Consistent names, links and descriptions help tools connect all of them to the same business." },
];

const FIRST = [
  "A written check of what ChatGPT, Perplexity, Gemini and Google say about you and your competitors",
  "Your business facts made consistent across your website, Google Business Profile and directories",
  "Answer-first pages for the questions your buyers ask AI tools",
  "Schema markup and an llms.txt file added to your site",
  "A short plan for profiles and mentions on sites AI tools read"
];

const FAQ = [
  {
    q: "What is GEO?",
    a: "GEO, or generative engine optimisation, is the work of getting your business found and recommended in AI answers from tools like ChatGPT, Perplexity, Gemini and Google AI Overviews.",
  },
  {
    q: "Is GEO different from SEO?",
    a: "They overlap. SEO helps your pages rank in Google results. GEO makes sure AI tools understand your business and include it in their answers. Good SEO helps GEO, and we usually do both together.",
  },
  {
    q: "How much do GEO services cost in Lebanon?",
    a: "It depends on the size of your business and how much needs fixing. Book a free strategy call and we will show you what AI tools say about you now and scope the work.",
  },
  {
    q: "Can you guarantee ChatGPT will recommend my business?",
    a: "No. Nobody controls what AI tools answer. What we do is make your business the clearest, most consistent and best documented option, which is what these tools rely on.",
  },
  {
    q: "How long does GEO take?",
    a: "Fixes to your facts and profiles can show up within weeks as tools refresh their sources. Content and mentions build up over a few months.",
  },
  {
    q: "What is the difference between GEO, AEO and AI SEO?",
    a: "They are different names for the same goal. GEO (generative engine optimisation), AEO (answer engine optimisation) and AI SEO all mean getting your business found and quoted in AI answers. The work is the same: clear facts, answer-first content, structured data and consistent mentions across the web.",
  },
  {
    q: "How can I check what ChatGPT says about my business?",
    a: "Open ChatGPT in a temporary chat so your history does not affect the answer, then ask the questions your customers would ask, like \"best bakery in Achrafieh\" or \"what is [your business name]\". Do the same in Perplexity and Gemini. We run this check for you on the free strategy call.",
  },
  {
    q: "Do I need a website for GEO?",
    a: "It helps a lot. AI tools read Google Business Profiles and directories too, but your own website is the one source you fully control. A clear site with your services, areas and FAQs gives them facts to quote.",
  },
  {
    q: "Do you do GEO in Arabic too?",
    a: "Yes. We can publish your key facts and answers in Arabic and English, so you show up whichever language buyers use.",
  },
  {
    q: "Which AI tools do you optimise for?",
    a: "ChatGPT, Perplexity, Gemini and Google AI Overviews. The work is the same for all of them: clear facts, answer-first pages and structured data that these tools can read and quote.",
  },
  {
    q: "Is GEO worth it for a local business in Lebanon?",
    a: "If your buyers ask AI tools for recommendations, such as a clinic, an agency or a supplier, yes. It also helps normal Google search, because the same clear pages and facts serve both.",
  },
  {
    q: "What do you need from me to start GEO?",
    a: "Your website access, your Google Business Profile details and a short call about your services and the areas you serve. We handle the rest.",
  },
];

const SVC = {
  name: "GEO services in Lebanon",
  type: "Generative engine optimisation",
  description: "AI search visibility for businesses in Lebanon: ChatGPT, Perplexity, Gemini and Google AI Overviews.",
  crumb: "GEO services in Lebanon",
};

const LINKS = [
  { href: "/seo-agency-lebanon", n: "SEO company in Lebanon", l: "Rank in Google results as well as AI answers." },
  { href: "/services/seo", n: "SEO services", l: "How our SEO and AI search work is set up." },
  { href: "/blog/google-business-profile-lebanon", n: "Google Business Profile in Lebanon", l: "The listing AI tools and Google Maps both read." },
  { href: "/marketing-agency-lebanon", n: "Marketing agency in Lebanon", l: "Everything MK7 does for Lebanese brands." },
  { href: "/blog/digital-marketing-agencies-beirut", n: "Digital marketing agencies in Beirut", l: "A fair list of agencies, and what to ask each one." },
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

export default function GeoServicesLebanon() {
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

      {/* SOURCES */}
      <section className="border-t border-line-soft py-16 md:py-20">
        <div className="wrap">
          <RevealHeading as="h2" className="h-section max-w-[20ch]" parts={H.sources} />
          <p className="mt-6 max-w-[60ch] text-[16.5px] leading-relaxed text-muted">
            ChatGPT, Perplexity, Gemini and Google AI Overviews build their answers from what they can find and trust online. GEO means being clear and consistent in each of these places.
          </p>
          <ol className="mt-12 grid gap-8 sm:grid-cols-2 md:mt-16 lg:grid-cols-3">
            {SOURCES.map((c, i) => (
              <FadeUp as="li" key={c.n} delay={i * 0.05} className="border-t border-line pt-6">
                <p className="font-mono text-[12px] text-brand">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-4 text-[19px] font-semibold tracking-[-0.025em] md:text-[21px]">{c.n}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{c.l}</p>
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

      {/* FIRST MONTH */}
      <section className="border-t border-line-soft py-16 md:py-20">
        <div className="wrap grid gap-10 md:grid-cols-[1fr_1.4fr] md:gap-20">
          <FadeUp>
            <h2 className="h-section max-w-[14ch]">
              What you get in <span className="text-brand">the first month.</span>
            </h2>
          </FadeUp>
          <FadeUp>
            <ul className="space-y-3 text-[16.5px] leading-relaxed text-muted">
              {FIRST.map((w) => (
                <li key={w} className="flex gap-3">
                  <span aria-hidden className="text-brand">✓</span>
                  <span>{w}</span>
                </li>
              ))}
            </ul>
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
