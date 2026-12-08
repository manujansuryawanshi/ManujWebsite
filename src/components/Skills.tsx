"use client";

import { motion } from "framer-motion";
import { owner } from "@/lib/projects";
import { SocialIcons } from "./SocialIcons";

const skillCategories = [
  {
    title: "Game Engines & XR",
    icon: SocialIcons.Gamepad2,
    color: "var(--color-accent-primary)",
    skills: [
      { name: "Unity (C#)", level: 95 },
      { name: "Unreal Engine (Blueprints)", level: 90 },
      { name: "AR Foundation / ARCore", level: 90 },
      { name: "XR Interaction Toolkit", level: 85 },
      { name: "OpenXR / Meta Quest SDK", level: 85 },
      { name: "Unity Inference Engine (ML)", level: 80 },
    ],
  },
  {
    title: "3D & Technical Art",
    icon: SocialIcons.Box,
    color: "var(--color-accent-secondary)",
    skills: [
      { name: "Blender", level: 90 },
      { name: "Maya", level: 75 },
      { name: "Substance Painter / InstaMAT", level: 85 },
      { name: "Procedural Generation", level: 80 },
      { name: "Shader Writing (HLSL/Shader Graph)", level: 75 },
      { name: "Optimization (Mobile VR/AR)", level: 85 },
    ],
  },
  {
    title: "Game Design & Systems",
    icon: SocialIcons.Cpu,
    color: "var(--color-accent-tertiary)",
    skills: [
      { name: "Gameplay Systems Design", level: 90 },
      { name: "Level & Puzzle Design", level: 85 },
      { name: "Input & Control Schemes", level: 85 },
      { name: "Player Psychology & UX", level: 80 },
      { name: "Paper Prototyping", level: 85 },
      { name: "Design Documentation", level: 90 },
    ],
  },
  {
    title: "Programming & Tools",
    icon: SocialIcons.Code,
    color: "var(--color-accent-quaternary)",
    skills: [
      { name: "C#", level: 90 },
      { name: "Python (Tools/ML)", level: 70 },
      { name: "Git / Version Control", level: 85 },
      { name: "CI/CD Pipelines", level: 70 },
      { name: "Custom Editor Tools", level: 80 },
      { name: "Performance Profiling", level: 80 },
    ],
  },
  {
    title: "Visual Design & Motion",
    icon: SocialIcons.Palette,
    color: "var(--color-accent-primary)",
    skills: [
      { name: "Figma (UI/UX)", level: 85 },
      { name: "After Effects", level: 80 },
      { name: "Premiere Pro", level: 75 },
      { name: "Photoshop / Illustrator", level: 80 },
      { name: "Nuke (Compositing)", level: 70 },
      { name: "Typography & Layout", level: 85 },
    ],
  },
  {
    title: "Research & Process",
    icon: SocialIcons.Layers,
    color: "var(--color-accent-secondary)",
    skills: [
      { name: "User Research & Testing", level: 85 },
      { name: "Ethnographic Research", level: 80 },
      { name: "Data Visualization", level: 75 },
      { name: "Semiotic Analysis", level: 75 },
      { name: "Design Systems", level: 80 },
      { name: "Academic Writing (IEEE)", level: 80 },
    ],
  },
];

const softSkills = [
  "Cross-disciplinary Collaboration",
  "Rapid Prototyping",
  "Design Thinking",
  "Systems Thinking",
  "Cultural Sensitivity in Design",
  "Mentoring & Knowledge Sharing",
  "Public Speaking & Presentation",
  "Project Planning & Risk Management",
];

export function Skills() {
  return (
    <section
      id="skills"
      className="section-padding relative"
      aria-labelledby="skills-title"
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
            Expertise
          </span>
          <h2 id="skills-title" className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4">
            Skills & <span className="gradient-text">Technologies</span>
          </h2>
          <p className="text-[var(--color-text-secondary)] text-lg">
            A multidisciplinary toolkit built across game development, XR, 3D art, and design research.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid lg:grid-cols-2 gap-8 mb-16"
        >
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: catIndex * 0.08 }}
              className="p-6 rounded-[var(--radius-xl)] bg-[var(--color-bg-card)] border border-[var(--color-border-subtle)] hover:border-[var(--color-accent-primary)]/30 transition-all h-full"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-lg" style={{ backgroundColor: `${category.color}20` }}>
                  <category.icon className="w-6 h-6" style={{ color: category.color }} aria-hidden="true" />
                </div>
                <h3 className="text-xl font-bold text-[var(--color-text-primary)]">{category.title}</h3>
              </div>
              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: catIndex * 0.08 + skillIndex * 0.05 }}
                    className="skill-bar"
                  >
                    <div className="flex justify-between mb-1.5">
                      <span className="text-sm font-medium text-[var(--color-text-primary)]">{skill.name}</span>
                      <span className="text-sm font-mono text-[var(--color-text-muted)]">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-[var(--color-bg-tertiary)] rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: catIndex * 0.08 + skillIndex * 0.05 + 0.3, ease: [0.16, 1, 0.3, 1] }}
                        className="h-full rounded-full"
                        style={{
                          background: `linear-gradient(90deg, ${category.color}, ${category.color}80)`,
                          boxShadow: `0 0 10px ${category.color}80`,
                        }}
                        role="progressbar"
                        aria-valuenow={skill.level}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-label={`${skill.name} proficiency: ${skill.level}%`}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <h3 className="text-2xl font-bold text-center mb-8">Core Competencies</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {softSkills.map((skill, index) => (
              <motion.span
                key={skill}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="px-4 py-2 rounded-full bg-[var(--color-bg-card)] border border-[var(--color-border-subtle)] text-[var(--color-text-secondary)] hover:border-[var(--color-accent-primary)] hover:text-[var(--color-accent-primary)] text-sm font-medium transition-all cursor-default"
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 grid md:grid-cols-3 gap-6"
        >
          {[
            { icon: SocialIcons.Zap, title: "Performance Obsessed", desc: "Shipping 72+ FPS on mobile VR. Every ms counts.", color: "var(--color-accent-tertiary)" },
            { icon: SocialIcons.Camera, title: "Spatial First", desc: "Designing for 6DoF, room-scale, and embodied interaction.", color: "var(--color-accent-secondary)" },
            { icon: SocialIcons.Film, title: "Story Through Systems", desc: "Mechanics, narrative, and culture woven into one experience.", color: "var(--color-accent-quaternary)" },
          ].map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-6 rounded-[var(--radius-xl)] bg-[var(--color-bg-card)] border border-[var(--color-border-subtle)] hover:border-[var(--color-accent-primary)]/30 transition-all relative overflow-hidden group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-transparent via-[var(--color-accent-primary)]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" aria-hidden="true" />
              <div className="relative z-10">
                <div className="p-3 rounded-lg mb-4" style={{ backgroundColor: `${item.color}20` }}>
                  <item.icon className="w-6 h-6" style={{ color: item.color }} aria-hidden="true" />
                </div>
                <h4 className="text-lg font-bold text-[var(--color-text-primary)] mb-2">{item.title}</h4>
                <p className="text-[var(--color-text-secondary)] text-sm">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}