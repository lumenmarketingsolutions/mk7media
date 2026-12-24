import type { Metadata } from "next";
import { DubaiService } from "@/components/site/dubai-service";
import { UK, UK_AREA } from "@/lib/uk";

const d = UK["social-media-marketing-uk"];

export const metadata: Metadata = {
  title: { absolute: d.title },
  description: d.description,
  alternates: { canonical: d.path },
};

export default function Page() {
  return <DubaiService d={d} area={UK_AREA} />;
}
