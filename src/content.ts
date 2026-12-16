import type { BlockId } from "./templates";

export type ChannelId = "telegram" | "youtube" | "instagram";

export const profile = {
  name: "Ane Motion",
};

export const contact = {
  label: "Business & collaborations",
  email: "sitaenterprisespvtltd@gmail.com",
  /** opens the device mail app with the recipient already filled in */
  mailto: "mailto:sitaenterprisespvtltd@gmail.com",
};

/** initials for the drawn handle mark, used when a platform exposes no photo */
export const monogram = profile.name
  .split(/\s+/)
  .map((w) => w[0])
  .join("")
  .slice(0, 2)
  .toUpperCase();

export interface PrimaryLink {
  id: ChannelId;
  platform: string;
  title: string;
  desc: string;
  /** unit shown after the live count on the card */
  unit: string;
  cta: string;
  href: string;
  icon: "telegram" | "youtube" | "instagram";
}

/** the only three destinations on this page */
export const primary: PrimaryLink[] = [
  {
    id: "telegram",
    platform: "Telegram",
    title: "Flash Sale Deals",
    desc: "Shopping deals, offers and price drops — posted right through the day.",
    unit: "members",
    cta: "Join channel",
    href: "https://t.me/flashsaledealsofficial",
    icon: "telegram",
  },
  {
    id: "youtube",
    platform: "YouTube",
    title: "Ane Motion",
    desc: "Animated Hindi stories — a new film every couple of days.",
    unit: "subscribers",
    cta: "Subscribe",
    href: "https://youtube.com/@anemotionofficial?si=4Mcw8r6CLTV5LdRW",
    icon: "youtube",
  },
  {
    id: "instagram",
    platform: "Instagram",
    title: "@ane.motion.official",
    desc: "Animation for businesses and travel — reels, pages and process stills.",
    unit: "followers",
    cta: "Follow",
    href: "https://www.instagram.com/ane.motion.official?avpt=Mm14a2M1NzB2ZmNz",
    icon: "instagram",
  },
];

/** fetched from the YouTube channel page — replaced the moment a live check lands */
export const avatarSeed =
  "https://yt3.googleusercontent.com/Rl5t8ssGbsI9BnuRU57-zdBBwvd8qMpRrQzV2aREIil83l31zwz2Q-kglq4AsjKBGrP1Lf2q_fE=s900-c-k-c0x00ffffff-no-rj";

/** profile picture per handle — live values overwrite these on the first check */
export const avatarSeeds: Record<ChannelId, string> = {
  youtube: avatarSeed,
  telegram: "https://unavatar.io/telegram/flashsaledealsofficial",
  // Instagram gates every free picture source behind a login or a paywall,
  // so this handle uses the channel's own logo (the YouTube picture) instead
  instagram: avatarSeed,
};

/** the three newest uploads at build time; the RSS feed takes over on the first refresh */
export const latestVideosSeed = [
  {
    videoId: "6vlbz2e8gu4",
    title:
      "Part 2 पत्नी के कहने पर बड़े भाई ने छोटे भाई को घर से निकाला! फिर खुला बड़ा सच… 💔 | Hindi Story",
    published: "2026-12-15T19:02:18+00:00",
    views: "3",
  },
  {
    videoId: "X_P3sJwFJCY",
    title:
      "पत्नी के कहने पर बड़े भाई ने छोटे भाई को घर से निकाला! फिर खुला बड़ा सच… 💔 | Hindi Story",
    published: "2026-12-15T05:31:19+00:00",
    views: "23",
  },
  {
    videoId: "T2ehT2Z8q04",
    title:
      "गरीब Delivery Boy को सबके सामने चोर कहा! फिर CCTV में दिखा ऐसा सच 😱💔 | Hindi Story",
    published: "2026-12-13T04:30:24+00:00",
    views: "20",
  },
];

/** empty until the channel turns on its public preview (t.me/s/…) */
export const telegramPostsSeed: string[] = [];

/** real figures pulled from each channel on 15 Dec 2026 — used until the first live check lands */
export const seedCounts: Record<ChannelId, { value: number; approx: boolean }> = {
  telegram: { value: 72, approx: false },
  youtube: { value: 1860, approx: true },
  instagram: { value: 5605, approx: false },
};

export interface BlockMeta {
  id: BlockId;
  name: string;
}

/** feature blocks, in the order they render */
export const blockCatalog: BlockMeta[] = [
  { id: "video", name: "Latest uploads" },
  { id: "telegram", name: "Recent Telegram posts" },
];
