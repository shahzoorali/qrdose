/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import { InnerPage } from "@/components/site/InnerPage";
import { pageMetadata } from "@/components/site/metadata";

export const metadata: Metadata = pageMetadata({
  path: "/pricing",
  title: "QRDose pricing | Medication check-ins for $5.99 a month",
  description:
    "The $5.99 monthly plan includes a personalized QRDose card, scheduled reminders and unlimited check-ins by text or email for up to 10 contacts.",
});

export default function PricingPage() {
  return (
    <InnerPage className="page-pricing">
      <section className="price-cover">
        <div className="price-copy">
          <h1>QRDose pricing</h1>
          <p className="price">$5.99 <span>per month</span></p>
          <p>Your plan includes a personalized QRDose card and the messages it sends when you check in.</p>
          <div className="actions"><Link className="primary-link" href="/signup">Set up your card</Link></div>
          <Link href="/contact">Ask a pricing question</Link>
        </div>
        <div className="photo"><img src="/site/card-at-home.jpg" alt="The QRDose card beside a coffee cup." /></div>
      </section>
      <section className="inclusions" id="whats-included" aria-labelledby="included-title">
        <h2 id="included-title">What’s included</h2>
        <dl className="feature-cards">
          <div><dt>Family check-ins</dt><dd>Send unlimited check-in updates by text or email to up to 10 contacts.</dd></div>
          <div><dt>Scheduled reminders</dt><dd>Choose when you or your contacts receive a reminder.</dd></div>
          <div><dt>Missed-dose alerts</dt><dd>Choose who gets an alert if you miss a scheduled check-in.</dd></div>
          <div><dt>Dose history</dt><dd>Share your check-in history with your doctor, nurse or caretaker.</dd></div>
        </dl>
      </section>
    </InnerPage>
  );
}
