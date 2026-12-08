"use client";

import { motion } from "framer-motion";
import { owner } from "@/lib/projects";
import { SocialIcons } from "./SocialIcons";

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

export function AboutContent() {
  return (
    <div className="container">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        className="max-w-3xl mx-auto text-center mb-20"
      >
        <h1 className="display-1 text-[var(--color-text-primary)] mb-6">
          About
        </h1>
        <p className="callout text-[var(--color-text-secondary)] leading-relaxed">
          {owner.bio}
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20"
      >
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.08 }}
            className="card p-6 text-center"
          >
            <div className="display-2 text-[var(--color-accent-blue)] font-semibold mb-1">
              {stat.value}
            </div>
            <div className="caption1 text-[var(--color-text-secondary)]">
              {stat.label}
            </div>
          </motion.div>
        ))}
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="lg:col-span-2 space-y-16"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h2 className="title1 text-[var(--color-text-primary)]">Education</h2>
            <div className="space-y-8">
              {education.map((edu, index) => (
                <motion.div
                  key={edu.degree}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="pl-6 border-l border-[var(--color-separator)]"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
                    <h3 className="title3 text-[var(--color-text-primary)]">{edu.degree}</h3>
                    <span className="caption1 text-[var(--color-accent-blue)] font-medium">{edu.year}</span>
                  </div>
                  <p className="body text-[var(--color-text-secondary)]">{edu.school}</p>
                  <p className="caption1 text-[var(--color-text-tertiary)] mt-2">{edu.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h2 className="title1 text-[var(--color-text-primary)]">Experience</h2>
            <div className="space-y-8">
              {experience.map((exp, index) => (
                <motion.div
                  key={exp.role}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="pl-6 border-l border-[var(--color-separator)]"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
                    <h3 className="title3 text-[var(--color-text-primary)]">{exp.role}</h3>
                    <span className="caption1 text-[var(--color-accent-blue)] font-medium">{exp.period}</span>
                  </div>
                  <p className="body text-[var(--color-accent-blue)]">{exp.company}</p>
                  <p className="caption1 text-[var(--color-text-tertiary)] mt-2">{exp.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="sticky top-28 space-y-6"
        >
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="card p-6"
          >
            <h3 className="title3 text-[var(--color-text-primary)] mb-4 flex items-center gap-2">
              <SocialIcons.MapPin className="w-5 h-5 text-[var(--color-accent-blue)]" aria-hidden="true" />
              Location
            </h3>
            <p className="body text-[var(--color-text-secondary)]">{owner.location}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="card p-6"
          >
            <h3 className="title3 text-[var(--color-text-primary)] mb-4 flex items-center gap-2">
              <SocialIcons.Mail className="w-5 h-5 text-[var(--color-accent-blue)]" aria-hidden="true" />
              Email
            </h3>
            <a href={`mailto:${owner.email}`} className="body text-[var(--color-accent-blue)] hover:underline">
              {owner.email}
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="card p-6"
          >
            <h3 className="title3 text-[var(--color-text-primary)] mb-4 flex items-center gap-2">
              <SocialIcons.Globe className="w-5 h-5 text-[var(--color-accent-blue)]" aria-hidden="true" />
              Website
            </h3>
            <a href={owner.website} target="_blank" rel="noopener noreferrer" className="body text-[var(--color-accent-blue)] hover:underline">
              manujansportfolio.vercel.app
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="card p-6"
          >
            <h3 className="title3 text-[var(--color-text-primary)] mb-4">Connect</h3>
            <div className="flex gap-3">
              <a href={owner.links.linkedin} target="_blank" rel="noopener noreferrer" className="p-3 rounded-xl bg-[var(--color-bg-tertiary)] hover:bg-[var(--color-border-subtle)] text-[var(--color-text-secondary)] hover:text-[var(--color-accent-blue)] transition-all focus-visible" aria-label="LinkedIn">
                <SocialIcons.Linkedin className="w-5 h-5" aria-hidden="true" />
              </a>
              <a href={owner.links.behance} target="_blank" rel="noopener noreferrer" className="p-3 rounded-xl bg-[var(--color-bg-tertiary)] hover:bg-[var(--color-border-subtle)] text-[var(--color-text-secondary)] hover:text-[var(--color-accent-blue)] transition-all focus-visible" aria-label="Behance">
                <SocialIcons.Behance className="w-5 h-5" aria-hidden="true" />
              </a>
              <a href={owner.links.youtube} target="_blank" rel="noopener noreferrer" className="p-3 rounded-xl bg-[var(--color-bg-tertiary)] hover:bg-[var(--color-border-subtle)] text-[var(--color-text-secondary)] hover:text-[var(--color-accent-blue)] transition-all focus-visible" aria-label="YouTube">
                <SocialIcons.Youtube className="w-5 h-5" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          <motion.a
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            href={owner.cv}
            download
            className="btn btn-primary w-full"
          >
            <SocialIcons.Download className="w-5 h-5" aria-hidden="true" />
            Download Resume
          </motion.a>
        </motion.div>
      </div>
    </div>
  );
}