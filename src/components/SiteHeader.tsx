"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { PERSON, RESUME } from "@/data/portfolio";

const NAV_ITEMS = [
  { href: "#work", label: "Case Studies" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export function SiteHeader({ isHome = true }: { isHome?: boolean }) {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const current = document.documentElement.getAttribute("data-theme");
    if (current === "dark" || current === "light") {
      setTheme(current);
    }
  }, []);

  function toggleTheme() {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Ignore storage errors in private browsing
    }
  }

  return (
    <header className="site-header">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <div className="container header-inner">
        <Link
          href="/"
          className="wordmark"
          aria-current={isHome ? "page" : undefined}
        >
          {PERSON.wordmark}.
        </Link>

        <div className="header-right">
          <nav className="nav-desktop" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={isHome ? item.href : `/${item.href}`}
                className="nav-link"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a href={RESUME.href} download className="header-resume">
            {RESUME.shortLabel}
          </a>

          <button
            type="button"
            className="theme-btn"
            onClick={toggleTheme}
            aria-label={
              theme === "light" ? "Switch to dark mode" : "Switch to light mode"
            }
          >
            {theme === "light" ? "Dark" : "Light"}
          </button>

          <button
            type="button"
            className="nav-toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" className="nav-mobile" aria-label="Mobile navigation">
          <div className="container nav-mobile-inner">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={isHome ? item.href : `/${item.href}`}
                className="nav-mobile-link"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              href={RESUME.href}
              download
              className="nav-mobile-link"
              onClick={() => setOpen(false)}
            >
              {RESUME.label}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
