import type { Metadata, Viewport } from "next";
import { Inter, DM_Sans } from "next/font/google";
import "./globals.css";
import { SITE_CONFIG } from "@/data/site";
import { CookieBanner } from "@/components/CookieBanner";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-inter",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-display",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#F8F7F4",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: "NYA SHOOT — Photographe & Vidéaste à Paris",
    template: "%s · NYA SHOOT",
  },
  description:
    "Portfolio de NYA SHOOT (@nya.shoot), photographe & vidéaste basée à Paris. Pilates, Lifestyle, Sports, Mode, Mariage et Events.",
  keywords: [
    "NYA SHOOT",
    "photographe Paris",
    "vidéaste Paris",
    "photographe mariage Paris",
    "photographe pilates studio",
    "photographe sport boxe",
    "photographe mode éditorial",
    "photographe événementiel Paris",
    "nya.shoot",
  ],
  authors: [{ name: "NYA SHOOT" }],
  creator: "NYA SHOOT",
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: SITE_CONFIG.siteUrl,
    siteName: "NYA SHOOT",
    title: "NYA SHOOT — Photographe & Vidéaste à Paris",
    description:
      "Portfolio photographique à Paris — Mode, Mariage, Pilates, Lifestyle, Sports & Events.",
    images: [
      {
        url: "/images/mode/mode-01-metro-hoodie-noir.webp",
        width: 1156,
        height: 1526,
        alt: "NYA SHOOT — Portfolio Photographe à Paris",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "NYA SHOOT — Photographe & Vidéaste à Paris",
    description:
      "Portfolio officiel de NYA SHOOT (@nya.shoot). Pilates, Lifestyle, Sports, Mode, Mariage & Events.",
    images: ["/images/mode/mode-01-metro-hoodie-noir.webp"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${inter.variable} ${dmSans.variable}`}>
      <body className="min-h-screen bg-[#F8F7F4] text-[#141413] antialiased selection:bg-[#141413] selection:text-[#F8F7F4]">
        {children}
        <CookieBanner />
      </body>
    </html>
  );
}
