import type { Metadata } from "next";
import Link from "next/link";
import { Shell } from "@/components/site/shell";
import { JsonLd, ORG_REF, crumbs } from "@/components/site/json-ld";
import { RevealHeading, FadeUp } from "@/components/site/reveal";
import { Cta } from "@/components/site/cta";
import { AppIcon } from "@/components/site/app-icons";
import { SERVICE_DEFS } from "@/lib/services";
import { SERVICES, CTA_HREF, CTA_LABEL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services: Ads, Websites, WhatsApp, CRM and SEO",
  description:
    "Everything MK7 does to grow a business: Meta and Google ads, Shopify stores, websites, WhatsApp automation, CRM systems, AI automation, content and SEO.",
  alternates: { canonical: "/services" },
};

const ICONS: Record<string, () => React.ReactElement> = {
  "paid-ads": AppIcon.meta,
  ecommerce: AppIcon.shopify,
  "whatsapp-automation": AppIcon.whatsapp,
  websites: AppIcon.web,
  "ai-automation": AppIcon.claude,
  crm: AppIcon.highlevel,
  "content-social": AppIcon.instagram,
  seo: AppIcon.seo,
};

const GROUPS = [
  { name: "Get seen", slugs: ["paid-ads", "content-social", "seo"] },
  { name: "Make the sale", slugs: ["ecommerce", "websites", "whatsapp-automation"] },
  { name: "Run it smoothly", slugs: ["crm", "ai-automation"] },
];

const LEBANON = [
  { href: "/seo-agency-lebanon", name: "SEO company in Lebanon", line: "Rank on Google and Google Maps when people in Lebanon search for what you sell." },
  { href: "/meta-ads-agency-lebanon", name: "Meta ads agency in Lebanon", line: "Instagram and Facebook ads that send buyers to your WhatsApp, with sales tracked back to each ad." },
  { href: "/google-ads-agency-lebanon", name: "Google Ads agency in Lebanon", line: "Search and Performance Max campaigns for people already looking to buy." },
  { href: "/social-media-marketing-lebanon", name: "Social media agency in Lebanon", line: "Reels, content and page management for Lebanese brands." },
  { href: "/website-design-lebanon", name: "Website design in Lebanon", line: "Fast websites built in Beirut that turn visitors into enquiries." },
  { href: "/ecommerce-website-lebanon", name: "Ecommerce website development in Lebanon", line: "Online stores with cash on delivery, WhatsApp orders and local delivery set up." },
  { href: "/shopify-developer-lebanon", name: "Shopify developer in Lebanon", line: "Shopify stores built, fixed and sped up by our Beirut team." },
  { href: "/email-sms-marketing-lebanon", name: "Email and SMS marketing in Lebanon", line: "WhatsApp, SMS and email follow ups that bring past customers back." },
  { href: "/geo-services-lebanon", name: "GEO and AI search in Lebanon", line: "Get your business named in ChatGPT, Perplexity and Google AI answers." },
];

