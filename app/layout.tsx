import type { Metadata, Viewport } from "next";
import { Cinzel_Decorative, Cormorant_Garamond, Jost } from "next/font/google";
import { BRAND } from "@/lib/site";
import "./globals.css";

const deco = Cinzel_Decorative({ subsets: ["latin"], weight: ["400", "700"], variable: "--f-deco" });
const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500", "600"], style: ["normal", "italic"], variable: "--f-serif" });
const sans = Jost({ subsets: ["latin"], weight: ["300", "400", "500"], variable: "--f-sans" });

export const metadata: Metadata = {
  title: `${BRAND} — Digitising the bridal industry, one connection at a time`,
  description: "Valorae is building a connected digital ecosystem for Pakistan's bridal-wear industry, bringing brides, boutiques, designers and artisans together through technology and intelligent matching.",
  openGraph: { title: BRAND, description: "Digitising the bridal industry, one connection at a time.", type: "website" },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#3d1219" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${deco.variable} ${serif.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
