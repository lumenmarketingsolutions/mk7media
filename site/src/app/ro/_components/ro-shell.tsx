import Link from "next/link";
import { Inter_Tight } from "next/font/google";
import { Shell } from "@/components/site/shell";

/* Romanian pages only. The site loads Inter Tight with the Latin subset; this adds Latin Extended for ș, ț, ă, â, î. */
const tightRo = Inter_Tight({ subsets: ["latin-ext"], variable: "--font-ro", display: "swap" });

export function RoShell({ enHref, children }: { enHref: string; children: React.ReactNode }) {
  return (
    <Shell>
      <style dangerouslySetInnerHTML={{ __html: ".ro-page{font-family:var(--font-ro),var(--font-tight),ui-sans-serif,system-ui,sans-serif}" }} />
      <div lang="ro" className={`ro-page ${tightRo.variable}`}>
        <div className="wrap relative">
          <Link
            href={enHref}
            hrefLang="en"
            lang="en"
            className="absolute top-24 right-5 z-10 rounded-full border border-line px-3 py-1 text-[13px] text-muted transition-colors hover:text-text sm:right-8 md:top-32"
          >
            English
          </Link>
        </div>
        {children}
      </div>
    </Shell>
  );
}
