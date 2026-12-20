"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { SITE } from "@/lib/site";

/* Floating WhatsApp button on every page. The pre-filled message names the page the visitor came from,
   so each chat shows which page sold. */

function pageName() {
  return document.title.split(/ \| |: /)[0].trim();
}

function message(path: string, name: string) {
  if (path.startsWith("/ar")) return `مرحبا MK7، أنا على صفحة "${name}" (mk7media.com${path}) وأريد معرفة المزيد.`;
  if (path.startsWith("/fr")) return `Bonjour MK7, je suis sur la page "${name}" (mk7media.com${path}) et j'aimerais en savoir plus.`;
  if (path === "/") return "Hi MK7, I found you on mk7media.com and I'd like to know more.";
  return `Hi MK7, I'm on your "${name}" page (mk7media.com${path}) and I'd like to know more.`;
}

export function WhatsAppFloat() {
  const path = usePathname() || "/";
  const [href, setHref] = useState(`https://wa.me/${SITE.whatsapp}`);
  useEffect(() => {
    setHref(`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message(path, pageName()))}`);
  }, [path]);
  const label = path.startsWith("/ar") ? "تواصل معنا على واتساب" : path.startsWith("/fr") ? "Écrivez-nous sur WhatsApp" : "Chat with us on WhatsApp";
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener"
      data-cta="float"
      aria-label={label}
      title={label}
      className="fixed right-4 bottom-4 z-50 flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_rgba(0,0,0,0.45)] transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white md:right-6 md:bottom-6"
    >
      <svg viewBox="0 0 32 32" aria-hidden="true" className="size-7 fill-current">
        <path d="M16.003 3C8.82 3 3 8.82 3 16c0 2.29.6 4.53 1.74 6.5L3 29l6.68-1.75A12.94 12.94 0 0 0 16.003 29C23.18 29 29 23.18 29 16S23.18 3 16.003 3Zm0 23.67c-2 0-3.96-.54-5.67-1.56l-.4-.24-3.97 1.04 1.06-3.87-.26-.4A10.62 10.62 0 0 1 5.33 16c0-5.88 4.79-10.67 10.67-10.67S26.67 10.12 26.67 16 21.88 26.67 16.003 26.67Zm5.85-7.98c-.32-.16-1.9-.94-2.2-1.04-.3-.11-.51-.16-.73.16-.21.32-.83 1.04-1.02 1.26-.19.21-.38.24-.7.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.9-1.78-2.22-.19-.32-.02-.49.14-.65.14-.14.32-.38.48-.56.16-.19.21-.32.32-.54.11-.21.05-.4-.03-.56-.08-.16-.73-1.75-1-2.4-.26-.63-.53-.54-.73-.55h-.62c-.21 0-.56.08-.86.4-.3.32-1.13 1.1-1.13 2.69s1.16 3.12 1.32 3.33c.16.21 2.28 3.48 5.52 4.88.77.33 1.37.53 1.84.68.77.25 1.48.21 2.03.13.62-.09 1.9-.78 2.17-1.53.27-.75.27-1.4.19-1.53-.08-.13-.29-.21-.62-.37Z" />
      </svg>
    </a>
  );
}
