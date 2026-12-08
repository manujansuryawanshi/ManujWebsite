"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import { owner } from "@/lib/projects";
import { SocialIcons } from "./SocialIcons";

const EMAILJS_CONFIG = {
  serviceId: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "service_0b85hen",
  templateId: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "template_8uod84z",
  publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "Y4g9zMYoib0_nRlmo",
};

export function ContactForm() {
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
    <div className="container">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        className="max-w-3xl mx-auto text-center mb-16"
      >
        <h1 className="display-1 text-[var(--color-text-primary)] mb-6">
          Contact
        </h1>
        <p className="callout text-[var(--color-text-secondary)] leading-relaxed">
          I'm always open to discussing new projects, creative collaborations, or opportunities in XR, game design, and 3D. Whether you have a specific brief or just want to explore ideas, feel free to reach out.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ delay: 0.1 }}
        className="grid lg:grid-cols-3 gap-12 mb-16"
      >
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="card p-6"
        >
          <SocialIcons.Mail className="w-8 h-8 text-[var(--color-accent-blue)] mb-4" aria-hidden="true" />
          <h3 className="title3 text-[var(--color-text-primary)] mb-2">Email</h3>
          <a href={`mailto:${owner.email}`} className="body text-[var(--color-accent-blue)] hover:underline">
            {owner.email}
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="card p-6"
        >
          <SocialIcons.MapPin className="w-8 h-8 text-[var(--color-accent-blue)] mb-4" aria-hidden="true" />
          <h3 className="title3 text-[var(--color-text-primary)] mb-2">Location</h3>
          <p className="body text-[var(--color-text-secondary)]">{owner.location}</p>
          <p className="caption1 text-[var(--color-text-tertiary)] mt-1">Open to remote & on-site</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="card p-6"
        >
          <SocialIcons.Send className="w-8 h-8 text-[var(--color-accent-blue)] mb-4" aria-hidden="true" />
          <h3 className="title3 text-[var(--color-text-primary)] mb-2">Availability</h3>
          <p className="body text-[var(--color-text-secondary)]">Freelance & Full-time</p>
          <p className="caption1 text-[var(--color-text-tertiary)] mt-1">Currently finishing M.Des (2027)</p>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ delay: 0.2 }}
        className="max-w-2xl mx-auto"
      >
        <form onSubmit={handleSubmit} className="space-y-6" noValidate>
          <div className="grid sm:grid-cols-2 gap-6">
            <div>
              <label htmlFor="name" className="block caption1 text-[var(--color-text-secondary)] mb-2">
                Name <span className="text-[var(--color-accent-blue)]" aria-hidden="true">*</span>
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl bg-[var(--color-bg-tertiary)] border border-[var(--color-separator)] text-[var(--color-text-primary)] placeholder-[var(--color-text-tertiary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent-blue)] focus:border-transparent transition-all disabled:opacity-50"
                placeholder="Your name"
                disabled={status === "sending"}
                aria-required="true"
              />
            </div>
            <div>
              <label htmlFor="email" className="block caption1 text-[var(--color-text-secondary)] mb-2">
                Email <span className="text-[var(--color-accent-blue)]" aria-hidden="true">*</span>
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl bg-[var(--color-bg-tertiary)] border border-[var(--color-separator)] text-[var(--color-text-primary)] placeholder-[var(--color-text-tertiary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent-blue)] focus:border-transparent transition-all disabled:opacity-50"
                placeholder="your@email.com"
                disabled={status === "sending"}
                aria-required="true"
              />
            </div>
          </div>

          <div>
            <label htmlFor="subject" className="block caption1 text-[var(--color-text-secondary)] mb-2">
              Subject <span className="text-[var(--color-accent-blue)]" aria-hidden="true">*</span>
            </label>
            <input
              type="text"
              id="subject"
              name="subject"
              required
              value={formData.subject}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl bg-[var(--color-bg-tertiary)] border border-[var(--color-separator)] text-[var(--color-text-primary)] placeholder-[var(--color-text-tertiary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent-blue)] focus:border-transparent transition-all disabled:opacity-50"
              placeholder="Project inquiry / Collaboration / Just saying hi"
              disabled={status === "sending"}
              aria-required="true"
            />
          </div>

          <div>
            <label htmlFor="message" className="block caption1 text-[var(--color-text-secondary)] mb-2">
              Message <span className="text-[var(--color-accent-blue)]" aria-hidden="true">*</span>
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={5}
              value={formData.message}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl bg-[var(--color-bg-tertiary)] border border-[var(--color-separator)] text-[var(--color-text-primary)] placeholder-[var(--color-text-tertiary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent-blue)] focus:border-transparent transition-all resize-none disabled:opacity-50"
              placeholder="Tell me about your project, idea, or just say hello..."
              disabled={status === "sending"}
              aria-required="true"
            />
          </div>

          <button
            type="submit"
            disabled={status === "sending"}
            className="w-full btn btn-primary py-4"
          >
            {status === "sending" && (
              <>
                <svg className="w-5 h-5 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" strokeWidth="3" stroke="currentColor" strokeDasharray="31.4 31.4" strokeLinecap="round" />
                </svg>
                Sending...
              </>
            )}
            {status !== "sending" && (
              <>
                <SocialIcons.Send className="w-5 h-5" aria-hidden="true" />
                Send Message
              </>
            )}
          </button>

          {status === "success" && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-4 rounded-xl bg-[var(--color-accent-blue)]/10 border border-[var(--color-accent-blue)]/20 text-[var(--color-accent-blue)]"
              role="alert"
            >
              <div className="flex items-center gap-3">
                <SocialIcons.CheckCircle className="w-6 h-6 flex-shrink-0" aria-hidden="true" />
                <span className="body font-medium">Message sent successfully! I'll get back to you soon.</span>
              </div>
            </motion.div>
          )}

          {status === "error" && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-4 rounded-xl bg-[var(--color-accent-blue)]/10 border border-[var(--color-accent-blue)]/20 text-[var(--color-accent-blue)]"
              role="alert"
            >
              <div className="flex items-center gap-3">
                <SocialIcons.AlertCircle className="w-6 h-6 flex-shrink-0" aria-hidden="true" />
                <span className="body font-medium">{errorMessage}</span>
              </div>
            </motion.div>
          )}

          <p className="caption2 text-[var(--color-text-tertiary)] text-center">
            By submitting this form, you agree to your data being processed by EmailJS per their{" "}
            <a href="https://www.emailjs.com/privacy-policy/" target="_blank" rel="noopener noreferrer" className="underline hover:text-[var(--color-accent-blue)]">Privacy Policy</a>.
          </p>
        </form>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ delay: 0.3 }}
        className="mt-16 text-center"
      >
        <p className="caption1 text-[var(--color-text-tertiary)] mb-4">Or connect directly</p>
        <div className="flex items-center justify-center gap-4">
          <a href={owner.links.linkedin} target="_blank" rel="noopener noreferrer" className="p-3 rounded-xl bg-[var(--color-bg-tertiary)] hover:bg-[var(--color-border-subtle)] text-[var(--color-text-secondary)] hover:text-[var(--color-accent-blue)] transition-all focus-visible" aria-label="LinkedIn">
            <SocialIcons.Linkedin className="w-6 h-6" aria-hidden="true" />
          </a>
          <a href={owner.links.behance} target="_blank" rel="noopener noreferrer" className="p-3 rounded-xl bg-[var(--color-bg-tertiary)] hover:bg-[var(--color-border-subtle)] text-[var(--color-text-secondary)] hover:text-[var(--color-accent-blue)] transition-all focus-visible" aria-label="Behance">
            <SocialIcons.Behance className="w-6 h-6" aria-hidden="true" />
          </a>
          <a href={owner.links.youtube} target="_blank" rel="noopener noreferrer" className="p-3 rounded-xl bg-[var(--color-bg-tertiary)] hover:bg-[var(--color-border-subtle)] text-[var(--color-text-secondary)] hover:text-[var(--color-accent-blue)] transition-all focus-visible" aria-label="YouTube">
            <SocialIcons.Youtube className="w-6 h-6" aria-hidden="true" />
          </a>
        </div>
      </motion.div>
    </div>
  );
}