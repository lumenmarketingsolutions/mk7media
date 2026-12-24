import { ArLanding, arMetadata, type ArLandingData } from "../_components/ar-landing";
import { seoPlans, priceNotes } from "@/lib/prices";
import AR from "@/lib/saudi-ar.json";

/* Arabic version of /seo-agency-saudi-arabia. Content in lib/saudi-ar.json (Haiku translation of lib/saudi.ts, 2026-12-24). No Saudi Arabia office: remote from Beirut. */

const D = {
  ...(AR["seo-agency-saudi-arabia"] as unknown as ArLandingData & { title: string; description: string }),
  pricingLead: true,
  plans: seoPlans("ar"),
  priceNotes: priceNotes("ar"),
  waText: "مرحبا MK7، أنا في السعودية وأريد مساعدة في SEO.",
};

export const metadata = arMetadata({ title: D.title, description: D.description, path: D.path, enPath: D.enPath, fr: false });

export default function Page() {
  return <ArLanding d={D} />;
}
