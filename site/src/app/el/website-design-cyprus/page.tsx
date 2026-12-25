import type { Metadata } from "next";
import { DubaiService } from "@/components/site/dubai-service";
import { CYPRUS_EL, CYPRUS_EL_AREA } from "@/lib/cyprus-el";

/* Greek version of /website-design-cyprus. Copy in lib/cyprus-el.json. */
const d = CYPRUS_EL["website-design-cyprus"];

export const metadata: Metadata = {
  title: { absolute: d.title },
  description: d.description,
  alternates: { canonical: d.path, languages: { en: "/website-design-cyprus", el: d.path, ru: "/ru/website-design-cyprus", "x-default": "/website-design-cyprus" } },
};

export default function Page() {
  return <DubaiService d={d} area={CYPRUS_EL_AREA} lang="el" enHref="/website-design-cyprus" />;
}
