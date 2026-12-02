import Link from "next/link";
import { IBM_Plex_Sans_Arabic } from "next/font/google";
import { Shell } from "@/components/site/shell";

/* Arabic pages only. The site font (Inter Tight) has no Arabic glyphs, so Arabic text uses IBM Plex Sans Arabic
   while Latin words (MK7 Media, Meta, Shopify...) keep Inter Tight. No fallback face, so Latin never falls into Arial. */
const plexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ar",
  display: "swap",
  adjustFontFallback: false,
});

/* Negative letter spacing breaks Arabic letter joining, and the tight Latin line heights clip Arabic marks. */
const AR_CSS = `
.ar-page{font-family:var(--font-ar),var(--font-tight),ui-sans-serif,system-ui,sans-serif}
.ar-page,.ar-page *{letter-spacing:0!important}
.ar-page .h-display{line-height:1.3}
.ar-page .h-section{line-height:1.35}
.ar-page .lede{line-height:1.85}
`;

export function ArShell({ enHref, children }: { enHref: string; children: React.ReactNode }) {
  return (
    <Shell>
      <style dangerouslySetInnerHTML={{ __html: AR_CSS }} />
      <div dir="rtl" lang="ar" className={`ar-page ${plexArabic.variable} text-right`}>
        <div className="wrap relative">
          <Link
            href={enHref}
            hrefLang="en"
            lang="en"
            dir="ltr"
            className="absolute top-24 left-5 z-10 rounded-full border border-line px-3 py-1 text-[13px] text-muted transition-colors hover:text-text sm:left-8 md:top-32"
          >
            English
          </Link>
        </div>
        {children}
      </div>
    </Shell>
  );
}
