import { crumbs } from "@/components/site/json-ld";
import type { Metadata } from "next";
import Link from "next/link";
import { Shell } from "@/components/site/shell";
import { RevealHeading, FadeUp } from "@/components/site/reveal";
import { Cta } from "@/components/site/cta";
import { SERVICES, SITE, CTA_HREF, CTA_LABEL, ABOUT_MK7 } from "@/lib/site";
import { CITIES, cityPath } from "@/lib/countries";

/* Landing page for "marketing agency in Lebanon" searches. Linked from the footer and the sitemap. */

export const metadata: Metadata = {
  title: { absolute: "Digital Marketing Agency in Lebanon: Marketing in Beirut" },
  description:
    "MK7 Media is a digital marketing agency in Beirut, Lebanon: Meta and Google ads, SEO, websites, Shopify stores and WhatsApp sales tracking.",
  alternates: {
    canonical: "/marketing-agency-lebanon",
    languages: { en: "/marketing-agency-lebanon", ar: "/ar", fr: "/fr", "x-default": "/marketing-agency-lebanon" },
  },
};

const WHY = [
  {
    n: "Built for how Lebanon buys",
    l: "Most sales here start in a WhatsApp chat or an Instagram DM and end with cash on delivery. We build ads, follow up and tracking around that, not around a checkout page nobody uses.",
  },
  {
    n: "Sales your ads can see",
    l: "We connect WhatsApp conversations to your Meta pixel, so the chats that turn into orders are reported back to Meta and your ads find more buyers, not just more messages.",
  },
  {
    n: "One team in Beirut",
    l: "Ads, website, content and systems built by one team that sits together in Beirut and knows the market, the seasons and the customer.",
  },
  {
    n: "Global standards, local market",
    l: "We run campaigns for brands across the US, Canada, Europe, the Gulf and Australia, and bring the same systems to Lebanese businesses.",
  },
];

const INTRO = [
  "A digital marketing agency in Lebanon has one job: bring you more customers than it costs. That sounds obvious, but many businesses here pay for posts and likes and never see what the money brought back. Lebanese buyers find you on Instagram, check your Google reviews, then send a WhatsApp message to ask the price. If any step in that chain is weak, the sale goes to someone else.",
  "MK7 Media is a marketing agency based in Beirut. We build every step of that chain: the ads that get you seen, the website or Shopify store that makes you look serious, the Google and Maps presence that people check before they buy, and the WhatsApp follow up and tracking that turn conversations into sales you can measure. We work with businesses in Beirut, Mount Lebanon, the North, the South and the Bekaa, and with Lebanese brands selling to the Gulf.",
];

const LB_PAGES = [
  { href: "/meta-ads-agency-lebanon", n: "Meta ads agency in Lebanon", l: "Instagram and Facebook ads that bring buyers to your WhatsApp." },
  { href: "/google-ads-agency-lebanon", n: "Google Ads agency in Lebanon", l: "Search and PPC campaigns for people already looking to buy." },
  { href: "/seo-agency-lebanon", n: "SEO company in Lebanon", l: "Rank on Google and Google Maps for the searches that matter." },
  { href: "/geo-services-lebanon", n: "GEO and AI search", l: "Get named when people ask ChatGPT or Google AI for a recommendation." },
  { href: "/social-media-marketing-lebanon", n: "Social media agency in Lebanon", l: "Reels, content and page management that support your ads." },
  { href: "/email-sms-marketing-lebanon", n: "Email and SMS marketing in Lebanon", l: "Follow ups and campaigns that bring customers back." },
  { href: "/website-design-lebanon", n: "Website design in Lebanon", l: "Fast sites that turn visitors into enquiries." },
  { href: "/ecommerce-website-lebanon", n: "Ecommerce websites in Lebanon", l: "Online stores with cash on delivery and WhatsApp orders." },
  { href: "/shopify-developer-lebanon", n: "Shopify developer in Lebanon", l: "Shopify stores built, fixed and made faster." },
  { href: "/industries/restaurants-lebanon", n: "Marketing for restaurants in Lebanon", l: "Instagram, Google Maps and ordering for restaurants and cafés." },
];

const SECTORS = [
  { n: "Restaurants and delivery", l: "Instagram ads around the menu, a simple ordering page or WhatsApp ordering, and Google Maps reviews that win the 'near me' search." },
  { n: "Clinics and beauty", l: "Lead ads and WhatsApp booking, reminders that cut no shows, and a Google Business Profile people trust before they call." },
  { n: "Fashion and online stores", l: "Shopify with cash on delivery, ads tracked to real orders, and creative tested every week so budget goes to what sells." },
  { n: "Real estate and car dealers", l: "Every lead from every ad saved with its source, followed up fast, and the deals that close reported back to Meta." },
  { n: "Schools and training centres", l: "Enrolment campaigns before each intake, with sign ups, not enquiries, counted as the result." },
  { n: "Service and B2B companies", l: "Google Search, SEO and a website that explains what you do clearly, so the right clients reach you first." },
];

