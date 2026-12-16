export type TemplateId = "sheet" | "index" | "board";
export type BlockId = "video" | "telegram";

export interface Template {
  id: TemplateId;
  name: string;
  blurb: string;
  /** swatch: paper, ink, accent */
  swatch: [string, string, string];
  vars: Record<string, string>;
  grainBlend: "multiply" | "soft-light";
  grainOpacity: number;
  primaryGrid: string;
  primaryTilt: number[];
  blockGrid: string;
  spans: Record<BlockId, string>;
  /** how the masthead is composed */
  hero: "torn" | "column" | "bar";
}

/* --plate      = the ink masthead block
   --foil       = champagne hairline only — 1.99:1 on paper, never text
   --accent-ink = the pink darkened for small text (WCAG AA on paper) */
export const TEMPLATES: Template[] = [
  {
    id: "sheet",
    name: "Foil Press",
    blurb: "Foil-ruled chips on crisp white checked stock.",
    swatch: ["#FFFFFF", "#15120F", "#FF4E88"],
    vars: {
      "--bg": "#FFFFFF",
      "--ink": "#15120F",
      "--plate": "#15120F",
      "--on-plate": "#FFFFFF",
      "--muted": "#645E58",
      "--muted-plate": "#A79C90",
      "--accent": "#FF4E88",
      "--accent-ink": "#C21E56",
      "--accent-soft": "#FFE7EF",
      "--on-accent": "#15120F",
      "--foil": "#C7A46B",
      "--line": "#E9E6E0",
      "--card": "#FFFFFF",
      "--radius": "16px",
      "--shadow": "0 22px 44px -26px rgba(21,18,15,0.28), 0 2px 10px -4px rgba(21,18,15,0.08)",
    },
    grainBlend: "multiply",
    grainOpacity: 0.05,
    primaryGrid: "grid gap-6 sm:grid-cols-2 lg:grid-cols-3",
    primaryTilt: [-1.4, 1, -0.7],
    blockGrid: "grid gap-5 md:grid-cols-2",
    spans: { video: "md:col-span-2", telegram: "md:col-span-2" },
    hero: "torn",
  },
  {
    id: "index",
    name: "Ruled Index",
    blurb: "One narrow column of numbered rows, hairlines and dot leaders.",
    swatch: ["#EFECE4", "#14130F", "#2F4BE0"],
    vars: {
      "--bg": "#EFECE4",
      "--ink": "#14130F",
      "--plate": "#14130F",
      "--on-plate": "#EFECE4",
      "--muted": "#6A675E",
      "--muted-plate": "#9C978D",
      "--accent": "#2F4BE0",
      "--accent-ink": "#2F4BE0",
      "--accent-soft": "#E3E8FF",
      "--on-accent": "#EFECE4",
      "--foil": "#8C8577",
      "--line": "#D5D0C2",
      "--card": "#F6F4EE",
      "--radius": "0px",
      "--shadow": "0 1px 0 rgba(20,19,15,0.16)",
    },
    grainBlend: "multiply",
    grainOpacity: 0.34,
    primaryGrid: "grid",
    primaryTilt: [0, 0, 0],
    blockGrid: "grid gap-3",
    spans: { video: "", telegram: "" },
    hero: "column",
  },
  {
    id: "board",
    name: "Studio Board",
    blurb: "Warm charcoal bento — the YouTube tile takes the whole corner.",
    swatch: ["#171514", "#F4EFE7", "#FF6FA5"],
    vars: {
      "--bg": "#171514",
      "--ink": "#F4EFE7",
      "--plate": "#0F0E0D",
      "--on-plate": "#F4EFE7",
      "--muted": "#A2968B",
      "--muted-plate": "#8E837A",
      "--accent": "#FF6FA5",
      "--accent-ink": "#FF8FBA",
      "--accent-soft": "#2C2326",
      "--on-accent": "#171514",
      "--foil": "#C7A46B",
      "--line": "#2F2A27",
      "--card": "#201D1B",
      "--radius": "22px",
      "--shadow": "0 20px 40px -28px rgba(0,0,0,0.9)",
    },
    grainBlend: "soft-light",
    grainOpacity: 0.5,
    primaryGrid: "grid grid-cols-2 md:grid-cols-4 gap-3",
    primaryTilt: [0, 0, 0],
    blockGrid: "grid grid-cols-2 md:grid-cols-4 gap-3",
    spans: { video: "col-span-2 md:col-span-4", telegram: "col-span-2 md:col-span-4" },
    hero: "bar",
  },
];

export const templateById = (id: TemplateId): Template =>
  TEMPLATES.find((t) => t.id === id) ?? TEMPLATES[0];
