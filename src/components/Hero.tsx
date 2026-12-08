"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { owner } from "@/lib/projects";
import { SocialIcons } from "./SocialIcons";
import Link from "next/link";

const roles = [
  "XR Designer",
  "3D Generalist",
  "Game Designer",
  "Immersive Media Designer",
];

const tools = [
  { name: "Unity", icon: SocialIcons.Gamepad2, color: "#000" },
  { name: "Unreal", icon: SocialIcons.Headset, color: "#0E1128" },
  { name: "Blender", icon: SocialIcons.Palette, color: "#F5792A" },
  { name: "C#", icon: SocialIcons.Code, color: "#239120" },
];

export function Hero() {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [displayedRole, setDisplayedRole] = useState("");
  const [isTyping, setIsTyping] = useState(true);
  const roleRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const role = roles[currentRoleIndex];
    let charIndex = 0;
    setIsTyping(true);
    setDisplayedRole("");

    const typeInterval = setInterval(() => {
      if (charIndex < role.length) {
        setDisplayedRole(role.slice(0, charIndex + 1));
        charIndex++;
      } else {
        clearInterval(typeInterval);
        setIsTyping(false);
        setTimeout(() => {
          setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
        }, 2000);
      }
    }, 80);

    return () => clearInterval(typeInterval);
  }, [currentRoleIndex]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (roleRef.current) {
        const rect = roleRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        roleRef.current.style.transform = `translate(${x * 0.02}px, ${y * 0.02}px)`;
      }
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
      aria-labelledby="hero-title"
    >
      <div className="mesh-gradient" aria-hidden="true" />
      <div className="noise-overlay" aria-hidden="true" />

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="stagger-in">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--color-bg-card)] border border-[var(--color-border-subtle)] mb-6"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--color-accent-primary)] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--color-accent-primary)]" />
              </span>
              <span className="text-sm font-medium text-[var(--color-text-secondary)]">
                Available for freelance & full-time opportunities
              </span>
            </motion.div>

            <h1
              id="hero-title"
              className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold leading-[1.05] mb-6"
            >
              <motion.span
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="block gradient-text"
              >
                Crafting
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="block text-[var(--color-text-primary)]"
              >
                Immersive
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="block"
              >
                <span className="gradient-text">Experiences</span>
              </motion.span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-lg sm:text-xl text-[var(--color-text-secondary)] max-w-xl mb-8 leading-relaxed"
            >
              {owner.bio}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="flex flex-wrap items-center gap-4 mb-12"
            >
              <span className="text-sm font-medium text-[var(--color-text-muted)]">I'm a</span>
              <span className="relative h-8 min-w-[200px]">
                <span ref={roleRef} className="absolute inset-0 flex items-center">
                  <span className="gradient-text font-semibold text-lg">{displayedRole}</span>
                  {isTyping && <span className="ml-1 animate-pulse gradient-text font-semibold text-lg">|</span>}
                </span>
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-wrap items-center gap-4"
            >
              <Link
                href="#work"
                className="group relative px-8 py-4 rounded-xl bg-gradient-to-r from-[var(--color-accent-primary)] via-[var(--color-accent-quaternary)] to-[var(--color-accent-secondary)] text-[var(--color-text-on-accent)] font-semibold text-lg overflow-hidden focus-visible"
              >
                <span className="relative z-10 flex items-center gap-2">
                  View Work
                  <motion.span
                    animate={{ x: [0, 4, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    →
                  </motion.span>
                </span>
                <span className="absolute inset-0 bg-gradient-to-r from-[var(--color-accent-secondary)] via-[var(--color-accent-quaternary)] to-[var(--color-accent-primary)] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </Link>
              <Link
                href="#contact"
                className="px-8 py-4 rounded-xl border-2 border-[var(--color-border-accent)] text-[var(--color-accent-primary)] font-semibold text-lg hover:bg-[var(--color-accent-primary)] hover:text-[var(--color-text-on-accent)] transition-all focus-visible"
              >
                Get In Touch
              </Link>
              <a
                href={owner.cv}
                download
                className="px-6 py-4 rounded-xl bg-[var(--color-bg-card)] border border-[var(--color-border-subtle)] text-[var(--color-text-secondary)] font-medium hover:border-[var(--color-accent-primary)] hover:text-[var(--color-accent-primary)] transition-all focus-visible flex items-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Resume
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="flex flex-wrap items-center gap-6 mt-12 pt-8 border-t border-[var(--color-border-subtle)]"
            >
              {tools.map((tool, index) => (
                <motion.div
                  key={tool.name}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: 0.7 + index * 0.1 }}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[var(--color-bg-card)] border border-[var(--color-border-subtle)] hover:border-[var(--color-accent-primary)] transition-all cursor-default"
                >
                  <tool.icon
                    className="w-5 h-5"
                    style={{ color: tool.color }}
                    aria-hidden="true"
                  />
                  <span className="font-medium text-sm">{tool.name}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>

          <div className="relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotateY: 15 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="relative card-stack"
            >
              <div className="relative aspect-square max-w-lg mx-auto">
                <div className="absolute inset-0 mesh-gradient rounded-[var(--radius-xl)] blur-2xl opacity-50" aria-hidden="true" />
                <div className="absolute inset-0 border border-[var(--color-border-accent)]/30 rounded-[var(--radius-xl)]" aria-hidden="true" />
                
                <div className="relative aspect-square rounded-[var(--radius-xl)] overflow-hidden">
                  <img
                    src={owner.portrait}
                    alt="Manujan Suryawanshi - XR Designer & 3D Generalist"
                    className="w-full h-full object-cover"
                    loading="eager"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-bg-primary)]/60 via-transparent to-transparent" aria-hidden="true" />
                </div>

                <div className="absolute -bottom-6 -left-6 w-24 h-24 rounded-[var(--radius-lg)] bg-gradient-to-br from-[var(--color-accent-primary)] to-[var(--color-accent-quaternary)] flex items-center justify-center shadow-[var(--shadow-glow)] animate-float">
                  <SocialIcons.Gamepad2 className="w-12 h-12 text-[var(--color-text-on-accent)]" aria-hidden="true" />
                </div>

                <div className="absolute -top-4 -right-4 w-20 h-20 rounded-[var(--radius-lg)] bg-[var(--color-bg-card)] border border-[var(--color-border-subtle)] flex items-center justify-center shadow-[var(--shadow-card)] animate-pulse-glow">
                  <SocialIcons.Headset className="w-10 h-10 text-[var(--color-accent-secondary)]" aria-hidden="true" />
                </div>

                <div className="absolute bottom-8 right-8 w-16 h-16 rounded-full bg-[var(--color-accent-secondary)]/20 border border-[var(--color-accent-secondary)]/30 flex items-center justify-center backdrop-blur-sm">
                  <SocialIcons.Palette className="w-8 h-8 text-[var(--color-accent-secondary)]" aria-hidden="true" />
                </div>
              </div>

              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[var(--color-text-muted)]"
                aria-hidden="true"
              >
                <SocialIcons.Mouse className="w-6 h-6" />
                <SocialIcons.ArrowDown className="w-5 h-5 animate-bounce" />
                <span className="text-xs font-medium">Scroll to explore</span>
              </motion.div>
            </motion.div>

            <div className="absolute -inset-4 bg-gradient-to-r from-[var(--color-accent-primary)]/20 via-transparent to-[var(--color-accent-secondary)]/20 rounded-[var(--radius-xl)] blur-3xl -z-10 opacity-50 animate-pulse-glow" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}