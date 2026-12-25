import type { Metadata } from "next";
import { DubaiService } from "@/components/site/dubai-service";
import { CYPRUS_RU, CYPRUS_RU_AREA } from "@/lib/cyprus-ru";

/* Russian version of /ecommerce-website-cyprus. Copy in lib/cyprus-ru.json. */
const d = CYPRUS_RU["ecommerce-website-cyprus"];

export const metadata: Metadata = {
  title: { absolute: d.title },
  description: d.description,
  alternates: { canonical: d.path, languages: { en: "/ecommerce-website-cyprus", el: "/el/ecommerce-website-cyprus", ru: d.path, "x-default": "/ecommerce-website-cyprus" } },
};

export default function Page() {
  return <DubaiService d={d} area={CYPRUS_RU_AREA} lang="ru" enHref="/ecommerce-website-cyprus" />;
}
