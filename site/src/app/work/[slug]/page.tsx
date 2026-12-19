import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Shell } from "@/components/site/shell";
import { JsonLd, ORG_REF, crumbs } from "@/components/site/json-ld";
import { RevealHeading, FadeUp } from "@/components/site/reveal";
import { Cta } from "@/components/site/cta";
import { CTA_HREF, CTA_LABEL, SITE, seoTitle } from "@/lib/site";
import { BUILDS, getBuild } from "@/lib/builds";

export function generateStaticParams() {
  return BUILDS.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const b = getBuild(slug);
  if (!b) return {};
  return { title: seoTitle(b.title), description: b.description, alternates: { canonical: `/work/${b.slug}` } };
}

export default async function BuildPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const b = getBuild(slug);
  if (!b) notFound();
  const others = BUILDS.filter((o) => o.slug !== b.slug);

  return (
    <Shell>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "CreativeWork",
              name: b.title,
              description: b.description,
              url: `${SITE.url}/work/${b.slug}`,
              creator: ORG_REF,
              about: { "@type": "WebSite", name: b.name, url: b.url },
            },
            crumbs([["Work", "/work"], [b.name, `/work/${b.slug}`]]),
          ],
        }}
      />

      <section className="pt-32 pb-12 md:pt-44 md:pb-16">
        <div className="wrap max-w-4xl">
          <FadeUp instant>
            <p className="eyebrow">
              <Link href="/work" className="transition-colors hover:text-text">Work</Link>
              <span className="mx-2 text-faint">/</span>
              {b.tag}
            </p>
          </FadeUp>
          <h1 className="h-display mt-5 max-w-[18ch]">{b.name}</h1>
          <p className="lede mt-6 max-w-[56ch]">{b.summary}</p>
          <p className="mt-6 text-[15px] text-muted">
            Platform: <span className="text-text">{b.platform}</span> · Live site:{" "}
            <a href={b.url} target="_blank" rel="noopener" className="text-text underline decoration-line underline-offset-4 hover:decoration-text">
              {b.url.replace("https://", "")}
            </a>
          </p>
        </div>
      </section>

      {[
        ["The challenge", b.challenge],
        ["What we did", b.solution],
      ].map(([h, ps]) => (
        <section key={h as string} className="border-t border-line-soft py-14 md:py-16">
          <div className="wrap grid gap-8 md:grid-cols-[1fr_1.6fr] md:gap-20">
            <h2 className="h-section">{h as string}</h2>
            <div className="space-y-5">
              {(ps as string[]).map((p) => (
                <p key={p.slice(0, 24)} className="text-[16.5px] leading-relaxed text-muted">{p}</p>
              ))}
            </div>
          </div>
        </section>
      ))}

      <section className="border-t border-line-soft py-14 md:py-16">
        <div className="wrap grid gap-8 md:grid-cols-[1fr_1.6fr] md:gap-20">
          <h2 className="h-section">What we built</h2>
          <ul className="list-disc space-y-2 pl-5 text-[16.5px] leading-relaxed text-muted marker:text-brand">
            {b.built.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-line-soft py-14">
        <div className="wrap">
          <p className="text-[14px] text-faint">More work</p>
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-[15.5px]">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/work/${o.slug}`} className="text-muted underline decoration-line underline-offset-4 hover:text-text">{o.name}</Link>
              </li>
            ))}
            <li>
              <Link href="/services/websites" className="text-muted underline decoration-line underline-offset-4 hover:text-text">Website development</Link>
            </li>
            <li>
              <Link href="/shopify-developer-lebanon" className="text-muted underline decoration-line underline-offset-4 hover:text-text">Shopify developer in Lebanon</Link>
            </li>
            <li>
              <Link href="/ecommerce-website-lebanon" className="text-muted underline decoration-line underline-offset-4 hover:text-text">Ecommerce website development in Lebanon</Link>
            </li>
          </ul>
        </div>
      </section>

      <section className="section-tight border-t border-line-soft">
        <div className="wrap flex flex-col items-center text-center">
          <RevealHeading className="h-section max-w-[16ch]" parts={["Want a store", { t: "like this?", accent: true }]} />
          <FadeUp delay={0.2} className="mt-10 w-full max-w-[340px] md:w-auto md:max-w-none">
            <Cta href={CTA_HREF} size="lg" className="w-full md:w-auto">{CTA_LABEL}</Cta>
          </FadeUp>
        </div>
      </section>
    </Shell>
  );
}
