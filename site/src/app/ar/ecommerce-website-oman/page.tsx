import { ArLanding, arMetadata, type ArLandingData } from "../_components/ar-landing";
import { websitePlans, priceNotes } from "@/lib/prices";
import AR from "@/lib/oman-ar.json";

/* Arabic version of /ecommerce-website-oman. Content in lib/oman-ar.json (Haiku translation of lib/oman.ts, 2026-12-24). No Oman office: remote from Beirut. */

const D = {
  ...(AR["ecommerce-website-oman"] as unknown as ArLandingData & { title: string; description: string }),
  pricingLead: true,
  plans: websitePlans("ar"),
  priceNotes: priceNotes("ar", { which: true }),
  waText: "مرحبا MK7، أنا في عُمان وأريد متجراً إلكترونياً. أي باقة تناسبني؟",
};

export const metadata = arMetadata({ title: D.title, description: D.description, path: D.path, enPath: D.enPath, fr: false });

export default function Page() {
  return <ArLanding d={D} />;
}
