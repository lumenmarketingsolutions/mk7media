import type { Metadata } from "next";
import { DubaiService } from "@/components/site/dubai-service";
import { CYPRUS, CYPRUS_AREA } from "@/lib/cyprus";

const d = CYPRUS["social-media-marketing-cyprus"];

export const metadata: Metadata = {
  title: { absolute: d.title },
  description: d.description,
  alternates: { canonical: d.path, languages: { en: d.path, el: `/el${d.path}`, ru: `/ru${d.path}`, "x-default": d.path } },
};

export default function Page() {
  return <DubaiService d={d} area={CYPRUS_AREA} />;
}
