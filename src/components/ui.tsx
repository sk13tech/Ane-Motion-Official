import { useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { SiInstagram, SiTelegram } from "react-icons/si";
import type { ChannelId } from "../content";

export type IconName = "telegram" | "youtube" | "instagram";

/** solid brand colours, picked so white text on them passes 4.5:1 */
export const BRAND_SOLID: Record<ChannelId, string> = {
  telegram: "#1678AA",
  youtube: "#D90016",
  instagram: "#C13584",
  maya: "#8134AF",
};

export const BRAND_BANNER: Record<ChannelId, string> = {
  telegram: "linear-gradient(135deg,#37B6F0 0%,#1678AA 100%)",
  youtube: "linear-gradient(135deg,#FF6A5E 0%,#D90016 100%)",
  instagram: "linear-gradient(135deg,#FEC053 0%,#F2672B 28%,#D62976 60%,#7B3FBF 100%)",
  maya: "linear-gradient(135deg,#F9A8D4 0%,#C13584 45%,#6D28D9 100%)",
};

/** the logo's own colour, for glyphs on a white tile */
export const BRAND_MARK: Record<IconName, string> = {
  telegram: "#229ED9",
  youtube: "#FF0000",
  instagram: "#E1306C",
};

/* ------------------------------ shared classes ------------------------------ */
export const btnPrimary =
  "inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-[#175CD3]";
export const btnGhost =
  "inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--line)] bg-white px-5 py-3 text-[15px] font-semibold text-[var(--ink)] transition-colors hover:bg-[var(--surface)]";
export const field =
  "w-full min-w-0 rounded-xl border border-[var(--line)] bg-white px-3.5 py-2.5 text-[15px] text-[var(--ink)] placeholder:text-[#98A2B3] focus:border-[var(--accent)] focus:outline-none focus:ring-4 focus:ring-[#D1E0FF]";

/* ------------------------------- brand marks -------------------------------- */
export function Mark({ size = 32 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      role="img"
      aria-label="Ane Motion mark"
      className="shrink-0"
    >
      <rect width="120" height="120" rx="28" fill="var(--accent)" />
      <path
        d="M97 26 L22 52 L56 68 L28 92 Z"
        fill="#FFFFFF"
        stroke="#FFFFFF"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M97 26 L56 68" stroke="var(--accent)" strokeWidth="3" fill="none" opacity="0.45" />
    </svg>
  );
}

/** official Simple Icons marks — a brand's logo must be its own */
export function BrandIcon({ name, className = "h-5 w-5" }: { name: IconName; className?: string }) {
  if (name === "telegram") return <SiTelegram className={className} aria-hidden="true" />;
  if (name === "instagram") return <SiInstagram className={className} aria-hidden="true" />;
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8zM9.5 15.6V8.4L15.8 12l-6.3 3.6z" />
    </svg>
  );
}

/**
 * A profile picture that walks down a list of sources — the live one, then the
 * copy bundled with the site — before giving up and showing `fallback`.
 */
export function HandleAvatar({
  src,
  fallbackSrc,
  size = 48,
  alt,
  fallback,
  className = "rounded-2xl border-4 border-white bg-white",
}: {
  src?: string;
  fallbackSrc?: string;
  size?: number;
  alt: string;
  fallback: ReactNode;
  className?: string;
}) {
  const [bad, setBad] = useState<string[]>([]);
  const current = [src, fallbackSrc].find((s): s is string => !!s && !bad.includes(s));
  if (!current) return <>{fallback}</>;
  return (
    <img
      src={current}
      alt={alt}
      onError={() => setBad((b) => [...b, current])}
      style={{ width: size, height: size }}
      className={`shrink-0 object-cover ${className}`}
    />
  );
}

/* --------------------------------- layout ---------------------------------- */
export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1200px] px-5 sm:px-8 ${className}`}>{children}</div>;
}

const TONE = {
  white: "bg-white",
  gray: "bg-[var(--surface)]",
} as const;

/** a full-bleed band: the background runs edge to edge, the content stays readable */
export function Section({
  id,
  tone = "white",
  inner = "py-14 sm:py-20",
  children,
}: {
  id?: string;
  tone?: keyof typeof TONE;
  inner?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={TONE[tone]}>
      <Container className={inner}>{children}</Container>
    </section>
  );
}

export function SectionHead({
  label,
  title,
  subtitle,
  action,
}: {
  label?: string;
  title: string;
  subtitle?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
      <div className="max-w-2xl">
        {label && <p className="text-sm font-semibold text-[var(--accent-ink)]">{label}</p>}
        <h2 className="mt-1 text-[28px] font-semibold leading-tight tracking-[-0.02em] sm:text-[36px]">
          {title}
        </h2>
        {subtitle && <p className="mt-2 text-[16px] leading-7 text-[var(--muted)]">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

/** fade-up when it scrolls into view — once, so it never turns into noise */
export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? undefined : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay, ease: [0.22, 0.8, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}
