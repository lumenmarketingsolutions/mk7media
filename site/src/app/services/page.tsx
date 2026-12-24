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
  title: { absolute: "Digital Marketing & Advertising Agency | MK7 Media" },
  description:
    "AI-powered digital marketing and advertising agency in Beirut: Meta and Google ads, websites, Shopify, WhatsApp, content, SEO, AI agents and software.",
  alternates: { canonical: "/services" },
};

const ICONS: Record<string, () => React.ReactElement> = {
  "paid-ads": AppIcon.youtube,
  "meta-ads": AppIcon.meta,
  "google-ads": AppIcon.google,
  "shopify-development": AppIcon.shopify,
  "ai-agents": AppIcon.claude,
  "custom-software": AppIcon.web,
  ecommerce: AppIcon.tiktok,
  "whatsapp-automation": AppIcon.whatsapp,
  websites: AppIcon.web,
  "ai-automation": AppIcon.claude,
  crm: AppIcon.highlevel,
  "content-social": AppIcon.instagram,
  seo: AppIcon.seo,
};

const GROUPS = [
  { name: "Get seen", slugs: ["meta-ads", "google-ads", "paid-ads", "content-social", "seo"] },
  { name: "Make the sale", slugs: ["websites", "shopify-development", "ecommerce", "whatsapp-automation"] },
  { name: "Run it smoothly", slugs: ["ai-agents", "ai-automation", "crm", "custom-software"] },
];

const ANSWER =
  "MK7 Media is an AI-powered digital marketing and advertising agency based in Beirut, Lebanon, working with businesses worldwide. We run Meta and Google ads, build websites and Shopify stores, set up WhatsApp marketing, create content, improve SEO and AI search visibility, and build AI agents, automations, CRMs and custom software, all measured by the sales and leads they bring.";

const HOW = [
  { n: "Need customers now?", l: "Start with ads. Google Ads if people already search for what you sell, Meta ads if you need to create demand or sell in chat." },
  { n: "Ads already running but not profitable?", l: "Fix tracking, the website or store and the follow up before adding budget. That is usually where the money leaks." },
  { n: "Losing leads after they message?", l: "WhatsApp marketing, an AI agent or a CRM makes sure every lead gets a fast answer and a follow up." },
  { n: "Want steady growth for the long term?", l: "SEO, AI search visibility and content build demand you do not pay for per click." },
];

