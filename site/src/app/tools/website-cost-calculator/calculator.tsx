"use client";

import { useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { SITE, CTA_HREF } from "@/lib/site";
import { Field, Segmented, num, plain } from "../fields";

/* Website scope planner. MK7 does not publish fixed website prices on the site, so this tool
   builds a scope summary and prep checklist to send for a quote instead of showing invented numbers. */

type Kind = "landing" | "business" | "store";

const KINDS: Record<Kind, { l: string; name: string; pages: string; about: string }> = {
  landing: { l: "Landing page", name: "Landing page", pages: "1", about: "One focused page for one offer or campaign, usually fed by ads." },
  business: { l: "Business site", name: "Business website", pages: "5", about: "Several pages that explain who you are, what you offer and how to reach you." },
  store: { l: "Online store", name: "E-commerce / Shopify store", pages: "6", about: "Product catalogue, cart and checkout, plus the pages around them." },
};

type Feat = { id: string; l: string; note: string; prep?: string; only?: Kind[] };
const FEATURES: Feat[] = [
  { id: "whatsapp", l: "WhatsApp ordering / chat button", note: "Visitors message you or send an order straight to WhatsApp.", prep: "The WhatsApp Business number that will receive chats and orders." },
  { id: "form", l: "Lead or contact form", note: "Enquiries land in your inbox or CRM.", prep: "Which fields you need and who should receive each enquiry." },
  { id: "booking", l: "Booking / appointments", note: "Customers pick a time slot online.", prep: "Your services, durations, opening hours and who takes the bookings." },
  { id: "bilingual", l: "Arabic + English", note: "Two languages, including right-to-left layout for Arabic.", prep: "Arabic and English copy, or a decision on who writes or checks the translation." },
  { id: "blog", l: "Blog / articles", note: "A place to publish posts that help you get found on Google.", prep: "A few topics your customers ask about, and who will write going forward." },
  { id: "payments", l: "Online card payments", note: "Pay online at checkout as well as or instead of cash on delivery.", prep: "Which payment provider you can use as a business, and its account details.", only: ["store", "business"] },
  { id: "cod", l: "Cash on delivery checkout", note: "Orders placed online, paid at the door.", prep: "Your delivery company, delivery fees and areas you cover.", only: ["store"] },
  { id: "tracking", l: "Ads tracking (Meta pixel, Google)", note: "So your ads can see leads and sales from the site.", prep: "Access to your Meta Business account and Google accounts." },
];

const BASE_PREP: Record<Kind, string[]> = {
  landing: ["The one offer the page sells, and who it is for.", "Logo and brand colours, if you have them.", "Photos or video of the product, place or team.", "Reviews or results you can show."],
  business: [
    "Logo and brand colours, if you have them.",
    "A list of your services and a short line on each.",
    "Photos of your work, place or team.",
    "Reviews, results or client logos you can show.",
    "Domain name (or the name you want).",
  ],
  store: [
    "Logo and brand colours, if you have them.",
    "Product list with names, prices, sizes or variants.",
    "Product photos for each item.",
    "Delivery, exchange and return policy.",
    "Domain name (or the name you want).",
  ],
};

export function WebsiteScopeCalculator() {
  const [kind, setKind] = useState<Kind>("business");
  const [pages, setPages] = useState(KINDS.business.pages);
  const [products, setProducts] = useState("20");
  const [feats, setFeats] = useState<string[]>(["whatsapp", "form"]);

  const pickKind = (k: Kind) => {
    if (pages === KINDS[kind].pages) setPages(KINDS[k].pages);
    setKind(k);
    setFeats((f) => f.filter((id) => !FEATURES.find((x) => x.id === id)?.only || FEATURES.find((x) => x.id === id)!.only!.includes(k)));
  };
  const toggle = (id: string) => setFeats((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id]));

  const available = FEATURES.filter((f) => !f.only || f.only.includes(kind));
  const chosen = available.filter((f) => feats.includes(f.id));
  const p = num(pages);
  const pageCount = p !== null && p >= 1 ? Math.round(p) : null;
  const prodCount = kind === "store" ? num(products) : null;

  // Rough size label from scope, not a price.
  let points = (pageCount ?? 1) + chosen.length * 2 + (kind === "store" ? 4 : 0) + (feats.includes("bilingual") ? 3 : 0);
  if (prodCount && prodCount > 50) points += 3;
  const size = points <= 6 ? "Small" : points <= 14 ? "Medium" : "Larger";

  const lines = [
    `Type: ${KINDS[kind].name}`,
    `Pages: ${pageCount ?? "not sure yet"}`,
    ...(kind === "store" ? [`Products: ${prodCount !== null && prodCount > 0 ? plain(prodCount) : "not sure yet"}`] : []),
    `Features: ${chosen.length ? chosen.map((f) => f.l).join(", ") : "none picked yet"}`,
    `Scope size (rough): ${size}`,
  ];
  const prep = [...BASE_PREP[kind], ...chosen.map((f) => f.prep).filter(Boolean)] as string[];
  const waText = `Hi MK7, I'd like a website quote.\n${lines.join("\n")}`;
  const waHref = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(waText)}`;

  return (
    <section className="pb-16 md:pb-24">
      <div className="wrap">
        <div className="grid overflow-hidden rounded-[6px] border border-line bg-bg lg:grid-cols-[1fr_1.1fr]">
          <div className="space-y-6 p-6 md:p-8">
            <Segmented label="What kind of site?" value={kind} onChange={pickKind} options={(Object.keys(KINDS) as Kind[]).map((k) => ({ v: k, l: KINDS[k].l }))} />
            <p className="-mt-3 text-[13px] leading-relaxed text-faint">{KINDS[kind].about}</p>
            <div className={cn("grid gap-5", kind === "store" && "sm:grid-cols-2")}>
              <Field id="pages" label="How many pages?" value={pages} onChange={setPages} suffix="pages" hint="Example starting point. Count home, about, services, contact and so on." />
              {kind === "store" && <Field id="products" label="How many products?" value={products} onChange={setProducts} suffix="items" hint="Example. A rough count is fine." />}
            </div>
            <fieldset>
              <legend className="text-[14px] font-medium text-text">Features you need</legend>
              <div className="mt-2 grid gap-2">
                {available.map((f) => {
                  const on = feats.includes(f.id);
                  return (
                    <label
                      key={f.id}
                      className={cn(
                        "flex cursor-pointer items-start gap-3 rounded-[6px] border p-3.5 transition-colors",
                        on ? "border-brand/60 bg-surface" : "border-line bg-bg-2 hover:border-faint",
                      )}
                    >
                      <input type="checkbox" checked={on} onChange={() => toggle(f.id)} className="mt-0.5 h-4 w-4 shrink-0 accent-[var(--brand)]" />
                      <span>
                        <span className="block text-[14.5px] text-text">{f.l}</span>
                        <span className="mt-0.5 block text-[12.5px] leading-relaxed text-faint">{f.note}</span>
                      </span>
                    </label>
                  );
                })}
              </div>
            </fieldset>
          </div>

          <div className="border-t border-line bg-bg-2 p-6 md:p-8 lg:border-t-0 lg:border-l">
            <p className="eyebrow">Your scope summary</p>
            <dl className="mt-4 divide-y divide-line overflow-hidden rounded-[6px] border border-line bg-surface" aria-live="polite">
              {[
                ["Type", KINDS[kind].name],
                ["Pages", pageCount !== null ? plain(pageCount) : "Enter at least 1"],
                ...(kind === "store" ? [["Products", prodCount !== null && prodCount > 0 ? plain(prodCount) : "Not sure yet"]] : []),
                ["Features", chosen.length ? chosen.map((f) => f.l).join(", ") : "None picked yet"],
                ["Scope size (rough)", size],
              ].map(([k, v]) => (
                <div key={k} className="grid grid-cols-[120px_1fr] gap-3 px-4 py-3 text-[14px]">
                  <dt className="text-muted">{k}</dt>
                  <dd className={cn("text-text", k === "Scope size (rough)" && "text-brand")}>{v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-[12.5px] leading-relaxed text-faint">
              The size label is a rough guide based on pages and features. It is not a price: we quote each site after a short chat about your goals.
            </p>

            <p className="mt-7 text-[14px] font-medium text-text">What to prepare</p>
            <ul className="mt-3 space-y-2">
              {prep.map((t) => (
                <li key={t} className="flex gap-3 text-[14px] leading-relaxed text-muted">
                  <span aria-hidden className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                  {t}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center rounded-full bg-text px-6 text-[14.5px] font-medium text-bg transition-transform hover:scale-[1.02]"
              >
                Send this scope on WhatsApp
              </a>
              <Link
                href={CTA_HREF}
                className="inline-flex h-12 items-center justify-center rounded-full border border-line px-6 text-[14.5px] text-text transition-colors hover:border-faint"
              >
                Get a quote by form
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
