import type { Metadata } from "next";
import LegalPage from "@/components/layout/LegalPage";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How the Aethelgard concept site handles your information.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="December 2026">
      <p>
        Aethelgard is a concept project. This policy describes how the viewing request form on this
        site handles your information.
      </p>

      <h2>The viewing request form</h2>
      <p>
        The form is a demonstration. When you submit it, what you entered is checked for errors and
        then discarded. Nothing is emailed, saved or shared, and no cookies are used to track you.
      </p>

      <h2>Hosting</h2>
      <p>
        The site is hosted on Vercel, which may keep standard server logs (such as IP addresses and
        request times) for security and reliability.
      </p>

      <h2>Questions</h2>
      <p>
        Questions about this policy can be sent to{" "}
        <a href={`mailto:${SITE.email}`}>{SITE.email}</a>. If this policy changes, for example
        because the form starts sending inquiries, this page will be updated first.
      </p>
    </LegalPage>
  );
}
