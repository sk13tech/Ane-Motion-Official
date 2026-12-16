import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { monogram, primary, type PrimaryLink } from "../content";
import { channelClick } from "../lib/deeplink";
import type { Template } from "../templates";
import { Chip, HandleAvatar, IosIcon, Monogram } from "./ui";

type Avatars = Record<string, string>;

const springIn = (i: number, reduce: boolean) =>
  reduce
    ? { duration: 0 }
    : ({ type: "spring" as const, stiffness: 190, damping: 26, delay: 0.1 + i * 0.09 });

/** a die-cut chip: second sheet peeking out behind, foil hairline, edition mark */
function Card({
  link,
  pic,
  tilt,
  i,
  reduce,
}: {
  link: PrimaryLink;
  pic?: string;
  tilt: number;
  i: number;
  reduce: boolean;
}) {
  return (
    <div className="relative">
      {/* the sheet underneath — deliberately misregistered against the chip */}
      <span
        aria-hidden="true"
        className="absolute inset-0 rounded-[var(--radius)] bg-[var(--line)] ring-1 ring-[rgba(21,18,15,0.1)]"
        style={{ transform: "translate(7px, 9px) rotate(-1.7deg)" }}
      />
      <motion.a
        href={link.href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={channelClick(link.icon, link.href)}
        initial={reduce ? false : { opacity: 0, y: 34, rotate: tilt * 2.4 }}
        animate={{ opacity: 1, y: 0, rotate: tilt }}
        transition={springIn(i, reduce)}
        whileHover={
          reduce ? undefined : { y: -12, rotate: 0, transition: { type: "spring", stiffness: 340, damping: 26 } }
        }
        className="peel group relative block rounded-[var(--radius)] border-[3px] border-[var(--card)] bg-[var(--card)] p-6 shadow-[var(--shadow)] ring-1 ring-[rgba(21,18,15,0.1)]"
      >
        {/* foil hairline, inset from the die-cut edge */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-[7px] rounded-[10px] border border-[var(--foil)] opacity-40 transition-opacity duration-500 group-hover:opacity-95"
        />

        {/* line 1 serial · line 2 icon · line 3 channel name */}
        <div className="relative flex items-start justify-between gap-3">
          <div className="flex min-w-0 flex-col items-start gap-3">
            <span className="eyebrow tnum text-[var(--accent-ink)]">
              {String(i + 1).padStart(2, "0")}
            </span>
            <IosIcon name={link.icon} size={34} />
            <span className="eyebrow text-[var(--muted)]">{link.platform}</span>
          </div>
          <HandleAvatar
            src={pic}
            size={54}
            alt={`${link.title} profile picture`}
            fallback={
              link.id === "instagram" ? <Monogram size={54} label={monogram} /> : <Chip icon={link.icon} />
            }
          />
        </div>

        <h3 className="font-display relative mt-6 min-w-0 break-words text-[27px] leading-[1.04] tracking-[-0.025em]">
          {link.title}
        </h3>
        <p className="relative mt-2.5 text-[15px] leading-[1.6] text-[var(--muted)]">{link.desc}</p>

        <div className="relative mt-7 flex items-end justify-between gap-3 border-t border-[var(--line)] pt-4">
          <span className="eyebrow text-[var(--muted)]">{link.platform}</span>
          <span className="eyebrow inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[var(--ink)] px-4 py-2.5 text-[var(--bg)]">
            {link.cta}
            <ArrowUpRight className="h-3 w-3" strokeWidth={2.6} />
          </span>
        </div>
      </motion.a>
    </div>
  );
}

export function PrimaryLinks({
  t,
  avatars,
  reduce,
}: {
  t: Template;
  avatars: Avatars;
  reduce: boolean;
}) {
  return (
    <div className={t.primaryGrid}>
      {primary.map((l, i) => (
        <Card
          key={l.id}
          link={l}
          pic={avatars[l.id]}
          i={i}
          reduce={reduce}
          tilt={t.primaryTilt[i % t.primaryTilt.length]}
        />
      ))}
    </div>
  );
}
