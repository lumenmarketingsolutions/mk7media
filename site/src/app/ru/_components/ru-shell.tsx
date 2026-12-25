import Link from "next/link";
import { Inter_Tight } from "next/font/google";
import { Shell } from "@/components/site/shell";

/* Russian pages only. The site loads Inter Tight with the Latin subset; this adds its Cyrillic glyphs. */
const tightRu = Inter_Tight({ subsets: ["cyrillic"], variable: "--font-ru", display: "swap" });

export function RuShell({ enHref, children }: { enHref: string; children: React.ReactNode }) {
  return (
    <Shell>
      <style dangerouslySetInnerHTML={{ __html: ".ru-page{font-family:var(--font-ru),var(--font-tight),ui-sans-serif,system-ui,sans-serif}" }} />
      <div lang="ru" className={`ru-page ${tightRu.variable}`}>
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
