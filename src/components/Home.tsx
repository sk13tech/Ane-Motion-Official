import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ShoppingBag01 } from "@untitledui/icons";
import { avatarSeeds, primary, type ChannelId, type PrimaryLink } from "../content";
import { channelClick } from "../lib/deeplink";
import type { LatestVideo } from "../lib/media";
import { hrefFor } from "../lib/route";
import { LatestVideos } from "./Blocks";
import {
  BRAND_BANNER,
  BRAND_MARK,
  BRAND_SOLID,
  BrandIcon,
  Container,
  HandleAvatar,
  Reveal,
  Section,
  SectionHead,
  btnGhost,
  btnPrimary,
} from "./ui";

type Avatars = Record<ChannelId, string>;

/** short names for the quick-join pills — both Instagram accounts can't just say "Instagram" */
const PILL: Record<ChannelId, string> = {
  telegram: "Telegram",
  youtube: "YouTube",
  instagram: "Instagram",
  maya: "@maya.jwlr",
};

/** a soft brand tile for when no picture can be shown at all */
const BrandTile = ({ link, size }: { link: PrimaryLink; size: number }) => (
  <span
    style={{ width: size, height: size, color: BRAND_MARK[link.icon] }}
    className="grid shrink-0 place-items-center rounded-2xl border-4 border-white bg-[var(--surface)]"
  >
    <BrandIcon name={link.icon} className="h-1/2 w-1/2" />
  </span>
);

/* ----------------------------------- hero ----------------------------------- */
function Hero({ avatars }: { avatars: Avatars }) {
  const reduce = useReducedMotion();
  const tilt = [-6, 3, -3, 5];
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#EFF6FF] via-white to-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-28 h-80 w-80 rounded-full bg-[#BFDBFE] opacity-60 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 top-10 h-72 w-72 rounded-full bg-[#FBCFE8] opacity-50 blur-3xl"
      />

      <Container className="relative pb-12 pt-14 text-center sm:pb-16 sm:pt-20">
        <div className="flex items-center justify-center pl-3.5">
          {primary.map((l, i) => (
            <motion.span
              key={l.id}
              initial={reduce ? undefined : { opacity: 0, y: 16, rotate: tilt[i] * 2 }}
              animate={{ opacity: 1, y: 0, rotate: tilt[i] }}
              transition={{ type: "spring", stiffness: 200, damping: 20, delay: 0.05 + i * 0.07 }}
              style={{ marginLeft: i ? -14 : 0, zIndex: i }}
              className="relative"
            >
              <HandleAvatar
                src={avatars[l.id]}
                fallbackSrc={avatarSeeds[l.id]}
                size={76}
                alt={`${l.title} profile picture`}
                fallback={<BrandTile link={l} size={76} />}
              />
            </motion.span>
          ))}
        </div>

        <motion.p
          initial={reduce ? undefined : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mx-auto mt-7 w-fit rounded-full border border-[var(--line)] bg-white px-3.5 py-1.5 text-sm font-medium text-[var(--accent-ink)]"
        >
          Follow · Watch · Shop
        </motion.p>

        <motion.h1
          initial={reduce ? undefined : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.38, ease: [0.22, 0.8, 0.3, 1] }}
          className="mt-5 text-[52px] font-semibold leading-[1.02] tracking-[-0.035em] sm:text-[84px]"
        >
          Ane Motion
        </motion.h1>

        <motion.p
          initial={reduce ? undefined : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mx-auto mt-5 max-w-xl text-[17px] leading-7 text-[var(--muted)] sm:text-[19px] sm:leading-8"
        >
          Everything in one place — tap a channel to join, or browse the shop.
        </motion.p>

        <motion.div
          initial={reduce ? undefined : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-2.5"
        >
          {primary.map((l) => (
            <a
              key={l.id}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={channelClick(l.icon, l.href)}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-white px-4 py-2.5 text-[14px] font-semibold transition-colors hover:bg-[var(--surface)]"
            >
              <span style={{ color: BRAND_MARK[l.icon] }}>
                <BrandIcon name={l.icon} className="h-[18px] w-[18px]" />
              </span>
              {PILL[l.id]}
            </a>
          ))}
        </motion.div>

        <motion.div
          initial={reduce ? undefined : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.7 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          <a href={hrefFor("shop")} className={btnPrimary}>
            <ShoppingBag01 size={18} />
            Browse the shop
          </a>
          <a href="#channels" className={btnGhost}>
            See all channels
          </a>
        </motion.div>
      </Container>
    </section>
  );
}

/* --------------------------------- channels --------------------------------- */
function ChannelCard({ link, pic }: { link: PrimaryLink; pic: string }) {
  const solid = BRAND_SOLID[link.id];
  return (
    <a
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={channelClick(link.icon, link.href)}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--line)] bg-white"
    >
      <div className="relative h-28" style={{ background: BRAND_BANNER[link.id] }}>
        <span className="absolute right-4 top-4 text-white/95">
          <BrandIcon name={link.icon} className="h-7 w-7" />
        </span>
      </div>

      <div className="px-5">
        {/* relative: the banner above is positioned, so without this it paints over the avatar */}
        <div className="relative -mt-10 w-fit">
          <HandleAvatar
            src={pic}
            fallbackSrc={avatarSeeds[link.id]}
            size={80}
            alt={`${link.title} profile picture`}
            fallback={<BrandTile link={link} size={80} />}
          />
        </div>
      </div>

      <div className="flex flex-1 flex-col px-5 pb-5 pt-3">
        <h3 className="break-words text-[20px] font-semibold leading-7 tracking-[-0.015em]">{link.title}</h3>
        <p className="mt-0.5 text-[14px] font-semibold" style={{ color: solid }}>
          {link.platform}
        </p>
        <p className="mt-3 flex-1 text-[15px] leading-[1.55] text-[var(--muted)]">{link.desc}</p>
        <span
          style={{ background: solid }}
          className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-[15px] font-semibold text-white transition-[filter] group-hover:brightness-90"
        >
          {link.cta}
          <ArrowUpRight size={18} />
        </span>
      </div>
    </a>
  );
}

/* ----------------------------------- page ----------------------------------- */
export function Home({ avatars, videos }: { avatars: Avatars; videos: LatestVideo[] }) {
  return (
    <>
      <Hero avatars={avatars} />

      <Section id="channels" tone="white">
        <Reveal>
          <SectionHead
            label="Channels"
            title="Tap To Join"
            subtitle="Pick a channel — it opens straight in the app."
          />
        </Reveal>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {primary.map((l, i) => (
            <Reveal key={l.id} delay={i * 0.06} className="h-full">
              <ChannelCard link={l} pic={avatars[l.id]} />
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="latest" tone="gray">
        <Reveal>
          <SectionHead label="YouTube" title="Latest uploads" subtitle="Fresh from the channel." />
        </Reveal>
        <Reveal className="mt-10">
          <LatestVideos videos={videos} />
        </Reveal>
      </Section>
    </>
  );
}
