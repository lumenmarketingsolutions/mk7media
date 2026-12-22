import Link from "next/link";
import type { Metadata } from "next";
import { Nav } from "@/components/site/nav";
import { Cta } from "@/components/site/cta";
import { HeroDashboard } from "@/components/site/hero-dashboard";
import { Dock } from "@/components/site/dock";
import { GoogleRating } from "@/components/site/google-rating";
import { RevealHeading, FadeUp } from "@/components/site/reveal";
import { Proof } from "@/components/site/proof";
import { ServicesGrid } from "@/components/site/services-grid";
import { Results } from "@/components/site/results";
import { Based } from "@/components/site/based";
import { Faq } from "@/components/site/faq";
import { FAQS } from "@/lib/faqs";
import { Footer } from "@/components/site/footer";
import { CTA_HREF, CTA_LABEL, SITE, ABOUT_MK7, TEAM_SIZE } from "@/lib/site";
import { FOUNDER_REF } from "@/components/site/json-ld";

/* Canonical for the home page (other pages set their own). */
export const metadata: Metadata = { alternates: { canonical: "/" } };

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "MarketingAgency",
      "@id": `${SITE.url}/#org`,
      name: SITE.name,
      url: SITE.url,
      logo: `${SITE.url}/static/favicon.svg`,
      description: ABOUT_MK7,
      slogan: "The AI-powered marketing agency that helps businesses grow",
      numberOfEmployees: { "@type": "QuantitativeValue", value: TEAM_SIZE },
      image: `${SITE.url}/static/og-image.png`,
      address: { "@type": "PostalAddress", addressLocality: "Beirut", addressRegion: "Beirut", addressCountry: "LB" },
      geo: { "@type": "GeoCoordinates", latitude: 33.8938, longitude: 35.5018 },
      hasMap: "https://www.google.com/maps?cid=8181574126730564263",
      /* Matches the Google Business Profile (open 24 hours, replies on WhatsApp) */
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: "00:00",
        closes: "23:59",
      },
      areaServed: ["LB", "AE", "SA", "QA", "KW", "CY", "JO", "IQ", "US", "CA", "GB", "AU", "FR"],
      availableLanguage: ["English", "Arabic", "French"],
      telephone: `+${SITE.whatsapp}`,
      email: SITE.email,
      contactPoint: { "@type": "ContactPoint", contactType: "sales", telephone: `+${SITE.whatsapp}`, email: SITE.email, availableLanguage: ["English", "Arabic", "French"] },
      sameAs: [
        "https://www.google.com/maps?cid=8181574126730564263",
        "https://clutch.co/profile/mk7-media",
        "https://themanifest.com/company/mk7-media",
        "https://www.designrush.com/agency/profile/mk7-media",
        "https://www.goodfirms.co/company/mk7-media",
        "https://www.sortlist.com/agency/mk7-media",
        "https://www.linkedin.com/company/mk7media/",
        "https://techbehemoths.com/company/mk7-media",
        "https://www.youtube.com/@mk7mediaagency",
        "https://www.trustpilot.com/review/mk7media.com",
        "https://dribbble.com/marykate-zareh-ghazarian",
        "https://www.f6s.com/mk7-media",
      ],
      foundingDate: "2023",
      founder: FOUNDER_REF,
      knowsAbout: ["Meta Ads", "Google Ads", "Shopify", "WhatsApp marketing", "GoHighLevel CRM", "SEO", "AI search visibility", "AI automation", "AI agents", "Custom software"],
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <Nav />
      <main className="relative z-10 bg-bg shadow-[0_40px_60px_-20px_rgba(0,0,0,0.9)]">
        {/* HERO */}
        <section className="relative overflow-hidden pt-32 pb-20 md:pt-44 md:pb-28">
          <div aria-hidden className="grid-backdrop absolute inset-0 opacity-60" />
          <div className="wrap relative">
            <div className="mx-auto max-w-3xl text-center">
              <FadeUp instant>
                <p className="eyebrow"><Link href="/marketing-agency-lebanon" className="transition-colors hover:text-text">Marketing agency based in Beirut, Lebanon</Link></p>
              </FadeUp>
              <RevealHeading
                as="h1"
                onView={false}
                delay={0.1}
                className="h-display mt-5"
                parts={["Your brand, growing", "\n", { t: "while you sleep.", accent: true }]}
              />
              <FadeUp instant delay={0.5}>
                <p className="lede mx-auto mt-6 max-w-[44ch]">
                  Meta and Google ads, Shopify stores, WhatsApp automation and CRMs. Built and run by one team.
                </p>
                <div className="mt-10 flex flex-col items-center justify-center gap-5 sm:flex-row sm:gap-8">
                  <Cta href={CTA_HREF} size="lg">
                    {CTA_LABEL}
                  </Cta>
                  <Cta href="#results" variant="link">
                    See the results
                  </Cta>
                </div>
              </FadeUp>
            </div>

            <FadeUp instant delay={0.7} className="mt-8 flex justify-center">
              <GoogleRating />
            </FadeUp>

            <div className="mx-auto mt-20 max-w-[1040px] md:mt-24">
              <HeroDashboard />
            </div>
          </div>
        </section>

        {/* DOCK: a separator and a shortcut to every service */}
        <section className="pb-8 md:pb-4">
          <div className="wrap flex flex-col items-center">
            <FadeUp>
              <p className="text-center text-[15px] text-muted md:text-[17px]">Where do you want to grow?</p>
            </FadeUp>
            <FadeUp delay={0.1} className="mt-8">
              <Dock />
            </FadeUp>
          </div>
        </section>

        <Proof />
        <ServicesGrid />
        <Based />
        <Results />
        <Faq />
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
