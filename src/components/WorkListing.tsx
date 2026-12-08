"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { projects, categories } from "@/lib/projects";
import { SocialIcons } from "./SocialIcons";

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

export function WorkListing() {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return projects;
    return projects.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="container">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        className="mb-16"
      >
        <h1 className="display-1 text-[var(--color-text-primary)] mb-4">
          Work
        </h1>
        <p className="callout text-[var(--color-text-secondary)] max-w-2xl">
          A collection of XR experiences, games, simulations, and 3D work spanning research, commercial, and personal projects.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ delay: 0.1 }}
        className="flex flex-wrap gap-2 mb-12"
        role="tablist"
        aria-label="Project categories"
      >
        <button
          onClick={() => setActiveCategory("All")}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-all focus-visible ${
            activeCategory === "All"
              ? "bg-[var(--color-accent-blue)] text-white shadow-[0_4px_16px_rgba(0,113,227,0.3)]"
              : "bg-[var(--color-bg-tertiary)] text-[var(--color-text-secondary)] hover:bg-[var(--color-border-subtle)] hover:text-[var(--color-text-primary)]"
          }`}
          role="tab"
          aria-selected={activeCategory === "All"}
          aria-controls="projects-panel"
        >
          All
        </button>
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all focus-visible ${
              activeCategory === category
                ? "bg-[var(--color-accent-blue)] text-white shadow-[0_4px_16px_rgba(0,113,227,0.3)]"
                : "bg-[var(--color-bg-tertiary)] text-[var(--color-text-secondary)] hover:bg-[var(--color-border-subtle)] hover:text-[var(--color-text-primary)]"
            }`}
            role="tab"
            aria-selected={activeCategory === category}
            aria-controls="projects-panel"
          >
            {category}
          </button>
        ))}
      </motion.div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.2 }}
          id="projects-panel"
          role="tabpanel"
          aria-label={`${activeCategory} projects`}
        >
          <div className="project-grid stagger" role="list">
            {filteredProjects.map((project, index) => (
              <motion.article
                key={project.slug}
                className="card card-interactive group"
                role="listitem"
                whileHover={{ y: -4, boxShadow: "var(--shadow-card-hover)" }}
                transition={{ duration: 0.2 }}
              >
                <Link href={`/work/${project.slug}`} className="block" aria-label={`View ${project.name} project`}>
                  <div className="relative aspect-[4/3] overflow-hidden">
                    {project.image?.url ? (
                      <Image
                        src={project.image.url}
                        alt={`Screenshot of ${project.name}`}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        placeholder="blur"
                        blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8/5+hHgAHggJ/PchI7wAAAABJRU5ErkJggg=="
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-[var(--color-bg-tertiary)]">
                        <svg className="w-16 h-16 text-[var(--color-text-quaternary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <rect x="3" y="3" width="18" height="18" rx="2" strokeWidth="2" />
                          <circle cx="8.5" cy="8.5" r="1.5" strokeWidth="2" />
                          <path d="M21 15l-5-5L5 21" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-bg-primary)]/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" aria-hidden="true" />

                    <div className="absolute top-4 left-4">
                      <span
                        className="caption2 px-3 py-1 rounded-full font-semibold"
                        style={{
                          backgroundColor: `${categoryColors[project.category] || "var(--color-accent-blue)"}20`,
                          color: categoryColors[project.category] || "var(--color-accent-blue)",
                        }}
                      >
                        {project.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="title3 text-[var(--color-text-primary)] mb-2 group-hover:text-[var(--color-accent-blue)] transition-colors">
                      {project.name}
                    </h3>

                    <p className="callout text-[var(--color-text-secondary)] mb-4 line-clamp-2">
                      {project.short_description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tech_stack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="caption1 px-3 py-1 rounded-full bg-[var(--color-bg-tertiary)] text-[var(--color-text-secondary)]"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.tech_stack.length > 4 && (
                        <span className="caption1 px-3 py-1 rounded-full bg-[var(--color-bg-tertiary)] text-[var(--color-text-tertiary)]">
                          +{project.tech_stack.length - 4} more
                        </span>
                      )}
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-[var(--color-separator)]">
                      <span className="caption1 text-[var(--color-text-tertiary)]">
                        View project
                      </span>
                      <svg className="w-5 h-5 text-[var(--color-text-tertiary)] group-hover:text-[var(--color-accent-blue)] transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M5 12h14M12 5l7 7-7 7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-20">
              <p className="body text-[var(--color-text-tertiary)]">No projects in this category yet.</p>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}