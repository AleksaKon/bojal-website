import type React from "react";
import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import Header from "@/components/header";
import Footer from "@/components/footer";

const _geist = Geist({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Бојал - Продавница за боја",
  description: "Бојал - Продавница за боја и материјали во Македонска Каменица",
  generator: "v0.app",

  keywords: [
    "боја",
    "железарија",
    "алати",
    "материјали",
    "Македонска Каменица",
  ],
  icons: {
    icon: "/icon.png", // 512×512
    apple: "/apple-icon.png", // 180×180
    shortcut: "/icon.png",
  },
  manifest: "/manifest.json",
  themeColor: "#000000",
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Бојал",
    title: "Бојал – Продавница за боја",
    description:
      "Квалитетни бои и материјали за дом и градежништво. Посетете нѐ во Македонска Каменица.",
    images: [
      {
        url: "/opengraph-image.png", // 1200×630
        width: 1200,
        height: 630,
        alt: "Бојал – лого и производи",
      },
    ],
    locale: "mk_MK",
  },
  twitter: {
    card: "summary_large_image",
    title: "Бојал – Продавница за боја",
    description:
      "Квалитетни бои и материјали по одлични цени. Посетете нѐ во Македонска Каменица.",
    images: ["/twitter-image.png"], // can reuse the OG image
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="mk">
      <body className={`font-sans antialiased bg-background text-foreground`}>
        <Header />
        {children}
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
