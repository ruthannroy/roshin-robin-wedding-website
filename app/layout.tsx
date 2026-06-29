import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Great_Vibes, Manrope } from "next/font/google";
import { weddingConfig } from "./wedding-config";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  variable: "--font-great-vibes",
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://roshin-robin-wedding.vercel.app"),
  title: `${weddingConfig.shortNames} | Wedding Invitation`,
  description: `Join us as ${weddingConfig.bride} and ${weddingConfig.groom} celebrate the holy sacrament of marriage on ${weddingConfig.date}.`,
  applicationName: `${weddingConfig.shortNames} Wedding`,
  alternates: { canonical: "/" },
  authors: [{ name: weddingConfig.shortNames }],
  creator: weddingConfig.shortNames,
  publisher: weddingConfig.shortNames,
  category: "Wedding",
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" }],
  },
  appleWebApp: { capable: true, statusBarStyle: "black-translucent", title: "R & R" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: `${weddingConfig.shortNames} Wedding`,
    title: `${weddingConfig.shortNames} are getting married`,
    description: `${weddingConfig.date} · ${weddingConfig.time} · ${weddingConfig.locality}`,
    images: [{ url: "/images/og-wedding.jpg", width: 1200, height: 630, alt: weddingConfig.shortNames }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${weddingConfig.shortNames} are getting married`,
    description: `${weddingConfig.date} · ${weddingConfig.locality}`,
    images: ["/images/og-wedding.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#173b32",
  colorScheme: "light",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${manrope.variable} ${greatVibes.variable}`}>
      <body>{children}</body>
    </html>
  );
}