const GULF = [
  { href: "/meta-ads-agency-uae", name: "Meta ads agency for UAE brands", line: "Facebook and Instagram ads for Dubai and Abu Dhabi brands, in Arabic and English, run from Beirut." },
  { href: "/tiktok-snapchat-ads-uae", name: "TikTok and Snapchat ads for UAE brands", line: "Vertical video ads in English and Arabic for Dubai and Abu Dhabi brands, with TikTok Events API and Snap Conversions API set up first." },
  { href: "/whatsapp-marketing-uae", name: "WhatsApp marketing for UAE businesses", line: "Click to WhatsApp ads, automated replies, opt-in broadcasts and WhatsApp sales reported back to Meta." },
  { href: "/shopify-developer-uae", name: "Shopify developer for UAE brands", line: "English and Arabic Shopify stores with AED pricing, Tabby, Tamara, cash on delivery and WhatsApp ordering." },
  { href: "/website-design-dubai", name: "Website design in Dubai", line: "English and Arabic business websites with WhatsApp, bookings and tracking." },
  { href: "/seo-agency-dubai", name: "SEO agency in Dubai", line: "Google, Google Maps and AI search for Dubai businesses." },
  { href: "/social-media-marketing-dubai", name: "Social media marketing in Dubai", line: "Instagram and TikTok content and ads in English and Arabic." },
  { href: "/google-ads-agency-dubai", name: "Google Ads agency in Dubai", line: "Search, Maps and Performance Max campaigns tracked to calls and sales." },
  { href: "/ecommerce-website-dubai", name: "Ecommerce and Shopify stores in Dubai", line: "Stores with Tabby, Tamara, Apple Pay and cash on delivery." },
  { href: "/whatsapp-marketing-dubai", name: "WhatsApp marketing in Dubai", line: "WhatsApp Business Platform, chatbots and sales tracking." },
  { href: "/meta-ads-real-estate-dubai", name: "Meta ads for Dubai real estate", line: "Off-plan launches and investor leads for Dubai brokerages and developers, sent to WhatsApp." },
  { href: "/meta-ads-agency-qatar", name: "Meta ads agency for Qatar brands", line: "Facebook and Instagram ads for Doha brands, in Arabic and English, planned for a small, high-income market." },
  { href: "/meta-ads-agency-australia", name: "Meta ads agency for Australian brands", line: "Facebook and Instagram ads for Sydney, Melbourne and Brisbane brands, with Click Frenzy and Boxing Day planned early." },
  { href: "/meta-ads-agency-uk", name: "Meta ads agency for UK brands", line: "Facebook and Instagram ads for London, Manchester and Birmingham brands, with consent-aware tracking and the January sales planned early." },
  { href: "/meta-ads-agency-cyprus", name: "Meta ads agency for Cyprus brands", line: "Facebook and Instagram ads for Limassol, Nicosia and Paphos businesses, on the same clock as Cyprus, planned around the season." },
  { href: "/meta-ads-agency-saudi-arabia", name: "Meta ads agency for Saudi brands", line: "Facebook and Instagram ads for KSA brands in Arabic and English, with WhatsApp, cash on delivery and Tabby or Tamara sales tracked." },
  { href: "/snapchat-ads-saudi-arabia", name: "Snapchat and TikTok ads for Saudi brands", line: "Vertical video ads for KSA brands, with Snap Pixel, Conversions API and TikTok Events API set up first." },
  { href: "/shopify-developer-saudi-arabia", name: "Shopify developer for Saudi stores", line: "Arabic Shopify stores with cash on delivery, WhatsApp ordering and local payment options." },
];

