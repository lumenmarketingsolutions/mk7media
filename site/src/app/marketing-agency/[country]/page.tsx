import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Shell } from "@/components/site/shell";
import { CountryLanding } from "@/components/site/country-landing";
import { COUNTRIES, getCountry, countryPath, countryLanguages } from "@/lib/countries";

export function generateStaticParams() {
  return COUNTRIES.en.map((c) => ({ country: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ country: string }> }): Promise<Metadata> {
  const { country } = await params;
  const c = getCountry("en", country);
  if (!c) return {};
  return {
    title: { absolute: c.title },
    description: c.description,
    alternates: { canonical: countryPath("en", c.slug), languages: countryLanguages(c.slug) },
  };
}

export default async function CountryPage({ params }: { params: Promise<{ country: string }> }) {
  const { country } = await params;
  const c = getCountry("en", country);
  if (!c) notFound();
  return (
    <Shell>
      <CountryLanding c={c} locale="en" />
    </Shell>
  );
}
