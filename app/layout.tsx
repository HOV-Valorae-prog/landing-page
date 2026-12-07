import type { Metadata, Viewport } from "next";
import { Cinzel_Decorative, Cormorant_Garamond, Jost } from "next/font/google";
import { BRAND } from "@/lib/site";
import "./globals.css";

const deco = Cinzel_Decorative({ subsets: ["latin"], weight: ["400", "700"], variable: "--f-deco" });
const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500", "600"], style: ["normal", "italic"], variable: "--f-serif" });
const sans = Jost({ subsets: ["latin"], weight: ["300", "400", "500"], variable: "--f-sans" });

export const metadata: Metadata = {
  title: `${BRAND} — bridal styling for the bride you already are`,
  description: "Personal bridal styling for Pakistani brides: the silhouettes, colours, fabrics and jewellery that make you glow, for every event from Mehndi to Walima.",
  openGraph: { title: BRAND, description: "Bridal styling for the bride you already are.", type: "website" },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#3d1219" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${deco.variable} ${serif.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
