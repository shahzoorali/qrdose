import type { Metadata } from "next";
import { InnerPage } from "@/components/site/InnerPage";
import { pageMetadata } from "@/components/site/metadata";

export const metadata: Metadata = pageMetadata({
  path: "/disclaimer",
  title: "QRDose card security and check-in limits",
  description: "Learn how to protect your QRDose card code, check a sign-in link and handle a check-in you don’t recognize.",
  noIndex: true,
});

export default function DisclaimerPage() {
  return (
    <InnerPage className="page-disclaimer">
      <div className="policy-intro">
        <p className="legal-status">Draft for review</p>
        <h1>Security disclaimer</h1>
        <p>A QRDose card lets someone record a check-in with a tap or scan. Keep your personal card and account details private.</p>
        <details>
          <summary>On this page</summary>
          <nav aria-label="Policy sections">
            <a href="#section-1">Protect your card</a>
            <a href="#section-2">Check before you sign in</a>
            <a href="#section-3">Unexpected check-ins</a>
            <a href="#section-4">Urgent concerns</a>
          </nav>
        </details>
      </div>
      <div className="policy-text">
        <section id="section-1"><h2>Protect your card</h2><p>Keep the card where you and anyone helping with your check-ins can recognize it. Avoid posting photos of your personal card code. Someone who sees a copy may be able to scan it.</p></section>
        <section id="section-2"><h2>Check before you sign in</h2><p>Look at the address your phone shows after a tap or scan. If you see an unfamiliar address or a sticker covering the printed code, stop and contact QRDose support before entering account information.</p></section>
        <section id="section-3"><h2>Unexpected check-ins</h2><p>If you see a check-in you do not recognize, check with the person who uses the card. Report a lost card or suspected misuse to support. Include the date and time of the unexpected activity, and keep passwords and photos of your code out of the email.</p></section>
        <section id="section-4"><h2>Urgent concerns</h2><p>QRDose check-ins and missed-dose alerts do not provide medical advice or emergency monitoring. If you believe someone needs immediate help, contact local emergency services directly.</p></section>
        <p>Contact <a href="mailto:support@qrdose.com">support@qrdose.com</a>.</p>
      </div>
    </InnerPage>
  );
}
