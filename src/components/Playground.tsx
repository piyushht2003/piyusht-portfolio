"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useSpring } from "motion/react";
import { FiCheck, FiCpu, FiRefreshCw, FiSliders, FiZap } from "react-icons/fi";
import MarginNote from "./MarginNote";
import GradientWord from "./GradientWord";
import { useTheme } from "./ThemeProvider";

/* ── Toy 1: Magnetic Spring CTA ─────────────────────────────────── */
function MagneticToy({ isLight }: { isLight: boolean }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [clicks, setClicks] = useState(0);

  const springX = useSpring(0, { stiffness: 280, damping: 18, mass: 0.6 });
  const springY = useSpring(0, { stiffness: 280, damping: 18, mass: 0.6 });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = boxRef.current?.getBoundingClientRect();
    if (!rect) return;
    const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 34;
    const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 26;
    springX.set(dx);
    springY.set(dy);
    setCoords({ x: Math.round(dx), y: Math.round(dy) });
  };

  const handleLeave = () => {
    springX.set(0);
    springY.set(0);
    setCoords({ x: 0, y: 0 });
  };

  return (
    <div className="p-5 sm:p-6 flex flex-col justify-between gap-4">
      <div className="flex items-center justify-between gap-2">
        <span
          className="font-mono-tech text-[10px] uppercase tracking-[0.14em]"
          style={{ color: isLight ? "#2563EB" : "#60A5FA" }}
        >
          01 · Spring Physics
        </span>
        <span
          className="font-mono-tech text-[10px] tabular-nums"
          style={{ color: "var(--arch-text-dim)" }}
        >
          dx:{coords.x} dy:{coords.y}
        </span>
      </div>

      <div
        ref={boxRef}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        className="h-28 rounded-xl flex items-center justify-center relative overflow-hidden cursor-crosshair select-none"
        style={{
          backgroundColor: "var(--arch-surface-elevated)",
          border: "1px dashed var(--arch-border-strong)",
        }}
      >
        <motion.button
          type="button"
          style={{
            x: springX,
            y: springY,
            backgroundColor: isLight ? "#0A0A0A" : "#FFFFFF",
            color: isLight ? "#FFFFFF" : "#0A0A0A",
          }}
          whileTap={{ scale: 0.94 }}
          onClick={() => setClicks((c) => c + 1)}
          className="px-4 py-2 rounded-full text-xs font-medium inline-flex items-center gap-1.5 shadow-sm cursor-pointer"
        >
          <FiZap size={12} />
          {clicks > 0 ? `Felt right ×${clicks}` : "Pull me"}
        </motion.button>
      </div>

      <p className="text-xs leading-relaxed" style={{ color: "var(--arch-text-muted)" }}>
        Damped spring attraction responding smoothly to pointer vectors.
      </p>
    </div>
  );
}

/* ── Toy 2: Mini Interactive Bayer Pattern Toy ──────────────────── */
const MINI_BAYER = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];

type ShaderMode = "wave" | "radial" | "checker";

