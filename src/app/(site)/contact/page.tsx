import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/site/ContactForm";
import { InnerPage } from "@/components/site/InnerPage";
import { pageMetadata } from "@/components/site/metadata";

export const metadata: Metadata = pageMetadata({
  path: "/contact",
  title: "Contact QRDose | Card and account support",
  description:
    "Get help with your QRDose card, account or check-in messages. Use the contact form to start an email to the QRDose support team.",
});

export default function ContactPage() {
  return (
    <InnerPage className="page-contact">
      <section className="inside-cover" style={{ "--scene": "url(/site/family-check-in.jpg)" } as React.CSSProperties}>
        <div>
          <h1>Contact QRDose</h1>
          <p>Get help with your card, your account or a check-in message.</p>
        </div>
      </section>
      <section className="inside-content contact-support" aria-labelledby="support-title">
        <div>
          <h2 id="support-title">Email QRDose support</h2>
          <p>Describe the issue below, then send the draft from your email app.</p>
          <a href="mailto:support@qrdose.com">support@qrdose.com</a>
          <p><Link href="/forgot-password">Reset your password</Link></p>
        </div>
        <ContactForm />
      </section>
    </InnerPage>
  );
}
