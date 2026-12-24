import type { Metadata } from "next";
import Link from "next/link";
import { Shell } from "@/components/site/shell";
import { RevealHeading, FadeUp } from "@/components/site/reveal";
import { Cta } from "@/components/site/cta";
import { SITE, CTA_HREF, CTA_LABEL } from "@/lib/site";
import type { Part } from "@/lib/services";
import { PriceBlock, offerSchema } from "@/components/site/price-block";
import { adsPlans, priceNotes } from "@/lib/prices";

/* Landing page for "meta ads agency qatar", "facebook ads agency doha" and "instagram ads qatar" searches.
   MK7 has no office in Qatar: the team works remotely from Beirut, and the copy says so. */

const PATH = "/meta-ads-agency-qatar";

export const metadata: Metadata = {
  title: { absolute: "Meta Ads Agency for Qatar: Facebook & Instagram Ads, Doha" },
  description:
    "Facebook and Instagram ads for Qatar brands, sized for a small market: audience sizing, Arabic and English creative and WhatsApp sales tracking.",
  alternates: { canonical: PATH, languages: { en: PATH, ar: `/ar${PATH}`, "x-default": PATH } },
};

const UPDATED = "22 December 2026";
const EYEBROW = "Meta ads · Qatar, run from Beirut";
const LEDE =
  "Facebook and Instagram ads for brands in Doha, Lusail and the rest of Qatar, planned and managed remotely by our Meta certified team in Beirut, in Arabic and English, and measured by the sales they bring in.";
const PRICING =
  "Qatar ad budgets behave differently from those in bigger markets. With roughly three million people, most of them in and around Doha, an audience runs out faster, so the budget that makes sense is usually the one your audience can absorb before frequency climbs, not the biggest one you can afford. Our ads management is $400 per month, in US dollars, the same price in every country we work in, and the ad budget is paid directly to Meta, separate from our fee. On a free strategy call we size your audience and suggest a starting budget it can carry.";
const PLANS = adsPlans();
const PRICE_NOTES = priceNotes("en", { platform: "Meta" });
const WA_TEXT = "Hi MK7, I'm in Qatar and I'd like help with Meta ads (Facebook and Instagram).";
const H = {
  h1: ["Meta ads agency", { t: "for Qatar brands.", accent: true }],
  intro: ["Meta ads in Qatar,", "run from Beirut."],
  get: ["What our Meta ads team", { t: "does for Qatar brands.", accent: true }],
  steps: ["How we work with you", { t: "remotely.", accent: true }],
  pricing: ["How much do Meta ads", "cost in Qatar?"],
  faq: ["Meta ads in Qatar,", { t: "answered.", accent: true }],
  closer: ["Let's make your Qatar ads", { t: "pay for themselves.", accent: true }],
} satisfies Record<string, Part[]>;

const INTRO = [
  "Meta ads are the paid ads people see on Facebook, Instagram and Messenger, and the ads that open a chat on WhatsApp. Qatar is a small market with high spending power and a large expatriate population, so one audience in Doha can include Qatari nationals, Arabic speaking residents from across the region and many English speakers. A campaign can reach all of them, but only if the targeting, the language and the creative are planned for it.",
  "Because the market is small, the same people see your ads again and again if the audiences and creative are not managed carefully. Wasted impressions are expensive here, so we keep audiences tight, rotate fresh creative and watch frequency every week, instead of copying a campaign built for a much bigger country.",
  "MK7 Media is a digital marketing agency based in Beirut, Lebanon. We do not have an office in Qatar and we do not pretend to. We work remotely with brands in Doha, Lusail, Al Rayyan and Al Wakrah, the same way many Qatar businesses already work with designers, developers and media buyers in other cities. Everything happens in your own ad account, on calls, on WhatsApp and in shared reports, so you see what we see.",
  "The time difference is small: Doha is on the same clock as Beirut for part of the year and one hour ahead for the rest, so our working days overlap almost fully. Your weekend is Friday and Saturday, ours is different, and we plan launches and reports around that. Many Qatar sales start as an Instagram DM or a WhatsApp chat before the customer pays, so we set up Meta ads to report the purchase itself back to Meta, not just the click or the message.",
];

const GET = [
  {
    n: "Audience sizing before budget",
    l: "We estimate how many people in Qatar can realistically buy from you, then set a budget that audience can carry, instead of pushing spend into the same few thousand people.",
  },
  {
    n: "Creative for a mixed audience",
    l: "Arabic for Qatari and Arab buyers, English for the wider resident market, and a separate version when your customers are mostly from one community. Each language is tested, not just translated.",
  },
  {
    n: "Frequency and creative refresh",
    l: "In a small market, the same ad wears out quickly. We track frequency weekly and plan new hooks, formats and offers before results drop, not after.",
  },
  {
    n: "Calendar built around Qatar",
    l: "Ramadan and Eid, Qatar National Day on 18 December, summer travel when many residents leave, and the Friday and Saturday weekend all change when people buy. Budgets move with them.",
  },
  {
    n: "Orders that close on WhatsApp",
    l: "Many Doha buyers ask a question on WhatsApp or Instagram before they pay. Our Meta approved app reports those chat orders back to Meta, so the ads learn from real sales.",
  },
  {
    n: "Tracking you can trust",
    l: "Pixel and Conversions API checked before launch, so purchases and leads still count when browsers and phones block tracking. Reports in plain words, weekly.",
  },
];

