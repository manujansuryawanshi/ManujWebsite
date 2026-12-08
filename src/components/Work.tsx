"use client";

import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { projects, categories, owner, Project } from "@/lib/projects";
import { SocialIcons } from "./SocialIcons";

const categoryColors: Record<string, string> = {
  "Game design": "var(--color-accent-primary)",
  "XR / VR": "var(--color-accent-quaternary)",
  "AR / Mobile game": "var(--color-accent-secondary)",
  "AR / Serious game": "var(--color-accent-tertiary)",
  "Simulation / Technical art": "var(--color-accent-quaternary)",
  "XR / UX": "var(--color-accent-secondary)",
  "3D art": "var(--color-accent-tertiary)",
  "3D art / Motion graphics": "var(--color-accent-tertiary)",
  "VFX / Animation": "var(--color-accent-primary)",
  "Environment art / Experiments": "var(--color-accent-quaternary)",
  "Design research": "var(--color-accent-secondary)",
  "Mobile app": "var(--color-accent-primary)",
};

export function Work() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [hoveredProject, setHoveredProject] = useState<string | null>(null);

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return projects;
    return projects.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const getProjectImage = (project: Project) => {
    if (project.image?.url) return project.image.url;
    if (project.image?.path) return `/images/projects/${project.image.path}`;
    return "/images/projects/placeholder.webp";
  };

  return (
    <section
      id="work"
      className="section-padding relative"
      aria-labelledby="work-title"
    >
      <div className="mesh-gradient" aria-hidden="true" />
      <div className="noise-overlay" aria-hidden="true" />

      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-[var(--color-accent-primary)]/10 text-[var(--color-accent-primary)] text-sm font-medium mb-4">
            Selected Work
          </span>
          <h2 id="work-title" className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4">
            Projects <span className="gradient-text">Showcase</span>
          </h2>
          <p className="text-[var(--color-text-secondary)] text-lg">
            A collection of XR experiences, games, simulations, and 3D work spanning research, commercial, and personal projects.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex flex-wrap justify-center gap-2 mb-12"
          role="tablist"
          aria-label="Project categories"
        >
          <button
            onClick={() => setActiveCategory("All")}
            className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all focus-visible ${
              activeCategory === "All"
                ? "bg-gradient-to-r from-[var(--color-accent-primary)] to-[var(--color-accent-quaternary)] text-[var(--color-text-on-accent)] shadow-[var(--shadow-glow)]"
                : "bg-[var(--color-bg-card)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:border-[var(--color-accent-primary)] border border-[var(--color-border-subtle)]"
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
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all focus-visible border ${
                activeCategory === category
                  ? `bg-[${categoryColors[category]}]/10 text-[${categoryColors[category]}] border-[${categoryColors[category]}]`
                  : "bg-[var(--color-bg-card)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:border-[var(--color-accent-primary)] border-[var(--color-border-subtle)]"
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
            transition={{ duration: 0.3 }}
            id="projects-panel"
            role="tabpanel"
            aria-label={`${activeCategory} projects`}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.map((project, index) => (
                <motion.article
                  key={project.slug}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  className="group relative"
                >
                  <ProjectCard
                    project={project}
                    getProjectImage={getProjectImage}
                    isHovered={hoveredProject === project.slug}
                    onHoverChange={(isHovered) =>
                      setHoveredProject(isHovered ? project.slug : null)
                    }
                  />
                </motion.article>
              ))}
            </div>

            {filteredProjects.length === 0 && (
              <div className="text-center py-20">
                <p className="text-[var(--color-text-muted)]">No projects in this category yet.</p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-16"
        >
          <Link
            href={owner.website}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border-2 border-[var(--color-border-accent)] text-[var(--color-accent-primary)] font-semibold text-lg hover:bg-[var(--color-accent-primary)] hover:text-[var(--color-text-on-accent)] transition-all focus-visible"
          >
            View All Projects
            <SocialIcons.ExternalLink className="w-5 h-5" aria-hidden="true" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  getProjectImage,
  isHovered,
  onHoverChange,
}: {
  project: Project;
  getProjectImage: (project: Project) => string;
  isHovered: boolean;
  onHoverChange: (isHovered: boolean) => void;
}) {
  const imageUrl = getProjectImage(project);
  const categoryColor = categoryColors[project.category] || "var(--color-accent-primary)";
  const [imageError, setImageError] = useState(false);

  return (
    <div
      onMouseEnter={() => onHoverChange(true)}
      onMouseLeave={() => onHoverChange(false)}
      className="group relative bg-[var(--color-bg-card)] rounded-[var(--radius-xl)] overflow-hidden border border-[var(--color-border-subtle)] hover:border-[var(--color-accent-primary)]/50 transition-all duration-500 hover:shadow-[var(--shadow-card-hover)]"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        {!imageError ? (
          <Image
            src={imageUrl}
            alt={`Screenshot of ${project.name}`}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[var(--color-bg-tertiary)] to-[var(--color-bg-card)]">
            <div className="text-center p-8">
              <svg className="w-16 h-16 mx-auto text-[var(--color-text-muted)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <p className="mt-3 text-[var(--color-text-muted)]">Image unavailable</p>
            </div>
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-bg-primary)]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" aria-hidden="true" />

        <div className="absolute top-4 left-4">
          <span
            className="px-3 py-1 rounded-full text-xs font-semibold"
            style={{
              backgroundColor: `${categoryColor}20`,
              color: categoryColor,
              border: `1px solid ${categoryColor}40`,
            }}
          >
            {project.category}
          </span>
        </div>

        <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
          {project.live_url && (
            <a
              href={project.live_url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-lg bg-[var(--color-bg-primary)]/90 backdrop-blur-sm border border-[var(--color-border-subtle)] text-[var(--color-text-secondary)] hover:text-[var(--color-accent-primary)] hover:border-[var(--color-accent-primary)] transition-all focus-visible"
              aria-label={`View ${project.name} live`}
            >
              <SocialIcons.ExternalLink className="w-5 h-5" aria-hidden="true" />
            </a>
          )}
          {project.github_url && (
            <a
              href={project.github_url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-lg bg-[var(--color-bg-primary)]/90 backdrop-blur-sm border border-[var(--color-border-subtle)] text-[var(--color-text-secondary)] hover:text-[var(--color-accent-secondary)] hover:border-[var(--color-accent-secondary)] transition-all focus-visible"
              aria-label={`View ${project.name} on GitHub`}
            >
              <SocialIcons.Github className="w-5 h-5" aria-hidden="true" />
            </a>
          )}
          {project.links && project.links.length > 0 && (
            <button
              className="p-3 rounded-lg bg-[var(--color-bg-primary)]/90 backdrop-blur-sm border border-[var(--color-border-subtle)] text-[var(--color-text-secondary)] hover:text-[var(--color-accent-tertiary)] hover:border-[var(--color-accent-tertiary)] transition-all focus-visible"
              aria-label={`More links for ${project.name}`}
            >
              <SocialIcons.Play className="w-5 h-5" aria-hidden="true" />
            </button>
          )}
        </div>

        {project.year && (
          <div className="absolute bottom-4 left-4 text-[var(--color-text-muted)] text-sm font-medium">
            {project.year}
          </div>
        )}
      </div>

      <div className="p-6">
        <h3 className="text-xl font-bold text-[var(--color-text-primary)] mb-2 group-hover:text-[var(--color-accent-primary)] transition-colors">
          {project.name}
        </h3>
        
        {project.highlight && (
          <p className="text-sm font-medium mb-3" style={{ color: categoryColor }}>
            {project.highlight}
          </p>
        )}

        <p className="text-[var(--color-text-secondary)] text-sm mb-4 line-clamp-3">
          {project.short_description}
        </p>

        <div className="flex flex-wrap gap-2 mb-4">
          {project.tech_stack.slice(0, 5).map((tech: string) => (
            <span
              key={tech}
              className="px-2.5 py-1 rounded text-xs font-medium bg-[var(--color-bg-tertiary)] text-[var(--color-text-muted)] hover:text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-card-hover)] transition-all"
            >
              {tech}
            </span>
          ))}
          {project.tech_stack.length > 5 && (
            <span className="px-2.5 py-1 rounded text-xs font-medium bg-[var(--color-bg-tertiary)] text-[var(--color-text-muted)]">
              +{project.tech_stack.length - 5} more
            </span>
          )}
        </div>

        <div className="flex items-center gap-4 pt-4 border-t border-[var(--color-border-subtle)]">
          {project.role && (
            <span className="text-xs text-[var(--color-text-muted)]">
              <span className="font-medium text-[var(--color-text-secondary)]">Role:</span> {project.role}
            </span>
          )}
          {project.platform && (
            <span className="text-xs text-[var(--color-text-muted)]">
              <span className="font-medium text-[var(--color-text-secondary)]">Platform:</span> {project.platform}
            </span>
          )}
        </div>

        {project.team && (
          <p className="mt-3 text-xs text-[var(--color-text-muted)]">
            <span className="font-medium text-[var(--color-text-secondary)]">Team:</span> {project.team}
          </p>
        )}
      </div>
    </div>
  );
}