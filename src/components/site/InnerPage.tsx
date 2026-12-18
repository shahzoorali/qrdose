import "./site.css";
import { MarketingFooter } from "./MarketingFooter";
import { SiteNav } from "./SiteNav";

export function InnerPage({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="qd-site qd-inner" id="top">
      <SiteNav />
      <main className={className ? `inside ${className}` : "inside"}>{children}</main>
      <MarketingFooter />
    </div>
  );
}
