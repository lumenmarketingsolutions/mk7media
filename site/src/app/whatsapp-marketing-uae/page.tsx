import type { Metadata } from "next";
import Link from "next/link";
import { Shell } from "@/components/site/shell";
import { RevealHeading, FadeUp } from "@/components/site/reveal";
import { Cta } from "@/components/site/cta";
import { SITE, CTA_HREF, CTA_LABEL } from "@/lib/site";
import type { Part } from "@/lib/services";

/* Landing page for "whatsapp marketing uae", "whatsapp business api dubai" and "click to whatsapp ads abu dhabi" searches.
   Also answers the long AI style questions UAE searchers ask (which ad each WhatsApp buyer came from, segmenting chats).
   MK7 has no office or trade licence in the UAE: the team works remotely from Beirut, and the copy says so. */

const PATH = "/whatsapp-marketing-uae";

export const metadata: Metadata = {
  title: { absolute: "WhatsApp Marketing for UAE Businesses | MK7 Media" },
  description:
    "WhatsApp Business Platform for UAE businesses: click to WhatsApp ads, automated replies, catalogue, opt-in broadcasts and WhatsApp sales sent to Meta ads.",
  alternates: { canonical: PATH, languages: { en: PATH, ar: `/ar${PATH}`, "x-default": PATH } },
};

const EYEBROW = "WhatsApp marketing · UAE, run from Beirut";
const LEDE =
  "WhatsApp for businesses in Dubai, Abu Dhabi, Sharjah and the other emirates: ads that open a chat, fast replies in English and Arabic, offers sent only to people who opted in, and every WhatsApp sale traced back to the ad that started it.";
const QUICK_Q = "Which ad did each WhatsApp buyer come from, and did they buy?";
const QUICK = [
  "If people message you on WhatsApp from Instagram or Facebook ads, you can see which ad each chat came from, but not with the free WhatsApp Business app on a phone. You need your number on the WhatsApp Business Platform (often called the WhatsApp API), connected to a shared inbox or CRM. When someone taps a click to WhatsApp ad, the first message carries referral details about that ad, and the inbox can save them on the contact.",
  "From there, your team tags each chat with what the person asked about (a model, a service, a product line) and moves it through simple stages, such as new enquiry, qualified, booked or quoted, and bought or lost. That gives you reports on which services or models get the most enquiries and which ones actually sell, by ad.",
  "The last step is telling Meta about the sale. When a chat is marked as bought, the purchase is sent back to Meta through the Conversions API, so Ads Manager shows real sales per ad and the campaigns can optimise for buyers, not just for people who like to chat. This works for car dealerships, clinics, salons, real estate and any business that closes sales in chat. We explain the method step by step in our guide to tracking WhatsApp sales back to your ads.",
];
const PRICING =
  "WhatsApp marketing has a few separate costs. Meta charges for some business messages on the WhatsApp Business Platform, based on the message type and the customer's country, and those rules change, so check Meta's current pricing. Inbox or CRM tools have their own plans. There is no fixed package for the WhatsApp setup itself: it depends on how many numbers and team members you have and how much automation you want in English and Arabic, so we quote it after a free strategy call. If you also want ads that send people to WhatsApp, our ads management is $400 per month, in US dollars, with the ad budget paid directly to Meta.";
const H = {
  h1: ["WhatsApp marketing", { t: "for UAE businesses.", accent: true }],
  intro: ["Where UAE customers", "already talk to you."],
  get: ["What we set up", { t: "on WhatsApp.", accent: true }],
  steps: ["How we work with you", { t: "remotely.", accent: true }],
  pricing: ["How much does WhatsApp", "marketing cost in the UAE?"],
  faq: ["WhatsApp marketing in the UAE,", { t: "answered.", accent: true }],
  closer: ["Let's turn your chats", { t: "into tracked sales.", accent: true }],
} satisfies Record<string, Part[]>;

