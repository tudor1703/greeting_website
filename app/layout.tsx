import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import gift from "@/data/gift.json";
import { Providers } from "@/components/Providers";
import "./globals.css";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope" });
const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-cormorant" });

export const metadata: Metadata = {
  metadataBase: new URL("https://your-romantic-gift.vercel.app"),
  title: `${gift.recipient} — O surpriză pentru tine`,
  description: gift.subtitle,
  openGraph: {
    title: `${gift.recipient} — O surpriză pentru tine`,
    description: gift.subtitle,
    type: "website",
    locale: "ro_MD",
    images: [{ url: "/images/og-image.svg", width: 1200, height: 630, alt: `Pentru ${gift.recipient}` }]
  },
  twitter: { card: "summary_large_image", title: `${gift.recipient} — O surpriză pentru tine`, description: gift.subtitle, images: ["/images/og-image.svg"] },
  icons: { icon: "/icons/heart.svg" }
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#fff7ed" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ro" suppressHydrationWarning>
      <body className={`${manrope.variable} ${cormorant.variable}`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
