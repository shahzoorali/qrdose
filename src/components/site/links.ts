export type SiteLink = { href: string; label: string };
export type LinkGroup = { title: string; links: SiteLink[] };

// Legal pages are left out until QRDose-specific policies are approved.
export const footerGroups: LinkGroup[] = [
  {
    title: "The card",
    links: [
      { href: "/#story-title", label: "How it works" },
      { href: "/pricing", label: "Pricing" },
    ],
  },
  {
    title: "Check-ins",
    links: [
      { href: "/#recipient-title", label: "Sample check-in" },
      { href: "/#care-title", label: "Missed-dose alerts" },
    ],
  },
  {
    title: "Account & support",
    links: [
      { href: "/login", label: "Sign in" },
      { href: "/signup", label: "Create an account" },
      { href: "/faq", label: "Common questions" },
      { href: "/contact", label: "Contact QRDose" },
    ],
  },
];

export const menuGroups: LinkGroup[] = footerGroups.map((g, i) =>
  i === 0 ? { ...g, links: [{ href: "/", label: "Home" }, ...g.links] } : g,
);
