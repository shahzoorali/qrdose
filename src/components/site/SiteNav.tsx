"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { menuGroups } from "./links";

export function SiteNav() {
  const pathname = usePathname();
  const drawerRef = useRef<HTMLDialogElement>(null);
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setReady(true);
    const drawer = drawerRef.current;
    const closeOnHide = () => drawer?.open && drawer.close();
    const onClose = () => setOpen(false);
    drawer?.addEventListener("close", onClose);
    window.addEventListener("pagehide", closeOnHide);
    return () => {
      drawer?.removeEventListener("close", onClose);
      window.removeEventListener("pagehide", closeOnHide);
      closeOnHide();
    };
  }, []);

  const openMenu = () => {
    const drawer = drawerRef.current;
    if (!drawer) return;
    drawer.showModal();
    drawer.scrollTop = 0;
    setOpen(true);
  };
  const closeMenu = () => drawerRef.current?.close();

  const onDrawerClick = (event: React.MouseEvent<HTMLDialogElement>) => {
    const drawer = drawerRef.current;
    if (drawer && event.target === drawer && event.clientX < drawer.getBoundingClientRect().left) {
      drawer.close();
    }
  };

  return (
    <header className="site-nav">
      <Link href="/" aria-label="QRDose home">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/site/q-form-open-light.svg" alt="QRDose" />
      </Link>
      <nav className="desktop-links" aria-label="Quick links">
        <Link href="/#story-title">How it works</Link>
        <Link href="/pricing">Pricing</Link>
        <Link href="/login">Sign in</Link>
      </nav>
      <Link className="get-card" href="/signup">
        Get my card
      </Link>
      <button
        hidden={!ready}
        className="menu-toggle"
        title="Menu"
        type="button"
        aria-label="Open menu"
        aria-expanded={open}
        aria-controls="site-menu"
        aria-haspopup="dialog"
        onClick={openMenu}
      >
        <span aria-hidden="true" />
      </button>
      <dialog
        ref={drawerRef}
        className="site-drawer"
        id="site-menu"
        aria-label="Site menu"
        onClick={onDrawerClick}
      >
        <div className="drawer-bar">
          <Link href="/" aria-label="QRDose home" onClick={closeMenu}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/site/q-form-open-light.svg" alt="" />
          </Link>
          <div className="drawer-actions">
            <Link href="/dashboard" aria-label="My profile" title="My profile" onClick={closeMenu}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="8" r="3.5" />
                <path d="M4.5 20a7.5 7.5 0 0 1 15 0" />
              </svg>
            </Link>
            <Link href="/contact" aria-label="Contact QRDose" title="Contact QRDose" onClick={closeMenu}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="2.5" y="4.5" width="19" height="15" rx="2" />
                <path d="m3.5 6 8.5 6.5L20.5 6" />
              </svg>
            </Link>
            <button type="button" className="drawer-close" aria-label="Close menu" autoFocus onClick={closeMenu}>
              <span aria-hidden="true" />
            </button>
          </div>
        </div>
        <nav id="primary-links" aria-label="Primary navigation" onClick={(e) => (e.target as Element).closest("a") && closeMenu()}>
          {menuGroups.map((group) => (
            <div className="menu-group" key={group.title}>
              <strong>{group.title}</strong>
              {group.links.map((link) => (
                <Link key={link.href} href={link.href} aria-current={link.href === pathname ? "page" : undefined}>
                  {link.label}
                </Link>
              ))}
            </div>
          ))}
        </nav>
        <Link className="get-card drawer-cta" href="/signup" onClick={closeMenu}>
          Get my card
        </Link>
      </dialog>
    </header>
  );
}
