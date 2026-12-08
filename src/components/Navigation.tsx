"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useTheme } from "./ThemeProvider";
import { owner } from "@/lib/projects";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 nav-blur border-b ${
        isScrolled ? "border-[var(--color-separator)]" : "border-transparent"
      }`}
      role="banner"
    >
      <nav className="container" aria-label="Main navigation">
        <div className="flex items-center justify-between h-20">
          <Link
            href="/"
            className="flex items-center gap-2 font-display text-xl font-semibold text-[var(--color-text-primary)] hover:opacity-80 transition-opacity focus-visible rounded-md px-2 py-1"
            aria-label="Manujan Suryawanshi - Home"
          >
            <span className="text-[var(--color-accent-blue)]">MS</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors py-2 relative"
              >
                {link.label}
              </Link>
            ))}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full bg-[var(--color-bg-tertiary)] hover:bg-[var(--color-border-subtle)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-all focus-visible"
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              aria-pressed={theme === "dark"}
            >
              {theme === "dark" ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="12" cy="12" r="5" strokeWidth="2" />
                  <line x1="12" y1="1" x2="12" y2="3" strokeWidth="2" />
                  <line x1="12" y1="21" x2="12" y2="23" strokeWidth="2" />
                  <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" strokeWidth="2" />
                  <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" strokeWidth="2" />
                  <line x1="1" y1="12" x2="3" y2="12" strokeWidth="2" />
                  <line x1="21" y1="12" x2="23" y2="12" strokeWidth="2" />
                  <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" strokeWidth="2" />
                  <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" strokeWidth="2" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" strokeWidth="2" />
                </svg>
              )}
            </button>
          </div>

          <div className="md:hidden flex items-center gap-4">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full bg-[var(--color-bg-tertiary)] hover:bg-[var(--color-border-subtle)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-all focus-visible"
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            >
              {theme === "dark" ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="12" cy="12" r="5" strokeWidth="2" />
                  <line x1="12" y1="1" x2="12" y2="3" strokeWidth="2" />
                  <line x1="12" y1="21" x2="12" y2="23" strokeWidth="2" />
                  <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" strokeWidth="2" />
                  <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" strokeWidth="2" />
                  <line x1="1" y1="12" x2="3" y2="12" strokeWidth="2" />
                  <line x1="21" y1="12" x2="23" y2="12" strokeWidth="2" />
                  <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" strokeWidth="2" />
                  <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" strokeWidth="2" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" strokeWidth="2" />
                </svg>
              )}
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-full bg-[var(--color-bg-tertiary)] hover:bg-[var(--color-border-subtle)] text-[var(--color-text-primary)] transition-all focus-visible"
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-menu"
            >
              {isMobileMenuOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <line x1="18" y1="6" x2="6" y2="18" strokeWidth="2" strokeLinecap="round" />
                  <line x1="6" y1="6" x2="18" y2="18" strokeWidth="2" strokeLinecap="round" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <line x1="3" y1="12" x2="21" y2="12" strokeWidth="2" strokeLinecap="round" />
                  <line x1="3" y1="6" x2="21" y2="6" strokeWidth="2" strokeLinecap="round" />
                  <line x1="3" y1="18" x2="21" y2="18" strokeWidth="2" strokeLinecap="round" />
                </svg>
              )}
            </button>
          </div>
        </div>

        <div
          id="mobile-menu"
          className={`md:hidden overflow-hidden transition-all duration-300 ease-out ${
            isMobileMenuOpen ? "max-h-96 opacity-100 pb-6" : "max-h-0 opacity-0"
          }`}
          role="navigation"
          aria-label="Mobile navigation"
        >
          <div className="flex flex-col gap-1 pt-4 border-t border-[var(--color-separator)]">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-4 py-3 rounded-xl text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-bg-tertiary)] font-medium transition-all text-left"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <button
              onClick={toggleTheme}
              className="mx-4 mt-2 px-4 py-3 rounded-xl bg-[var(--color-bg-tertiary)] hover:bg-[var(--color-border-subtle)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] font-medium transition-all flex items-center justify-center gap-2 w-full"
            >
              {theme === "dark" ? (
                <>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="12" cy="12" r="5" strokeWidth="2" />
                    <line x1="12" y1="1" x2="12" y2="3" strokeWidth="2" />
                    <line x1="12" y1="21" x2="12" y2="23" strokeWidth="2" />
                    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" strokeWidth="2" />
                    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" strokeWidth="2" />
                    <line x1="1" y1="12" x2="3" y2="12" strokeWidth="2" />
                    <line x1="21" y1="12" x2="23" y2="12" strokeWidth="2" />
                    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" strokeWidth="2" />
                    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" strokeWidth="2" />
                  </svg>
                  Light Mode
                </>
              ) : (
                <>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" strokeWidth="2" />
                  </svg>
                  Dark Mode
                </>
              )}
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
}