"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "./ThemeProvider";

// Classic 4x4 Bayer ordered dithering matrix (normalized 0..15)
const BAYER_4X4 = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];

const PIXEL_SIZE = 5;

interface Ripple {
  x: number;
  y: number;
  start: number;
}

type RGB = readonly [number, number, number];

export default function HeroBanner() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0.5,
    y: 0.5,
    active: false,
  });
  const ripplesRef = useRef<Ripple[]>([]);
  const { theme } = useTheme();
  const isLight = theme === "light";

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let cols = 1;
    let rows = 1;
    let imgData = ctx.createImageData(1, 1);
    let rafId = 0;
    let lastDraw = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      cols = Math.max(1, Math.ceil(rect.width / PIXEL_SIZE));
      rows = Math.max(1, Math.ceil(rect.height / PIXEL_SIZE));
      canvas.width = cols;
      canvas.height = rows;
      imgData = ctx.createImageData(cols, rows);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const drawFrame = (now: number) => {
      rafId = requestAnimationFrame(drawFrame);

      if (!prefersReduced && now - lastDraw < 40) return;
      lastDraw = now;

      const t = prefersReduced ? 0 : now * 0.0008;
      const px = pointerRef.current.x;
      const py = pointerRef.current.y;
      const pActive = pointerRef.current.active;

      ripplesRef.current = ripplesRef.current.filter((r) => now - r.start < 1800);

      // Clean White, Sunburst Yellow (#F9DF5B), and Sky/Ocean Blue (#2EB8EC -> #0369A1) palette
      const bg: RGB = isLight ? [255, 255, 255] : [11, 20, 38];
      const ridge1: RGB = isLight ? [3, 105, 161] : [255, 255, 255];
      const ridge1Soft: RGB = isLight ? [14, 165, 233] : [46, 184, 236];
      const ridge2: RGB = isLight ? [46, 184, 236] : [2, 132, 199];
      const mist1: RGB = isLight ? [249, 223, 91] : [249, 223, 91];
      const mist2: RGB = isLight ? [254, 240, 138] : [234, 179, 8];
      const skySpark: RGB = isLight ? [46, 184, 236] : [255, 255, 255];
      const skyGrain: RGB = isLight ? [254, 249, 212] : [22, 36, 66];

      const data = imgData.data;
      const aspect = cols / Math.max(rows, 1);

      for (let r = 0; r < rows; r++) {
        const ny = r / rows;
        const bayerRow = BAYER_4X4[r & 3];

        for (let c = 0; c < cols; c++) {
          const nx = c / cols;
          const threshold = (bayerRow[c & 3] + 0.5) / 16;

          let cursorLift = 0;
          if (pActive) {
            const dx = nx - px;
            const dy = ny - py;
            const distSq = dx * dx * 2.2 + dy * dy;
            cursorLift = Math.exp(-distSq * 14) * 0.14;
          }

          let rippleOffset = 0;
          for (const rip of ripplesRef.current) {
            const age = (now - rip.start) / 1000;
            const dx = (nx - rip.x) * aspect;
            const dy = ny - rip.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            const ring = Math.exp(-Math.pow(dist - age * 1.15, 2) * 32);
            rippleOffset +=
              ring * Math.sin(dist * 24 - age * 10) * 0.055 * (1 - age / 1.8);
          }

          const wave1 =
            0.34 +
            0.09 * Math.sin(nx * 5.2 + t * 1.1) +
            0.04 * Math.cos(nx * 10.5 - t * 0.7) -
            cursorLift * 0.6 +
            rippleOffset;

          const wave2 =
            0.55 +
            0.08 * Math.sin(nx * 4.1 - t * 0.9 + 1.4) +
            0.035 * Math.sin(nx * 9.0 + t * 1.3) -
            cursorLift * 0.8 +
            rippleOffset * 1.2;

          const wave3 =
            0.74 +
            0.07 * Math.cos(nx * 6.0 + t * 1.2 + 2.5) +
            0.03 * Math.sin(nx * 12.0 - t * 0.6) -
            cursorLift +
            rippleOffset * 1.4;

          let rgb: RGB = bg;

          if (ny >= wave3) {
            const depth = (ny - wave3) / Math.max(0.05, 1 - wave3);
            if (depth + 0.2 > threshold) {
              rgb = ridge1;
            } else if (depth + 0.45 > threshold) {
              rgb = ridge1Soft;
            }
          } else if (ny >= wave2) {
            const band = (ny - wave2) / Math.max(0.05, wave3 - wave2);
            if (band * 0.85 + 0.15 > threshold) {
              rgb = ridge2;
            }
          } else if (ny >= wave1) {
            const band = (ny - wave1) / Math.max(0.05, wave2 - wave1);
            if (band * 0.75 + 0.1 > threshold) {
              rgb = mist1;
            } else if (band * 0.9 > threshold) {
              rgb = mist2;
            }
          } else {
            const skyFade = (1 - ny / Math.max(wave1, 0.1)) * 0.2;
            const spark =
              Math.sin(c * 12.9898 + r * 78.233 + Math.floor(t * 2)) * 43758.5453;
            const frac = spark - Math.floor(spark);
            if (frac > 0.993) {
              rgb = skySpark;
            } else if (skyFade > threshold) {
              rgb = skyGrain;
            }
          }

          const idx = (r * cols + c) * 4;
          data[idx] = rgb[0];
          data[idx + 1] = rgb[1];
          data[idx + 2] = rgb[2];
          data[idx + 3] = 255;
        }
      }

      ctx.putImageData(imgData, 0, 0);

      if (prefersReduced) {
        cancelAnimationFrame(rafId);
      }
    };

    rafId = requestAnimationFrame(drawFrame);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [isLight]);

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    pointerRef.current = {
      x: (e.clientX - rect.left) / Math.max(1, rect.width),
      y: (e.clientY - rect.top) / Math.max(1, rect.height),
      active: true,
    };
  };

  const handlePointerLeave = () => {
    pointerRef.current.active = false;
  };

  const handleClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    ripplesRef.current.push({
      x: (e.clientX - rect.left) / Math.max(1, rect.width),
      y: (e.clientY - rect.top) / Math.max(1, rect.height),
      start: performance.now(),
    });
  };

  return (
    <canvas
      ref={canvasRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onClick={handleClick}
      aria-label="Interactive dithered pixel horizon artwork"
      className="w-full h-full block cursor-crosshair"
      style={{ imageRendering: "pixelated" }}
    />
  );
}
