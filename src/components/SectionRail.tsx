"use client";

import { useEffect, useState } from "react";

const SECTIONS = [
  { id: "home", code: "00", label: "Hero" },
  { id: "about", code: "01", label: "Profile" },
  { id: "experience", code: "02", label: "Experience" },
  { id: "projects", code: "03", label: "Work" },
  { id: "skills", code: "04", label: "Stack" },
  { id: "insights", code: "05", label: "Insights" },
  { id: "lab", code: "06", label: "Lab" },
  { id: "x", code: "07", label: "On X" },
  { id: "contact", code: "08", label: "Connect" },
] as const;

export default function SectionRail() {
  const [active, setActive] = useState<string>("home");

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActive(id);
          }
        },
        { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <aside
      aria-label="Section minimap"
      className="hidden xl:flex flex-col gap-3 fixed left-6 top-1/2 -translate-y-1/2 z-30 select-none"
    >
      <span
        className="font-mono-tech text-[10px] uppercase tracking-[0.2em] mb-1 transition-colors duration-300"
        style={{ color: "var(--arch-text-dim)" }}
      >
        Index
      </span>
      {SECTIONS.map((sec) => {
        const isActive = active === sec.id;
        return (
          <button
            key={sec.id}
            type="button"
            onClick={() => scrollTo(sec.id)}
            className="group flex items-center gap-2.5 text-left cursor-pointer py-0.5"
          >
            <span
              className="block h-[1.5px] rounded-full transition-all duration-300"
              style={{
                width: isActive ? 24 : 10,
                backgroundColor: isActive
                  ? "var(--arch-accent)"
                  : "var(--arch-border-strong)",
              }}
            />
            <span
              className={`font-mono-tech text-[10px] tracking-[0.14em] uppercase transition-all duration-300 ${
                isActive
                  ? "opacity-100 translate-x-0"
                  : "opacity-0 -translate-x-1 group-hover:opacity-80 group-hover:translate-x-0"
              }`}
              style={{
                color: isActive ? "var(--arch-text)" : "var(--arch-text-muted)",
              }}
            >
              {sec.code} {sec.label}
            </span>
          </button>
        );
      })}
    </aside>
  );
}
