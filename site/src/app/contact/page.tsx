import type { Metadata } from "next";
import { Shell } from "@/components/site/shell";
import { JsonLd, ORG_REF, crumbs } from "@/components/site/json-ld";
import { RevealHeading, FadeUp } from "@/components/site/reveal";
import { ContactForm } from "@/components/site/contact-form";
import { AppIcon } from "@/components/site/app-icons";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Book a Free Strategy Call",
  description: "Tell us where you want to grow. MK7 Media will reach out on WhatsApp to set up a free strategy call. Based in Beirut, working worldwide.",
  alternates: { canonical: "/contact" },
};

const NEXT = [
  { n: "We reach out", l: "On WhatsApp, usually the same day." },
  { n: "We talk", l: "Where you are, where you want to be." },
  { n: "You get a plan", l: "Exactly what we would do. Yours to keep." },
];

const FAQ = [
  { q: "Is the strategy call really free?", a: "Yes. The call is free and there is no obligation. You leave with a clear plan of what we would do for your business, and it is yours to keep either way." },
  { q: "How fast will MK7 Media reply?", a: "We reach out on WhatsApp, usually the same day. If you prefer, message us directly on WhatsApp at " + SITE.whatsappPretty + "." },
  { q: "What should I prepare for the call?", a: "Your website or Instagram link, what you sell, and what you want more of: leads, orders, calls or bookings. If you already run ads, tell us roughly what you spend and what it brings back." },
  { q: "Which services can I ask about?", a: "Meta and Google ads, Shopify stores and websites, WhatsApp automation and sales tracking, CRM systems, AI automation, content and social media, and SEO." },
  { q: "Do you only work with businesses in Lebanon?", a: "No. MK7 Media is based in Beirut and works with businesses in Lebanon, the Gulf and worldwide, all handled remotely." },
];

export default function Contact() {
  return (
    <Shell>
      <JsonLd data={{ "@context": "https://schema.org", "@graph": [
        { "@type": "ContactPage", name: "Contact MK7 Media", url: "https://mk7media.com/contact", about: ORG_REF },
        { ...ORG_REF, telephone: `+${SITE.whatsapp}`, email: SITE.email, address: { "@type": "PostalAddress", addressLocality: "Beirut", addressCountry: "LB" },
          contactPoint: { "@type": "ContactPoint", contactType: "sales", telephone: `+${SITE.whatsapp}`, email: SITE.email, availableLanguage: ["English", "Arabic"] } },
        { "@type": "FAQPage", mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
        crumbs([["Contact", "/contact"]]),
      ] }} />
      <section className="pt-32 pb-24 md:pt-44 md:pb-32">
        <div className="wrap grid gap-16 md:grid-cols-[1fr_1.25fr] md:gap-20">
          <div>
            <FadeUp instant>
              <p className="eyebrow">Free strategy call</p>
            </FadeUp>
            <RevealHeading as="h1" onView={false} delay={0.1} className="h-display mt-5 max-w-[11ch]" parts={["Let's see", { t: "what's possible.", accent: true }]} />
            <FadeUp instant delay={0.4}>
              <ol className="mt-12 space-y-0">
                {NEXT.map((x, i) => (
                  <li key={x.n} className="grid grid-cols-[36px_1fr] border-t border-line py-5">
                    <span className="font-mono text-[12px] text-brand">0{i + 1}</span>
                    <span>
                      <span className="block text-[16px] font-medium tracking-[-0.02em]">{x.n}</span>
                      <span className="mt-1 block text-[14px] text-muted">{x.l}</span>
                    </span>
                  </li>
                ))}
              </ol>
              <a
                href={`https://wa.me/${SITE.whatsapp}`}
                className="mt-10 inline-flex items-center gap-3 text-[14px] text-muted transition-colors hover:text-text"
              >
                <span className="block size-7">
                  <AppIcon.whatsapp />
                </span>
                Prefer to message? {SITE.whatsappPretty}
              </a>
            </FadeUp>
          </div>
          <FadeUp instant delay={0.2}>
            <ContactForm />
          </FadeUp>
        </div>
      </section>
      <section className="pb-24 md:pb-32">
        <div className="wrap max-w-3xl">
          <h2 className="text-[24px] font-medium tracking-[-0.02em] md:text-[30px]">Questions before you book</h2>
          <dl className="mt-8">
            {FAQ.map((f) => (
              <div key={f.q} className="border-t border-line py-6">
                <dt className="text-[16px] font-medium tracking-[-0.02em]">{f.q}</dt>
                <dd className="mt-2 text-[15px] leading-relaxed text-muted">{f.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </Shell>
  );
}
