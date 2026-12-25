import type { Metadata } from "next";
import { DubaiService } from "@/components/site/dubai-service";
import { CYPRUS_RU, CYPRUS_RU_AREA } from "@/lib/cyprus-ru";

/* Russian version of /whatsapp-marketing-cyprus. Copy in lib/cyprus-ru.json. */
const d = CYPRUS_RU["whatsapp-marketing-cyprus"];

export const metadata: Metadata = {
  title: { absolute: d.title },
  description: d.description,
  alternates: { canonical: d.path, languages: { en: "/whatsapp-marketing-cyprus", el: "/el/whatsapp-marketing-cyprus", ru: d.path, "x-default": "/whatsapp-marketing-cyprus" } },
};

export default function Page() {
  return <DubaiService d={d} area={CYPRUS_RU_AREA} lang="ru" enHref="/whatsapp-marketing-cyprus" />;
}
