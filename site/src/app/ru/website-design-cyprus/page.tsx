import type { Metadata } from "next";
import { DubaiService } from "@/components/site/dubai-service";
import { CYPRUS_RU, CYPRUS_RU_AREA } from "@/lib/cyprus-ru";

/* Russian version of /website-design-cyprus. Copy in lib/cyprus-ru.json. */
const d = CYPRUS_RU["website-design-cyprus"];

export const metadata: Metadata = {
  title: { absolute: d.title },
  description: d.description,
  alternates: { canonical: d.path, languages: { en: "/website-design-cyprus", el: "/el/website-design-cyprus", ru: d.path, "x-default": "/website-design-cyprus" } },
};

export default function Page() {
  return <DubaiService d={d} area={CYPRUS_RU_AREA} lang="ru" enHref="/website-design-cyprus" />;
}
