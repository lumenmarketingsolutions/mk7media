import type { Metadata } from "next";
import Link from "next/link";
import { Shell } from "@/components/site/shell";
import { RevealHeading, FadeUp } from "@/components/site/reveal";
import { Cta } from "@/components/site/cta";
import { SITE, CTA_HREF, CTA_LABEL } from "@/lib/site";
import type { Part } from "@/lib/services";
import { PriceBlock, offerSchema } from "@/components/site/price-block";
import { websitePlans, priceNotes, usdLabel } from "@/lib/prices";

/* Landing page for "shopify developer canada", "shopify agency toronto", "shopify expert montreal". Remote from Beirut, says so. No prices (MaryKate rule). Tax/language points are general guidance. */

const PATH = "/shopify-developer-canada";

export const metadata: Metadata = {
  title: { absolute: "Shopify Developer for Canadian Stores: English & French" },
  description:
    "Shopify stores for Canadian brands in English and French, with GST/HST tax and shipping setup, Canadian payments and server-side tracking, built by MK7 Media.",
  alternates: { canonical: PATH, languages: { en: PATH, fr: `/fr${PATH}`, "x-default": PATH } },
};

const UPDATED = "22 December 2026";
const EYEBROW = "Shopify · Canada, built from Beirut";
const LEDE =
  "Shopify stores for Canadian brands, built remotely by our team in Beirut: bilingual English and French storefronts, the payment options Canadians expect, clear shipping and tax messaging, and tracking that counts every sale.";
const PRICING =
  "Our Shopify store packages are US$300 for up to 200 products, US$500 for a larger catalog and US$1,000 for unlimited products with 3 months of store management included. Prices are in US dollars and the same in every country we work in. Shopify's own plan and app fees are paid directly to Shopify.";
const PLANS = usdLabel(websitePlans("en", { shopify: true }));
const PRICE_NOTES = priceNotes("en", { which: true });
const WA_TEXT = "Hi MK7, I'm in Canada and I'd like a Shopify store. Can you tell me which package fits?";
const H = {
  h1: [  "Shopify developer",  {    "t": "for Canadian stores.",    "accent": true  }],
  intro: [  "Shopify stores for Canada,",  "built from Beirut."],
  get: [  "What our Shopify team",  {    "t": "builds for Canadian brands.",    "accent": true  }],
  steps: [  "How a Shopify build",  {    "t": "works with us.",    "accent": true  }],
  pricing: [  "How much does a Shopify store",  "cost in Canada?"],
  faq: [  "Shopify in Canada,",  {    "t": "answered.",    "accent": true  }],
  closer: [  "Let's build a store",  {    "t": "Canadians buy from.",    "accent": true  }],
} satisfies Record<string, Part[]>;

const INTRO = [
  "Shopify was founded in Ottawa, and it is one of the most common ways Canadian brands sell online. Setting it up well for Canada takes more than a theme: prices in Canadian dollars, GST, HST and provincial sales tax set up correctly, shipping rates and delivery promises that hold up across provinces, and, for Quebec buyers, a store in French.",
  "MK7 Media is a digital marketing agency based in Beirut, Lebanon. We do not have an office in Canada and we do not pretend to. We build and improve Shopify stores remotely, in your own Shopify account, and you own everything we build.",
  "We build stores the way our ad team needs them: fast pages, clear product information and tracking set up before launch, so when you start running Meta or Google ads, every sale is counted and the ads learn from real purchases.",
  "Toronto, Ottawa and Montreal are seven hours behind Beirut, and Vancouver is ten, so calls fit your morning and our afternoon, and we fix a regular weekly slot."
];

