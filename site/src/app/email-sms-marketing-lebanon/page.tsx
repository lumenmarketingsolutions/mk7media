import type { Metadata } from "next";
import Link from "next/link";
import { Shell } from "@/components/site/shell";
import { RevealHeading, FadeUp } from "@/components/site/reveal";
import { Cta } from "@/components/site/cta";
import { SITE, CTA_HREF, CTA_LABEL } from "@/lib/site";
import type { Part } from "@/lib/services";

/* Landing page for "sms and email marketing lebanon" searches. Same template as /seo-agency-lebanon. */

const PATH = "/email-sms-marketing-lebanon";

export const metadata: Metadata = {
  title: "Email and SMS Marketing in Lebanon: WhatsApp, SMS and Email",
  description:
    "Email, SMS and WhatsApp marketing in Lebanon from MK7 Media, Beirut: customer lists, automated follow ups and campaigns that bring buyers back.",
  alternates: { canonical: PATH, languages: { en: PATH, ar: `/ar${PATH}`, "x-default": PATH } },
};

const EYEBROW = "Email, SMS and WhatsApp · Beirut, Lebanon";
const LEDE =
  "Email and SMS marketing in Lebanon that brings past customers back and follows up every new lead, with WhatsApp in the same system because that is where Lebanese customers reply.";
const PRICING =
  "The cost depends on how big your list is, which channels you use and how much we build: a few automated follow ups, regular campaigns, or a full CRM with every message in one place. Sending costs for SMS and WhatsApp are charged per message by the providers and are separate from our work. On a free strategy call we look at your customers and your setup, then give you a clear scope and quote before anything starts.";
const H = {
  h1: ["Email and SMS marketing", { t: "in Lebanon.", accent: true }],
  intro: ["Your next sale is", "already in your phone."],
  get: ["What we", { t: "set up.", accent: true }],
  steps: ["How we", { t: "work.", accent: true }],
  pricing: ["Email and SMS pricing", "in Lebanon."],
  faq: ["Email and SMS marketing,", { t: "answered.", accent: true }],
  closer: ["Let's bring your customers", { t: "back.", accent: true }],
} satisfies Record<string, Part[]>;

const INTRO = [
  "Most Lebanese businesses spend all their budget finding new customers and almost nothing on the ones they already have. Yet a customer who bought once is far easier to sell to again. Their number is already in your WhatsApp, their email is in your orders, and they already trust you.",
  "MK7 Media sets up email, SMS and WhatsApp marketing that runs on its own: welcome messages for new leads, reminders for people who asked a price and went quiet, offers for past buyers, and campaigns for your busy seasons. Everything lives in one CRM, so your team sees every conversation and you see which messages bring sales.",
];

const GET = [
  { n: "One customer list", l: "Contacts from WhatsApp, Instagram, your website and your shop gathered in one CRM, with tags for what each person asked about or bought." },
  { n: "Automated follow ups", l: "Messages that go out by themselves: a welcome for new leads, a reminder after a quote, a check in after delivery, a request for a Google review." },
  { n: "Email campaigns", l: "Newsletters and offers that look good on a phone, written in English, Arabic or both, sent to the right segment instead of everyone." },
  { n: "SMS and WhatsApp messages", l: "Short, timely messages for bookings, reminders and offers. WhatsApp marketing runs through the official WhatsApp Business Platform with opted in contacts, so your number stays safe." },
  { n: "Reporting on sales", l: "Opens and clicks are nice, but we track which messages lead to replies, bookings and orders, so you know what is worth sending again." },
];

const STEPS = [
  { n: "Gather your contacts", l: "We collect the customers you already have from WhatsApp, orders and spreadsheets, clean the list and keep only people who agreed to hear from you." },
  { n: "Build the CRM", l: "Pipelines, tags and an inbox where WhatsApp, SMS and email sit together, so nothing gets lost between your team." },
  { n: "Write and automate", l: "We write the messages, set the timing and connect the triggers, from a new lead to a finished order." },
  { n: "Send, measure, improve", l: "Campaigns for your seasons and offers, then monthly reporting on what brought sales and what to change." },
];

