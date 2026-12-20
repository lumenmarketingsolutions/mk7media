import type { Metadata } from "next";
import { Inter_Tight, Geist_Mono } from "next/font/google";
import "./globals.css";
import { MetaPixel } from "@/components/site/pixel";
import { Analytics } from "@/components/site/analytics";
import { WhatsAppFloat } from "@/components/site/whatsapp-float";

const tight = Inter_Tight({ variable: "--font-tight", subsets: ["latin"] });
const mono = Geist_Mono({ variable: "--font-mono-face", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://mk7media.com"),
  title: {
    default: "MK7 Media | Digital Marketing Agency in Lebanon",
    template: "%s | MK7 Media",
  },
  description:
    "Digital marketing agency in Beirut, Lebanon: Meta and Google ads, Shopify stores, websites, WhatsApp automation and CRM for brands in Lebanon and the Gulf.",
  openGraph: {
    type: "website",
    siteName: "MK7 Media",
    images: ["/static/og-image.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark">
      <body className={`${tight.variable} ${mono.variable} antialiased`}>
        {children}
        <WhatsAppFloat />
        <MetaPixel />
        <Analytics />
      </body>
    </html>
  );
}
