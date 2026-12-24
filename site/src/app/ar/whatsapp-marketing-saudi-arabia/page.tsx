import { ArLanding, arMetadata, type ArLandingData } from "../_components/ar-landing";
import AR from "@/lib/saudi-ar.json";

/* Arabic version of /whatsapp-marketing-saudi-arabia. Content in lib/saudi-ar.json (Haiku translation of lib/saudi.ts, 2026-12-24). No Saudi Arabia office: remote from Beirut. */

const D = {
  ...(AR["whatsapp-marketing-saudi-arabia"] as unknown as ArLandingData & { title: string; description: string }),
  waText: "مرحبا MK7، أنا في السعودية وأريد مساعدة في التسويق عبر WhatsApp.",
};

export const metadata = arMetadata({ title: D.title, description: D.description, path: D.path, enPath: D.enPath, fr: false });

export default function Page() {
  return <ArLanding d={D} />;
}
