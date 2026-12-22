import { seoTitle } from "@/lib/site";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Shell } from "@/components/site/shell";
import { Cta } from "@/components/site/cta";
import { RevealHeading, FadeUp } from "@/components/site/reveal";
import { ServiceHeroVisual } from "@/components/site/service-hero-visual";
import { ServiceBlock, ServiceFaq, ServiceCloser } from "@/components/site/service-blocks";
import { SERVICE_DEFS, getService } from "@/lib/services";
import GUIDES from "@/lib/service-guides.json";
import { RELATED } from "@/lib/service-related";

type Guide = { heading: string[]; sections: { h: string; p: string[]; list?: string[] }[]; faqs: { q: string; a: string }[] };
import { CTA_HREF, CTA_LABEL, SITE } from "@/lib/site";

/* Each service links to its Lebanon landing page (internal linking for "… in Lebanon" searches). */
const LEBANON: Record<string, { href: string; label: string }> = {
  seo: { href: "/seo-agency-lebanon", label: "SEO company in Lebanon" },
  "paid-ads": { href: "/meta-ads-agency-lebanon", label: "Meta ads agency in Lebanon" },
  "meta-ads": { href: "/meta-ads-agency-lebanon", label: "Meta ads agency in Lebanon" },
  "google-ads": { href: "/google-ads-agency-lebanon", label: "Google Ads agency in Lebanon" },
  "shopify-development": { href: "/shopify-developer-lebanon", label: "Shopify developer in Lebanon" },
  websites: { href: "/website-design-lebanon", label: "Website design in Lebanon" },
  ecommerce: { href: "/ecommerce-website-lebanon", label: "Ecommerce website development in Lebanon" },
  crm: { href: "/email-sms-marketing-lebanon", label: "Email and SMS marketing in Lebanon" },
  "content-social": { href: "/social-media-marketing-lebanon", label: "Social media agency in Lebanon" },
};

