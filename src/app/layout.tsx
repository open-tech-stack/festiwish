import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { Starfield } from "@/components/animations/starfield";
import { IdentityPrompt } from "@/features/identity/identity-prompt";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });

function siteUrl() {
  const host = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;
  return host ? `https://${host}` : "http://localhost:3000";
}

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: {
    default: "FestiWish — Cartes de vœux Noël & Nouvel An",
    template: "%s · FestiWish",
  },
  description: "Crée une surprise, personnalise tes vœux et répands la magie des fêtes.",
  icons: { icon: "/favicon.ico" },
  openGraph: {
    type: "website",
    siteName: "FestiWish",
    locale: "fr_FR",
    title: "FestiWish — Cartes de vœux Noël & Nouvel An",
    description: "Crée une surprise, personnalise tes vœux et répands la magie des fêtes.",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#050b1f",
  viewportFit: "cover",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${inter.variable} ${playfair.variable} dark`}>
      <body className="font-sans antialiased">
        <Starfield />
        {children}
        <IdentityPrompt />
        <Toaster />
      </body>
    </html>
  );
}
