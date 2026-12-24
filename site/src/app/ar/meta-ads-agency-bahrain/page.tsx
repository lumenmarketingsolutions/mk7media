import { ArLanding, arMetadata, type ArLandingData } from "../_components/ar-landing";
import { adsPlans, priceNotes } from "@/lib/prices";
import AR from "@/lib/bahrain-ar.json";

/* Arabic version of /meta-ads-agency-bahrain. Content in lib/bahrain-ar.json (Haiku translation of lib/bahrain.ts, 2026-12-24). No Bahrain office: remote from Beirut. */

const D = {
  ...(AR["meta-ads-agency-bahrain"] as unknown as ArLandingData & { title: string; description: string }),
  pricingLead: true,
  plans: adsPlans("ar"),
  priceNotes: priceNotes("ar", { platform: "Meta" }),
  waText: "مرحبا MK7، أنا في البحرين وأريد مساعدة في إعلانات Meta (Facebook وInstagram).",
};

export const metadata = arMetadata({ title: D.title, description: D.description, path: D.path, enPath: D.enPath, fr: false });

export default function Page() {
  return <ArLanding d={D} />;
}
