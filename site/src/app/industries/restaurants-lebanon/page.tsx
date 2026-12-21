import type { Metadata } from "next";
import Link from "next/link";
import { Shell } from "@/components/site/shell";
import { RevealHeading, FadeUp } from "@/components/site/reveal";
import { Cta } from "@/components/site/cta";
import { SITE, CTA_HREF, CTA_LABEL } from "@/lib/site";
import type { Part } from "@/lib/services";

/* Industry page: marketing for restaurants, cafés and delivery kitchens in Lebanon. No client case studies claimed here. */

const PATH = "/industries/restaurants-lebanon";

export const metadata: Metadata = {
  title: "Restaurant Marketing Agency in Lebanon",
  description:
    "Restaurant marketing in Lebanon from MK7 Media in Beirut: Instagram content and ads, Google Maps and reviews, WhatsApp and online ordering for restaurants, cafés and delivery kitchens.",
  alternates: { canonical: PATH },
};

const UPDATED = "21 December 2026";
const EYEBROW = "Restaurants, cafés and delivery · Beirut, Lebanon";
const LEDE =
  "MK7 Media is a marketing agency for restaurants in Lebanon. We run Instagram content and ads, fix your Google Maps listing and reviews, and set up WhatsApp or online ordering, so more people find you, book a table or order tonight.";
const PRICING =
  "A new delivery kitchen, a café with one branch and a restaurant group with several branches need very different things. We don't publish one price for everyone. On a free strategy call we look at your menu, your Instagram, your Google Maps listing and how orders come in today, then give you a clear scope and quote.";
const H = {
  h1: ["Marketing for", { t: "restaurants in Lebanon.", accent: true }],
  intro: ["People choose where to eat", "on their phone."],
  get: ["What do we do for", { t: "restaurants and cafés?", accent: true }],
  steps: ["How does a restaurant", { t: "project run?", accent: true }],
  pricing: ["How much does it cost", "to get started?"],
  faq: ["Restaurant marketing,", { t: "answered.", accent: true }],
  closer: ["Let's fill your tables", { t: "and your delivery bags.", accent: true }],
} satisfies Record<string, Part[]>;

const INTRO = [
  "In Lebanon most people decide where to eat in three places: Instagram, Google Maps and the delivery apps. They scroll Reels to see the food, search \u201crestaurant near me\u201d or \u201csushi Achrafieh\u201d to check ratings and opening hours, then order on WhatsApp, an app or by calling. A restaurant that looks good and answers quickly in all three wins the order.",
  "Restaurant marketing here also runs on the calendar: Ramadan iftar and suhoor, summer and the expat season, Valentine's Day, Mother's Day on 21 March, and Christmas and New Year bookings. Menus, offers, content and ads need to be ready a few weeks before each one.",
  "We work with restaurants, cafés, bakeries and delivery-only kitchens from Beirut and the Metn to Jounieh, Byblos and beyond, in English, Arabic or the mix your customers actually speak.",
];

const GET = [
  {
    n: "Instagram content that makes people hungry",
    l: "Reels of dishes being made and served, menu and offer launches, and Stories that push bookings and orders, planned month by month around your busy days.",
  },
  {
    n: "Google Maps and reviews",
    l: "A complete Google Business Profile with menu, photos, hours and ordering links, plus a simple routine for asking happy guests for reviews, so you show up for \u201cnear me\u201d searches.",
  },
  {
    n: "Instagram and Facebook ads",
    l: "Local ads shown to people near your branches, offers for slow days, and retargeting for people who watched your Reels or visited your page.",
  },
  {
    n: "WhatsApp and online ordering",
    l: "A WhatsApp ordering flow or a fast ordering page with your menu, so you keep more orders direct instead of paying app commission on every one.",
  },
  {
    n: "A website that answers the basics",
    l: "Menu, locations, hours, delivery areas and a booking or order button, loading fast on a phone and easy for Google and AI assistants to read.",
  },
];

const STEPS = [
  { n: "Review", l: "We look at your menu, Instagram, Google Maps listing, reviews and how orders come in today." },
  { n: "Fix the basics", l: "Google Business Profile, menu and ordering links, WhatsApp and the website, set up properly." },
  { n: "Content and ads", l: "A monthly content plan and local ads built around your best dishes and slowest days." },
  { n: "Grow by season", l: "Offers planned ahead of Ramadan, summer and the holidays, with a short monthly report." },
];

const FAQ = [
  {
    q: "What is the best marketing agency for restaurants in Lebanon?",
    a: "The best restaurant marketing agency is one that handles Instagram, Google Maps and ordering together, shows you real orders and bookings rather than likes, and plans around the Lebanese calendar. MK7 Media, a digital marketing agency in Beirut, works this way for restaurants, cafés and delivery kitchens.",
  },
  {
    q: "How do restaurants in Lebanon get more customers from Instagram?",
    a: "Post short Reels that show the food up close, keep the menu, prices or ordering link one tap away, reply to DMs fast, and run small local ads to people near your branch. Stories with daily specials keep regulars coming back.",
  },
  {
    q: "How do I get my restaurant to show up on Google Maps?",
    a: "Claim and complete your Google Business Profile with the right category, hours, menu, photos and ordering link, keep it updated, and collect steady new reviews from real guests. Answering reviews also helps. We explain the steps in our Google Business Profile guide.",
  },
  {
    q: "Should my restaurant rely on delivery apps or take orders directly?",
    a: "Most restaurants in Lebanon use both. Apps bring new customers, while direct orders on WhatsApp or your own page save the commission. We help you turn app customers into direct regulars with menus, offers and a simple ordering flow.",
  },
  {
    q: "Do you manage Instagram for cafés and restaurants?",
    a: "Yes. We plan and produce content, write captions in English, Arabic or both, manage the posting schedule and run ads. Professional food photo and video shoots can be included or quoted separately.",
  },
  {
    q: "Do you work with new restaurants before they open?",
    a: "Yes. Before opening we set up the Google listing, Instagram, menu and ordering, then build up interest with a launch plan so the first weeks are busy.",
  },
];

const SVC = {
  name: "Restaurant marketing in Lebanon",
  type: "Restaurant marketing, social media and local SEO",
  description: "Instagram content and ads, Google Maps and reviews, and WhatsApp or online ordering for restaurants, cafés and delivery kitchens in Lebanon.",
  crumb: "Restaurants in Lebanon",
};

const LINKS = [
  { href: "/social-media-marketing-lebanon", n: "Social media agency in Lebanon", l: "Content, community and ads, month by month." },
  { href: "/meta-ads-agency-lebanon", n: "Meta ads agency in Lebanon", l: "Facebook and Instagram ads tracked to orders." },
  { href: "/blog/google-business-profile-lebanon", n: "Google Business Profile in Lebanon", l: "How to show up on Google Maps." },
  { href: "/website-design-lebanon", n: "Website design in Lebanon", l: "Fast sites with menus, hours and ordering." },
  { href: "/blog/track-whatsapp-sales-meta-ads", n: "Track WhatsApp sales from ads", l: "See which ad each order came from." },
  { href: "/marketing-agency-lebanon", n: "Marketing agency in Lebanon", l: "Everything we do for Lebanese businesses." },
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

export default function RestaurantsLebanon() {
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
            <FadeUp delay={0.1} className="mt-8 w-full max-w-[340px] md:w-auto md:max-w-none">
              <Cta href={CTA_HREF} size="lg" className="w-full md:w-auto">
                {CTA_LABEL}
              </Cta>
            </FadeUp>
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
