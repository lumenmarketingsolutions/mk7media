import type { Metadata } from "next";
import Link from "next/link";
import { Shell } from "@/components/site/shell";
import { RevealHeading, FadeUp } from "@/components/site/reveal";
import { SITE } from "@/lib/site";
import { ToolCta, JsonLd } from "./tool-parts";

const DESC = "Free marketing calculators from MK7 Media: plan a Meta ads budget, check your ROAS and break-even ROAS, and scope a new website.";

export const metadata: Metadata = {
  title: { absolute: "Free Marketing Calculators: ROAS, Ad Budget, Website Cost" },
  description: DESC,
  alternates: { canonical: "/tools" },
  openGraph: { title: "Free Marketing Tools and Calculators", description: DESC, url: "/tools", images: ["/static/og-image.png"] },
};

const TOOLS = [
  {
    href: "/tools/meta-ads-budget-calculator",
    name: "Meta ads budget calculator",
    line: "Turn the messages, leads or sales you want each month into a monthly and daily Facebook and Instagram budget.",
  },
  {
    href: "/tools/roas-calculator",
    name: "ROAS and break-even ROAS calculator",
    line: "See your ROAS, profit after ads, break-even ROAS and the most you can pay per purchase, delivery costs included.",
  },
  {
    href: "/tools/website-cost-calculator",
    name: "Website cost calculator",
    line: "Pick a landing page, business site or online store and its features, and get a scope summary to request a quote.",
  },
];

const WHICH = [
  { q: "Planning your first Meta ads campaign?", a: "Start with the Meta ads budget calculator. Enter how many messages, leads or sales you want and what each one usually costs, and it gives you a monthly and daily budget to start from.", href: "/tools/meta-ads-budget-calculator" },
  { q: "Already running ads and not sure they pay?", a: "Use the ROAS calculator. It compares the revenue your ads bring with what each order really costs you, including delivery and refused cash on delivery orders, and tells you the ROAS you need to break even.", href: "/tools/roas-calculator" },
  { q: "Need a new website or online store?", a: "Use the website cost calculator to pick the type of site and the features you need. You get a clear scope you can send us, or any other agency, to get an accurate quote.", href: "/tools/website-cost-calculator" },
];

const FAQ = [
  { q: "Are these tools really free?", a: "Yes. There is no sign up and no email needed. They run in your browser and we do not save what you type." },
  { q: "What is a good ROAS?", a: "There is no single good number. It depends on your margin. A product with a high margin can be profitable at a low ROAS, while a low margin product needs a much higher one. The ROAS calculator shows your own break-even point." },
  { q: "How much should I spend on Meta ads per day?", a: "Enough to get a steady flow of results so Meta can learn. The budget calculator works it out from the number of results you want and what each one costs in your market. Many small businesses start small and raise the budget once the numbers prove out." },
  { q: "Why does the website calculator not show a price?", a: "Prices depend on content, design and integrations that a form cannot see. The calculator builds the scope, which is what any honest quote is based on." },
];

const GUIDES = [
  { href: "/blog/meta-ads-for-beginners", n: "What are Meta ads? A guide for beginners" },
  { href: "/blog/track-whatsapp-sales-meta-ads", n: "Track WhatsApp sales from Meta ads" },
  { href: "/blog/how-to-build-an-offer", n: "How to build an offer people actually want to buy" },
  { href: "/blog/website-that-converts", n: "What makes a website turn visitors into customers" },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      name: "Free marketing tools",
      description: DESC,
      url: `${SITE.url}/tools`,
      hasPart: TOOLS.map((t) => ({ "@type": "WebApplication", name: t.name, url: `${SITE.url}${t.href}` })),
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
        { "@type": "ListItem", position: 2, name: "Free tools", item: `${SITE.url}/tools` },
      ],
    },
  ],
};

export default function ToolsIndex() {
  return (
    <Shell>
      <JsonLd data={jsonLd} />
      <section className="pt-32 pb-12 md:pt-44 md:pb-16">
        <div className="wrap">
          <FadeUp instant>
            <p className="eyebrow">Free tools</p>
          </FadeUp>
          <RevealHeading as="h1" onView={false} delay={0.1} className="h-display mt-5 max-w-[16ch]" parts={["Free marketing", { t: "calculators.", accent: true }]} />
          <FadeUp instant delay={0.4}>
            <p className="lede mt-6 max-w-[50ch]">
              Quick, free calculators for the numbers we get asked about most: ad budgets, return on ad spend and what goes into a website. No sign up, they run
              in your browser.
            </p>
          </FadeUp>
        </div>
      </section>

      <section className="border-t border-line-soft py-16 md:py-20">
        <div className="wrap">
          <div className="grid gap-px overflow-hidden rounded-[6px] border border-line bg-line md:grid-cols-3">
            {TOOLS.map((t, i) => (
              <FadeUp key={t.href} delay={i * 0.06} className="bg-bg">
                <div className="h-full">
                  <Link href={t.href} className="group flex h-full flex-col p-7 md:p-9">
                    <span className="font-mono text-[12px] text-brand">{String(i + 1).padStart(2, "0")}</span>
                    <span className="mt-10 text-[22px] font-semibold tracking-[-0.03em]">{t.name}</span>
                    <span className="mt-3 flex-1 text-[15px] leading-relaxed text-muted">{t.line}</span>
                    <span className="mt-8 text-[14px] text-text transition-colors group-hover:text-brand">
                      Open the tool <span aria-hidden className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
                    </span>
                  </Link>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line-soft py-16 md:py-20">
        <div className="wrap">
          <RevealHeading as="h2" className="h-section max-w-[18ch]" parts={["Which tool", { t: "do you need?", accent: true }]} />
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {WHICH.map((w) => (
              <div key={w.href} className="border-t border-line pt-6">
                <h3 className="text-[19px] font-semibold tracking-[-0.025em]">{w.q}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">{w.a}</p>
                <Link href={w.href} className="mt-4 inline-block text-[14px] text-text transition-colors hover:text-brand">
                  Open it →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line-soft py-16 md:py-20">
        <div className="wrap max-w-3xl">
          <RevealHeading as="h2" className="h-section" parts={["Questions about", { t: "the numbers.", accent: true }]} />
          <div className="mt-12 divide-y divide-line border-y border-line">
            {FAQ.map((f) => (
              <div key={f.q} className="py-7">
                <h3 className="text-[18px] font-semibold tracking-[-0.02em] md:text-[20px]">{f.q}</h3>
                <p className="mt-3 text-[15.5px] leading-relaxed text-muted">{f.a}</p>
              </div>
            ))}
          </div>
          <p className="mt-10 text-[15px] text-muted">Guides that go with these tools:</p>
          <ul className="mt-3 space-y-2">
            {GUIDES.map((g) => (
              <li key={g.href}>
                <Link href={g.href} className="text-[15.5px] text-text underline decoration-line underline-offset-4 hover:decoration-text">
                  {g.n}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ToolCta
        parts={["Rather have us", { t: "run the numbers?", accent: true }]}
        line="Book a free strategy call and we will look at your ads, margins and website with you."
      />
    </Shell>
  );
}
