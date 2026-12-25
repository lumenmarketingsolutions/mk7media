import Link from "next/link";
import { Shell } from "@/components/site/shell";
import { RevealHeading, FadeUp } from "@/components/site/reveal";
import { Cta } from "@/components/site/cta";
import { SITE, CTA_HREF, CTA_LABEL } from "@/lib/site";
import { PriceBlock, offerSchema } from "@/components/site/price-block";
import { DUBAI_PAGES, DUBAI_BUSINESSES, type DubaiPage } from "@/lib/dubai";
import { ElShell } from "@/app/el/_components/el-shell";
import { RuShell } from "@/app/ru/_components/ru-shell";
import { PRICE_LABELS } from "@/lib/prices";

/* One template for the city service pages (Dubai in lib/dubai.ts, Doha/Qatar in lib/qatar.ts).
   MK7 has no office in those countries: the team works remotely from Beirut, and every page says so.
   Pass `area` for a city other than Dubai; Dubai is the default. */

export type ServiceArea = {
  city: string;
  country: string;
  hub: { href: string; name: string };
  pages: { href: string; name: string }[];
  businesses: string[];
  /* "in Dubai" / "in Qatar": used in the businesses heading and the services strip. */
  inPlace: string;
  /* Languages named in the "Build and launch" step. Default "English and Arabic". */
  langs?: string;
};

const DUBAI_AREA: ServiceArea = {
  city: "Dubai",
  country: "United Arab Emirates",
  hub: { href: "/marketing-agency/uae", name: "Marketing agency for Dubai and the UAE" },
  pages: DUBAI_PAGES,
  businesses: DUBAI_BUSINESSES,
  inPlace: "in Dubai",
};

const UPDATED = "22 December 2026";

const steps = (place: string, langs = "English and Arabic") => [
  { n: "Strategy call", l: `A video call about your business, your customers ${place} and what a good result looks like for you.` },
  { n: "Plan and quote", l: "A written plan with the work, the timeline and a clear price for our part, before anything starts." },
  { n: "Build and launch", l: `We set everything up in your own accounts, in ${langs}, and check the tracking before launch.` },
  { n: "Report and improve", l: "Weekly updates in plain words by email or WhatsApp, and changes based on what brings customers." },
];

const stepsEl = (place: string, langs = "στα ελληνικά και στα αγγλικά") => [
  { n: "Κλήση στρατηγικής", l: `Μια βιντεοκλήση για την επιχείρησή σας, τους πελάτες σας ${place} και το τι θεωρείτε καλό αποτέλεσμα.` },
  { n: "Πλάνο και προσφορά", l: "Ένα γραπτό πλάνο με τις εργασίες, το χρονοδιάγραμμα και καθαρή τιμή για τη δική μας δουλειά, πριν ξεκινήσει οτιδήποτε." },
  { n: "Υλοποίηση και έναρξη", l: `Στήνουμε τα πάντα στους δικούς σας λογαριασμούς, ${langs}, και ελέγχουμε τη μέτρηση πριν την έναρξη.` },
  { n: "Αναφορές και βελτίωση", l: "Εβδομαδιαία ενημέρωση με απλά λόγια μέσω email ή WhatsApp, και αλλαγές με βάση ό,τι φέρνει πελάτες." },
];

const stepsRu = (place: string, langs = "на нужных вам языках") => [
  { n: "Стратегический звонок", l: `Видеозвонок о вашем бизнесе, ваших клиентах ${place} и о том, какой результат вы считаете хорошим.` },
  { n: "План и цена", l: "Письменный план с задачами, сроками и понятной ценой за нашу работу, до начала проекта." },
  { n: "Запуск", l: `Мы настраиваем всё в ваших собственных аккаунтах, ${langs}, и проверяем аналитику перед запуском.` },
  { n: "Отчёты и улучшения", l: "Еженедельные отчёты простыми словами по email или в WhatsApp и изменения на основе того, что приносит клиентов." },
];