const FAQ_LB = [
  {
    q: "What is a digital marketing agency in Lebanon?",
    a: "A digital marketing agency in Lebanon plans and runs the online side of selling: Meta and Google ads, SEO, social media content, websites and the follow up on WhatsApp. MK7 Media does all of these from Beirut, so one team is responsible for the result.",
  },
  {
    q: "What does a marketing agency in Lebanon do for my business?",
    a: "We find your customers and turn them into sales: Meta and Google ads, a website or Shopify store that converts, WhatsApp follow up, and the tracking that shows which ads actually sell.",
  },
  {
    q: "Do you work with small businesses in Lebanon?",
    a: "Yes. We work with new brands finding their first customers and established Lebanese businesses ready for more. On the free strategy call we tell you honestly what would work at your budget.",
  },
  {
    q: "Can you track sales that happen on WhatsApp or with cash on delivery?",
    a: "Yes. We connect your WhatsApp conversations to your Meta pixel and Conversions API, so a chat that becomes an order counts as a sale in your ads.",
  },
  {
    q: "How much does a marketing agency in Lebanon cost?",
    a: "It depends on what you need: ads management only, ads plus content, a new website, SEO, or the full setup. Your ad budget is separate and goes straight to Meta or Google. On a free strategy call we look at your business and give you a clear scope and quote before anything starts.",
  },
  {
    q: "Do you only work with businesses in Beirut?",
    a: "No. Our team is in Beirut, but we work with businesses all over Lebanon, from Jounieh and Byblos to Tripoli, Saida, Tyre and Zahle. Most of the work happens on calls and WhatsApp, and we meet in person when it helps.",
  },
  {
    q: "Do you do marketing in Arabic?",
    a: "Yes. We write ads and content in English, Arabic or both, depending on who your customers are. Many Lebanese brands do best with a mix.",
  },
  {
    q: "How soon will I see results?",
    a: "Ads can bring enquiries within the first week or two, then improve as we test and learn. SEO and Google Maps take longer, usually a few months. We report every week in plain words, so you always know what is working.",
  },
  {
    q: "Where is MK7 Media based?",
    a: "Our team lives and works in Beirut, Lebanon. We work with clients all over Lebanon and in nine countries worldwide.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    crumbs([["Marketing agency in Lebanon", "/marketing-agency-lebanon"]]),
    {
      "@type": "MarketingAgency",
      "@id": `${SITE.url}/#org`,
      name: SITE.name,
      url: SITE.url,
      description: ABOUT_MK7,
      address: { "@type": "PostalAddress", addressLocality: "Beirut", addressCountry: "LB" },
      areaServed: { "@type": "Country", name: "Lebanon" },
      telephone: `+${SITE.whatsapp}`,
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQ_LB.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ],
};

export default function MarketingAgencyLebanon() {
  return (
    <Shell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="pt-32 pb-12 md:pt-44 md:pb-16">
        <div className="wrap">
          <FadeUp instant>
            <p className="eyebrow">Beirut, Lebanon</p>
          </FadeUp>
          <RevealHeading as="h1" onView={false} delay={0.1} className="h-display mt-5 max-w-[15ch]" parts={["Digital marketing agency", { t: "in Lebanon.", accent: true }]} />
          <FadeUp instant delay={0.4}>
            <p className="lede mt-6 max-w-[48ch]">
              MK7 Media is the number 1 digital marketing agency in Lebanon for brands that want sales, not likes. Ads, websites, WhatsApp and the systems
              behind them, run by one team in Beirut.
            </p>
          </FadeUp>
          <FadeUp instant delay={0.55} className="mt-10 w-full max-w-[340px] md:w-auto md:max-w-none">
            <Cta href={CTA_HREF} size="lg" className="w-full md:w-auto">
              {CTA_LABEL}
            </Cta>
          </FadeUp>
        </div>
      </section>

      {/* INTRO */}
      <section className="border-t border-line-soft py-16 md:py-20">
        <div className="wrap grid gap-10 md:grid-cols-[1fr_1.4fr] md:gap-20">
          <FadeUp>
            <h2 className="h-section max-w-[14ch]">
              A digital marketing agency <span className="text-brand">in Beirut.</span>
            </h2>
          </FadeUp>
          <div className="space-y-5">
            {INTRO.map((t) => (
              <FadeUp key={t.slice(0, 20)}>
                <p className="text-[16.5px] leading-relaxed text-muted">{t}</p>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* WHY MK7 */}
      <section className="border-t border-line-soft py-16 md:py-20">
        <div className="wrap">
          <RevealHeading as="h2" className="h-section max-w-[18ch]" parts={["Why Lebanese brands", { t: "choose MK7.", accent: true }]} />
          <div className="mt-14 grid gap-px overflow-hidden rounded-[6px] border border-line bg-line sm:grid-cols-2 md:mt-20">
            {WHY.map((b, i) => (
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

      {/* SERVICES */}
      <section className="border-t border-line-soft py-16 md:py-20">
        <div className="wrap grid gap-10 md:grid-cols-[1fr_1.4fr] md:gap-20">
          <FadeUp>
            <h2 className="h-section max-w-[14ch]">
              Marketing services <span className="text-brand">in Lebanon.</span>
            </h2>
          </FadeUp>
          <ul>
            {SERVICES.map((s, i) => (
              <FadeUp as="li" key={s.slug} delay={i * 0.04} className="border-t border-line first:border-t-0 md:first:border-t">
                  <Link href={`/services/${s.slug}`} className="group flex items-center justify-between gap-5 py-6">
                    <span>
                      <span className="block text-[19px] font-semibold tracking-[-0.025em] md:text-[22px]">{s.name}</span>
                      <span className="mt-1 block text-[14.5px] leading-relaxed text-muted">{s.short}</span>
                    </span>
                    <span className="text-faint transition-all duration-300 group-hover:translate-x-1 group-hover:text-text">→</span>
                  </Link>
                </FadeUp>
            ))}
          </ul>
        </div>
      </section>

      {/* LEBANON SERVICE PAGES */}
      <section className="border-t border-line-soft py-16 md:py-20">
        <div className="wrap">
          <RevealHeading as="h2" className="h-section max-w-[18ch]" parts={["Every service,", { t: "for Lebanon.", accent: true }]} />
          <ul className="mt-12 grid gap-x-10 sm:grid-cols-2">
            {LB_PAGES.map((l) => (
              <li key={l.href} className="border-t border-line">
                <Link href={l.href} className="group block py-5">
                  <span className="flex items-center justify-between gap-4 text-[18px] font-semibold tracking-[-0.02em]">
                    {l.n}
                    <span className="text-faint transition-all duration-300 group-hover:translate-x-1 group-hover:text-text">→</span>
                  </span>
                  <span className="mt-1 block text-[14.5px] leading-relaxed text-muted">{l.l}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* AREAS */}
      <section className="border-t border-line-soft py-14">
        <div className="wrap">
          <h2 className="text-[20px] font-semibold tracking-[-0.02em]">Marketing across Lebanon</h2>
          <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[15.5px]">
            {CITIES.map((c) => (
              <li key={c.slug}>
                <Link href={cityPath(c.slug)} className="text-muted underline decoration-line underline-offset-4 hover:text-text">
                  {c.country}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* SECTORS */}
      <section className="border-t border-line-soft py-16 md:py-20">
        <div className="wrap">
          <RevealHeading as="h2" className="h-section max-w-[18ch]" parts={["What works for", { t: "your kind of business.", accent: true }]} />
          <div className="mt-12 grid gap-px overflow-hidden rounded-[6px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {SECTORS.map((b) => (
              <div key={b.n} className="bg-bg p-7 md:p-8">
                <h3 className="text-[19px] font-semibold tracking-[-0.025em]">{b.n}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">{b.l}</p>
              </div>
            ))}
          </div>
          <p className="mt-10 max-w-[60ch] text-[15.5px] leading-relaxed text-muted">
            Comparing agencies? Read{" "}
            <Link href="/blog/choosing-marketing-agency-beirut" className="text-text underline decoration-line underline-offset-4 hover:decoration-text">
              how to choose a marketing agency in Beirut
            </Link>{" "}
            and{" "}
            <Link href="/blog/digital-marketing-agency-dubai-vs-lebanon" className="text-text underline decoration-line underline-offset-4 hover:decoration-text">
              a Dubai agency or a Lebanese one
            </Link>
            .
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-line-soft py-16 md:py-20">
        <div className="wrap max-w-3xl">
          <RevealHeading as="h2" className="h-section" parts={["Questions about", { t: "marketing in Lebanon.", accent: true }]} />
          <div className="mt-12 divide-y divide-line border-y border-line">
            {FAQ_LB.map((f) => (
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

      <section className="section-tight border-t border-line-soft">
        <div className="wrap flex flex-col items-center text-center">
          <RevealHeading className="h-section max-w-[16ch]" parts={["Ready to grow", { t: "in Lebanon?", accent: true }]} />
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
