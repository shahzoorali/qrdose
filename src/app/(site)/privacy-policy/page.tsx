import type { Metadata } from "next";
import { PolicyPending } from "@/components/site/PolicyPending";
import { pageMetadata } from "@/components/site/metadata";

export const metadata: Metadata = pageMetadata({
  path: "/privacy-policy",
  title: "Privacy policy | QRDose",
  description: "The QRDose privacy policy.",
  noIndex: true,
});

export default function PrivacyPolicyPage() {
  return <PolicyPending title="Privacy Policy" className="page-privacy-policy" />;
}
