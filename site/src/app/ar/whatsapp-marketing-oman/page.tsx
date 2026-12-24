import { ArLanding, arMetadata, type ArLandingData } from "../_components/ar-landing";
import AR from "@/lib/oman-ar.json";

/* Arabic version of /whatsapp-marketing-oman. Content in lib/oman-ar.json (Haiku translation of lib/oman.ts, 2026-12-24). No Oman office: remote from Beirut. */

const D = {
  ...(AR["whatsapp-marketing-oman"] as unknown as ArLandingData & { title: string; description: string }),
  waText: "مرحبا MK7، أنا في عُمان وأريد مساعدة في التسويق عبر WhatsApp.",
};

export const metadata = arMetadata({ title: D.title, description: D.description, path: D.path, enPath: D.enPath, fr: false });

export default function Page() {
  return <ArLanding d={D} />;
}
