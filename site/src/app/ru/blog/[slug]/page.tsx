import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { IntlPost } from "@/components/site/intl-post";
import { getPostIn, getPostSlugsIn, translationsOf } from "@/lib/blog";

/* Translated blog posts in content/blog-ru (same slug as the English original). */
export function generateStaticParams() {
  return getPostSlugsIn("ru").map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getPostIn("ru", slug);
  if (!p) return {};
  const languages: Record<string, string> = { en: `/blog/${slug}`, "x-default": `/blog/${slug}` };
  translationsOf(slug).forEach((l) => (languages[l] = `/${l}/blog/${slug}`));
  return { title: { absolute: `${p.title} | MK7 Media` }, description: p.description, alternates: { canonical: `/ru/blog/${slug}`, languages } };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getPostIn("ru", slug);
  if (!p) notFound();
  return <IntlPost lang="ru" p={p} />;
}