export function generateStaticParams() {
  return SERVICE_DEFS.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return {
    title: seoTitle(s.seoTitle),
    description: s.seoDescription,
    alternates: { canonical: `/services/${s.slug}` },
    openGraph: { title: `${s.seoTitle} | MK7 Media`, description: s.seoDescription, url: `/services/${s.slug}`, images: ["/static/og-image.png"] },
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();

  const others = SERVICE_DEFS.filter((x) => x.slug !== s.slug);
  const guide = (GUIDES as Record<string, Guide>)[s.slug];
  const faqs = guide ? [...s.faqs, ...guide.faqs] : s.faqs;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: s.name,
        serviceType: s.name,
        description: s.answer,
        url: `${SITE.url}/services/${s.slug}`,
        provider: { "@id": `${SITE.url}/#org` },
        areaServed: ["Lebanon", "United Arab Emirates", "Qatar", "Saudi Arabia", "United States", "Canada"],
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
          { "@type": "ListItem", position: 2, name: "Services", item: `${SITE.url}/services` },
          { "@type": "ListItem", position: 3, name: s.name, item: `${SITE.url}/services/${s.slug}` },
        ],
      },
    ],
  };

  return (
    <Shell>
      {/* HERO: text left, the outcome on the right */}
      <section className="relative overflow-hidden pt-32 pb-16 md:pt-40 md:pb-20">
        <div aria-hidden className="grid-backdrop absolute inset-0 opacity-50" />
        <div className="wrap relative grid items-center gap-16 md:grid-cols-[1.05fr_1fr] md:gap-14">
          <div>
            <FadeUp instant>
              <p className="eyebrow">
                <Link href="/services" className="transition-colors hover:text-text">
                  Services
                </Link>
                <span className="mx-2 text-faint">/</span>
                {s.eyebrow}
              </p>
            </FadeUp>
            <RevealHeading as="h1" onView={false} delay={0.1} className="h-display mt-5 max-w-[14ch]" parts={s.title} />
            <FadeUp instant delay={0.45}>
              <p className="lede mt-6 max-w-[42ch]">{s.lede}</p>
              {LEBANON[s.slug] && (
                <p className="mt-4 text-[15px] text-muted">
                  Business in Lebanon? See our{" "}
                  <Link href={LEBANON[s.slug].href} className="text-text underline decoration-line underline-offset-4 transition-colors hover:decoration-text">
                    {LEBANON[s.slug].label}
                  </Link>{" "}
                  page.
                </p>
              )}
              <div className="mt-10 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-8">
                <Cta href={CTA_HREF} size="lg">
                  {CTA_LABEL}
                </Cta>
                <Cta href="/work" variant="link">
                  See results
                </Cta>
              </div>
            </FadeUp>
          </div>
          <FadeUp instant delay={0.3}>
            <ServiceHeroVisual kind={s.visual} />
          </FadeUp>
        </div>
      </section>

      {/* SHORT ANSWER: 40 to 60 words, quotable by Google and AI tools */}
      <section className="border-t border-line-soft py-12 md:py-16">
        <div className="wrap max-w-3xl">
          <p className="eyebrow">Short answer</p>
          <p className="mt-4 text-[19px] leading-relaxed tracking-[-0.01em] text-text md:text-[22px]">{s.answer}</p>
        </div>
      </section>

      {s.blocks.map((b, i) => (
        <ServiceBlock key={i} b={b} />
      ))}

      {LEBANON[s.slug] && (
        <section className="border-t border-line-soft py-12 md:py-14">
          <div className="wrap flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[17px] tracking-[-0.01em] text-muted">Based in Lebanon? See how we do this for Lebanese businesses.</p>
            <Link href={LEBANON[s.slug].href} className="group inline-flex items-center gap-2 text-[16px] font-medium tracking-[-0.02em]">
              {LEBANON[s.slug].label}
              <span className="text-faint transition-all group-hover:translate-x-0.5 group-hover:text-text">→</span>
            </Link>
          </div>
        </section>
      )}

      {guide && (
        <section className="border-t border-line-soft py-16 md:py-24">
          <div className="wrap max-w-3xl">
            <RevealHeading as="h2" className="h-section" parts={[guide.heading[0], { t: guide.heading[1], accent: true }]} />
            <div className="mt-12 space-y-12">
              {guide.sections.map((g) => (
                <div key={g.h}>
                  <h3 className="text-[21px] font-semibold tracking-[-0.025em] md:text-[24px]">{g.h}</h3>
                  {g.p.map((p) => (
                    <p key={p.slice(0, 24)} className="mt-4 text-[16px] leading-relaxed text-muted">
                      {p}
                    </p>
                  ))}
                  {g.list && (
                    <ul className="mt-4 list-disc space-y-2 pl-5 text-[16px] leading-relaxed text-muted marker:text-brand">
                      {g.list.map((l) => (
                        <li key={l.slice(0, 24)}>{l}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <ServiceFaq faqs={faqs} />
      <ServiceCloser title={s.closer} />

      {/* related services, work and guides */}
      <section className="border-t border-line-soft py-16 md:py-20">
        <div className="wrap">
          <p className="eyebrow">Related services and work</p>
          <ul className="mt-8 grid gap-px overflow-hidden rounded-[6px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {(RELATED[s.slug] ?? others.slice(0, 4).map((o) => ({ href: `/services/${o.slug}`, label: o.name }))).map((o) => (
              <li key={o.href} className="bg-bg">
                <Link href={o.href} className="group flex h-full items-center justify-between gap-4 p-6 transition-colors hover:bg-[#0e0e11]">
                  <span className="text-[16px] font-medium tracking-[-0.02em]">{o.label}</span>
                  <span className="text-faint transition-all group-hover:translate-x-0.5 group-hover:text-text">→</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-[15px] text-muted">
            Prefer to talk first?{" "}
            <a href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(`Hi MK7, I'm interested in ${s.name}.`)}`} className="text-text underline decoration-line underline-offset-4 hover:decoration-text">
              Message us on WhatsApp
            </a>{" "}
            or{" "}
            <Link href="/contact" className="text-text underline decoration-line underline-offset-4 hover:decoration-text">
              send the contact form
            </Link>
            .
          </p>
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </Shell>
  );
}
