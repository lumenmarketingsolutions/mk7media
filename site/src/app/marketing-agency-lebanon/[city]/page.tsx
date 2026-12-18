import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Shell } from "@/components/site/shell";
import { CountryLanding } from "@/components/site/country-landing";
import { CITIES, cityPath } from "@/lib/countries";

export function generateStaticParams() {
  return CITIES.map((c) => ({ city: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ city: string }> }): Promise<Metadata> {
  const { city } = await params;
  const c = CITIES.find((x) => x.slug === city);
  if (!c) return {};
  return { title: { absolute: c.title }, description: c.description, alternates: { canonical: cityPath(c.slug) } };
}

export default async function CityPage({ params }: { params: Promise<{ city: string }> }) {
  const { city } = await params;
  const c = CITIES.find((x) => x.slug === city);
  if (!c) notFound();
  return (
    <Shell>
      <CountryLanding c={c} locale="en" city />
    </Shell>
  );
}
