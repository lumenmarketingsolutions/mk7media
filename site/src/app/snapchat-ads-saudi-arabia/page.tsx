import type { Metadata } from "next";
import Link from "next/link";
import { Shell } from "@/components/site/shell";
import { RevealHeading, FadeUp } from "@/components/site/reveal";
import { Cta } from "@/components/site/cta";
import { SITE, CTA_HREF, CTA_LABEL } from "@/lib/site";
import type { Part } from "@/lib/services";
import { PriceBlock, offerSchema } from "@/components/site/price-block";
import { adsPlans, priceNotes } from "@/lib/prices";

/* Landing page for "snapchat ads saudi arabia", "snapchat ads agency riyadh" and "tiktok ads ksa" searches.
   MK7 has no office in Saudi Arabia: the team runs ads remotely from Beirut, and the copy says so.
   No market statistics on purpose: keep claims general and true. */

const PATH = "/snapchat-ads-saudi-arabia";

export const metadata: Metadata = {
  title: { absolute: "Snapchat & TikTok Ads Agency for Saudi Arabia" },
  description:
    "Snapchat and TikTok ads for Saudi brands: vertical video in Arabic, Snap Pixel and Conversions API, TikTok Events API and reporting on real orders.",
  alternates: { canonical: PATH, languages: { en: PATH, ar: `/ar${PATH}`, "x-default": PATH } },
};

const EYEBROW = "Snapchat and TikTok · Saudi Arabia, run from Beirut";
const LEDE =
  "Snapchat and TikTok ads for brands selling in Saudi Arabia, run remotely by our team in Beirut: vertical video made for each app, tracking that sees real orders, and budgets that follow what sells.";
const PRICING =
  "Our ads management is $400 per month, in US dollars, the same price in every country we work in. The ad budget is paid directly to Snapchat or TikTok, separate from our fee, and depends on your product, your audience, your competition and how quickly you want to grow. On a free strategy call we look at what you sell and recommend where to start.";
const PLANS = adsPlans();
const PRICE_NOTES = priceNotes("en", { platform: "Snapchat or TikTok" });
const WA_TEXT = "Hi MK7, I'm in Saudi Arabia and I'd like help with Snapchat and TikTok ads.";
const H = {
  h1: ["Snapchat and TikTok ads", { t: "for Saudi brands.", accent: true }],
  intro: ["Where Saudi buyers", "watch, scroll and shop."],
  get: ["What our Snapchat and", "TikTok work", { t: "includes.", accent: true }],
  steps: ["How we", { t: "work.", accent: true }],
  pricing: ["How much do Snapchat ads", "cost in Saudi Arabia?"],
  faq: ["Snapchat and TikTok ads in KSA,", { t: "answered.", accent: true }],
  closer: ["Let's put your brand", { t: "on Saudi screens.", accent: true }],
} satisfies Record<string, Part[]>;

const INTRO = [
  "Snapchat is one of the biggest ad channels in Saudi Arabia. People use it every day to talk to friends, watch Stories and follow creators, and many Saudi brands find that it reaches buyers they do not reach as easily on Instagram. TikTok has also become a place where people in KSA discover products, especially through short, honest videos that look like regular content rather than ads.",
  "Both platforms work differently from Facebook and Instagram. The ads are full screen vertical videos that sit between content people chose to watch, so the first second matters a lot. A polished brand video made for a website or TV often gets skipped. Simple videos that show the product in use, answer a real question or feature a real person usually do better. We plan creative for each app instead of cutting one video for every platform.",
  "MK7 Media is a digital marketing agency based in Beirut, Lebanon. We do not have an office in Saudi Arabia. We plan, launch and manage Snapchat and TikTok campaigns remotely for brands that sell in KSA and the wider Gulf, usually alongside Meta ads so all your paid channels are judged the same way. Our team speaks Arabic and English, and you can review every Arabic script before it goes live.",
  "Tracking comes first. On Snapchat we install the Snap Pixel and set up the Snap Conversions API so purchases are sent from your store's server as well as the browser. On TikTok we install the TikTok Pixel and the Events API. We test purchases paid by card, Mada, Apple Pay, Tabby, Tamara and cash on delivery, so each platform sees real orders and its algorithm can find more people like your buyers.",
];

const GET = [
  {
    n: "Vertical video creative",
    l: "Short 9:16 videos planned for Snapchat and TikTok: strong first second, Arabic captions, product shown in use, and several hooks per idea so we can test what holds attention.",
  },
  {
    n: "Snap Pixel and Conversions API",
    l: "Snap Pixel plus Conversions API set up and tested on Shopify, Salla, Zid or a custom site, with event deduplication so each order is counted once.",
  },
  {
    n: "TikTok Pixel and Events API",
    l: "TikTok's browser and server side tracking installed and checked, so TikTok campaigns can optimize for purchases and not only for views or clicks.",
  },
  {
    n: "Campaign setup and testing",
    l: "Campaigns, audiences and placements set up in Snapchat Ads Manager and TikTok Ads Manager, with a clear testing plan for creative, offers and audiences.",
  },
  {
    n: "Creator style content",
    l: "Scripts and briefs for user generated content and creator videos, so your ads look like content people already watch. Your team or your creators can film, or we can guide a shoot.",
  },
  {
    n: "One report for every channel",
    l: "Snapchat, TikTok and Meta results in one weekly report with spend, orders and cost per order, so you can see which channel earns its budget.",
  },
];

