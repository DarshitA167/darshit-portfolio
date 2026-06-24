import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Outfit } from "next/font/google";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { CursorSignal } from "@/components/motion/CursorSignal";
import { Analytics } from "@vercel/analytics/react";
import "../styles/globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-display" });

export const metadata: Metadata = {
  title: "Darshit Ayar | Cybersecurity Engineer",
  description:
    "Cybersecurity Engineer, AI Builder, Founder & President of Chakra Cyber Club. Explore projects including TrustGrid, Chakra X, and security research.",
  keywords: [
    "Cybersecurity",
    "Penetration Testing",
    "Application Security",
    "AI Security",
    "TrustGrid",
    "Chakra X",
    "Cybersecurity Engineer",
    "Darshit Ayar"
  ],
  authors: [{ name: "Darshit Ayar" }],
  openGraph: {
    title: "Darshit Ayar",
    description: "Explore projects, leadership experience, cybersecurity work, and technical achievements.",
    url: "https://darshitayar.vercel.app",
    siteName: "Darshit Ayar Portfolio",
    images: [
      {
        url: "https://darshitayar.vercel.app/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "Darshit Ayar | Cybersecurity Engineer",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Darshit Ayar",
    description: "Explore projects, leadership experience, cybersecurity work, and technical achievements.",
    images: ["https://darshitayar.vercel.app/images/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} ${outfit.variable} dark`}
    >
      <body className="font-sans antialiased">
        <CursorSignal />
        <SmoothScroll>{children}</SmoothScroll>
        <Analytics />
      </body>
    </html>
  );
}
