"use client";

import { useEffect, useState } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import type { XFeedPost, XFeedResponse } from "@/app/api/x/route";
import AvatarMark from "./AvatarMark";
import GradientWord from "./GradientWord";
import MarginNote from "./MarginNote";
import { useTheme } from "./ThemeProvider";

const X_HANDLE = "pxvush";
const X_PROFILE_URL = `https://x.com/${X_HANDLE}`;
const MAX_DISPLAYED_POSTS = 4;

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

  const [loading, setLoading] = useState(true);
  const [posts, setPosts] = useState<XFeedPost[]>([]);
  const [isLive, setIsLive] = useState(false);

  useEffect(() => {
    let active = true;

    fetch("/api/x")
      .then((res) => (res.ok ? (res.json() as Promise<XFeedResponse>) : null))
      .then((data) => {
        if (!active || !data || !Array.isArray(data.posts)) return;
        setPosts(data.posts.slice(0, MAX_DISPLAYED_POSTS));
        setIsLive(Boolean(data.live));
      })
      .catch(() => {
        // Leave empty state cleanly on network error
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <section
      id="x"
      className="relative w-full"
      style={{ borderBottom: "1px solid var(--arch-border)" }}
    >
      <MarginNote text="Come say hi on X" className="top-20" rotate={-2.5} />

      {/* Section Strip */}
      <div
        className="px-6 sm:px-8 py-4 flex items-center justify-between"
        style={{ borderBottom: "1px solid var(--arch-border)" }}
      >
        <span
          className="font-mono-tech text-[11px] tracking-[0.14em]"
          style={{ color: "var(--arch-accent)" }}
        >
          07 · On X
        </span>
        <span
          className="inline-flex items-center gap-1.5 font-mono-tech text-[11px]"
          style={{
            color: isLive
              ? isLight
                ? "#059669"
                : "#34D399"
              : "var(--arch-text-dim)",
          }}
        >
          {isLive && (
            <span
              className="w-1.5 h-1.5 rounded-full animate-pulse"
              style={{ backgroundColor: isLight ? "#059669" : "#34D399" }}
            />
          )}
          {isLive ? `Live · @${X_HANDLE}` : `@${X_HANDLE}`}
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
          What I&apos;m up to on{" "}
          <GradientWord
            variant="x"
            className="font-body not-italic font-bold uppercase tracking-tight"
          >
            X
          </GradientWord>
        </h2>
        <p
          className="text-xs sm:text-sm mt-2 max-w-lg leading-relaxed"
          style={{ color: "var(--arch-text-muted)" }}
        >
          If you want to know what I&apos;m working on, tinkering with, or
          thinking about lately — connect with me on X.
        </p>
      </div>

      {/* Profile Header Card */}
      <div
        className="px-6 sm:px-8 py-5 flex flex-wrap items-center justify-between gap-4"
        style={{
          borderBottom: "1px solid var(--arch-border)",
          backgroundColor: "var(--arch-surface-elevated)",
        }}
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
            <p
              className="text-xs mt-0.5"
              style={{ color: "var(--arch-text-muted)" }}
            >
              Daily updates, side projects &amp; whatever I&apos;m working on
            </p>
          </div>
        </div>

        <a
          href={X_PROFILE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-medium transition-transform duration-150 hover:-translate-y-0.5"
          style={{
            backgroundColor: isLight ? "#0A0A0A" : "#FFFFFF",
            color: isLight ? "#FFFFFF" : "#0A0A0A",
          }}
        >
          <XLogo size={12} />
          Connect on X
          <FiArrowUpRight size={12} />
        </a>
      </div>

      {/* Feed Body: Loading -> Real Posts (2-4) -> Clean Empty State */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2">
          {[0, 1].map((idx) => (
            <div
              key={idx}
              className={`p-6 animate-pulse ${idx === 0 ? "border-b md:border-b-0 md:border-r" : ""}`}
              style={{ borderColor: "var(--arch-border)" }}
            >
              <div
                className="h-4 w-28 rounded mb-4"
                style={{ backgroundColor: "var(--arch-surface-elevated)" }}
              />
              <div
                className="h-12 w-full rounded-lg"
                style={{ backgroundColor: "var(--arch-surface-elevated)" }}
              />
            </div>
          ))}
        </div>
      ) : posts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2">
          {posts.map((post, idx) => {
            const isOddLast = idx === posts.length - 1 && posts.length % 2 === 1;
            const isLeftCol = idx % 2 === 0;
            const isLastRow =
              idx >= posts.length - (posts.length % 2 === 0 ? 2 : 1);

            return (
              <a
                key={post.id}
                href={post.tweetUrl || X_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={`group p-6 flex flex-col justify-between gap-4 transition-colors duration-200 hover:bg-[var(--arch-surface-hover)] ${
                  isOddLast ? "md:col-span-2" : isLeftCol ? "md:border-r" : ""
                } ${!isLastRow ? "border-b" : ""}`}
                style={{ borderColor: "var(--arch-border)" }}
              >
                <div>
                  {/* Meta Row */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2">
                      <span
                        className="w-6 h-6 rounded-full inline-flex items-center justify-center shrink-0"
                        style={{
                          backgroundColor: isLight
                            ? "rgba(2, 132, 199, 0.1)"
                            : "rgba(56, 189, 248, 0.16)",
                          color: isLight ? "#0284C7" : "#38BDF8",
                        }}
                      >
                        <XLogo size={11} />
                      </span>
                      <span
                        className="font-mono-tech text-[10px]"
                        style={{ color: "var(--arch-text-dim)" }}
                      >
                        Piyush
                      </span>
                    </div>

                    <span
                      className="font-mono-tech text-[10px] px-2 py-0.5 rounded-full"
                      style={{
                        backgroundColor: "var(--arch-surface-elevated)",
                        border: "1px solid var(--arch-border)",
                        color: "var(--arch-text-muted)",
                      }}
                    >
                      {post.tag}
                    </span>
                  </div>

                  {/* Post Body */}
                  <p
                    className="text-xs sm:text-[13px] leading-relaxed"
                    style={{ color: "var(--arch-text)" }}
                  >
                    {post.content}
                  </p>
                </div>

                {/* Footer Link */}
                <div
                  className="pt-3 flex items-center justify-between font-mono-tech text-[10px]"
                  style={{ borderTop: "1px dashed var(--arch-border)" }}
                >
                  <span style={{ color: "var(--arch-text-dim)" }}>@{X_HANDLE}</span>
                  <span
                    className="inline-flex items-center gap-1 opacity-75 group-hover:opacity-100 transition-opacity"
                    style={{ color: isLight ? "#0284C7" : "#38BDF8" }}
                  >
                    View on X <FiArrowUpRight size={11} />
                  </span>
                </div>
              </a>
            );
          })}
        </div>
      ) : (
        <div className="p-8 text-center">
          <p
            className="text-xs sm:text-sm max-w-md mx-auto leading-relaxed mb-4"
            style={{ color: "var(--arch-text-muted)" }}
          >
            If you want to know what I&apos;m up to lately, connect with me on X
            at <strong style={{ color: "var(--arch-text)" }}>@{X_HANDLE}</strong>.
            Recent tweets show up right here once connected.
          </p>
          <a
            href={X_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full font-mono-tech text-xs transition-colors"
            style={{
              backgroundColor: isLight
                ? "rgba(2, 132, 199, 0.1)"
                : "rgba(56, 189, 248, 0.16)",
              border: isLight
                ? "1px solid rgba(2, 132, 199, 0.25)"
                : "1px solid rgba(56, 189, 248, 0.34)",
              color: isLight ? "#0284C7" : "#38BDF8",
            }}
          >
            <XLogo size={11} /> Connect on X (@{X_HANDLE}) <FiArrowUpRight size={12} />
          </a>
        </div>
      )}
    </section>
  );
}
