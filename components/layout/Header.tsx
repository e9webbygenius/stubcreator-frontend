
"use client";

import { useState } from "react";
import Link from "next/link";

const navigation = [
  { label: "Home", href: "/" },
  { label: "Paystub Generator", href: "/pay-stub-generator/" },
  { label: "Advanced Stub", href: "/advanced-paystub-generator/" },
  { label: "Templates", href: "/download-pay-stub-templates/" },
  { label: "Canada", href: "/canada-paystub-generator/" },
  { label: "Pricing", href: "/pricing/" },
  { label: "Help", href: "/faq/" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="header-container">

        <Link
          href="/"
          className="brand-logo"
          aria-label="StubCreator home"
          onClick={() => setMenuOpen(false)}
        >
          <span className="brand-icon">S</span>
          <span>
            Stub<span className="brand-highlight">Creator</span>
          </span>
        </Link>

        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <Link key={item.label} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="header-actions">
          <Link href="/my-account/" className="login-link">
            Sign In
          </Link>

          <Link href="/pay-stub-generator/" className="header-cta">
            Get Started <span>↗</span>
          </Link>
        </div>

        <button
          type="button"
          className="mobile-menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          {menuOpen ? "✕" : "☰"}
        </button>

      </div>

      {menuOpen && (
        <nav
          className="mobile-nav"
          id="mobile-navigation"
          aria-label="Mobile navigation"
        >
          {navigation.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}

          <Link
            href="/my-account/"
            onClick={() => setMenuOpen(false)}
          >
            Sign In
          </Link>

          <Link
            href="/pay-stub-generator/"
            className="mobile-cta"
            onClick={() => setMenuOpen(false)}
          >
            Get Started
          </Link>
        </nav>
      )}
    </header>
  );
}
