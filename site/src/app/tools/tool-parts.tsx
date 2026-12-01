import Link from "next/link";
import { RevealHeading, FadeUp } from "@/components/site/reveal";
import { Cta } from "@/components/site/cta";
import { SITE, CTA_HREF, CTA_LABEL } from "@/lib/site";

/* Shared building blocks for the free tools under /tools. Server components only;
   the interactive calculators live in each tool folder (calculator.tsx). */

export type Faq = { q: string; a: string };
export type Explainer = { h: string; p: string[] };
export type RelatedLink = { href: string; label: string; note: string };

export function toolJsonLd({
  path,
  name,
  description,
  faq,
}: {
  path: string;
  name: string;
  description: string;
  faq: Faq[];
}) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name,
        description,
        url: `${SITE.url}${path}`,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Any (runs in the browser)",
        isAccessibleForFree: true,
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        publisher: {
          "@id": `${SITE.url}/#org`,
          "@type": "Organization",
          name: SITE.name,
          url: SITE.url,
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
          {
            "@type": "ListItem",
            position: 2,
            name: "Free tools",
            item: `${SITE.url}/tools`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name,
            item: `${SITE.url}${path}`,
          },
        ],
      },
    ],
  };
}

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function Crumbs({ name }: { name: string }) {
  return (
    <nav aria-label="Breadcrumb" className="text-[13px] text-faint">
      <Link href="/" className="transition-colors hover:text-text">
        Home
      </Link>
      <span className="mx-2">/</span>
      <Link href="/tools" className="transition-colors hover:text-text">
        Free tools
      </Link>
      <span className="mx-2">/</span>
      <span className="text-muted">{name}</span>
    </nav>
  );
}

export function ToolHero({
  name,
  heading,
  lede,
}: {
  name: string;
  heading: (string | { t: string; accent?: boolean })[];
  lede: React.ReactNode;
}) {
  return (
    <section className="pt-32 pb-10 md:pt-44 md:pb-14">
      <div className="wrap">
        <FadeUp instant>
          <Crumbs name={name} />
        </FadeUp>
        <RevealHeading
          as="h1"
          onView={false}
          delay={0.1}
          className="h-display mt-6 max-w-[18ch]"
          parts={heading}
        />
        <FadeUp instant delay={0.4}>
          <p className="lede mt-6 max-w-[56ch]">{lede}</p>
        </FadeUp>
      </div>
    </section>
  );
}

export function Explainers({ items }: { items: Explainer[] }) {
  return (
    <section className="border-t border-line-soft py-16 md:py-20">
      <div className="wrap">
        <div className="grid gap-px overflow-hidden rounded-[6px] border border-line bg-line md:grid-cols-2">
          {items.map((b, i) => (
            <FadeUp key={b.h} delay={i * 0.05} className="bg-bg">
              <div className="h-full p-7 md:p-10">
                <p className="font-mono text-[12px] text-brand">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h2 className="mt-6 text-[22px] font-semibold tracking-[-0.03em] md:text-[24px]">
                  {b.h}
                </h2>
                {b.p.map((t, j) => (
                  <p
                    key={j}
                    className="mt-3 max-w-[52ch] text-[15px] leading-relaxed text-muted"
                  >
                    {t}
                  </p>
                ))}
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FaqList({
  items,
  parts,
}: {
  items: Faq[];
  parts: (string | { t: string; accent?: boolean })[];
}) {
  return (
    <section className="border-t border-line-soft py-16 md:py-20">
      <div className="wrap max-w-3xl">
        <RevealHeading as="h2" className="h-section" parts={parts} />
        <div className="mt-12 divide-y divide-line border-y border-line">
          {items.map((f) => (
            <FadeUp key={f.q}>
              <div className="py-7">
                <h3 className="text-[18px] font-semibold tracking-[-0.02em] md:text-[20px]">
                  {f.q}
                </h3>
                <p className="mt-3 text-[15.5px] leading-relaxed text-muted">
                  {f.a}
                </p>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Related({ links }: { links: RelatedLink[] }) {
  return (
    <section className="border-t border-line-soft py-16 md:py-20">
      <div className="wrap grid gap-10 md:grid-cols-[1fr_1.4fr] md:gap-20">
        <FadeUp>
          <h2 className="h-section max-w-[14ch]">
            Keep <span className="text-brand">reading.</span>
          </h2>
        </FadeUp>
        <ul>
          {links.map((l, i) => (
            <li
              key={l.href}
              className="border-t border-line first:border-t-0 md:first:border-t"
            >
              <FadeUp delay={i * 0.04}>
                <Link
                  href={l.href}
                  className="group flex items-center justify-between gap-5 py-6"
                >
                  <span>
                    <span className="block text-[19px] font-semibold tracking-[-0.025em] md:text-[22px]">
                      {l.label}
                    </span>
                    <span className="mt-1 block text-[14.5px] leading-relaxed text-muted">
                      {l.note}
                    </span>
                  </span>
                  <span className="text-faint transition-all duration-300 group-hover:translate-x-1 group-hover:text-text">
                    →
                  </span>
                </Link>
              </FadeUp>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function ToolCta({
  parts,
  line,
}: {
  parts: (string | { t: string; accent?: boolean })[];
  line: string;
}) {
  return (
    <section className="section-tight border-t border-line-soft">
      <div className="wrap flex flex-col items-center text-center">
        <RevealHeading className="h-section max-w-[18ch]" parts={parts} />
        <FadeUp delay={0.15}>
          <p className="lede mt-6 max-w-[48ch]">{line}</p>
        </FadeUp>
        <FadeUp
          delay={0.2}
          className="mt-10 w-full max-w-[340px] md:w-auto md:max-w-none"
        >
          <Cta href={CTA_HREF} size="lg" className="w-full md:w-auto">
            {CTA_LABEL}
          </Cta>
        </FadeUp>
      </div>
    </section>
  );
}
