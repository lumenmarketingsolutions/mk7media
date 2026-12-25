import Link from "next/link";
import { RevealHeading, FadeUp } from "@/components/site/reveal";
import { Cta } from "@/components/site/cta";
import { SITE, CTA_HREF } from "@/lib/site";
import { DUBAI_PAGES, DUBAI_GUIDES } from "@/lib/dubai";
import { PriceBlock, offerSchema } from "@/components/site/price-block";
import { allPlans, overviewPlans, priceNotes, usdLabel, withAed, PRICE_LABELS } from "@/lib/prices";
import { COUNTRIES, CITIES, ISO, LABELS, PRICE_SECTION, countryPath, cityPath, type Country, type Locale } from "@/lib/countries";

/* Lebanon service pages, linked from the Lebanon city pages. */
const LEBANON_SERVICES = [
  { href: "/seo-agency-lebanon", name: "SEO company in Lebanon" },
  { href: "/social-media-marketing-lebanon", name: "Social media agency in Lebanon" },
  { href: "/google-ads-agency-lebanon", name: "Google Ads agency in Lebanon" },
  { href: "/meta-ads-agency-lebanon", name: "Meta ads agency in Lebanon" },
  { href: "/website-design-lebanon", name: "Website design in Lebanon" },
  { href: "/ecommerce-website-lebanon", name: "Ecommerce websites in Lebanon" },
  { href: "/shopify-developer-lebanon", name: "Shopify developer in Lebanon" },
  { href: "/email-sms-marketing-lebanon", name: "Email and SMS marketing in Lebanon" },
  { href: "/geo-services-lebanon", name: "AI search (GEO) services in Lebanon" },
];

