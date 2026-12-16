import { ArrowUpRight } from "lucide-react";
import { thumb, videoDate, type LatestVideo } from "../lib/media";
import { Eyebrow } from "./ui";

/** uploaded inside the last two days — worth shouting about */
const isFresh = (iso: string): boolean => {
  const t = new Date(iso).getTime();
  return isFinite(t) && Date.now() - t < 48 * 60 * 60 * 1000;
};

const PlayGlyph = ({ className = "h-7 w-7" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path d="M8.5 5.4 18.6 12 8.5 18.6z" fill="currentColor" />
  </svg>
);

/* ---------------------- hero: the newest film ---------------------- */
function BigVideo({ v }: { v: LatestVideo }) {
  const date = videoDate(v.published);
  const fresh = isFresh(v.published);
  return (
    <div className="relative">
      <span
        aria-hidden="true"
        className="absolute inset-0 rounded-[var(--radius)] bg-[var(--line)] ring-1 ring-[rgba(21,18,15,0.1)]"
        style={{ transform: "translate(7px, 9px) rotate(-1.1deg)" }}
      />
      <a
        href={`https://www.youtube.com/watch?v=${v.videoId}`}
        target="_blank"
        rel="noopener noreferrer"
        className="peel group relative block overflow-hidden rounded-[var(--radius)] border-[3px] border-[var(--card)] bg-[var(--card)] shadow-[var(--shadow)] ring-1 ring-[rgba(21,18,15,0.1)]"
      >
        {/* poster — isolated so the riso wash blends only with the photo */}
        <span className="relative isolate block overflow-hidden bg-black">
          <img
            src={thumb(v.videoId, "maxresdefault")}
            alt={v.title}
            onError={(e) => {
              // maxres is missing on some uploads; the standard size always exists
              if (!e.currentTarget.src.endsWith("hqdefault.jpg")) {
                e.currentTarget.src = thumb(v.videoId, "hqdefault");
              }
            }}
            className="aspect-video w-full object-cover object-center transition-transform duration-[900ms] ease-out group-hover:scale-[1.05]"
          />
          {/* the print develops as you approach it */}
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-[var(--accent)] opacity-25 mix-blend-multiply transition-opacity duration-700 group-hover:opacity-0"
          />
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/20"
          />

          <span className="absolute left-4 top-4 flex flex-wrap items-center gap-2 sm:left-5 sm:top-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--ink)] px-3.5 py-2">
              <span className="eyebrow text-[var(--foil)]">Latest upload</span>
            </span>
            {fresh && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-3 py-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--on-accent)]" />
                <span className="eyebrow text-[var(--on-accent)]">New</span>
              </span>
            )}
          </span>

          {/* centred play button with a foil ping */}
          <span className="absolute inset-0 grid place-items-center">
            <span className="relative">
              <span className="grid h-16 w-16 place-items-center rounded-full bg-white text-black shadow-[0_14px_34px_-10px_rgba(0,0,0,0.7)] transition-transform duration-500 ease-out group-hover:scale-[1.08] sm:h-[76px] sm:w-[76px]">
                <PlayGlyph className="ml-1 h-7 w-7 sm:h-8 sm:w-8" />
              </span>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 rounded-full border border-[var(--foil)] opacity-80 transition-all duration-[900ms] ease-out group-hover:scale-[1.7] group-hover:opacity-0"
              />
            </span>
          </span>
        </span>

        {/* info bar — dark type on white, so the title is always readable */}
        <div className="relative p-5 sm:p-6">
          <h3 className="font-display line-clamp-2 text-[21px] leading-[1.16] tracking-[-0.02em] sm:text-[28px]">
            {v.title}
          </h3>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-[var(--line)] pt-4">
            <span className="eyebrow tnum text-[var(--muted)]">
              {date}
              {v.views ? ` · ${v.views} views` : ""}
            </span>
            <span className="eyebrow inline-flex items-center gap-1.5 text-[var(--accent-ink)]">
              Watch
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={2.6} />
            </span>
          </div>
        </div>

        {/* foil hairline, inset from the die-cut edge */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-[7px] rounded-[10px] border border-[var(--foil)] opacity-40 transition-opacity duration-500 group-hover:opacity-95"
        />
      </a>
    </div>
  );
}