export default function Services() {
  return (
    <Shell>
      <JsonLd data={{ "@context": "https://schema.org", "@graph": [{ "@type": "ItemList", name: "MK7 Media services", itemListElement: SERVICES.map((s, i) => ({ "@type": "ListItem", position: i + 1, item: { "@type": "Service", name: s.name, description: s.short, url: `https://mk7media.com/services/${s.slug}`, provider: ORG_REF, areaServed: "Lebanon" } })) }, crumbs([["Services", "/services"]])] }} />
      <section className="pt-32 pb-16 md:pt-44 md:pb-20">
        <div className="wrap">
          <FadeUp instant>
            <p className="eyebrow">Services</p>
          </FadeUp>
          <RevealHeading as="h1" onView={false} delay={0.1} className="h-display mt-5 max-w-[15ch]" parts={["One team for the", { t: "whole journey.", accent: true }]} />
          <FadeUp instant delay={0.4}>
            <p className="lede mt-6 max-w-[46ch]">
              From the first time someone sees your brand to the moment they buy, and every follow up after. Pick one, or let us run the whole thing.
            </p>
          </FadeUp>
        </div>
      </section>

      {GROUPS.map((g, gi) => (
        <section key={g.name} className="border-t border-line-soft py-12 md:py-16">
          <div className="wrap grid gap-10 md:grid-cols-[220px_1fr] md:gap-16">
            <FadeUp>
              <p className="font-mono text-[12px] text-brand">0{gi + 1}</p>
              <h2 className="mt-3 text-[24px] font-semibold tracking-[-0.03em]">{g.name}</h2>
            </FadeUp>
            <ul>
              {g.slugs.map((slug, i) => {
                const s = SERVICES.find((x) => x.slug === slug)!;
                const def = SERVICE_DEFS.find((x) => x.slug === slug)!;
                const Icon = ICONS[slug];
                return (
                  <FadeUp as="li" key={slug} delay={i * 0.06} className="border-t border-line first:border-t-0 md:first:border-t">
                      <Link href={`/services/${slug}`} className="group grid grid-cols-[40px_1fr_auto] items-center gap-5 py-7 md:py-8">
                        <span className="block size-10">
                          <Icon />
                        </span>
                        <span>
                          <span className="block text-[20px] font-semibold tracking-[-0.025em] md:text-[24px]">{def.name}</span>
                          <span className="mt-1 block text-[14.5px] leading-relaxed text-muted">{s.short}</span>
                        </span>
                        <span className="text-faint transition-all duration-300 group-hover:translate-x-1 group-hover:text-text">→</span>
                      </Link>
                    </FadeUp>
                );
              })}
            </ul>
          </div>
        </section>
      ))}

      <section className="border-t border-line-soft py-12 md:py-16">
        <div className="wrap grid gap-10 md:grid-cols-[220px_1fr] md:gap-16">
          <FadeUp>
            <p className="font-mono text-[12px] text-brand">LB</p>
            <h2 className="mt-3 text-[24px] font-semibold tracking-[-0.03em]">In Lebanon</h2>
            <p className="mt-3 text-[14.5px] leading-relaxed text-muted">We are based in Beirut. These pages explain how each service works for Lebanese businesses.</p>
          </FadeUp>
          <ul className="grid gap-x-10 sm:grid-cols-2">
            {LEBANON.map((l) => (
              <li key={l.href} className="border-t border-line">
                <Link href={l.href} className="group block py-5">
                  <span className="flex items-center justify-between gap-4 text-[17px] font-semibold tracking-[-0.02em]">
                    {l.name}
                    <span className="text-faint transition-all duration-300 group-hover:translate-x-1 group-hover:text-text">→</span>
                  </span>
                  <span className="mt-1 block text-[14px] leading-relaxed text-muted">{l.line}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-line-soft py-12 md:py-16">
        <div className="wrap grid gap-10 md:grid-cols-[220px_1fr] md:gap-16">
          <FadeUp>
            <p className="font-mono text-[12px] text-brand">GCC</p>
            <h2 className="mt-3 text-[24px] font-semibold tracking-[-0.03em]">In the Gulf</h2>
            <p className="mt-3 text-[14.5px] leading-relaxed text-muted">We work remotely from Beirut with brands in the UAE, Saudi Arabia and the rest of the Gulf.</p>
          </FadeUp>
          <ul className="grid gap-x-10 sm:grid-cols-2">
            {GULF.map((l) => (
              <li key={l.href} className="border-t border-line">
                <Link href={l.href} className="group block py-5">
                  <span className="flex items-center justify-between gap-4 text-[17px] font-semibold tracking-[-0.02em]">
                    {l.name}
                    <span className="text-faint transition-all duration-300 group-hover:translate-x-1 group-hover:text-text">→</span>
                  </span>
                  <span className="mt-1 block text-[14px] leading-relaxed text-muted">{l.line}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-tight border-t border-line-soft">
        <div className="wrap flex flex-col items-center text-center">
          <RevealHeading className="h-section max-w-[16ch]" parts={["Not sure where to start?", { t: "Start here.", accent: true }]} />
          <FadeUp delay={0.2} className="mt-10 w-full max-w-[340px] md:w-auto md:max-w-none">
            <Cta href={CTA_HREF} size="lg" className="w-full md:w-auto">
              {CTA_LABEL}
            </Cta>
          </FadeUp>
        </div>
      </section>
    </Shell>
  );
}
