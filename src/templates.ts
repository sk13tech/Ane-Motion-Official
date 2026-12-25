/**
 * Design tokens — Untitled UI's neutral gray scale with a single blue accent.
 * Borders do the separating; there are no floating shadows anywhere.
 */
export interface Template {
  id: string;
  name: string;
  vars: Record<string, string>;
}

export const TEMPLATE: Template = {
  id: "full-width",
  name: "Full-width Untitled UI",
  vars: {
    "--bg": "#FFFFFF",
    "--surface": "#F9FAFB",
    "--card": "#FFFFFF",
    /* gray-900 / gray-500 / gray-200 */
    "--ink": "#101828",
    "--muted": "#667085",
    "--line": "#E4E7EC",
    /* blue-600 accent; blue-700 for small text on white */
    "--accent": "#1570EF",
    "--accent-ink": "#175CD3",
    "--accent-soft": "#EFF6FF",
  },
};
