import type { Metadata } from "next";
import Link from "next/link";
import { Shell } from "@/components/site/shell";
import { RevealHeading, FadeUp } from "@/components/site/reveal";
import { Cta } from "@/components/site/cta";
import { PriceBlock, offerSchema, type Plan } from "@/components/site/price-block";
import { SITE, CTA_HREF, CTA_LABEL } from "@/lib/site";
import type { Part } from "@/lib/services";

/* Landing page for "social media marketing lebanon" and "social media agency beirut" searches. */

const PATH = "/social-media-marketing-lebanon";

export const metadata: Metadata = {
  title: { absolute: "Social Media Agency in Lebanon: Management and Marketing in Beirut" },
  description:
    "Social media agency in Beirut, Lebanon: social media management, Reels, content creation and ad creative that bring DMs and WhatsApp orders.",
  alternates: { canonical: PATH, languages: { en: PATH, ar: `/ar${PATH}`, fr: `/fr${PATH}`, "x-default": PATH } },
};

const UPDATED = "20 December 2026";
const EYEBROW = "Social media · Beirut, Lebanon";
const LEDE =
  "Social media marketing in Lebanon that does more than fill a feed. We shoot, edit and post content people stop for, and turn the best of it into ads that sell.";
const PLANS: Plan[] = [
  {
    "name": "Social media management",
    "price": 300,
    "unit": "/month",
    "features": [
      "Static posts and stories"
    ]
  },
  {
    "name": "Content: 7 videos",
    "price": 700,
    "features": [
      "7 videos"
    ]
  },
  {
    "name": "Content: 13 videos",
    "price": 1200,
    "features": [
      "13 videos"
    ]
  }
];
const PRICE_NOTES = [
  "Prices in US dollars."
];
const WHO = [
  "Businesses that want their pages posted on regularly without doing it themselves",
  "Brands that need Reels and videos that look professional",
  "Restaurants, shops and clinics that want a consistent look on Instagram",
  "Companies that plan to run ads and need content to run them with"
];
const WA_TEXT = "Hi MK7, I'd like help with social media management.";
const H = {
  h1: ["Social media agency", { t: "in Lebanon.", accent: true }],
  intro: ["A social media agency", "built for sales."],
  get: ["What our social team", { t: "handles.", accent: true }],
  month: ["What a month", "with us", { t: "looks like.", accent: true }],
  steps: ["How we run", { t: "your socials.", accent: true }],
  pricing: ["Social media pricing", "in Lebanon."],
  faq: ["Social media in Lebanon,", { t: "answered.", accent: true }],
  closer: ["Let's make content", { t: "worth watching.", accent: true }],
} satisfies Record<string, Part[]>;

const INTRO = [
  "In Lebanon, Instagram is the shop window. People discover a brand on Reels, check the page to see if it looks real, then send a DM or a WhatsApp message to order. If your page is quiet or your content looks like everyone else's, that customer scrolls on.",
  "MK7 Media is a social media agency in Beirut that treats content as part of the sales system. We plan formats around what performs, shoot and edit Reels with a hook in the first second, keep a steady posting calendar, and manage comments and messages so nobody waits for an answer. Across client Reels, our content has passed 30 million views.",
  "Because the same team runs paid ads, the content that works organically becomes ad creative, and what we learn from the ads shapes the next round of posts. Each one feeds the other.",
  "As a social media marketing agency, we work with restaurants and cafés, clinics, fashion and jewellery brands, online stores selling through WhatsApp and cash on delivery, and service businesses across Lebanon, from Beirut and the Metn to Jounieh, Byblos, Tripoli, Saida and Zahle. Content can be in English, Arabic or the mix your customers actually speak."
];

const GET = [
  {
    n: "Content planning",
    l: "A monthly plan built around your offers, your seasons and the formats that perform in your category.",
  },
  {
    n: "Shooting",
    l: "Reels, product content and ad creative, shot around your product and your comfort on camera.",
  },
  {
    n: "Editing that holds attention",
    l: "Hooks in the first second, tight pacing and captions, edited for the way people watch on their phones.",
  },
  {
    n: "Posting and page management",
    l: "A steady calendar so your page never goes quiet, plus comments and messages handled day to day.",
  },
  {
    n: "Ad creative",
    l: "The strongest pieces cut into ads for Meta and TikTok, built to sell and tested against each other.",
  }
];

const MONTH = [
  { n: "Planning call", l: "We agree the month's offers, launches and dates, and the formats and hooks we will test." },
  { n: "Shoot", l: "Content shot in batches at your location or with your footage, so one session covers weeks of posts." },
  { n: "Reels, Stories and posts", l: "Edited for phones with captions and a hook in the first second, then scheduled on a steady calendar." },
  { n: "Comments and messages", l: "Replies to comments and DMs so questions turn into orders, with WhatsApp handover when needed." },
  { n: "Ad creative", l: "The best performing pieces cut into ads for Meta and TikTok, ready to test." },
  { n: "Monthly report", l: "What we posted, what performed, what came in through DMs and WhatsApp, and the plan for next month." }
];

