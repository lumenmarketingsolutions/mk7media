import type { Metadata } from "next";
import Link from "next/link";
import { Shell } from "@/components/site/shell";
import { RevealHeading, FadeUp } from "@/components/site/reveal";
import { Cta } from "@/components/site/cta";
import { SITE, CTA_HREF, CTA_LABEL } from "@/lib/site";
import type { Part } from "@/lib/services";
import { PriceBlock, offerSchema } from "@/components/site/price-block";
import { adsPlans, priceNotes, withAed } from "@/lib/prices";

/* Landing page for "tiktok ads agency dubai", "snapchat ads uae" and "tiktok ads abu dhabi" searches.
   MK7 has no office or trade licence in the UAE: the team works remotely from Beirut, and the copy says so. */

const PATH = "/tiktok-snapchat-ads-uae";

export const metadata: Metadata = {
  title: { absolute: "TikTok and Snapchat Ads Agency for UAE Brands" },
  description:
    "TikTok and Snapchat ads for Dubai, Abu Dhabi and Sharjah brands: vertical video in English and Arabic, with TikTok Events API and Snap CAPI set up first.",
  alternates: { canonical: PATH, languages: { en: PATH, ar: `/ar${PATH}`, "x-default": PATH } },
};

const EYEBROW = "TikTok and Snapchat ads · UAE, run from Beirut";
const LEDE =
  "TikTok and Snapchat ads for brands in Dubai, Abu Dhabi, Sharjah and the other emirates: vertical video made for each app, in English and Arabic, with server side tracking set up first so the ads learn from real sales.";
const PRICING =
  "Running TikTok and Snapchat ads has two costs: the ad budget you pay to TikTok and Snapchat directly, and our ads management, which is $400 per month (about AED 1,470), in US dollars, the same price in every country we work in. On a free strategy call we look at your goal and suggest a realistic way to start.";
const PLANS = withAed(adsPlans());
const PRICE_NOTES = priceNotes("en", { platform: "TikTok and Snapchat", aed: true });
const WA_TEXT = "Hi MK7, I'm in the UAE and I'd like help with TikTok and Snapchat ads.";
const H = {
  h1: ["TikTok and Snapchat ads", { t: "for UAE brands.", accent: true }],
  intro: ["Short video,", "real sales."],
  get: ["What we do on", "TikTok and Snapchat", { t: "for UAE brands.", accent: true }],
  steps: ["How we work with you", { t: "remotely.", accent: true }],
  pricing: ["How much do TikTok and", "Snapchat ads cost in the UAE?"],
  faq: ["TikTok and Snapchat ads in the UAE,", { t: "answered.", accent: true }],
  closer: ["Let's make videos", { t: "that sell in the UAE.", accent: true }],
} satisfies Record<string, Part[]>;

const INTRO = [
  "TikTok and Snapchat reach UAE audiences that Facebook and Instagram alone can miss, especially younger buyers who spend a lot of time on short, full screen video. Both apps reward ads that look like the content people already watch there: filmed on a phone, fast to the point, with sound and captions. A polished TV style ad or a resized Instagram post usually gets skipped.",
  "MK7 Media is a digital marketing agency based in Beirut, Lebanon. We do not have an office or a trade licence in the UAE. We plan and run TikTok and Snapchat campaigns remotely for brands in Dubai, Abu Dhabi, Sharjah and the rest of the country. Our team speaks Arabic and English, so we can write hooks, scripts and captions in both and test which one your buyers respond to. Beirut is one to two hours behind the UAE depending on the season, so our working hours overlap with yours.",
  "Video is the hard part. We write short scripts and shot lists that you, your team or a creator can film in the UAE, and we edit the footage into several versions for each app. If you already work with creators, we brief them so their videos work as ads, not just as posts. We do not film on the ground in the UAE ourselves, and we tell you that before we start.",
  "Tracking comes before budget. Browsers and phones block a lot of pixel data, so we set up the TikTok pixel with the Events API and the Snap Pixel with the Snap Conversions API, so purchases and leads are also sent from your store or server. For brands that close sales on WhatsApp, we plan how those sales get counted too. Then the campaigns are judged on orders and qualified leads, not on views.",
];

const GET = [
  {
    n: "Vertical creative for each app",
    l: "Short scripts, hooks and edits made for full screen video, with English and Arabic versions, and several angles to test instead of one ad that runs until it tires.",
  },
  {
    n: "TikTok Events API",
    l: "TikTok pixel plus Events API set up and checked, so purchases, add to carts and leads are counted even when the browser blocks the pixel.",
  },
  {
    n: "Snap Pixel and Conversions API",
    l: "Snap Pixel and the Snap Conversions API connected to your store or site, with events matched so Snapchat can find more people like your buyers.",
  },
  {
    n: "Campaigns built around one goal",
    l: "Sales, leads or messages. Each campaign has one job, a clear audience and a budget that matches it, across Dubai, Abu Dhabi and the other emirates.",
  },
  {
    n: "Spark Ads and creator content",
    l: "Where it fits, we run creator or brand posts as ads with the poster's permission, and brief creators so their videos can be used in campaigns.",
  },
  {
    n: "Plain reporting",
    l: "A short weekly report on spend, sales or leads, cost per result, which videos worked and what we will test next.",
  },
];

