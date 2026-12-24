import type { Metadata } from "next";
import Link from "next/link";
import { RevealHeading, FadeUp } from "@/components/site/reveal";
import { Cta } from "@/components/site/cta";
import { SITE, CTA_HREF } from "@/lib/site";
import type { Part } from "@/lib/services";
import { ArShell } from "./ar-shell";
import { PriceBlock, offerSchema, type Plan } from "@/components/site/price-block";

/* Shared template for the Arabic Lebanon landing pages. Mirrors the English landing pages section for section. */

export const AR_CTA_LABEL = "احجز مكالمة استراتيجية مجانية";

export type ArLink = { href: string; n: string; l: string };

export type ArLandingData = {
  path: string; // e.g. "/ar/seo-agency-lebanon"
  enPath: string; // e.g. "/seo-agency-lebanon"
  eyebrow: string;
  lede: string;
  pricing: string;
  h: {
    h1: Part[];
    intro: [string, string];
    get: Part[];
    steps: Part[];
    pricing: [string, string];
    faq: Part[];
    closer: Part[];
  };
  intro: string[];
  get: { n: string; l: string }[];
  steps: { n: string; l: string }[];
  faq: { q: string; a: string }[];
  svc: { name: string; type: string; description: string; crumb: string };
  links: ArLink[];
  /* Optional price cards, WhatsApp text and audience list (mirrors the English pages). */
  plans?: Plan[];
  priceNotes?: string[];
  waText?: string;
  /* true: also show the pricing text above the price cards (the Gulf and Dubai pages). */
  pricingLead?: boolean;
  who?: string[];
  /* Country for the Service schema. Defaults to Lebanon. */
  areaServed?: string;
};

/* Title is absolute so the whole tag stays under 60 characters. */
export function arMetadata({
  title,
  description,
  path,
  enPath,
  fr = true,
}: {
  title: string;
  description: string;
  path: string;
  enPath: string;
  /* false for pages with no French version (the Gulf pages). */
  fr?: boolean;
}): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: path,
      languages: fr
        ? { en: enPath, ar: path, fr: path.replace(/^\/ar/, "/fr"), "x-default": enPath }
        : { en: enPath, ar: path, "x-default": enPath },
    },
    openGraph: {
      type: "website",
      siteName: SITE.name,
      locale: "ar_LB",
      title,
      description,
      url: path,
      images: ["/static/og-image.png"],
    },
  };
}

export function ArCta({ className }: { className?: string }) {
  return (
    <Cta href={CTA_HREF} size="lg" className={className ?? "w-full md:w-auto"}>
      {AR_CTA_LABEL}
    </Cta>
  );
}

export function ArLinkList({ items }: { items: ArLink[] }) {
  return (
    <ul>
      {items.map((s, i) => (
        <FadeUp as="li" key={s.href} delay={i * 0.04} className="border-t border-line first:border-t-0 md:first:border-t">
            <Link href={s.href} className="group flex items-center justify-between gap-5 py-6">
              <span>
                <span className="block text-[19px] font-semibold md:text-[22px]">{s.n}</span>
                <span className="mt-1 block text-[14.5px] leading-relaxed text-muted">{s.l}</span>
              </span>
              <span aria-hidden className="text-faint transition-all duration-300 group-hover:-translate-x-1 group-hover:text-text">
                ←
              </span>
            </Link>
          </FadeUp>
      ))}
    </ul>
  );
}

