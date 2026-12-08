"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { projects } from "@/lib/projects";
import { SocialIcons } from "./SocialIcons";

const featuredProjects = projects
  .filter(p => p.live_url && p.image?.url)
  .slice(0, 6);

export function FeaturedWork() {
  return (
    <section
      id="featured-work"
      className="section"
      aria-labelledby="featured-title"
    >
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="flex items-center justify-between mb-16"
        >
          <div>
            <h2 id="featured-title" className="display-2 text-[var(--color-text-primary)] mb-2">
              Selected Work
            </h2>
            <p className="body text-[var(--color-text-secondary)]">
              {featuredProjects.length} projects spanning XR, games, simulations & 3D art
            </p>
          </div>
          <Link
            href="/work"
            className="btn btn-ghost hidden sm:inline-flex"
          >
            View All
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 12h14M12 5l7 7-7 7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="project-grid stagger"
          role="list"
          aria-label="Featured projects"
        >
          {featuredProjects.map((project, index) => (
            <motion.article
              key={project.slug}
              className="card card-interactive group"
              role="listitem"
              whileHover={{ y: -4, boxShadow: "var(--shadow-card-hover)" }}
              transition={{ duration: 0.2 }}
            >
              <Link href={`/work/${project.slug}`} className="block" aria-label={`View ${project.name} project`}>
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={project.image?.url!}
                    alt={`Screenshot of ${project.name}`}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    placeholder="blur"
                    blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8/5+hHgAHggJ/PchI7wAAAABJRU5ErkJggg=="
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-bg-primary)]/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" aria-hidden="true" />
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="caption2 text-[var(--color-accent-blue)] font-semibold tracking-wider">
                      {project.category}
                    </span>
                    {project.year && (
                      <span className="caption2 text-[var(--color-text-tertiary)]">
                        {project.year}
                      </span>
                    )}
                  </div>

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
                      View case study
                    </span>
                    <svg className="w-5 h-5 text-[var(--color-text-tertiary)] group-hover:text-[var(--color-accent-blue)] transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M5 12h14M12 5l7 7-7 7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mt-16"
        >
          <Link
            href="/work"
            className="btn btn-secondary inline-flex"
          >
            View All Projects
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 12h14M12 5l7 7-7 7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}