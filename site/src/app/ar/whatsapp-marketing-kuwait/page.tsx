import { ArLanding, arMetadata, type ArLandingData } from "../_components/ar-landing";
import AR from "@/lib/kuwait-ar.json";

/* Arabic version of /whatsapp-marketing-kuwait. Content in lib/kuwait-ar.json (Haiku translation of lib/kuwait.ts, 2026-12-24). No Kuwait office: remote from Beirut. */

const D = {
  ...(AR["whatsapp-marketing-kuwait"] as unknown as ArLandingData & { title: string; description: string }),
};

export const metadata = arMetadata({ title: D.title, description: D.description, path: D.path, enPath: D.enPath, fr: false });

export default function Page() {
  return <ArLanding d={D} />;
}