const STEPS = [
  { n: "Size the market", l: "A call about your offer and customers, then an honest estimate of how big your buying audience in Qatar really is." },
  { n: "Fix tracking", l: "Pixel, Conversions API and WhatsApp order tracking set up in your own accounts before any money is spent." },
  { n: "Launch small, in both languages", l: "A tight first campaign with Arabic and English creative, so we learn which audience and message sells." },
  { n: "Refresh before it tires", l: "Weekly checks on frequency and cost per sale, new creative on a schedule, and budget moved around Qatar's calendar." },
];

const FAQ = [
  {
    q: "How much should I spend on Meta ads in Qatar?",
    a: "Start with what your audience can absorb. Qatar is small, so a budget that would be modest in a big country can show the same people your ad many times a week here. We size your audience first, then suggest a starting budget and raise it only while cost per sale holds. Our ads management fee is $400 per month, separate from the ad budget.",
  },
  {
    q: "Qatar is a small market. Will my ads keep reaching the same people?",
    a: "They can, if nobody watches it. We keep an eye on frequency every week, refresh creative before it wears out and use separate audiences for new people, website visitors and past buyers, so your budget keeps reaching people who have not tuned out yet.",
  },
  {
    q: "Should ads in Qatar be in Arabic or English?",
    a: "It depends on who buys from you. Qatari nationals are a minority of residents, and many of your customers may be Arab, South Asian, Filipino or Western residents who read English. Luxury and government facing brands often need strong Arabic; many retail and service brands sell mostly in English. We test both and let sales decide.",
  },
  {
    q: "When are the busiest times to advertise in Qatar?",
    a: "Ramadan and the run up to Eid, Qatar National Day on 18 December, back to school and the cooler months from October to April are usually the strongest. Summer is often quieter because many residents travel. We plan creative and budget around your own sales history, not just the calendar.",
  },
  {
    q: "Do you have an office in Doha?",
    a: "No. Our team is in Beirut and works remotely with brands in Qatar. We meet on video calls, talk on WhatsApp and share live reports. Doha is at most one hour ahead of Beirut, so our working hours overlap with yours.",
  },
  {
    q: "Can Meta ads send Qatar customers straight to WhatsApp?",
    a: "Yes, and for many Doha businesses it is the best first step, because customers want to ask about delivery, sizes or availability before they pay. With our approved app, the chats that turn into orders are reported back to Meta, so the campaign learns to find buyers.",
  },
  {
    q: "Who owns the ad account and the data?",
    a: "You do. We work inside your Meta Business Manager as a partner. If we ever stop working together, the account, the pixel, the audiences and the history stay with you.",
  },
];

const SVC = {
  name: "Meta ads management for Qatar brands",
  type: "Facebook and Instagram advertising",
  description: "Meta, Facebook and Instagram ad campaigns for brands in Qatar, run remotely from Beirut, with pixel, Conversions API and WhatsApp sales tracking.",
  crumb: "Meta ads agency for Qatar brands",
};

const LINKS = [
  { href: "/marketing-agency/qatar", n: "Marketing agency for Qatar businesses", l: "Everything MK7 does for brands in Doha and across Qatar." },
  { href: "/whatsapp-marketing-qatar", n: "WhatsApp marketing in Qatar", l: "Business Platform, Arabic and English chatbots and sales tracking." },
  { href: "/ecommerce-website-qatar", n: "Ecommerce and Shopify stores in Qatar", l: "Stores built for card payments, Apple Pay and cash on delivery." },
  { href: "/meta-ads-agency-uae", n: "Meta ads agency for UAE brands", l: "The same Meta ads work for brands in Dubai and Abu Dhabi." },
  { href: "/shopify-developer-saudi-arabia", n: "Shopify developer for Saudi stores", l: "Stores built to sell across the Gulf." },
  { href: "/meta-ads-agency-lebanon", n: "Meta ads agency in Lebanon", l: "How we run Meta ads for brands at home in Beirut." },
  { href: "/blog/track-whatsapp-sales-meta-ads", n: "How to track WhatsApp sales back to your Meta ads", l: "Click IDs and the Conversions API, explained." },
  { href: "/blog/click-to-whatsapp-ads", n: "Click to WhatsApp ads", l: "How ads that open a chat work and when to use them." },
  { href: "/blog/meta-ads-for-beginners", n: "Meta ads explained in plain words", l: "Campaigns, ad sets, ads, pixel and events." },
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
      areaServed: { "@type": "Country", name: "Qatar" },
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

export default function MetaAdsAgencyQatar() {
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
            <p className="mt-5 text-[13.5px] text-faint">
              By <Link href="/about#founder" className="underline decoration-line underline-offset-4 hover:text-text">Marykate Ghazarian</Link>, founder of MK7 Media · Updated {UPDATED}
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
