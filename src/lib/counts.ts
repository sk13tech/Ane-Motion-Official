import { useCallback, useEffect, useRef, useState } from "react";
import { avatarSeeds, telegramPostsSeed, type ChannelId } from "../content";

const AVATAR_KEY = "ira-hub.avatar.v1";
/** auto-sync every 5 minutes */
export const REFRESH_MS = 5 * 60 * 1000;
const ATTEMPT_TIMEOUT = 8000;
const SLOW_TIMEOUT = 20000;

/** fetch states shared by the count and video hooks */
export type RefreshState = "idle" | "refreshing" | "ok" | "failed";

const IDS: ChannelId[] = ["telegram", "youtube", "instagram"];

const TG_URL = "https://t.me/s/flashsaledealsofficial";
const YT_URL = "https://www.youtube.com/@anemotionofficial";
const IG_URL = "https://www.instagram.com/ane.motion.official/";
/** public statistics page — the only open route to an Instagram follower count.
 *  Deliberately no metadata-API fallback: it serves a *cached* figure that ran
 *  110 behind the live page, so holding the last good value beats going stale. */
const IG_TRACKER = "https://instastatistics.com/ane.motion.official";

/* ------------------------------------------------------------------ *
 * Transport: the origin first, then a chain of public CORS proxies.   *
 * They go up and down daily, so every candidate is *parsed* before we *
 * move on — a 200 that says the wrong thing is not a win.             *
 * ------------------------------------------------------------------ */
interface Route {
  build: (u: string) => string;
  /** r.jina.ai only hands back raw HTML when asked for it (preflight allows the header) */
  headers?: Record<string, string>;
  timeout?: number;
}

const PROXIES: Route[] = [
  { build: (u) => `https://api.allorigins.win/raw?url=${encodeURIComponent(u)}` },
  {
    build: (u) => `https://r.jina.ai/${u}`,
    headers: { "x-respond-with": "html" },
    timeout: SLOW_TIMEOUT,
  },
  { build: (u) => `https://api.codetabs.com/v1/proxy/?quest=${encodeURIComponent(u)}` },
  { build: (u) => `https://test.cors.workers.dev/?${u}` },
  { build: (u) => `https://api.allorigins.win/get?url=${encodeURIComponent(u)}` },
];

async function fetchWithTimeout(
  url: string,
  ms = ATTEMPT_TIMEOUT,
  headers?: Record<string, string>,
): Promise<Response> {
  const ctrl = new AbortController();
  const id = window.setTimeout(() => ctrl.abort(), ms);
  try {
    return await fetch(url, { signal: ctrl.signal, redirect: "follow", headers });
  } finally {
    window.clearTimeout(id);
  }
}

type Parsed = { value: number; approx: boolean; avatar?: string; posts?: string[] };

/**
 * @param directOnly  set for URLs that are already CORS-enabled endpoints
 *                    (metadata APIs) — proxying those is meaningless
 */
export async function resolveFrom<T>(
  url: string,
  parse: (text: string) => T | null,
  directOnly = false,
): Promise<T | null> {
  const attempts: { url: string; headers?: Record<string, string>; timeout: number }[] = directOnly
    ? [{ url, timeout: ATTEMPT_TIMEOUT }]
    : [
        { url, timeout: ATTEMPT_TIMEOUT },
        ...PROXIES.map((p) => ({
          url: p.build(url),
          headers: p.headers,
          timeout: p.timeout ?? ATTEMPT_TIMEOUT,
        })),
      ];

  for (const target of attempts) {
    try {
      const r = await fetchWithTimeout(target.url, target.timeout, target.headers);
      if (!r.ok) continue;
      let text = await r.text();
      if (text.length < 200) continue;
      // some proxies wrap the payload in {contents:"..."}
      if (text.trimStart().startsWith("{")) {
        try {
          const j = JSON.parse(text) as { contents?: string };
          if (typeof j.contents === "string" && j.contents.length > 200) text = j.contents;
        } catch {
          /* the payload is the thing itself — parse it as-is */
        }
      }
      const hit = parse(text);
      if (hit) return hit;
    } catch {
      /* blocked by CORS, timed out, or rate-limited — try the next route */
    }
  }
  return null;
}

/* ------------------------------ parsers ---------------------------- */
/** the channel's public preview, when preview is enabled on the channel */
function parseTelegramPosts(text: string): string[] {
  const out: string[] = [];
  const re = /<div class="tgme_widget_message_text[^"]*"[^>]*>([\s\S]*?)<\/div>/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text)) !== null && out.length < 4) {
    const clean = m[1]
      .replace(/<br\s*\/?>/g, " ")
      .replace(/<[^>]+>/g, "")
      .replace(/&nbsp;/g, " ")
      .replace(/&amp;/g, "&")
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/\s+/g, " ")
      .trim();
    if (clean.length > 20 && !out.includes(clean)) out.push(clean);
  }
  return out;
}

function parseTelegram(text: string): Parsed | null {
  // the channel picture rides along with the member count
  const avatar = text.match(/<meta property="og:image" content="(https:[^"]+)"/)?.[1];
  const posts = parseTelegramPosts(text);
  const m =
    text.match(/class="tgme_page_extra"[^>]*>\s*([\d][\d\s]*)\s*(?:subscribers|members|участников)/i) ||
    text.match(/([\d][\d\s]{0,12})\s*(?:subscribers|members)/i);
  if (!m) return null;
  const n = Number(m[1].replace(/[^\d]/g, ""));
  return n > 0 ? { value: n, approx: false, avatar, posts } : null;
}

