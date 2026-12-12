"use client";

import { useState } from "react";
import {
  FiArrowUp,
  FiArrowUpRight,
  FiCheck,
  FiCopy,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiMapPin,
  FiPhone,
} from "react-icons/fi";
import { personalInfo } from "@/lib/data";
import MarginNote from "./MarginNote";
import GradientWord from "./GradientWord";
import { useTheme } from "./ThemeProvider";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const { theme } = useTheme();
  const isLight = theme === "light";

  const handleCopy = () => {
    navigator.clipboard?.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section id="contact" className="relative w-full">
      <MarginNote text="Replies fast — drop a hi!" className="top-16" rotate={-2} />

      {/* Section Strip */}
      <div
        className="px-6 sm:px-8 py-4 flex items-center justify-between"
        style={{ borderBottom: "1px solid var(--arch-border)" }}
      >
        <span
          className="font-mono-tech text-[11px] tracking-[0.14em]"
          style={{ color: "var(--arch-rose)" }}
        >
          08 · Say hello
        </span>
        <span
          className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full font-mono-tech text-[11px]"
          style={{
            backgroundColor: isLight
              ? "rgba(5, 150, 105, 0.1)"
              : "rgba(52, 211, 153, 0.14)",
            border: isLight
              ? "1px solid rgba(5, 150, 105, 0.25)"
              : "1px solid rgba(52, 211, 153, 0.32)",
            color: isLight ? "#059669" : "#34D399",
          }}
        >
          <span
            className="w-1.5 h-1.5 rounded-full animate-pulse"
            style={{ backgroundColor: isLight ? "#059669" : "#34D399" }}
          />
          Open to opportunities
        </span>
      </div>

      {/* Main CTA Block */}
      <div
        className="px-6 sm:px-8 py-12 sm:py-16 text-center flex flex-col items-center"
        style={{ borderBottom: "1px solid var(--arch-border)" }}
      >
        <h2
          className="font-heading italic text-4xl sm:text-5xl leading-[1.05] mb-3"
          style={{ color: "var(--arch-text)" }}
        >
          Let&apos;s{" "}
          <GradientWord
            variant="contact"
            className="font-body not-italic font-bold tracking-tight"
          >
            chat!
          </GradientWord>
        </h2>

        <p
          className="text-sm max-w-md leading-relaxed mb-7"
          style={{ color: "var(--arch-text-muted)" }}
        >
          Always happy to talk frontend craft, side projects, or full-time
          roles. Drop a message anytime.
        </p>

        {/* Email + Copy Pill */}
        <div
          className="flex flex-wrap items-center justify-center gap-2 p-1.5 rounded-2xl max-w-full"
          style={{
            backgroundColor: "var(--arch-surface-elevated)",
            border: "1px solid var(--arch-border-strong)",
          }}
        >
          <a
            href={`mailto:${personalInfo.email}`}
            className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-xl text-xs sm:text-sm font-mono-tech transition-colors hover:bg-[var(--arch-accent-soft)] break-all"
            style={{ color: "var(--arch-text)" }}
          >
            <span
              className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
              style={{
                backgroundColor: isLight
                  ? "rgba(234, 67, 53, 0.1)"
                  : "rgba(251, 113, 133, 0.16)",
                border: isLight
                  ? "1px solid rgba(234, 67, 53, 0.25)"
                  : "1px solid rgba(251, 113, 133, 0.34)",
                color: isLight ? "#EA4335" : "#FB7185",
              }}
            >
              <FiMail size={14} />
            </span>
            {personalInfo.email}
            <FiArrowUpRight size={14} style={{ color: "var(--arch-text-dim)" }} />
          </a>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl font-mono-tech text-xs transition-colors cursor-pointer"
            style={{
              backgroundColor: copied
                ? "var(--arch-accent-soft)"
                : "var(--arch-surface)",
              border: "1px solid var(--arch-border)",
              color: copied ? "var(--arch-accent)" : "var(--arch-text-muted)",
            }}
          >
            {copied ? <FiCheck size={13} /> : <FiCopy size={13} />}
            {copied ? "Copied" : "Copy"}
          </button>
        </div>

        {/* Phone & Location */}
        <div
          className="mt-6 flex flex-wrap items-center justify-center gap-4 font-mono-tech text-xs"
          style={{ color: "var(--arch-text-dim)" }}
        >
          <a
            href={`tel:${personalInfo.phone.replace(/\s+/g, "")}`}
            className="inline-flex items-center gap-1.5 hover:underline"
            style={{ color: "var(--arch-text-muted)" }}
          >
            <FiPhone
              size={12}
              style={{ color: isLight ? "#059669" : "#34D399" }}
            />
            {personalInfo.phone}
          </a>
          <span>/</span>
          <span
            className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full"
            style={{
              backgroundColor: isLight
                ? "rgba(217, 119, 6, 0.1)"
                : "rgba(251, 191, 36, 0.14)",
              border: isLight
                ? "1px solid rgba(217, 119, 6, 0.25)"
                : "1px solid rgba(251, 191, 36, 0.3)",
              color: isLight ? "#D97706" : "#FBBF24",
            }}
          >
            <FiMapPin size={11} />
            {personalInfo.location}
          </span>
        </div>
      </div>

      {/* Footer Bar */}
      <footer className="px-8 sm:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div
          className="font-mono-tech text-[11px]"
          style={{ color: "var(--arch-text-dim)" }}
        >
          Made with care &amp; lots of coffee · &copy; {new Date().getFullYear()}{" "}
          {personalInfo.firstName}
        </div>

        <div className="flex items-center gap-4">
          {personalInfo.socials.map((social) => {
            const iconMap = {
              github: {
                icon: <FiGithub size={12} />,
                color: isLight ? "#6E40C9" : "#A78BFA",
                bg: isLight ? "rgba(110, 64, 201, 0.1)" : "rgba(167, 139, 250, 0.16)",
              },
              linkedin: {
                icon: <FiLinkedin size={12} />,
                color: isLight ? "#0A66C2" : "#38BDF8",
                bg: isLight ? "rgba(10, 102, 194, 0.1)" : "rgba(56, 189, 248, 0.16)",
              },
              email: {
                icon: <FiMail size={12} />,
                color: isLight ? "#EA4335" : "#FB7185",
                bg: isLight ? "rgba(234, 67, 53, 0.1)" : "rgba(251, 113, 133, 0.16)",
              },
              twitter: {
                icon: (
                  <svg
                    width={11}
                    height={11}
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                ),
                color: isLight ? "#0284C7" : "#38BDF8",
                bg: isLight ? "rgba(2, 132, 199, 0.1)" : "rgba(56, 189, 248, 0.16)",
              },
            } as const;
            const cfg = iconMap[social.icon];

            return (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-mono-tech text-[11px] uppercase tracking-[0.08em] transition-colors hover:opacity-85"
                style={{
                  backgroundColor: cfg.bg,
                  color: "var(--arch-text)",
                }}
              >
                <span style={{ color: cfg.color }}>{cfg.icon}</span>
                {social.label}
              </a>
            );
          })}

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="w-8 h-8 rounded-full flex items-center justify-center transition-colors cursor-pointer hover:bg-[var(--arch-accent-soft)]"
            style={{
              border: "1px solid var(--arch-border-strong)",
              color: "var(--arch-text)",
            }}
          >
            <FiArrowUp size={14} />
          </button>
        </div>
      </footer>
    </section>
  );
}