const STEPS = [
  { n: "Audit", l: "We review your current ads, tracking, store and creative on a video call, and agree on goals and a starting budget per platform." },
  { n: "Track", l: "We install and test the Snap Pixel, Conversions API, TikTok Pixel and Events API before spending at scale." },
  { n: "Create and launch", l: "We script vertical videos in Arabic and English, launch tests, and cut the ideas that do not sell." },
  { n: "Scale and report", l: "Budget moves to the winning videos and audiences, fresh creative goes out regularly, and you get a clear weekly report." },
];

const FAQ = [
  {
    q: "Are Snapchat ads worth it in Saudi Arabia?",
    a: "For many consumer brands, yes. Snapchat is one of the biggest ad channels in Saudi Arabia and reaches a large, active audience. Whether it works for you depends on your product, your creative and your tracking, so we test it with a clear budget and judge it on orders, not views.",
  },
  {
    q: "How much do Snapchat ads cost in Saudi Arabia?",
    a: "Our ads management is $400 per month, in US dollars. Your ad budget is paid directly to Snapchat, separate from our fee, and depends on your audience, your goal and your competition. We recommend a realistic starting budget on a free strategy call.",
  },
  {
    q: "Snapchat or TikTok: which is better for a Saudi brand?",
    a: "It depends on your product and your buyers. Many Saudi brands use both. We usually start with the platform that fits your audience and creative best, make sure tracking works, then test the second one with a smaller budget and compare cost per order.",
  },
  {
    q: "What is the Snap Pixel and do I need the Conversions API too?",
    a: "The Snap Pixel is a piece of code on your website that tells Snapchat when someone views a product, adds to cart or buys. The Conversions API sends the same events from your server, which helps when browsers block tracking. Using both, with deduplication, gives Snapchat a more complete view of your sales.",
  },
  {
    q: "Can Snapchat and TikTok ads work for cash on delivery stores?",
    a: "Yes. A cash on delivery order is usually counted as a purchase when it is placed. We make sure that event fires once with the right value, and we compare ad results with confirmed and delivered orders so campaigns are judged on orders that actually reach customers.",
  },
  {
    q: "Do I need professional video for Snapchat and TikTok ads?",
    a: "Usually not. Simple, clear phone videos that show the product, answer a real question or feature a real person often work better than polished brand films. What matters most is a strong first second, Arabic captions and a clear reason to buy.",
  },
  {
    q: "Can an agency in Lebanon run Snapchat ads for a Saudi brand?",
    a: "Yes. Snapchat and TikTok ads are managed online. You give us access to your own ad accounts, the ads run from them, and you keep ownership of the accounts, pixels and data. We do not have an office in Saudi Arabia, and we tell you that up front.",
  },
  {
    q: "Should Snapchat ads in Saudi Arabia be in Arabic?",
    a: "In most cases, yes, at least for the main version. Most Saudi buyers read Arabic first, and Arabic captions also help because many people watch with the sound off. We also prepare English versions when your audience includes English speaking residents.",
  },
];

const SVC = {
  name: "Snapchat and TikTok ads management for Saudi Arabia",
  type: "Social media advertising",
  description: "Snapchat and TikTok ads for brands selling in Saudi Arabia: vertical video creative in Arabic and English, Snap Pixel and Conversions API, TikTok Pixel and Events API, and reporting on real orders.",
  crumb: "Snapchat and TikTok ads for Saudi brands",
};

const LINKS = [
  { href: "/meta-ads-agency-saudi-arabia", n: "Meta ads agency for Saudi brands", l: "Facebook and Instagram ads with WhatsApp and COD tracking." },
  { href: "/shopify-developer-saudi-arabia", n: "Shopify developer for Saudi stores", l: "Arabic stores with cash on delivery, Mada, Tabby and Tamara." },
  { href: "/marketing-agency/saudi-arabia", n: "Marketing agency for Saudi businesses", l: "Everything MK7 does for brands in Riyadh, Jeddah and KSA." },
  { href: "/blog/hiring-a-marketing-agency-saudi-arabia", n: "How to choose a marketing agency for a Saudi brand", l: "Questions to ask, and red flags to watch for." },
  { href: "/blog/salla-vs-zid-vs-shopify-saudi-arabia", n: "Salla vs Zid vs Shopify", l: "Which store platform fits a Saudi brand." },
  { href: "/blog/tiktok-ads-lebanon", n: "Are TikTok ads worth it?", l: "Who TikTok ads suit, what creative works and how to track sales." },
  { href: "/blog/cash-on-delivery-ecommerce-ads", n: "Running ads for a cash on delivery store", l: "How to judge ads when buyers pay at the door." },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${SITE.url}${PATH}#service`,
      name: SVC.name,
      serviceType: SVC.type,
      description: SVC.description,
      url: `${SITE.url}${PATH}`,
      provider: { "@type": "MarketingAgency", "@id": `${SITE.url}/#org`, name: SITE.name, url: SITE.url },
      areaServed: { "@type": "Country", name: "Saudi Arabia" },
      offers: offerSchema(PLANS),
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
        { "@type": "ListItem", position: 2, name: SVC.crumb, item: `${SITE.url}${PATH}` },
      ],
    },
  ],
};

