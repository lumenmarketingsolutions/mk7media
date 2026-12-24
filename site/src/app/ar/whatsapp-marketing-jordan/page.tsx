import { ArLanding, arMetadata, type ArLandingData } from "../_components/ar-landing";
import AR from "@/lib/jordan-ar.json";

/* Arabic version of /whatsapp-marketing-jordan. Content in lib/jordan-ar.json (Haiku translation of lib/jordan.ts, 2026-12-24). No Jordan office: remote from Beirut. */

const D = {
  ...(AR["whatsapp-marketing-jordan"] as unknown as ArLandingData & { title: string; description: string }),
  waText: "مرحبا MK7، أنا في الأردن وأريد مساعدة في التسويق عبر WhatsApp.",
};

export const metadata = arMetadata({ title: D.title, description: D.description, path: D.path, enPath: D.enPath, fr: false });

export default function Page() {
  return <ArLanding d={D} />;
}