const HUB_FAQ = [
  { q: "What does a digital marketing agency do?", a: "It helps a business get found, win customers and keep them, using paid ads, websites, content, search and follow up systems. At MK7 every service is judged by the sales and leads it brings, not by likes or traffic." },
  { q: "Do I need every service?", a: "No. Most clients start with one or two, usually ads plus tracking, or a new website or store. We recommend only what fits your goal and budget on a free strategy call." },
  { q: "Do you work with businesses outside Lebanon?", a: "Yes. Our team is in Beirut and works remotely with businesses in the Gulf, Europe, North America and Australia, on video calls, WhatsApp and shared reports." },
  { q: "How much do your services cost?", a: "Our prices are published in US dollars: websites and online stores from $300, ads management $400 per month, SEO $650 setup plus $300 per month, social media management $300 per month and video content from $700 for 7 videos. Ad budgets are paid directly to the platforms from your own accounts. For other work, such as AI agents or custom software, you get a clear written quote after a free strategy call." },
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
  { href: "/website-design-qatar", name: "Website design in Doha and Qatar", line: "English and Arabic business websites with WhatsApp, bookings and tracking." },
  { href: "/seo-agency-qatar", name: "SEO agency in Doha and Qatar", line: "Google, Google Maps and AI search for Qatar businesses." },
  { href: "/social-media-marketing-qatar", name: "Social media marketing in Qatar", line: "Instagram, TikTok and Snapchat content in English and Arabic." },
  { href: "/google-ads-agency-qatar", name: "Google Ads agency in Qatar", line: "Search, Maps, YouTube and Performance Max tracked to calls and sales." },
  { href: "/ecommerce-website-qatar", name: "Ecommerce and Shopify stores in Qatar", line: "Stores with card payments, Apple Pay, cash on delivery and WhatsApp orders." },
  { href: "/whatsapp-marketing-qatar", name: "WhatsApp marketing in Qatar", line: "WhatsApp Business Platform, bilingual chatbots and sales tracking." },
  { href: "/meta-ads-agency-kuwait", name: "Meta ads agency for Kuwait brands", line: "Instagram and Facebook ads in Arabic and English, judged on orders including DM sales." },
  { href: "/website-design-kuwait", name: "Website design in Kuwait", line: "Arabic and English business websites with WhatsApp, bookings and tracking." },
  { href: "/seo-agency-kuwait", name: "SEO agency in Kuwait", line: "Google, Google Maps and AI search for Kuwait businesses." },
  { href: "/social-media-marketing-kuwait", name: "Social media marketing in Kuwait", line: "Instagram, Snapchat and TikTok content with DMs answered." },
  { href: "/google-ads-agency-kuwait", name: "Google Ads agency in Kuwait", line: "Search, Maps, YouTube and Performance Max tracked to calls and sales." },
  { href: "/ecommerce-website-kuwait", name: "Ecommerce and Shopify stores in Kuwait", line: "Stores with KNET, cards, Apple Pay and cash on delivery." },
  { href: "/whatsapp-marketing-kuwait", name: "WhatsApp marketing in Kuwait", line: "WhatsApp Business Platform, bilingual chatbots and DM sales tracking." },
  { href: "/meta-ads-agency-jordan", name: "Meta ads agency for Jordan brands", line: "Facebook and Instagram ads in Arabic and English, judged on orders and leads." },
  { href: "/website-design-jordan", name: "Website design in Jordan", line: "Arabic and English business websites with WhatsApp, bookings and tracking." },
  { href: "/seo-agency-jordan", name: "SEO agency in Jordan", line: "Google, Google Maps and AI search for Jordan businesses." },
  { href: "/social-media-marketing-jordan", name: "Social media marketing in Jordan", line: "Instagram, Facebook and TikTok content with messages answered." },
  { href: "/google-ads-agency-jordan", name: "Google Ads agency in Jordan", line: "Search, Maps and YouTube tracked to calls, bookings and sales." },
  { href: "/ecommerce-website-jordan", name: "Ecommerce and Shopify stores in Jordan", line: "Stores with cards, CliQ and cash on delivery." },
  { href: "/whatsapp-marketing-jordan", name: "WhatsApp marketing in Jordan", line: "WhatsApp Business Platform, bilingual chatbots and chat sales tracking." },
  { href: "/meta-ads-agency-iraq", name: "Meta ads agency for Iraq brands", line: "Facebook and Instagram ads judged on confirmed, delivered cash on delivery orders." },
  { href: "/website-design-iraq", name: "Website design in Iraq", line: "Arabic and English business websites with WhatsApp, forms and tracking." },
  { href: "/seo-agency-iraq", name: "SEO agency in Iraq", line: "Google, Google Maps and AI search for Iraq businesses." },
  { href: "/social-media-marketing-iraq", name: "Social media marketing in Iraq", line: "Facebook, Instagram and TikTok content with comments and messages answered." },
  { href: "/google-ads-agency-iraq", name: "Google Ads agency in Iraq", line: "Search, Maps and YouTube tracked to calls, WhatsApp chats and orders." },
  { href: "/ecommerce-website-iraq", name: "Ecommerce and online stores in Iraq", line: "Stores built for cash on delivery, with WhatsApp order confirmation." },
  { href: "/whatsapp-marketing-iraq", name: "WhatsApp marketing in Iraq", line: "WhatsApp Business Platform, Arabic chatbots and order confirmation." },
  { href: "/meta-ads-agency-oman", name: "Meta ads management for Oman brands", line: "Instagram and Facebook ads in Arabic and English, measured by bookings and orders." },
  { href: "/website-design-oman", name: "Website design in Oman", line: "Fast Arabic and English websites with WhatsApp, bookings and tracking." },
  { href: "/seo-agency-oman", name: "SEO in Oman", line: "Google, Google Maps and AI search for businesses in Oman." },
  { href: "/social-media-marketing-oman", name: "Social media marketing in Oman", line: "Content and community management for brands in Oman on Instagram, Snapchat and TikTok, in Arabic and English." },
  { href: "/google-ads-agency-oman", name: "Google Ads management in Oman", line: "Search and Maps campaigns tracked to calls, WhatsApp chats and bookings." },
  { href: "/ecommerce-website-oman", name: "Ecommerce website development in Oman", line: "Online stores for brands in Oman, on Shopify or a custom build, in Arabic and English, with card payments." },
  { href: "/whatsapp-marketing-oman", name: "WhatsApp marketing in Oman", line: "WhatsApp Business Platform, chatbots and chat sales tracking." },
  { href: "/meta-ads-agency-bahrain", name: "Meta ads management for Bahrain brands", line: "Instagram and Facebook ads for businesses in Bahrain, written in English and Arabic." },
  { href: "/website-design-bahrain", name: "Website design in Bahrain", line: "Fast English and Arabic websites with WhatsApp, bookings and tracking." },
  { href: "/seo-agency-bahrain", name: "SEO in Bahrain", line: "Google, Google Maps and AI search for businesses in Bahrain." },
  { href: "/social-media-marketing-bahrain", name: "Social media marketing in Bahrain", line: "Content and community management for brands in Bahrain on Instagram, Snapchat and TikTok." },
  { href: "/google-ads-agency-bahrain", name: "Google Ads management in Bahrain", line: "Search and Maps campaigns tracked to calls, WhatsApp chats and bookings." },
  { href: "/ecommerce-website-bahrain", name: "Ecommerce website development in Bahrain", line: "Online stores for brands in Bahrain, on Shopify or a custom build, in English and Arabic, with BenefitPay." },
  { href: "/whatsapp-marketing-bahrain", name: "WhatsApp marketing in Bahrain", line: "WhatsApp Business Platform, chatbots and chat sales tracking." },
  { href: "/meta-ads-agency-australia", name: "Meta ads agency for Australian brands", line: "Facebook and Instagram ads for Sydney, Melbourne and Brisbane brands, with Click Frenzy and Boxing Day planned early." },
  { href: "/meta-ads-agency-uk", name: "Meta ads agency for UK brands", line: "Facebook and Instagram ads for London, Manchester and Birmingham brands, with consent-aware tracking and the January sales planned early." },
  { href: "/website-design-uk", name: "Website design in the UK", line: "Fast, consent-ready websites built around calls, quotes and sales." },
  { href: "/seo-agency-uk", name: "SEO agency in the UK", line: "Local, technical and AI search SEO for UK businesses." },
  { href: "/google-ads-agency-uk", name: "Google Ads agency in the UK", line: "Search, Shopping and YouTube tracked to calls, leads and sales." },
  { href: "/social-media-marketing-uk", name: "Social media marketing in the UK", line: "Content and community management for UK brands." },
  { href: "/ecommerce-website-uk", name: "Ecommerce and Shopify stores in the UK", line: "Shopify stores with pay later checkout, VAT-inclusive prices and consent-ready tracking." },
  { href: "/website-design-usa", name: "Website design in the US", line: "Websites for local service businesses that turn visits into calls and booked jobs." },
  { href: "/seo-agency-usa", name: "SEO agency in the US", line: "Local SEO, Google Maps and AI search for US businesses." },
  { href: "/google-ads-agency-usa", name: "Google Ads agency in the US", line: "Search, Local Services Ads and Shopping tracked to calls and booked jobs." },
  { href: "/meta-ads-agency-usa", name: "Meta ads agency in the US", line: "Facebook and Instagram lead and sales ads with fast follow-up." },
  { href: "/crm-automation-usa", name: "CRM and lead follow-up automation in the US", line: "GoHighLevel setup, instant text and email follow-up and missed-call text back." },
  { href: "/meta-ads-agency-cyprus", name: "Meta ads agency for Cyprus brands", line: "Facebook and Instagram ads for Limassol, Nicosia and Paphos businesses, on the same clock as Cyprus, planned around the season." },
  { href: "/website-design-cyprus", name: "Website design in Cyprus", line: "Fast English and Greek websites with bookings, WhatsApp and GDPR consent." },
  { href: "/seo-agency-cyprus", name: "SEO agency in Cyprus", line: "Google, Google Maps and AI search for locals, residents and visitors." },
  { href: "/social-media-marketing-cyprus", name: "Social media marketing in Cyprus", line: "Instagram, Facebook and TikTok content in English and Greek." },
  { href: "/google-ads-agency-cyprus", name: "Google Ads agency in Cyprus", line: "Search, Maps and YouTube tracked to bookings, with consent mode." },
  { href: "/ecommerce-website-cyprus", name: "Ecommerce and Shopify stores in Cyprus", line: "Shopify stores with card checkout, euro prices with VAT and island delivery." },
  { href: "/whatsapp-marketing-cyprus", name: "WhatsApp marketing in Cyprus", line: "WhatsApp Business Platform, booking chatbots and GDPR-safe opt-in." },
  { href: "/meta-ads-agency-saudi-arabia", name: "Meta ads agency for Saudi brands", line: "Facebook and Instagram ads for KSA brands in Arabic and English, with WhatsApp, cash on delivery and Tabby or Tamara sales tracked." },
  { href: "/snapchat-ads-saudi-arabia", name: "Snapchat and TikTok ads for Saudi brands", line: "Vertical video ads for KSA brands, with Snap Pixel, Conversions API and TikTok Events API set up first." },
  { href: "/shopify-developer-saudi-arabia", name: "Shopify developer for Saudi stores", line: "Arabic Shopify stores with cash on delivery, WhatsApp ordering and local payment options." },
  { href: "/website-design-saudi-arabia", name: "Website design in Saudi Arabia", line: "Arabic-first websites with WhatsApp, bookings and tracking." },
  { href: "/seo-agency-saudi-arabia", name: "SEO agency in Saudi Arabia", line: "Arabic SEO, Google Maps and AI search for Saudi businesses." },
  { href: "/social-media-marketing-saudi-arabia", name: "Social media marketing in Saudi Arabia", line: "Snapchat, TikTok, Instagram and X content in Arabic, licensed creators only." },
  { href: "/google-ads-agency-saudi-arabia", name: "Google Ads agency in Saudi Arabia", line: "Arabic and English search, YouTube and shopping tracked to sales." },
  { href: "/whatsapp-marketing-saudi-arabia", name: "WhatsApp marketing in Saudi Arabia", line: "WhatsApp Business Platform, Arabic chatbots and chat sales tracking." },
];

