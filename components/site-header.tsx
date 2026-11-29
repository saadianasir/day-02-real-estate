"use client";

import Link from "next/link";
import { useState } from "react";

const links = [
  { href: "/properties", label: "Properties" },
  { href: "/about", label: "Our story" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
];

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" href="/" aria-label="Aurelia Estates home">
          <span className="brand-mark">A</span>
          <span className="brand-name">
            AURELIA <span>ESTATES</span>
          </span>
        </Link>
        <button
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          type="button"
        >
          <span />
          <span />
        </button>
        <nav className={`main-nav ${menuOpen ? "is-open" : ""}`}>
          {links.map((link) => (
            <Link
              href={link.href}
              key={link.href}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link
            className="nav-cta"
            href="/contact"
            onClick={() => setMenuOpen(false)}
          >
            Arrange a private viewing <span aria-hidden="true">↗</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
