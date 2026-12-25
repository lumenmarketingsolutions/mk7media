import type { Metadata } from "next";
import { DubaiService } from "@/components/site/dubai-service";
import { CYPRUS_RU, CYPRUS_RU_AREA } from "@/lib/cyprus-ru";

/* Russian version of /social-media-marketing-cyprus. Copy in lib/cyprus-ru.json. */
const d = CYPRUS_RU["social-media-marketing-cyprus"];

export const metadata: Metadata = {
  title: { absolute: d.title },
  description: d.description,
  alternates: { canonical: d.path, languages: { en: "/social-media-marketing-cyprus", el: "/el/social-media-marketing-cyprus", ru: d.path, "x-default": "/social-media-marketing-cyprus" } },
};

export default function Page() {
  return <DubaiService d={d} area={CYPRUS_RU_AREA} lang="ru" enHref="/social-media-marketing-cyprus" />;
}
