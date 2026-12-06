import type { Metadata } from "next";
import LegalPage from "@/components/layout/LegalPage";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms for using the Aethelgard concept site.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Use" updated="December 2026">
      <p>
        Aethelgard is a fictional brand created as a design and development concept. The residences,
        prices, floor plans and contact details on this site are illustrative and are not offers for
        sale.
      </p>

      <h2>Images</h2>
      <p>
        Photography is sourced from Unsplash and used under the Unsplash License. Images do not depict
        the fictional properties described.
      </p>

      <h2>No warranty</h2>
      <p>
        The site is provided as is. Nothing on it is financial, legal or property advice.
      </p>
    </LegalPage>
  );
}
