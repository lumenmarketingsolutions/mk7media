import { ArLanding, arMetadata, type ArLandingData } from "../_components/ar-landing";
import { seoPlans, priceNotes } from "@/lib/prices";
import AR from "@/lib/qatar-ar.json";

/* Arabic version of /seo-agency-qatar. Content in lib/qatar-ar.json (Haiku translation of lib/qatar.ts, 2026-12-24). No Qatar office: remote from Beirut. */

const D = {
  ...(AR["seo-agency-qatar"] as unknown as ArLandingData & { title: string; description: string }),
  pricingLead: true,
  plans: seoPlans("ar"),
  priceNotes: priceNotes("ar", {}),
  waText: "مرحبا MK7، أنا في قطر وأريد مساعدة في تحسين الظهور على Google (SEO).",
};

export const metadata = arMetadata({ title: D.title, description: D.description, path: D.path, enPath: D.enPath, fr: false });

export default function Page() {
  return <ArLanding d={D} />;
}
