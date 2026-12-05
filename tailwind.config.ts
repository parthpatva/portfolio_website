import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        elevated: "var(--elevated)",
        border: "var(--border)",
        foreground: "var(--foreground)",
        muted: "var(--muted)",
        accent: "var(--accent)",
        "accent-2": "var(--accent-2)",
      },
      fontFamily: {
        // Apple system stack: SF Pro on Apple devices, Inter elsewhere.
        sans: [
          "-apple-system",
          "BlinkMacSystemFont",
          "'SF Pro Text'",
          "var(--font-inter)",
          "'Segoe UI'",
          "sans-serif",
        ],
        display: [
          "var(--font-display-font)",
          "-apple-system",
          "BlinkMacSystemFont",
          "var(--font-inter)",
          "'Segoe UI'",
          "sans-serif",
        ],
        mono: [
          "ui-monospace",
          "'SF Mono'",
          "SFMono-Regular",
          "Menlo",
          "monospace",
        ],
      },
      letterSpacing: {
        tightest: "-0.045em",
      },
      borderRadius: {
        apple: "1.75rem",
        "apple-sm": "1.125rem",
      },
      transitionTimingFunction: {
        apple: "cubic-bezier(0.32, 0.72, 0, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
