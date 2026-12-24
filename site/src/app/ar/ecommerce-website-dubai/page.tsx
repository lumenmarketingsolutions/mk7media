import { ArLanding, arMetadata, type ArLandingData } from "../_components/ar-landing";
import { websitePlans, priceNotes, withAed } from "@/lib/prices";
import AR from "@/lib/dubai-ar.json";

/* Arabic version of /ecommerce-website-dubai (2026-12-25). Content in lib/dubai-ar.json (Haiku translation of lib/dubai.ts). No UAE office: remote from Beirut. */

const D = {
  ...(AR["ecommerce-website-dubai"] as unknown as ArLandingData & { title: string; description: string }),
  pricingLead: true,
  plans: withAed(websitePlans("ar"), "ar"),
  priceNotes: priceNotes("ar", { which: true, aed: true }),
  waText: "مرحبا MK7، أنا في دبي وأريد متجراً إلكترونياً. أي باقة تناسبني؟",
};

export const metadata = arMetadata({ title: D.title, description: D.description, path: D.path, enPath: D.enPath, fr: false });

export default function Page() {
  return <ArLanding d={D} />;
}
