import type { Metadata } from "next";
import LegalPage from "@/components/layout/LegalPage";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Aethelgard handles the details you share through the viewing request form.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="December 2026">
      <p>
        Aethelgard is a concept project. This policy describes how the viewing request form on this
        site handles your information.
      </p>

      <h2>What we collect</h2>
      <p>When you submit a viewing request, we receive:</p>
      <ul>
        <li>your name and email address</li>
        <li>your phone number and message, if you provide them</li>
        <li>the residence you are interested in</li>
        <li>your IP address, used only to limit repeated submissions</li>
      </ul>

      <h2>How we use it</h2>
      <p>
        Your details are used only to respond to your request and to send you a confirmation email.
        They are not sold or used for marketing.
      </p>

      <h2>Who processes it</h2>
      <p>
        Emails are delivered by Resend. Rate-limiting records are stored briefly by Upstash and expire
        automatically within minutes. The site is hosted on Vercel.
      </p>

      <h2>How long we keep it</h2>
      <p>
        Inquiry emails are kept only as long as needed to handle your request, and no longer than 12
        months.
      </p>

      <h2>Your rights</h2>
      <p>
        You can ask to see, correct or delete the information you sent us by writing to{" "}
        <a href={`mailto:${SITE.email}`}>{SITE.email}</a>. If you are in the EU or UK, you can also
        complain to your local data protection authority.
      </p>
    </LegalPage>
  );
}
