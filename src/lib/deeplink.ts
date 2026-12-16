/**
 * Instagram ships its own in-app WebView, and links opened there stay trapped
 * inside Instagram. This hands the tap off to the native app first, and only
 * falls back to the web URL if no app answers.
 */

import type { MouseEvent } from "react";

export type Platform = "telegram" | "youtube" | "instagram";

export function inInstagramBrowser(): boolean {
  if (typeof navigator === "undefined") return false;
  return /Instagram/i.test(navigator.userAgent);
}

function usernameFrom(href: string): string | null {
  return href.match(/instagram\.com\/([A-Za-z0-9._]+)/)?.[1] ?? null;
}

function domainFrom(href: string): string | null {
  return href.match(/t\.me\/([A-Za-z0-9_]+)/)?.[1] ?? null;
}

/** the native scheme for a channel, or null when the platform uses universal links */
export function appScheme(platform: Platform, href: string): string | null {
  if (platform === "instagram") {
    const user = usernameFrom(href);
    return user ? `instagram://user?username=${user}` : null;
  }
  if (platform === "telegram") {
    const domain = domainFrom(href);
    return domain ? `tg://resolve?domain=${domain}` : null;
  }
  const ua = typeof navigator === "undefined" ? "" : navigator.userAgent;
  const path = href.replace(/^https?:\/\//, "");
  if (/iPhone|iPad|iPod/i.test(ua)) return `youtube://${path}`;
  if (/Android/i.test(ua)) return `vnd.youtube://${path}`;
  return null;
}

function handOff(scheme: string, fallback: string) {
  let left = false;
  const onVis = () => {
    if (document.hidden) left = true;
  };
  document.addEventListener("visibilitychange", onVis);
  window.location.href = scheme;
  window.setTimeout(() => {
    document.removeEventListener("visibilitychange", onVis);
    // still on the page → nothing answered the scheme, so go to the web URL
    if (!left && document.visibilityState === "visible") window.location.href = fallback;
  }, 1400);
}

/**
 * Attach to a card. Returns a click handler that only takes over when it can
 * actually improve on the anchor — otherwise the plain link behaviour stands.
 */
export function channelClick(platform: Platform, href: string) {
  return (event: MouseEvent<HTMLAnchorElement>) => {
    if (!inInstagramBrowser()) return; // normal browser: target="_blank" is right
    const scheme = appScheme(platform, href);
    if (!scheme) return;
    event.preventDefault();
    handOff(scheme, href);
  };
}
