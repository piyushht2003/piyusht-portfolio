"use client";

import { skills } from "@/lib/data";
import MarginNote from "./MarginNote";
import GradientWord from "./GradientWord";

const ROW_ACCENTS = [
  "var(--arch-sky)",
  "var(--arch-violet)",
  "var(--arch-teal)",
  "var(--arch-amber)",
] as const;

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative w-full"
      style={{ borderBottom: "1px solid var(--arch-border)" }}
    >
      <MarginNote text="Things I reach for daily" className="top-16" rotate={3} />

      {/* Section Strip */}
      <div
        className="px-6 sm:px-8 py-4 flex items-center justify-between"
        style={{ borderBottom: "1px solid var(--arch-border)" }}
      >
        <span
          className="font-mono-tech text-[11px] tracking-[0.14em]"
          style={{ color: "var(--arch-amber)" }}
        >
          03 · Stack
        </span>
        <span
          className="font-mono-tech text-[11px]"
          style={{ color: "var(--arch-text-dim)" }}
        >
          {skills.reduce((acc, cat) => acc + cat.skills.length, 0)} tools
        </span>
      </div>

      {/* Heading */}
      <div
        className="px-6 sm:px-8 py-8"
        style={{ borderBottom: "1px solid var(--arch-border)" }}
      >
        <h2
          className="font-heading italic text-3xl sm:text-4xl leading-tight"
          style={{ color: "var(--arch-text)" }}
        >
          Technical{" "}
          <GradientWord
            variant="stack"
            className="font-body not-italic font-bold uppercase tracking-tight"
          >
            Stack
          </GradientWord>
        </h2>
      </div>

      {/* 4-Row Architectural Index Table */}
      <div className="flex flex-col">
        {skills.map((group, idx) => (
          <div
            key={group.category}
            className="px-6 sm:px-8 py-6 grid grid-cols-1 sm:grid-cols-12 gap-4 items-start transition-colors duration-200 hover:bg-[var(--arch-surface-hover)]"
            style={{
              borderTop: idx > 0 ? "1px solid var(--arch-border)" : "none",
            }}
          >
            {/* Left Index & Category */}
            <div className="sm:col-span-4 flex items-center gap-2.5 pt-1">
              <span
                className="w-2 h-2 rounded-full shrink-0"
                style={{ backgroundColor: ROW_ACCENTS[idx % ROW_ACCENTS.length] }}
              />
              <span
                className="font-mono-tech text-[11px]"
                style={{ color: ROW_ACCENTS[idx % ROW_ACCENTS.length] }}
              >
                0{idx + 1}
              </span>
              <span
                className="font-mono-tech text-xs uppercase tracking-[0.12em]"
                style={{ color: "var(--arch-text-muted)" }}
              >
                {group.category}
              </span>
            </div>

            {/* Right Skill Pills */}
            <div className="sm:col-span-8 flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1.5 rounded-lg text-xs font-medium transition-colors duration-200"
                  style={{
                    backgroundColor: "var(--arch-surface-elevated)",
                    border: "1px solid var(--arch-border)",
                    color: "var(--arch-text)",
                  }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
