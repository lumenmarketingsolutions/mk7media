import { ArLanding, arMetadata, type ArLandingData } from "../_components/ar-landing";
import { adsPlans, priceNotes, withAed } from "@/lib/prices";
import AR from "@/lib/dubai-ar.json";

/* Arabic version of /meta-ads-real-estate-dubai (2026-12-25). Content in lib/dubai-ar.json (Haiku translation of the English page). No UAE office: remote from Beirut. */

const D = {
  ...(AR["meta-ads-real-estate-dubai"] as unknown as ArLandingData & { title: string; description: string }),
  pricingLead: true,
  plans: withAed(adsPlans("ar"), "ar"),
  priceNotes: priceNotes("ar", { platform: "Meta", aed: true }),
  waText: "مرحبا MK7، أريد مساعدة في إعلانات Meta لعقارات دبي.",
};

export const metadata = arMetadata({ title: D.title, description: D.description, path: D.path, enPath: D.enPath, fr: false });

export default function Page() {
  return <ArLanding d={D} />;
}
