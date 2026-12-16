import { useState, type ReactNode } from "react";
import { SiInstagram, SiTelegram } from "react-icons/si";

/* ------------------------------------------------------------------ *
 * The mark: a die-cut circle with a folded paper plane, drawn by hand *
 * ------------------------------------------------------------------ */
export function Avatar({ size = 112, src }: { size?: number; src?: string }) {
  const [failed, setFailed] = useState(false);

  // the real channel picture when we have one, the drawn mark when we don't
  if (src && !failed)
    return (
      <img
        src={src}
        alt="Ane Motion profile picture"
        onError={() => setFailed(true)}
        className="shrink-0 rounded-full border-[3px] border-[var(--card)] object-cover shadow-[0_12px_30px_-16px_rgba(21,18,15,0.4)] ring-1 ring-[rgba(21,18,15,0.1)]"
        style={{ width: size, height: size }}
      />
    );

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      role="img"
      aria-label="Ane Motion paper-plane mark"
      className="shrink-0"
    >
      <circle cx="60" cy="60" r="58" fill="var(--card)" />
      <circle cx="60" cy="60" r="53" fill="var(--accent)" />
      <path
        d="M99 24 L17 51 L55 68 L25 95 Z"
        fill="var(--ink)"
        stroke="var(--ink)"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M99 24 L55 68" stroke="var(--accent)" strokeWidth="2.6" fill="none" opacity="0.55" />
      <path d="M55 68 L25 95" stroke="var(--accent)" strokeWidth="2.6" fill="none" opacity="0.3" />
      <path
        d="M97 86 L100.5 94.5 L109 98 L100.5 101.5 L97 110 L93.5 101.5 L85 98 L93.5 94.5 Z"
        fill="var(--ink)"
      />
    </svg>
  );
}

type IconName = "telegram" | "youtube" | "instagram";

/** official Simple Icons marks — not hand-drawn approximations */
export function BrandIcon({ name, className = "h-5 w-5" }: { name: IconName; className?: string }) {
  if (name === "telegram") return <SiTelegram className={className} aria-hidden="true" />;
  if (name === "instagram") return <SiInstagram className={className} aria-hidden="true" />;
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8zM9.5 15.6V8.4L15.8 12l-6.3 3.6z" />
    </svg>
  );
}

/** the platform as an iOS home-screen app icon: squircle, gradient, white glyph */
export function IosIcon({ name, size = 26 }: { name: IconName; size?: number }) {
  const bg: Record<IconName, string> = {
    telegram: "linear-gradient(180deg,#54C8F5 0%,#1E88D8 100%)",
    youtube: "linear-gradient(180deg,#FF5A5A 0%,#C1121F 100%)",
    instagram: "linear-gradient(135deg,#F58529 0%,#DD2A7B 48%,#8134AF 100%)",
  };
  const glyph = Math.round(size * 0.62);
  return (
    <span
      aria-hidden="true"
      style={{
        width: size,
        height: size,
        borderRadius: Math.round(size * 0.29),
        backgroundImage: bg[name],
      }}
      className="inline-flex shrink-0 items-center justify-center shadow-[0_2px_7px_-3px_rgba(21,18,15,0.55)]"
    >
      <svg viewBox="0 0 24 24" width={glyph} height={glyph} fill="#fff">
        {name === "telegram" && (
          <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
        )}
        {name === "youtube" && <path d="M9.6 8.3 16.1 12 9.6 15.7z" />}
        {name === "instagram" && (
          <path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.741 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.741 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.259 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 1 0 0-12.324zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405a1.441 1.441 0 0 1-2.88 0 1.44 1.44 0 0 1 2.88 0z" />
        )}
      </svg>
    </span>
  );
}

export function Chip({ icon, size = "md" }: { icon: IconName; size?: "md" | "lg" }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-full bg-[var(--accent-soft)] text-[var(--accent-ink)] ${
        size === "lg" ? "h-14 w-14" : "h-12 w-12"
      }`}
    >
      <BrandIcon name={icon} className={size === "lg" ? "h-7 w-7" : "h-6 w-6"} />
    </span>
  );
}

/** stand-in handle picture for a channel with no fetchable photo */
export function Monogram({ size = 54, label = "AM" }: { size?: number; label?: string }) {
  return (
    <span
      aria-hidden="true"
      style={{ width: size, height: size, fontSize: Math.round(size * 0.36) }}
      className="font-display inline-flex shrink-0 items-center justify-center rounded-full border-[3px] border-[var(--card)] bg-[var(--ink)] font-semibold leading-none tracking-tight text-[var(--bg)] shadow-[0_0_0_3px_var(--ink)]"
    >
      {label}
    </span>
  );
}

/** the handle's own picture; the platform mark stands in if it never loads */
export function HandleAvatar({
  src,
  size = 54,
  alt,
  fallback,
}: {
  src?: string;
  size?: number;
  alt: string;
  fallback: ReactNode;
}) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) return <>{fallback}</>;
  return (
    <img
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      style={{ width: size, height: size }}
      className="shrink-0 rounded-full border-[3px] border-[var(--card)] object-cover shadow-[0_0_0_3px_var(--ink)]"
    />
  );
}

export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`eyebrow ${className}`}>{children}</p>;
}

export function SectionHead({ label, title }: { label: string; title: string }) {
  return (
    <div className="mb-7">
      <div className="flex items-center gap-4">
        <Eyebrow className="text-[var(--accent-ink)]">{label}</Eyebrow>
        <span aria-hidden="true" className="h-px flex-1 bg-[var(--foil)] opacity-70" />
      </div>
      <h2 className="font-display mt-3.5 text-[clamp(1.85rem,5.5vw,2.9rem)] leading-[1.02] tracking-[-0.03em]">
        {title}
      </h2>
    </div>
  );
}
