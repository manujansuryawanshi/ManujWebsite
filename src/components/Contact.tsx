"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import { owner } from "@/lib/projects";
import { SocialIcons } from "./SocialIcons";

const EMAILJS_CONFIG = {
  serviceId: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "YOUR_SERVICE_ID",
  templateId: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "YOUR_TEMPLATE_ID",
  publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "YOUR_PUBLIC_KEY",
};

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMessage("");

    try {
      await emailjs.send(
        EMAILJS_CONFIG.serviceId,
        EMAILJS_CONFIG.templateId,
        {
          from_name: formData.name,
          from_email: formData.email,
          subject: formData.subject,
          message: formData.message,
          to_email: owner.email,
        },
        EMAILJS_CONFIG.publicKey
      );
      setStatus("success");
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (error) {
      setStatus("error");
      setErrorMessage("Failed to send message. Please try again or email me directly.");
      console.error("EmailJS error:", error);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <section
      id="contact"
      className="section-padding relative"
      aria-labelledby="contact-title"
    >
      <div className="mesh-gradient" aria-hidden="true" />
      <div className="noise-overlay" aria-hidden="true" />

      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start"
        >
          <div>
            <span className="inline-block px-4 py-2 rounded-full bg-[var(--color-accent-primary)]/10 text-[var(--color-accent-primary)] text-sm font-medium mb-4">
              Get In Touch
            </span>
            <h2 id="contact-title" className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              Let's <span className="gradient-text">Create Together</span>
            </h2>
            <p className="text-[var(--color-text-secondary)] text-lg mb-8 leading-relaxed">
              I'm always open to discussing new projects, creative collaborations, or opportunities in XR, game design, and 3D.
              Whether you have a specific brief or just want to explore ideas, feel free to reach out.
            </p>

            <div className="space-y-6 mb-10">
              <div className="flex items-start gap-4 p-5 rounded-[var(--radius-lg)] bg-[var(--color-bg-card)] border border-[var(--color-border-subtle)] hover:border-[var(--color-accent-primary)]/50 transition-all">
                <div className="p-3 rounded-lg bg-[var(--color-accent-primary)]/10">
                  <SocialIcons.Mail className="w-6 h-6 text-[var(--color-accent-primary)]" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-semibold text-[var(--color-text-primary)]">Email</h3>
                  <a href={`mailto:${owner.email}`} className="text-[var(--color-accent-primary)] hover:underline mt-1 inline-block">
                    {owner.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 p-5 rounded-[var(--radius-lg)] bg-[var(--color-bg-card)] border border-[var(--color-border-subtle)] hover:border-[var(--color-accent-secondary)]/50 transition-all">
                <div className="p-3 rounded-lg bg-[var(--color-accent-secondary)]/10">
                  <SocialIcons.MapPin className="w-6 h-6 text-[var(--color-accent-secondary)]" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-semibold text-[var(--color-text-primary)]">Location</h3>
                  <p className="text-[var(--color-text-secondary)] mt-1">{owner.location}</p>
                  <p className="text-[var(--color-text-muted)] text-sm mt-0.5">Open to remote & on-site</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-5 rounded-[var(--radius-lg)] bg-[var(--color-bg-card)] border border-[var(--color-border-subtle)] hover:border-[var(--color-accent-tertiary)]/50 transition-all">
                <div className="p-3 rounded-lg bg-[var(--color-accent-tertiary)]/10">
                  <SocialIcons.Send className="w-6 h-6 text-[var(--color-accent-tertiary)]" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-semibold text-[var(--color-text-primary)]">Availability</h3>
                  <p className="text-[var(--color-text-secondary)] mt-1">Freelance & Full-time</p>
                  <p className="text-[var(--color-text-muted)] text-sm mt-0.5">Currently finishing M.Des (2027)</p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <a href={owner.links.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-5 py-3 rounded-lg bg-[var(--color-bg-card)] border border-[var(--color-border-subtle)] text-[var(--color-text-secondary)] hover:border-[var(--color-accent-primary)] hover:text-[var(--color-accent-primary)] transition-all focus-visible">
                <SocialIcons.Linkedin className="w-5 h-5" aria-hidden="true" />
                LinkedIn
              </a>
              <a href={owner.links.behance} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-5 py-3 rounded-lg bg-[var(--color-bg-card)] border border-[var(--color-border-subtle)] text-[var(--color-text-secondary)] hover:border-[var(--color-accent-secondary)] hover:text-[var(--color-accent-secondary)] transition-all focus-visible">
                <SocialIcons.Behance className="w-5 h-5" aria-hidden="true" />
                Behance
              </a>
              <a href={owner.links.youtube} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-5 py-3 rounded-lg bg-[var(--color-bg-card)] border border-[var(--color-border-subtle)] text-[var(--color-text-secondary)] hover:border-[var(--color-accent-tertiary)] hover:text-[var(--color-accent-tertiary)] transition-all focus-visible">
                <SocialIcons.Youtube className="w-5 h-5" aria-hidden="true" />
                YouTube
              </a>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} className="space-y-6" noValidate>
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">
                    Name <span className="text-[var(--color-accent-primary)]" aria-hidden="true">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg bg-[var(--color-bg-tertiary)] border border-[var(--color-border-subtle)] text-[var(--color-text-primary)] placeholder-[var(--color-text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent-primary)] focus:border-transparent transition-all disabled:opacity-50"
                    placeholder="Your name"
                    disabled={status === "sending"}
                    aria-required="true"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">
                    Email <span className="text-[var(--color-accent-primary)]" aria-hidden="true">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg bg-[var(--color-bg-tertiary)] border border-[var(--color-border-subtle)] text-[var(--color-text-primary)] placeholder-[var(--color-text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent-primary)] focus:border-transparent transition-all disabled:opacity-50"
                    placeholder="your@email.com"
                    disabled={status === "sending"}
                    aria-required="true"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">
                  Subject <span className="text-[var(--color-accent-primary)]" aria-hidden="true">*</span>
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg bg-[var(--color-bg-tertiary)] border border-[var(--color-border-subtle)] text-[var(--color-text-primary)] placeholder-[var(--color-text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent-primary)] focus:border-transparent transition-all disabled:opacity-50"
                  placeholder="Project inquiry / Collaboration / Just saying hi"
                  disabled={status === "sending"}
                  aria-required="true"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">
                  Message <span className="text-[var(--color-accent-primary)]" aria-hidden="true">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg bg-[var(--color-bg-tertiary)] border border-[var(--color-border-subtle)] text-[var(--color-text-primary)] placeholder-[var(--color-text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent-primary)] focus:border-transparent transition-all resize-none disabled:opacity-50"
                  placeholder="Tell me about your project, idea, or just say hello..."
                  disabled={status === "sending"}
                  aria-required="true"
                />
              </div>

              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-[var(--color-accent-primary)] via-[var(--color-accent-quaternary)] to-[var(--color-accent-secondary)] text-[var(--color-text-on-accent)] font-semibold text-lg flex items-center justify-center gap-2 hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-[var(--color-accent-primary)] focus:ring-offset-2 focus:ring-offset-[var(--color-bg-primary)] transition-all disabled:cursor-not-allowed disabled:opacity-50 shadow-[var(--shadow-glow)]"
              >
                {status === "sending" && <SocialIcons.Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />}
                {status !== "sending" && <SocialIcons.Send className="w-5 h-5" aria-hidden="true" />}
                <span>
                  {status === "sending" ? "Sending..." : "Send Message"}
                </span>
              </button>

              {status === "success" && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex items-center gap-3 p-4 rounded-lg bg-[var(--color-accent-secondary)]/10 border border-[var(--color-accent-secondary)]/30 text-[var(--color-accent-secondary)]"
                  role="alert"
                >
                  <SocialIcons.CheckCircle className="w-5 h-5 flex-shrink-0" aria-hidden="true" />
                  <span className="font-medium">Message sent successfully! I'll get back to you soon.</span>
                </motion.div>
              )}

              {status === "error" && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex items-center gap-3 p-4 rounded-lg bg-[var(--color-accent-primary)]/10 border border-[var(--color-accent-primary)]/30 text-[var(--color-accent-primary)]"
                  role="alert"
                >
                  <SocialIcons.AlertCircle className="w-5 h-5 flex-shrink-0" aria-hidden="true" />
                  <span className="font-medium">{errorMessage}</span>
                </motion.div>
              )}

              <p className="text-xs text-[var(--color-text-muted)] text-center">
                By submitting this form, you agree to your data being processed by EmailJS per their{" "}
                <a href="https://www.emailjs.com/privacy-policy/" target="_blank" rel="noopener noreferrer" className="underline hover:text-[var(--color-accent-primary)]">Privacy Policy</a>.
              </p>
            </form>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}