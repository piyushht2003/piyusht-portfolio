"use client";

import { useTheme } from "./ThemeProvider";

export type HeadingColorVariant =
  | "hero"
  | "about"
  | "work"
  | "projects"
  | "stack"
  | "insights"
  | "lab"
  | "x"
  | "contact";

const GRADIENTS: Record<
  HeadingColorVariant,
  { light: string; dark: string; fallbackLight: string; fallbackDark: string }
> = {
  hero: {
    light: "linear-gradient(120deg, #EA580C 0%, #E11D48 52%, #9333EA 100%)",
    dark: "linear-gradient(120deg, #FB923C 0%, #FB7185 52%, #C084FC 100%)",
    fallbackLight: "#E11D48",
    fallbackDark: "#FB7185",
  },
  about: {
    light: "linear-gradient(120deg, #6D28D9 0%, #0891B2 100%)",
    dark: "linear-gradient(120deg, #A78BFA 0%, #22D3EE 100%)",
    fallbackLight: "#6D28D9",
    fallbackDark: "#A78BFA",
  },
  work: {
    light: "linear-gradient(120deg, #059669 0%, #0D9488 100%)",
    dark: "linear-gradient(120deg, #34D399 0%, #2DD4BF 100%)",
    fallbackLight: "#059669",
    fallbackDark: "#34D399",
  },
  projects: {
    light: "linear-gradient(120deg, #E11D48 0%, #F97316 100%)",
    dark: "linear-gradient(120deg, #FB7185 0%, #FB923C 100%)",
    fallbackLight: "#E11D48",
    fallbackDark: "#FB7185",
  },
  stack: {
    light: "linear-gradient(120deg, #D97706 0%, #EA580C 100%)",
    dark: "linear-gradient(120deg, #FBBF24 0%, #FB923C 100%)",
    fallbackLight: "#D97706",
    fallbackDark: "#FBBF24",
  },
  insights: {
    light: "linear-gradient(120deg, #65A30D 0%, #16A34A 100%)",
    dark: "linear-gradient(120deg, #A3E635 0%, #4ADE80 100%)",
    fallbackLight: "#16A34A",
    fallbackDark: "#4ADE80",
  },
  lab: {
    light: "linear-gradient(120deg, #2563EB 0%, #06B6D4 100%)",
    dark: "linear-gradient(120deg, #60A5FA 0%, #22D3EE 100%)",
    fallbackLight: "#2563EB",
    fallbackDark: "#60A5FA",
  },
  x: {
    light: "linear-gradient(120deg, #0284C7 0%, #4F46E5 100%)",
    dark: "linear-gradient(120deg, #38BDF8 0%, #818CF8 100%)",
    fallbackLight: "#0284C7",
    fallbackDark: "#38BDF8",
  },
  contact: {
    light: "linear-gradient(120deg, #DB2777 0%, #7C3AED 100%)",
    dark: "linear-gradient(120deg, #F472B6 0%, #A78BFA 100%)",
    fallbackLight: "#DB2777",
    fallbackDark: "#F472B6",
  },
};

interface GradientWordProps {
  variant: HeadingColorVariant;
  children: React.ReactNode;
  className?: string;
}

export default function GradientWord({
  variant,
  children,
  className = "",
}: GradientWordProps) {
  const { theme } = useTheme();
  const isLight = theme === "light";
  const cfg = GRADIENTS[variant];

  return (
    <span
      className={`inline-block ${className}`}
      style={{
        paddingTop: "0.08em",
        marginTop: "-0.08em",
        paddingBottom: "0.22em",
        marginBottom: "-0.22em",
        paddingLeft: "0.04em",
        marginLeft: "-0.04em",
        paddingRight: "0.14em",
        color: isLight ? cfg.fallbackLight : cfg.fallbackDark,
        backgroundImage: isLight ? cfg.light : cfg.dark,
        WebkitBackgroundClip: "text",
        backgroundClip: "text",
        WebkitTextFillColor: "transparent",
      }}
    >
      {children}
    </span>
  );
}
