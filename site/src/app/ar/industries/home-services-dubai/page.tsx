import { ArLanding, arMetadata, type ArLandingData } from "@/app/ar/_components/ar-landing";
import AR from "@/lib/dubai-ar.json";

/* Arabic version of /industries/home-services-dubai (2026-12-25). Content in lib/dubai-ar.json (Haiku translation of lib/dubai.ts). No UAE office: remote from Beirut. */

const D = {
  ...(AR["home-services-dubai"] as unknown as ArLandingData & { title: string; description: string }),
  pricingLead: true,
  waText: "مرحبا MK7، أنا في دبي وأريد المساعدة في التسويق.",
};

export const metadata = arMetadata({ title: D.title, description: D.description, path: D.path, enPath: D.enPath, fr: false });

export default function Page() {
  return <ArLanding d={D} />;
}
