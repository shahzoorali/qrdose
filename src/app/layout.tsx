import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.qrdose.com"),
  title: "QRDose | Medication check-ins for families",
  description:
    "Tap or scan your QRDose card to let family know you took your medication. They can receive your check-in by text or email.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