function BayerMiniToy({ isLight }: { isLight: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mode, setMode] = useState<ShaderMode>("wave");
  const pulseRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const cols = 44;
    const rows = 16;
    canvas.width = cols;
    canvas.height = rows;
    const imgData = ctx.createImageData(cols, rows);
    let raf = 0;

    const draw = (now: number) => {
      raf = requestAnimationFrame(draw);
      const t = now * 0.002;
      const pulse = Math.max(0, 1 - (now - pulseRef.current) / 900);
      const data = imgData.data;

      for (let r = 0; r < rows; r++) {
        const ny = r / rows;
        const bayerRow = MINI_BAYER[r & 3];
        for (let c = 0; c < cols; c++) {
          const nx = c / cols;
          const threshold = (bayerRow[c & 3] + 0.5) / 16;

          let level = 0;
          if (mode === "wave") {
            level = 0.5 + 0.42 * Math.sin(nx * 6 + t + ny * 3) + pulse * 0.25;
          } else if (mode === "radial") {
            const dx = (nx - 0.5) * 2.2;
            const dy = ny - 0.5;
            const dist = Math.sqrt(dx * dx + dy * dy);
            level = 0.52 + 0.45 * Math.cos(dist * 7 - t * 1.8) + pulse * 0.25;
          } else {
            level =
              0.5 +
              0.45 * Math.sin(nx * 10 + t) * Math.cos(ny * 6 - t * 0.8) +
              pulse * 0.25;
          }

          let rgb: [number, number, number];
          if (level > threshold + 0.35) {
            rgb = isLight ? [3, 105, 161] : [255, 255, 255];
          } else if (level > threshold) {
            rgb = [46, 184, 236];
          } else if (level + 0.25 > threshold) {
            rgb = [249, 223, 91];
          } else {
            rgb = isLight ? [255, 255, 255] : [18, 24, 38];
          }

          const idx = (r * cols + c) * 4;
          data[idx] = rgb[0];
          data[idx + 1] = rgb[1];
          data[idx + 2] = rgb[2];
          data[idx + 3] = 255;
        }
      }
      ctx.putImageData(imgData, 0, 0);
    };

    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [isLight, mode]);

  return (
    <div className="p-5 sm:p-6 flex flex-col justify-between gap-4">
      <div className="flex items-center justify-between gap-2">
        <span
          className="font-mono-tech text-[10px] uppercase tracking-[0.14em]"
          style={{ color: isLight ? "#0891B2" : "#22D3EE" }}
        >
          02 · 2D Bayer Shader
        </span>
        <div className="flex items-center gap-1">
          {(["wave", "radial", "checker"] as const).map((m) => {
            const active = mode === m;
            return (
              <button
                key={m}
                type="button"
                onClick={() => {
                  setMode(m);
                  pulseRef.current = performance.now();
                }}
                className="px-2 py-0.5 rounded font-mono-tech text-[10px] capitalize cursor-pointer transition-colors"
                style={{
                  backgroundColor: active
                    ? isLight
                      ? "#0A0A0A"
                      : "#FFFFFF"
                    : "var(--arch-surface-elevated)",
                  color: active
                    ? isLight
                      ? "#FFFFFF"
                      : "#0A0A0A"
                    : "var(--arch-text-muted)",
                  border: "1px solid var(--arch-border)",
                }}
              >
                {m}
              </button>
            );
          })}
        </div>
      </div>

      <canvas
        ref={canvasRef}
        onClick={() => {
          pulseRef.current = performance.now();
        }}
        aria-label="Interactive Bayer dither mini shader"
        className="w-full h-28 rounded-xl block cursor-pointer"
        style={{
          imageRendering: "pixelated",
          border: "1px solid var(--arch-border)",
        }}
      />

      <p className="text-xs leading-relaxed" style={{ color: "var(--arch-text-muted)" }}>
        Switch live procedural math or click canvas to pulse threshold.
      </p>
    </div>
  );
}

/* ── Toy 3: Easing Curve Switcher ───────────────────────────────── */
const CURVES = {
  spring: {
    label: "Spring",
    path: "M 6 38 C 18 38, 22 4, 42 12 C 58 18, 66 8, 94 10",
    transition: { type: "spring" as const, stiffness: 360, damping: 16 },
    desc: "Overshoots subtly with natural mass & bounce.",
  },
  snappy: {
    label: "Snappy",
    path: "M 6 38 C 14 10, 32 10, 94 10",
    transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] as const },
    desc: "Fast start, clean zero-overshoot settle.",
  },
  linear: {
    label: "Linear",
    path: "M 6 38 L 94 10",
    transition: { duration: 0.36, ease: "linear" as const },
    desc: "Constant speed — mechanical, great for tickers.",
  },
};

type CurveKey = keyof typeof CURVES;

