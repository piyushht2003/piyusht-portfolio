import { NextResponse } from "next/server";

export const revalidate = 3600;

export interface GitHubDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface GitHubActivityData {
  username: string;
  profileUrl: string;
  totalContributions: number;
  days: GitHubDay[];
}

export interface LeetCodeDifficultyStat {
  difficulty: "Easy" | "Medium" | "Hard";
  solved: number;
  total: number | null;
}

export interface LeetCodeActivityData {
  username: string;
  profileUrl: string;
  totalSolved: number;
  totalQuestions: number | null;
  breakdown: LeetCodeDifficultyStat[];
  acceptanceRate: number | null;
  contestRating: number | null;
  attendedContests: number | null;
  streak: number | null;
  totalActiveDays: number | null;
  calendar: GitHubDay[];
}

const GITHUB_USERNAME = "piyushht2003";
const LEETCODE_USERNAME = "pxvush";

function parseGitHubContributionsHtml(html: string): GitHubActivityData | null {
  // Total contributions heading: e.g. "184 contributions in the last year"
  const totalMatch = html.match(/([\d,]+)\s+contributions?\s+in\s+(?:the\s+last\s+year|\d{4})/i);
  const totalFromHeading = totalMatch
    ? parseInt(totalMatch[1].replace(/,/g, ""), 10)
    : 0;

  // Map tooltip id -> count
  const tooltipCounts = new Map<string, number>();
  const tooltipRegex =
    /<tool-tip[^>]*\bfor="([^"]+)"[^>]*>([\s\S]*?)<\/tool-tip>/gi;
  let tipMatch: RegExpExecArray | null;
  while ((tipMatch = tooltipRegex.exec(html)) !== null) {
    const targetId = tipMatch[1];
    const text = tipMatch[2].replace(/\s+/g, " ").trim();
    const numMatch = text.match(/^([\d,]+)\s+contribution/i);
    if (numMatch) {
      tooltipCounts.set(targetId, parseInt(numMatch[1].replace(/,/g, ""), 10));
    } else if (/^No contributions/i.test(text)) {
      tooltipCounts.set(targetId, 0);
    }
  }

  // Extract <td ... data-date="..." ... data-level="..."> cells
  const tdRegex = /<td\b[^>]*\bContributionCalendar-day\b[^>]*>/gi;
  const days: GitHubDay[] = [];
  let tdMatch: RegExpExecArray | null;

  while ((tdMatch = tdRegex.exec(html)) !== null) {
    const tag = tdMatch[0];
    const dateMatch = tag.match(/\bdata-date="(\d{4}-\d{2}-\d{2})"/);
    const levelMatch = tag.match(/\bdata-level="([0-4])"/);
    const idMatch = tag.match(/\bid="([^"]+)"/);

    if (!dateMatch || !levelMatch) continue;

    const date = dateMatch[1];
    const level = Number(levelMatch[1]) as 0 | 1 | 2 | 3 | 4;
    const count = idMatch && tooltipCounts.has(idMatch[1])
      ? tooltipCounts.get(idMatch[1])!
      : 0;

    days.push({ date, count, level });
  }

  if (days.length === 0) return null;

  days.sort((a, b) => a.date.localeCompare(b.date));
  const sumCounts = days.reduce((acc, d) => acc + d.count, 0);

  return {
    username: GITHUB_USERNAME,
    profileUrl: `https://github.com/${GITHUB_USERNAME}`,
    totalContributions: totalFromHeading || sumCounts,
    days,
  };
}

async function fetchGitHubActivity(): Promise<GitHubActivityData | null> {
  try {
    const res = await fetch(
      `https://github.com/users/${GITHUB_USERNAME}/contributions`,
      {
        headers: {
          "User-Agent": "Mozilla/5.0 (compatible; PortfolioActivityBot/1.0)",
          Accept: "text/html",
        },
        next: { revalidate: 3600 },
      }
    );

    if (res.ok) {
      const html = await res.text();
      const parsed = parseGitHubContributionsHtml(html);
      if (parsed) return parsed;
    }
  } catch {
    // Fall through to secondary endpoint
  }

  try {
    const fallbackRes = await fetch(
      `https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=last`,
      { next: { revalidate: 3600 } }
    );
    if (!fallbackRes.ok) return null;
    const json = (await fallbackRes.json()) as {
      total?: { lastYear?: number };
      contributions?: Array<{ date: string; count: number; level: number }>;
    };

    if (!Array.isArray(json.contributions) || json.contributions.length === 0) {
      return null;
    }

    const days: GitHubDay[] = json.contributions
      .map((item) => ({
        date: item.date,
        count: item.count,
        level: Math.min(4, Math.max(0, item.level)) as 0 | 1 | 2 | 3 | 4,
      }))
      .sort((a, b) => a.date.localeCompare(b.date));

    const total =
      typeof json.total?.lastYear === "number"
        ? json.total.lastYear
        : days.reduce((acc, d) => acc + d.count, 0);

    return {
      username: GITHUB_USERNAME,
      profileUrl: `https://github.com/${GITHUB_USERNAME}`,
      totalContributions: total,
      days,
    };
  } catch {
    return null;
  }
}

