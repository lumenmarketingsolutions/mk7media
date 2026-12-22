import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { RoShell } from "../../_components/ro-shell";
import { CountryLanding } from "@/components/site/country-landing";
import { COUNTRIES, getCountry, countryPath, countryLanguages } from "@/lib/countries";

export function generateStaticParams() {
  return COUNTRIES.ro.map((c) => ({ country: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ country: string }> }): Promise<Metadata> {
  const { country } = await params;
  const c = getCountry("ro", country);
  if (!c) return {};
  return {
    title: { absolute: c.title },
    description: c.description,
    alternates: { canonical: countryPath("ro", c.slug), languages: countryLanguages(c.slug) },
  };
}

export default async function RoCountryPage({ params }: { params: Promise<{ country: string }> }) {
  const { country } = await params;
  const c = getCountry("ro", country);
  if (!c) notFound();
  return (
    <RoShell enHref={countryPath("en", c.slug)}>
      <CountryLanding c={c} locale="ro" />
    </RoShell>
  );
}
