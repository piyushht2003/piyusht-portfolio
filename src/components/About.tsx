"use client";

import { useState } from "react";
import {
  FiArrowUpRight,
  FiCheck,
  FiCompass,
  FiCopy,
  FiGithub,
  FiLayout,
  FiLinkedin,
  FiMail,
  FiMapPin,
  FiPhone,
  FiZap,
} from "react-icons/fi";
import { personalInfo, education } from "@/lib/data";
import MarginNote from "./MarginNote";
import GradientWord from "./GradientWord";
import { useTheme } from "./ThemeProvider";

const techMarquee = [
  "TypeScript",
  "Next.js",
  "React",
  "Three.js",
  "GSAP",
  "Framer Motion",
  "Redux Toolkit",
  "Tailwind CSS",
  "Node.js",
  "Firebase",
  "Lenis",
];

export default function About() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const { theme } = useTheme();
  const isLight = theme === "light";

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(personalInfo.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 1800);
  };

  const githubHref =
    personalInfo.socials.find((s) => s.icon === "github")?.href ||
    "https://github.com/piyushht2003";
  const linkedinHref =
    personalInfo.socials.find((s) => s.icon === "linkedin")?.href ||
    "https://www.linkedin.com/in/piyush-singh-thakur/";

  return (
    <section
      id="about"
      className="relative w-full"
      style={{ borderBottom: "1px solid var(--arch-border)" }}
    >
      <MarginNote text="A quick note on how I build" className="top-20" rotate={-3} />

      {/* Top Section Strip */}
      <div
        className="px-6 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-3"
        style={{ borderBottom: "1px solid var(--arch-border)" }}
      >
        <span
          className="font-mono-tech text-[11px] tracking-[0.14em]"
          style={{ color: "var(--arch-sky)" }}
        >
          01 · About
        </span>
        <div
          className="flex flex-wrap items-center gap-3 font-mono-tech text-[11px]"
          style={{ color: "var(--arch-text-muted)" }}
        >
          <span
            className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full"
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
          <span style={{ color: "var(--arch-text-dim)" }}>•</span>
          <span>
            {education.degree} {education.field.split("&")[0].trim()} &apos;
            {education.graduationYear.slice(-2)}
          </span>
        </div>
      </div>

      {/* Narrative Editorial Block (inspired by akoder.xyz About style, original content) */}
      <div className="px-6 sm:px-8 py-10 sm:py-12">
        <div className="flex items-center gap-3 mb-7">
          <h2
            className="font-heading italic text-3xl sm:text-4xl leading-tight"
            style={{ color: "var(--arch-text)" }}
          >
            Hey, I&apos;m{" "}
            <GradientWord variant="about">Piyush</GradientWord>
          </h2>
          <span
            className="font-mono-tech text-[10px] uppercase tracking-[0.16em] px-2.5 py-1 rounded-full"
            style={{
              backgroundColor: "var(--arch-sky-soft)",
              border: "1px solid var(--arch-sky-border)",
              color: "var(--arch-sky)",
            }}
          >
            Frontend Dev
          </span>
        </div>

        <ul className="flex flex-col gap-5">
          <li className="flex items-start gap-3.5">
            <span
              className="mt-0.5 w-8 h-8 rounded-xl flex items-center justify-center shrink-0"
              style={{
                backgroundColor: "var(--arch-sky-soft)",
                border: "1px solid var(--arch-sky-border)",
                color: "var(--arch-sky)",
              }}
            >
              <FiLayout size={15} />
            </span>
            <p
              className="text-sm sm:text-[15px] leading-relaxed"
              style={{ color: "var(--arch-text-muted)" }}
            >
              I build{" "}
              <strong
                className="font-semibold"
                style={{ color: "var(--arch-text)" }}
              >
                fast, accessible web interfaces
              </strong>{" "}
              with React, Next.js, and TypeScript — turning ideas into clean,
              responsive products that feel effortless to use.
            </p>
          </li>

          <li className="flex items-start gap-3.5">
            <span
              className="mt-0.5 w-8 h-8 rounded-xl flex items-center justify-center shrink-0"
              style={{
                backgroundColor: "var(--arch-violet-soft)",
                border: "1px solid var(--arch-violet-border)",
                color: "var(--arch-violet)",
              }}
            >
              <FiZap size={15} />
            </span>
            <p
              className="text-sm sm:text-[15px] leading-relaxed"
              style={{ color: "var(--arch-text-muted)" }}
            >
              I sweat the details people actually notice —{" "}
              <strong
                className="font-semibold"
                style={{ color: "var(--arch-text)" }}
              >
                smooth motion, 3D WebGL, and snappy performance
              </strong>{" "}
              with GSAP, Framer Motion, Three.js, and tidy component systems.
            </p>
          </li>

          <li className="flex items-start gap-3.5">
            <span
              className="mt-0.5 w-8 h-8 rounded-xl flex items-center justify-center shrink-0"
              style={{
                backgroundColor: "var(--arch-amber-soft)",
                border: "1px solid var(--arch-amber-border)",
                color: "var(--arch-amber)",
              }}
            >
              <FiCompass size={15} />
            </span>
            <p
              className="text-sm sm:text-[15px] leading-relaxed"
              style={{ color: "var(--arch-text-muted)" }}
            >
              Right now, I&apos;m{" "}
              <strong
                className="font-semibold"
                style={{ color: "var(--arch-text)" }}
              >
                shipping web apps &amp; interactive UI experiments
              </strong>{" "}
              from {personalInfo.location} and looking for full-time frontend
              &amp; creative engineering teams.
            </p>
          </li>
        </ul>

        {/* Education Pill */}
        <div
          className="mt-8 inline-flex flex-wrap items-center gap-2 px-3.5 py-2 rounded-lg font-mono-tech text-xs"
          style={{
            backgroundColor: "var(--arch-surface-elevated)",
            border: "1px solid var(--arch-border)",
            color: "var(--arch-text-muted)",
          }}
        >
          <span style={{ color: "var(--arch-sky)" }}>edu</span>
          <span>
            {education.degree} in {education.field} — {education.institution} (
            {education.graduationYear})
          </span>
        </div>
      </div>

      {/* 2x2 Hairline Socials & Connect Grid */}
      <div
        className="grid grid-cols-1 sm:grid-cols-2"
        style={{ borderTop: "1px solid var(--arch-border)" }}
      >
        {/* GitHub */}
        <a
          href={githubHref}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center justify-between p-4 sm:px-6 transition-colors duration-200 hover:bg-[var(--arch-surface-hover)]"
          style={{
            borderBottom: "1px solid var(--arch-border)",
          }}
        >
          <div className="flex items-center gap-3.5 min-w-0">
            <span
              className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
              style={{
                backgroundColor: isLight
                  ? "rgba(110, 64, 201, 0.1)"
                  : "rgba(167, 139, 250, 0.16)",
                border: isLight
                  ? "1px solid rgba(110, 64, 201, 0.25)"
                  : "1px solid rgba(167, 139, 250, 0.34)",
                color: isLight ? "#6E40C9" : "#A78BFA",
              }}
            >
              <FiGithub size={16} />
            </span>
            <div className="min-w-0">
              <div
                className="text-sm font-medium"
                style={{ color: "var(--arch-text)" }}
              >
                GitHub
              </div>
              <div
                className="font-mono-tech text-xs truncate"
                style={{ color: "var(--arch-text-muted)" }}
              >
                @piyushht2003
              </div>
            </div>
          </div>
          <FiArrowUpRight
            size={15}
            className="shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            style={{ color: "var(--arch-text-dim)" }}
          />
        </a>

        {/* LinkedIn */}
        <a
          href={linkedinHref}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center justify-between p-4 sm:px-6 transition-colors duration-200 hover:bg-[var(--arch-surface-hover)] sm:border-l"
          style={{
            borderColor: "var(--arch-border)",
            borderBottom: "1px solid var(--arch-border)",
          }}
        >
          <div className="flex items-center gap-3.5 min-w-0">
            <span
              className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
              style={{
                backgroundColor: isLight
                  ? "rgba(10, 102, 194, 0.1)"
                  : "rgba(56, 189, 248, 0.16)",
                border: isLight
                  ? "1px solid rgba(10, 102, 194, 0.25)"
                  : "1px solid rgba(56, 189, 248, 0.34)",
                color: isLight ? "#0A66C2" : "#38BDF8",
              }}
            >
              <FiLinkedin size={16} />
            </span>
            <div className="min-w-0">
              <div
                className="text-sm font-medium"
                style={{ color: "var(--arch-text)" }}
              >
                LinkedIn
              </div>
              <div
                className="font-mono-tech text-xs truncate"
                style={{ color: "var(--arch-text-muted)" }}
              >
                /in/piyush-singh-thakur
              </div>
            </div>
          </div>
          <FiArrowUpRight
            size={15}
            className="shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            style={{ color: "var(--arch-text-dim)" }}
          />
        </a>

        {/* Email + Copy */}
        <div
          className="flex items-center justify-between p-4 sm:px-6 border-b sm:border-b-0"
          style={{ borderColor: "var(--arch-border)" }}
        >
          <a
            href={`mailto:${personalInfo.email}`}
            className="flex items-center gap-3.5 min-w-0 group"
          >
            <span
              className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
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
              <FiMail size={16} />
            </span>
            <div className="min-w-0">
              <div
                className="text-sm font-medium group-hover:underline"
                style={{ color: "var(--arch-text)" }}
              >
                Email
              </div>
              <div
                className="font-mono-tech text-xs truncate"
                style={{ color: "var(--arch-text-muted)" }}
              >
                {personalInfo.email}
              </div>
            </div>
          </a>
          <button
            type="button"
            onClick={handleCopyEmail}
            aria-label="Copy email address"
            className="ml-2 p-2 rounded-lg transition-colors cursor-pointer shrink-0"
            style={{
              backgroundColor: copiedEmail
                ? "var(--arch-accent-soft)"
                : "var(--arch-surface-elevated)",
              border: "1px solid var(--arch-border)",
              color: copiedEmail ? "var(--arch-accent)" : "var(--arch-text-muted)",
            }}
          >
            {copiedEmail ? <FiCheck size={13} /> : <FiCopy size={13} />}
          </button>
        </div>

        {/* Phone */}
        <a
          href={`tel:${personalInfo.phone.replace(/\s+/g, "")}`}
          className="group flex items-center justify-between p-4 sm:px-6 transition-colors duration-200 hover:bg-[var(--arch-surface-hover)] sm:border-l"
          style={{ borderColor: "var(--arch-border)" }}
        >
          <div className="flex items-center gap-3.5 min-w-0">
            <span
              className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
              style={{
                backgroundColor: isLight
                  ? "rgba(5, 150, 105, 0.1)"
                  : "rgba(52, 211, 153, 0.16)",
                border: isLight
                  ? "1px solid rgba(5, 150, 105, 0.25)"
                  : "1px solid rgba(52, 211, 153, 0.34)",
                color: isLight ? "#059669" : "#34D399",
              }}
            >
              <FiPhone size={15} />
            </span>
            <div className="min-w-0">
              <div
                className="text-sm font-medium"
                style={{ color: "var(--arch-text)" }}
              >
                Phone
              </div>
              <div
                className="font-mono-tech text-xs truncate"
                style={{ color: "var(--arch-text-muted)" }}
              >
                {personalInfo.phone}
              </div>
            </div>
          </div>
          <FiArrowUpRight
            size={15}
            className="shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            style={{ color: "var(--arch-text-dim)" }}
          />
        </a>
      </div>

      {/* Bounded Tech Ticker */}
      <div
        className="py-3 relative overflow-hidden flex w-full"
        style={{
          borderTop: "1px solid var(--arch-border)",
          backgroundColor: "var(--arch-surface-elevated)",
        }}
      >
        <div className="flex whitespace-nowrap animate-[marquee_28s_linear_infinite]">
          {techMarquee.map((tech, i) => (
            <div key={`t1-${i}`} className="flex items-center">
              <span
                className="font-mono-tech text-[11px] uppercase tracking-[0.18em] px-5"
                style={{ color: "var(--arch-text-muted)" }}
              >
                {tech}
              </span>
              <span style={{ color: "var(--arch-accent)" }}>•</span>
            </div>
          ))}
        </div>
        <div
          className="flex whitespace-nowrap animate-[marquee_28s_linear_infinite]"
          aria-hidden="true"
        >
          {techMarquee.map((tech, i) => (
            <div key={`t2-${i}`} className="flex items-center">
              <span
                className="font-mono-tech text-[11px] uppercase tracking-[0.18em] px-5"
                style={{ color: "var(--arch-text-muted)" }}
              >
                {tech}
              </span>
              <span style={{ color: "var(--arch-accent)" }}>•</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
