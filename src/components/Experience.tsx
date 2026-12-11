"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { experience } from "@/lib/data";
import MarginNote from "./MarginNote";
import GradientWord from "./GradientWord";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Experience() {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const items = gsap.utils.toArray<HTMLElement>(".exp-card");
      items.forEach((item) => {
        gsap.fromTo(
          item,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            ease: "power3.out",
            scrollTrigger: {
              trigger: item,
              start: "top 88%",
              once: true,
            },
          }
        );
      });
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      id="experience"
      className="relative w-full"
      style={{ borderBottom: "1px solid var(--arch-border)" }}
    >
      <MarginNote text="Where I've shipped work" className="top-16" rotate={2} />

      {/* Section Strip */}
      <div
        className="px-6 sm:px-8 py-4 flex items-center justify-between"
        style={{ borderBottom: "1px solid var(--arch-border)" }}
      >
        <span
          className="font-mono-tech text-[11px] tracking-[0.14em]"
          style={{ color: "var(--arch-accent)" }}
        >
          02 · Experience
        </span>
        <span
          className="font-mono-tech text-[11px]"
          style={{ color: "var(--arch-text-dim)" }}
        >
          {experience.length} {experience.length === 1 ? "role" : "roles"}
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
          Work{" "}
          <GradientWord
            variant="work"
            className="font-body not-italic font-bold uppercase tracking-tight"
          >
            Experience
          </GradientWord>
        </h2>
      </div>

      {/* Timeline Entries */}
      <div className="flex flex-col">
        {experience.map((item, idx) => {
          const isCurrent = item.endDate.toLowerCase() === "present";

          return (
            <article
              key={item.id}
              className="exp-card px-6 sm:px-8 py-8 transition-colors duration-200 hover:bg-[var(--arch-surface-hover)]"
              style={{
                borderTop: idx > 0 ? "1px solid var(--arch-border)" : "none",
              }}
            >
              {/* Top Meta Row */}
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-3">
                  <h3
                    className="font-body font-bold text-lg sm:text-xl tracking-tight"
                    style={{ color: "var(--arch-text)" }}
                  >
                    {item.company}
                  </h3>
                  {item.location && (
                    <span
                      className="font-mono-tech text-[11px] px-2 py-0.5 rounded-md"
                      style={{
                        backgroundColor: "var(--arch-surface-elevated)",
                        border: "1px solid var(--arch-border)",
                        color: "var(--arch-text-muted)",
                      }}
                    >
                      {item.location}
                    </span>
                  )}
                </div>

                <span
                  className="inline-flex items-center gap-2 font-mono-tech text-xs"
                  style={{ color: "var(--arch-text-muted)" }}
                >
                  {isCurrent && (
                    <span
                      className="w-1.5 h-1.5 rounded-full animate-pulse"
                      style={{ backgroundColor: "var(--arch-accent)" }}
                    />
                  )}
                  {item.startDate} — {item.endDate}
                </span>
              </div>

              {/* Role */}
              <h4
                className="font-heading italic text-xl sm:text-2xl mb-3"
                style={{ color: "var(--arch-accent)" }}
              >
                {item.role}
              </h4>

              {item.summary && (
                <p
                  className="text-sm sm:text-[15px] leading-relaxed mb-5"
                  style={{ color: "var(--arch-text)" }}
                >
                  {item.summary}
                </p>
              )}

              {/* Highlights */}
              <ul className="flex flex-col gap-2.5 mb-6">
                {item.description.map((bullet, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span
                      className="font-mono-tech text-xs mt-1 shrink-0"
                      style={{ color: "var(--arch-text-dim)" }}
                    >
                      →
                    </span>
                    <p
                      className="text-sm leading-relaxed"
                      style={{ color: "var(--arch-text-muted)" }}
                    >
                      {bullet}
                    </p>
                  </li>
                ))}
              </ul>

              {/* Stack Pills */}
              <div className="flex flex-wrap gap-1.5">
                {item.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono-tech text-[11px] px-2.5 py-1 rounded-md"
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
            </article>
          );
        })}
      </div>
    </section>
  );
}
