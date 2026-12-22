import type { Metadata } from "next";
import Link from "next/link";
import { Shell } from "@/components/site/shell";
import { RevealHeading, FadeUp } from "@/components/site/reveal";
import { Cta } from "@/components/site/cta";
import { SITE, CTA_HREF, CTA_LABEL } from "@/lib/site";
import type { Part } from "@/lib/services";

/* Landing page for "meta ads agency canada", "facebook ads agency toronto", "instagram ads agency montreal". MK7 has no office in Canada: the team works remotely from Beirut, and the copy says so. Legal points (Quebec French rules, CASL, Law 25) are stated as general guidance with a "check with a lawyer" note. */

const PATH = "/meta-ads-agency-canada";

export const metadata: Metadata = {
  title: { absolute: "Meta Ads Agency for Canadian Brands | Toronto, Vancouver, Montreal" },
  description:
    "Facebook and Instagram ads for Canadian brands in English and French, run remotely from Beirut by MK7 Media, with Conversions API tracking and Quebec, CASL and privacy rules built in.",
  alternates: { canonical: PATH, languages: { en: PATH, fr: `/fr${PATH}`, "x-default": PATH } },
};

const UPDATED = "22 December 2026";
const EYEBROW = "Meta ads · Canada, run from Beirut";
const LEDE =
  "Facebook and Instagram ads for brands in Toronto, Vancouver, Montreal and across Canada, planned and managed remotely by our Meta certified team in Beirut, in English and French, and measured by the sales they bring in.";
const PRICING =
  "The cost of Meta ads in Canada has two parts: the budget you pay to Meta for the ads themselves, and the work needed to run them well. Our side depends on how many products or services you advertise, whether you need English and French creative, how many provinces or audiences you target and how your tracking is set up today. We do not publish one price for everyone. On a free strategy call we look at your goal and your numbers, suggest a realistic starting budget in Canadian dollars and give you a clear quote for our work before anything starts.";
const H = {
  h1: [  "Meta ads agency",  {    "t": "for Canadian brands.",    "accent": true  }],
  intro: [  "Meta ads in Canada,",  "run from Beirut."],
  get: [  "What our Meta ads team",  {    "t": "does for Canadian brands.",    "accent": true  }],
  steps: [  "How we work with you",  {    "t": "remotely.",    "accent": true  }],
  pricing: [  "How much do Meta ads",  "cost in Canada?"],
  faq: [  "Meta ads in Canada,",  {    "t": "answered.",    "accent": true  }],
  closer: [  "Let's make your Canadian ads",  {    "t": "pay for themselves.",    "accent": true  }],
} satisfies Record<string, Part[]>;

const INTRO = [
  "Meta ads are the paid ads people see on Facebook, Instagram and Messenger, and the ads that open a chat on WhatsApp. In Canada they reach several markets at once: English speaking buyers in Ontario, British Columbia, Alberta and the Atlantic provinces, and French speaking buyers in Quebec and parts of New Brunswick and Ontario. A campaign that treats Canada as one audience usually wastes money in at least one of them.",
  "MK7 Media is a digital marketing agency based in Beirut, Lebanon. We do not have an office in Canada and we do not pretend to. We work remotely with Canadian brands, from Toronto to Vancouver, the same way many Canadian businesses already work with designers, developers and media buyers in other countries. Everything happens in your own ad account, on calls and in shared reports, so you see what we see.",
  "Canada also has rules that shape how ads and follow up work. Advertising aimed at Quebec has to be available in French. Canada's anti-spam law (CASL) decides when you may send emails, texts and direct messages to the leads your ads bring in. Quebec's privacy law asks for consent before tracking technology profiles people. We plan campaigns, lead forms and tracking with these in mind, and we tell you where you should get legal advice.",
  "Toronto, Ottawa and Montreal are seven hours behind Beirut, and Vancouver is ten, so calls fit your morning and our afternoon, and we fix a regular weekly slot."
];

const GET = [
  {
    "n": "Campaigns built around one goal",
    "l": "Sales, leads or booked calls. Each campaign has a single job, the right objective in Ads Manager, and a budget in Canadian dollars that matches it."
  },
  {
    "n": "English and French campaigns",
    "l": "Separate English and French ads, audiences and landing pages, so Quebec buyers see French first. We recommend a native Quebec reviewer for final French wording."
  },
  {
    "n": "Pixel and Conversions API",
    "l": "Tracking checked and fixed before we spend, with a consent banner where your audience needs one. Purchases and leads are also sent from your server, so blocked browser events are still counted."
  },
  {
    "n": "Lead follow up that respects CASL",
    "l": "Lead forms collect clear consent for emails and texts, and follow up messages identify your business and include an easy unsubscribe, as CASL requires."
  },
  {
    "n": "Targeting by province and audience",
    "l": "Ontario, British Columbia, Quebec or the whole country, plus website visitors, past buyers, Instagram engagers and lookalikes of your best customers."
  },
  {
    "n": "Weekly reports in plain words",
    "l": "Spend, cost per result, sales and what we are changing next, written for a business owner and sent by email or the channel you prefer."
  }
];