const GET = [
  {
    "n": "English and French storefront",
    "l": "Shopify Markets or a translation app set up so Quebec shoppers see French, with French copy reviewed by a native Quebec speaker before launch."
  },
  {
    "n": "Taxes and duties set up right",
    "l": "GST, HST and provincial taxes configured in Shopify, and clear messaging on duties for orders that cross the US border. Your accountant confirms the final setup."
  },
  {
    "n": "Payments Canadians expect",
    "l": "Cards, Shop Pay, Apple Pay and Google Pay through Shopify Payments, plus buy now, pay later where it suits your products."
  },
  {
    "n": "Shipping that matches reality",
    "l": "Rates and delivery times by province and remote areas, so checkout promises match what Canada Post or your courier can deliver."
  },
  {
    "n": "Tracking before launch",
    "l": "Meta pixel, Conversions API, Google Ads and GA4 set up and tested, with a consent banner where your audience needs one."
  },
  {
    "n": "Migration without lost sales",
    "l": "Products, customers and order history moved from WooCommerce, Wix or another platform, with redirects so your Google rankings carry over."
  }
];

const STEPS = [
  {
    "n": "Discovery call",
    "l": "We go through your products, your customers, your current store and what you need to sell in Canada."
  },
  {
    "n": "Design and build",
    "l": "Theme, pages, products, taxes, shipping and payments set up in your Shopify account, in English and French if needed."
  },
  {
    "n": "Test and launch",
    "l": "Test orders, tracking checks and speed checks before we switch the store on."
  },
  {
    "n": "Grow after launch",
    "l": "Optional ads, SEO and conversion work, so the store keeps getting better after go-live."
  }
];

const FAQ = [
  {
    "q": "How much does a Shopify store cost in Canada?",
    "a": "Our Shopify packages are US$300 for up to 200 products, US$500 for a larger catalog and US$1,000 for unlimited products with 3 months of store management included, in US dollars. Shopify's plan fees go to Shopify."
  },
  {
    "q": "Can a Shopify developer in Lebanon build my Canadian store?",
    "a": "Yes. Shopify is fully online. You invite us as a collaborator to your store, we build in your account, and you keep ownership of the store, the theme and the data."
  },
  {
    "q": "Does my Shopify store need to be in French?",
    "a": "If you sell to people in Quebec, Quebec's language law generally expects commercial content aimed at Quebec, including websites, to be available in French. We set up a French version of the store. Check your own case with a Quebec lawyer."
  },
  {
    "q": "Do you set up GST and HST in Shopify?",
    "a": "Yes. We configure Canadian taxes in Shopify's tax settings based on where you are registered. Your accountant should confirm the registrations and rates for your business."
  },
  {
    "q": "Can you move my store from WooCommerce or Wix to Shopify?",
    "a": "Yes. We move products, customers and orders and set up redirects so old links and Google rankings keep working."
  },
  {
    "q": "Do you also run ads for the store?",
    "a": "Yes. Our team runs Meta and Google ads in English and French, so the store and the ads are planned together. See our Meta ads page for Canadian brands below."
  }
];

const SVC = {
  "name": "Shopify development for Canadian stores",
  "type": "Shopify store development",
  "description": "Shopify stores for Canadian brands in English and French, with Canadian taxes, payments, shipping and tracking, built remotely from Beirut.",
  "crumb": "Shopify developer for Canadian stores"
};

const LINKS = [
  {
    "href": "/marketing-agency/canada",
    "n": "Marketing agency for Canadian businesses",
    "l": "Everything MK7 does for brands in Toronto and across Canada."
  },
  {
    "href": "/meta-ads-agency-canada",
    "n": "Meta ads agency for Canadian brands",
    "l": "Facebook and Instagram ads in English and French."
  },
  {
    "href": "/blog/quebec-french-language-rules-for-online-ads",
    "n": "Quebec French rules for online ads",
    "l": "What Bill 96 means for your ads and store."
  },
  {
    "href": "/blog/shopify-vs-wix-vs-woocommerce-lebanon",
    "n": "Shopify vs Wix vs WooCommerce",
    "l": "Which platform fits which kind of store."
  },
  {
    "href": "/blog/cash-on-delivery-ecommerce-ads",
    "n": "Measuring delivered sales from ads",
    "l": "Why paid orders matter more than clicks."
  },
  {
    "href": "/services/ecommerce",
    "n": "Ecommerce services",
    "l": "Stores, migrations and conversion work."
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

export default function ShopifyDeveloperCanada() {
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