const FAQ = [
  {
    q: "Does email marketing work in Lebanon?",
    a: "Yes, especially for online stores, B2B companies, schools and anyone selling to returning customers. It works best next to WhatsApp, which most Lebanese customers prefer for quick replies. We use each channel for what it does best.",
  },
  {
    q: "Is WhatsApp better than SMS in Lebanon?",
    a: "For conversations, usually yes: people in Lebanon reply on WhatsApp far more than by SMS. SMS is still useful for short reminders and for people who do not use WhatsApp. Many businesses use both, with email for longer offers and newsletters.",
  },
  {
    q: "Can you send WhatsApp messages to my whole customer list?",
    a: "Only to people who agreed to hear from you, and through the official WhatsApp Business Platform. Sending mass messages from a normal WhatsApp number gets numbers banned. We set it up the safe way so your main number keeps working.",
  },
  {
    q: "Do I need a CRM for this?",
    a: "For anything beyond a few manual messages, yes. A CRM keeps your contacts, conversations and automations in one place. We set it up and train your team, so it runs without us watching it every day.",
  },
  {
    q: "Can you write the messages in Arabic?",
    a: "Yes. We write in English, Arabic or both, depending on who your customers are.",
  },
  {
    q: "How much does email and SMS marketing cost in Lebanon?",
    a: "It depends on your list size, channels and how much we build. Message sending costs from the providers are separate. Book a free strategy call and we will give you a clear scope before you commit.",
  },
];

const SVC = {
  name: "Email and SMS marketing in Lebanon",
  type: "Email, SMS and WhatsApp marketing",
  description: "Customer lists, automated follow ups and email, SMS and WhatsApp campaigns for businesses in Lebanon, run from one CRM.",
  crumb: "Email and SMS marketing in Lebanon",
};

const LINKS = [
  { href: "/blog/whatsapp-marketing-lebanon", n: "WhatsApp marketing in Lebanon", l: "How Lebanese businesses sell through WhatsApp." },
  { href: "/services/crm", n: "CRM setup", l: "Every lead, message and deal in one place." },
  { href: "/services/whatsapp-automation", n: "WhatsApp automation", l: "Chatbots, follow ups and sales tracking for WhatsApp." },
  { href: "/blog/track-whatsapp-sales-meta-ads", n: "Track WhatsApp sales from Meta ads", l: "See which ad each buyer came from." },
  { href: "/meta-ads-agency-lebanon", n: "Meta ads agency in Lebanon", l: "Bring new customers in, then keep them with email and SMS." },
  { href: "/marketing-agency-lebanon", n: "Marketing agency in Lebanon", l: "Everything MK7 does for Lebanese brands." },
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

export default function EmailSmsMarketingLebanon() {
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
              <FadeUp key={s.n} delay={i * 0.06}>
                <li className="border-t border-line pt-6">
                  <p className="font-mono text-[12px] text-brand">Step {i + 1}</p>
                  <h3 className="mt-4 text-[19px] font-semibold tracking-[-0.025em] md:text-[21px]">{s.n}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{s.l}</p>
                </li>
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
              <FadeUp key={s.href} delay={i * 0.04}>
                <li className="border-t border-line first:border-t-0 md:first:border-t">
                  <Link href={s.href} className="group flex items-center justify-between gap-5 py-6">
                    <span>
                      <span className="block text-[19px] font-semibold tracking-[-0.025em] md:text-[22px]">{s.n}</span>
                      <span className="mt-1 block text-[14.5px] leading-relaxed text-muted">{s.l}</span>
                    </span>
                    <span className="text-faint transition-all duration-300 group-hover:translate-x-1 group-hover:text-text">→</span>
                  </Link>
                </li>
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
