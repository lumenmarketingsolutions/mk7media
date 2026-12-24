import { ArLanding, arMetadata, type ArLandingData } from "../_components/ar-landing";
import AR from "@/lib/qatar-ar.json";

/* Arabic version of /whatsapp-marketing-qatar. Content in lib/qatar-ar.json (Haiku translation of lib/qatar.ts, 2026-12-24). No Qatar office: remote from Beirut. */

const D = {
  ...(AR["whatsapp-marketing-qatar"] as unknown as ArLandingData & { title: string; description: string }),
};

export const metadata = arMetadata({ title: D.title, description: D.description, path: D.path, enPath: D.enPath, fr: false });

export default function Page() {
  return <ArLanding d={D} />;
}
