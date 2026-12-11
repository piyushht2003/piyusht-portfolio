"use client";

import { useEffect, useMemo, useState } from "react";
import { FiArrowUpRight, FiCode, FiGithub } from "react-icons/fi";
import type {
  GitHubActivityData,
  GitHubDay,
  LeetCodeActivityData,
} from "@/app/api/activity/route";
import MarginNote from "./MarginNote";
import { useTheme } from "./ThemeProvider";
import GradientWord from "./GradientWord";

const GITHUB_USERNAME = "piyushht2003";
const LEETCODE_USERNAME = "pxvush";
const GITHUB_PROFILE_URL = `https://github.com/${GITHUB_USERNAME}`;
const LEETCODE_PROFILE_URL = `https://leetcode.com/u/${LEETCODE_USERNAME}/`;

const WEEKS_TO_DISPLAY = 53;

function formatShortDate(isoDate: string): string {
  const date = new Date(`${isoDate}T00:00:00`);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function getMonthLabels(weeks: GitHubDay[][]): Array<{ col: number; label: string }> {
  const labels: Array<{ col: number; label: string }> = [];
  let lastMonth = "";

  weeks.forEach((week, colIndex) => {
    const firstValidDay = week.find((d) => Boolean(d.date));
    if (!firstValidDay) return;
    const month = new Date(`${firstValidDay.date}T00:00:00`).toLocaleDateString(
      "en-US",
      { month: "short" }
    );
    if (month !== lastMonth) {
      const prev = labels[labels.length - 1];
      if (!prev || colIndex - prev.col >= 3) {
        labels.push({ col: colIndex, label: month });
      }
      lastMonth = month;
    }
  });

  return labels;
}

function groupDaysIntoWeeks(days: GitHubDay[]): GitHubDay[][] {
  if (!days.length) return [];

  const totalDaysNeeded = WEEKS_TO_DISPLAY * 7;
  const recent = days.slice(-totalDaysNeeded);
  const cols: GitHubDay[][] = [];
  let currentWeek: GitHubDay[] = [];

  const firstDow = new Date(`${recent[0].date}T00:00:00`).getDay();
  for (let i = 0; i < firstDow; i++) {
    currentWeek.push({ date: "", count: 0, level: 0 });
  }

  recent.forEach((day) => {
    currentWeek.push(day);
    if (currentWeek.length === 7) {
      cols.push(currentWeek);
      currentWeek = [];
    }
  });

  if (currentWeek.length > 0) {
    cols.push(currentWeek);
  }

  return cols.slice(-WEEKS_TO_DISPLAY);
}

interface DotHeatmapProps {
  days: GitHubDay[];
  palette: "emerald" | "amber";
  unitSingular: string;
  unitPlural: string;
  isLight: boolean;
}

function DotHeatmap({
  days,
  palette,
  unitSingular,
  unitPlural,
  isLight,
}: DotHeatmapProps) {
  const [hoveredDay, setHoveredDay] = useState<GitHubDay | null>(null);
  const weeks = useMemo(() => groupDaysIntoWeeks(days), [days]);
  const monthLabels = useMemo(() => getMonthLabels(weeks), [weeks]);

  const getDotStyle = (level: 0 | 1 | 2 | 3 | 4) => {
    if (level === 0) {
      return {
        backgroundColor: isLight ? "#F5F5F5" : "#141414",
        border: `1px solid ${isLight ? "#E5E5E5" : "rgba(255, 255, 255, 0.1)"}`,
      };
    }

    const palettes: Record<
      "emerald" | "amber",
      { light: Record<1 | 2 | 3 | 4, string>; dark: Record<1 | 2 | 3 | 4, string> }
    > = {
      emerald: {
        light: {
          1: "#9BE9A8",
          2: "#40C463",
          3: "#30A14E",
          4: "#216E39",
        },
        dark: {
          1: "#0E4429",
          2: "#006D32",
          3: "#26A641",
          4: "#39D353",
        },
      },
      amber: {
        light: {
          1: "#FDE68A",
          2: "#FBBF24",
          3: "#F59E0B",
          4: "#D97706",
        },
        dark: {
          1: "#451A03",
          2: "#92400E",
          3: "#D97706",
          4: "#FBBF24",
        },
      },
    };

    return {
      backgroundColor: isLight
        ? palettes[palette].light[level]
        : palettes[palette].dark[level],
      border: "1px solid transparent",
    };
  };

  if (weeks.length === 0) return null;

  return (
    <div
      className="p-3.5 rounded-xl overflow-x-auto"
      style={{
        backgroundColor: "var(--arch-surface-elevated)",
        border: "1px solid var(--arch-border)",
      }}
    >
      {/* Month Labels */}
      <div className="relative h-4 mb-1.5 min-w-[580px] sm:min-w-0">
        {monthLabels.map((m) => (
          <span
            key={`${m.col}-${m.label}`}
            className="absolute font-mono-tech text-[9px] uppercase tracking-wider"
            style={{
              left: `${(m.col / Math.max(weeks.length, 1)) * 100}%`,
              color: "var(--arch-text-dim)",
            }}
          >
            {m.label}
          </span>
        ))}
      </div>

      {/* Dot Matrix */}
      <div
        className="grid gap-[3px] min-w-[580px] sm:min-w-0"
        style={{
          gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))`,
        }}
        onMouseLeave={() => setHoveredDay(null)}
      >
        {weeks.map((week, wIdx) => (
          <div key={wIdx} className="flex flex-col gap-[3px]">
            {week.map((day, dIdx) =>
              day.date ? (
                <button
                  key={day.date}
                  type="button"
                  onMouseEnter={() => setHoveredDay(day)}
                  onFocus={() => setHoveredDay(day)}
                  aria-label={`${day.count} ${
                    day.count === 1 ? unitSingular : unitPlural
                  } on ${day.date}`}
                  className="w-[10px] h-[10px] rounded-[2.5px] transition-transform duration-150 hover:scale-125 cursor-default mx-auto"
                  style={getDotStyle(day.level)}
                />
              ) : (
                <span
                  key={`pad-${wIdx}-${dIdx}`}
                  className="w-[10px] h-[10px] opacity-0 mx-auto"
                />
              )
            )}
          </div>
        ))}
      </div>

      {/* Footer Readout + Legend */}
      <div
        className="mt-3 pt-2.5 flex items-center justify-between gap-2"
        style={{ borderTop: "1px dashed var(--arch-border)" }}
      >
        <span
          className="font-mono-tech text-[10px] truncate"
          style={{ color: "var(--arch-text-muted)" }}
        >
          {hoveredDay
            ? `${hoveredDay.count} ${
                hoveredDay.count === 1 ? unitSingular : unitPlural
              } · ${formatShortDate(hoveredDay.date)}`
            : weeks.length >= 52
              ? "Full year · hover a dot"
              : `Last ${weeks.length} weeks · hover a dot`}
        </span>

        <div className="flex items-center gap-1 shrink-0">
          <span
            className="font-mono-tech text-[9px] mr-0.5"
            style={{ color: "var(--arch-text-dim)" }}
          >
            Less
          </span>
          {([0, 1, 2, 3, 4] as const).map((lvl) => (
            <span
              key={lvl}
              className="w-2 h-2 rounded-full inline-block"
              style={getDotStyle(lvl)}
            />
          ))}
          <span
            className="font-mono-tech text-[9px] ml-0.5"
            style={{ color: "var(--arch-text-dim)" }}
          >
            More
          </span>
        </div>
      </div>
    </div>
  );
}

export default function BeyondTheCode() {
  const { theme } = useTheme();
  const isLight = theme === "light";

  const [loading, setLoading] = useState(true);
  const [github, setGithub] = useState<GitHubActivityData | null>(null);
  const [leetcode, setLeetcode] = useState<LeetCodeActivityData | null>(null);

  useEffect(() => {
    let active = true;

    fetch("/api/activity")
      .then((res) => (res.ok ? res.json() : null))
      .then(
        (
          data: {
            github?: GitHubActivityData | null;
            leetcode?: LeetCodeActivityData | null;
          } | null
        ) => {
          if (!active || !data) return;
          setGithub(data.github ?? null);
          setLeetcode(data.leetcode ?? null);
        }
      )
      .catch(() => {
        // Fallback links render when state remains null
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const difficultyAccent: Record<"Easy" | "Medium" | "Hard", string> = {
    Easy: isLight ? "#059669" : "#34D399",
    Medium: isLight ? "#D97706" : "#FBBF24",
    Hard: isLight ? "#E11D48" : "#FB7185",
  };

  return (
    <section
      id="insights"
      className="relative w-full"
      style={{ borderBottom: "1px solid var(--arch-border)" }}
    >
      <MarginNote
        text="Commits & daily problem solving"
        className="top-20"
        rotate={-2.5}
      />

      {/* Section Strip */}
      <div
        className="px-6 sm:px-8 py-4 flex items-center justify-between"
        style={{ borderBottom: "1px solid var(--arch-border)" }}
      >
        <span
          className="font-mono-tech text-[11px] tracking-[0.14em]"
          style={{ color: "var(--arch-accent)" }}
        >
          05 · Insights
        </span>
        <span
          className="font-mono-tech text-[11px]"
          style={{ color: "var(--arch-text-dim)" }}
        >
          GitHub + LeetCode
        </span>
      </div>

      {/* Heading */}
      <div
        className="px-6 sm:px-8 py-8"
        style={{ borderBottom: "1px solid var(--arch-border)" }}
      >
        <h2 className="font-heading italic text-3xl sm:text-4xl leading-tight">
          <GradientWord variant="insights">Insights</GradientWord>
        </h2>
      </div>

      {/* Full-Width Stacked Activity Panels (Full-Year Calendar View) */}
      <div className="flex flex-col">
        {/* ─── Top Panel: GitHub Activity ─── */}
        <div
          className="p-6 flex flex-col justify-between border-b"
          style={{ borderColor: "var(--arch-border)" }}
        >
          <div>
            {/* Card Header */}
            <div className="flex items-center justify-between gap-3 mb-5">
              <div className="flex items-center gap-2.5">
                <span
                  className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                  style={{
                    backgroundColor: isLight
                      ? "rgba(110, 64, 201, 0.1)"
                      : "rgba(167, 139, 250, 0.16)",
                    border: isLight
                      ? "1px solid rgba(110, 64, 201, 0.25)"
                      : "1px solid rgba(167, 139, 250, 0.34)",
                    color: isLight ? "#6E40C9" : "#A78BFA",
                  }}
                >
                  <FiGithub size={15} />
                </span>
                <div>
                  <div
                    className="text-sm font-semibold"
                    style={{ color: "var(--arch-text)" }}
                  >
                    GitHub Activity
                  </div>
                  <div
                    className="font-mono-tech text-[11px]"
                    style={{ color: "var(--arch-text-muted)" }}
                  >
                    @{GITHUB_USERNAME}
                  </div>
                </div>
              </div>

              <a
                href={GITHUB_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg font-mono-tech text-[11px] transition-colors hover:bg-[var(--arch-accent-soft)]"
                style={{
                  backgroundColor: "var(--arch-surface-elevated)",
                  border: "1px solid var(--arch-border)",
                  color: "var(--arch-text)",
                }}
              >
                Profile <FiArrowUpRight size={12} />
              </a>
            </div>

            {/* Body */}
            {loading ? (
              <div className="py-8 flex flex-col gap-3 animate-pulse">
                <div
                  className="h-7 w-36 rounded-md"
                  style={{ backgroundColor: "var(--arch-surface-elevated)" }}
                />
                <div
                  className="h-24 w-full rounded-xl"
                  style={{ backgroundColor: "var(--arch-surface-elevated)" }}
                />
              </div>
            ) : github && github.days.length > 0 ? (
              <div className="flex flex-col gap-3.5">
                <div className="flex items-baseline gap-2">
                  <span
                    className="font-heading italic text-3xl leading-none"
                    style={{ color: "var(--arch-text)" }}
                  >
                    {github.totalContributions.toLocaleString()}
                  </span>
                  <span
                    className="font-mono-tech text-[11px]"
                    style={{ color: "var(--arch-text-muted)" }}
                  >
                    contributions / yr
                  </span>
                </div>

                <DotHeatmap
                  days={github.days}
                  palette="emerald"
                  unitSingular="commit"
                  unitPlural="commits"
                  isLight={isLight}
                />

                {/* Factual Summary Chips derived from fetched days */}
                <div
                  className="p-3.5 rounded-xl grid grid-cols-2 gap-3"
                  style={{
                    backgroundColor: "var(--arch-surface-elevated)",
                    border: "1px solid var(--arch-border)",
                  }}
                >
                  <div>
                    <div
                      className="font-mono-tech text-[10px] uppercase tracking-wider mb-0.5"
                      style={{ color: "var(--arch-text-dim)" }}
                    >
                      Active days (12m)
                    </div>
                    <div
                      className="font-heading italic text-xl"
                      style={{ color: "var(--arch-text)" }}
                    >
                      {github.days.filter((d) => d.count > 0 || d.level > 0).length}
                    </div>
                  </div>
                  <div
                    className="pl-3"
                    style={{ borderLeft: "1px dashed var(--arch-border)" }}
                  >
                    <div
                      className="font-mono-tech text-[10px] uppercase tracking-wider mb-0.5"
                      style={{ color: "var(--arch-text-dim)" }}
                    >
                      Best day (12m)
                    </div>
                    <div
                      className="font-heading italic text-xl"
                      style={{ color: isLight ? "#16A34A" : "#4ADE80" }}
                    >
                      {Math.max(...github.days.map((d) => d.count), 0)}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div
                className="p-5 rounded-xl text-center"
                style={{
                  backgroundColor: "var(--arch-surface-elevated)",
                  border: "1px solid var(--arch-border)",
                }}
              >
                <p
                  className="text-xs leading-relaxed mb-3"
                  style={{ color: "var(--arch-text-muted)" }}
                >
                  GitHub contribution feed is temporarily unavailable. View live
                  repositories and commit history directly on GitHub.
                </p>
                <a
                  href={GITHUB_PROFILE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-mono-tech text-xs"
                  style={{
                    backgroundColor: "var(--arch-accent-soft)",
                    border: "1px solid var(--arch-accent-border)",
                    color: "var(--arch-accent)",
                  }}
                >
                  Open GitHub <FiArrowUpRight size={13} />
                </a>
              </div>
            )}
          </div>
        </div>

        {/* ─── Right Panel: LeetCode Progress ─── */}
        <div className="p-6 flex flex-col justify-between">
          <div>
            {/* Card Header */}
            <div className="flex items-center justify-between gap-3 mb-5">
              <div className="flex items-center gap-2.5">
                <span
                  className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                  style={{
                    backgroundColor: isLight
                      ? "rgba(217, 119, 6, 0.1)"
                      : "rgba(251, 191, 36, 0.16)",
                    border: isLight
                      ? "1px solid rgba(217, 119, 6, 0.25)"
                      : "1px solid rgba(251, 191, 36, 0.34)",
                    color: isLight ? "#D97706" : "#FBBF24",
                  }}
                >
                  <FiCode size={15} />
                </span>
                <div>
                  <div
                    className="text-sm font-semibold"
                    style={{ color: "var(--arch-text)" }}
                  >
                    LeetCode Progress
                  </div>
                  <div
                    className="font-mono-tech text-[11px]"
                    style={{ color: "var(--arch-text-muted)" }}
                  >
                    @{LEETCODE_USERNAME}
                  </div>
                </div>
              </div>

              <a
                href={LEETCODE_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg font-mono-tech text-[11px] transition-colors hover:bg-[var(--arch-accent-soft)]"
                style={{
                  backgroundColor: "var(--arch-surface-elevated)",
                  border: "1px solid var(--arch-border)",
                  color: "var(--arch-text)",
                }}
              >
                Profile <FiArrowUpRight size={12} />
              </a>
            </div>

            {/* Body */}
            {loading ? (
              <div className="py-8 flex flex-col gap-3 animate-pulse">
                <div
                  className="h-7 w-32 rounded-md"
                  style={{ backgroundColor: "var(--arch-surface-elevated)" }}
                />
                <div
                  className="h-24 w-full rounded-xl"
                  style={{ backgroundColor: "var(--arch-surface-elevated)" }}
                />
              </div>
            ) : leetcode ? (
              <div className="flex flex-col gap-3.5">
                {/* Total Solved Readout */}
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="flex items-baseline gap-2">
                    <span
                      className="font-heading italic text-3xl leading-none"
                      style={{ color: "var(--arch-text)" }}
                    >
                      {leetcode.totalSolved}
                    </span>
                    <span
                      className="font-mono-tech text-[11px]"
                      style={{ color: "var(--arch-text-muted)" }}
                    >
                      {leetcode.totalQuestions
                        ? `/ ${leetcode.totalQuestions} solved`
                        : "problems solved"}
                    </span>
                  </div>

                  {(leetcode.totalActiveDays || leetcode.streak) && (
                    <div className="flex items-center gap-2 font-mono-tech text-[10px]">
                      {leetcode.totalActiveDays ? (
                        <span style={{ color: "var(--arch-text-muted)" }}>
                          {leetcode.totalActiveDays}d active
                        </span>
                      ) : null}
                      {leetcode.streak ? (
                        <span style={{ color: isLight ? "#d97706" : "#fbbf24" }}>
                          {leetcode.streak}d streak
                        </span>
                      ) : null}
                    </div>
                  )}
                </div>

                {/* Submission Calendar Heatmap */}
                {leetcode.calendar && leetcode.calendar.length > 0 && (
                  <DotHeatmap
                    days={leetcode.calendar}
                    palette="amber"
                    unitSingular="submission"
                    unitPlural="submissions"
                    isLight={isLight}
                  />
                )}

                {/* Difficulty Breakdown Card */}
                <div
                  className="p-3.5 rounded-xl flex flex-col gap-3"
                  style={{
                    backgroundColor: "var(--arch-surface-elevated)",
                    border: "1px solid var(--arch-border)",
                  }}
                >
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                    {leetcode.breakdown.map((row) => {
                      const pct =
                        row.total && row.total > 0
                          ? Math.min(100, Math.max(2, (row.solved / row.total) * 100))
                          : 0;
                      const color = difficultyAccent[row.difficulty];

                      return (
                        <div key={row.difficulty}>
                          <div className="flex items-center justify-between text-xs mb-1.5">
                            <span
                              className="inline-flex items-center gap-2 font-medium"
                              style={{ color }}
                            >
                              <span
                                className="w-2 h-2 rounded-full"
                                style={{ backgroundColor: color }}
                              />
                              {row.difficulty}
                            </span>
                            <span
                              className="font-mono-tech text-[11px]"
                              style={{ color: "var(--arch-text-muted)" }}
                            >
                              <strong style={{ color: "var(--arch-text)" }}>
                                {row.solved}
                              </strong>
                              {row.total ? ` / ${row.total}` : ""}
                            </span>
                          </div>
                          <div
                            className="w-full h-1.5 rounded-full overflow-hidden"
                            style={{
                              backgroundColor: isLight
                                ? "rgba(20, 16, 38, 0.08)"
                                : "rgba(255, 255, 255, 0.08)",
                            }}
                          >
                            <div
                              className="h-full rounded-full transition-all duration-700"
                              style={{
                                width: row.solved > 0 ? `${pct}%` : "0%",
                                backgroundColor: color,
                              }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {(leetcode.acceptanceRate !== null ||
                    leetcode.contestRating !== null) && (
                    <div
                      className="pt-2.5 flex flex-wrap items-center justify-between gap-3"
                      style={{ borderTop: "1px dashed var(--arch-border)" }}
                    >
                      {leetcode.acceptanceRate !== null && (
                        <div className="font-mono-tech text-[11px]">
                          <span style={{ color: "var(--arch-text-dim)" }}>
                            Acceptance{" "}
                          </span>
                          <span style={{ color: isLight ? "#059669" : "#34D399" }}>
                            {leetcode.acceptanceRate}%
                          </span>
                        </div>
                      )}
                      {leetcode.contestRating !== null && (
                        <div className="font-mono-tech text-[11px]">
                          <span style={{ color: "var(--arch-text-dim)" }}>
                            Contest{" "}
                          </span>
                          <span style={{ color: isLight ? "#D97706" : "#FBBF24" }}>
                            {leetcode.contestRating}
                          </span>
                          {leetcode.attendedContests ? (
                            <span style={{ color: "var(--arch-text-dim)" }}>
                              {" "}
                              ({leetcode.attendedContests})
                            </span>
                          ) : null}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div
                className="p-5 rounded-xl text-center"
                style={{
                  backgroundColor: "var(--arch-surface-elevated)",
                  border: "1px solid var(--arch-border)",
                }}
              >
                <p
                  className="text-xs leading-relaxed mb-3"
                  style={{ color: "var(--arch-text-muted)" }}
                >
                  LeetCode live stats are temporarily unavailable. View solved
                  problems and submissions directly on LeetCode.
                </p>
                <a
                  href={LEETCODE_PROFILE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-mono-tech text-xs"
                  style={{
                    backgroundColor: "var(--arch-accent-soft)",
                    border: "1px solid var(--arch-accent-border)",
                    color: "var(--arch-accent)",
                  }}
                >
                  Open LeetCode <FiArrowUpRight size={13} />
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