export default function Services() {
  return (
    <Shell>
      <JsonLd data={{ "@context": "https://schema.org", "@graph": [{ "@type": "ItemList", name: "MK7 Media services", itemListElement: SERVICES.map((s, i) => ({ "@type": "ListItem", position: i + 1, item: { "@type": "Service", name: s.name, description: s.short, url: `https://mk7media.com/services/${s.slug}`, provider: ORG_REF, areaServed: ["Lebanon", "United Arab Emirates", "Saudi Arabia", "Qatar", "United States", "Canada"] } })) }, crumbs([["Services", "/services"]]), { "@type": "FAQPage", mainEntity: HUB_FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }] }} />
      <section className="pt-32 pb-16 md:pt-44 md:pb-20">
        <div className="wrap">
          <FadeUp instant>
            <p className="eyebrow">Services · One team for the whole journey</p>
          </FadeUp>
          <RevealHeading as="h1" onView={false} delay={0.1} className="h-display mt-5 max-w-[16ch]" parts={["Digital marketing and", { t: "advertising agency.", accent: true }]} />
          <FadeUp instant delay={0.4}>
            <p className="lede mt-6 max-w-[46ch]">
              From the first time someone sees your brand to the moment they buy, and every follow up after. Pick one, or let us run the whole thing.
            </p>
          </FadeUp>
        </div>
      </section>

      <section className="border-t border-line-soft py-12 md:py-16">
        <div className="wrap max-w-3xl">
          <p className="eyebrow">Short answer</p>
          <p className="mt-4 text-[19px] leading-relaxed tracking-[-0.01em] text-text md:text-[22px]">{ANSWER}</p>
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

      <section className="border-t border-line-soft py-16 md:py-20">
        <div className="wrap">
          <RevealHeading as="h2" className="h-section max-w-[18ch]" parts={["Which service", { t: "do you need first?", accent: true }]} />
          <div className="mt-12 grid gap-px overflow-hidden rounded-[6px] border border-line bg-line sm:grid-cols-2">
            {HOW.map((h) => (
              <div key={h.n} className="bg-bg p-7 md:p-9">
                <h3 className="text-[20px] font-semibold tracking-[-0.025em]">{h.n}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">{h.l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line-soft py-16 md:py-20">
        <div className="wrap max-w-3xl">
          <RevealHeading as="h2" className="h-section" parts={["Questions,", { t: "answered.", accent: true }]} />
          <div className="mt-12 divide-y divide-line border-y border-line">
            {HUB_FAQ.map((f) => (
              <div key={f.q} className="py-7">
                <h3 className="text-[18px] font-semibold tracking-[-0.02em] md:text-[20px]">{f.q}</h3>
                <p className="mt-3 text-[15.5px] leading-relaxed text-muted">{f.a}</p>
              </div>
            ))}
          </div>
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
