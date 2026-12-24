import type { Metadata } from "next";
import { DubaiService } from "@/components/site/dubai-service";
import { KUWAIT, KUWAIT_AREA } from "@/lib/kuwait";

const d = KUWAIT["social-media-marketing-kuwait"];

export const metadata: Metadata = {
  title: { absolute: d.title },
  description: d.description,
  alternates: { canonical: d.path, languages: { en: d.path, ar: `/ar${d.path}`, "x-default": d.path } },
};

export default function Page() {
  return <DubaiService d={d} area={KUWAIT_AREA} />;
}