const STEPS = [
  {
    "n": "Strategy call",
    "l": "A video call about your offer, your margins, your customers in Canada and what a good result looks like for you."
  },
  {
    "n": "Tracking and consent first",
    "l": "Pixel, Conversions API, events and consent settings checked in your accounts before any budget goes out."
  },
  {
    "n": "Launch",
    "l": "Campaigns, audiences and English and French creative set up around one clear objective, in your own ad account."
  },
  {
    "n": "Improve every week",
    "l": "Budget moves to what sells, new creative goes in, and you get a weekly report and a call when you need one."
  }
];

const FAQ = [
  {
    "q": "How much do Meta ads cost in Canada?",
    "a": "There is no single price. Your ad budget depends on your goal, your product, how competitive your category is and how fast you want to grow, and our management fee depends on the scope of work. Book a free strategy call and we will recommend a realistic starting budget and quote our part honestly."
  },
  {
    "q": "Can an agency in Lebanon run ads for a Canadian brand?",
    "a": "Yes. Meta ads are managed online. You add us as a partner to your Business Manager, the ads run from your own ad account and you keep full ownership of the account, the pixel and the data."
  },
  {
    "q": "Do you have an office in Toronto or Vancouver?",
    "a": "No. Our team is in Beirut and works remotely with Canadian brands. Toronto and Montreal are seven hours behind Beirut and Vancouver ten, so we meet in your morning on a fixed weekly slot and share live reports in between."
  },
  {
    "q": "Do my ads need to be in French for Quebec?",
    "a": "If you advertise to people in Quebec, the Charter of the French Language generally requires your commercial advertising to be available in French, and other languages may not be more prominent. We run separate French campaigns for Quebec. Rules changed with Bill 96, so check your case with a Quebec lawyer. Our Quebec French rules guide explains the basics."
  },
  {
    "q": "Can I email or text the leads from my Meta ads?",
    "a": "Yes, with consent. Under CASL you need express or implied consent before sending commercial emails, texts or direct messages, and every message must identify you and offer an unsubscribe. We set up lead forms to collect clear consent. Our CASL guide below has the details."
  },
  {
    "q": "Who owns the ad account and the data?",
    "a": "You do. We work inside your Meta Business Manager as a partner. If we ever stop working together, the account, the pixel, the audiences and the history stay with you."
  },
  {
    "q": "How fast will I see results from Meta ads in Canada?",
    "a": "You see real data in the first week. Most campaigns need a few weeks of learning before they settle, and we report every week along the way so you always know what is happening."
  },
  {
    "q": "Do you also build the website or store the ads send people to?",
    "a": "Yes. MK7 builds websites and Shopify stores too, in English and French, so the ad, the landing page and the tracking are planned together."
  }
];

const SVC = {
  "name": "Meta ads management for Canadian brands",
  "type": "Facebook and Instagram advertising",
  "description": "Meta, Facebook and Instagram ad campaigns for Canadian brands in English and French, run remotely from Beirut, with pixel and Conversions API tracking.",
  "crumb": "Meta ads agency for Canadian brands"
};

const LINKS = [
  {
    "href": "/marketing-agency/canada",
    "n": "Marketing agency for Canadian businesses",
    "l": "Everything MK7 does for brands in Toronto and across Canada."
  },
  {
    "href": "/shopify-developer-canada",
    "n": "Shopify developer for Canadian stores",
    "l": "Bilingual stores with clear shipping, taxes and payments."
  },
  {
    "href": "/blog/quebec-french-language-rules-for-online-ads",
    "n": "Quebec French rules for online ads",
    "l": "What Bill 96 means for your ads and landing pages."
  },
  {
    "href": "/blog/casl-rules-for-email-sms-whatsapp-marketing",
    "n": "CASL rules for email, SMS and WhatsApp",
    "l": "Consent, unsubscribe and what to do with ad leads."
  },
  {
    "href": "/blog/meta-ads-learning-phase",
    "n": "Meta ads learning phase",
    "l": "Why new campaigns wobble and how to fix learning limited."
  },
  {
    "href": "/blog/meta-ads-for-beginners",
    "n": "Meta ads explained in plain words",
    "l": "Campaigns, ad sets, ads, pixel and events."
  },
  {
    "href": "/services/paid-ads",
    "n": "Paid ads services",
    "l": "Meta, Google, YouTube and TikTok ads, built around sales."
  }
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
      areaServed: { "@type": "Country", name: "Canada" },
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

export default function MetaAdsAgencyCanada() {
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
