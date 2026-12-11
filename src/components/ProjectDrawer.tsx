"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { FiArrowUpRight, FiGithub, FiLayers, FiX } from "react-icons/fi";
import { Project } from "@/lib/data";

interface ProjectDrawerProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectDrawer({ project, onClose }: ProjectDrawerProps) {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [project, onClose]);

  const hasValidGithub =
    Boolean(project?.githubUrl) && project?.githubUrl !== "#";

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-drawer-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[9980] flex justify-end bg-black/60 backdrop-blur-sm"
        >
          <motion.aside
            key={project.id}
            role="dialog"
            aria-modal="true"
            aria-label={`${project.name} details`}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent
            className="w-full max-w-[520px] h-full overflow-y-auto flex flex-col"
            style={{
              backgroundColor: "var(--arch-surface)",
              borderLeft: "1px solid var(--arch-border-strong)",
              color: "var(--arch-text)",
            }}
          >
            {/* Top Bar */}
            <div
              className="sticky top-0 z-10 px-6 py-4 flex items-center justify-between backdrop-blur-md"
              style={{
                backgroundColor: "var(--arch-nav-bg)",
                borderBottom: "1px solid var(--arch-border)",
              }}
            >
              <span
                className="font-mono-tech text-[11px] tracking-[0.14em] inline-flex items-center gap-2"
                style={{ color: "var(--arch-accent)" }}
              >
                <FiLayers size={13} /> Project overview
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="p-1.5 rounded-lg transition-colors cursor-pointer"
                style={{
                  border: "1px solid var(--arch-border)",
                  color: "var(--arch-text-muted)",
                }}
              >
                <FiX size={16} />
              </button>
            </div>

            {/* Header */}
            <div
              className="px-6 py-7"
              style={{ borderBottom: "1px solid var(--arch-border)" }}
            >
              <h3
                className="font-body font-bold text-2xl sm:text-3xl tracking-tight mb-1"
                style={{ color: "var(--arch-text)" }}
              >
                {project.name}
              </h3>
              <p
                className="font-heading italic text-lg mb-4"
                style={{ color: "var(--arch-accent)" }}
              >
                {project.tagline}
              </p>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "var(--arch-text-muted)" }}
              >
                {project.description}
              </p>

              {/* Action Links */}
              <div className="flex flex-wrap gap-3 mt-6">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium transition-colors"
                    style={{
                      backgroundColor: "var(--arch-accent-soft)",
                      border: "1px solid var(--arch-accent-border)",
                      color: "var(--arch-text)",
                    }}
                  >
                    Open Live Site <FiArrowUpRight size={14} />
                  </a>
                )}
                {hasValidGithub && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium transition-colors"
                    style={{
                      backgroundColor: "var(--arch-surface-elevated)",
                      border: "1px solid var(--arch-border)",
                      color: "var(--arch-text-muted)",
                    }}
                  >
                    <FiGithub size={14} /> Source Code
                  </a>
                )}
              </div>
            </div>

            {/* 2x2 Key Features Grid */}
            <div style={{ borderBottom: "1px solid var(--arch-border)" }}>
              <div
                className="px-6 py-3 font-mono-tech text-[11px] uppercase tracking-[0.18em]"
                style={{
                  color: "var(--arch-text-dim)",
                  borderBottom: "1px solid var(--arch-border)",
                }}
              >
                Key Engineering Highlights
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2">
                {project.features.map((feat, idx) => {
                  const isLastOdd =
                    idx === project.features.length - 1 &&
                    project.features.length % 2 === 1;
                  return (
                    <div
                      key={feat.title}
                      className={`p-5 ${isLastOdd ? "sm:col-span-2" : ""} ${
                        !isLastOdd && idx % 2 === 0 ? "sm:border-r" : ""
                      } ${
                        idx === 1
                          ? "border-t sm:border-t-0"
                          : idx >= 2
                          ? "border-t"
                          : ""
                      }`}
                      style={{
                        borderColor: "var(--arch-border)",
                      }}
                    >
                      <div
                        className="text-xs font-semibold mb-1.5"
                        style={{ color: "var(--arch-text)" }}
                      >
                        {feat.title}
                      </div>
                      <p
                        className="text-xs leading-relaxed"
                        style={{ color: "var(--arch-text-muted)" }}
                      >
                        {feat.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Tech Stack */}
            <div className="p-6">
              <div
                className="font-mono-tech text-[11px] uppercase tracking-[0.18em] mb-3"
                style={{ color: "var(--arch-text-dim)" }}
              >
                Tech Stack
              </div>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono-tech text-xs px-3 py-1 rounded-md"
                    style={{
                      backgroundColor: "var(--arch-surface-elevated)",
                      border: "1px solid var(--arch-border)",
                      color: "var(--arch-text-muted)",
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
