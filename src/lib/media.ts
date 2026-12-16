import { useCallback, useEffect, useRef, useState } from "react";
import { latestVideosSeed } from "../content";
import { REFRESH_MS, resolveFrom, type RefreshState } from "./counts";

export interface LatestVideo {
  videoId: string;
  title: string;
  published: string;
  views: string;
}

const RSS = "https://www.youtube.com/feeds/videos.xml?channel_id=UC6Vho2kjM6d359Kc5fV7_LQ";
/** the feed returns fifteen; the page shows three */
const TAKE = 3;

const decode = (s: string) =>
  s
    .replace(/<!\[CDATA\[|\]\]>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;/g, "'");

function entryToVideo(entry: string): LatestVideo | null {
  const videoId = entry.match(/<yt:videoId>([^<]+)<\/yt:videoId>/)?.[1];
  const title = entry.match(/<title>([\s\S]*?)<\/title>/)?.[1];
  if (!videoId || !title) return null;
  return {
    videoId,
    title: decode(title).trim(),
    published: entry.match(/<published>([^<]+)<\/published>/)?.[1] ?? "",
    views: entry.match(/views="(\d+)"/)?.[1] ?? "",
  };
}

/** newest first — three entries straight from the feed */
export function parseRss(text: string): LatestVideo[] {
  const entries = text.match(/<entry>[\s\S]*?<\/entry>/g) ?? [];
  const out: LatestVideo[] = [];
  for (const e of entries) {
    if (out.length >= TAKE) break;
    const v = entryToVideo(e);
    if (v) out.push(v);
  }
  return out;
}

export function useLatestVideo() {
  const [videos, setVideos] = useState<LatestVideo[]>(latestVideosSeed);
  const [state, setState] = useState<RefreshState>("idle");
  const busy = useRef(false);

  const refresh = useCallback(async () => {
    if (busy.current) return;
    busy.current = true;
    setState("refreshing");
    try {
      const hit = await resolveFrom(RSS, parseRss);
      if (hit && hit.length) {
        setVideos(hit);
        setState("ok");
      } else {
        setState("failed");
      }
    } catch {
      setState("failed");
    }
    busy.current = false;
  }, []);

  useEffect(() => {
    void refresh();
    const timer = window.setInterval(() => void refresh(), REFRESH_MS);
    return () => window.clearInterval(timer);
  }, [refresh]);

  return { videos, state, refresh };
}

/** i.ytimg.com always serves the standard sizes, no CORS needed for an <img> */
export const thumb = (videoId: string, size: "maxresdefault" | "hqdefault" | "mqdefault") =>
  `https://i.ytimg.com/vi/${videoId}/${size}.jpg`;

export function videoDate(iso: string): string {
  if (!iso) return "";
  const d = new Date(iso);
  if (isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
}
