import Link from "next/link";
import { Cta } from "@/components/site/cta";
import { FadeUp } from "@/components/site/reveal";
import { SITE, CTA_HREF } from "@/lib/site";
import { getBuild } from "@/lib/builds";

/* Price cards for the service and country pages. Shared plans live in lib/prices.ts. */
export type Plan = {
  name: string;
  price: number; // USD
  unit?: string; // e.g. "/month", "setup"
  extra?: string; // second price line, e.g. "+ $300/month"
  features: string[];
  monthly?: boolean; // for units written in another language
  from?: string; // small label before the price, e.g. "From" when the card covers several prices
  aed?: string; // approximate UAE dirham line under the price, UAE pages only (withAed in lib/prices.ts)
  cur?: string; // currency symbol shown before the price, default "$" ("US$" on Canada pages, usdLabel in lib/prices.ts)
};

export const waLink = (text: string) => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;

/* Offer list for the page's Service JSON-LD, built from the same plans that are shown on the page. */
export const offerSchema = (plans: Plan[]) =>
  plans.map((p) => ({
    "@type": "Offer",
    name: p.name,
    price: p.price,
    priceCurrency: "USD",
    ...(p.unit === "/month" || p.monthly
      ? { priceSpecification: { "@type": "UnitPriceSpecification", price: p.price, priceCurrency: "USD", unitCode: "MON" } }
      : {}),
  }));

export function PriceBlock({
  plans,
  notes = [],
  waText,
  waLabel = "Message us on WhatsApp",
  emailLabel = "Or send an email enquiry",
}: {
  plans: Plan[];
  notes?: string[];
  waText: string;
  waLabel?: string;
  emailLabel?: string;
}) {
  return (
    <div>
      <div className={`grid gap-4 ${plans.length > 2 ? "lg:grid-cols-3" : plans.length === 2 ? "sm:grid-cols-2" : ""}`}>
        {plans.map((p, i) => (
          <FadeUp key={p.name} delay={i * 0.05} className="rounded-2xl border border-line-soft p-6">
            <h3 className="text-[15px] font-medium text-text">{p.name}</h3>
            <p className="mt-3 text-[34px] font-medium tracking-[-0.02em] text-text">
              {p.from && <span className="mr-1.5 text-[15px] font-normal text-muted">{p.from}</span>}
              {p.cur ?? "$"}
              {p.price.toLocaleString("en-US")}
              {p.unit && <span className="ml-1 text-[15px] font-normal text-muted">{p.unit}</span>}
            </p>
            {p.extra && <p className="text-[15px] text-muted">{p.extra}</p>}
            {p.aed && <p className="mt-1 text-[14px] text-muted">{p.aed}</p>}
            <ul className="mt-5 space-y-2 text-[15px] leading-relaxed text-muted">
              {p.features.map((f) => (
                <li key={f} className="flex gap-2">
                  <span aria-hidden className="text-brand">✓</span>
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </FadeUp>
        ))}
      </div>
      {notes.length > 0 && (
        <FadeUp className="mt-6 space-y-2 text-[14.5px] leading-relaxed text-muted">
          {notes.map((n) => (
            <p key={n}>{n}</p>
          ))}
        </FadeUp>
      )}
      <FadeUp delay={0.1} className="mt-8 flex w-full max-w-[340px] flex-col gap-3 md:w-auto md:max-w-none md:flex-row">
        <Cta href={waLink(waText)} size="lg" className="w-full md:w-auto">
          {waLabel}
        </Cta>
        <Cta href={CTA_HREF} variant="link" className="justify-center md:ml-4">
          {emailLabel}
        </Cta>
      </FadeUp>
    </div>
  );
}

/* Links to live sites MK7 built (the /work case studies). Only use it where those builds are relevant. */
export function WorkStrip({ slugs }: { slugs: string[] }) {
  const items = slugs.map(getBuild).filter((b): b is NonNullable<ReturnType<typeof getBuild>> => Boolean(b));
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {items.map((b, i) => (
        <FadeUp key={b.slug} delay={i * 0.05}>
          <Link href={`/work/${b.slug}`} className="block h-full rounded-2xl border border-line-soft p-6 transition-colors hover:border-line">
              <p className="text-[13px] text-muted">{b.tag}</p>
              <h3 className="mt-2 text-[17px] font-medium text-text">{b.name}</h3>
              <p className="mt-2 text-[14.5px] text-muted">{b.url.replace("https://", "")} · Read the case study →</p>
          </Link>
        </FadeUp>
      ))}
    </div>
  );
}
