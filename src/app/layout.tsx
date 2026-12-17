import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { Starfield } from "@/components/animations/starfield";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { IdentityGate } from "@/features/identity/identity-gate";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });

export const metadata: Metadata = {
  title: {
    default: "FestiWish — Cartes de vœux Noël & Nouvel An",
    template: "%s · FestiWish",
  },
  description: "Crée une surprise, personnalise tes vœux et répands la magie des fêtes.",
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${inter.variable} ${playfair.variable} dark`}>
      <body className="font-sans antialiased">
        <Starfield />
        <div className="relative z-10 flex min-h-dvh flex-col">
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
        <IdentityGate />
        <Toaster />
      </body>
    </html>
  );
}