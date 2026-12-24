import { ArLanding, arMetadata, type ArLandingData } from "../_components/ar-landing";
import { seoPlans, priceNotes } from "@/lib/prices";
import AR from "@/lib/bahrain-ar.json";

/* Arabic version of /seo-agency-bahrain. Content in lib/bahrain-ar.json (Haiku translation of lib/bahrain.ts, 2026-12-24). No Bahrain office: remote from Beirut. */

const D = {
  ...(AR["seo-agency-bahrain"] as unknown as ArLandingData & { title: string; description: string }),
  pricingLead: true,
  plans: seoPlans("ar"),
  priceNotes: priceNotes("ar"),
  waText: "مرحبا MK7، أنا في البحرين وأريد مساعدة في SEO.",
};

export const metadata = arMetadata({ title: D.title, description: D.description, path: D.path, enPath: D.enPath, fr: false });

export default function Page() {
  return <ArLanding d={D} />;
}
