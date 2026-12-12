"use client";

import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { FiDownload, FiMoon, FiSun } from "react-icons/fi";
import { useTheme } from "./ThemeProvider";
import AvatarMark from "./AvatarMark";

const NAV_LINKS = [
  { label: "Work", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
] as const;


export default function Navbar() {
  const [activeSection, setActiveSection] = useState<string>("home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const isLight = theme === "light";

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
        { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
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
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-3 left-0 right-0 z-40 px-3 sm:top-4 sm:px-6 pointer-events-none"
      >
        <div className="max-w-[1160px] mx-auto flex items-center justify-between gap-2 sm:gap-3">
          {/* Left Island: Illustrated Avatar + "Home link" Pill */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, "#home")}
            className="group pointer-events-auto inline-flex items-center gap-2 pl-1 pr-2.5 py-1 sm:gap-2.5 sm:pl-1.5 sm:pr-3.5 sm:py-1.5 rounded-full backdrop-blur-xl shadow-sm transition-transform duration-200 hover:-translate-y-0.5"
            style={{
              backgroundColor: pillSurface,
              border: `1px solid ${pillBorder}`,
              color: primaryInk,
            }}
          >
            <AvatarMark
              size={26}
              className="transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-105"
            />
            <span className="text-xs sm:text-[13px] font-medium tracking-tight whitespace-nowrap">
              Hello! I&apos;m Piyush
              <span className="ml-1 relative -top-0.5 inline-block -rotate-12">
              <svg
                viewBox="0 0 16 16"
                aria-hidden="true"
                className="inline-block h-4 w-4 origin-[70%_70%] animate-[wave_2.4s_ease-in-out_infinite] motion-reduce:animate-none"
                style={{ imageRendering: "pixelated" }}
              >
                <g fill="#9F3E60">
                  <rect x="3" y="1" width="3" height="7" />
                  <rect x="6" y="0" width="3" height="8" />
                  <rect x="9" y="1" width="3" height="7" />
                  <rect x="12" y="3" width="3" height="5" />
                  <rect x="3" y="7" width="11" height="6" />
                  <rect x="5" y="12" width="8" height="3" />
                  <rect x="1" y="8" width="3" height="3" />
                </g>
                <g fill="#F28CB1">
                  <rect x="4" y="2" width="1" height="5" />
                  <rect x="7" y="1" width="1" height="6" />
                  <rect x="10" y="2" width="1" height="5" />
                  <rect x="13" y="4" width="1" height="3" />
                  <rect x="4" y="8" width="9" height="4" />
                  <rect x="6" y="13" width="5" height="1" />
                  <rect x="2" y="9" width="1" height="1" />
                </g>
                <g fill="#FFE0EB">
                  <rect x="4" y="2" width="1" height="2" />
                  <rect x="7" y="1" width="1" height="3" />
                  <rect x="5" y="8" width="2" height="1" />
                </g>
                <rect x="10" y="9" width="1" height="1" fill="#FFF5F8" />
              </svg>
              </span>
            </span>
          </a>

          {/* Center Island: Segmented Pill Navigation */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-0.5 p-1 rounded-full backdrop-blur-xl shadow-sm pointer-events-auto"
            style={{
              backgroundColor: pillSurface,
              border: `1px solid ${pillBorder}`,
            }}
          >
            {NAV_LINKS.map((link) => {
              const sectionId = link.href.replace("#", "");
              const isActive = activeSection === sectionId;

              const isSecondary = sectionId === "kokomi" || sectionId === "x";

              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`relative px-3 lg:px-3.5 py-1.5 rounded-full text-xs font-medium tracking-tight transition-colors duration-200 whitespace-nowrap ${
                    isSecondary ? "hidden lg:inline-flex" : ""
                  }`}
                  style={{
                    color: isActive
                      ? isLight
                        ? "#FFFFFF"
                        : "#0A0A0A"
                      : mutedInk,
                  }}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      className="absolute inset-0 rounded-full -z-10"
                      style={{
                        backgroundColor: isLight ? "#0A0A0A" : "#FFFFFF",
                      }}
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Right Island: Theme Toggle & Resume */}
          <div
            className="pointer-events-auto flex items-center gap-1.5 p-0.5 sm:gap-1 sm:p-1 rounded-full backdrop-blur-xl shadow-sm"
            style={{
              backgroundColor: pillSurface,
              border: `1px solid ${pillBorder}`,
            }}
          >

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
              className="p-1.5 sm:p-2 rounded-full transition-colors hover:bg-[var(--arch-surface-hover)] cursor-pointer"
              style={{ color: mutedInk }}
            >
              {theme === "dark" ? <FiSun size={13} /> : <FiMoon size={13} />}
            </button>

            <a
              href="/resume.pdf"
              download
              aria-label="Download resume"
              className="inline-flex h-7 w-auto sm:h-auto items-center justify-center gap-1.5 px-2 sm:px-3 py-1.5 rounded-full text-xs font-medium transition-colors"
              style={{
                color: primaryInk,
                backgroundColor: "var(--arch-accent-soft)",
                border: "1px solid var(--arch-accent-border)",
              }}
            >
              <span>Resume</span> <FiDownload size={12} />
            </a>

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="md:hidden relative w-7 h-7 sm:w-8 sm:h-8 flex flex-col items-center justify-center gap-[5px] cursor-pointer"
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
            <nav className="flex flex-col items-center gap-4 sm:gap-6">
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.3, delay: i * 0.05 }}
                  className="font-heading italic text-2xl sm:text-3xl tracking-wide"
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
                className="mt-3 sm:mt-4 inline-flex items-center gap-2 px-5 sm:px-6 py-2 sm:py-2.5 rounded-full text-sm font-medium"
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







