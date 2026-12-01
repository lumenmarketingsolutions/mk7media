"use client";

import { cn } from "@/lib/utils";

/* Small form pieces shared by the calculators in /tools. */

/* Parse a user-typed number. Empty, negative or junk input returns null so callers can guard. */
export function num(v: string): number | null {
  const n = parseFloat(v.replace(/,/g, "").trim());
  return Number.isFinite(n) && n >= 0 ? n : null;
}

const usd0 = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
const usd2 = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 2, maximumFractionDigits: 2 });
export const money = (n: number) => (Math.abs(n) >= 1000 ? usd0.format(n) : usd2.format(n));
export const plain = (n: number, d = 0) => n.toLocaleString("en-US", { maximumFractionDigits: d });

export function Field({
  id,
  label,
  value,
  onChange,
  prefix,
  suffix,
  hint,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  prefix?: string;
  suffix?: string;
  hint?: React.ReactNode;
}) {
  const bad = value.trim() !== "" && num(value) === null;
  return (
    <div>
      <label htmlFor={id} className="block text-[14px] font-medium text-text">
        {label}
      </label>
      <div
        className={cn(
          "mt-2 flex h-12 items-center rounded-[6px] border bg-bg-2 px-4 transition-colors focus-within:border-brand",
          bad ? "border-red-400/60" : "border-line",
        )}
      >
        {prefix && <span className="mr-2 text-[15px] text-faint">{prefix}</span>}
        <input
          id={id}
          type="text"
          inputMode="decimal"
          autoComplete="off"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="h-full w-full min-w-0 bg-transparent text-[16px] text-text outline-none placeholder:text-faint"
          placeholder="0"
        />
        {suffix && <span className="ml-2 shrink-0 text-[14px] text-faint">{suffix}</span>}
      </div>
      {bad && <p className="mt-1.5 text-[12.5px] text-red-300">Enter a number of zero or more.</p>}
      {!bad && hint && <p className="mt-1.5 text-[12.5px] leading-relaxed text-faint">{hint}</p>}
    </div>
  );
}

export function Segmented<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { v: T; l: string }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <fieldset>
      <legend className="text-[14px] font-medium text-text">{label}</legend>
      <div className="mt-2 grid gap-1 rounded-[6px] border border-line bg-bg-2 p-1" style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` }}>
        {options.map((o) => (
          <button
            key={o.v}
            type="button"
            aria-pressed={value === o.v}
            onClick={() => onChange(o.v)}
            className={cn(
              "min-h-10 rounded-[4px] px-2 py-2 text-[13.5px] leading-tight transition-colors",
              value === o.v ? "bg-surface text-text shadow-[inset_0_0_0_1px_var(--line)]" : "text-muted hover:text-text",
            )}
          >
            {o.l}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

export function Stat({ label, value, note, tone = "text" }: { label: string; value: string; note?: string; tone?: "text" | "growth" | "brand" | "warn" }) {
  return (
    <div className="bg-surface p-5 md:p-6">
      <p className="text-[12.5px] text-muted">{label}</p>
      <p
        className={cn(
          "mt-2 text-[28px] font-semibold tracking-[-0.03em] tabular-nums md:text-[32px]",
          tone === "growth" && "text-growth",
          tone === "brand" && "text-brand",
          tone === "warn" && "text-red-300",
        )}
        aria-live="polite"
      >
        {value}
      </p>
      {note && <p className="mt-1.5 text-[12.5px] leading-relaxed text-faint">{note}</p>}
    </div>
  );
}

/* The panel that holds inputs on the left and results on the right. */
export function CalcFrame({ inputs, results }: { inputs: React.ReactNode; results: React.ReactNode }) {
  return (
    <section className="pb-16 md:pb-24">
      <div className="wrap">
        <div className="grid overflow-hidden rounded-[6px] border border-line bg-bg lg:grid-cols-[1fr_1.1fr]">
          <div className="space-y-6 p-6 md:p-8">{inputs}</div>
          <div className="border-t border-line bg-bg-2 p-6 md:p-8 lg:border-t-0 lg:border-l">{results}</div>
        </div>
      </div>
    </section>
  );
}