/* Interface words for the Greek pages (lang="el"). Page copy itself comes from the data. */
const UI = {
  en: { by: "By", founder: "founder of MK7 Media", updated: "Updated", step: "Step", biz: "Businesses we work with", read: ["Keep", "reading."], ours: "Our services", home: "Home", cta: CTA_LABEL },
  el: { by: "Από τη", founder: "ιδρύτρια της MK7 Media", updated: "Ενημέρωση", step: "Βήμα", biz: "Επιχειρήσεις με τις οποίες συνεργαζόμαστε", read: ["Διαβάστε", "επίσης."], ours: "Οι υπηρεσίες μας", home: "Αρχική", cta: "Κλείστε δωρεάν κλήση στρατηγικής" },
  ru: { by: "Автор:", founder: "основательница MK7 Media", updated: "Обновлено", step: "Шаг", biz: "С кем мы работаем", read: ["Читайте", "также."], ours: "Наши услуги", home: "Главная", cta: "Записаться на бесплатную консультацию" },
};

export function DubaiService({ d, area = DUBAI_AREA, lang = "en", enHref }: { d: DubaiPage; area?: ServiceArea; lang?: "en" | "el" | "ru"; enHref?: string }) {
  const links = d.links;
  const t = UI[lang];
  const STEPS = lang === "el" ? stepsEl(area.inPlace, area.langs) : lang === "ru" ? stepsRu(area.inPlace, area.langs) : steps(area.inPlace, area.langs);
  const Wrap = ({ children }: { children: React.ReactNode }) =>
    lang === "el" ? <ElShell enHref={enHref ?? "/"}>{children}</ElShell> : lang === "ru" ? <RuShell enHref={enHref ?? "/"}>{children}</RuShell> : <Shell>{children}</Shell>;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${SITE.url}${d.path}#service`,
        name: d.svcName,
        serviceType: d.svcType,
        description: d.description,
        url: `${SITE.url}${d.path}`,
        provider: { "@type": "MarketingAgency", "@id": `${SITE.url}/#org`, name: SITE.name, url: SITE.url },
        areaServed: [{ "@type": "City", name: area.city }, { "@type": "Country", name: area.country }],
        ...(d.plans ? { offers: offerSchema(d.plans) } : {}),
      },
      {
        "@type": "FAQPage",
        mainEntity: d.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: t.home, item: SITE.url },
          { "@type": "ListItem", position: 2, name: area.hub.name, item: `${SITE.url}${area.hub.href}` },
          { "@type": "ListItem", position: 3, name: d.svcName, item: `${SITE.url}${d.path}` },
        ],
      },
    ],
  };
  return (
    <Wrap>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="pt-32 pb-12 md:pt-44 md:pb-16">
        <div className="wrap">
          <FadeUp instant>
            <p className="eyebrow">{d.eyebrow}</p>
          </FadeUp>
          <RevealHeading as="h1" onView={false} delay={0.1} className="h-display mt-5 max-w-[15ch]" parts={d.h.h1} />
          <FadeUp instant delay={0.4}>
            <p className="lede mt-6 max-w-[48ch]">
              {d.lede}
            </p>
            <p className="mt-5 text-[13.5px] text-faint">
              {t.by} <Link href="/about#founder" className="underline decoration-line underline-offset-4 hover:text-text">Marykate Ghazarian</Link>, {t.founder} · {t.updated} {lang === "el" ? "25 Δεκεμβρίου 2026" : lang === "ru" ? "25 декабря 2026" : UPDATED}
            </p>
          </FadeUp>
          <FadeUp instant delay={0.55} className="mt-10 w-full max-w-[340px] md:w-auto md:max-w-none">
            <Cta href={CTA_HREF} size="lg" className="w-full md:w-auto">
              {t.cta}
            </Cta>
          </FadeUp>
        </div>
      </section>

      {/* INTRO */}
      <section className="border-t border-line-soft py-16 md:py-20">
        <div className="wrap grid gap-10 md:grid-cols-[1fr_1.4fr] md:gap-20">
          <FadeUp>
            <h2 className="h-section max-w-[14ch]">
              {d.h.intro[0]} <span className="text-brand">{d.h.intro[1]}</span>
            </h2>
          </FadeUp>
          <div className="space-y-5">
            {d.intro.map((p) => (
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
          <RevealHeading as="h2" className="h-section max-w-[18ch]" parts={d.h.get} />
          <div className="mt-14 grid gap-px overflow-hidden rounded-[6px] border border-line bg-line sm:grid-cols-2 md:mt-20">
            {d.get.map((b, i) => (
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
          <RevealHeading as="h2" className="h-section max-w-[18ch]" parts={d.h.steps} />
          <ol className="mt-12 grid gap-8 sm:grid-cols-2 md:mt-16 lg:grid-cols-4">
            {STEPS.map((s, i) => (
              <FadeUp as="li" key={s.n} delay={i * 0.06} className="border-t border-line pt-6">
                  <p className="font-mono text-[12px] text-brand">{t.step} {i + 1}</p>
                  <h3 className="mt-4 text-[19px] font-semibold tracking-[-0.025em] md:text-[21px]">{s.n}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{s.l}</p>
                </FadeUp>
            ))}
          </ol>
        </div>
      </section>

      {/* BUSINESSES */}
      <section className="border-t border-line-soft py-16 md:py-20">
        <div className="wrap grid gap-10 md:grid-cols-[1fr_1.4fr] md:gap-20">
          <FadeUp>
            <h2 className="h-section max-w-[14ch]">
              {t.biz} <span className="text-brand">{area.inPlace}.</span>
            </h2>
          </FadeUp>
          <div>
            <FadeUp>
              <p className="text-[16.5px] leading-relaxed text-muted">{d.bizIntro}</p>
            </FadeUp>
            <ul className="mt-8 grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {area.businesses.map((b) => (
                <li key={b} className="border-t border-line pt-3 text-[15.5px]">{b}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className="border-t border-line-soft py-16 md:py-20">
        <div className="wrap grid gap-10 md:grid-cols-[1fr_1.4fr] md:gap-20">
          <FadeUp>
            <h2 className="h-section max-w-[14ch]">
              {d.h.pricing[0]} <span className="text-brand">{d.h.pricing[1]}</span>
            </h2>
          </FadeUp>
          <div>
            <FadeUp>
              <p className="text-[16.5px] leading-relaxed text-muted">
                {d.pricing}
              </p>
            </FadeUp>
            {d.plans && d.waText ? (
              <div className="mt-8">
                <PriceBlock plans={d.plans} notes={d.priceNotes} waText={d.waText} {...(lang !== "en" ? PRICE_LABELS[lang] : {})} />
              </div>
            ) : (
              <FadeUp delay={0.1} className="mt-8 w-full max-w-[340px] md:w-auto md:max-w-none">
                <Cta href={CTA_HREF} size="lg" className="w-full md:w-auto">
                  {t.cta}
                </Cta>
              </FadeUp>
            )}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-line-soft py-16 md:py-20">
        <div className="wrap max-w-3xl">
          <RevealHeading as="h2" className="h-section" parts={d.h.faq} />
          <div className="mt-12 divide-y divide-line border-y border-line">
            {d.faq.map((f) => (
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
              {t.read[0]} <span className="text-brand">{t.read[1]}</span>
            </h2>
          </FadeUp>
          <ul>
            {links.map((s, i) => (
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

      <section className="border-t border-line-soft py-14">
        <div className="wrap">
          <p className="text-[14px] text-faint">{t.ours} {area.inPlace}</p>
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
            {area.pages.filter((o) => o.href !== d.path).map((o) => (
              <li key={o.href}>
                <Link href={o.href} className="text-muted hover:text-text">{o.name}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-tight border-t border-line-soft">
        <div className="wrap flex flex-col items-center text-center">
          <RevealHeading className="h-section max-w-[16ch]" parts={d.h.closer} />
          <FadeUp delay={0.2} className="mt-10 w-full max-w-[340px] md:w-auto md:max-w-none">
            <Cta href={CTA_HREF} size="lg" className="w-full md:w-auto">
              {t.cta}
            </Cta>
          </FadeUp>
        </div>
      </section>
    </Wrap>
  );
}
