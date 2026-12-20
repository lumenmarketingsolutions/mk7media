import type { Metadata } from "next";
import Link from "next/link";
import { Shell } from "@/components/site/shell";
import { RevealHeading, FadeUp } from "@/components/site/reveal";
import { Cta } from "@/components/site/cta";
import { JsonLd, ORG_REF, crumbs } from "@/components/site/json-ld";
import { SITE } from "@/lib/site";

/* Lead magnet: free website or ads audit, requested on WhatsApp. Approved by MaryKate before publishing. */

const PATH = "/free-audit";
const wa = (text: string) => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
const WA_SITE = wa("Hi MK7, I'd like a free website audit. My website is: ");
const WA_ADS = wa("Hi MK7, I'd like a free ads audit. I advertise on: ");

export const metadata: Metadata = {
  title: "Free Website or Ads Audit",
  description:
    "Get a free audit of your website or your Meta and Google ads from MK7 Media in Beirut: what is costing you sales and the first fixes to make. Request it on WhatsApp.",
  alternates: { canonical: PATH },
};

const WEBSITE = [
  "Speed and how the site works on a phone",
  "Whether visitors can reach you on WhatsApp in one tap",
  "Product or service pages: what is missing before people buy",
  "Tracking: are sales, leads and WhatsApp clicks being measured",
  "Google basics: titles, Search Console and your Google Business Profile",
];
const ADS = [
  "Campaign structure, audiences and budget split",
  "Pixel, Conversions API and Google tags: are real sales reported",
  "Creative: which ads work and why",
  "Where WhatsApp and DM sales are being missed in your numbers",
  "The first three changes we would make",
];
const FAQ = [
  { q: "Is the audit really free?", a: "Yes. There is no cost and no obligation to work with us afterwards." },
  {
    q: "What do I get?",
    a: "A short list of what is holding back sales on your website or in your ads, in plain words, and the first fixes we would make. We go through it with you on a call or on WhatsApp.",
  },
  {
    q: "What do you need from me?",
    a: "For a website audit, just your website link. For an ads audit, view access to your ad account, which you can remove at any time.",
  },
  { q: "Who does the audit?", a: "MK7 Media's team in Beirut, led by founder Marykate Ghazarian." },
];

export default function FreeAudit() {
  return (
    <Shell>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            { "@type": "WebPage", name: "Free website or ads audit", url: `${SITE.url}${PATH}`, about: ORG_REF },
            { "@type": "FAQPage", mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
            crumbs([["Free audit", PATH]]),
          ],
        }}
      />
      <section className="pt-32 pb-12 md:pt-40 md:pb-16">
        <div className="wrap">
          <FadeUp instant>
            <p className="eyebrow">Free audit · Beirut, Lebanon</p>
          </FadeUp>
          <RevealHeading as="h1" onView={false} delay={0.1} className="h-display mt-5 max-w-[16ch]" parts={["Find out what's", { t: "costing you sales.", accent: true }]} />
          <FadeUp delay={0.3}>
            <p className="lede mt-6 max-w-[48ch]">
              Get a free audit of your website or your Meta and Google ads from MK7 Media, a digital marketing agency in Beirut. We show you what is
              holding back sales and the first fixes to make, with no obligation.
            </p>
          </FadeUp>
          <FadeUp delay={0.45} className="mt-10 flex flex-col gap-3 sm:flex-row">
            <span data-cta="audit-website">
              <Cta href={WA_SITE} size="lg" className="w-full sm:w-auto">
                Get a free website audit
              </Cta>
            </span>
            <span data-cta="audit-ads">
              <Cta href={WA_ADS} size="lg" className="w-full sm:w-auto">
                Get a free ads audit
              </Cta>
            </span>
          </FadeUp>
        </div>
      </section>

      <section className="border-t border-line-soft py-16 md:py-20">
        <div className="wrap grid gap-12 md:grid-cols-2">
          {[
            { t: "What the website audit covers", items: WEBSITE },
            { t: "What the ads audit covers", items: ADS },
          ].map((b) => (
            <FadeUp key={b.t}>
              <h2 className="text-[24px] font-semibold tracking-[-0.03em] md:text-[28px]">{b.t}</h2>
              <ul className="mt-6 space-y-3">
                {b.items.map((i) => (
                  <li key={i} className="border-t border-line pt-3 text-[15.5px] leading-relaxed text-muted">
                    {i}
                  </li>
                ))}
              </ul>
            </FadeUp>
          ))}
        </div>
      </section>

      <section className="border-t border-line-soft py-16 md:py-20">
        <div className="wrap max-w-3xl">
          <RevealHeading as="h2" className="h-section" parts={["Free audit,", { t: "answered.", accent: true }]} />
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
          <p className="mt-10 text-[15px] text-muted">
            Prefer a form? <Link href="/contact" className="text-text underline decoration-line underline-offset-4">Send us your details</Link> and we will
            message you.
          </p>
        </div>
      </section>
    </Shell>
  );
}
