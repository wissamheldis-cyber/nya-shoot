import type { Metadata, Viewport } from "next";
import { Syne, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SITE_CONFIG } from "@/data/site";
import { CookieBanner } from "@/components/CookieBanner";

const syne = Syne({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-syne",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#070707",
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
    "Portfolio officiel de NYA SHOOT (@nya.shoot), photographe & vidéaste basée à Paris. Pilates, Lifestyle, Sports, Mode, Mariage et Events — esthétique éditoriale, flash direct et lumière naturelle.",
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
      "Pilates, Lifestyle, Sports, Mode, Mariage & Events. Direction visuelle éditoriale et reportage sur-mesure à Paris.",
    images: [
      {
        url: "/images/mode/mode-01-metro-hoodie-noir.webp",
        width: 1170,
        height: 1526,
        alt: "NYA SHOOT — Portfolio Photographe & Vidéaste à Paris",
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
    <html
      lang="fr"
      className={`${syne.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[#070707] text-[#F7F6F3] antialiased selection:bg-[#F7F6F3] selection:text-[#070707]">
        {children}
        <CookieBanner />
      </body>
    </html>
  );
}
