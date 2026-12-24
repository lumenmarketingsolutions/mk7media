import { ArLanding, arMetadata, type ArLandingData } from "../_components/ar-landing";
import AR from "@/lib/bahrain-ar.json";

/* Arabic version of /whatsapp-marketing-bahrain. Content in lib/bahrain-ar.json (Haiku translation of lib/bahrain.ts, 2026-12-24). No Bahrain office: remote from Beirut. */

const D = {
  ...(AR["whatsapp-marketing-bahrain"] as unknown as ArLandingData & { title: string; description: string }),
  waText: "مرحبا MK7، أنا في البحرين وأريد مساعدة في التسويق عبر WhatsApp.",
};

export const metadata = arMetadata({ title: D.title, description: D.description, path: D.path, enPath: D.enPath, fr: false });

export default function Page() {
  return <ArLanding d={D} />;
}
