"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Project } from "@/lib/projects";
import { SocialIcons } from "./SocialIcons";

interface Props {
  project: Project;
}

export function ProjectDetail({ project }: Props) {
  const categoryColors: Record<string, string> = {
    "Game design": "var(--color-accent-blue)",
    "XR / VR": "#7c4dff",
    "AR / Mobile game": "#00d4aa",
    "AR / Serious game": "#ffaa00",
    "Simulation / Technical art": "#7c4dff",
    "XR / UX": "#00d4aa",
    "3D art": "#ffaa00",
    "3D art / Motion graphics": "#ffaa00",
    "VFX / Animation": "var(--color-accent-blue)",
    "Environment art / Experiments": "#7c4dff",
    "Design research": "#00d4aa",
    "Mobile app": "var(--color-accent-blue)",
  };

  const categoryColor = categoryColors[project.category] || "var(--color-accent-blue)";

  return (
    <article className="container">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
        className="mb-12"
      >
        <Link
          href="/work"
          className="inline-flex items-center gap-2 caption1 text-[var(--color-text-tertiary)] hover:text-[var(--color-accent-blue)] transition-colors mb-8"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M19 12H5M12 19l-7-7 7-7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Back to Work
        </Link>

        <div className="flex flex-wrap items-center gap-2 mb-4">
          <span
            className="caption2 px-3 py-1 rounded-full font-semibold"
            style={{
              backgroundColor: `${categoryColor}20`,
              color: categoryColor,
            }}
          >
            {project.category}
          </span>
          {project.year && (
            <span className="caption2 text-[var(--color-text-tertiary)]">{project.year}</span>
          )}
          {project.highlight && (
            <span className="caption2 px-3 py-1 rounded-full font-semibold" style={{ backgroundColor: `${categoryColor}20`, color: categoryColor }}>
              {project.highlight}
            </span>
          )}
        </div>

        <h1 className="display-1 text-[var(--color-text-primary)] mb-4">{project.name}</h1>

        <p className="callout text-[var(--color-text-secondary)] max-w-3xl leading-relaxed">
          {project.short_description}
        </p>
      </motion.div>

      {project.image?.url && (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.34, 1.56, 0.64, 1] }}
          className="relative aspect-[16/9] md:aspect-[4/3] rounded-xl overflow-hidden mb-16"
        >
          <Image
            src={project.image.url}
            alt={`Hero image for ${project.name}`}
            fill
            priority
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 1024px"
          />
        </motion.div>
      )}

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2, ease: [0.34, 1.56, 0.64, 1] }}
        className="grid lg:grid-cols-3 gap-12"
      >
        <div className="lg:col-span-2 space-y-12">
          <section>
            <h2 className="title2 text-[var(--color-text-primary)] mb-6">Overview</h2>
            <div className="prose prose-invert max-w-none text-[var(--color-text-secondary)] leading-relaxed space-y-4">
              <p>{project.long_description}</p>
            </div>
          </section>

          {project.role && (
            <section>
              <h2 className="title2 text-[var(--color-text-primary)] mb-6">My Role</h2>
              <p className="body text-[var(--color-text-secondary)]">{project.role}</p>
            </section>
          )}

          {project.platform && (
            <section>
              <h2 className="title2 text-[var(--color-text-primary)] mb-6">Platform</h2>
              <p className="body text-[var(--color-text-secondary)]">{project.platform}</p>
            </section>
          )}

          {project.team && (
            <section>
              <h2 className="title2 text-[var(--color-text-primary)] mb-6">Team</h2>
              <p className="body text-[var(--color-text-secondary)]">{project.team}</p>
            </section>
          )}

          {project.note && (
            <section>
              <h2 className="title2 text-[var(--color-text-primary)] mb-6">Note</h2>
              <p className="caption1 text-[var(--color-text-tertiary)]">{project.note}</p>
            </section>
          )}

          <section>
            <h2 className="title2 text-[var(--color-text-primary)] mb-6">Technology Stack</h2>
            <div className="flex flex-wrap gap-2">
              {project.tech_stack.map((tech) => (
                <span
                  key={tech}
                  className="caption1 px-4 py-2 rounded-full bg-[var(--color-bg-tertiary)] text-[var(--color-text-secondary)] border border-[var(--color-separator)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>
        </div>

        <div className="space-y-6">
          <motion.aside
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: [0.34, 1.56, 0.64, 1] }}
            className="card p-6 sticky top-28"
          >
            <h3 className="title3 text-[var(--color-text-primary)] mb-6">Links</h3>
            <div className="space-y-3">
              {project.live_url && (
                <a
                  href={project.live_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary w-full justify-start"
                >
                  <SocialIcons.ExternalLink className="w-5 h-5" aria-hidden="true" />
                  Live Demo
                </a>
              )}
              {project.github_url && (
                <a
                  href={project.github_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary w-full justify-start"
                >
                  <SocialIcons.Github className="w-5 h-5" aria-hidden="true" />
                  GitHub Repository
                </a>
              )}
              {project.links && project.links.length > 0 && (
                <>
                  {project.links.map((link, index) => (
                    <a
                      key={index}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-ghost w-full justify-start"
                    >
                      <SocialIcons.Play className="w-5 h-5" aria-hidden="true" />
                      {link.label}
                    </a>
                  ))}
                </>
              )}
            </div>
          </motion.aside>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4, ease: [0.34, 1.56, 0.64, 1] }}
            className="card p-6"
          >
            <h3 className="title3 text-[var(--color-text-primary)] mb-4">Share</h3>
            <div className="flex gap-3">
              <button
                className="p-3 rounded-xl bg-[var(--color-bg-tertiary)] hover:bg-[var(--color-border-subtle)] text-[var(--color-text-secondary)] hover:text-[var(--color-accent-blue)] transition-all focus-visible"
                aria-label="Share on LinkedIn"
              >
                <SocialIcons.Linkedin className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                className="p-3 rounded-xl bg-[var(--color-bg-tertiary)] hover:bg-[var(--color-border-subtle)] text-[var(--color-text-secondary)] hover:text-[var(--color-accent-blue)] transition-all focus-visible"
                aria-label="Share on Twitter"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
                </svg>
              </button>
              <button
                className="p-3 rounded-xl bg-[var(--color-bg-tertiary)] hover:bg-[var(--color-border-subtle)] text-[var(--color-text-secondary)] hover:text-[var(--color-accent-blue)] transition-all focus-visible"
                aria-label="Copy link"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </article>
  );
}