import type { Metadata } from "next";
import Link from "next/link";
import { Shell } from "@/components/site/shell";
import { RevealHeading, FadeUp } from "@/components/site/reveal";
import { SITE } from "@/lib/site";
import { ToolCta, JsonLd } from "./tool-parts";

const DESC = "Free marketing calculators from MK7 Media: plan a Meta ads budget, check your ROAS and break-even ROAS, and scope a new website.";

export const metadata: Metadata = {
  title: "Free Marketing Tools and Calculators",
  description: DESC,
  alternates: { canonical: "/tools" },
  openGraph: { title: "Free Marketing Tools and Calculators", description: DESC, url: "/tools" },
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

      <ToolCta
        parts={["Rather have us", { t: "run the numbers?", accent: true }]}
        line="Book a free strategy call and we will look at your ads, margins and website with you."
      />
    </Shell>
  );
}
