import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { RuShell } from "../../_components/ru-shell";
import { CountryLanding } from "@/components/site/country-landing";
import { COUNTRIES, getCountry, countryPath, countryLanguages } from "@/lib/countries";

export function generateStaticParams() {
  return COUNTRIES.ru.map((c) => ({ country: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ country: string }> }): Promise<Metadata> {
  const { country } = await params;
  const c = getCountry("ru", country);
  if (!c) return {};
  return {
    title: { absolute: c.title },
    description: c.description,
    alternates: { canonical: countryPath("ru", c.slug), languages: countryLanguages(c.slug) },
  };
}

export default async function RuCountryPage({ params }: { params: Promise<{ country: string }> }) {
  const { country } = await params;
  const c = getCountry("ru", country);
  if (!c) notFound();
  return (
    <RuShell enHref={countryPath("en", c.slug)}>
      <CountryLanding c={c} locale="ru" />
    </RuShell>
  );
}
