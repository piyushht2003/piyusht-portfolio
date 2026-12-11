"use client";

import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useTheme } from "./ThemeProvider";

interface PreloaderProps {
  onComplete: () => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const { theme } = useTheme();
  const isLight = theme === "light";

  useEffect(() => {
    const duration = 950;
    const steps = 100;
    const interval = duration / steps;
    let current = 0;
    let pauseTimeout: ReturnType<typeof setTimeout> | undefined;
    let exitFallback: ReturnType<typeof setTimeout> | undefined;

    const timer = setInterval(() => {
      current += 2;
      if (current >= steps) {
        current = steps;
        setCount(current);
        clearInterval(timer);
        pauseTimeout = setTimeout(() => {
          setIsVisible(false);
          exitFallback = setTimeout(onComplete, 550);
        }, 180);
      } else {
        setCount(current);
      }
    }, interval * 2);

    return () => {
      clearInterval(timer);
      if (pauseTimeout) clearTimeout(pauseTimeout);
      if (exitFallback) clearTimeout(exitFallback);
    };
  }, [onComplete]);

  const handleExitComplete = useCallback(() => {
    onComplete();
  }, [onComplete]);

  return (
    <AnimatePresence onExitComplete={handleExitComplete}>
      {isVisible && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="dot-matrix-bg fixed inset-0 z-[99999] flex items-center justify-center px-4 overflow-hidden"
        >
          {/* Centered Architectural Loading Card */}
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-[440px] rounded-2xl overflow-hidden shadow-xl"
            style={{
              backgroundColor: "var(--arch-surface)",
              border: "1px solid var(--arch-border-strong)",
            }}
          >
            {/* Top Pastel / Violet Gradient Accent Strip */}
            <div
              className="h-1.5 w-full"
              style={{
                background: isLight
                  ? "linear-gradient(90deg, #6d28d9 0%, #60a5fa 55%, #fda4af 100%)"
                  : "linear-gradient(90deg, #8b5cf6 0%, #38bdf8 55%, #f59e0b 100%)",
              }}
            />

            {/* Header Row */}
            <div
              className="px-6 py-4 flex items-center justify-between"
              style={{ borderBottom: "1px solid var(--arch-border)" }}
            >
              <div className="flex items-center gap-2">
                <span
                  className="font-heading italic font-bold text-lg tracking-wider"
                  style={{ color: "var(--arch-text)" }}
                >
                  PST
                </span>
                <span
                  aria-hidden="true"
                  className="inline-flex items-center justify-center w-6 h-6 rounded-full text-xs"
                  style={{
                    backgroundColor: isLight
                      ? "#fef3c7"
                      : "rgba(251, 191, 36, 0.14)",
                    border: isLight
                      ? "1px solid #fde68a"
                      : "1px solid rgba(251, 191, 36, 0.3)",
                  }}
                >
                  ✌️
                </span>
              </div>

              <span
                className="font-mono-tech text-xs font-medium tabular-nums"
                style={{ color: "var(--arch-accent)" }}
              >
                {String(count).padStart(3, "0")}%
              </span>
            </div>

            {/* Center Friendly Message */}
            <div className="px-6 py-7">
              <div
                className="font-mono-tech text-[10px] uppercase tracking-[0.16em] mb-2"
                style={{ color: "var(--arch-accent)" }}
              >
                HEY, I&apos;M PIYUSH. WELCOME IN!
              </div>
              <p
                className="font-heading italic text-2xl sm:text-3xl leading-snug"
                style={{ color: "var(--arch-text)" }}
              >
                Warming up the{" "}
                <span className="font-body not-italic font-bold tracking-tight">
                  canvas...
                </span>
              </p>
            </div>

            {/* Bottom Progress Bar */}
            <div
              className="px-6 py-4 flex items-center justify-between gap-4"
              style={{
                borderTop: "1px solid var(--arch-border)",
                backgroundColor: "var(--arch-surface-elevated)",
              }}
            >
              <div
                className="relative flex-1 h-1.5 rounded-full overflow-hidden"
                style={{
                  backgroundColor: isLight
                    ? "rgba(20, 16, 38, 0.08)"
                    : "rgba(255, 255, 255, 0.08)",
                }}
              >
                <motion.div
                  className="absolute top-0 left-0 h-full rounded-full"
                  style={{ backgroundColor: "var(--arch-accent)" }}
                  initial={{ width: "0%" }}
                  animate={{ width: `${count}%` }}
                  transition={{ duration: 0.08, ease: "linear" }}
                />
              </div>

              <span
                className="font-mono-tech text-[10px] uppercase tracking-wider shrink-0"
                style={{ color: "var(--arch-text-dim)" }}
              >
                Portfolio
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
