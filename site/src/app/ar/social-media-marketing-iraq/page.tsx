import { ArLanding, arMetadata, type ArLandingData } from "../_components/ar-landing";
import { socialPlans, priceNotes } from "@/lib/prices";
import AR from "@/lib/iraq-ar.json";

/* Arabic version of /social-media-marketing-iraq. Content in lib/iraq-ar.json (Haiku translation of lib/iraq.ts, 2026-12-24). No Iraq office: remote from Beirut. */

const D = {
  ...(AR["social-media-marketing-iraq"] as unknown as ArLandingData & { title: string; description: string }),
  pricingLead: true,
  plans: socialPlans("ar"),
  priceNotes: priceNotes("ar"),
  waText: "مرحبا MK7، أنا في العراق وأريد مساعدة في إدارة وسائل التواصل الاجتماعي.",
};

export const metadata = arMetadata({ title: D.title, description: D.description, path: D.path, enPath: D.enPath, fr: false });

export default function Page() {
  return <ArLanding d={D} />;
}
