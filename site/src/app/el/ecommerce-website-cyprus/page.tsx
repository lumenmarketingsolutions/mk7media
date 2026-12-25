import type { Metadata } from "next";
import { DubaiService } from "@/components/site/dubai-service";
import { CYPRUS_EL, CYPRUS_EL_AREA } from "@/lib/cyprus-el";

/* Greek version of /ecommerce-website-cyprus. Copy in lib/cyprus-el.json. */
const d = CYPRUS_EL["ecommerce-website-cyprus"];

export const metadata: Metadata = {
  title: { absolute: d.title },
  description: d.description,
  alternates: { canonical: d.path, languages: { en: "/ecommerce-website-cyprus", el: d.path, ru: "/ru/ecommerce-website-cyprus", "x-default": "/ecommerce-website-cyprus" } },
};

export default function Page() {
  return <DubaiService d={d} area={CYPRUS_EL_AREA} lang="el" enHref="/ecommerce-website-cyprus" />;
}
