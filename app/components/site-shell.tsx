"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { business, navItems } from "@/app/config";

export function SiteShell({ children }: { children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [menuOpen]);

  return (
    <div className="site-shell">
      <header className="top-header">
        <div className="container header-inner">
          <Link href="/" className="brand-mark" aria-label="Handyman Professionals and Construction LLC home">
            <span className="brand-line brand-main">HANDYMAN</span>
            <span className="brand-line brand-main">PROFESSIONALS</span>
            <span className="brand-line brand-sub">& CONSTRUCTION LLC</span>
          </Link>

          <nav className="desktop-nav" aria-label="Main navigation">
            {navItems.map((item) => (
              <Link key={item.label} href={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>

          <button
            type="button"
            className="hamburger-btn"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      {menuOpen && (
        <div className="mobile-menu-overlay" role="dialog" aria-modal="true">
          <div className="mobile-menu-header">
            <button type="button" className="menu-close" onClick={() => setMenuOpen(false)} aria-label="Close menu">
              ×
            </button>
          </div>
          <nav className="mobile-menu" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <Link key={item.label} href={item.href} onClick={() => setMenuOpen(false)}>
                {item.label}
              </Link>
            ))}
            <Link href="/contact" className="menu-cta" onClick={() => setMenuOpen(false)}>
              REQUEST A QUOTE
            </Link>
            <a href={business.telLink} className="menu-call" onClick={() => setMenuOpen(false)}>
              CALL {business.displayPhone}
            </a>
          </nav>
        </div>
      )}

      <main>{children}</main>

      <a href={business.telLink} className="floating-call" aria-label="Call Handyman Professionals and Construction LLC">
        <span className="phone-icon" aria-hidden="true">
          ☎
        </span>
        <span>CALL</span>
      </a>

      <footer className="site-footer">
        <div className="container footer-grid">
          <div>
            <div className="footer-logo">
              <span>HANDYMAN PROFESSIONALS</span>
              <span>AND CONSTRUCTION LLC</span>
            </div>
            <p className="footer-tag">HANDYMAN • REPAIRS • HOME IMPROVEMENTS • CONSTRUCTION</p>
            <p className="footer-phone">{business.displayPhone}</p>
          </div>

          <div>
            <ul className="footer-links">
              {navItems.map((item) => (
                <li key={item.label}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="hours-list">
              {Object.entries({
                Monday: "9:00 AM–5:00 PM",
                Tuesday: "9:00 AM–5:00 PM",
                Wednesday: "9:00 AM–5:00 PM",
                Thursday: "9:00 AM–5:00 PM",
                Friday: "9:00 AM–4:30 PM",
                Saturday: "CLOSED",
                Sunday: "CLOSED",
              }).map(([day, time]) => (
                <div key={day} className="hours-row">
                  <span>{day.toUpperCase()}</span>
                  <span>{time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="container footer-bottom">
          <p>© {new Date().getFullYear()} HANDYMAN PROFESSIONALS AND CONSTRUCTION LLC. ALL RIGHTS RESERVED.</p>
          <div className="footer-meta-links">
            <Link href="/privacy">PRIVACY POLICY</Link>
            <Link href="/terms">TERMS OF SERVICE</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
