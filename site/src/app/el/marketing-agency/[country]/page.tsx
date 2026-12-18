import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ElShell } from "../../_components/el-shell";
import { CountryLanding } from "@/components/site/country-landing";
import { COUNTRIES, getCountry, countryPath, countryLanguages } from "@/lib/countries";

export function generateStaticParams() {
  return COUNTRIES.el.map((c) => ({ country: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ country: string }> }): Promise<Metadata> {
  const { country } = await params;
  const c = getCountry("el", country);
  if (!c) return {};
  return {
    title: { absolute: c.title },
    description: c.description,
    alternates: { canonical: countryPath("el", c.slug), languages: countryLanguages(c.slug) },
  };
}

export default async function ElCountryPage({ params }: { params: Promise<{ country: string }> }) {
  const { country } = await params;
  const c = getCountry("el", country);
  if (!c) notFound();
  return (
    <ElShell enHref={countryPath("en", c.slug)}>
      <CountryLanding c={c} locale="el" />
    </ElShell>
  );
}
