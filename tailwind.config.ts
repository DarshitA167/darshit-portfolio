import type { Config } from "tailwindcss";
import { designTokens } from "./design-tokens";

const tokens = designTokens;

const typographyScale = Object.fromEntries(
  Object.entries(tokens.typography.scale).map(([key, value]) => [
    key,
    [
      value.fontSize,
      {
        lineHeight: value.lineHeight,
        letterSpacing: value.letterSpacing,
        fontWeight: value.fontWeight,
      },
    ],
  ]),
) as Record<
  string,
  [
    string,
    {
      lineHeight: string;
      letterSpacing: string;
      fontWeight: string;
    },
  ]
>;

const config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx,mdx}",
    "./components/**/*.{ts,tsx,mdx}",
    "./content/**/*.{md,mdx}",
    "./pages/**/*.{ts,tsx,mdx}",
  ],
  theme: {
    screens: {
      xs: "420px",
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
      "2xl": "1536px",
    },
    container: {
      center: true,
      padding: {
        DEFAULT: "1rem",
        sm: "1.5rem",
        lg: "2rem",
        xl: "3rem",
        "2xl": "5rem",
      },
    },
    extend: {
      colors: {
        black: tokens.color.primitive.black,
        obsidian: tokens.color.primitive.obsidian,
        carbon: tokens.color.primitive.carbon,
        graphite: tokens.color.primitive.graphite,
        slate: tokens.color.primitive.slate,
        ash: tokens.color.primitive.ash,
        mist: tokens.color.primitive.mist,
        platinum: tokens.color.primitive.platinum,
        ivory: tokens.color.primitive.ivory,
        pearl: tokens.color.primitive.pearl,
        cipher: tokens.color.primitive.cipher,
        "cipher-deep": tokens.color.primitive.cipherDeep,
        proof: tokens.color.primitive.proof,
        "proof-soft": tokens.color.primitive.proofSoft,
        risk: tokens.color.primitive.risk,
        secure: tokens.color.primitive.secure,
        violet: tokens.color.primitive.violet,
        surface: {
          page: tokens.color.semantic.background.page,
          elevated: tokens.color.semantic.background.elevated,
          inset: tokens.color.semantic.background.inset,
          inverse: tokens.color.semantic.background.inverse,
        },
        copy: {
          primary: tokens.color.semantic.text.primary,
          secondary: tokens.color.semantic.text.secondary,
          muted: tokens.color.semantic.text.muted,
          subtle: tokens.color.semantic.text.subtle,
          inverse: tokens.color.semantic.text.inverse,
          accent: tokens.color.semantic.text.accent,
        },
      },
      fontFamily: {
        viola: [
          "Viola",
          "var(--font-display)",
          "SF Pro Display",
          "Inter Display",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
        display: [
          "Viola",
          "var(--font-display)",
          "SF Pro Display",
          "Inter Display",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
        body: [
          "var(--font-body)",
          "SF Pro Text",
          "Inter",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
        mono: [
          "var(--font-mono)",
          "SF Mono",
          "IBM Plex Mono",
          "Roboto Mono",
          "Consolas",
          "monospace",
        ],
      },
      fontSize: typographyScale,
      letterSpacing: tokens.typography.tracking,
      spacing: {
        ...tokens.spacing.scale,
        "section-xs": tokens.spacing.section.xs,
        "section-sm": tokens.spacing.section.sm,
        "section-md": tokens.spacing.section.md,
        "section-lg": tokens.spacing.section.lg,
        "section-xl": tokens.spacing.section.xl,
        inset: tokens.grid.container.inset,
        reading: tokens.grid.container.reading,
      },
      maxWidth: {
        container: tokens.grid.container.max,
        wide: tokens.grid.container.wide,
        reading: tokens.grid.container.reading,
      },
      borderRadius: tokens.radius,
      borderWidth: tokens.border.width,
      boxShadow: tokens.shadow,
      backgroundImage: {
        "page-field": tokens.color.gradient.page,
        "gold-line": tokens.color.gradient.goldLine,
        "cipher-line": tokens.color.gradient.cipherLine,
        glass: tokens.color.gradient.glass,
      },
      transitionDuration: tokens.motion.duration,
      transitionTimingFunction: tokens.motion.easing,
      keyframes: {
        "editorial-rise": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "line-reveal": {
          "0%": { transform: "scaleX(0)", transformOrigin: "left" },
          "100%": { transform: "scaleX(1)", transformOrigin: "left" },
        },
        "signal-scan": {
          "0%": { transform: "translateX(-16%)", opacity: "0" },
          "20%": { opacity: "1" },
          "100%": { transform: "translateX(116%)", opacity: "0" },
        },
      },
      animation: {
        "editorial-rise":
          "editorial-rise 760ms cubic-bezier(0.16, 1, 0.3, 1) both",
        "line-reveal":
          "line-reveal 760ms cubic-bezier(0.77, 0, 0.175, 1) both",
        "signal-scan":
          "signal-scan 1600ms cubic-bezier(0.2, 0, 0, 1) both",
      },
    },
  },
  plugins: [],
} satisfies Config;

export default config;
