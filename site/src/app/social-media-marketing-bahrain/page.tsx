import type { Metadata } from "next";
import { DubaiService } from "@/components/site/dubai-service";
import { BAHRAIN, BAHRAIN_AREA } from "@/lib/bahrain";

const d = BAHRAIN["social-media-marketing-bahrain"];

export const metadata: Metadata = {
  title: { absolute: d.title },
  description: d.description,
  alternates: { canonical: d.path, languages: { en: d.path, ar: `/ar${d.path}`, "x-default": d.path } },
};

export default function Page() {
  return <DubaiService d={d} area={BAHRAIN_AREA} />;
}