const INTRO = [
  "In the UAE, a lot of buying starts with a WhatsApp message. People see an ad on Instagram, tap the button, and ask about price, availability, delivery or a booking before they decide. That habit is good for sales, because a conversation builds trust quickly. It is also where many businesses lose track: replies are slow after hours, chats sit on one person's phone, and nobody can say which ad brought the customers who actually paid.",
  "MK7 Media is a digital marketing agency based in Beirut, Lebanon. We do not have an office or a trade licence in the UAE. We set up and run WhatsApp marketing remotely for businesses in Dubai, Abu Dhabi, Sharjah and the other emirates. Our team speaks Arabic and English, so automated replies, templates and broadcasts can be written in both and sound natural. Beirut is one to two hours behind the UAE depending on the season, so our working hours overlap with yours.",
  "Most of this runs on the WhatsApp Business Platform, the official way for businesses to connect WhatsApp to their own systems. It lets several team members answer from one number, keeps a history of every chat, supports automated replies and catalogues, and passes the ad details of click to WhatsApp chats to your inbox. The free WhatsApp Business app is fine for a small shop, but it is not built for this kind of tracking.",
  "Marketing on WhatsApp has rules, and we follow them. Customers must opt in before you send them marketing messages, messages sent outside an open conversation must use templates Meta has approved, and numbers that get blocked or reported a lot can be limited. We build opt-in into your ads, website and checkout, and we keep broadcasts relevant so your number keeps a good quality rating.",
];

const GET = [
  {
    n: "Click to WhatsApp ads",
    l: "Instagram and Facebook ads that open a chat with a ready first message, with the ad details saved on each contact so you know where every chat came from.",
  },
  {
    n: "Automated replies in two languages",
    l: "Greeting, menu and FAQ replies in English and Arabic that answer common questions instantly, collect the details your team needs and hand over to a person when it matters.",
  },
  {
    n: "Catalogue and ordering",
    l: "Your products or services in a WhatsApp catalogue, with prices and photos, so customers can browse and send an order or booking request without leaving the chat.",
  },
  {
    n: "Opt-in broadcasts",
    l: "Offers, restocks and reminders sent with approved templates to customers who opted in, segmented by what they asked about or bought, not blasted to everyone.",
  },
  {
    n: "Chat tags and funnel stages",
    l: "Chats tagged by service, model or product and moved through stages like enquiry, booked and bought, so you can see what people ask for and what actually sells.",
  },
  {
    n: "WhatsApp sales reported to Meta",
    l: "MK7 runs its own Meta approved app that sends a purchase back to your Meta dataset when a chat turns into a sale, so your ads optimise for buyers.",
  },
];

const STEPS = [
  { n: "Map your chats", l: "On a video call we look at how enquiries come in today, what people ask and where sales get lost." },
  { n: "Set up the platform", l: "Your number goes on the WhatsApp Business Platform in your name, connected to an inbox your team can share." },
  { n: "Automate and tag", l: "We write replies, templates and tags in English and Arabic, and set the stages a chat moves through." },
  { n: "Connect ads and report", l: "Click to WhatsApp ads go live, sales are sent back to Meta, and you get a simple weekly report." },
];

const FAQ = [
  {
    q: "Our dealership gets WhatsApp inquiries from several ads. How can we see which ad each buyer came from and whether they bought?",
    a: "Put your WhatsApp number on the WhatsApp Business Platform and connect it to a shared inbox or CRM. Chats that start from click to WhatsApp ads carry referral details about the ad, which the inbox saves on the contact. Your sales team then marks each chat as test drive booked, sold or lost, and the sale is sent back to Meta through the Conversions API. You get reports by ad, model and stage, and Meta can optimise for buyers. Our guide to tracking WhatsApp sales back to your ads explains the method.",
  },
  {
    q: "Customers book our services on WhatsApp from Instagram ads. How do we find our top-selling services and segment chats for repeat bookings?",
    a: "Tag every chat with the service the customer asked about, and record when they book and when they come back. A WhatsApp inbox or CRM on the Business Platform can do this with labels, custom fields and stages. Then you can see which services get the most enquiries and bookings, and which ads bring them. For repeat bookings, send reminders or offers with approved templates to customers who opted in, segmented by the service they had.",
  },
  {
    q: "What is the difference between the WhatsApp Business app and the WhatsApp Business Platform?",
    a: "The Business app is a free phone app for small teams, with a profile, catalogue, quick replies and labels. The Business Platform, often called the WhatsApp API, connects your number to software, so several people can reply from one number, replies can be automated, and ad and sales data can flow to your CRM and to Meta. Meta has been adding ways to use both on one number, so ask your provider what is currently available.",
  },
  {
    q: "Can I send WhatsApp broadcasts to customers in the UAE?",
    a: "Yes, to customers who have opted in to hear from you. Marketing messages sent outside an open conversation must use templates that Meta has approved, and Meta charges for them. Sending to people who did not opt in can get your number reported, limited or banned, so we build opt-in into your ads, website and checkout first.",
  },
  {
    q: "How much does WhatsApp Business Platform messaging cost in the UAE?",
    a: "Meta charges for some business messages based on the message type, such as marketing or utility, and the customer's country, and the pricing model has changed more than once. Replies within an open customer conversation are treated differently from template messages. Check Meta's current WhatsApp pricing page for the latest rules. Your inbox or CRM provider may charge separately.",
  },
  {
    q: "Can WhatsApp replies be automated in Arabic and English?",
    a: "Yes. Greeting, menu and FAQ replies can be set up in both languages, and the flow can ask the customer which language they prefer. We write both versions ourselves and keep a clear hand over to a real person for questions the automation should not answer.",
  },
  {
    q: "Do click to WhatsApp ads work for UAE real estate, clinics and car dealerships?",
    a: "They are widely used in those industries because buyers want to ask questions before they visit or commit. Some sectors in the UAE have their own advertising rules, so check what your business is allowed to say in ads. We set up the ads, the first replies and the tracking, so you can judge them by bookings and sales, not by the number of chats.",
  },
  {
    q: "Can a remote agency in Lebanon set up WhatsApp marketing for a UAE business?",
    a: "Yes. The WhatsApp Business Platform, your inbox and your ad accounts are all online and stay in your name. We work over video calls, WhatsApp and shared reports. We do not have an office in the UAE, and we tell you that up front.",
  },
];

