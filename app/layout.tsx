import type { Metadata } from "next";
import { Inter, Source_Serif_4 } from "next/font/google";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { TopBar } from "@/components/top-bar/TopBar";
import { MobileBottomBar } from "@/components/mobile-bottom-bar/MobileBottomBar";
import { Footer } from "@/components/layout/Footer";
import { siteConfig } from "@/lib/site-config";
import { localBusinessSchema } from "@/lib/schema";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-source-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${siteConfig.company.short} · Fliesenfachbetrieb seit 1948 · Hamm`,
  description: `${siteConfig.company.legal} — Beratung, Handel und Verlegung aus einer Hand. Drei Generationen Fliesenhandwerk in Hamm.`,
  keywords: [
    "Fliesenleger Hamm",
    "Fliesen Rotermund",
    "Badsanierung Hamm",
    "Naturstein Hamm",
    "Fliesenausstellung Hamm",
  ],
  openGraph: {
    title: `${siteConfig.company.short} · Hamm`,
    description: siteConfig.company.tagline,
    locale: "de_DE",
    type: "website",
  },
  /* Demo-Phase: nicht indexieren */
  robots: { index: false, follow: false },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="de" className={`${inter.variable} ${sourceSerif.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema()) }}
        />
      </head>
      <body className="antialiased">
        <SmoothScrollProvider>
          <TopBar />
          <main>{children}</main>
          <Footer />
          <MobileBottomBar />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
