import type { Metadata } from "next";
import Link from "next/link";
import { InnerPage } from "@/components/site/InnerPage";

export const metadata: Metadata = {
  title: "Page not found · QRDose",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <InnerPage>
      <section className="inside-content">
        <h1>Page not found</h1>
        <p>This QRDose link may be out of date.</p>
        <Link className="primary-link" href="/">Back to home</Link>
      </section>
    </InnerPage>
  );
}
