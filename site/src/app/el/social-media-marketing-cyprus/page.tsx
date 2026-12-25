import type { Metadata } from "next";
import { DubaiService } from "@/components/site/dubai-service";
import { CYPRUS_EL, CYPRUS_EL_AREA } from "@/lib/cyprus-el";

/* Greek version of /social-media-marketing-cyprus. Copy in lib/cyprus-el.json. */
const d = CYPRUS_EL["social-media-marketing-cyprus"];

export const metadata: Metadata = {
  title: { absolute: d.title },
  description: d.description,
  alternates: { canonical: d.path, languages: { en: "/social-media-marketing-cyprus", el: d.path, ru: "/ru/social-media-marketing-cyprus", "x-default": "/social-media-marketing-cyprus" } },
};

export default function Page() {
  return <DubaiService d={d} area={CYPRUS_EL_AREA} lang="el" enHref="/social-media-marketing-cyprus" />;
}
