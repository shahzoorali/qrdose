import type { Metadata } from "next";
import Link from "next/link";
import { InnerPage } from "@/components/site/InnerPage";
import { pageMetadata } from "@/components/site/metadata";

export const metadata: Metadata = pageMetadata({
  path: "/faq",
  title: "QRDose FAQ | Card setup, reminders and family updates",
  description:
    "Learn how to tap or scan your QRDose card, schedule reminders, check your notification history and see what your family receives.",
});

export default function FaqPage() {
  return (
    <InnerPage className="page-faq">
      <section className="inside-cover" style={{ "--scene": "url(/site/afternoon-at-home.jpg)" } as React.CSSProperties}>
        <div><h1>Common questions</h1></div>
      </section>
      <div className="inside-content">
        <div className="faq-grid">
          <nav aria-label="Question topics">
            <a href="#card">Using your card</a>
            <a href="#family">Family updates</a>
            <a href="#plan">Plan and account</a>
          </nav>
          <div>
            <section id="card">
              <h2>Using your card</h2>
              <details open><summary>How do I check in?</summary><p>Tap your smartphone against your QRDose card or scan its QR code with your phone’s camera.</p></details>
              <details><summary>Can I look up my last check-in?</summary><p>Sign in to your QRDose account to view your notification history.</p></details>
              <details><summary>Can I set a reminder?</summary><p>Yes. You can schedule reminders for yourself and your contacts.</p></details>
            </section>
            <section id="family">
              <h2>Family updates</h2>
              <details><summary>What does my family receive?</summary><p>Your contacts receive your personal message by text or email, along with the time you tapped or scanned.</p></details>
              <details><summary>Do my contacts need an account?</summary><p>They can receive updates in their usual text messages or email without installing an app or signing up.</p></details>
              <details><summary>Who can see my dose history?</summary><p>You can share the dates and times of your check-ins with a doctor, nurse or caretaker you choose.</p></details>
              <details><summary>Can my care team receive missed-dose alerts?</summary><p>Yes. Choose which contacts to alert if you miss a scheduled check-in. You can give someone access to your dose history without sending them alerts.</p></details>
              <details><summary>How many people can I notify?</summary><p>You can add up to 10 contacts.</p></details>
            </section>
            <section id="plan">
              <h2>Plan and account</h2>
              <details><summary>How much does QRDose cost?</summary><p>The plan costs $5.99 per month and includes your card and unlimited notifications. <Link href="/pricing">View pricing</Link>.</p></details>
              <details><summary>What if I forgot my password?</summary><p>Open the <Link href="/forgot-password">password reset page</Link> to get started.</p></details>
            </section>
            <Link className="primary-link" href="/contact">Contact QRDose</Link>
          </div>
        </div>
      </div>
    </InnerPage>
  );
}