const STEPS = [
  { n: "Strategy call", l: "Your brand, your audience, your goals and what you are comfortable showing on camera." },
  { n: "Plan", l: "A content calendar with formats, hooks and topics, agreed with you before anything is shot." },
  { n: "Shoot and edit", l: "Content produced in batches, edited for Reels, Stories and ads." },
  { n: "Post and improve", l: "Content goes live on schedule, and what performs shapes next month's plan." }
];

const MGMT = [
  "Content calendar planned with you each month",
  "Posts, Reels and stories designed, edited and published for you",
  "Captions in English, Arabic or the mix your customers use",
  "Replies to comments and messages so nobody waits for an answer",
  "A monthly report on what performed and what came in through DMs and WhatsApp"
];

const FAQ = [
  {
    q: "How much does social media management cost in Lebanon?",
    a: "Social media management is $300 per month for static posts and stories. Video content is $700 for 7 videos or $1,200 for 13 videos.",
  },
  {
    q: "Do you offer social media management packages?",
    a: "Yes. Social media management can cover content planning, Reels and posts, publishing, community replies and ad creative. We build the package around how often you want to post and which platforms matter for your business, then quote it on a free strategy call.",
  },
  {
    q: "Do you make organic content or ad creative?",
    a: "Both. Organic content builds the brand and ad creative is built to sell. Each one feeds the other.",
  },
  {
    q: "Do I have to be on camera?",
    a: "Not always. We plan formats around your comfort and your product, from product focused content to creator style videos to founder led stories.",
  },
  {
    q: "Which platforms do you manage?",
    a: "Our work centres on Instagram and Facebook, with Reels at the heart of it. We also produce creative for TikTok and YouTube when those platforms fit your audience.",
  },
  {
    q: "Will you answer comments and DMs?",
    a: "Yes, page management can include comments and messages. For brands with lots of DMs we can also set up WhatsApp automation so common questions get an instant reply.",
  },
  {
    q: "What does a social media marketing agency in Lebanon do?",
    a: "It plans, produces and publishes your content, manages your page, and turns the best pieces into ads. At MK7 that means a monthly content plan, Reels and posts shot and edited for phones, a steady posting calendar, replies to comments and messages, and ad creative for Meta and TikTok, all tied to the sales that come in through DMs and WhatsApp.",
  },
  {
    q: "Do you work with businesses outside Beirut?",
    a: "Yes. We are based in Beirut and work with businesses across Lebanon, including Jounieh, Byblos, Tripoli, Saida, Zahle and the Metn. Planning, approvals and reporting happen online and on WhatsApp, and shoot days are agreed with you.",
  },
  {
    q: "Can you make content in Arabic?",
    a: "Yes. We write captions and scripts in English, Arabic or a mix of both, depending on how your customers talk and search.",
  },
  {
    q: "How long before social media brings results?",
    a: "Organic growth builds over months, not weeks, so a steady calendar matters more than any single post. Ads made from your best content can start bringing messages as soon as they go live, and each month's results shape the next plan.",
  },
  {
    q: "Can social media marketing actually bring sales in Lebanon?",
    a: "Yes, when content, ads and follow up work together. We connect the content to paid campaigns and track the sales that come through DMs and WhatsApp, so you can see what the page brings in.",
  },
  {
    q: "Who can manage my Instagram in Lebanon?",
    a: "A social media agency like MK7 Media in Beirut can run your Instagram for you: planning, shooting and editing Reels, posting on a steady calendar, replying to comments and DMs, and turning the best content into ads. You approve the plan each month and keep full ownership of your account.",
  },
  {
    q: "How do I choose the best social media agency in Lebanon?",
    a: "Look at work they have made for brands like yours, not just their own page. Ask who shoots and edits the content, how many rounds of changes you get, who answers comments and DMs, and how they report results. The best sign is an agency that ties content to sales coming in through DMs and WhatsApp, not only to likes and followers.",
  },
  {
    q: "What is the difference between social media management and social media marketing?",
    a: "Social media management is running the page: planning, posting and replying to comments and messages. Social media marketing is the wider job of using social media to grow sales, which adds content strategy, ad creative and paid campaigns. We do both, so the posts and the ads work from the same plan.",
  },
  {
    q: "Do you do social media for restaurants and cafés in Lebanon?",
    a: "Yes. For restaurants and cafés we plan food and behind the scenes Reels, menu and offer launches, and Stories that drive bookings and delivery orders, with WhatsApp or DM ordering made easy from the page.",
  },
  {
    q: "What does social media management in Lebanon include?",
    a: "Planning the content calendar, making and publishing posts, Reels and stories, writing captions, replying to comments and messages, and a monthly report. We run it as one service so your page stays active and consistent.",
  },
  {
    q: "Can you manage my Instagram and Facebook pages together?",
    a: "Yes. We plan one calendar for both and adapt each piece to the platform, so you are not posting the same file twice without thought.",
  },
];

