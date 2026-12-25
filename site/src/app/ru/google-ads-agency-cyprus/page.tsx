import type { Metadata } from "next";
import { DubaiService } from "@/components/site/dubai-service";
import { CYPRUS_RU, CYPRUS_RU_AREA } from "@/lib/cyprus-ru";

/* Russian version of /google-ads-agency-cyprus. Copy in lib/cyprus-ru.json. */
const d = CYPRUS_RU["google-ads-agency-cyprus"];

export const metadata: Metadata = {
  title: { absolute: d.title },
  description: d.description,
  alternates: { canonical: d.path, languages: { en: "/google-ads-agency-cyprus", el: "/el/google-ads-agency-cyprus", ru: d.path, "x-default": "/google-ads-agency-cyprus" } },
};

export default function Page() {
  return <DubaiService d={d} area={CYPRUS_RU_AREA} lang="ru" enHref="/google-ads-agency-cyprus" />;
}
