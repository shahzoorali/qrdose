import type { Metadata } from "next";
import { PolicyPending } from "@/components/site/PolicyPending";
import { pageMetadata } from "@/components/site/metadata";

export const metadata: Metadata = pageMetadata({
  path: "/terms-of-service",
  title: "Terms of service | QRDose",
  description: "The QRDose terms of service.",
  noIndex: true,
});

export default function TermsOfServicePage() {
  return <PolicyPending title="Terms of Service" className="page-terms-of-service" />;
}
