import Link from "next/link";
import { footerGroups } from "./links";

export function MarketingFooter() {
  return (
    <footer className="site-footer" id="footer">
      <div className="footer-layout">
        <div className="footer-identity">
          <Link href="/" aria-label="QRDose home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/site/q-form-open-light.svg" alt="QRDose" />
          </Link>
        </div>
        {footerGroups.map((group) => (
          <nav aria-label={group.title.replace("&", "and")} key={group.title}>
            <strong>{group.title}</strong>
            {group.links.map((link) => (
              <Link key={link.href} href={link.href}>
                {link.label}
              </Link>
            ))}
          </nav>
        ))}
      </div>
      <div className="footer-meta">
        <span>© {new Date().getFullYear()} QRDose</span>
        <span>
          Powered by <a href="https://qridlok.com/">Qridlok Emergency Network</a>
        </span>
        <a className="to-top" href="#top">
          Back to top <span aria-hidden="true">↑</span>
        </a>
      </div>
    </footer>
  );
}
