import { ArLanding, arMetadata, type ArLandingData } from "../_components/ar-landing";
import { adsPlans, priceNotes } from "@/lib/prices";
import AR from "@/lib/dubai-ar.json";

/* Arabic version of /google-ads-agency-dubai. Content in lib/dubai-ar.json (Haiku translation of lib/dubai.ts). No UAE office: remote from Beirut. */

const D = {
  ...(AR["google-ads-agency-dubai"] as unknown as ArLandingData & { title: string; description: string }),
  pricingLead: true,
  plans: adsPlans("ar"),
  priceNotes: priceNotes("ar", { platform: "Google" }),
  waText: "مرحبا MK7، أنا في دبي وأريد مساعدة في Google Ads.",
};

export const metadata = arMetadata({ title: D.title, description: D.description, path: D.path, enPath: D.enPath, fr: false });

export default function Page() {
  return <ArLanding d={D} />;
}
