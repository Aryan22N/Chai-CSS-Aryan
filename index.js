function chaiCSS() {
  let styleTag = document.getElementById("chai-css");
  if (!styleTag) {
    styleTag = document.createElement("style");
    styleTag.id = "chai-css";
    document.head.appendChild(styleTag);
  }

  // ─── Color Palette ────────────────────────────────────────────────────────
  const colors = {
    slate: {
      100: "#f1f5f9",
      200: "#e2e8f0",
      300: "#cbd5e1",
      400: "#94a3b8",
      500: "#64748b",
      600: "#475569",
      700: "#334155",
      800: "#1e293b",
    },
    gray: {
      100: "#f3f4f6",
      200: "#e5e7eb",
      300: "#d1d5db",
      400: "#9ca3af",
      500: "#6b7280",
      600: "#4b5563",
      700: "#374151",
      800: "#1f2937",
    },
    zinc: {
      100: "#f4f4f5",
      200: "#e4e4e7",
      300: "#d4d4d8",
      400: "#a1a1aa",
      500: "#71717a",
      600: "#52525b",
      700: "#3f3f46",
      800: "#27272a",
    },
    red: {
      100: "#fee2e2",
      200: "#fecaca",
      300: "#fca5a5",
      400: "#f87171",
      500: "#ef4444",
      600: "#dc2626",
      700: "#b91c1c",
      800: "#991b1b",
    },
    orange: {
      100: "#ffedd5",
      200: "#fed7aa",
      300: "#fdba74",
      400: "#fb923c",
      500: "#f97316",
      600: "#ea580c",
      700: "#c2410c",
      800: "#9a3412",
    },
    amber: {
      100: "#fef3c7",
      200: "#fde68a",
      300: "#fcd34d",
      400: "#fbbf24",
      500: "#f59e0b",
      600: "#d97706",
      700: "#b45309",
      800: "#92400e",
    },
    yellow: {
      100: "#fef9c3",
      200: "#fef08a",
      300: "#fde047",
      400: "#facc15",
      500: "#eab308",
      600: "#ca8a04",
      700: "#a16207",
      800: "#854d0e",
    },
    lime: {
      100: "#ecfccb",
      200: "#d9f99d",
      300: "#bef264",
      400: "#a3e635",
      500: "#84cc16",
      600: "#65a30d",
      700: "#4d7c0f",
      800: "#3f6212",
    },
    green: {
      100: "#dcfce7",
      200: "#bbf7d0",
      300: "#86efac",
      400: "#4ade80",
      500: "#22c55e",
      600: "#16a34a",
      700: "#15803d",
      800: "#166534",
    },
    teal: {
      100: "#ccfbf1",
      200: "#99f6e4",
      300: "#5eead4",
      400: "#2dd4bf",
      500: "#14b8a6",
      600: "#0d9488",
      700: "#0f766e",
      800: "#115e59",
    },
    cyan: {
      100: "#cffafe",
      200: "#a5f3fc",
      300: "#67e8f9",
      400: "#22d3ee",
      500: "#06b6d4",
      600: "#0891b2",
      700: "#0e7490",
      800: "#155e75",
    },
    sky: {
      100: "#e0f2fe",
      200: "#bae6fd",
      300: "#7dd3fc",
      400: "#38bdf8",
      500: "#0ea5e9",
      600: "#0284c7",
      700: "#0369a1",
      800: "#075985",
    },
    blue: {
      100: "#dbeafe",
      200: "#bfdbfe",
      300: "#93c5fd",
      400: "#60a5fa",
      500: "#3b82f6",
      600: "#2563eb",
      700: "#1d4ed8",
      800: "#1e40af",
    },
    indigo: {
      100: "#e0e7ff",
      200: "#c7d2fe",
      300: "#a5b4fc",
      400: "#818cf8",
      500: "#6366f1",
      600: "#4f46e5",
      700: "#4338ca",
      800: "#3730a3",
    },
    violet: {
      100: "#ede9fe",
      200: "#ddd6fe",
      300: "#c4b5fd",
      400: "#a78bfa",
      500: "#8b5cf6",
      600: "#7c3aed",
      700: "#6d28d9",
      800: "#5b21b6",
    },
    purple: {
      100: "#f3e8ff",
      200: "#e9d5ff",
      300: "#d8b4fe",
      400: "#c084fc",
      500: "#a855f7",
      600: "#9333ea",
      700: "#7e22ce",
      800: "#6b21a8",
    },
    fuchsia: {
      100: "#fae8ff",
      200: "#f5d0fe",
      300: "#f0abfc",
      400: "#e879f9",
      500: "#d946ef",
      600: "#c026d3",
      700: "#a21caf",
      800: "#86198f",
    },
    pink: {
      100: "#fce7f3",
      200: "#fbcfe8",
      300: "#f9a8d4",
      400: "#f472b6",
      500: "#ec4899",
      600: "#db2777",
      700: "#be185d",
      800: "#9d174d",
    },
    rose: {
      100: "#ffe4e6",
      200: "#fecdd3",
      300: "#fda4af",
      400: "#fb7185",
      500: "#f43f5e",
      600: "#e11d48",
      700: "#be123c",
      800: "#9f1239",
    },
    white: { solid: "#ffffff" },
    black: { solid: "#000000" },
  };

  // ─── Spacing Scale ────────────────────────────────────────────────────────
  const spacing = {
    0: "0px",
    1: "4px",
    2: "8px",
    3: "12px",
    4: "16px",
    5: "20px",
  };

  // ─── Font Size Scale ──────────────────────────────────────────────────────
  const fontSizes = {
    xs: "12px",
    sm: "14px",
    base: "16px",
    lg: "18px",
    xl: "20px",
  };

  // ─── Border Radius ────────────────────────────────────────────────────────
  const radii = {
    none: "0px",
    sm: "2px",
    DEFAULT: "4px",
    md: "6px",
    lg: "8px",
    xl: "12px",
    "2xl": "16px",
    "3xl": "24px",
    full: "9999px",
  };

  // ── Font Weight ───────────────────────────────────────────────────────────
  const fontWeights = {
    thin: "100",
    extralight: "200",
    light: "300",
    normal: "400",
    medium: "500",
    semibold: "600",
    bold: "700",
    extrabold: "800",
    black: "900",
  };

  // =========================================================================
  // UTILITIES
  // =========================================================================
  const utilities = {};

  // ── Padding ───────────────────────────────────────────────────────────────
  utilities["chai-p"] = (v) => `padding:${spacing[v] ?? `${v}px`};`;
  utilities["chai-pt"] = (v) => `padding-top:${spacing[v] ?? `${v}px`};`;
  utilities["chai-pr"] = (v) => `padding-right:${spacing[v] ?? `${v}px`};`;
  utilities["chai-pb"] = (v) => `padding-bottom:${spacing[v] ?? `${v}px`};`;
  utilities["chai-pl"] = (v) => `padding-left:${spacing[v] ?? `${v}px`};`;

  // ── Margin ────────────────────────────────────────────────────────────────
  utilities["chai-m"] = (v) => `margin:${spacing[v] ?? `${v}px`};`;
  utilities["chai-mt"] = (v) => `margin-top:${spacing[v] ?? `${v}px`};`;
  utilities["chai-mr"] = (v) => `margin-right:${spacing[v] ?? `${v}px`};`;
  utilities["chai-mb"] = (v) => `margin-bottom:${spacing[v] ?? `${v}px`};`;
  utilities["chai-ml"] = (v) => `margin-left:${spacing[v] ?? `${v}px`};`;

  // ── Font Size ─────────────────────────────────────────────────────────────
  utilities["chai-text"] = (v) => `font-size:${fontSizes[v] ?? `${v}px`};`;

  // ── Font Weight ───────────────────────────────────────────────────────────
  utilities["chai-font"] = (v) => `font-weight:${fontWeights[v] ?? v};`;

  // ── Text Align ────────────────────────────────────────────────────────────
  ["left", "center", "right", "justify"].forEach(
    (a) => (utilities[`chai-align-${a}`] = () => `text-align:${a};`),
  );

  // ── Text Decoration ───────────────────────────────────────────────────────
  utilities["chai-ul"] = () => `text-decoration:underline;`;
  utilities["chai-line-through"] = () => `text-decoration:line-through;`;
  utilities["chai-noul"] = () => `text-decoration:none;`;

  // ── Text Transform ────────────────────────────────────────────────────────
  utilities["chai-uppercase"] = () => `text-transform:uppercase;`;
  utilities["chai-lowercase"] = () => `text-transform:lowercase;`;

  // ── Font Style ────────────────────────────────────────────────────────────
  utilities["chai-italic"] = () => `font-style:italic;`;
  utilities["chai-not-italic"] = () => `font-style:normal;`;

  // ── Border ────────────────────────────────────────────────────────────────
  utilities["chai-b"] = (v) => `border:${v}px solid;`;

  // Border style
  utilities["chai-border-solid"] = () => `border-style:solid;`;
  utilities["chai-border-dashed"] = () => `border-style:dashed;`;
  utilities["chai-border-dotted"] = () => `border-style:dotted;`;
  utilities["chai-border-double"] = () => `border-style:double;`;
  utilities["chai-border-none"] = () => `border-style:none;`;

  // Border radius
  utilities["chai-br"] = (v) => `border-radius:${radii[v] ?? radii.DEFAULT};`;

  // ── Colors ────────────────────────────────────────────────────────────────
  Object.entries(colors).forEach(([colorName, shades]) => {
    if (colorName === "white" || colorName === "black") {
      const hex = shades.solid;
      utilities[`chai-bg-${colorName}`] = () => `background-color:${hex};`;
      utilities[`chai-text-${colorName}`] = () => `color:${hex};`;
      utilities[`chai-border-${colorName}`] = () => `border-color:${hex};`;
      return;
    }
    Object.entries(shades).forEach(([shade, hex]) => {
      utilities[`chai-bg-${colorName}-${shade}`] = () =>
        `background-color:${hex};`;
      utilities[`chai-text-${colorName}-${shade}`] = () => `color:${hex};`;
      utilities[`chai-border-${colorName}-${shade}`] = () =>
        `border-color:${hex};`;
    });
  });

  // Raw background (for gradients or custom values)
  utilities["chai-bg"] = (v) => `background:${v};`;

  // Opacity
  utilities["chai-opacity"] = (v) => `opacity:${Number(v) / 100};`;

  // ── Display ───────────────────────────────────────────────────────────────
  utilities["chai-block"] = () => `display:block;`;
  utilities["chai-inline-block"] = () => `display:inline-block;`;
  utilities["chai-inline"] = () => `display:inline;`;
  utilities["chai-hidden"] = () => `display:none;`;

  // ── Cursor ────────────────────────────────────────────────────────────────
  ["pointer", "default", "not-allowed", "wait", "text", "move", "auto"].forEach(
    (c) => (utilities[`chai-cursor-${c}`] = () => `cursor:${c};`),
  );

  // ── Card ─────────────────────────────────────────────────────────────────
  // chai-card         → base white card with padding, rounded corners, shadow
  // chai-card-sm      → compact version (less padding, smaller radius)
  // chai-card-lg      → spacious version (more padding, larger radius)
  utilities["chai-card"] = () =>
    `background-color:#ffffff;padding:24px;border-radius:12px;box-shadow:0 4px 6px -1px rgb(0 0 0/0.1),0 2px 4px -2px rgb(0 0 0/0.1);`;
  utilities["chai-card-sm"] = () =>
    `background-color:#ffffff;padding:16px;border-radius:8px;box-shadow:0 1px 3px 0 rgb(0 0 0/0.1),0 1px 2px -1px rgb(0 0 0/0.1);`;
  utilities["chai-card-lg"] = () =>
    `background-color:#ffffff;padding:40px;border-radius:16px;box-shadow:0 10px 15px -3px rgb(0 0 0/0.1),0 4px 6px -4px rgb(0 0 0/0.1);`;

  const used = new Set();
  let css = "";

  document.querySelectorAll("*").forEach((el) => {
    el.classList.forEach((cls) => {
      if (used.has(cls) || !cls.startsWith("chai-")) return;

      // 1. Exact match
      if (utilities[cls]) {
        css += `.${CSS.escape(cls)}{${utilities[cls]()}}`;
        used.add(cls);
        return;
      }

      // 2. Key + value match (chai-p-4, chai-bg-blue-500…)
      const parts = cls.split("-");
      for (let len = parts.length - 1; len >= 2; len--) {
        const key = parts.slice(0, len).join("-");
        const value = parts.slice(len).join("-");
        if (utilities[key] && value !== "") {
          css += `.${CSS.escape(cls)}{${utilities[key](value)}}`;
          used.add(cls);
          break;
        }
      }
    });
  });

  styleTag.textContent = css;
}

// Auto run
if (typeof window !== "undefined") {
  window.addEventListener("DOMContentLoaded", chaiCSS);
}

// Export for npm
export default chaiCSS;
