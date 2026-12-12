"use client";

import { motion } from "motion/react";
import { FiCheck, FiFileText, FiMapPin, FiShield } from "react-icons/fi";
import { useTheme } from "./ThemeProvider";

const previewSteps = [
  { icon: FiFileText, title: "Resume & profile", status: "In place" },
  { icon: FiMapPin, title: "India-first job search", status: "In progress" },
  { icon: FiShield, title: "Company and role checks", status: "In progress" },
];

function SakuraBloom({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 180 150"
      className={className}
      fill="none"
    >
      <path d="M4 146C42 118 47 85 79 59c23-18 43-24 94-55M53 103c-4-24-2-39 9-54m28 18c16 6 29 17 37 32m-57-40c-17-3-29-1-43 6" stroke="#D8798D" strokeWidth="3" strokeLinecap="round" />
      <g fill="#F6B9C5" stroke="#E98FA2" strokeWidth="1.2">
        <g transform="translate(61 46)">
          <ellipse cy="-11" rx="6" ry="11" /><ellipse cx="10" cy="-3" rx="6" ry="11" transform="rotate(72 10 -3)" /><ellipse cx="6" cy="9" rx="6" ry="11" transform="rotate(144 6 9)" /><ellipse cx="-6" cy="9" rx="6" ry="11" transform="rotate(216 -6 9)" /><ellipse cx="-10" cy="-3" rx="6" ry="11" transform="rotate(288 -10 -3)" />
          <circle r="3" fill="#D8798D" />
        </g>
        <g transform="translate(132 33) scale(.82)">
          <ellipse cy="-11" rx="6" ry="11" /><ellipse cx="10" cy="-3" rx="6" ry="11" transform="rotate(72 10 -3)" /><ellipse cx="6" cy="9" rx="6" ry="11" transform="rotate(144 6 9)" /><ellipse cx="-6" cy="9" rx="6" ry="11" transform="rotate(216 -6 9)" /><ellipse cx="-10" cy="-3" rx="6" ry="11" transform="rotate(288 -10 -3)" />
          <circle r="3" fill="#D8798D" />
        </g>
        <g transform="translate(105 91) scale(.65)">
          <ellipse cy="-11" rx="6" ry="11" /><ellipse cx="10" cy="-3" rx="6" ry="11" transform="rotate(72 10 -3)" /><ellipse cx="6" cy="9" rx="6" ry="11" transform="rotate(144 6 9)" /><ellipse cx="-6" cy="9" rx="6" ry="11" transform="rotate(216 -6 9)" /><ellipse cx="-10" cy="-3" rx="6" ry="11" transform="rotate(288 -10 -3)" />
          <circle r="3" fill="#D8798D" />
        </g>
      </g>
      <path d="M94 52c8-7 15-10 24-11m-59 6c-5-9-7-16-7-25m40 41c8 0 15 3 22 8" stroke="#769879" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export default function KokomiPreview() {
  const { theme } = useTheme();
  const isLight = theme === "light";
  const rose = isLight ? "#D94F72" : "#FF89A2";
  const shell = isLight ? "#FFF9F7" : "#211719";
  const shellInset = isLight ? "#FFF2F1" : "#2A1D20";
  const roseBorder = isLight ? "rgba(217, 79, 114, 0.18)" : "rgba(255, 137, 162, 0.22)";

  return (
    <section id="kokomi" className="relative w-full" style={{ borderBottom: "1px solid var(--arch-border)" }}>
      <div className="flex items-center justify-between gap-4 px-6 py-4 sm:px-8" style={{ borderBottom: "1px solid var(--arch-border)" }}>
        <span className="font-mono-tech text-[11px] tracking-[0.14em]" style={{ color: "var(--arch-accent)" }}>
          04 · In development
        </span>
        <span
          className="inline-flex items-center gap-2 rounded-full px-2.5 py-1 font-mono-tech text-[10px] uppercase tracking-[0.08em]"
          style={{ color: rose, backgroundColor: isLight ? "#FFF0F2" : "rgba(255,137,162,0.1)", border: `1px solid ${roseBorder}` }}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-current" />
          Launching soon
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2">
        <div className="flex flex-col justify-center px-6 py-10 sm:px-8 sm:py-14">
          <p className="mb-4 font-mono-tech text-[10px] uppercase tracking-[0.18em]" style={{ color: "var(--arch-text-dim)" }}>
            A personal job hunting assistant
          </p>
          <h2 className="font-heading text-5xl font-semibold leading-[0.95] tracking-tight sm:text-6xl" style={{ color: "var(--arch-text)" }}>
            kokomi<span style={{ color: rose }}>.</span>
          </h2>
          <p className="mt-5 max-w-md text-sm leading-relaxed sm:text-base" style={{ color: "var(--arch-text-muted)" }}>
            A chat-first way to find relevant opportunities, understand your fit,
            and prepare your next application—with less noise along the way.
          </p>

          <div className="mt-8 space-y-3">
            {previewSteps.map(({ icon: Icon, title, status }, index) => (
              <div key={title} className="flex items-center gap-3 rounded-xl px-3.5 py-3" style={{ backgroundColor: "var(--arch-surface-elevated)", border: "1px solid var(--arch-border)" }}>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg" style={{ backgroundColor: index === 0 ? (isLight ? "rgba(5,150,105,.1)" : "rgba(52,211,153,.12)") : (isLight ? "#FFF0F2" : "rgba(255,137,162,.1)"), color: index === 0 ? (isLight ? "#059669" : "#34D399") : rose }}>
                  {index === 0 ? <FiCheck size={15} /> : <Icon size={15} />}
                </span>
                <span className="min-w-0 flex-1 text-xs font-medium sm:text-sm" style={{ color: "var(--arch-text)" }}>{title}</span>
                <span className="shrink-0 font-mono-tech text-[9px] uppercase tracking-[0.08em] sm:text-[10px]" style={{ color: "var(--arch-text-dim)" }}>{status}</span>
              </div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="flex items-center px-6 pb-10 sm:px-8 sm:pb-14 md:py-14"
        >
          <div className="relative w-full overflow-hidden rounded-2xl" aria-label="KOKOMI current interface preview" style={{ background: isLight ? "linear-gradient(145deg,#FFF9F6 0%,#FFF0F2 100%)" : "linear-gradient(145deg,#211719 0%,#2A1D20 100%)", border: `1px solid ${roseBorder}`, boxShadow: isLight ? "0 18px 48px rgba(153,55,77,0.08)" : "0 18px 48px rgba(0,0,0,0.25)" }}>
            <SakuraBloom className="pointer-events-none absolute -left-9 -top-8 w-36 opacity-40" />
            <SakuraBloom className="pointer-events-none absolute -bottom-12 -right-10 w-40 rotate-180 opacity-35" />

            <div className="relative flex items-center justify-between gap-3 border-b px-4 py-3 sm:px-5" style={{ borderColor: roseBorder, backgroundColor: isLight ? "rgba(255,255,255,.55)" : "rgba(20,12,14,.3)" }}>
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-xl font-heading text-sm font-bold" style={{ backgroundColor: isLight ? "#FFE4E8" : "rgba(255,137,162,.14)", color: rose }}>
                  <span>kō</span>
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold" style={{ color: "var(--arch-text)" }}>kokomi.</p>
                  <p className="font-mono-tech text-[9px] uppercase tracking-[0.1em]" style={{ color: "var(--arch-text-dim)" }}>Current interface</p>
                </div>
              </div>
              <span className="shrink-0 rounded-full px-2 py-1 font-mono-tech text-[9px] uppercase tracking-[0.08em]" style={{ color: rose, backgroundColor: isLight ? "#FFF" : "rgba(255,255,255,.04)", border: `1px solid ${roseBorder}` }}>
                Profile ready
              </span>
            </div>

            <div className="relative space-y-4 p-4 sm:p-5">
              <div className="mx-auto max-w-[340px] pt-1 text-center">
                <p className="font-heading text-lg font-semibold leading-snug sm:text-xl" style={{ color: isLight ? "#593A3D" : "#FFE8EA" }}>
                  Your next opportunity starts here.
                </p>
                <p className="mx-auto mt-2 max-w-[300px] text-[11px] leading-relaxed sm:text-xs" style={{ color: "var(--arch-text-muted)" }}>
                  Find verified roles, inspect a job link, or prepare your next application.
                </p>
              </div>

              <div className="flex flex-wrap justify-center gap-2">
                <span className="rounded-xl px-3 py-2 text-[10px] font-medium sm:text-[11px]" style={{ color: isLight ? "#63383E" : "#FFECEF", backgroundColor: isLight ? "rgba(255,255,255,.8)" : "rgba(255,255,255,.05)", border: `1px solid ${roseBorder}` }}>↗ &nbsp; Paste job link</span>
                <span className="rounded-xl px-3 py-2 text-[10px] font-medium sm:text-[11px]" style={{ color: "white", backgroundColor: rose, border: `1px solid ${rose}` }}>＋ &nbsp; Attach resume</span>
              </div>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {["Find matching jobs in India", "Show Bengaluru roles", "Exclude internships", "Check fresher eligibility"].map((prompt, index) => (
                  <div key={prompt} className="flex min-h-11 items-center gap-2.5 rounded-xl px-3 py-2 text-[10px] leading-snug sm:text-[11px]" style={{ color: "var(--arch-text)", backgroundColor: isLight ? "rgba(255,255,255,.58)" : "rgba(255,255,255,.035)", border: `1px solid ${roseBorder}` }}>
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px]" style={{ color: rose, backgroundColor: isLight ? "#FFE5E9" : "rgba(255,137,162,.12)" }}>{["✿", "⌖", "⊘", "★"][index]}</span>
                    {prompt}
                  </div>
                ))}
              </div>

              <div className="rounded-2xl p-3" style={{ backgroundColor: isLight ? "rgba(255,255,255,.78)" : "rgba(18,10,12,.38)", border: `1px solid ${roseBorder}`, boxShadow: "0 8px 24px rgba(153,55,77,0.05)" }}>
                <p className="text-[10px] leading-relaxed sm:text-[11px]" style={{ color: "var(--arch-text-dim)" }}>Ask KOKOMI to find roles, inspect a pasted URL, or compare opportunities…</p>
                <div className="mt-3 flex items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    <span className="rounded-lg px-2 py-1 font-mono-tech text-[9px]" style={{ color: rose, backgroundColor: isLight ? "#FFF0F2" : "rgba(255,137,162,.1)" }}>Paste job link</span>
                    <span className="rounded-lg px-2 py-1 font-mono-tech text-[9px]" style={{ color: rose, backgroundColor: isLight ? "#FFF0F2" : "rgba(255,137,162,.1)" }}>Attach resume</span>
                  </div>
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-white" style={{ backgroundColor: rose }}>↑</span>
                </div>
              </div>

              <p className="text-center font-mono-tech text-[9px] uppercase tracking-[0.09em]" style={{ color: rose }}>
                Preview only · KOKOMI is still in development
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}