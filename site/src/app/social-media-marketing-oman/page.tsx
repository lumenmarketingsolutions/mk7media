import type { Metadata } from "next";
import { DubaiService } from "@/components/site/dubai-service";
import { OMAN, OMAN_AREA } from "@/lib/oman";

const d = OMAN["social-media-marketing-oman"];

export const metadata: Metadata = {
  title: { absolute: d.title },
  description: d.description,
  alternates: { canonical: d.path, languages: { en: d.path, ar: `/ar${d.path}`, "x-default": d.path } },
};

export default function Page() {
  return <DubaiService d={d} area={OMAN_AREA} />;
}
