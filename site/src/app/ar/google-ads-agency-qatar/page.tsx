import { ArLanding, arMetadata, type ArLandingData } from "../_components/ar-landing";
import { adsPlans, priceNotes } from "@/lib/prices";
import AR from "@/lib/qatar-ar.json";

/* Arabic version of /google-ads-agency-qatar. Content in lib/qatar-ar.json (Haiku translation of lib/qatar.ts, 2026-12-24). No Qatar office: remote from Beirut. */

const D = {
  ...(AR["google-ads-agency-qatar"] as unknown as ArLandingData & { title: string; description: string }),
  pricingLead: true,
  plans: adsPlans("ar"),
  priceNotes: priceNotes("ar", { platform: "Google" }),
  waText: "مرحبا MK7، أنا في قطر وأريد مساعدة في إعلانات Google.",
};

export const metadata = arMetadata({ title: D.title, description: D.description, path: D.path, enPath: D.enPath, fr: false });

export default function Page() {
  return <ArLanding d={D} />;
}
