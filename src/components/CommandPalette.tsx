"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  FiArrowUpRight,
  FiCheck,
  FiCopy,
  FiCornerDownLeft,
  FiDownload,
  FiFolder,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiMoon,
  FiSearch,
  FiSun,
  FiX,
} from "react-icons/fi";
import { personalInfo, projects, Project } from "@/lib/data";
import { useTheme } from "./ThemeProvider";

interface CommandItem {
  id: string;
  group: "Navigate" | "Projects" | "Actions";
  label: string;
  hint: string;
  icon: React.ReactNode;
  onSelect: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onSelectProject: (project: Project) => void;
}

export default function CommandPalette({
  open,
  onClose,
  onSelectProject,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const { theme, toggleTheme } = useTheme();

  const items: CommandItem[] = useMemo(() => {
    const jumpTo = (id: string) => {
      onClose();
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 60);
    };

    const copyText = (id: string, value: string) => {
      navigator.clipboard?.writeText(value);
      setCopiedId(id);
      setTimeout(() => {
        setCopiedId(null);
        onClose();
      }, 700);
    };

    const navItems: CommandItem[] = [
      { id: "nav-home", group: "Navigate", label: "Home / Hero", hint: "#home", icon: <FiArrowUpRight size={14} />, onSelect: () => jumpTo("home") },
      { id: "nav-about", group: "Navigate", label: "About & Stats", hint: "#about", icon: <FiArrowUpRight size={14} />, onSelect: () => jumpTo("about") },
      { id: "nav-exp", group: "Navigate", label: "Work Experience", hint: "#experience", icon: <FiArrowUpRight size={14} />, onSelect: () => jumpTo("experience") },
      { id: "nav-proj", group: "Navigate", label: "Selected Projects", hint: "#projects", icon: <FiArrowUpRight size={14} />, onSelect: () => jumpTo("projects") },
      { id: "nav-skills", group: "Navigate", label: "Stack & Skills", hint: "#skills", icon: <FiArrowUpRight size={14} />, onSelect: () => jumpTo("skills") },
      { id: "nav-insights", group: "Navigate", label: "Insights", hint: "#insights", icon: <FiArrowUpRight size={14} />, onSelect: () => jumpTo("insights") },
      { id: "nav-lab", group: "Navigate", label: "Interactive Lab", hint: "#lab", icon: <FiArrowUpRight size={14} />, onSelect: () => jumpTo("lab") },
      { id: "nav-x", group: "Navigate", label: "What I'm up to on X (@pxvush)", hint: "#x", icon: <FiArrowUpRight size={14} />, onSelect: () => jumpTo("x") },
      { id: "nav-contact", group: "Navigate", label: "Contact", hint: "#contact", icon: <FiArrowUpRight size={14} />, onSelect: () => jumpTo("contact") },
    ];

    const projectItems: CommandItem[] = projects.map((proj) => ({
      id: `proj-${proj.id}`,
      group: "Projects",
      label: proj.name,
      hint: proj.tagline,
      icon: <FiFolder size={14} />,
      onSelect: () => {
        onClose();
        onSelectProject(proj);
      },
    }));

    const xUrl =
      personalInfo.socials.find((s) => s.icon === "twitter")?.href ||
      "https://x.com/pxvush";

    const githubUrl = personalInfo.socials.find((s) => s.icon === "github")?.href || "https://github.com/piyushht2003";
    const linkedinUrl = personalInfo.socials.find((s) => s.icon === "linkedin")?.href || "https://www.linkedin.com/in/piyush-singh-thakur/";

    const actionItems: CommandItem[] = [
      {
        id: "act-email",
        group: "Actions",
        label: copiedId === "act-email" ? "Copied email!" : "Copy email address",
        hint: personalInfo.email,
        icon: copiedId === "act-email" ? <FiCheck size={14} /> : <FiCopy size={14} />,
        onSelect: () => copyText("act-email", personalInfo.email),
      },
      {
        id: "act-url",
        group: "Actions",
        label: copiedId === "act-url" ? "Copied site URL!" : "Copy portfolio URL",
        hint: "clipboard",
        icon: copiedId === "act-url" ? <FiCheck size={14} /> : <FiMail size={14} />,
        onSelect: () => copyText("act-url", typeof window !== "undefined" ? window.location.href : ""),
      },
      {
        id: "act-theme",
        group: "Actions",
        label: theme === "dark" ? "Switch to Light mode" : "Switch to Dark mode",
        hint: `Current: ${theme}`,
        icon: theme === "dark" ? <FiSun size={14} /> : <FiMoon size={14} />,
        onSelect: () => {
          toggleTheme();
          onClose();
        },
      },
      {
        id: "act-resume",
        group: "Actions",
        label: "Download Resume",
        hint: "PDF",
        icon: <FiDownload size={14} />,
        onSelect: () => {
          const link = document.createElement("a");
          link.href = "/resume.pdf";
          link.download = "Piyush_Singh_Thakur_Resume.pdf";
          link.click();
          onClose();
        },
      },
      {
        id: "act-github",
        group: "Actions",
        label: "Open GitHub",
        hint: "external",
        icon: <FiGithub size={14} />,
        onSelect: () => {
          window.open(githubUrl, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "act-linkedin",
        group: "Actions",
        label: "Open LinkedIn",
        hint: "external",
        icon: <FiLinkedin size={14} />,
        onSelect: () => {
          window.open(linkedinUrl, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "act-x",
        group: "Actions",
        label: "Open X (@pxvush)",
        hint: "external",
        icon: <FiArrowUpRight size={14} />,
        onSelect: () => {
          window.open(xUrl, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
    ];

    return [...navItems, ...projectItems, ...actionItems];
  }, [copiedId, onClose, onSelectProject, theme, toggleTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === "Enter" && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].onSelect();
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, filtered, activeIndex, onClose]);

  const groups: Array<"Navigate" | "Projects" | "Actions"> = [
    "Navigate",
    "Projects",
    "Actions",
  ];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="cmd-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-[9990] flex items-start justify-center pt-[14vh] px-4 backdrop-blur-md bg-black/60"
        >
          <motion.div
            key="cmd-dialog"
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[560px] rounded-2xl overflow-hidden shadow-2xl"
            style={{
              backgroundColor: "var(--arch-modal-bg)",
              border: "1px solid var(--arch-border-strong)",
              color: "var(--arch-text)",
            }}
          >
            {/* Input Row */}
            <div
              className="flex items-center gap-3 px-4 py-3.5"
              style={{ borderBottom: "1px solid var(--arch-border)" }}
            >
              <FiSearch size={16} style={{ color: "var(--arch-accent)" }} />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to section, inspect project, or run action..."
                className="w-full bg-transparent text-sm outline-none placeholder:opacity-50"
                style={{ color: "var(--arch-text)" }}
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                className="p-1 rounded-md transition-colors cursor-pointer"
                style={{ color: "var(--arch-text-muted)" }}
              >
                <FiX size={15} />
              </button>
            </div>

            {/* Results List */}
            <div
              data-lenis-prevent
              className="max-h-[360px] overflow-y-auto p-2"
            >
              {filtered.length === 0 ? (
                <div
                  className="py-10 text-center font-mono-tech text-xs"
                  style={{ color: "var(--arch-text-dim)" }}
                >
                  No commands match &ldquo;{query}&rdquo;
                </div>
              ) : (
                groups.map((group) => {
                  const groupItems = filtered.filter((item) => item.group === group);
                  if (groupItems.length === 0) return null;

                  return (
                    <div key={group} className="mb-2 last:mb-0">
                      <div
                        className="px-2.5 py-1.5 font-mono-tech text-[10px] uppercase tracking-[0.18em]"
                        style={{ color: "var(--arch-text-dim)" }}
                      >
                        {group}
                      </div>
                      {groupItems.map((item) => {
                        const globalIdx = filtered.indexOf(item);
                        const isActive = globalIdx === activeIndex;

                        return (
                          <button
                            key={item.id}
                            type="button"
                            onMouseEnter={() => setActiveIndex(globalIdx)}
                            onClick={item.onSelect}
                            className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left transition-colors cursor-pointer"
                            style={{
                              backgroundColor: isActive
                                ? "var(--arch-accent-soft)"
                                : "transparent",
                              color: isActive
                                ? "var(--arch-text)"
                                : "var(--arch-text-muted)",
                            }}
                          >
                            <span className="flex items-center gap-3 min-w-0">
                              <span
                                style={{
                                  color: isActive
                                    ? "var(--arch-accent)"
                                    : "var(--arch-text-dim)",
                                }}
                              >
                                {item.icon}
                              </span>
                              <span className="text-sm font-medium truncate">
                                {item.label}
                              </span>
                            </span>
                            <span
                              className="font-mono-tech text-[11px] truncate max-w-[190px]"
                              style={{ color: "var(--arch-text-dim)" }}
                            >
                              {item.hint}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  );
                })
              )}
            </div>

            {/* Footer Hints */}
            <div
              className="flex items-center justify-between px-4 py-2.5 font-mono-tech text-[11px]"
              style={{
                borderTop: "1px solid var(--arch-border)",
                color: "var(--arch-text-dim)",
                backgroundColor: "var(--arch-surface-elevated)",
              }}
            >
              <span className="flex items-center gap-3">
                <span>↑↓ Navigate</span>
                <span className="inline-flex items-center gap-1">
                  <FiCornerDownLeft size={11} /> Select
                </span>
              </span>
              <span>Esc Close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
