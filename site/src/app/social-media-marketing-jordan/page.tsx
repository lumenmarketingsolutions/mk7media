import type { Metadata } from "next";
import { DubaiService } from "@/components/site/dubai-service";
import { JORDAN, JORDAN_AREA } from "@/lib/jordan";

const d = JORDAN["social-media-marketing-jordan"];

export const metadata: Metadata = {
  title: { absolute: d.title },
  description: d.description,
  alternates: { canonical: d.path, languages: { en: d.path, ar: `/ar${d.path}`, "x-default": d.path } },
};

export default function Page() {
  return <DubaiService d={d} area={JORDAN_AREA} />;
}
