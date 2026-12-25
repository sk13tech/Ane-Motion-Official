import { ArrowUpRight } from "@untitledui/icons";
import { thumb, videoDate, type LatestVideo } from "../lib/media";

const PlayGlyph = ({ className = "h-5 w-5" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
    <path d="M8.6 5.6 18.4 12 8.6 18.4z" />
  </svg>
);

const watchUrl = (id: string) => `https://www.youtube.com/watch?v=${id}`;
const meta = (v: LatestVideo) =>
  `${videoDate(v.published)}${v.views ? ` · ${v.views} views` : ""}`;

/* ------------------------- newest film, large ------------------------- */
function Feature({ v }: { v: LatestVideo }) {
  return (
    <a
      href={watchUrl(v.videoId)}
      target="_blank"
      rel="noopener noreferrer"
      className="block overflow-hidden rounded-2xl border border-[var(--line)] bg-white lg:col-span-2"
    >
      <span className="relative block bg-black">
        <img
          src={thumb(v.videoId, "maxresdefault")}
          alt={v.title}
          onError={(e) => {
            // maxres is missing on some uploads; the standard size always exists
            if (!e.currentTarget.src.endsWith("hqdefault.jpg")) {
              e.currentTarget.src = thumb(v.videoId, "hqdefault");
            }
          }}
          className="aspect-video w-full object-cover object-center"
        />
        <span className="absolute inset-0 grid place-items-center bg-black/15">
          <span className="grid h-16 w-16 place-items-center rounded-full bg-white text-[var(--ink)] sm:h-20 sm:w-20">
            <PlayGlyph className="ml-1 h-7 w-7 sm:h-8 sm:w-8" />
          </span>
        </span>
        <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1.5 text-[13px] font-semibold text-[var(--ink)]">
          Latest upload
        </span>
      </span>
      <div className="flex items-start justify-between gap-4 p-5 sm:p-6">
        <div className="min-w-0">
          <h3 className="line-clamp-2 text-[19px] font-semibold leading-7 tracking-[-0.01em] sm:text-[22px]">
            {v.title}
          </h3>
          <p className="label tnum mt-2 text-[var(--muted)]">{meta(v)}</p>
        </div>
        <span className="label mt-1 hidden shrink-0 items-center gap-1 text-[var(--accent-ink)] sm:flex">
          Watch
          <ArrowUpRight size={16} />
        </span>
      </div>
    </a>
  );
}

/* --------------- the two behind it: thumbnail on top, fills the column --------------- */
function Mini({ v }: { v: LatestVideo }) {
  return (
    <a
      href={watchUrl(v.videoId)}
      target="_blank"
      rel="noopener noreferrer"
      className="flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--line)] bg-white"
    >
      <span className="relative block bg-black">
        <img src={thumb(v.videoId, "hqdefault")} alt={v.title} className="aspect-video w-full object-cover" />
        <span className="absolute inset-0 grid place-items-center bg-black/15">
          <span className="grid h-11 w-11 place-items-center rounded-full bg-white text-[var(--ink)]">
            <PlayGlyph className="ml-0.5 h-4 w-4" />
          </span>
        </span>
      </span>
      <div className="flex flex-1 flex-col p-4">
        <p className="line-clamp-2 text-[15px] font-semibold leading-[1.45] tracking-[-0.01em]">{v.title}</p>
        <p className="label tnum mt-auto pt-2.5 text-[var(--muted)]">{meta(v)}</p>
      </div>
    </a>
  );
}

export function LatestVideos({ videos }: { videos: LatestVideo[] }) {
  if (!videos.length) return null;
  const rest = videos.slice(1, 3);
  return (
    <div className="grid gap-5 lg:grid-cols-3 lg:items-start">
      <Feature v={videos[0]} />
      {rest.length > 0 && (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
          {rest.map((v) => (
            <Mini key={v.videoId} v={v} />
          ))}
        </div>
      )}
    </div>
  );
}

