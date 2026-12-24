import { ArLanding, arMetadata, type ArLandingData } from "../_components/ar-landing";
import { seoPlans, priceNotes } from "@/lib/prices";
import AR from "@/lib/oman-ar.json";

/* Arabic version of /seo-agency-oman. Content in lib/oman-ar.json (Haiku translation of lib/oman.ts, 2026-12-24). No Oman office: remote from Beirut. */

const D = {
  ...(AR["seo-agency-oman"] as unknown as ArLandingData & { title: string; description: string }),
  pricingLead: true,
  plans: seoPlans("ar"),
  priceNotes: priceNotes("ar"),
  waText: "مرحبا MK7، أنا في عُمان وأريد مساعدة في SEO.",
};

export const metadata = arMetadata({ title: D.title, description: D.description, path: D.path, enPath: D.enPath, fr: false });

export default function Page() {
  return <ArLanding d={D} />;
}
