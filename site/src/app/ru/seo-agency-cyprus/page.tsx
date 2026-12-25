import type { Metadata } from "next";
import { DubaiService } from "@/components/site/dubai-service";
import { CYPRUS_RU, CYPRUS_RU_AREA } from "@/lib/cyprus-ru";

/* Russian version of /seo-agency-cyprus. Copy in lib/cyprus-ru.json. */
const d = CYPRUS_RU["seo-agency-cyprus"];

export const metadata: Metadata = {
  title: { absolute: d.title },
  description: d.description,
  alternates: { canonical: d.path, languages: { en: "/seo-agency-cyprus", el: "/el/seo-agency-cyprus", ru: d.path, "x-default": "/seo-agency-cyprus" } },
};

export default function Page() {
  return <DubaiService d={d} area={CYPRUS_RU_AREA} lang="ru" enHref="/seo-agency-cyprus" />;
}
