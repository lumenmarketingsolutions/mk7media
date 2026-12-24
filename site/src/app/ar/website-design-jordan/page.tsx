import { ArLanding, arMetadata, type ArLandingData } from "../_components/ar-landing";
import { websitePlans, priceNotes } from "@/lib/prices";
import AR from "@/lib/jordan-ar.json";

/* Arabic version of /website-design-jordan. Content in lib/jordan-ar.json (Haiku translation of lib/jordan.ts, 2026-12-24). No Jordan office: remote from Beirut. */

const D = {
  ...(AR["website-design-jordan"] as unknown as ArLandingData & { title: string; description: string }),
  pricingLead: true,
  plans: websitePlans("ar"),
  priceNotes: priceNotes("ar", { which: true }),
  waText: "مرحبا MK7، أنا في الأردن وأريد موقعاً إلكترونياً. أي باقة تناسبني؟",
};

export const metadata = arMetadata({ title: D.title, description: D.description, path: D.path, enPath: D.enPath, fr: false });

export default function Page() {
  return <ArLanding d={D} />;
}