/* ------------------- the two behind it --------------------- */
function VideoRow({ v, n }: { v: LatestVideo; n: number }) {
  const date = videoDate(v.published);
  const fresh = isFresh(v.published);
  return (
    <a
      href={`https://www.youtube.com/watch?v=${v.videoId}`}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex gap-4 rounded-[var(--radius)] border border-[var(--line)] bg-[var(--card)] p-2.5 shadow-[var(--shadow)] ring-1 ring-[rgba(21,18,15,0.1)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[var(--foil)]"
    >
      <span className="relative block h-[78px] w-[130px] shrink-0 overflow-hidden rounded-[10px] bg-black">
        <img
          src={thumb(v.videoId, "mqdefault")}
          alt={v.title}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        <span
          aria-hidden="true"
          className="absolute inset-0 grid place-items-center bg-black/35 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        >
          <span className="grid h-9 w-9 place-items-center rounded-full bg-white text-black">
            <PlayGlyph className="ml-0.5 h-4 w-4" />
          </span>
        </span>
        {fresh && (
          <span className="eyebrow absolute left-2 top-2 rounded-full bg-[var(--accent)] px-2 py-1 text-[var(--on-accent)]">
            New
          </span>
        )}
      </span>

      <div className="flex min-w-0 flex-col justify-center py-0.5">
        <div className="flex items-center gap-2">
          <span className="eyebrow tnum text-[var(--accent-ink)]">{String(n).padStart(2, "0")}</span>
          <span className="eyebrow text-[var(--muted)]">YouTube</span>
        </div>
        <p className="font-display mt-2 line-clamp-2 text-[15px] leading-[1.32] tracking-[-0.01em]">
          {v.title}
        </p>
        <p className="eyebrow tnum mt-2.5 text-[var(--muted)]">
          {date}
          {v.views ? ` · ${v.views} views` : ""}
        </p>
      </div>
    </a>
  );
}

/* --------------------------- the block --------------------------- */
export function LatestVideo({ videos, span = "" }: { videos: LatestVideo[]; span?: string }) {
  if (!videos.length) return null;
  const rest = videos.slice(1, 3);
  return (
    <div className={`space-y-4 ${span}`}>
      <BigVideo v={videos[0]} />
      {rest.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-2">
          {rest.map((v, i) => (
            <VideoRow key={v.videoId} v={v} n={i + 2} />
          ))}
        </div>
      )}
    </div>
  );
}

/* ------------------- recent Telegram posts -------------------- */
export function TelegramPosts({ posts, span = "" }: { posts: string[]; span?: string }) {
  if (!posts.length) return null; // channel preview is off — say nothing rather than nothing
  return (
    <div className={`relative ${span}`}>
      <span
        aria-hidden="true"
        className="absolute inset-0 rounded-[var(--radius)] bg-[var(--line)] ring-1 ring-[rgba(21,18,15,0.1)]"
        style={{ transform: "translate(7px, 9px) rotate(-1.1deg)" }}
      />
      <div className="relative rounded-[var(--radius)] border-[3px] border-[var(--card)] bg-[var(--card)] p-6 shadow-[var(--shadow)] ring-1 ring-[rgba(21,18,15,0.1)]">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-[7px] rounded-[10px] border border-[var(--foil)] opacity-40"
        />
        <div className="relative flex items-center gap-4">
          <Eyebrow className="text-[var(--accent-ink)]">Just dropped on Telegram</Eyebrow>
          <span aria-hidden="true" className="h-px flex-1 bg-[var(--foil)] opacity-70" />
        </div>

        <ul className="relative mt-4">
          {posts.slice(0, 3).map((p, i) => (
            <li
              key={`${i}-${p.slice(0, 24)}`}
              className="flex gap-3.5 border-t border-[var(--line)] py-3.5 first:border-t-0 first:pt-0"
            >
              <span className="eyebrow tnum mt-1 shrink-0 text-[var(--accent-ink)]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="line-clamp-3 text-sm leading-[1.65] text-[var(--muted)]">{p}</p>
            </li>
          ))}
        </ul>

        <a
          href="https://t.me/flashsaledealsofficial"
          target="_blank"
          rel="noopener noreferrer"
          className="eyebrow relative mt-4 inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-5 py-3 text-[var(--bg)] transition-transform hover:-translate-y-0.5"
        >
          See all in the channel
        </a>
      </div>
    </div>
  );
}

/* ------------------------- switch ------------------------- */
export function Block({
  id,
  span,
  videos,
  posts,
}: {
  id: "video" | "telegram";
  span: string;
  videos: LatestVideo[];
  posts: string[];
}) {
  if (id === "video") return <LatestVideo videos={videos} span={span} />;
  return <TelegramPosts posts={posts} span={span} />;
}