export default function SnapchatAdsSaudiArabia() {
  return (
    <Shell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="pt-32 pb-12 md:pt-44 md:pb-16">
        <div className="wrap">
          <FadeUp instant>
            <p className="eyebrow">{EYEBROW}</p>
          </FadeUp>
          <RevealHeading as="h1" onView={false} delay={0.1} className="h-display mt-5 max-w-[15ch]" parts={H.h1} />
          <FadeUp instant delay={0.4}>
            <p className="lede mt-6 max-w-[48ch]">
              {LEDE}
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
              {H.intro[0]} <span className="text-brand">{H.intro[1]}</span>
            </h2>
          </FadeUp>
          <div className="space-y-5">
            {INTRO.map((p) => (
              <FadeUp key={p.slice(0, 24)}>
                <p className="text-[16.5px] leading-relaxed text-muted">{p}</p>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* WHAT YOU GET */}
      <section className="border-t border-line-soft py-16 md:py-20">
        <div className="wrap">
          <RevealHeading as="h2" className="h-section max-w-[18ch]" parts={H.get} />
          <div className="mt-14 grid gap-px overflow-hidden rounded-[6px] border border-line bg-line sm:grid-cols-2 md:mt-20">
            {GET.map((b, i) => (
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

      {/* HOW WE WORK */}
      <section className="border-t border-line-soft py-16 md:py-20">
        <div className="wrap">
          <RevealHeading as="h2" className="h-section max-w-[18ch]" parts={H.steps} />
          <ol className="mt-12 grid gap-8 sm:grid-cols-2 md:mt-16 lg:grid-cols-4">
            {STEPS.map((s, i) => (
              <FadeUp as="li" key={s.n} delay={i * 0.06} className="border-t border-line pt-6">
                  <p className="font-mono text-[12px] text-brand">Step {i + 1}</p>
                  <h3 className="mt-4 text-[19px] font-semibold tracking-[-0.025em] md:text-[21px]">{s.n}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{s.l}</p>
                </FadeUp>
            ))}
          </ol>
        </div>
      </section>

      {/* PRICING */}
      <section className="border-t border-line-soft py-16 md:py-20">
        <div className="wrap grid gap-10 md:grid-cols-[1fr_1.4fr] md:gap-20">
          <FadeUp>
            <h2 className="h-section max-w-[14ch]">
              {H.pricing[0]} <span className="text-brand">{H.pricing[1]}</span>
            </h2>
          </FadeUp>
          <div>
            <FadeUp>
              <p className="text-[16.5px] leading-relaxed text-muted">
                {PRICING}
              </p>
            </FadeUp>
            <div className="mt-8">
              <PriceBlock plans={PLANS} notes={PRICE_NOTES} waText={WA_TEXT} />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-line-soft py-16 md:py-20">
        <div className="wrap max-w-3xl">
          <RevealHeading as="h2" className="h-section" parts={H.faq} />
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
        </div>
      </section>

      {/* RELATED */}
      <section className="border-t border-line-soft py-16 md:py-20">
        <div className="wrap grid gap-10 md:grid-cols-[1fr_1.4fr] md:gap-20">
          <FadeUp>
            <h2 className="h-section max-w-[14ch]">
              Keep <span className="text-brand">reading.</span>
            </h2>
          </FadeUp>
          <ul>
            {LINKS.map((s, i) => (
              <FadeUp as="li" key={s.href} delay={i * 0.04} className="border-t border-line first:border-t-0 md:first:border-t">
                  <Link href={s.href} className="group flex items-center justify-between gap-5 py-6">
                    <span>
                      <span className="block text-[19px] font-semibold tracking-[-0.025em] md:text-[22px]">{s.n}</span>
                      <span className="mt-1 block text-[14.5px] leading-relaxed text-muted">{s.l}</span>
                    </span>
                    <span className="text-faint transition-all duration-300 group-hover:translate-x-1 group-hover:text-text">→</span>
                  </Link>
                </FadeUp>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-tight border-t border-line-soft">
        <div className="wrap flex flex-col items-center text-center">
          <RevealHeading className="h-section max-w-[16ch]" parts={H.closer} />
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
