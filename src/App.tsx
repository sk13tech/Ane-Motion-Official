import { useEffect, useState, type CSSProperties } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Check, Copy, Mail, Share2 } from "lucide-react";
import { blockCatalog, contact } from "./content";
import { useLiveCounts } from "./lib/counts";
import { useLatestVideo } from "./lib/media";
import { templateById } from "./templates";
import { Avatar, Eyebrow, SectionHead } from "./components/ui";
import { PrimaryLinks } from "./components/Primary";
import { Block } from "./components/Blocks";

/** the page ships as one view — no owner controls, no template switcher */
const TEMPLATE = templateById("sheet");

const SHELL = "max-w-[780px]";

/** clipboard with a legacy fallback — Instagram's WebView is inconsistent */
async function copy(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok;
    } catch {
      return false;
    }
  }
}

export default function App() {
  const reduce = !!useReducedMotion();
  const t = TEMPLATE;
  const { avatars, posts } = useLiveCounts();
  const { videos } = useLatestVideo();
  const [shareLabel, setShareLabel] = useState("Share this page");
  const [copied, setCopied] = useState(false);
  /** sections reveal as they scroll into view — once, so it never becomes noise */
  const reveal = {
    initial: reduce ? undefined : { opacity: 0, y: 26 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-60px" },
    transition: { duration: 0.7, ease: [0.22, 0.8, 0.3, 1] as const },
  };

  useEffect(() => {
    document.body.style.backgroundColor = t.vars["--bg"];
  }, [t]);

  const flash = (setter: (v: boolean) => void, label: string, setLabel?: (v: string) => void) => {
    setter(true);
    if (setLabel) setLabel(label);
    window.setTimeout(() => {
      setter(false);
      if (setLabel) setLabel("Share this page");
    }, 2200);
  };

  const onShare = async () => {
    const url = window.location.href;
    const payload = {
      title: document.title,
      text: "Ane Motion — one link for every channel",
      url,
    };
    if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
      try {
        await navigator.share(payload);
        return;
      } catch (err) {
        // user dismissed the sheet — nothing to do; otherwise fall through to copy
        if (err instanceof DOMException && err.name === "AbortError") return;
      }
    }
    if (await copy(url)) flash(() => {}, "", setShareLabel);
  };

  const onCopyEmail = async () => {
    if (await copy(contact.email)) flash(setCopied, "Copied");
  };

  return (
    <div
      className="relative min-h-screen bg-[var(--bg)] text-[var(--ink)]"
      style={t.vars as unknown as CSSProperties}
    >
      {/* solid white — no texture, no pattern */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 bg-[var(--bg)]" />

      <div className={`crop relative z-[2] mx-auto w-full px-5 pb-32 pt-6 sm:px-8 ${SHELL}`}>
        {/* ------------------------------------------------ masthead */}
        <header {...reveal}>
          <div className="flex items-baseline justify-between gap-4">
            <Eyebrow className="text-[var(--accent-ink)]">Press kit · Three channels</Eyebrow>
            <Eyebrow className="text-[var(--muted)]">One link</Eyebrow>
          </div>
          <div className="mt-4 h-px w-full bg-[var(--foil)] opacity-75" />

          <div className="mt-12 flex flex-wrap items-end gap-x-9 gap-y-7">
            {/* registration target — the printer's mark, in foil */}
            <div className="relative shrink-0">
              <span
                aria-hidden="true"
                className="absolute -inset-[10px] rounded-full border border-[var(--foil)] opacity-80"
              />
              <span
                aria-hidden="true"
                className="absolute -inset-[26px] hidden rounded-full border border-dashed border-[var(--foil)] opacity-45 sm:block"
              />
              <span
                aria-hidden="true"
                className="absolute -left-[36px] top-1/2 hidden h-px w-3.5 -translate-y-1/2 bg-[var(--foil)] opacity-80 sm:block"
              />
              <span
                aria-hidden="true"
                className="absolute -right-[36px] top-1/2 hidden h-px w-3.5 -translate-y-1/2 bg-[var(--foil)] opacity-80 sm:block"
              />
              <span
                aria-hidden="true"
                className="absolute -top-[36px] left-1/2 hidden h-3.5 w-px -translate-x-1/2 bg-[var(--foil)] opacity-80 sm:block"
              />
              <span
                aria-hidden="true"
                className="absolute -bottom-[36px] left-1/2 hidden h-3.5 w-px -translate-x-1/2 bg-[var(--foil)] opacity-80 sm:block"
              />
              <motion.div
                initial={reduce ? false : { opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, ease: [0.22, 0.8, 0.3, 1] }}
              >
                <Avatar size={116} src={avatars.youtube} />
              </motion.div>
            </div>

            <div className="min-w-[240px] flex-1">
              <motion.h1
                initial={reduce ? false : { opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.08, ease: [0.22, 0.8, 0.3, 1] }}
                className="font-display text-[clamp(3rem,13vw,6.5rem)] font-semibold leading-[0.84] tracking-[-0.045em]"
              >
                Ane{" "}
                <em className="italic" style={{ fontVariationSettings: '"SOFT" 80, "WONK" 1' }}>
                  Motion
                </em>
              </motion.h1>
            </div>
          </div>
        </header>

        {/* ------------------------------------------- primary links */}
        <motion.section className="mt-14" {...reveal}>
          <SectionHead label="Three channels, one tap" title="Tap To Join" />
          <PrimaryLinks t={t} avatars={avatars} reduce={reduce} />
        </motion.section>

        {/* ------------------------------------------ feature blocks */}
        <motion.section className="mt-16" {...reveal}>
          <SectionHead label="More from the desk" title="Also on this page" />
          <div className={t.blockGrid}>
            {blockCatalog.map((b) => (
              <Block
                key={b.id}
                id={b.id}
                span={t.spans[b.id]}
                videos={videos}
                posts={posts}
              />
             ))}
           </div>
         </motion.section>

         {/* ------------------------------------------------- contact */}
        <motion.section className="mt-16" {...reveal}>
          <SectionHead label="Get in touch" title="Say hello" />
          <div className="relative">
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
              <div className="relative flex flex-wrap items-end justify-between gap-5">
                <div className="min-w-0">
                  <Eyebrow className="text-[var(--accent-ink)]">{contact.label}</Eyebrow>
                  <a
                    href={contact.mailto}
                    className="font-display mt-3 block break-words text-[clamp(1.1rem,4.6vw,1.85rem)] leading-tight tracking-[-0.02em] underline decoration-[var(--foil)] decoration-2 underline-offset-[6px] transition-colors hover:text-[var(--accent-ink)]"
                  >
                    {contact.email}
                  </a>
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={contact.mailto}
                    className="eyebrow inline-flex shrink-0 items-center gap-2 rounded-full bg-[var(--ink)] px-5 py-3 text-[var(--bg)] transition-transform hover:-translate-y-0.5"
                  >
                    <Mail className="h-3.5 w-3.5" strokeWidth={2.4} />
                    Open mail app
                  </a>
                  <button
                    type="button"
                    onClick={onCopyEmail}
                    className="eyebrow inline-flex shrink-0 items-center gap-2 rounded-full border border-[var(--line)] px-5 py-3 text-[var(--ink)] transition-colors hover:border-[var(--ink)]"
                  >
                    {copied ? (
                      <Check className="h-3.5 w-3.5" strokeWidth={3} />
                    ) : (
                      <Copy className="h-3.5 w-3.5" strokeWidth={2.4} />
                    )}
                    {copied ? "Copied" : "Copy email"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* -------------------------------------------------- footer */}
        <motion.footer className="relative mt-16 border-t border-[var(--line)] pt-6" {...reveal}>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={onShare}
              className="eyebrow inline-flex items-center gap-2 rounded-full border border-[var(--line)] px-5 py-3 text-[var(--ink)] transition-colors hover:border-[var(--ink)]"
            >
              <Share2 className="h-3.5 w-3.5" strokeWidth={2.4} />
              {shareLabel}
            </button>
            <Eyebrow className="text-[var(--muted)]">Telegram · YouTube · Instagram</Eyebrow>
          </div>
        </motion.footer>
      </div>
    </div>
  );
}
