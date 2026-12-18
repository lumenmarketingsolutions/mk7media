import Link from "next/link";
import { Shell } from "@/components/site/shell";

/* French pages only: same layout as English, with lang="fr" and a link back to English. */
export function FrShell({ enHref, children }: { enHref: string; children: React.ReactNode }) {
  return (
    <Shell>
      <div lang="fr">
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
