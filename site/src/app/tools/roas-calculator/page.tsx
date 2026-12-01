import type { Metadata } from "next";
import { Shell } from "@/components/site/shell";
import { ToolHero, Explainers, FaqList, Related, ToolCta, JsonLd, toolJsonLd, type Faq } from "../tool-parts";
import { RoasCalculator } from "./calculator";

const PATH = "/tools/roas-calculator";
const NAME = "ROAS and Break-even ROAS Calculator";
const DESC =
  "Free ROAS calculator with break-even ROAS. Add ad spend, revenue, product cost, delivery and other costs per order to see your profit, break-even ROAS and the most you can pay per purchase.";

export const metadata: Metadata = {
  title: "ROAS Calculator and Break-even ROAS Calculator (Free)",
  description: DESC,
  alternates: { canonical: PATH },
  openGraph: { title: "ROAS and Break-even ROAS Calculator", description: DESC, url: PATH },
};

const FAQ: Faq[] = [
  {
    q: "What is ROAS?",
    a: "ROAS, return on ad spend, is the revenue your ads brought in divided by what you spent on them. $2,000 in sales from $500 in ads is a ROAS of 4, often written 4x.",
  },
  {
    q: "What is break-even ROAS?",
    a: "It is the ROAS at which ads neither make nor lose money once product, delivery and other order costs are paid. It equals your order value divided by your margin per order before ads. Above it you profit, below it you lose.",
  },
  {
    q: "What is a good ROAS?",
    a: "There is no single good number. A store with a high margin can be profitable at a low ROAS, while a low-margin product may need a much higher one. Compare your ROAS with your own break-even ROAS, not with someone else's.",
  },
  {
    q: "How do I include cash on delivery costs?",
    a: "Put the courier fee you pay per order in delivery cost and any COD collection fee in other costs. If some orders are refused at the door, spread what those failed deliveries cost you across your successful orders and add it to other costs.",
  },
  {
    q: "What is the difference between break-even CPA and max CPA?",
    a: "Break-even cost per purchase is the most you can pay for a sale and still make zero profit. Max CPA subtracts the profit you want to keep per order, so it is the target to manage your ads against.",
  },
  {
    q: "Why does Meta show a different ROAS from my bank account?",
    a: "Ads Manager counts purchases it can attribute within its attribution window, and it can miss or double count sales, especially orders closed on WhatsApp. Use your real order records for revenue when you can.",
  },
];

export default function Page() {
  return (
    <Shell>
      <JsonLd data={toolJsonLd({ path: PATH, name: NAME, description: DESC, faq: FAQ })} />
      <ToolHero
        name="ROAS Calculator"
        heading={["ROAS and break-even", { t: "ROAS calculator.", accent: true }]}
        lede="See whether your ads actually make money. Enter your spend, revenue and what each order costs you, including delivery for cash-on-delivery orders, and get your ROAS, profit, break-even ROAS and the most you can pay per purchase."
      />
      <RoasCalculator />

      <Explainers
        items={[
          {
            h: "How it is calculated",
            p: [
              "ROAS = revenue ÷ ad spend. Orders = revenue ÷ average order value. Margin per order = order value − cost of goods − delivery − other costs.",
              "Profit = orders × margin − ad spend. Break-even ROAS = order value ÷ margin. Break-even cost per purchase = margin. Max cost per purchase = margin − the profit you want to keep.",
            ],
          },
          {
            h: "How to use the result",
            p: [
              "Give your ads manager the break-even ROAS and max cost per purchase as hard limits. Campaigns above the break-even ROAS can earn more budget; those below need a fix or a pause.",
              "Check it per product or per offer when margins differ a lot, since one blended number can hide a loser.",
            ],
          },
          {
            h: "Cash on delivery in Lebanon",
            p: [
              "With COD, delivery is a real cost on every order, and some orders get refused at the door. Both reduce your margin, so they raise the ROAS you need to break even.",
              "Confirming orders on WhatsApp before dispatch and counting only delivered orders as revenue gives you a far more honest number.",
            ],
          },
          {
            h: "Ways to lower your break-even ROAS",
            p: [
              "Raise the average order with bundles or a second item, negotiate product or delivery costs, or cut refusals with order confirmation.",
              "Each dollar of extra margin per order lowers the ROAS you need, which gives your ads more room to scale.",
            ],
          },
        ]}
      />

      <FaqList items={FAQ} parts={["ROAS", { t: "questions.", accent: true }]} />

      <Related
        links={[
          { href: "/services/ecommerce", label: "Ecommerce growth", note: "Shopify stores built to sell, with the traffic behind them." },
          { href: "/services/paid-ads", label: "Paid ads management", note: "Ads managed around profit, not just clicks." },
          { href: "/meta-ads-agency-lebanon", label: "Meta ads agency in Lebanon", note: "Facebook and Instagram ads for Lebanese brands." },
          { href: "/blog/shopify-store-lebanon", label: "Running a Shopify store in Lebanon", note: "Payments, delivery and the setup that sells." },
          { href: "/blog/track-whatsapp-sales-meta-ads", label: "Track WhatsApp sales from Meta ads", note: "Get real revenue numbers for orders closed in chat." },
          { href: "/tools/meta-ads-budget-calculator", label: "Meta ads budget calculator", note: "Turn a sales target into a monthly and daily budget." },
        ]}
      />

      <ToolCta
        parts={["Ads below", { t: "break-even?", accent: true }]}
        line="Book a free strategy call and we will look at your numbers with you: margin, tracking and the campaigns, and what it would take to get them profitable."
      />
    </Shell>
  );
}