const STEPS = [
  { n: "Audit and tracking", l: "We check your TikTok and Snapchat accounts, pixels and store, then fix tracking before any budget is spent." },
  { n: "Scripts and creative", l: "We write scripts and shot lists, you or your creators film, and we edit English and Arabic versions." },
  { n: "Launch and test", l: "Campaigns go live with several videos per audience, so we learn quickly which hooks and offers work." },
  { n: "Scale what sells", l: "Budget moves to the videos and audiences that bring sales, and new videos replace the ones that tire." },
];

const FAQ = [
  {
    q: "Are TikTok ads or Snapchat ads better for a brand in Dubai?",
    a: "It depends on who you sell to and what you sell. Many UAE brands test both, because the audiences overlap only partly. We usually start where your buyers already spend time, set up tracking on both, and move budget toward the app that brings sales at the best cost.",
  },
  {
    q: "How much should I spend on TikTok or Snapchat ads in the UAE?",
    a: "There is no single right number. Enough budget is needed for each campaign to get results it can learn from, and that depends on your product price and goal. We suggest a starting budget on the strategy call after looking at your numbers. You pay the ad budget to TikTok and Snapchat directly. Our ads management fee is $400 per month (about AED 1,470), separate from the ad budget. The dirham amounts are approximate, at the pegged rate of 3.6725 AED per US dollar.",
  },
  {
    q: "Should UAE ads be in Arabic or English?",
    a: "Often both. The UAE has a large English speaking expat audience and a large Arabic speaking one. We make both versions and test them, and we target by language where the apps allow it, instead of guessing.",
  },
  {
    q: "What is the TikTok Events API and do I need it?",
    a: "The Events API sends conversion events such as purchases from your server or store to TikTok, alongside the browser pixel. It helps TikTok count results the pixel misses. If you sell online and run TikTok ads, it is worth setting up. Shopify and several other platforms offer it through their TikTok app.",
  },
  {
    q: "What is the Snap Conversions API?",
    a: "It is Snapchat's server side way to receive events like purchases and leads, working together with the Snap Pixel. It makes tracking more complete and helps Snapchat find buyers. We set it up and check that events are matched and not counted twice.",
  },
  {
    q: "Do you film the videos in the UAE?",
    a: "No. Our team is in Beirut. We write scripts and shot lists, you or a UAE based creator films them, and we edit and run them. Phone filmed videos often perform well on both apps, so you do not need a big production to start.",
  },
  {
    q: "Can TikTok and Snapchat ads send people to WhatsApp?",
    a: "Both apps can send people to a website or landing page that opens a WhatsApp chat, and features change over time, so we check what each app currently offers for your account. If WhatsApp is where you close sales, we also plan how those sales are counted back to the ads.",
  },
  {
    q: "Can a remote agency in Lebanon manage ads for a UAE brand?",
    a: "Yes. Everything runs inside your own ad accounts, which stay in your name, and we work over video calls, WhatsApp and shared reports. We do not have an office in the UAE, and we say so up front.",
  },
];

const SVC = {
  name: "TikTok and Snapchat ads for UAE brands",
  type: "Social media advertising",
  description: "TikTok and Snapchat ad campaigns for brands in Dubai, Abu Dhabi and the UAE: vertical video in English and Arabic, TikTok Events API and Snap Conversions API, run remotely from Beirut.",
  crumb: "TikTok and Snapchat ads for UAE brands",
};

const LINKS = [
  { href: "/meta-ads-agency-uae", n: "Meta ads agency for UAE brands", l: "Facebook and Instagram ads with Conversions API and WhatsApp tracking." },
  { href: "/shopify-developer-uae", n: "Shopify developer for UAE brands", l: "English and Arabic stores with Tabby, Tamara and cash on delivery." },
  { href: "/whatsapp-marketing-uae", n: "WhatsApp marketing for UAE businesses", l: "Click to WhatsApp ads, automated replies and sales tracking." },
  { href: "/social-media-marketing-dubai", n: "Social media marketing in Dubai", l: "Instagram and TikTok content and ads in English and Arabic." },
  { href: "/blog/hiring-a-marketing-agency-dubai", n: "How to choose a marketing agency in Dubai", l: "Questions to ask, and red flags to watch for." },
  { href: "/snapchat-ads-saudi-arabia", n: "Snapchat and TikTok ads for Saudi brands", l: "The same approach for brands selling in KSA." },
  { href: "/marketing-agency/uae", n: "Marketing agency for UAE businesses", l: "Everything MK7 does for brands in Dubai and the UAE." },
  { href: "/blog/marketing-agency-cost-dubai", n: "How much a marketing agency costs in Dubai", l: "2026 market ranges in AED, with sources, next to our prices." },
  { href: "/blog/digital-marketing-agency-dubai-vs-lebanon", n: "Hiring a Lebanon agency for a Dubai business", l: "What to check before you work with a remote team." },
  { href: "/services/paid-ads", n: "Paid ads services", l: "Meta, Google, YouTube and TikTok ads, built around sales." },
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
      areaServed: { "@type": "Country", name: "United Arab Emirates" },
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

export default function TiktokSnapchatAdsUae() {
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
