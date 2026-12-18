import Link from "next/link";
import { InnerPage } from "./InnerPage";

// Placeholder until QRDose-specific policy text is approved.
export function PolicyPending({ title, className }: { title: string; className: string }) {
  return (
    <InnerPage className={className}>
      <div className="policy-intro">
        <p className="legal-status">Draft for review</p>
        <h1>{title}</h1>
      </div>
      <div className="policy-text">
        <section>
          <p>
            The QRDose {title.toLowerCase()} is being prepared. For questions in the meantime, email{" "}
            <a href="mailto:support@qrdose.com">support@qrdose.com</a> or read the{" "}
            <Link href="/disclaimer">security disclaimer</Link>.
          </p>
        </section>
      </div>
    </InnerPage>
  );
}
