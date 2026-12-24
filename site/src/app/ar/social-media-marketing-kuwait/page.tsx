import { ArLanding, arMetadata, type ArLandingData } from "../_components/ar-landing";
import { socialPlans, priceNotes } from "@/lib/prices";
import AR from "@/lib/kuwait-ar.json";

/* Arabic version of /social-media-marketing-kuwait. Content in lib/kuwait-ar.json (Haiku translation of lib/kuwait.ts, 2026-12-24). No Kuwait office: remote from Beirut. */

const D = {
  ...(AR["social-media-marketing-kuwait"] as unknown as ArLandingData & { title: string; description: string }),
  pricingLead: true,
  plans: socialPlans("ar"),
  priceNotes: priceNotes("ar", {}),
  waText: "مرحبا MK7، أنا في الكويت وأريد مساعدة في إدارة وسائل التواصل الاجتماعي.",
};

export const metadata = arMetadata({ title: D.title, description: D.description, path: D.path, enPath: D.enPath, fr: false });

export default function Page() {
  return <ArLanding d={D} />;
}
