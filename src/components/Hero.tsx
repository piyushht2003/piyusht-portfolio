"use client";

import { motion } from "motion/react";
import { FiArrowDown, FiCommand, FiMail, FiMapPin } from "react-icons/fi";
import { personalInfo } from "@/lib/data";
import { useTheme } from "./ThemeProvider";
import HeroBanner from "./HeroBanner";
import MarginNote from "./MarginNote";

export default function Hero({ onOpenCommand }: { onOpenCommand?: () => void }) {
  const { theme } = useTheme();
  const isLight = theme === "light";

  return (
    <section
      id="home"
      className="relative w-full pt-24 pb-8"
      style={{ borderBottom: "1px solid var(--arch-border)" }}
    >
      <MarginNote
        text="Move cursor or click to ripple"
        className="top-36"
        rotate={-3}
      />

      {/* Framed Interactive Dithered Horizon Banner */}
      <div className="px-6 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full h-44 sm:h-56 rounded-2xl overflow-hidden"
          style={{
            border: "1px solid var(--arch-border-strong)",
          }}
        >
          <HeroBanner />

          {/* Subtle Corner Hint Pill */}
          <div
            className="absolute bottom-3 right-3 z-20 px-2.5 py-1 rounded-full font-mono-tech text-[10px] backdrop-blur-md pointer-events-none"
            style={{
              backgroundColor: isLight
                ? "rgba(255,255,255,0.78)"
                : "rgba(12,12,18,0.72)",
              border: "1px solid var(--arch-border)",
              color: "var(--arch-text-muted)",
            }}
          >
            Click to ripple
          </div>
        </motion.div>
      </div>

      {/* Friendly Personal Greeting */}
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
            style={{ color: "var(--arch-accent)" }}
          >
            <path
              d="M2.5 2L7.2 15.2L9.4 9.6L15 7.4L2.5 2Z"
              fill="currentColor"
              stroke="#ffffff"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
          </svg>
          <span
            className="ml-2 px-2.5 py-0.5 rounded-full text-[11px] font-medium shadow-sm"
            style={{
              backgroundColor: "#77834B",
              color: "#FAFAF5",
            }}
          >
            Piyush
          </span>
        </div>
        {/* Name + Location + Availability Meta */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <h1
            className="font-heading italic text-2xl sm:text-3xl tracking-tight"
            style={{ color: "var(--arch-text)" }}
          >
            {personalInfo.name}
          </h1>

          <div className="flex flex-wrap items-center gap-2">
            <div
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-mono-tech text-[11px]"
              style={{
                backgroundColor: "var(--arch-accent-soft)",
                border: "1px solid var(--arch-accent-border)",
                color: "var(--arch-accent)",
              }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full animate-pulse"
                style={{ backgroundColor: "#77834B" }}
              />
              <span>Open to opportunities</span>
            </div>

            <div
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-mono-tech text-[11px]"
              style={{
                backgroundColor: "var(--arch-surface-elevated)",
                border: "1px solid var(--arch-border)",
                color: "var(--arch-text-muted)",
              }}
            >
              <FiMapPin size={11} style={{ color: "var(--arch-accent)" }} />
              <span>{personalInfo.location}, India</span>
            </div>
          </div>
        </div>

        {/* Eyebrow */}
        <div className="inline-flex items-center gap-2 mb-3">
          <span
            className="font-mono-tech text-[11px] uppercase tracking-[0.16em]"
            style={{ color: "var(--arch-accent)" }}
          >
            HEY, I&apos;M PIYUSH. WELCOME IN!
          </span>
          <span
            aria-hidden="true"
            className="inline-flex items-center justify-center w-6 h-6 rounded-full text-xs"
            style={{
              backgroundColor: isLight ? "#EDF0E1" : "#3A4031",
              border: "1px solid var(--arch-border-strong)",
            }}
          >
            ✌️
          </span>
        </div>

        {/* Friendly Headline */}
        <h2
          className="font-body font-bold text-2xl sm:text-4xl tracking-tight leading-[1.16] mb-3.5"
          style={{ color: "var(--arch-text)" }}
        >
          I make things for the web, and I love making them{" "}
          <span
            className="font-heading italic font-semibold"
            style={{ color: "var(--arch-accent)" }}
          >
            feel right.
          </span>
        </h2>

        {/* Conversational Bio Line */}
        <p
          className="text-sm sm:text-[15px] leading-relaxed max-w-xl mb-6"
          style={{ color: "var(--arch-text-muted)" }}
        >
          Mostly found writing code, building random ideas, or trying to make
          something look just right. I work mainly with React, Next.js, and
          JavaScript.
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
              backgroundColor: isLight ? "#292D22" : "#FAFAF5",
              color: isLight ? "#FAFAF5" : "#292D22",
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

          {onOpenCommand && (
            <button
              type="button"
              onClick={onOpenCommand}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full font-mono-tech text-[11px] transition-colors hover:bg-[var(--arch-surface-hover)] cursor-pointer"
              style={{
                backgroundColor: "var(--arch-surface)",
                border: "1px solid var(--arch-border)",
                color: "var(--arch-text-muted)",
              }}
            >
              <FiCommand size={11} />
              <span>K to jump</span>
            </button>
          )}
        </div>
      </motion.div>
    </section>
  );
}
