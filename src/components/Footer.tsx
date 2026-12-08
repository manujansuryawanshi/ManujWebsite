"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { owner } from "@/lib/projects";
import { SocialIcons } from "./SocialIcons";

export function Footer() {
  const [currentYear, setCurrentYear] = useState(2026);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="footer-minimal" role="contentinfo">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-2 font-display text-xl font-semibold text-[var(--color-text-primary)] hover:opacity-80 transition-opacity" aria-label="Manujan Suryawanshi - Home">
              <span className="text-[var(--color-accent-blue)]">MS</span>
            </Link>
            <nav aria-label="Footer navigation">
              <ul className="flex gap-6">
                <li><Link href="/work" className="caption1 text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors">Work</Link></li>
                <li><Link href="/about" className="caption1 text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors">About</Link></li>
                <li><Link href="/contact" className="caption1 text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors">Contact</Link></li>
              </ul>
            </nav>
          </div>

          <div className="flex items-center gap-6">
            <a href={owner.links.linkedin} target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-[var(--color-bg-tertiary)] hover:bg-[var(--color-border-subtle)] text-[var(--color-text-secondary)] hover:text-[var(--color-accent-blue)] transition-all focus-visible" aria-label="LinkedIn">
              <SocialIcons.Linkedin className="w-5 h-5" aria-hidden="true" />
            </a>
            <a href={owner.links.behance} target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-[var(--color-bg-tertiary)] hover:bg-[var(--color-border-subtle)] text-[var(--color-text-secondary)] hover:text-[var(--color-accent-blue)] transition-all focus-visible" aria-label="Behance">
              <SocialIcons.Behance className="w-5 h-5" aria-hidden="true" />
            </a>
            <a href={owner.links.youtube} target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-[var(--color-bg-tertiary)] hover:bg-[var(--color-border-subtle)] text-[var(--color-text-secondary)] hover:text-[var(--color-accent-blue)] transition-all focus-visible" aria-label="YouTube">
              <SocialIcons.Youtube className="w-5 h-5" aria-hidden="true" />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mt-8 pt-8 border-t border-[var(--color-separator)] text-center"
        >
          <p className="caption1 text-[var(--color-text-tertiary)]">
            &copy; {currentYear} Manujan Suryawanshi. All rights reserved.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}