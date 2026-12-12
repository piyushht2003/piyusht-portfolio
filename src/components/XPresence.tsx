"use client";

import { FiArrowUpRight } from "react-icons/fi";
import AvatarMark from "./AvatarMark";
import MarginNote from "./MarginNote";
import { useTheme } from "./ThemeProvider";

const X_HANDLE = "pxvush";
const X_PROFILE_URL = `https://x.com/${X_HANDLE}`;

function XLogo({ size = 13 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export default function XPresence() {
  const { theme } = useTheme();
  const isLight = theme === "light";

  return (
    <section
      id="x"
      className="relative w-full"
      style={{ borderBottom: "1px solid var(--arch-border)" }}
    >
      <MarginNote text="Come say hi on X" className="top-20" rotate={-2.5} />

      <div
        className="px-6 py-8 sm:px-8"
        style={{ borderBottom: "1px solid var(--arch-border)" }}
      >
        <h2
          className="font-heading italic text-3xl leading-tight sm:text-4xl"
          style={{ color: "var(--arch-text)" }}
        >
          Wanna catch what I&apos;m up to lately?
        </h2>
        <p
          className="mt-2 max-w-lg text-xs leading-relaxed sm:text-sm"
          style={{ color: "var(--arch-text-muted)" }}
        >
          I&apos;m new to posting, but I&apos;ll start sharing what&apos;s on my
          mind—side projects, experiments, and things I&apos;m learning along the
          way.
        </p>
      </div>

      <div
        className="flex flex-wrap items-center justify-between gap-4 bg-[var(--arch-surface-elevated)] px-6 py-5 sm:px-8"
      >
        <div className="flex items-center gap-3">
          <AvatarMark size={38} />
          <div>
            <div className="flex items-center gap-2">
              <span
                className="text-sm font-semibold"
                style={{ color: "var(--arch-text)" }}
              >
                Piyush
              </span>
              <span
                className="font-mono-tech text-[11px]"
                style={{ color: "var(--arch-text-muted)" }}
              >
                @{X_HANDLE}
              </span>
            </div>
          </div>
        </div>

        <a
          href={X_PROFILE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-medium transition-transform duration-150 hover:-translate-y-0.5"
          style={{
            backgroundColor: isLight ? "#0A0A0A" : "#FFFFFF",
            color: isLight ? "#FFFFFF" : "#0A0A0A",
          }}
        >
          <XLogo size={12} />
          Follow on X
          <FiArrowUpRight size={12} />
        </a>
      </div>
    </section>
  );
}
