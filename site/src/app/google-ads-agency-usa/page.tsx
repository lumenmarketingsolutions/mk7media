import type { Metadata } from "next";
import { DubaiService } from "@/components/site/dubai-service";
import { USA, USA_AREA } from "@/lib/usa";

const d = USA["google-ads-agency-usa"];

export const metadata: Metadata = {
  title: { absolute: d.title },
  description: d.description,
  alternates: { canonical: d.path },
};

export default function Page() {
  return <DubaiService d={d} area={USA_AREA} />;
}
