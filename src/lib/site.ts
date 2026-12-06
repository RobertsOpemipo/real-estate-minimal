/**
 * Single source of truth for site-wide details.
 *
 * Aethelgard is a fictional brand built as a concept / portfolio project.
 * The contact details below are placeholders and are labelled as such in the footer.
 */

function resolveSiteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  return "http://localhost:3000";
}

export const SITE_URL = resolveSiteUrl();

export const SITE = {
  name: "Aethelgard",
  title: "Aethelgard | Minimalist Architectural Sanctuaries",
  description:
    "Curated Nordic sanctuaries, coastal villas, and monolithic estates designed for generational permanence.",
  email: "inquiries@aethelgard.example",
  phoneDisplay: "+46 (0) 8 410 920 00",
  phoneHref: "tel:+46841092000",
  studios: ["Östermalm, Stockholm", "Mayfair, London"],
  hours: "Monday – Friday / 09:00 – 19:00 CET",
} as const;

export const NAV_LINKS = [
  { name: "Residences", href: "#residences" },
  { name: "Architecture", href: "#architecture" },
  { name: "Amenities", href: "#amenities" },
  { name: "Inquiries", href: "#inquiries" },
] as const;
