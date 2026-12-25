import igAne from "./assets/ig-ane.jpg";
import igMaya from "./assets/ig-maya.jpg";
import tgFlash from "./assets/tg-flashsale.jpg";
import ytAne from "./assets/yt-ane.jpg";

export type ChannelId = "telegram" | "youtube" | "instagram" | "maya";

export const profile = {
  name: "Ane Motion",
};

export const contact = {
  label: "Business & collaborations",
  email: "sitaenterprisespvtltd@gmail.com",
  /** opens the device mail app with the recipient already filled in */
  mailto: "mailto:sitaenterprisespvtltd@gmail.com",
};

export interface PrimaryLink {
  id: ChannelId;
  platform: string;
  title: string;
  desc: string;
  cta: string;
  href: string;
  icon: "telegram" | "youtube" | "instagram";
}

/** the four destinations on this page */
export const primary: PrimaryLink[] = [
  {
    id: "telegram",
    platform: "Telegram",
    title: "Flash Sale Deals",
    desc: "Shopping deals, offers and price drops — posted right through the day.",
    cta: "Join channel",
    href: "https://t.me/flashsaledealsofficial",
    icon: "telegram",
  },
  {
    id: "youtube",
    platform: "YouTube",
    title: "Ane Motion",
    desc: "Animated Hindi stories — a new film every couple of days.",
    cta: "Subscribe",
    href: "https://youtube.com/@anemotionofficial?si=4Mcw8r6CLTV5LdRW",
    icon: "youtube",
  },
  {
    id: "instagram",
    platform: "Instagram",
    title: "@ane.motion.official",
    desc: "Animation for businesses and travel — reels, pages and process stills.",
    cta: "Follow",
    href: "https://www.instagram.com/ane.motion.official?avpt=Mm14a2M1NzB2ZmNz",
    icon: "instagram",
  },
  {
    id: "maya",
    platform: "Instagram",
    title: "@maya.jwlr",
    desc: "Photos and videos from Mäyä ✨ on Instagram.",
    cta: "Follow",
    href: "https://www.instagram.com/maya.jwlr",
    icon: "instagram",
  },
];

/**
 * Profile pictures ship inside the build, so they never depend on a platform
 * allowing hot-linking. Telegram and YouTube are also re-checked live and the
 * fresh picture replaces these if the channel changes it.
 *
 * Instagram's own API is login-walled, so those two pictures were saved from
 * the public profile. If either account changes its photo, drop the new image
 * into src/assets/ and update the import at the top of this file.
 */
export const avatarSeeds: Record<ChannelId, string> = {
  telegram: tgFlash,
  youtube: ytAne,
  instagram: igAne,
  maya: igMaya,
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

