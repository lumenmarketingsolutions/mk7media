import type { Metadata } from "next";
import { DubaiService } from "@/components/site/dubai-service";
import { IRAQ, IRAQ_AREA } from "@/lib/iraq";

const d = IRAQ["social-media-marketing-iraq"];

export const metadata: Metadata = {
  title: { absolute: d.title },
  description: d.description,
  alternates: { canonical: d.path, languages: { en: d.path, ar: `/ar${d.path}`, "x-default": d.path } },
};

export default function Page() {
  return <DubaiService d={d} area={IRAQ_AREA} />;
}
