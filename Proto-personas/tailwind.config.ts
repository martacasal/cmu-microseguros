import type { Config } from "tailwindcss";

/**
 * PULSE Ink & Coral identity, the same tokens as the prototype (app/app/globals.css).
 * The site's existing palette names are remapped onto it, so every page follows the
 * identity without rewriting each class:
 * - slate → sand surfaces (50–200), grey text (400–600) and ink navy (700–950)
 * - teal  → indigo accent, with periwinkle tints for the light steps
 * - rose  → PULSE red (danger, anti-persona); amber → PULSE yellow (warning)
 * Semantic names (page, card, ink, accent…) are there for new code.
 */
const sand = { 50: "#f5f4f0", 100: "#f0eee9", 200: "#e3e1dc" };
const indigo = {
  50: "#eef2fd",
  100: "#dde6fc",
  200: "#c9dafa",
  300: "#9fb6f3",
  400: "#6f8eea",
  500: "#002ec6",
  600: "#0026a2",
  700: "#002396",
  800: "#001a75",
  900: "#00135a",
  950: "#000f3d",
};

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        title: ["var(--font-title)", "var(--font-geist-sans)", "sans-serif"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "monospace"],
      },
      borderRadius: { xl: "20px", "2xl": "28px", "3xl": "32px" },
      // nothing under 13px, as in the prototype
      fontSize: { xs: ["13px", "1.45"], sm: ["14px", "1.5"] },
      colors: {
        slate: {
          ...sand,
          300: "#cfccc5",
          400: "#82848a",
          500: "#5f6270",
          600: "#4a5266",
          700: "#001a75",
          800: "#00135a",
          900: "#000f3d",
          950: "#000a2b",
        },
        teal: indigo,
        indigo,
        rose: {
          50: "#fdf0f0",
          100: "#fbe3e4",
          200: "#f5c9cb",
          300: "#eea2a6",
          400: "#e46a70",
          500: "#d62f38",
          600: "#d62f38",
          700: "#ca2c35",
          800: "#a0222a",
          900: "#7a1a20",
          950: "#4a0f13",
        },
        amber: {
          50: "#fff9e0",
          100: "#fff2bf",
          200: "#ffe98f",
          300: "#ffe06b",
          400: "#ffd84d",
          500: "#ffd84d",
          600: "#8a6a00",
          700: "#6e5500",
          800: "#574300",
          900: "#3d2f00",
        },
        page: sand[100],
        card: "#ffffff",
        ink: indigo[950],
        accent: indigo[500],
        info: indigo[200],
        warning: "#ffd84d",
        danger: "#d62f38",
        pulso: indigo,
      },
    },
  },
  plugins: [],
};
export default config;
