import { ArLanding, arMetadata, type ArLandingData } from "../_components/ar-landing";
import { adsPlans, priceNotes } from "@/lib/prices";
import AR from "@/lib/oman-ar.json";

/* Arabic version of /meta-ads-agency-oman. Content in lib/oman-ar.json (Haiku translation of lib/oman.ts, 2026-12-24). No Oman office: remote from Beirut. */

const D = {
  ...(AR["meta-ads-agency-oman"] as unknown as ArLandingData & { title: string; description: string }),
  pricingLead: true,
  plans: adsPlans("ar"),
  priceNotes: priceNotes("ar", { platform: "Meta" }),
  waText: "مرحبا MK7، أنا في عُمان وأريد مساعدة في إعلانات Meta (Facebook وInstagram).",
};

export const metadata = arMetadata({ title: D.title, description: D.description, path: D.path, enPath: D.enPath, fr: false });

export default function Page() {
  return <ArLanding d={D} />;
}
