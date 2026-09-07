import type { Metadata } from "next";
import { cinzel, plusJakartaSans } from "@/lib/fonts";
import SmoothScroll from "@/components/animations/SmoothScroll";
import CustomCursor from "@/components/animations/CustomCursor";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://aethelgard.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Aethelgard | Minimalist Architectural Sanctuaries",
    template: "%s | Aethelgard",
  },
  description:
    "Curated Nordic sanctuaries, coastal villas, and monolithic estates designed for generational permanence.",
  keywords: [
    "Luxury Real Estate Stockholm",
    "Scandinavian Architecture",
    "Architectural Villas",
    "Archipelago Estates",
    "Minimalist Homes",
  ],
  authors: [{ name: "Aethelgard Advisory" }],
  creator: "Aethelgard",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    title: "Aethelgard | Minimalist Architectural Sanctuaries",
    description:
      "Curated Nordic sanctuaries, coastal villas, and monolithic estates designed for generational permanence.",
    siteName: "Aethelgard",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aethelgard | Minimalist Architectural Sanctuaries",
    description:
      "Curated Nordic sanctuaries, coastal villas, and monolithic estates designed for generational permanence.",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: siteUrl,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${cinzel.variable} ${plusJakartaSans.variable}`}>
      <body className="bg-[#F7F6F2] text-[#222326] font-sans antialiased selection:bg-[#EFECE6]">
        <CustomCursor />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}