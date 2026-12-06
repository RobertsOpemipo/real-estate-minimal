import type { Metadata } from "next";
import { cinzel, plusJakartaSans } from "@/lib/fonts";
import SmoothScroll from "@/components/animations/SmoothScroll";
import CustomCursor from "@/components/animations/CustomCursor";
import { SITE, SITE_URL } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE.title,
    template: "%s | Aethelgard",
  },
  description: SITE.description,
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
    url: "/",
    title: SITE.title,
    description: SITE.description,
    siteName: "Aethelgard",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.title,
    description: SITE.description,
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "/",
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