export function ArFaq({ title, items }: { title: Part[]; items: { q: string; a: string }[] }) {
  return (
    <section className="border-t border-line-soft py-16 md:py-20">
      <div className="wrap max-w-3xl">
        <RevealHeading as="h2" className="h-section" parts={title} />
        <div className="mt-12 divide-y divide-line border-y border-line">
          {items.map((f) => (
            <FadeUp key={f.q}>
              <div className="py-7">
                <h3 className="text-[18px] font-semibold md:text-[20px]">{f.q}</h3>
                <p className="mt-3 text-[15.5px] leading-loose text-muted">{f.a}</p>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ArCloser({ title }: { title: Part[] }) {
  return (
    <section className="section-tight border-t border-line-soft">
      <div className="wrap flex flex-col items-center text-center">
        <RevealHeading className="h-section max-w-[16ch]" parts={title} />
        <FadeUp delay={0.2} className="mt-10 w-full max-w-[340px] md:w-auto md:max-w-none">
          <ArCta />
        </FadeUp>
      </div>
    </section>
  );
}

export function ArLanding({ d }: { d: ArLandingData }) {
  const url = `${SITE.url}${d.path}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: d.svc.name,
        serviceType: d.svc.type,
        description: d.svc.description,
        url,
        inLanguage: "ar",
        provider: { "@type": "MarketingAgency", "@id": `${SITE.url}/#org`, name: SITE.name, url: SITE.url },
        areaServed: { "@type": "Country", name: d.areaServed ?? "Lebanon" },
        ...(d.plans ? { offers: offerSchema(d.plans) } : {}),
      },
      {
        "@type": "FAQPage",
        inLanguage: "ar",
        mainEntity: d.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
      {
        "@type": "BreadcrumbList",
        inLanguage: "ar",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "الرئيسية", item: `${SITE.url}/ar` },
          { "@type": "ListItem", position: 2, name: d.svc.crumb, item: url },
        ],
      },
    ],
  };

  return (
    <ArShell enHref={d.enPath}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="pt-32 pb-12 md:pt-44 md:pb-16">
        <div className="wrap">
          <FadeUp instant>
            <p className="eyebrow">{d.eyebrow}</p>
          </FadeUp>
          <RevealHeading as="h1" onView={false} delay={0.1} className="h-display mt-5 max-w-[15ch]" parts={d.h.h1} />
          <FadeUp instant delay={0.4}>
            <p className="lede mt-6 max-w-[52ch]">{d.lede}</p>
          </FadeUp>
          <FadeUp instant delay={0.55} className="mt-10 w-full max-w-[340px] md:w-auto md:max-w-none">
            <ArCta />
          </FadeUp>
        </div>
      </section>

      {/* INTRO */}
      <section className="border-t border-line-soft py-16 md:py-20">
        <div className="wrap grid gap-10 md:grid-cols-[1fr_1.4fr] md:gap-20">
          <FadeUp>
            <h2 className="h-section max-w-[14ch]">
              {d.h.intro[0]} <span className="text-brand">{d.h.intro[1]}</span>
            </h2>
          </FadeUp>
          <div className="space-y-5">
            {d.intro.map((p) => (
              <FadeUp key={p.slice(0, 24)}>
                <p className="text-[16.5px] leading-loose text-muted">{p}</p>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* WHAT YOU GET */}
      <section className="border-t border-line-soft py-16 md:py-20">
        <div className="wrap">
          <RevealHeading as="h2" className="h-section max-w-[18ch]" parts={d.h.get} />
          <div className="mt-14 grid gap-px overflow-hidden rounded-[6px] border border-line bg-line sm:grid-cols-2 md:mt-20">
            {d.get.map((b, i) => (
              <FadeUp key={b.n} delay={i * 0.06} className="bg-bg">
                <div className="h-full p-7 md:p-10">
                  <p className="font-mono text-[12px] text-brand">{String(i + 1).padStart(2, "0")}</p>
                  <h3 className="mt-10 text-[22px] font-semibold md:text-[26px]">{b.n}</h3>
                  <p className="mt-3 max-w-[46ch] text-[15px] leading-loose text-muted">{b.l}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* HOW WE WORK */}
      <section className="border-t border-line-soft py-16 md:py-20">
        <div className="wrap">
          <RevealHeading as="h2" className="h-section max-w-[18ch]" parts={d.h.steps} />
          <ol className="mt-12 grid gap-8 sm:grid-cols-2 md:mt-16 lg:grid-cols-4">
            {d.steps.map((s, i) => (
              <FadeUp as="li" key={s.n} delay={i * 0.06} className="border-t border-line pt-6">
                  <p className="text-[12px] text-brand">الخطوة {i + 1}</p>
                  <h3 className="mt-4 text-[19px] font-semibold md:text-[21px]">{s.n}</h3>
                  <p className="mt-2 text-[15px] leading-loose text-muted">{s.l}</p>
                </FadeUp>
            ))}
          </ol>
        </div>
      </section>

      {d.who && (
        <section className="border-t border-line-soft py-16 md:py-20">
          <div className="wrap grid gap-10 md:grid-cols-[1fr_1.4fr] md:gap-20">
            <FadeUp>
              <h2 className="h-section max-w-[14ch]">
                لمن هذه <span className="text-brand">الخدمة؟</span>
              </h2>
            </FadeUp>
            <FadeUp>
              <ul className="space-y-3 text-[16.5px] leading-loose text-muted">
                {d.who.map((w) => (
                  <li key={w} className="flex gap-3">
                    <span aria-hidden className="text-brand">✓</span>
                    <span>{w}</span>
                  </li>
                ))}
              </ul>
            </FadeUp>
          </div>
        </section>
      )}

      {/* PRICING */}
      <section className="border-t border-line-soft py-16 md:py-20">
        <div className="wrap grid gap-10 md:grid-cols-[1fr_1.4fr] md:gap-20">
          <FadeUp>
            <h2 className="h-section max-w-[14ch]">
              {d.h.pricing[0]} <span className="text-brand">{d.h.pricing[1]}</span>
            </h2>
          </FadeUp>
          <div>
            {d.plans && d.waText ? (
              <>
                {d.pricingLead && (
                  <FadeUp className="mb-8">
                    <p className="text-[16.5px] leading-loose text-muted">{d.pricing}</p>
                  </FadeUp>
                )}
                <PriceBlock plans={d.plans} notes={d.priceNotes} waText={d.waText} waLabel="راسلنا على WhatsApp" emailLabel="أو أرسل استفسارك بالبريد الإلكتروني" />
              </>
            ) : (
              <>
                <FadeUp>
                  <p className="text-[16.5px] leading-loose text-muted">{d.pricing}</p>
                </FadeUp>
                <FadeUp delay={0.1} className="mt-8 w-full max-w-[340px] md:w-auto md:max-w-none">
                  <ArCta />
                </FadeUp>
              </>
            )}
          </div>
        </div>
      </section>

      <ArFaq title={d.h.faq} items={d.faq} />

      {/* RELATED */}
      <section className="border-t border-line-soft py-16 md:py-20">
        <div className="wrap grid gap-10 md:grid-cols-[1fr_1.4fr] md:gap-20">
          <FadeUp>
            <h2 className="h-section max-w-[14ch]">
              اقرأ <span className="text-brand">أيضاً.</span>
            </h2>
          </FadeUp>
          <ArLinkList items={d.links} />
        </div>
      </section>

      <ArCloser title={d.h.closer} />
    </ArShell>
  );
}
