import { ArLanding, arMetadata, type ArLandingData } from "../_components/ar-landing";
import { adsPlans, priceNotes } from "@/lib/prices";
import AR from "@/lib/saudi-ar.json";

/* Arabic version of /google-ads-agency-saudi-arabia. Content in lib/saudi-ar.json (Haiku translation of lib/saudi.ts, 2026-12-24). No Saudi Arabia office: remote from Beirut. */

const D = {
  ...(AR["google-ads-agency-saudi-arabia"] as unknown as ArLandingData & { title: string; description: string }),
  pricingLead: true,
  plans: adsPlans("ar"),
  priceNotes: priceNotes("ar", { platform: "Google" }),
  waText: "مرحبا MK7، أنا في السعودية وأريد مساعدة في Google Ads.",
};

export const metadata = arMetadata({ title: D.title, description: D.description, path: D.path, enPath: D.enPath, fr: false });

export default function Page() {
  return <ArLanding d={D} />;
}