function parseYoutube(text: string): Parsed | null {
  // the channel picture rides along with the same page we read the count from
  const avatar =
    text.match(/<meta property="og:image" content="(https:\/\/yt3[^"]+)"/)?.[1] ||
    text.match(/"avatar":\{"thumbnails":\[\{"url":"(https:\/\/yt3[^"]+)"/)?.[1];

  // exact figures only ever appear below 1,000
  const exact = text.match(
    /"subscriberCountText":\{[^{}]*?"(?:content|simpleText)":"\s*([\d,]+)\s*subscribers/i,
  );
  if (exact) {
    const n = Number(exact[1].replace(/[^\d]/g, ""));
    if (n > 0 && n < 1000) return { value: n, approx: false, avatar };
  }
  // "1.86 thousand subscribers" / "1.86K subscribers" — YouTube has rounded since 2019
  const m = text.match(/([\d]+(?:\.[\d]+)?)\s*(thousand|million|billion|[KMB])?\s*subscribers/i);
  if (!m) return null;
  const num = parseFloat(m[1]);
  if (!isFinite(num) || num <= 0) return null;
  const unit = (m[2] || "").toLowerCase();
  const mult =
    unit.startsWith("thousand") || unit === "k"
      ? 1e3
      : unit.startsWith("million") || unit === "m"
        ? 1e6
        : unit.startsWith("billion") || unit === "b"
          ? 1e9
          : 1;
  return { value: Math.round(num * mult), approx: mult > 1, avatar };
}

function parseInstagram(text: string): Parsed | null {
  const patterns = [
    // the tracker's own sentence — the most specific, and immune to the
    // unrelated counts it lists further down the page
    /follower count of\s*([\d,]+)/i,
    /"edge_followed_by":\{"count":\s*(\d+)/,
    /"follower_count":\s*(\d+)/,
    /([\d][\d,]*)\s*[Ff]ollowers/,
  ];
  for (const p of patterns) {
    const m = text.match(p);
    if (!m) continue;
    const n = Number(m[1].replace(/[^\d]/g, ""));
    if (n > 0) return { value: n, approx: false };
  }
  return null;
}

/* ----------------------------- resolution -------------------------- */
async function resolveCount(channel: ChannelId): Promise<(Parsed & { via: string }) | null> {
  if (channel === "instagram") {
    // 1. the tracker page itself, through the proxy chain
    const page = await resolveFrom(IG_TRACKER, parseInstagram);
    if (page) return { ...page, via: "instastatistics.com" };
    // 2. Instagram's own profile HTML — login-walled to servers, but worth one try
    const own = await resolveFrom(IG_URL, parseInstagram);
    if (own) return { ...own, via: "instagram.com" };
    return null;
  }

  const hit = await resolveFrom(
    channel === "telegram" ? TG_URL : YT_URL,
    channel === "telegram" ? parseTelegram : parseYoutube,
  );
  if (!hit) return null;
  return { ...hit, via: channel === "telegram" ? "t.me" : "youtube.com" };
}


/* -------------------------------- hook ---------------------------- */
/**
 * The counts themselves are no longer displayed, but the fetch still runs so
 * each card keeps a live profile picture and the Telegram block stays ready
 * to populate the moment the channel enables its public preview.
 */
export function useLiveCounts() {
  const [liveAvatars, setLiveAvatars] = useState<Record<string, string>>(() => {
    try {
      return JSON.parse(localStorage.getItem(AVATAR_KEY) || "{}") as Record<string, string>;
    } catch {
      return {};
    }
  });
  /** latest Telegram posts — only populated once the channel enables preview */
  const [posts, setPosts] = useState<string[]>(telegramPostsSeed);
  const busy = useRef(false);

  const refresh = useCallback(async () => {
    if (busy.current) return;
    busy.current = true;
    const results = await Promise.all(IDS.map((id) => resolveCount(id).catch(() => null)));

    const tgPosts = results[IDS.indexOf("telegram")]?.posts;
    if (tgPosts && tgPosts.length) setPosts(tgPosts);

    // each platform page carries its own profile picture with the count
    const fresh: Record<string, string> = {};
    IDS.forEach((id, i) => {
      const pic = results[i]?.avatar;
      if (pic) fresh[id] = pic;
    });
    if (Object.keys(fresh).length) {
      setLiveAvatars((prev) => {
        const next = { ...prev, ...fresh };
        try {
          localStorage.setItem(AVATAR_KEY, JSON.stringify(next));
        } catch {
          /* private mode */
        }
        return next;
      });
    }
    busy.current = false;
  }, []);

  useEffect(() => {
    void refresh();
    const timer = window.setInterval(() => void refresh(), REFRESH_MS);
    return () => window.clearInterval(timer);
  }, [refresh]);

  const avatars: Record<ChannelId, string> = {
    telegram: liveAvatars.telegram || avatarSeeds.telegram,
    youtube: liveAvatars.youtube || avatarSeeds.youtube,
    instagram: liveAvatars.instagram || avatarSeeds.instagram,
  };

  return { avatars, posts };
}