function EasingToy({ isLight }: { isLight: boolean }) {
  const [curve, setCurve] = useState<CurveKey>("spring");
  const [toggled, setToggled] = useState(false);
  const current = CURVES[curve];

  return (
    <div className="p-5 sm:p-6 flex flex-col justify-between gap-4">
      <div className="flex items-center justify-between gap-2">
        <span
          className="font-mono-tech text-[10px] uppercase tracking-[0.14em] inline-flex items-center gap-1.5"
          style={{ color: isLight ? "#059669" : "#34D399" }}
        >
          <FiSliders size={11} /> 03 · Easing Curves
        </span>
        <div className="flex items-center gap-1">
          {(Object.keys(CURVES) as CurveKey[]).map((key) => {
            const active = curve === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => {
                  setCurve(key);
                  setToggled((prev) => !prev);
                }}
                className="px-2 py-0.5 rounded font-mono-tech text-[10px] cursor-pointer transition-colors"
                style={{
                  backgroundColor: active
                    ? isLight
                      ? "#0A0A0A"
                      : "#FFFFFF"
                    : "var(--arch-surface-elevated)",
                  color: active
                    ? isLight
                      ? "#FFFFFF"
                      : "#0A0A0A"
                    : "var(--arch-text-muted)",
                  border: "1px solid var(--arch-border)",
                }}
              >
                {CURVES[key].label}
              </button>
            );
          })}
        </div>
      </div>

      <div
        className="h-28 rounded-xl px-4 flex items-center justify-between gap-4"
        style={{
          backgroundColor: "var(--arch-surface-elevated)",
          border: "1px solid var(--arch-border)",
        }}
      >
        <svg viewBox="0 0 100 46" className="w-24 h-12 shrink-0">
          <line
            x1="6"
            y1="38"
            x2="94"
            y2="38"
            stroke="var(--arch-border-strong)"
            strokeWidth="1"
            strokeDasharray="2 2"
          />
          <path
            d={current.path}
            fill="none"
            stroke={isLight ? "#059669" : "#34D399"}
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>

        <button
          type="button"
          onClick={() => setToggled((prev) => !prev)}
          aria-label="Toggle animated switch"
          className="w-16 h-8 rounded-full p-1 flex items-center cursor-pointer transition-colors"
          style={{
            justifyContent: toggled ? "flex-end" : "flex-start",
            backgroundColor: toggled
              ? isLight
                ? "#059669"
                : "#34D399"
              : "var(--arch-surface)",
            border: "1px solid var(--arch-border-strong)",
          }}
        >
          <motion.span
            layout
            transition={current.transition}
            className="w-5 h-5 rounded-full block shadow-sm"
            style={{
              backgroundColor: toggled
                ? "#FFFFFF"
                : isLight
                  ? "#0A0A0A"
                  : "#FFFFFF",
            }}
          />
        </button>
      </div>

      <p className="text-xs leading-relaxed" style={{ color: "var(--arch-text-muted)" }}>
        {current.desc}
      </p>
    </div>
  );
}

