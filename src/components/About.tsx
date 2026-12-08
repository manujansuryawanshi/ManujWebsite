"use client";

import { motion } from "framer-motion";
import { owner } from "@/lib/projects";
import { SocialIcons } from "./SocialIcons";
import Link from "next/link";

const stats = [
  { value: "15+", label: "Projects Completed" },
  { value: "5+", label: "Years Experience" },
  { value: "3", label: "Platforms (VR/AR/PC)" },
  { value: "1", label: "Published Paper (IEEE)" },
];

const education = [
  {
    degree: "M.Des in Immersive Media Design",
    school: "MIT Institute of Design, Pune",
    year: "2025 — 2027",
    description: "Specializing in XR, Game Design, and Spatial Computing. Capstone: Shastra Fighter — Indian martial arts fighting game.",
  },
  {
    degree: "B.A. History (Honours)",
    school: "Fergusson College, Pune",
    year: "2018 — 2021",
    description: "Focus on Indian history and cultural studies. Foundation for mythologically-rooted design practice.",
  },
];

const experience = [
  {
    role: "3D Asset Developer",
    company: "T Plus Plus",
    period: "Jul 2026 — Sep 2026",
    description: "Game-ready props for confined-space VR safety trainer in Unreal Engine 5. MetaHuman motion-capture tests for VR training characters.",
  },
  {
    role: "XR Designer & Developer (Freelance)",
    company: "Various Clients",
    period: "2022 — Present",
    description: "AR/VR prototypes, 3D product films, motion graphics, logo animations, and interactive installations for brands and agencies.",
  },
  {
    role: "Teaching Assistant",
    company: "MIT Institute of Design",
    period: "2025 — Present",
    description: "Assisting in Game Design, XR Prototyping, and Spatial Computing courses. Mentoring student projects.",
  },
];

