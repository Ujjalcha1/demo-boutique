import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "Maison Elara Boutique Shop",
  description:
    "A premium boutique shop for bridal couture, ethnic wear, designer sarees, western outfits, luxury accessories, handbags, jewelry, and personal shopping appointments.",
  keywords: [
    "boutique",
    "boutique shop",
    "bridal styling",
    "designer sarees",
    "luxury fashion",
    "personal shopping"
  ],
  openGraph: {
    title: "Maison Elara Boutique Shop",
    description:
      "Luxury boutique collections, cinematic fashion storytelling, and private shopping appointments.",
    url: "https://maisonelara.example.com",
    siteName: "Maison Elara",
    images: [
      {
        url: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1600&q=90",
        width: 1600,
        height: 1067,
        alt: "Luxury fashion editorial"
      }
    ],
    locale: "en_US",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Maison Elara Boutique Shop",
    description: "Luxury boutique collections and private shopping appointments.",
    images: [
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1600&q=90"
    ]
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