/* ── Toy 4: Hold-to-Confirm Micro-Interaction ───────────────────── */
function HoldShipToy({ isLight }: { isLight: boolean }) {
  const [progress, setProgress] = useState(0);
  const [shipped, setShipped] = useState(false);
  const rafRef = useRef<number | null>(null);
  const startRef = useRef<number>(0);

  const stopHold = () => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (!shipped) {
      setProgress(0);
    }
  };

  const startHold = () => {
    if (shipped) return;
    startRef.current = performance.now();

    const tick = (now: number) => {
      const pct = Math.min(100, ((now - startRef.current) / 850) * 100);
      setProgress(pct);
      if (pct >= 100) {
        setShipped(true);
        rafRef.current = null;
        return;
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
  };

  useEffect(() => () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
  }, []);

  return (
    <div className="p-5 sm:p-6 flex flex-col justify-between gap-4">
      <div className="flex items-center justify-between gap-2">
        <span
          className="font-mono-tech text-[10px] uppercase tracking-[0.14em] inline-flex items-center gap-1.5"
          style={{ color: isLight ? "#D97706" : "#FBBF24" }}
        >
          <FiCpu size={11} /> 04 · Hold Interaction
        </span>
        {shipped && (
          <button
            type="button"
            onClick={() => {
              setShipped(false);
              setProgress(0);
            }}
            className="inline-flex items-center gap-1 font-mono-tech text-[10px] cursor-pointer hover:underline"
            style={{ color: "var(--arch-text-muted)" }}
          >
            <FiRefreshCw size={10} /> Reset
          </button>
        )}
      </div>

      <div
        className="h-28 rounded-xl flex items-center justify-center"
        style={{
          backgroundColor: "var(--arch-surface-elevated)",
          border: "1px solid var(--arch-border)",
        }}
      >
        <button
          type="button"
          onPointerDown={startHold}
          onPointerUp={stopHold}
          onPointerLeave={stopHold}
          onPointerCancel={stopHold}
          onKeyDown={(e) => {
            if ((e.key === " " || e.key === "Enter") && !shipped && !rafRef.current) {
              startHold();
            }
          }}
          onKeyUp={stopHold}
          className="relative px-5 py-2.5 rounded-full text-xs font-medium overflow-hidden select-none cursor-pointer"
          style={{
            backgroundColor: shipped
              ? isLight
                ? "#059669"
                : "#34D399"
              : "var(--arch-surface)",
            border: "1px solid var(--arch-border-strong)",
            color: shipped
              ? isLight
                ? "#FFFFFF"
                : "#0A0A0A"
              : "var(--arch-text)",
          }}
        >
          {!shipped && (
            <span
              aria-hidden="true"
              className="absolute inset-y-0 left-0 pointer-events-none transition-none"
              style={{
                width: `${progress}%`,
                backgroundColor: isLight
                  ? "rgba(217, 119, 6, 0.22)"
                  : "rgba(251, 191, 36, 0.28)",
              }}
            />
          )}
          <span className="relative z-10 inline-flex items-center gap-1.5">
            {shipped ? (
              <>
                <FiCheck size={13} /> Shipped to prod
              </>
            ) : progress > 0 ? (
              `Hold… ${Math.round(progress)}%`
            ) : (
              "Hold to deploy"
            )}
          </span>
        </button>
      </div>

      <p className="text-xs leading-relaxed" style={{ color: "var(--arch-text-muted)" }}>
        Press-and-hold guard prevents accidental clicks on high-stakes actions.
      </p>
    </div>
  );
}

/* ── Main Section ───────────────────────────────────────────────── */
export default function Playground() {
  const { theme } = useTheme();
  const isLight = theme === "light";

  return (
    <section
      id="lab"
      className="relative w-full"
      style={{ borderBottom: "1px solid var(--arch-border)" }}
    >
      <MarginNote text="Tiny toys built for feel" className="top-20" rotate={2.5} />

      {/* Section Strip */}
      <div
        className="px-6 sm:px-8 py-4 flex items-center justify-between"
        style={{ borderBottom: "1px solid var(--arch-border)" }}
      >
        <span
          className="font-mono-tech text-[11px] tracking-[0.14em]"
          style={{ color: "var(--arch-accent)" }}
        >
          06 · Lab
        </span>
        <span
          className="font-mono-tech text-[11px]"
          style={{ color: "var(--arch-text-dim)" }}
        >
          Interactive craft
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
          Interactive{" "}
          <GradientWord
            variant="lab"
            className="font-body not-italic font-bold uppercase tracking-tight"
          >
            Lab
          </GradientWord>
        </h2>
      </div>

      {/* 2x2 Hairline Sandbox Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2">
        <div
          className="border-b md:border-r"
          style={{ borderColor: "var(--arch-border)" }}
        >
          <MagneticToy isLight={isLight} />
        </div>
        <div className="border-b" style={{ borderColor: "var(--arch-border)" }}>
          <BayerMiniToy isLight={isLight} />
        </div>
        <div
          className="border-b md:border-b-0 md:border-r"
          style={{ borderColor: "var(--arch-border)" }}
        >
          <EasingToy isLight={isLight} />
        </div>
        <div>
          <HoldShipToy isLight={isLight} />
        </div>
      </div>
    </section>
  );
}
