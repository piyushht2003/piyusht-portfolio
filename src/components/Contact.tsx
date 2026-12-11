"use client";

import { useState } from "react";
import { FiArrowUp, FiArrowUpRight, FiCheck, FiCopy, FiMail } from "react-icons/fi";
import { personalInfo } from "@/lib/data";
import MarginNote from "./MarginNote";

export default function Contact() {
  const [copied, setCopied] = useState(false);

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
          style={{ color: "var(--arch-accent)" }}
        >
          06 · Say hello
        </span>
        <span
          className="inline-flex items-center gap-2 font-mono-tech text-[11px]"
          style={{ color: "var(--arch-text-muted)" }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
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
          <span className="font-body not-italic font-bold tracking-tight">
            chat!
          </span>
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
            className="inline-flex items-center gap-2.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-mono-tech transition-colors hover:bg-[var(--arch-accent-soft)] break-all"
            style={{ color: "var(--arch-text)" }}
          >
            <FiMail size={14} style={{ color: "var(--arch-accent)" }} />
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
            className="hover:underline"
            style={{ color: "var(--arch-text-muted)" }}
          >
            {personalInfo.phone}
          </a>
          <span>/</span>
          <span>{personalInfo.location}</span>
        </div>
      </div>

      {/* Footer Bar */}
      <footer className="px-6 sm:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div
          className="font-mono-tech text-[11px]"
          style={{ color: "var(--arch-text-dim)" }}
        >
          Made with care &amp; lots of coffee · &copy; {new Date().getFullYear()}{" "}
          {personalInfo.firstName}
        </div>

        <div className="flex items-center gap-5">
          {personalInfo.socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono-tech text-[11px] uppercase tracking-[0.12em] transition-colors hover:underline"
              style={{ color: "var(--arch-text-muted)" }}
            >
              {social.label}
            </a>
          ))}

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
