export const designTokens = {
  meta: {
    name: "Cipher Editorial",
    intent:
      "A luxury-minimal dark design system for a personal cybersecurity portfolio.",
    principles: [
      "Editorial scale over decorative density",
      "Cybersecurity through precision, restraint, and trust",
      "Dark surfaces with warm human contrast",
      "Small accents, large silence",
    ],
  },

  color: {
    primitive: {
      black: "#030405",
      obsidian: "#07090B",
      carbon: "#0D1013",
      graphite: "#151A1F",
      slate: "#20262D",
      ash: "#7B838C",
      mist: "#AEB6BE",
      platinum: "#D9DEE3",
      ivory: "#F4F1E8",
      pearl: "#FBF8EF",
      cipher: "#8FE8FF",
      cipherDeep: "#1E9DB7",
      proof: "#C7A46A",
      proofSoft: "#E6D4A7",
      risk: "#E05A4F",
      secure: "#8CBFA3",
      violet: "#A69BFF",
    },
    semantic: {
      background: {
        page: "#030405",
        elevated: "#07090B",
        inset: "#0D1013",
        inverse: "#F4F1E8",
      },
      text: {
        primary: "#F4F1E8",
        secondary: "#D9DEE3",
        muted: "#AEB6BE",
        subtle: "#7B838C",
        inverse: "#07090B",
        accent: "#8FE8FF",
      },
      border: {
        default: "rgba(244, 241, 232, 0.14)",
        strong: "rgba(244, 241, 232, 0.28)",
        subtle: "rgba(244, 241, 232, 0.08)",
        accent: "rgba(143, 232, 255, 0.42)",
        gold: "rgba(199, 164, 106, 0.42)",
      },
      status: {
        info: "#8FE8FF",
        success: "#8CBFA3",
        warning: "#C7A46A",
        danger: "#E05A4F",
      },
      overlay: {
        scrim: "rgba(3, 4, 5, 0.72)",
        glass: "rgba(13, 16, 19, 0.72)",
        highlight: "rgba(244, 241, 232, 0.05)",
      },
    },
    gradient: {
      page: "radial-gradient(circle at 70% 20%, rgba(143, 232, 255, 0.08), transparent 32%), linear-gradient(180deg, #07090B 0%, #030405 100%)",
      goldLine:
        "linear-gradient(90deg, rgba(199, 164, 106, 0), rgba(199, 164, 106, 0.78), rgba(199, 164, 106, 0))",
      cipherLine:
        "linear-gradient(90deg, rgba(143, 232, 255, 0), rgba(143, 232, 255, 0.72), rgba(143, 232, 255, 0))",
      glass:
        "linear-gradient(180deg, rgba(255, 255, 255, 0.07), rgba(255, 255, 255, 0.02))",
    },
  },

  typography: {
    fontFamily: {
      display:
        'var(--font-display), "SF Pro Display", "Inter Display", "Helvetica Neue", Arial, sans-serif',
      body:
        'var(--font-body), "SF Pro Text", Inter, "Helvetica Neue", Arial, sans-serif',
      mono:
        'var(--font-mono), "SF Mono", "IBM Plex Mono", "Roboto Mono", Consolas, monospace',
    },
    weight: {
      regular: "400",
      medium: "500",
      semibold: "600",
      bold: "700",
    },
    tracking: {
      tight: "-0.035em",
      snug: "-0.02em",
      normal: "0em",
      wide: "0.08em",
      wider: "0.14em",
    },
    scale: {
      display: {
        fontSize: "clamp(4.75rem, 13vw, 13.75rem)",
        lineHeight: "0.82",
        letterSpacing: "-0.055em",
        fontWeight: "700",
      },
      hero: {
        fontSize: "clamp(3.5rem, 9vw, 9.75rem)",
        lineHeight: "0.88",
        letterSpacing: "-0.052em",
        fontWeight: "700",
      },
      h1: {
        fontSize: "clamp(3rem, 6vw, 7rem)",
        lineHeight: "0.92",
        letterSpacing: "-0.048em",
        fontWeight: "700",
      },
      h2: {
        fontSize: "clamp(2.25rem, 4vw, 4.75rem)",
        lineHeight: "0.98",
        letterSpacing: "-0.04em",
        fontWeight: "650",
      },
      h3: {
        fontSize: "clamp(1.65rem, 2.4vw, 2.75rem)",
        lineHeight: "1.04",
        letterSpacing: "-0.032em",
        fontWeight: "650",
      },
      h4: {
        fontSize: "clamp(1.25rem, 1.5vw, 1.6rem)",
        lineHeight: "1.12",
        letterSpacing: "-0.02em",
        fontWeight: "600",
      },
      lead: {
        fontSize: "clamp(1.2rem, 1.75vw, 1.75rem)",
        lineHeight: "1.34",
        letterSpacing: "-0.018em",
        fontWeight: "400",
      },
      body: {
        fontSize: "1rem",
        lineHeight: "1.62",
        letterSpacing: "-0.006em",
        fontWeight: "400",
      },
      bodyLarge: {
        fontSize: "1.125rem",
        lineHeight: "1.58",
        letterSpacing: "-0.01em",
        fontWeight: "400",
      },
      small: {
        fontSize: "0.875rem",
        lineHeight: "1.48",
        letterSpacing: "0em",
        fontWeight: "400",
      },
      caption: {
        fontSize: "0.75rem",
        lineHeight: "1.35",
        letterSpacing: "0.08em",
        fontWeight: "500",
        textTransform: "uppercase",
      },
      label: {
        fontSize: "0.6875rem",
        lineHeight: "1",
        letterSpacing: "0.14em",
        fontWeight: "600",
        textTransform: "uppercase",
      },
      code: {
        fontSize: "0.8125rem",
        lineHeight: "1.5",
        letterSpacing: "-0.01em",
        fontWeight: "400",
      },
    },
  },

  spacing: {
    base: 4,
    scale: {
      0: "0rem",
      px: "1px",
      0.5: "0.125rem",
      1: "0.25rem",
      1.5: "0.375rem",
      2: "0.5rem",
      2.5: "0.625rem",
      3: "0.75rem",
      4: "1rem",
      5: "1.25rem",
      6: "1.5rem",
      8: "2rem",
      10: "2.5rem",
      12: "3rem",
      14: "3.5rem",
      16: "4rem",
      20: "5rem",
      24: "6rem",
      28: "7rem",
      32: "8rem",
      40: "10rem",
      48: "12rem",
      56: "14rem",
      64: "16rem",
    },
    section: {
      xs: "clamp(3rem, 6vw, 5rem)",
      sm: "clamp(4rem, 8vw, 7rem)",
      md: "clamp(5rem, 10vw, 10rem)",
      lg: "clamp(7rem, 14vw, 15rem)",
      xl: "clamp(9rem, 18vw, 20rem)",
    },
  },

  grid: {
    container: {
      max: "90rem",
      wide: "105rem",
      reading: "46rem",
      inset: "min(6vw, 5rem)",
    },
    columns: {
      desktop: 12,
      tablet: 8,
      mobile: 4,
    },
    gutter: {
      desktop: "1.5rem",
      tablet: "1rem",
      mobile: "0.75rem",
    },
  },

  radius: {
    none: "0rem",
    xs: "0.125rem",
    sm: "0.25rem",
    md: "0.5rem",
    lg: "0.75rem",
    xl: "1rem",
    pill: "999rem",
  },

  border: {
    width: {
      hairline: "1px",
      fine: "1.5px",
      strong: "2px",
    },
    style: {
      hairline: "1px solid rgba(244, 241, 232, 0.14)",
      subtle: "1px solid rgba(244, 241, 232, 0.08)",
      accent: "1px solid rgba(143, 232, 255, 0.42)",
      gold: "1px solid rgba(199, 164, 106, 0.42)",
    },
  },

  shadow: {
    none: "none",
    hairline: "0 0 0 1px rgba(244, 241, 232, 0.08)",
    low: "0 12px 36px rgba(0, 0, 0, 0.28)",
    medium: "0 24px 72px rgba(0, 0, 0, 0.36)",
    high: "0 40px 120px rgba(0, 0, 0, 0.5)",
    cipher: "0 0 0 1px rgba(143, 232, 255, 0.18), 0 20px 70px rgba(30, 157, 183, 0.12)",
    gold: "0 0 0 1px rgba(199, 164, 106, 0.2), 0 22px 68px rgba(199, 164, 106, 0.08)",
  },

  component: {
    button: {
      height: {
        sm: "2.25rem",
        md: "2.75rem",
        lg: "3.25rem",
      },
      paddingX: {
        sm: "0.875rem",
        md: "1.125rem",
        lg: "1.375rem",
      },
      radius: "999rem",
      variants: {
        primary: {
          background: "#F4F1E8",
          color: "#07090B",
          border: "1px solid rgba(244, 241, 232, 0.88)",
          hoverBackground: "#FFFFFF",
        },
        secondary: {
          background: "rgba(244, 241, 232, 0.04)",
          color: "#F4F1E8",
          border: "1px solid rgba(244, 241, 232, 0.16)",
          hoverBackground: "rgba(244, 241, 232, 0.08)",
        },
        quiet: {
          background: "transparent",
          color: "#D9DEE3",
          border: "1px solid transparent",
          hoverBackground: "rgba(244, 241, 232, 0.05)",
        },
        cipher: {
          background: "rgba(143, 232, 255, 0.08)",
          color: "#8FE8FF",
          border: "1px solid rgba(143, 232, 255, 0.36)",
          hoverBackground: "rgba(143, 232, 255, 0.13)",
        },
      },
    },
    card: {
      radius: "0.5rem",
      padding: {
        sm: "1rem",
        md: "1.5rem",
        lg: "2rem",
      },
      background: "rgba(13, 16, 19, 0.72)",
      border: "1px solid rgba(244, 241, 232, 0.1)",
      shadow: "0 24px 72px rgba(0, 0, 0, 0.36)",
      backdropFilter: "blur(18px)",
    },
  },

  motion: {
    duration: {
      instant: "120ms",
      fast: "180ms",
      base: "260ms",
      slow: "480ms",
      reveal: "760ms",
      page: "1100ms",
    },
    easing: {
      standard: "cubic-bezier(0.2, 0, 0, 1)",
      entrance: "cubic-bezier(0.16, 1, 0.3, 1)",
      exit: "cubic-bezier(0.7, 0, 0.84, 0)",
      editorial: "cubic-bezier(0.77, 0, 0.175, 1)",
    },
    distance: {
      micro: "0.25rem",
      sm: "0.75rem",
      md: "1.5rem",
      lg: "3rem",
    },
  },

  layout: {
    section: {
      editorialSplit:
        "12-column grid with a 3-column index rail and 7-column content field offset right.",
      fullBleedStatement:
        "Viewport-height statement block with a constrained baseline grid and minimal metadata.",
      caseArchive:
        "Dense project list using hairline separators, oversized index numerals, and compact proof tags.",
      proofPanel:
        "Inset evidence layout pairing a short claim, metric stack, and restrained technical detail.",
    },
  },
} as const;

export type DesignTokens = typeof designTokens;
