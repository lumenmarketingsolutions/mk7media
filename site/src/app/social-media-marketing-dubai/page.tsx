import type { Metadata } from "next";
import { DubaiService } from "@/components/site/dubai-service";
import { DUBAI } from "@/lib/dubai";

const d = DUBAI["social-media-marketing-dubai"];

export const metadata: Metadata = {
  title: { absolute: d.title },
  description: d.description,
  alternates: { canonical: d.path, languages: { en: d.path, ar: `/ar${d.path}`, "x-default": d.path } },
};

export default function Page() {
  return <DubaiService d={d} />;
}