const SVC = {
  name: "WhatsApp marketing for UAE businesses",
  type: "WhatsApp Business Platform setup and automation",
  description: "WhatsApp Business Platform setup for businesses in the UAE: click to WhatsApp ads, automated replies in English and Arabic, catalogue, opt-in broadcasts and WhatsApp sales reported back to Meta ads.",
  crumb: "WhatsApp marketing for UAE businesses",
};

const LINKS = [
  { href: "/blog/track-whatsapp-sales-meta-ads", n: "How to track WhatsApp sales back to your ads", l: "Click IDs and the Conversions API, step by step." },
  { href: "/blog/click-to-whatsapp-ads", n: "Click to WhatsApp ads", l: "How ads that open a chat work and when to use them." },
  { href: "/meta-ads-agency-uae", n: "Meta ads agency for UAE brands", l: "Facebook and Instagram ads with Conversions API and WhatsApp tracking." },
  { href: "/whatsapp-marketing-dubai", n: "WhatsApp marketing in Dubai", l: "Business Platform, chatbots and broadcasts for Dubai businesses." },
  { href: "/tiktok-snapchat-ads-uae", n: "TikTok and Snapchat ads for UAE brands", l: "Vertical video ads with Events API and Snap Conversions API." },
  { href: "/shopify-developer-uae", n: "Shopify developer for UAE brands", l: "English and Arabic stores with WhatsApp ordering." },
  { href: "/blog/hiring-a-marketing-agency-dubai", n: "How to choose a marketing agency in Dubai", l: "Questions to ask, and red flags to watch for." },
  { href: "/marketing-agency/uae", n: "Marketing agency for UAE businesses", l: "Everything MK7 does for brands in Dubai and the UAE." },
  { href: "/blog/marketing-agency-cost-dubai", n: "How much a marketing agency costs in Dubai", l: "2026 market ranges in AED, with sources, next to our prices." },
  { href: "/blog/digital-marketing-agency-dubai-vs-lebanon", n: "Hiring a Lebanon agency for a Dubai business", l: "What to check before you work with a remote team." },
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

export default function WhatsappMarketingUae() {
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

      {/* QUICK ANSWER */}
      <section className="border-t border-line-soft py-16 md:py-20">
        <div className="wrap grid gap-10 md:grid-cols-[1fr_1.4fr] md:gap-20">
          <FadeUp>
            <p className="eyebrow">Quick answer</p>
            <h2 className="h-section mt-4 max-w-[16ch]">{QUICK_Q}</h2>
          </FadeUp>
          <div className="space-y-5">
            {QUICK.map((p) => (
              <FadeUp key={p.slice(0, 24)}>
                <p className="text-[16.5px] leading-relaxed text-muted">{p}</p>
              </FadeUp>
            ))}
            <FadeUp>
              <p className="text-[16.5px] leading-relaxed">
                <Link href="/blog/track-whatsapp-sales-meta-ads" className="underline decoration-line underline-offset-4 hover:text-brand">
                  Read the guide: how to track WhatsApp sales back to your ads
                </Link>
              </p>
            </FadeUp>
          </div>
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
