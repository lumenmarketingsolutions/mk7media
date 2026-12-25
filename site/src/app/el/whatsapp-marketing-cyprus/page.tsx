import type { Metadata } from "next";
import { DubaiService } from "@/components/site/dubai-service";
import { CYPRUS_EL, CYPRUS_EL_AREA } from "@/lib/cyprus-el";

/* Greek version of /whatsapp-marketing-cyprus. Copy in lib/cyprus-el.json. */
const d = CYPRUS_EL["whatsapp-marketing-cyprus"];

export const metadata: Metadata = {
  title: { absolute: d.title },
  description: d.description,
  alternates: { canonical: d.path, languages: { en: "/whatsapp-marketing-cyprus", el: d.path, ru: "/ru/whatsapp-marketing-cyprus", "x-default": "/whatsapp-marketing-cyprus" } },
};

export default function Page() {
  return <DubaiService d={d} area={CYPRUS_EL_AREA} lang="el" enHref="/whatsapp-marketing-cyprus" />;
}
