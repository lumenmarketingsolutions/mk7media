"use client";

import { useState } from "react";
import { CalcFrame, Field, Segmented, Stat, money, num, plain } from "../fields";

type Goal = "messages" | "leads" | "sales";

/* Example starting costs only. They are placeholders for the visitor to replace, not quotes or benchmarks. */
const GOALS: Record<Goal, { l: string; unit: string; units: string; example: string; hint: string }> = {
  messages: {
    l: "WhatsApp / DM messages",
    unit: "message",
    units: "messages",
    example: "2",
    hint: "Example only: many accounts see somewhere around $1 to $3 per conversation, but yours can be higher or lower.",
  },
  leads: {
    l: "Leads (forms)",
    unit: "lead",
    units: "leads",
    example: "6",
    hint: "Example assumption, not a promise. Use the cost per lead from your own past campaigns if you have one.",
  },
  sales: {
    l: "Sales (purchases)",
    unit: "sale",
    units: "sales",
    example: "15",
    hint: "Example assumption, not a promise. Cost per purchase depends heavily on price, offer and tracking.",
  },
};

const DAYS = 30.4; // average days in a month
const LEARN = 50; // commonly cited results per ad set per week to leave the learning phase

export function MetaBudgetCalculator() {
  const [goal, setGoal] = useState<Goal>("messages");
  const [target, setTarget] = useState("300");
  const [cpr, setCpr] = useState(GOALS.messages.example);
  const g = GOALS[goal];

  const pickGoal = (v: Goal) => {
    // swap in the example cost for the new goal unless the visitor typed their own
    if (cpr === GOALS[goal].example) setCpr(GOALS[v].example);
    setGoal(v);
  };

  const t = num(target);
  const c = num(cpr);
  const ready = t !== null && c !== null && t > 0 && c > 0;
  const monthly = ready ? t * c : 0;
  const daily = monthly / DAYS;
  const weekly = ready ? (t / DAYS) * 7 : 0;
  const learnDaily = ready ? (LEARN * c) / 7 : 0;
  const adSets = Math.floor(weekly / LEARN);

  return (
    <CalcFrame
      inputs={
        <>
          <Segmented label="What do you want from your ads?" value={goal} onChange={pickGoal} options={(Object.keys(GOALS) as Goal[]).map((k) => ({ v: k, l: GOALS[k].l }))} />
          <Field id="target" label={`How many ${g.units} do you want per month?`} value={target} onChange={setTarget} suffix={g.units} hint="Your goal. Start with what your team can actually handle." />
          <Field id="cpr" label={`Estimated cost per ${g.unit}`} value={cpr} onChange={setCpr} prefix="$" suffix="USD" hint={g.hint} />
        </>
      }
      results={
        <>
          <p className="eyebrow">Your estimate (USD)</p>
          {ready ? (
            <>
              <div className="mt-4 grid gap-px overflow-hidden rounded-[6px] border border-line bg-line sm:grid-cols-2">
                <Stat label="Monthly ad budget" value={money(monthly)} note={`${plain(t!)} ${g.units} × ${money(c!)}`} tone="growth" />
                <Stat label="Daily ad budget" value={money(daily)} note="Monthly budget ÷ 30.4 days" />
                <Stat label={`${g.units[0].toUpperCase() + g.units.slice(1)} per week`} value={plain(weekly, 1)} note="Roughly what Meta would deliver each week" />
                <Stat label="Daily budget for ~50 results/week in one ad set" value={money(learnDaily)} note="50 × your cost per result ÷ 7" tone="brand" />
              </div>
              <div className="mt-5 rounded-[6px] border border-line bg-bg p-5 text-[14px] leading-relaxed text-muted">
                <p className="font-medium text-text">Learning phase check</p>
                {weekly >= LEARN ? (
                  <p className="mt-2">
                    At about {plain(weekly)} {g.units} a week, this budget could support roughly {adSets} ad set{adSets === 1 ? "" : "s"} at the commonly cited guideline of
                    around 50 results per ad set per week. Splitting it across more ad sets than that may keep them in learning longer.
                  </p>
                ) : (
                  <p className="mt-2">
                    About {plain(weekly, 1)} {g.units} a week is below the commonly cited guideline of around 50 results per ad set per week. That is fine, it just
                    means delivery may stay less stable. Keep it to one ad set, avoid frequent edits, or optimise for a more frequent step (for example messages
                    instead of purchases) until volume grows.
                  </p>
                )}
              </div>
              <p className="mt-4 text-[12.5px] leading-relaxed text-faint">
                This is planning math, not a forecast. Real costs move with your offer, creative, audience, season and tracking. Budget excludes taxes and fees.
              </p>
            </>
          ) : (
            <p className="mt-4 rounded-[6px] border border-line bg-bg p-5 text-[14.5px] leading-relaxed text-muted">
              Enter a monthly target and a cost per {g.unit} above zero to see your budget.
            </p>
          )}
        </>
      }
    />
  );
}