const SVC = {
  name: "Social media marketing in Lebanon",
  type: "Social media management and content creation",
  description: "Content planning, Reels, ad creative, posting and page management for brands in Lebanon, by a social media agency in Beirut.",
  crumb: "Social media marketing in Lebanon",
};

const LINKS = [
  { href: "/industries/fashion-lebanon", n: "Marketing for fashion brands in Lebanon", l: "Content, ads and a store built for drops." },
  { href: "/industries/restaurants-lebanon", n: "Marketing for restaurants in Lebanon", l: "Instagram, Google Maps and ordering for restaurants and cafés." },
  { href: "/industries/jewellery-lebanon", n: "Marketing for jewellery brands in Lebanon", l: "Content that shows the detail and builds trust." },
  { href: "/industries/home-decor-lebanon", n: "Marketing for home décor brands in Lebanon", l: "Showing products in real rooms, then selling them." },
  { href: "/blog/digital-marketing-agencies-beirut", n: "Digital marketing agencies in Beirut, compared", l: "A fair look at your options before you hire." },
  { href: "/services/content-social", n: "Content and social services", l: "Reels and ad creative people stop scrolling for." },
  { href: "/meta-ads-agency-lebanon", n: "Meta ads agency in Lebanon", l: "Turn your best content into ads that sell." },
  { href: "/blog/how-to-promote-your-business-online", n: "How to promote a new business online", l: "Content, reviews and your first ad dollars." },
  { href: "/blog/meta-ads-lebanon-guide", n: "How to run Meta ads in Lebanon that actually sell", l: "Creative, WhatsApp campaigns and the numbers to watch." },
  { href: "/ecommerce-website-lebanon", n: "Ecommerce websites in Lebanon", l: "A store for your followers to buy from." },
  { href: "/marketing-agency-lebanon", n: "Marketing agency in Lebanon", l: "Everything MK7 does for Lebanese brands." },
  { href: "/work", n: "Our work", l: "Results from MK7 clients." },
  { href: "/blog/social-media-management-packages-lebanon", n: "Social media management packages in Lebanon", l: "What a package should include and what to ask." },
  { href: "/blog/instagram-ads-lebanon", n: "Instagram ads in Lebanon", l: "Turning Reels into WhatsApp messages and sales." }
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
      areaServed: { "@type": "Country", name: "Lebanon" },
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
        { "@type": "ListItem", position: 2, name: SVC.crumb, item: `${SITE.url}${PATH}` }
      ],
    }
  ],
};

export default function SocialMediaMarketingLebanon() {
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

      {/* A TYPICAL MONTH */}
      <section className="border-t border-line-soft py-16 md:py-20">
        <div className="wrap">
          <RevealHeading as="h2" className="h-section max-w-[18ch]" parts={H.month} />
          <ul className="mt-12 grid gap-8 sm:grid-cols-2 md:mt-16 lg:grid-cols-3">
            {MONTH.map((m, i) => (
              <FadeUp as="li" key={m.n} delay={i * 0.05} className="border-t border-line pt-6">
                <h3 className="text-[19px] font-semibold tracking-[-0.025em] md:text-[21px]">{m.n}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{m.l}</p>
              </FadeUp>
            ))}
          </ul>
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

      {/* WHO */}
      <section className="border-t border-line-soft py-16 md:py-20">
        <div className="wrap grid gap-10 md:grid-cols-[1fr_1.4fr] md:gap-20">
          <FadeUp>
            <h2 className="h-section max-w-[14ch]">
              Who this is <span className="text-brand">for.</span>
            </h2>
          </FadeUp>
          <FadeUp>
            <ul className="space-y-3 text-[16.5px] leading-relaxed text-muted">
              {WHO.map((w) => (
                <li key={w} className="flex gap-3">
                  <span aria-hidden className="text-brand">✓</span>
                  <span>{w}</span>
                </li>
              ))}
            </ul>
          </FadeUp>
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
            <PriceBlock plans={PLANS} notes={PRICE_NOTES} waText={WA_TEXT} />
          </div>
        </div>
      </section>

      {/* FIRST MONTH */}
      <section className="border-t border-line-soft py-16 md:py-20">
        <div className="wrap grid gap-10 md:grid-cols-[1fr_1.4fr] md:gap-20">
          <FadeUp>
            <h2 className="h-section max-w-[14ch]">
              What social media <span className="text-brand">management includes.</span>
            </h2>
          </FadeUp>
          <FadeUp>
            <ul className="space-y-3 text-[16.5px] leading-relaxed text-muted">
              {MGMT.map((w) => (
                <li key={w} className="flex gap-3">
                  <span aria-hidden className="text-brand">✓</span>
                  <span>{w}</span>
                </li>
              ))}
            </ul>
          </FadeUp>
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
