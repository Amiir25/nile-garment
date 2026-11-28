import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { MobileBottomNav } from "@/components/layout/mobile-bottom-nav";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });

export const metadata: Metadata = {
  title: { default: "Abay Garment Manufacturing", template: "%s | Abay Garment Manufacturing" },
  description:
    "Ethiopian garment manufacturer in Addis Ababa supplying quality everyday garments to wholesale retailers.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable}`}>
      <body className="pb-[calc(4rem+env(safe-area-inset-bottom,0px))] lg:pb-0">
        <SiteHeader />
        <main className="min-h-screen pt-[calc(4rem+env(safe-area-inset-top,0px))] lg:pt-[76px]">
          {children}
        </main>
        <SiteFooter />
        <MobileBottomNav />
      </body>
    </html>
  );
}
