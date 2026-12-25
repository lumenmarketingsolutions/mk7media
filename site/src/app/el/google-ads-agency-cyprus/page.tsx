import type { Metadata } from "next";
import { DubaiService } from "@/components/site/dubai-service";
import { CYPRUS_EL, CYPRUS_EL_AREA } from "@/lib/cyprus-el";

/* Greek version of /google-ads-agency-cyprus. Copy in lib/cyprus-el.json. */
const d = CYPRUS_EL["google-ads-agency-cyprus"];

export const metadata: Metadata = {
  title: { absolute: d.title },
  description: d.description,
  alternates: { canonical: d.path, languages: { en: "/google-ads-agency-cyprus", el: d.path, ru: "/ru/google-ads-agency-cyprus", "x-default": "/google-ads-agency-cyprus" } },
};

export default function Page() {
  return <DubaiService d={d} area={CYPRUS_EL_AREA} lang="el" enHref="/google-ads-agency-cyprus" />;
}
