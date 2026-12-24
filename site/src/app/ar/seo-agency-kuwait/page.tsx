import { ArLanding, arMetadata, type ArLandingData } from "../_components/ar-landing";
import { seoPlans, priceNotes } from "@/lib/prices";
import AR from "@/lib/kuwait-ar.json";

/* Arabic version of /seo-agency-kuwait. Content in lib/kuwait-ar.json (Haiku translation of lib/kuwait.ts, 2026-12-24). No Kuwait office: remote from Beirut. */

const D = {
  ...(AR["seo-agency-kuwait"] as unknown as ArLandingData & { title: string; description: string }),
  pricingLead: true,
  plans: seoPlans("ar"),
  priceNotes: priceNotes("ar", {}),
  waText: "مرحبا MK7، أنا في الكويت وأريد مساعدة في تحسين الظهور على Google (SEO).",
};

export const metadata = arMetadata({ title: D.title, description: D.description, path: D.path, enPath: D.enPath, fr: false });

export default function Page() {
  return <ArLanding d={D} />;
}
