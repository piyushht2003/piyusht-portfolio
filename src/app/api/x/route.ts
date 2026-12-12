import { NextResponse } from "next/server";
import { xTweetUrls } from "@/lib/data";

export const revalidate = 3600;

const X_HANDLE = "pxvush";
const MAX_TWEETS = 4;

export interface XFeedPost {
  id: string;
  tag: string;
  label: string;
  content: string;
  tweetUrl: string;
  createdAt?: string;
}

export interface XFeedResponse {
  handle: string;
  live: boolean;
  source: "x-api" | "rss" | "oembed" | "none";
  posts: XFeedPost[];
}

function decodeHtmlEntities(text: string): string {
  return text
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

function isReplyOrRetweet(text: string): boolean {
  const trimmed = text.trim();
  return trimmed.startsWith("@") || /^RT\s+@/i.test(trimmed);
}

function extractTag(text: string): string {
  const hashtagMatch = text.match(/#([A-Za-z][A-Za-z0-9_]{1,20})/);
  return hashtagMatch ? `#${hashtagMatch[1]}` : "Post";
}

function formatTweetDate(iso?: string): string {
  if (!iso) return "Post";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "Post";
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

async function fetchFromXApiV2(bearerToken: string): Promise<XFeedPost[] | null> {
  try {
    const userRes = await fetch(
      `https://api.x.com/2/users/by/username/${X_HANDLE}`,
      {
        headers: { Authorization: `Bearer ${bearerToken}` },
        next: { revalidate: 3600 },
      }
    );
    if (!userRes.ok) return null;

    const userJson = (await userRes.json()) as { data?: { id?: string } };
    const userId = userJson.data?.id;
    if (!userId) return null;

    const tweetsRes = await fetch(
      `https://api.x.com/2/users/${userId}/tweets?exclude=replies,retweets&max_results=5&tweet.fields=created_at`,
      {
        headers: { Authorization: `Bearer ${bearerToken}` },
        next: { revalidate: 3600 },
      }
    );
    if (!tweetsRes.ok) return null;

    const tweetsJson = (await tweetsRes.json()) as {
      data?: Array<{ id: string; text: string; created_at?: string }>;
    };

    const rawTweets = tweetsJson.data ?? [];
    const original = rawTweets
      .filter((t) => Boolean(t.text) && !isReplyOrRetweet(t.text))
      .slice(0, MAX_TWEETS)
      .map((t) => ({
        id: t.id,
        tag: extractTag(t.text),
        label: formatTweetDate(t.created_at),
        content: t.text.trim(),
        tweetUrl: `https://x.com/${X_HANDLE}/status/${t.id}`,
        createdAt: t.created_at,
      }));

    return original.length > 0 ? original : null;
  } catch {
    return null;
  }
}

async function fetchFromRssFeed(rssUrl: string): Promise<XFeedPost[] | null> {
  try {
    const res = await fetch(rssUrl, {
      headers: { "User-Agent": "Mozilla/5.0 (compatible; PortfolioXBot/1.0)" },
      next: { revalidate: 3600 },
    });
    if (!res.ok) return null;

    const xml = await res.text();
    const itemRegex = /<item\b[^>]*>([\s\S]*?)<\/item>/gi;
    const posts: XFeedPost[] = [];
    let match: RegExpExecArray | null;

    while ((match = itemRegex.exec(xml)) !== null) {
      const block = match[1];
      const titleRaw = block.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? "";
      const descRaw =
        block.match(/<description[^>]*>([\s\S]*?)<\/description>/i)?.[1] ?? "";
      const linkRaw = block.match(/<link[^>]*>([\s\S]*?)<\/link>/i)?.[1] ?? "";
      const pubDateRaw =
        block.match(/<pubDate[^>]*>([\s\S]*?)<\/pubDate>/i)?.[1] ?? "";

      const text = decodeHtmlEntities(descRaw || titleRaw);
      const titleText = decodeHtmlEntities(titleRaw);
      if (!text || isReplyOrRetweet(text) || isReplyOrRetweet(titleText)) {
        continue;
      }

      const link = decodeHtmlEntities(linkRaw) || `https://x.com/${X_HANDLE}`;
      const normalizedUrl = link.replace(
        /^https?:\/\/(?:[^/]*nitter[^/]*|twitter\.com)/i,
        "https://x.com"
      );

      posts.push({
        id: `rss-${posts.length}-${normalizedUrl.slice(-12)}`,
        tag: extractTag(text),
        label: formatTweetDate(decodeHtmlEntities(pubDateRaw)),
        content: text,
        tweetUrl: normalizedUrl,
        createdAt: decodeHtmlEntities(pubDateRaw) || undefined,
      });

      if (posts.length >= MAX_TWEETS) break;
    }

    return posts.length > 0 ? posts : null;
  } catch {
    return null;
  }
}

async function fetchFromOEmbedUrls(urls: string[]): Promise<XFeedPost[] | null> {
  const candidates = urls
    .map((u) => u.trim())
    .filter((u) => /^https?:\/\/(x|twitter)\.com\/[^/]+\/status\/\d+/i.test(u))
    .slice(0, MAX_TWEETS);

  if (candidates.length === 0) return null;

  try {
    const results = await Promise.all(
      candidates.map(async (tweetUrl, idx): Promise<XFeedPost | null> => {
        const res = await fetch(
          `https://publish.x.com/oembed?url=${encodeURIComponent(
            tweetUrl
          )}&omit_script=true`,
          { next: { revalidate: 3600 } }
        );
        if (!res.ok) return null;

        const json = (await res.json()) as { html?: string };
        if (!json.html) return null;

        const pMatch = json.html.match(/<p[^>]*>([\s\S]*?)<\/p>/i);
        const rawBody = pMatch ? pMatch[1] : json.html;
        const text = decodeHtmlEntities(rawBody);
        if (!text || isReplyOrRetweet(text)) return null;

        const dateMatch = json.html.match(/<a[^>]*>([A-Za-z]+\s+\d+,\s+\d{4})<\/a>\s*<\/blockquote>/i);
        return {
          id: `oembed-${idx}-${tweetUrl.split("/").pop()}`,
          tag: extractTag(text),
          label: dateMatch ? dateMatch[1] : "On X",
          content: text,
          tweetUrl,
        };
      })
    );

    const posts = results.filter((item): item is XFeedPost => item !== null);
    return posts.length > 0 ? posts.slice(0, MAX_TWEETS) : null;
  } catch {
    return null;
  }
}

/**
 * Fetches up to 4 original (non-reply, non-retweet) posts for @pxvush.
 * Checks X_BEARER_TOKEN (X API v2), X_RSS_URL (RSS feed), and xTweetUrls (X oEmbed).
 */
export async function GET() {
  const bearerToken = process.env.X_BEARER_TOKEN?.trim();
  const rssUrl = process.env.X_RSS_URL?.trim();

  if (bearerToken) {
    const apiPosts = await fetchFromXApiV2(bearerToken);
    if (apiPosts) {
      return NextResponse.json<XFeedResponse>(
        { handle: X_HANDLE, live: true, source: "x-api", posts: apiPosts },
        {
          headers: {
            "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
          },
        }
      );
    }
  }

  if (rssUrl) {
    const rssPosts = await fetchFromRssFeed(rssUrl);
    if (rssPosts) {
      return NextResponse.json<XFeedResponse>(
        { handle: X_HANDLE, live: true, source: "rss", posts: rssPosts },
        {
          headers: {
            "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
          },
        }
      );
    }
  }

  if (xTweetUrls.length > 0) {
    const oembedPosts = await fetchFromOEmbedUrls(xTweetUrls);
    if (oembedPosts) {
      return NextResponse.json<XFeedResponse>(
        { handle: X_HANDLE, live: true, source: "oembed", posts: oembedPosts },
        {
          headers: {
            "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
          },
        }
      );
    }
  }

  return NextResponse.json<XFeedResponse>(
    { handle: X_HANDLE, live: false, source: "none", posts: [] },
    {
      headers: {
        "Cache-Control": "public, s-maxage=300, stale-while-revalidate=3600",
      },
    }
  );
}
