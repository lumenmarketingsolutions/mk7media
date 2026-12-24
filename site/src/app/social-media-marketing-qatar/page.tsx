import type { Metadata } from "next";
import { DubaiService } from "@/components/site/dubai-service";
import { QATAR, QATAR_AREA } from "@/lib/qatar";

const d = QATAR["social-media-marketing-qatar"];

export const metadata: Metadata = {
  title: { absolute: d.title },
  description: d.description,
  alternates: { canonical: d.path, languages: { en: d.path, ar: `/ar${d.path}`, "x-default": d.path } },
};

export default function Page() {
  return <DubaiService d={d} area={QATAR_AREA} />;
}
