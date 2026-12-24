"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav } from "@/content/site";
import logo from "@/content/logo.png";

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="header">
      <div className="wrap">
        <div className="header-in">
          <Link href="/" className="logo" aria-label="Roza Dance, acasă">
            <img src={logo.src} width={logo.width} height={logo.height} alt="Roza Dance" />
          </Link>
          <nav className="nav" aria-label="Meniu principal">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} aria-current={pathname.startsWith(n.href) ? "page" : undefined}>
                {n.label}
              </Link>
            ))}
          </nav>
          <Link href="/contact#proba" className="btn btn-primary header-cta">
            Ora de probă
          </Link>
          <button
            className="menu-btn"
            aria-label="Deschide meniul"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
        <nav className="mobile-nav" data-open={open} aria-label="Meniu mobil">
          {nav.map((n) => (
            <Link key={n.href} href={n.href}>
              {n.label}
            </Link>
          ))}
          <Link href="/contact#proba" className="btn btn-primary">
            Rezervă ora de probă
          </Link>
        </nav>
      </div>
    </header>
  );
}
