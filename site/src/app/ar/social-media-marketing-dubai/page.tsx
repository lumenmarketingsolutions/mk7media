import { ArLanding, arMetadata, type ArLandingData } from "../_components/ar-landing";
import { socialPlans, priceNotes, withAed } from "@/lib/prices";
import AR from "@/lib/dubai-ar.json";

/* Arabic version of /social-media-marketing-dubai. Content in lib/dubai-ar.json (Haiku translation of lib/dubai.ts). No UAE office: remote from Beirut. */

const D = {
  ...(AR["social-media-marketing-dubai"] as unknown as ArLandingData & { title: string; description: string }),
  pricingLead: true,
  plans: withAed(socialPlans("ar"), "ar"),
  priceNotes: priceNotes("ar", { aed: true }),
  waText: "مرحبا MK7، أنا في دبي وأريد مساعدة في إدارة السوشيال ميديا.",
};

export const metadata = arMetadata({ title: D.title, description: D.description, path: D.path, enPath: D.enPath, fr: false });

export default function Page() {
  return <ArLanding d={D} />;
}
