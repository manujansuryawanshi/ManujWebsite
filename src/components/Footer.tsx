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
    <footer className="relative py-16 border-t border-[var(--color-border-subtle)]" role="contentinfo">
      <div className="mesh-gradient" aria-hidden="true" />
      <div className="noise-overlay" aria-hidden="true" />

      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="grid lg:grid-cols-4 gap-12 mb-12"
        >
          <div className="lg:col-span-2">
            <Link href="#" className="flex items-center gap-2 text-xl font-bold gradient-text mb-4" aria-label="Manujan Suryawanshi - Home">
              <span className="text-[var(--color-accent-primary)]">MS</span>
              <span>Manujan Suryawanshi</span>
            </Link>
            <p className="text-[var(--color-text-secondary)] max-w-md mb-6 leading-relaxed">
              XR Designer, 3D Generalist & Game Designer crafting immersive experiences
              at the intersection of technology, culture, and play.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href={owner.links.linkedin} target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-[var(--color-bg-tertiary)] hover:bg-[var(--color-accent-primary)]/20 hover:border-[var(--color-accent-primary)] border border-[var(--color-border-subtle)] text-[var(--color-text-secondary)] hover:text-[var(--color-accent-primary)] transition-all focus-visible" aria-label="LinkedIn">
                <SocialIcons.Linkedin className="w-5 h-5" aria-hidden="true" />
              </a>
              <a href={owner.links.behance} target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-[var(--color-bg-tertiary)] hover:bg-[var(--color-accent-secondary)]/20 hover:border-[var(--color-accent-secondary)] border border-[var(--color-border-subtle)] text-[var(--color-text-secondary)] hover:text-[var(--color-accent-secondary)] transition-all focus-visible" aria-label="Behance">
                <SocialIcons.Behance className="w-5 h-5" aria-hidden="true" />
              </a>
              <a href={owner.links.youtube} target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-[var(--color-bg-tertiary)] hover:bg-[var(--color-accent-tertiary)]/20 hover:border-[var(--color-accent-tertiary)] border border-[var(--color-border-subtle)] text-[var(--color-text-secondary)] hover:text-[var(--color-accent-tertiary)] transition-all focus-visible" aria-label="YouTube">
                <SocialIcons.Youtube className="w-5 h-5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-[var(--color-text-primary)] mb-4">Quick Links</h4>
            <nav aria-label="Footer navigation">
              <ul className="space-y-3">
                <li><Link href="#work" className="text-[var(--color-text-secondary)] hover:text-[var(--color-accent-primary)] transition-colors">Work</Link></li>
                <li><Link href="#about" className="text-[var(--color-text-secondary)] hover:text-[var(--color-accent-primary)] transition-colors">About</Link></li>
                <li><Link href="#skills" className="text-[var(--color-text-secondary)] hover:text-[var(--color-accent-primary)] transition-colors">Skills</Link></li>
                <li><Link href="#contact" className="text-[var(--color-text-secondary)] hover:text-[var(--color-accent-primary)] transition-colors">Contact</Link></li>
              </ul>
            </nav>
          </div>

          <div>
            <h4 className="font-semibold text-[var(--color-text-primary)] mb-4">Connect</h4>
            <ul className="space-y-3">
              <li>
                <a href={`mailto:${owner.email}`} className="flex items-center gap-2 text-[var(--color-text-secondary)] hover:text-[var(--color-accent-primary)] transition-colors">
                  <SocialIcons.Mail className="w-4 h-4" aria-hidden="true" />
                  <span>{owner.email}</span>
                </a>
              </li>
              <li>
                <a href={owner.website} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-[var(--color-text-secondary)] hover:text-[var(--color-accent-primary)] transition-colors">
                  <SocialIcons.MapPin className="w-4 h-4" aria-hidden="true" />
                  <span>Portfolio Website</span>
                </a>
              </li>
              <li>
                <a href={owner.cv} download className="flex items-center gap-2 text-[var(--color-text-secondary)] hover:text-[var(--color-accent-primary)] transition-colors">
                  <SocialIcons.Code className="w-4 h-4" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
              </li>
            </ul>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-[var(--color-border-subtle)]"
        >
          <p className="text-[var(--color-text-muted)] text-sm">
            &copy; {currentYear} Manujan Suryawanshi. All rights reserved.
          </p>
          <p className="text-[var(--color-text-muted)] text-sm flex items-center gap-2">
            Built with
            <SocialIcons.Heart className="w-4 h-4 text-[var(--color-accent-primary)]" aria-hidden="true" />
            Next.js, Tailwind & Framer Motion
          </p>
          <p className="text-[var(--color-text-muted)] text-sm">
            Designed & Developed by Manujan Suryawanshi
          </p>
        </motion.div>
      </div>
    </footer>
  );
}