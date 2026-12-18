import type { Metadata } from "next";

const OG_IMAGE = {
  url: "/site/card-by-medication.jpg",
  width: 1900,
  height: 760,
  alt: "QRDose card beside a medication bottle.",
};

export function pageMetadata({
  path,
  title,
  description,
  noIndex = false,
}: {
  path: string;
  title: string;
  description: string;
  noIndex?: boolean;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    robots: noIndex ? { index: false, follow: true } : undefined,
    openGraph: { type: "website", siteName: "QRDose", url: path, title, description, images: [OG_IMAGE] },
    twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE] },
  };
}