function buildLeetCodeCalendarDays(
  rawCalendar: string | Record<string, number> | null | undefined,
  numDays = 365
): GitHubDay[] {
  if (!rawCalendar) return [];

  let parsedMap: Record<string, number> = {};
  try {
    parsedMap =
      typeof rawCalendar === "string" ? JSON.parse(rawCalendar) : rawCalendar;
  } catch {
    return [];
  }

  const byDate = new Map<string, number>();
  for (const [ts, rawCount] of Object.entries(parsedMap)) {
    const sec = Number(ts);
    const count = Number(rawCount);
    if (!Number.isFinite(sec) || !Number.isFinite(count) || count <= 0) continue;
    const iso = new Date(sec * 1000).toISOString().slice(0, 10);
    byDate.set(iso, (byDate.get(iso) ?? 0) + count);
  }

  const days: GitHubDay[] = [];
  const today = new Date();
  const utcToday = Date.UTC(
    today.getUTCFullYear(),
    today.getUTCMonth(),
    today.getUTCDate()
  );

  for (let i = numDays - 1; i >= 0; i--) {
    const d = new Date(utcToday - i * 86_400_000);
    const iso = d.toISOString().slice(0, 10);
    const count = byDate.get(iso) ?? 0;
    const level: 0 | 1 | 2 | 3 | 4 =
      count === 0 ? 0 : count <= 2 ? 1 : count <= 4 ? 2 : count <= 7 ? 3 : 4;
    days.push({ date: iso, count, level });
  }

  return days;
}

async function fetchLeetCodeActivity(): Promise<LeetCodeActivityData | null> {
  const query = `
    query getUserProfile($username: String!) {
      allQuestionsCount {
        difficulty
        count
      }
      matchedUser(username: $username) {
        username
        submitStats: submitStatsGlobal {
          acSubmissionNum {
            difficulty
            count
            submissions
          }
          totalSubmissionNum {
            difficulty
            count
            submissions
          }
        }
        userCalendar {
          streak
          totalActiveDays
          submissionCalendar
        }
      }
      userContestRanking(username: $username) {
        attendedContestsCount
        rating
      }
    }
  `;

  try {
    const res = await fetch("https://leetcode.com/graphql/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Referer: `https://leetcode.com/u/${LEETCODE_USERNAME}/`,
        "User-Agent": "Mozilla/5.0 (compatible; PortfolioActivityBot/1.0)",
      },
      body: JSON.stringify({
        query,
        variables: { username: LEETCODE_USERNAME },
      }),
      next: { revalidate: 3600 },
    });

    if (!res.ok) return null;

    const json = (await res.json()) as {
      data?: {
        allQuestionsCount?: Array<{ difficulty: string; count: number }>;
        matchedUser?: {
          username: string;
          submitStats?: {
            acSubmissionNum?: Array<{
              difficulty: string;
              count: number;
              submissions: number;
            }>;
            totalSubmissionNum?: Array<{
              difficulty: string;
              count: number;
              submissions: number;
            }>;
          };
          userCalendar?: {
            streak?: number;
            totalActiveDays?: number;
            submissionCalendar?: string | Record<string, number>;
          } | null;
        } | null;
        userContestRanking?: {
          attendedContestsCount?: number;
          rating?: number;
        } | null;
      };
    };

    const matched = json.data?.matchedUser;
    if (!matched?.submitStats?.acSubmissionNum) return null;

    const acList = matched.submitStats.acSubmissionNum;
    const totalSubList = matched.submitStats.totalSubmissionNum ?? [];
    const allCounts = json.data?.allQuestionsCount ?? [];

    const findCount = (
      arr: Array<{ difficulty: string; count: number }>,
      diff: string
    ) => arr.find((item) => item.difficulty === diff)?.count ?? null;

    const totalSolved = findCount(acList, "All") ?? 0;
    const totalQuestions = findCount(allCounts, "All");

    const breakdown: LeetCodeDifficultyStat[] = (
      ["Easy", "Medium", "Hard"] as const
    ).map((diff) => ({
      difficulty: diff,
      solved: findCount(acList, diff) ?? 0,
      total: findCount(allCounts, diff),
    }));

    const acAllSubs =
      acList.find((item) => item.difficulty === "All")?.submissions ?? 0;
    const totalAllSubs =
      totalSubList.find((item) => item.difficulty === "All")?.submissions ?? 0;

    const acceptanceRate =
      totalAllSubs > 0
        ? Math.round((acAllSubs / totalAllSubs) * 1000) / 10
        : null;

    const contest = json.data?.userContestRanking;
    const attendedContests =
      typeof contest?.attendedContestsCount === "number" &&
      contest.attendedContestsCount > 0
        ? contest.attendedContestsCount
        : null;
    const contestRating =
      attendedContests && typeof contest?.rating === "number"
        ? Math.round(contest.rating)
        : null;

    const cal = matched.userCalendar;
    const streak = typeof cal?.streak === "number" ? cal.streak : null;
    const totalActiveDays =
      typeof cal?.totalActiveDays === "number" ? cal.totalActiveDays : null;
    const calendar = buildLeetCodeCalendarDays(cal?.submissionCalendar);

    return {
      username: matched.username || LEETCODE_USERNAME,
      profileUrl: `https://leetcode.com/u/${LEETCODE_USERNAME}/`,
      totalSolved,
      totalQuestions,
      breakdown,
      acceptanceRate,
      contestRating,
      attendedContests,
      streak,
      totalActiveDays,
      calendar,
    };
  } catch {
    return null;
  }
}

export async function GET() {
  const [github, leetcode] = await Promise.all([
    fetchGitHubActivity(),
    fetchLeetCodeActivity(),
  ]);

  return NextResponse.json(
    { github, leetcode },
    {
      headers: {
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
      },
    }
  );
}