/* One template for every country page, in any locale. Content comes from lib/countries/*.json. */
export function CountryLanding({ c, locale, city = false }: { c: Country; locale: Locale; city?: boolean }) {
  const L = LABELS[locale];
  const P = PRICE_SECTION[locale];
  const path = city ? cityPath(c.slug) : countryPath(locale, c.slug);
  const others = city
    ? CITIES.filter((o) => o.slug !== c.slug).map((o) => ({ href: cityPath(o.slug), name: o.country }))
    : [{ href: "/marketing-agency-lebanon", name: "Lebanon" }, ...COUNTRIES.en.filter((o) => o.slug !== c.slug).map((o) => ({ href: countryPath("en", o.slug), name: o.country }))];
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: c.title.split(" | ")[0],
        url: `${SITE.url}${path}`,
        provider: { "@id": `${SITE.url}/#org` },
        areaServed: city
          ? { "@type": "City", name: c.country, containedInPlace: { "@type": "Country", name: "Lebanon" } }
          : { "@type": "Country", name: c.country, identifier: ISO[c.slug] },
        inLanguage: locale,
        ...(city ? {} : { offers: offerSchema(allPlans(locale)) }),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
          ...(city ? [{ "@type": "ListItem", position: 2, name: "Lebanon", item: `${SITE.url}/marketing-agency-lebanon` }] : []),
          { "@type": "ListItem", position: city ? 3 : 2, name: c.country, item: `${SITE.url}${path}` },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: c.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="pt-32 pb-12 md:pt-44 md:pb-16">
        <div className="wrap">
          <FadeUp instant>
            <p className="eyebrow">{c.eyebrow}</p>
          </FadeUp>
          <RevealHeading as="h1" onView={false} delay={0.1} className="h-display mt-5 max-w-[15ch]" parts={[c.h1a, { t: c.h1b, accent: true }]} />
          <FadeUp instant delay={0.4}>
            <p className="lede mt-6 max-w-[48ch]">{c.lede}</p>
          </FadeUp>
          <FadeUp instant delay={0.55} className="mt-10 w-full max-w-[340px] md:w-auto md:max-w-none">
            <Cta href={CTA_HREF} size="lg" className="w-full md:w-auto">
              {L.cta}
            </Cta>
          </FadeUp>
        </div>
      </section>

      <section className="border-t border-line-soft py-16 md:py-20">
        <div className="wrap grid gap-10 md:grid-cols-[1fr_1.4fr] md:gap-20">
          <FadeUp>
            <h2 className="h-section max-w-[14ch]">
              {c.h1a} <span className="text-brand">{c.h1b}</span>
            </h2>
          </FadeUp>
          <div className="space-y-5">
            {c.intro.map((t) => (
              <FadeUp key={t.slice(0, 24)}>
                <p className="text-[16.5px] leading-relaxed text-muted">{t}</p>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line-soft py-16 md:py-20">
        <div className="wrap">
          <RevealHeading as="h2" className="h-section max-w-[18ch]" parts={[L.why, { t: L.whyAccent, accent: true }]} />
          <div className="mt-14 grid gap-px overflow-hidden rounded-[6px] border border-line bg-line sm:grid-cols-2 md:mt-20">
            {c.why.map((b, i) => (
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

      <section className="border-t border-line-soft py-16 md:py-20">
        <div className="wrap">
          <RevealHeading as="h2" className="h-section max-w-[18ch]" parts={[L.sectors, { t: L.sectorsAccent, accent: true }]} />
          <div className="mt-12 grid gap-px overflow-hidden rounded-[6px] border border-line bg-line sm:grid-cols-2">
            {c.sectors.map((b) => (
              <div key={b.n} className="bg-bg p-7 md:p-8">
                <h3 className="text-[19px] font-semibold tracking-[-0.025em]">{b.n}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">{b.l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {c.local && c.local.length > 0 && (
        <section className="border-t border-line-soft py-16 md:py-20">
          <div className="wrap">
            <RevealHeading as="h2" className="h-section max-w-[18ch]" parts={[L.local, { t: `${c.in}.`, accent: true }]} />
            <div className="mt-12 grid gap-px overflow-hidden rounded-[6px] border border-line bg-line sm:grid-cols-2">
              {c.local.map((b) => (
                <div key={b.n} className="bg-bg p-7 md:p-8">
                  <h3 className="text-[19px] font-semibold tracking-[-0.025em]">{b.n}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted">{b.l}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {!city && (
        <section className="border-t border-line-soft py-16 md:py-20">
          <div className="wrap">
            <RevealHeading as="h2" className="h-section max-w-[18ch]" parts={[P.prices, { t: `${c.in}.`, accent: true }]} />
            <FadeUp>
              <p className="mt-8 max-w-[60ch] text-[16.5px] leading-relaxed text-muted">{P.intro}</p>
            </FadeUp>
            <div className="mt-12">
              {/* UAE (English and Arabic): approximate dirham amounts under the USD prices. */}
              {c.slug === "uae" && (locale === "en" || locale === "ar") ? (
                <PriceBlock plans={withAed(overviewPlans(locale), locale)} notes={priceNotes(locale, { aed: true }).slice(1)} waText={P.wa(c.in)} {...PRICE_LABELS[locale]} />
              ) : (
                <PriceBlock plans={(c.slug === "canada" || c.slug === "australia") ? usdLabel(overviewPlans(locale)) : overviewPlans(locale)} waText={P.wa(c.in)} {...PRICE_LABELS[locale]} />
              )}
            </div>
          </div>
        </section>
      )}

      <section className="border-t border-line-soft py-16 md:py-20">
        <div className="wrap max-w-3xl">
          <RevealHeading as="h2" className="h-section" parts={[L.faq, { t: `${c.in}.`, accent: true }]} />
          <div className="mt-12 divide-y divide-line border-y border-line">
            {c.faq.map((f) => (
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

      {!city && locale === "en" && c.slug === "uae" && (
        <section className="border-t border-line-soft py-14">
          <div className="wrap">
            <p className="text-[14px] text-faint">Our services in Dubai</p>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
              {DUBAI_PAGES.filter((o) => o.href !== "/marketing-agency/uae").map((o) => (
                <li key={o.href}>
                  <Link href={o.href} className="text-muted hover:text-text">{o.name}</Link>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-[14px] text-faint">Guides for Dubai businesses</p>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
              {DUBAI_GUIDES.map((o) => (
                <li key={o.href}>
                  <Link href={o.href} className="text-muted hover:text-text">{o.name}</Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {city && (
        <section className="border-t border-line-soft py-14">
          <div className="wrap">
            <p className="text-[14px] text-faint">Our services in Lebanon</p>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
              {LEBANON_SERVICES.map((o) => (
                <li key={o.href}>
                  <Link href={o.href} className="text-muted hover:text-text">{o.name}</Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {!city && (locale === "en" || locale === "el" || locale === "ar" || locale === "ru") && c.pages?.length ? (
        <section className="border-t border-line-soft py-14">
          <div className="wrap">
            <p className="text-[14px] text-faint">{locale === "el" ? "Οι υπηρεσίες μας" : locale === "ar" ? "خدماتنا" : locale === "ru" ? "Наши услуги" : "Our services"} {c.in}</p>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
              {c.pages.map((o) => (
                <li key={o.href}>
                  <Link href={o.href} className="text-muted hover:text-text">{o.name}</Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <section className="border-t border-line-soft py-14">
        <div className="wrap" dir="ltr" lang="en">
          <p className="text-[14px] text-faint">{city ? "Other areas in Lebanon" : L.others}</p>
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
            {others.map((o) => (
              <li key={o.href}>
                <Link href={o.href} className="text-muted hover:text-text">{o.name}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-tight border-t border-line-soft">
        <div className="wrap flex flex-col items-center text-center">
          <RevealHeading className="h-section max-w-[16ch]" parts={[L.ready, { t: `${c.in}?`, accent: true }]} />
          <FadeUp delay={0.2} className="mt-10 w-full max-w-[340px] md:w-auto md:max-w-none">
            <Cta href={CTA_HREF} size="lg" className="w-full md:w-auto">
              {L.cta}
            </Cta>
          </FadeUp>
        </div>
      </section>
    </>
  );
}
