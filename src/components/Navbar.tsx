"use client";

import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { FiCommand, FiDownload, FiMoon, FiSearch, FiSun } from "react-icons/fi";
import { useTheme } from "./ThemeProvider";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Stack", href: "#skills" },
  { label: "Insights", href: "#insights" },
  { label: "Contact", href: "#contact" },
] as const;

interface NavbarProps {
  onOpenCommand: () => void;
}

export default function Navbar({ onOpenCommand }: NavbarProps) {
  const [activeSection, setActiveSection] = useState<string>("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.href.replace("#", ""));
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(id);
          }
        },
        { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleNavClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      e.preventDefault();
      const el = document.querySelector(href);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
      setMobileOpen(false);
    },
    []
  );

  const pillSurface = "var(--arch-nav-bg)";
  const pillBorder = "var(--arch-border-strong)";
  const primaryInk = "var(--arch-text)";
  const mutedInk = "var(--arch-text-muted)";

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.15, ease: [0.76, 0, 0.24, 1] }}
        className="fixed top-4 left-0 right-0 z-40 px-4 pointer-events-none"
      >
        <div
          className="max-w-[820px] mx-auto px-3 sm:px-4 py-2 rounded-full flex items-center justify-between gap-2 backdrop-blur-xl pointer-events-auto transition-colors duration-300"
          style={{
            backgroundColor: pillSurface,
            border: `1px solid ${pillBorder}`,
          }}
        >
          {/* Left: Monogram + Live Availability Dot */}
          <div className="flex items-center gap-2.5 pl-1">
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="flex items-center gap-2"
            >
              <span
                className="font-heading italic text-base font-bold tracking-wider"
                style={{ color: primaryInk }}
              >
                PST
              </span>
            </a>
            <span
              className="hidden sm:inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full font-mono-tech text-[10px] tracking-wider uppercase"
              style={{
                backgroundColor: "var(--arch-accent-soft)",
                color: "var(--arch-accent)",
                border: "1px solid var(--arch-accent-border)",
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Open
            </span>
          </div>

          {/* Center: Desktop Pill Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const sectionId = link.href.replace("#", "");
              const isActive = activeSection === sectionId;

              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="relative px-3 py-1.5 rounded-full text-xs font-medium tracking-wide transition-colors duration-200"
                  style={{
                    color: isActive ? primaryInk : mutedInk,
                  }}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      className="absolute inset-0 rounded-full -z-10"
                      style={{
                        backgroundColor: "var(--arch-accent-soft)",
                        border: "1px solid var(--arch-accent-border)",
                      }}
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Right: Cmd+K, Theme Toggle, Resume */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onOpenCommand}
              aria-label="Open command palette"
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs transition-colors cursor-pointer"
              style={{
                color: mutedInk,
                border: `1px solid ${pillBorder}`,
              }}
            >
              <FiSearch size={13} />
              <span className="hidden sm:inline-flex items-center gap-0.5 font-mono-tech text-[10px]">
                <FiCommand size={10} />K
              </span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
              className="p-2 rounded-full transition-colors cursor-pointer"
              style={{
                color: mutedInk,
                border: `1px solid ${pillBorder}`,
              }}
            >
              {theme === "dark" ? <FiSun size={13} /> : <FiMoon size={13} />}
            </button>

            <a
              href="/resume.pdf"
              download
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-colors"
              style={{
                color: primaryInk,
                backgroundColor: "var(--arch-accent-soft)",
                border: "1px solid var(--arch-accent-border)",
              }}
            >
              Resume <FiDownload size={12} />
            </a>

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="md:hidden relative w-8 h-8 flex flex-col items-center justify-center gap-[5px] cursor-pointer"
              aria-label="Toggle menu"
            >
              <motion.span
                animate={mobileOpen ? { rotate: 45, y: 3.5 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.25 }}
                className="block w-4 h-[1.5px]"
                style={{ backgroundColor: primaryInk }}
              />
              <motion.span
                animate={mobileOpen ? { rotate: -45, y: -3.5 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.25 }}
                className="block w-4 h-[1.5px]"
                style={{ backgroundColor: primaryInk }}
              />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[35] flex flex-col items-center justify-center backdrop-blur-xl"
            style={{ backgroundColor: "var(--arch-surface)" }}
          >
            <nav className="flex flex-col items-center gap-6">
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.3, delay: i * 0.05 }}
                  className="font-heading italic text-3xl tracking-wide"
                  style={{
                    color:
                      activeSection === link.href.replace("#", "")
                        ? "var(--arch-accent)"
                        : "var(--arch-text)",
                  }}
                >
                  {link.label}
                </motion.a>
              ))}
              <a
                href="/resume.pdf"
                download
                className="mt-4 inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-medium"
                style={{
                  color: "var(--arch-text)",
                  backgroundColor: "var(--arch-accent-soft)",
                  border: "1px solid var(--arch-accent-border)",
                }}
              >
                Download Resume <FiDownload size={14} />
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
