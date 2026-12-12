"use client";

import { motion } from "motion/react";
import { FiArrowDown, FiBookOpen, FiMail, FiMapPin } from "react-icons/fi";
import { personalInfo, education } from "@/lib/data";
import { useTheme } from "./ThemeProvider";
import HeroBanner from "./HeroBanner";
import GradientWord from "./GradientWord";

export default function Hero() {
  const { theme } = useTheme();
  const isLight = theme === "light";

  return (
    <section
      id="home"
      className="relative w-full pb-8"
      style={{ borderBottom: "1px solid var(--arch-border)" }}
    >

      {/* Full-Bleed Edge-to-Edge Interactive Dithered Horizon Banner */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full h-56 sm:h-72 overflow-hidden"
        style={{
          borderBottom: "1px solid var(--arch-border)",
        }}
      >
        <HeroBanner />
      </motion.div>

      {/* Hero Introduction */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        className="relative px-6 sm:px-8 pt-7"
      >
        {/* Playful Multiplayer Cursor Badge */}
        <div
          aria-hidden="true"
          className="hidden md:flex flex-col items-start absolute right-10 bottom-2 pointer-events-none select-none animate-[float_5.5s_ease-in-out_infinite]"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 18 18"
            fill="none"
            className="-ml-2 -mb-0.5"
            style={{ color: isLight ? "#0A0A0A" : "#FFFFFF" }}
          >
            <path
              d="M2.5 2L7.2 15.2L9.4 9.6L15 7.4L2.5 2Z"
              fill="currentColor"
              stroke={isLight ? "#FFFFFF" : "#0A0A0A"}
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
          </svg>
          <span
            className="ml-2 px-2.5 py-0.5 rounded-full text-[11px] font-medium shadow-sm"
            style={{
              backgroundColor: isLight ? "#0A0A0A" : "#FFFFFF",
              color: isLight ? "#FFFFFF" : "#0A0A0A",
            }}
          >
            Piyush
          </span>
        </div>
        {/* Availability & Profile Details */}
        <div className="mb-5 flex flex-wrap items-center gap-2">
          <span
            className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono-tech text-[10px] sm:text-[11px]"
            style={{
              backgroundColor: isLight ? "rgba(5, 150, 105, 0.1)" : "rgba(52, 211, 153, 0.14)",
              border: isLight ? "1px solid rgba(5, 150, 105, 0.25)" : "1px solid rgba(52, 211, 153, 0.32)",
              color: isLight ? "#059669" : "#34D399",
            }}
          >
            <span className="h-1.5 w-1.5 animate-pulse rounded-full" style={{ backgroundColor: isLight ? "#059669" : "#34D399" }} />
            Open to opportunities
          </span>
          <span
            className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono-tech text-[10px] sm:text-[11px]"
            style={{
              backgroundColor: "var(--arch-amber-soft)",
              border: "1px solid var(--arch-amber-border)",
              color: "var(--arch-amber)",
            }}
          >
            <FiMapPin size={11} />
            {personalInfo.location}
          </span>
          <span
            className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono-tech text-[10px] sm:text-[11px]"
            style={{
              backgroundColor: "var(--arch-surface-elevated)",
              border: "1px solid var(--arch-border)",
              color: "var(--arch-text-muted)",
            }}
            title={`${education.degree} in ${education.field} · ${education.institution} · ${education.graduationYear}`}
          >
            <FiBookOpen size={11} />
            B.Tech CSE &apos;{education.graduationYear.slice(-2)}
          </span>
        </div>

        {/* Friendly Headline */}
        <h1
          className="font-body font-bold text-2xl sm:text-4xl tracking-tight leading-[1.22] mb-3.5"
          style={{ color: "var(--arch-text)" }}
        >
          I make things for the web, and I love making them{" "}
          <GradientWord
            variant="hero"
            className="font-heading italic font-semibold"
          >
            feel right.
          </GradientWord>
        </h1>

        {/* Conversational Bio Line */}
        <p
          className="max-w-xl mb-6 text-sm sm:text-[15px] leading-relaxed"
          style={{ color: "var(--arch-text-muted)" }}
        >
          I build things for the web with React and Next.js. I like playful interactions, clean interfaces, and making “good enough” just a little better.
        </p>

        {/* Action Pills */}
        <div className="flex flex-wrap items-center gap-2.5">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document
                .getElementById("contact")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium transition-transform duration-150 hover:-translate-y-0.5"
            style={{
              backgroundColor: isLight ? "#0A0A0A" : "#FFFFFF",
              color: isLight ? "#FFFFFF" : "#0A0A0A",
            }}
          >
            <FiMail size={13} />
            Say hello
          </a>

          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              document
                .getElementById("projects")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium transition-colors hover:bg-[var(--arch-surface-hover)]"
            style={{
              backgroundColor: "var(--arch-surface-elevated)",
              border: "1px solid var(--arch-border-strong)",
              color: "var(--arch-text)",
            }}
          >
            See my work <FiArrowDown size={13} />
          </a>


        </div>
      </motion.div>
    </section>
  );
}
