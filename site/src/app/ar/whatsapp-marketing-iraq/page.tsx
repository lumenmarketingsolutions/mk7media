import { ArLanding, arMetadata, type ArLandingData } from "../_components/ar-landing";
import AR from "@/lib/iraq-ar.json";

/* Arabic version of /whatsapp-marketing-iraq. Content in lib/iraq-ar.json (Haiku translation of lib/iraq.ts, 2026-12-24). No Iraq office: remote from Beirut. */

const D = {
  ...(AR["whatsapp-marketing-iraq"] as unknown as ArLandingData & { title: string; description: string }),
  waText: "مرحبا MK7، أنا في العراق وأريد مساعدة في التسويق عبر WhatsApp.",
};

export const metadata = arMetadata({ title: D.title, description: D.description, path: D.path, enPath: D.enPath, fr: false });

export default function Page() {
  return <ArLanding d={D} />;
}
