"use client";

import { useState } from "react";
import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import { projects, Project } from "@/lib/data";
import MarginNote from "./MarginNote";
import GradientWord from "./GradientWord";

type FilterCategory = "all" | "frontend" | "fullstack";

const FRONTEND_IDS = ["nivsss-heritage", "vrtx-concept", "vespera-home"];

const CARD_ACCENTS = [
  { color: "var(--arch-rose)", soft: "var(--arch-rose-soft)", border: "var(--arch-rose-border)" },
  { color: "var(--arch-teal)", soft: "var(--arch-teal-soft)", border: "var(--arch-teal-border)" },
  { color: "var(--arch-sky)", soft: "var(--arch-sky-soft)", border: "var(--arch-sky-border)" },
  { color: "var(--arch-amber)", soft: "var(--arch-amber-soft)", border: "var(--arch-amber-border)" },
] as const;

interface ProjectsProps {
  onSelectProject: (project: Project) => void;
}

export default function Projects({ onSelectProject }: ProjectsProps) {
  const [filter, setFilter] = useState<FilterCategory>("all");

  const filteredProjects = projects.filter((p) => {
    if (filter === "frontend") return FRONTEND_IDS.includes(p.id);
    if (filter === "fullstack") return !FRONTEND_IDS.includes(p.id);
    return true;
  });

  const tabs: Array<{ id: FilterCategory; label: string; count: number }> = [
    { id: "all", label: "All", count: projects.length },
    {
      id: "frontend",
      label: "Frontend & UI",
      count: projects.filter((p) => FRONTEND_IDS.includes(p.id)).length,
    },
    {
      id: "fullstack",
      label: "Software & SaaS",
      count: projects.filter((p) => !FRONTEND_IDS.includes(p.id)).length,
    },
  ];

  return (
    <section
      id="projects"
      className="relative w-full"
      style={{ borderBottom: "1px solid var(--arch-border)" }}
    >
      <MarginNote
        text="Click any card to peek inside"
        className="top-24"
        rotate={-2.5}
      />

      {/* Section Strip */}
      <div
        className="px-6 sm:px-8 py-4 flex items-center justify-between"
        style={{ borderBottom: "1px solid var(--arch-border)" }}
      >
        <span
          className="font-mono-tech text-[11px] tracking-[0.14em]"
          style={{ color: "var(--arch-rose)" }}
        >
          02 · Projects
        </span>
        <span
          className="font-mono-tech text-[11px]"
          style={{ color: "var(--arch-text-dim)" }}
        >
          {filteredProjects.length} shipped
        </span>
      </div>

      {/* Heading + Filter Pills */}
      <div
        className="px-6 sm:px-8 py-8 flex flex-col sm:flex-row sm:items-end justify-between gap-5"
        style={{ borderBottom: "1px solid var(--arch-border)" }}
      >
        <div>
          <h2
            className="font-heading italic text-3xl sm:text-4xl leading-tight"
            style={{ color: "var(--arch-text)" }}
          >
            Selected{" "}
            <GradientWord
              variant="projects"
              className="font-body not-italic font-bold uppercase tracking-tight"
            >
              Projects
            </GradientWord>
          </h2>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {tabs.map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className="px-3 py-1.5 rounded-full font-mono-tech text-[11px] transition-colors cursor-pointer"
                style={{
                  backgroundColor: active
                    ? "var(--arch-accent-soft)"
                    : "var(--arch-surface-elevated)",
                  border: active
                    ? "1px solid var(--arch-accent-border)"
                    : "1px solid var(--arch-border)",
                  color: active ? "var(--arch-text)" : "var(--arch-text-muted)",
                }}
              >
                {tab.label} ({tab.count})
              </button>
            );
          })}
        </div>
      </div>

      {/* 2-Column Hairline Project Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2">
        {filteredProjects.map((project, index) => {
          const num = String(index + 1).padStart(2, "0");
          const hasFeaturedSpan = filteredProjects.length % 2 === 1;
          const isFeatured = hasFeaturedSpan && index === 0;
          const gridIdx = hasFeaturedSpan ? index - 1 : index;
          const isRightCol = !isFeatured && gridIdx % 2 === 1;
          const borderTopClass = hasFeaturedSpan
            ? index > 0
              ? "border-t"
              : ""
            : index === 1
            ? "border-t md:border-t-0"
            : index >= 2
            ? "border-t"
            : "";
          const accent = CARD_ACCENTS[index % CARD_ACCENTS.length];
          const hasValidGithub =
            Boolean(project.githubUrl) && project.githubUrl !== "#";

          return (
            <div
              key={project.id}
              role="button"
              tabIndex={0}
              onClick={() => onSelectProject(project)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onSelectProject(project);
                }
              }}
              className={`group flex flex-col justify-between p-6 text-left transition-colors duration-200 hover:bg-[var(--arch-surface-hover)] cursor-pointer ${
                isFeatured ? "md:col-span-2" : isRightCol ? "md:border-l" : ""
              } ${borderTopClass}`}
              style={{
                borderColor: "var(--arch-border)",
              }}
            >
              <div>
                {/* Top Row: Index + Links */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-2">
                    <span
                      className="font-mono-tech text-[11px] tracking-[0.16em]"
                      style={{ color: accent.color }}
                    >
                      {num}
                    </span>
                    {project.id === "nivsss-heritage" && (
                      <span
                        className="font-mono-tech text-[10px] uppercase tracking-[0.14em] px-2 py-0.5 rounded-full"
                        style={{
                          backgroundColor: accent.soft,
                          border: `1px solid ${accent.border}`,
                          color: accent.color,
                        }}
                      >
                        Featured
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    {hasValidGithub && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        aria-label={`${project.name} GitHub repository`}
                        className="p-1.5 rounded-md transition-colors hover:bg-[var(--arch-accent-soft)]"
                        style={{
                          color: "var(--arch-text-muted)",
                          border: "1px solid var(--arch-border)",
                        }}
                      >
                        <FiGithub size={13} />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        aria-label={`Open ${project.name} live site`}
                        className="inline-flex items-center gap-1 px-2 py-1 rounded-md font-mono-tech text-[10px] uppercase tracking-wider transition-colors hover:bg-[var(--arch-accent-soft)]"
                        style={{
                          color: "var(--arch-text-muted)",
                          border: "1px solid var(--arch-border)",
                        }}
                      >
                        Live <FiArrowUpRight size={12} />
                      </a>
                    )}
                  </div>
                </div>

                {/* Title & Tagline */}
                <h3
                  className="font-body font-bold text-xl tracking-tight mb-1 group-hover:translate-x-0.5 transition-transform duration-200"
                  style={{ color: "var(--arch-text)" }}
                >
                  {project.name}
                </h3>
                <p
                  className="font-heading italic text-sm mb-3"
                  style={{ color: accent.color }}
                >
                  {project.tagline}
                </p>
                <p
                  className="text-xs sm:text-[13px] leading-relaxed line-clamp-3 mb-5"
                  style={{ color: "var(--arch-text-muted)" }}
                >
                  {project.description}
                </p>
              </div>

              {/* Bottom Tech Chips + Inspect Hint */}
              <div className="flex items-center justify-between gap-2 pt-3" style={{ borderTop: "1px dashed var(--arch-border)" }}>
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="font-mono-tech text-[10px] px-2 py-0.5 rounded"
                      style={{
                        backgroundColor: "var(--arch-surface-elevated)",
                        border: "1px solid var(--arch-border)",
                        color: "var(--arch-text-muted)",
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                  {project.techStack.length > 3 && (
                    <span
                      className="font-mono-tech text-[10px] px-1.5 py-0.5"
                      style={{ color: "var(--arch-text-dim)" }}
                    >
                      +{project.techStack.length - 3}
                    </span>
                  )}
                </div>

                <span
                  className="font-mono-tech text-[10px] tracking-wider shrink-0 opacity-80 group-hover:opacity-100"
                  style={{ color: accent.color }}
                >
                  Peek inside →
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
