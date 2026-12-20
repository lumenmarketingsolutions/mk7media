import type { Metadata } from "next";
import { Shell } from "@/components/site/shell";
import { ToolHero, Explainers, FaqList, Related, ToolCta, JsonLd, toolJsonLd, type Faq } from "../tool-parts";
import { MetaBudgetCalculator } from "./calculator";

const PATH = "/tools/meta-ads-budget-calculator";
const NAME = "Meta Ads Budget Calculator";
const DESC =
  "Free Meta ads budget calculator: enter the messages, leads or sales you want and your cost per result to get a monthly and daily ad budget.";

export const metadata: Metadata = {
  title: { absolute: "Meta Ads Budget Calculator (Free): Monthly and Daily Budget" },
  description: DESC,
  alternates: { canonical: PATH },
  openGraph: { title: "Meta Ads Budget Calculator", description: DESC, url: PATH, images: ["/static/og-image.png"] },
};

const FAQ: Faq[] = [
  {
    q: "How much should I spend on Meta ads per month?",
    a: "Work backwards from the result you need. Decide how many messages, leads or sales you want in a month, multiply by what each one is likely to cost, and that is your starting budget. The calculator above does exactly that.",
  },
  {
    q: "What cost per result should I enter?",
    a: "Your own numbers are always best: open Ads Manager and look at cost per result on past campaigns with the same goal. If you have never run ads, use the example as a starting assumption, then replace it with real data after the first one or two weeks.",
  },
  {
    q: "Is the default cost per message a guarantee?",
    a: "No. The default values are examples so the calculator shows something useful straight away. Costs depend on your offer, creative, audience, season and how well tracking is set up, so treat every result as a planning estimate.",
  },
  {
    q: "What is the Meta learning phase?",
    a: "When a new ad set starts or after a big edit, Meta's delivery system tests who responds and results can swing. A commonly cited guideline is around 50 optimisation events per ad set per week to leave learning. Meta can change this, so check its current help pages.",
  },
  {
    q: "Should I set a daily or a lifetime budget?",
    a: "A daily budget is easiest to control for always-on campaigns. Lifetime budgets suit fixed-date pushes like a sale or launch. Either way, the monthly total from this calculator is the number to plan cash around.",
  },
  {
    q: "Does the budget include taxes or agency fees?",
    a: "No. The figure is ad spend only. Depending on where your business and payment method are, Meta or your bank may add tax or fees on top, and management fees are separate.",
  },
];

export default function Page() {
  return (
    <Shell>
      <JsonLd data={toolJsonLd({ path: PATH, name: NAME, description: DESC, faq: FAQ })} />
      <ToolHero
        name={NAME}
        heading={["Meta ads", { t: "budget calculator.", accent: true }]}
        lede="Pick your goal, type how many results you want each month and roughly what each one costs. You get the monthly and daily budget for Facebook and Instagram ads, plus a quick check against Meta's learning phase."
      />
      <MetaBudgetCalculator />

      <Explainers
        items={[
          {
            h: "How it is calculated",
            p: [
              "Monthly budget = results you want × cost per result. Daily budget = monthly budget ÷ 30.4, the average number of days in a month.",
              "The learning check converts your monthly target into a weekly number and compares it with the guideline of around 50 results per ad set per week.",
            ],
          },
          {
            h: "Where to find your cost per result",
            p: [
              "In Ads Manager, the Cost per result column shows what you paid for the action each campaign was optimised for. Use the last 30 days of a campaign with the same goal.",
              "No history yet? Keep the example value, launch small, and come back after a week or two with your real cost.",
            ],
          },
          {
            h: "How to use the result",
            p: [
              "Use the daily figure as your starting daily budget. Give new ad sets several days before judging them, and change budgets in steps rather than big jumps.",
              "Plan cash for the monthly figure, and make sure the team answering WhatsApp or calling leads can handle the volume you are paying for.",
            ],
          },
          {
            h: "Tips before you spend",
            p: [
              "Set up tracking first so Meta learns from real outcomes. For WhatsApp sales, send the orders back to Meta so it can find more buyers, not only more chatters.",
              "Fewer ad sets with more budget each usually learn faster than many small ones.",
            ],
          },
        ]}
      />

      <FaqList items={FAQ} parts={["Meta ads budget", { t: "questions.", accent: true }]} />

      <Related
        links={[
          { href: "/services/paid-ads", label: "Paid ads management", note: "Meta, Google, YouTube and TikTok ads built around sales." },
          { href: "/meta-ads-agency-lebanon", label: "Meta ads agency in Lebanon", note: "How we run Facebook and Instagram ads for Lebanese brands." },
          { href: "/blog/meta-ads-lebanon-guide", label: "Meta ads in Lebanon: the guide", note: "Tracking, WhatsApp campaigns, creative and budgets." },
          { href: "/blog/meta-ads-for-beginners", label: "Meta ads for beginners", note: "Campaign structure, the learning phase and what to watch." },
          { href: "/blog/track-whatsapp-sales-meta-ads", label: "Track WhatsApp sales from Meta ads", note: "Know which ads bring buyers, not just chats." },
          { href: "/tools/roas-calculator", label: "ROAS calculator", note: "Check if your ads are profitable after costs." },
        ]}
      />

      <ToolCta
        parts={["Want a budget built", { t: "for your numbers?", accent: true }]}
        line="On a free strategy call we look at your offer, margins and past results and tell you what budget makes sense, and what to expect from it."
      />
    </Shell>
  );
}
