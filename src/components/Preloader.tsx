"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import AvatarMark from "./AvatarMark";
import GradientWord from "./GradientWord";

interface PreloaderProps {
  onComplete: () => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    let current = 0;
    let pauseTimeout: ReturnType<typeof setTimeout> | undefined;
    let exitFallback: ReturnType<typeof setTimeout> | undefined;

    const timer = setInterval(() => {
      current += 4;
      if (current >= 100) {
        setCount(100);
        clearInterval(timer);
        pauseTimeout = setTimeout(() => {
          setIsVisible(false);
          exitFallback = setTimeout(() => onCompleteRef.current(), 380);
        }, 140);
      } else {
        setCount(current);
      }
    }, 30);

    return () => {
      clearInterval(timer);
      if (pauseTimeout) clearTimeout(pauseTimeout);
      if (exitFallback) clearTimeout(exitFallback);
    };
  }, []);

  return (
    <AnimatePresence onExitComplete={() => onCompleteRef.current()}>
      {isVisible && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="dot-matrix-bg fixed inset-0 z-[99999] flex items-center justify-center px-4 overflow-hidden"
        >
          <div
            className="w-full max-w-[440px] rounded-2xl overflow-hidden shadow-xl"
            style={{
              backgroundColor: "var(--arch-surface)",
              border: "1px solid var(--arch-border-strong)",
            }}
          >
            {/* Minimal Monochrome Top Strip */}
            <div
              className="h-1 w-full"
              style={{
                background:
                  "linear-gradient(90deg, #0A0A0A 0%, #737373 55%, #E5E5E5 100%)",
              }}
            />

            {/* Header Row */}
            <div
              className="px-6 py-4 flex items-center justify-between"
              style={{ borderBottom: "1px solid var(--arch-border)" }}
            >
              <div className="flex items-center gap-2.5">
                <AvatarMark size={26} />
                <span
                  className="text-xs font-medium tracking-tight"
                  style={{ color: "var(--arch-text)" }}
                >
                  Hello! I&apos;m Piyush
                </span>
                <span
                  aria-hidden="true"
                  className="inline-block text-sm origin-[70%_70%] animate-[wave_2.4s_ease-in-out_infinite]"
                >
                  👋
                </span>
              </div>

              <span
                className="font-mono-tech text-xs font-medium tabular-nums"
                style={{ color: "var(--arch-text)" }}
              >
                {String(count).padStart(3, "0")}%
              </span>
            </div>

            {/* Center Friendly Message */}
            <div className="px-6 py-7">
              <div
                className="font-mono-tech text-[10px] uppercase tracking-[0.16em] mb-2"
                style={{ color: "var(--arch-text-muted)" }}
              >
                HEY, I&apos;M PIYUSH. WELCOME IN!
              </div>
              <p
                className="font-heading italic text-2xl sm:text-3xl leading-snug"
                style={{ color: "var(--arch-text)" }}
              >
                Warming up the{" "}
                <GradientWord
                  variant="hero"
                  className="font-body not-italic font-bold tracking-tight"
                >
                  canvas...
                </GradientWord>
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
                style={{ backgroundColor: "var(--arch-border)" }}
              >
                <div
                  className="absolute top-0 left-0 h-full rounded-full transition-[width] duration-75"
                  style={{
                    width: `${count}%`,
                    backgroundColor: "var(--arch-text)",
                  }}
                />
              </div>

              <span
                className="font-mono-tech text-[10px] uppercase tracking-wider shrink-0"
                style={{ color: "var(--arch-text-dim)" }}
              >
                Portfolio
              </span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
