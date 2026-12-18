import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArShell } from "../../_components/ar-shell";
import { CountryLanding } from "@/components/site/country-landing";
import { COUNTRIES, getCountry, countryPath, countryLanguages } from "@/lib/countries";

export function generateStaticParams() {
  return COUNTRIES.ar.map((c) => ({ country: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ country: string }> }): Promise<Metadata> {
  const { country } = await params;
  const c = getCountry("ar", country);
  if (!c) return {};
  return {
    title: { absolute: c.title },
    description: c.description,
    alternates: { canonical: countryPath("ar", c.slug), languages: countryLanguages(c.slug) },
  };
}

export default async function ArCountryPage({ params }: { params: Promise<{ country: string }> }) {
  const { country } = await params;
  const c = getCountry("ar", country);
  if (!c) notFound();
  return (
    <ArShell enHref={countryPath("en", c.slug)}>
      <CountryLanding c={c} locale="ar" />
    </ArShell>
  );
}
