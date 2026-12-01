"use client";

import { useState } from "react";
import { CalcFrame, Field, Stat, money, num, plain } from "../fields";

/* All defaults are example numbers so the calculator shows a result on load. They are not benchmarks. */
export function RoasCalculator() {
  const [spend, setSpend] = useState("500");
  const [revenue, setRevenue] = useState("2000");
  const [price, setPrice] = useState("40");
  const [cogs, setCogs] = useState("14");
  const [delivery, setDelivery] = useState("4");
  const [other, setOther] = useState("2");
  const [targetProfit, setTargetProfit] = useState("5");

  const s = num(spend);
  const r = num(revenue);
  const p = num(price);
  const costs = [num(cogs), num(delivery), num(other)];
  const costsOk = costs.every((x) => x !== null);
  const perOrderCost = costsOk ? (costs as number[]).reduce((a, b) => a + b, 0) : null;
  const tp = num(targetProfit) ?? 0;

  const roas = s && s > 0 && r !== null ? r / s : null;
  const orders = p && p > 0 && r !== null ? r / p : null;
  const margin = p && p > 0 && perOrderCost !== null ? p - perOrderCost : null; // profit per order before ads
  const profit = orders !== null && margin !== null && s !== null ? orders * margin - s : null;
  const beRoas = margin !== null && margin > 0 ? p! / margin : null;
  const beCpa = margin !== null && margin > 0 ? margin : null;
  const maxCpa = margin !== null ? margin - tp : null;
  const cpa = orders && orders > 0 && s !== null ? s / orders : null;

  return (
    <CalcFrame
      inputs={
        <>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field id="spend" label="Ad spend" value={spend} onChange={setSpend} prefix="$" hint="Example: what you spent in the period." />
            <Field id="revenue" label="Revenue from ads" value={revenue} onChange={setRevenue} prefix="$" hint="Example: sales value from those ads." />
          </div>
          <p className="text-[12.5px] font-medium uppercase tracking-[0.08em] text-faint">Per order</p>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field id="price" label="Average order value" value={price} onChange={setPrice} prefix="$" hint="Example. Use the average order, not one product, if baskets vary." />
            <Field id="cogs" label="Cost of goods" value={cogs} onChange={setCogs} prefix="$" hint="Example: what the products in one order cost you." />
            <Field id="delivery" label="Delivery cost" value={delivery} onChange={setDelivery} prefix="$" hint="Example: courier fee you pay per cash-on-delivery order." />
            <Field id="other" label="Other costs per order" value={other} onChange={setOther} prefix="$" hint="Example: packaging, COD collection fee, payment fees." />
          </div>
          <Field id="targetProfit" label="Profit you want to keep per order" value={targetProfit} onChange={setTargetProfit} prefix="$" hint="Optional. Used for the max cost per purchase. Example value." />
        </>
      }
      results={
        <>
          <p className="eyebrow">Your results (USD)</p>
          <div className="mt-4 grid gap-px overflow-hidden rounded-[6px] border border-line bg-line sm:grid-cols-2">
            <Stat
              label="ROAS"
              value={roas !== null ? `${plain(roas, 2)}x` : "—"}
              note={roas !== null ? `${money(r!)} revenue ÷ ${money(s!)} spend` : "Needs ad spend above zero"}
              tone={roas !== null && beRoas !== null ? (roas >= beRoas ? "growth" : "warn") : "text"}
            />
            <Stat
              label="Profit after ads"
              value={profit !== null ? money(profit) : "—"}
              note={orders !== null ? `About ${plain(orders, 1)} orders × margin − ad spend` : "Needs an order value above zero"}
              tone={profit !== null ? (profit >= 0 ? "growth" : "warn") : "text"}
            />
            <Stat label="Break-even ROAS" value={beRoas !== null ? `${plain(beRoas, 2)}x` : "—"} note="Below this, ads lose money" tone="brand" />
            <Stat label="Break-even cost per purchase" value={beCpa !== null ? money(beCpa) : "—"} note="Margin per order before ads" />
            <Stat
              label="Max cost per purchase (target CPA)"
              value={maxCpa !== null && maxCpa > 0 ? money(maxCpa) : "—"}
              note={`Keeps ${money(tp)} profit per order`}
            />
            <Stat label="Your actual cost per purchase" value={cpa !== null ? money(cpa) : "—"} note="Ad spend ÷ orders" tone={cpa !== null && beCpa !== null ? (cpa <= beCpa ? "growth" : "warn") : "text"} />
          </div>
          {margin !== null && margin <= 0 && (
            <p className="mt-4 rounded-[6px] border border-red-400/30 bg-bg p-4 text-[14px] leading-relaxed text-red-200">
              Your costs per order are equal to or higher than the order value, so every sale loses money before ads. No ROAS can break even. Raise the price,
              bundle, or cut costs first.
            </p>
          )}
          {margin !== null && margin > 0 && maxCpa !== null && maxCpa <= 0 && (
            <p className="mt-4 rounded-[6px] border border-line bg-bg p-4 text-[14px] leading-relaxed text-muted">
              Your target profit per order is higher than your margin, so there is no room left for ad cost. Lower the target or improve the margin.
            </p>
          )}
          {roas !== null && beRoas !== null && (
            <p className="mt-4 rounded-[6px] border border-line bg-bg p-4 text-[14px] leading-relaxed text-muted">
              {roas >= beRoas
                ? `Your ROAS of ${plain(roas, 2)}x is above your break-even of ${plain(beRoas, 2)}x, so these ads are profitable on these numbers.`
                : `Your ROAS of ${plain(roas, 2)}x is below your break-even of ${plain(beRoas, 2)}x, so these ads lose money on these numbers.`}
            </p>
          )}
          <p className="mt-4 text-[12.5px] leading-relaxed text-faint">
            Orders are estimated as revenue ÷ average order value. Refused or returned cash-on-delivery orders are not included unless you add their cost to
            “other costs per order”.
          </p>
        </>
      }
    />
  );
}
