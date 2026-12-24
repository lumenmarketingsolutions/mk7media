import { ArLanding, arMetadata, type ArLandingData } from "../_components/ar-landing";
import { websitePlans, priceNotes } from "@/lib/prices";
import AR from "@/lib/saudi-ar.json";

/* Arabic version of /website-design-saudi-arabia. Content in lib/saudi-ar.json (Haiku translation of lib/saudi.ts, 2026-12-24). No Saudi Arabia office: remote from Beirut. */

const D = {
  ...(AR["website-design-saudi-arabia"] as unknown as ArLandingData & { title: string; description: string }),
  pricingLead: true,
  plans: websitePlans("ar"),
  priceNotes: priceNotes("ar", { which: true }),
  waText: "مرحبا MK7، أنا في السعودية وأريد موقعاً إلكترونياً. أي باقة تناسبني؟",
};

export const metadata = arMetadata({ title: D.title, description: D.description, path: D.path, enPath: D.enPath, fr: false });

export default function Page() {
  return <ArLanding d={D} />;
}
