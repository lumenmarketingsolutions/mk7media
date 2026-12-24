import { ArLanding, arMetadata, type ArLandingData } from "../_components/ar-landing";
import { socialPlans, priceNotes } from "@/lib/prices";
import AR from "@/lib/qatar-ar.json";

/* Arabic version of /social-media-marketing-qatar. Content in lib/qatar-ar.json (Haiku translation of lib/qatar.ts, 2026-12-24). No Qatar office: remote from Beirut. */

const D = {
  ...(AR["social-media-marketing-qatar"] as unknown as ArLandingData & { title: string; description: string }),
  pricingLead: true,
  plans: socialPlans("ar"),
  priceNotes: priceNotes("ar", {}),
  waText: "مرحبا MK7، أنا في قطر وأريد مساعدة في إدارة وسائل التواصل الاجتماعي.",
};

export const metadata = arMetadata({ title: D.title, description: D.description, path: D.path, enPath: D.enPath, fr: false });

export default function Page() {
  return <ArLanding d={D} />;
}
