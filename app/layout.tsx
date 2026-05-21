import type { Metadata } from "next";
import { Hedvig_Letters_Serif, Hanken_Grotesk } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";
import { QuoteProvider } from "@/components/QuoteProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";

const hedvig = Hedvig_Letters_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-hedvig",
  display: "swap",
});

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-hanken",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(`https://${site.domain}`),
  title: {
    default: "Micromansions™ — Prefab Homes, Infinite Possibilities",
    template: "%s · Micromansions™",
  },
  description: site.description,
  keywords: [
    "prefab homes",
    "modular homes",
    "A-frame cabins",
    "Make in India prefab",
    "prefab home export",
    "glamping pods",
  ],
  openGraph: {
    title: "Micromansions™ — Prefab Homes, Infinite Possibilities",
    description: site.description,
    url: `https://${site.domain}`,
    siteName: "Micromansions",
    images: [{ url: "/img/gen-og.jpg", width: 1200, height: 675 }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Micromansions™ — Prefab Homes, Infinite Possibilities",
    description: site.description,
    images: ["/img/gen-og.jpg"],
  },
  icons: { icon: "/icon.svg" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${hedvig.variable} ${hanken.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <QuoteProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <WhatsAppFloat />
        </QuoteProvider>
      </body>
    </html>
  );
}