export function About() {
  return (
    <section
      id="about"
      className="section-padding relative"
      aria-labelledby="about-title"
    >
      <div className="mesh-gradient" aria-hidden="true" />
      <div className="noise-overlay" aria-hidden="true" />

      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="grid lg:grid-cols-3 gap-12 lg:gap-20 items-start"
        >
          <div className="lg:col-span-2 space-y-12">
            <div>
              <span className="inline-block px-4 py-2 rounded-full bg-[var(--color-accent-primary)]/10 text-[var(--color-accent-primary)] text-sm font-medium mb-4">
                About Me
              </span>
              <h2 id="about-title" className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
                <span className="gradient-text">Hello,</span> I'm Manujan
              </h2>
              <div className="prose prose-invert max-w-none text-[var(--color-text-secondary)] text-lg leading-relaxed space-y-4">
                <p>{owner.bio}</p>
                <p>
                  My work sits at the intersection of game design, XR technology, and cultural storytelling.
                  I build experiences that people engage with physically — whether it's a two-player fighting game
                  controlled by body tracking on a stage, a VR escape room where puzzles are solved through
                  spatial reasoning, or an AR drawing game that teaches Warli tribal art through gesture recognition.
                </p>
                <p>
                  Currently completing my M.Des in Immersive Media Design at MIT-ADT, Pune (2027), where my
                  capstone project <strong>Shastra Fighter</strong> explores Indian martial arts as a game system
                  combining combat, debate, and shloka recitation.
                </p>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-6"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: 0.2 + index * 0.1 }}
                  className="p-6 rounded-[var(--radius-lg)] bg-[var(--color-bg-card)] border border-[var(--color-border-subtle)] hover:border-[var(--color-accent-primary)]/50 transition-all"
                >
                  <div className="text-3xl sm:text-4xl font-bold gradient-text mb-1">{stat.value}</div>
                  <div className="text-sm text-[var(--color-text-muted)]">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <h3 className="text-2xl font-bold mb-6">Education</h3>
              <div className="space-y-6">
                {education.map((edu, index) => (
                  <motion.div
                    key={edu.degree}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="pl-6 border-l-2 border-[var(--color-border-subtle)] relative"
                  >
                    <div className="absolute -left-3 top-1 w-4 h-4 rounded-full bg-gradient-to-br from-[var(--color-accent-primary)] to-[var(--color-accent-quaternary)]" aria-hidden="true" />
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
                      <h4 className="font-semibold text-[var(--color-text-primary)]">{edu.degree}</h4>
                      <span className="text-sm text-[var(--color-accent-primary)] font-medium">{edu.year}</span>
                    </div>
                    <p className="text-[var(--color-text-secondary)] text-sm">{edu.school}</p>
                    <p className="text-[var(--color-text-muted)] text-sm mt-2">{edu.description}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <h3 className="text-2xl font-bold mb-6">Experience</h3>
              <div className="space-y-6">
                {experience.map((exp, index) => (
                  <motion.div
                    key={exp.role}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="pl-6 border-l-2 border-[var(--color-border-subtle)] relative"
                  >
                    <div className="absolute -left-3 top-1 w-4 h-4 rounded-full bg-gradient-to-br from-[var(--color-accent-secondary)] to-[var(--color-accent-tertiary)]" aria-hidden="true" />
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
                      <h4 className="font-semibold text-[var(--color-text-primary)]">{exp.role}</h4>
                      <span className="text-sm text-[var(--color-accent-secondary)] font-medium">{exp.period}</span>
                    </div>
                    <p className="text-[var(--color-accent-secondary)] text-sm">{exp.company}</p>
                    <p className="text-[var(--color-text-muted)] text-sm mt-2">{exp.description}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="sticky top-28 space-y-6"
            >
              <div className="p-6 rounded-[var(--radius-xl)] bg-[var(--color-bg-card)] border border-[var(--color-border-subtle)]">
                <h3 className="font-semibold text-[var(--color-text-primary)] mb-4 flex items-center gap-2">
                  <SocialIcons.MapPin className="w-5 h-5 text-[var(--color-accent-primary)]" aria-hidden="true" />
                  Location
                </h3>
                <p className="text-[var(--color-text-secondary)]">{owner.location}</p>
              </div>

              <div className="p-6 rounded-[var(--radius-xl)] bg-[var(--color-bg-card)] border border-[var(--color-border-subtle)]">
                <h3 className="font-semibold text-[var(--color-text-primary)] mb-4 flex items-center gap-2">
                  <SocialIcons.Mail className="w-5 h-5 text-[var(--color-accent-primary)]" aria-hidden="true" />
                  Email
                </h3>
                <a href={`mailto:${owner.email}`} className="text-[var(--color-accent-primary)] hover:underline font-medium">
                  {owner.email}
                </a>
              </div>

              <div className="p-6 rounded-[var(--radius-xl)] bg-[var(--color-bg-card)] border border-[var(--color-border-subtle)]">
                <h3 className="font-semibold text-[var(--color-text-primary)] mb-4 flex items-center gap-2">
                  <SocialIcons.Globe className="w-5 h-5 text-[var(--color-accent-primary)]" aria-hidden="true" />
                  Website
                </h3>
                <a href={owner.website} target="_blank" rel="noopener noreferrer" className="text-[var(--color-accent-primary)] hover:underline font-medium">
                  {owner.website.replace("https://", "")}
                </a>
              </div>

              <div className="p-6 rounded-[var(--radius-xl)] bg-[var(--color-bg-card)] border border-[var(--color-border-subtle)]">
                <h3 className="font-semibold text-[var(--color-text-primary)] mb-4">Connect</h3>
                <div className="flex gap-3">
                  <a href={owner.links.linkedin} target="_blank" rel="noopener noreferrer" className="p-3 rounded-lg bg-[var(--color-bg-tertiary)] hover:bg-[var(--color-accent-primary)]/20 hover:border-[var(--color-accent-primary)] border border-[var(--color-border-subtle)] text-[var(--color-text-secondary)] hover:text-[var(--color-accent-primary)] transition-all focus-visible" aria-label="LinkedIn">
                    <SocialIcons.Linkedin className="w-5 h-5" aria-hidden="true" />
                  </a>
                  <a href={owner.links.behance} target="_blank" rel="noopener noreferrer" className="p-3 rounded-lg bg-[var(--color-bg-tertiary)] hover:bg-[var(--color-accent-secondary)]/20 hover:border-[var(--color-accent-secondary)] border border-[var(--color-border-subtle)] text-[var(--color-text-secondary)] hover:text-[var(--color-accent-secondary)] transition-all focus-visible" aria-label="Behance">
                    <SocialIcons.Behance className="w-5 h-5" aria-hidden="true" />
                  </a>
                  <a href={owner.links.youtube} target="_blank" rel="noopener noreferrer" className="p-3 rounded-lg bg-[var(--color-bg-tertiary)] hover:bg-[var(--color-accent-tertiary)]/20 hover:border-[var(--color-accent-tertiary)] border border-[var(--color-border-subtle)] text-[var(--color-text-secondary)] hover:text-[var(--color-accent-tertiary)] transition-all focus-visible" aria-label="YouTube">
                    <SocialIcons.Youtube className="w-5 h-5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <a
                href={owner.cv}
                download
                className="block w-full p-6 rounded-[var(--radius-xl)] bg-gradient-to-r from-[var(--color-accent-primary)] via-[var(--color-accent-quaternary)] to-[var(--color-accent-secondary)] text-[var(--color-text-on-accent)] font-semibold text-center hover:opacity-90 transition-opacity focus-visible shadow-[var(--shadow-glow)]"
              >
                <svg className="w-5 h-5 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Download Resume
              </a>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}