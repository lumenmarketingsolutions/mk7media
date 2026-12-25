import Link from "next/link";
import { ElShell } from "@/app/el/_components/el-shell";
import { RuShell } from "@/app/ru/_components/ru-shell";
import { FOUNDER_REF } from "@/components/site/json-ld";
import { SITE } from "@/lib/site";
import type { PostLang } from "@/lib/blog";

/* Greek / Russian translation of an English blog post (2026-12-25). Content: content/blog-<lang>/<slug>.md.
   Opens with an honest note that it is translated from the English original, which it links. */

const UI: Record<PostLang, { blog: string; note: string; orig: string; by: string; founder: string; services: string; hub: string; locale: string; cta: string }> = {
  el: {
    blog: "Ιστολόγιο",
    note: "Αυτό το άρθρο είναι μετάφραση του αγγλικού πρωτοτύπου.",
    orig: "Διαβάστε το πρωτότυπο στα αγγλικά",
    by: "Από τη",
    founder: "ιδρύτρια της MK7 Media",
    services: "Οι υπηρεσίες μας στην Κύπρο",
    hub: "/el/marketing-agency/cyprus",
    locale: "el-GR",
    cta: "Κλείστε δωρεάν κλήση στρατηγικής",
  },
  ru: {
    blog: "Блог",
    note: "Эта статья переведена с английского оригинала.",
    orig: "Читать оригинал на английском",
    by: "Автор:",
    founder: "основательница MK7 Media",
    services: "Наши услуги на Кипре",
    hub: "/ru/marketing-agency/cyprus",
    locale: "ru-RU",
    cta: "Записаться на бесплатную консультацию",
  },
};

type P = { slug: string; title: string; description: string; date: string; category: string; readMinutes: number; html: string; faq: { q: string; a: string }[] };

export function IntlPost({ lang, p }: { lang: PostLang; p: P }) {
  const t = UI[lang];
  const Wrap = lang === "el" ? ElShell : RuShell;
  const url = `${SITE.url}/${lang}/blog/${p.slug}`;
  const ld = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: p.title,
    description: p.description,
    inLanguage: lang,
    datePublished: p.date,
    dateModified: p.date,
    author: FOUNDER_REF,
    publisher: { "@id": `${SITE.url}/#org` },
    mainEntityOfPage: url,
    translationOfWork: { "@type": "BlogPosting", url: `${SITE.url}/blog/${p.slug}` },
  };
  return (
    <Wrap enHref={`/blog/${p.slug}`}>
      <article className="pt-32 pb-24 md:pt-44">
        <header className="wrap max-w-[760px]">
          <p className="eyebrow">
            {t.blog}
            <span className="mx-2 text-faint">/</span>
            <span className="text-brand">{p.category}</span>
          </p>
          <h1 className="mt-5 text-[34px] leading-[1.08] font-bold tracking-[-0.04em] md:text-[52px]">{p.title}</h1>
          <p className="mt-6 text-[14px] text-faint">
            {new Date(p.date).toLocaleDateString(t.locale, { month: "long", day: "numeric", year: "numeric" })} · {t.by}{" "}
            <Link href="/about#founder" className="underline decoration-line underline-offset-4 hover:text-text">Marykate Ghazarian</Link>, {t.founder}
          </p>
          <p className="mt-4 text-[14px] text-muted">
            {t.note}{" "}
            <Link href={`/blog/${p.slug}`} hrefLang="en" lang="en" className="underline decoration-line underline-offset-4 hover:text-text">{t.orig}</Link>
          </p>
        </header>
        <div className="wrap mt-14 max-w-[760px] border-t border-line pt-12">
          <div className="prose-mk" dangerouslySetInnerHTML={{ __html: p.html }} />
          <p className="mt-12 border-t border-line pt-6 text-[15px]">
            <Link href={t.hub} className="underline decoration-line underline-offset-4 hover:text-brand">{t.services}</Link>
            <span className="mx-3 text-faint">·</span>
            <Link href="/contact" className="underline decoration-line underline-offset-4 hover:text-brand">{t.cta}</Link>
          </p>
        </div>
      </article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </Wrap>
  );
}
