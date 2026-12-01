import type { Metadata } from "next";
import { Shell } from "@/components/site/shell";
import { ToolHero, Explainers, FaqList, Related, ToolCta, JsonLd, toolJsonLd, type Faq } from "../tool-parts";
import { WebsiteScopeCalculator } from "./calculator";

const PATH = "/tools/website-cost-calculator";
const NAME = "Website Cost Calculator";
const DESC =
  "Free website cost calculator for Lebanese businesses. Pick a landing page, business site or Shopify store, your pages and features, and get a scope summary and prep checklist to request an accurate quote.";

export const metadata: Metadata = {
  title: "Website Cost Calculator: Plan Your Site Scope (Free)",
  description: DESC,
  alternates: { canonical: PATH },
  openGraph: { title: "Website Cost Calculator", description: DESC, url: PATH },
};

const FAQ: Faq[] = [
  {
    q: "Why does this calculator not show a price?",
    a: "Because an honest price depends on things a form cannot see: how much content you already have, how custom the design needs to be and what the site must connect to. Instead of a made-up number, the tool gives you a clear scope to send us, and we reply with a real quote.",
  },
  {
    q: "What affects the cost of a website the most?",
    a: "The type of site, the number of pages or products, and features that need setup or integrations, such as booking, online payments, a second language or ads tracking. Having your photos and text ready also makes a big difference to time.",
  },
  {
    q: "Should I start with a landing page or a full website?",
    a: "If you are running ads to one offer, a single landing page is often enough to start and is quick to launch. If people need to compare services, read about you or find you on Google, a multi-page business site fits better.",
  },
  {
    q: "Do I need Shopify to sell online in Lebanon?",
    a: "Not always. Some businesses sell well with a product catalogue that sends orders to WhatsApp. Shopify makes sense once you want a proper cart, stock management and checkout with cash on delivery or card payments.",
  },
  {
    q: "Is a bilingual Arabic and English site much more work?",
    a: "It adds work: every page needs two versions and Arabic needs a right-to-left layout. Decide early who writes or checks the Arabic copy, since that is usually what slows a bilingual site down.",
  },
  {
    q: "What happens after I send my scope?",
    a: "We read it, ask any questions on WhatsApp or a short call, then send a quote and a timeline. There is no obligation.",
  },
];

export default function Page() {
  return (
    <Shell>
      <JsonLd data={toolJsonLd({ path: PATH, name: NAME, description: DESC, faq: FAQ })} />
      <ToolHero
        name={NAME}
        heading={["Website cost", { t: "calculator.", accent: true }]}
        lede="Choose the kind of site, how many pages and the features you need. You get a scope summary and a checklist of what to prepare, ready to send us for a quote. We do not show made-up prices: every site is quoted on its real scope."
      />
      <WebsiteScopeCalculator />

      <Explainers
        items={[
          {
            h: "How the scope is built",
            p: [
              "Your choices turn into a short summary: site type, page count, products for a store and features. The rough size label grows with pages, features, a store and a second language.",
              "The label is only a guide to compare options. It is not a price.",
            ],
          },
          {
            h: "How to use the result",
            p: [
              "Send the summary on WhatsApp in one tap, or use the contact form. It saves a round of back and forth and gets you a more accurate quote faster.",
              "Try a smaller version too: fewer pages or one feature less often makes a good first launch you can grow later.",
            ],
          },
          {
            h: "Get your content ready",
            p: [
              "Photos, product details and the words on each page are the most common reason sites launch late. The checklist shows what your choices need.",
              "Real photos of your work, place or products almost always beat stock images.",
            ],
          },
          {
            h: "Think about what happens after launch",
            p: [
              "A site only earns when people visit it. Plan how you will bring traffic, from ads, Google or Instagram, and add tracking so you can see which visits turn into chats and orders.",
            ],
          },
        ]}
      />

      <FaqList items={FAQ} parts={["Website cost", { t: "questions.", accent: true }]} />

      <Related
        links={[
          { href: "/services/websites", label: "Website design and development", note: "Fast sites that turn visitors into calls, orders and leads." },
          { href: "/website-design-lebanon", label: "Website design in Lebanon", note: "How we build sites for Lebanese businesses." },
          { href: "/services/ecommerce", label: "Ecommerce and Shopify stores", note: "Stores built to sell, with the traffic behind them." },
          { href: "/blog/website-that-converts", label: "How to build a website that converts", note: "What turns a visitor into an enquiry." },
          { href: "/blog/shopify-store-lebanon", label: "Running a Shopify store in Lebanon", note: "Payments, delivery and the setup that sells." },
        ]}
      />

      <ToolCta
        parts={["Get a quote for", { t: "your site.", accent: true }]}
        line="Tell us about your business on a free strategy call and we will come back with a clear scope, price and timeline."
      />
    </Shell>
  );
}
