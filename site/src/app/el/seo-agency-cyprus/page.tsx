import type { Metadata } from "next";
import { DubaiService } from "@/components/site/dubai-service";
import { CYPRUS_EL, CYPRUS_EL_AREA } from "@/lib/cyprus-el";

/* Greek version of /seo-agency-cyprus. Copy in lib/cyprus-el.json. */
const d = CYPRUS_EL["seo-agency-cyprus"];

export const metadata: Metadata = {
  title: { absolute: d.title },
  description: d.description,
  alternates: { canonical: d.path, languages: { en: "/seo-agency-cyprus", el: d.path, ru: "/ru/seo-agency-cyprus", "x-default": "/seo-agency-cyprus" } },
};

export default function Page() {
  return <DubaiService d={d} area={CYPRUS_EL_AREA} lang="el" enHref="/seo-agency-cyprus" />;
}
