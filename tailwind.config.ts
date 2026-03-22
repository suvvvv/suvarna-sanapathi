import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        muted: "var(--muted)",
        card: "var(--card)",
        border: "var(--border)",
        accent: "var(--accent)",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      fontSize: {
        /** Display — hero name */
        display: ["clamp(2.5rem,6vw,3.75rem)", { lineHeight: "1.05", letterSpacing: "-0.035em" }],
        /** Large section titles */
        title: ["clamp(1.75rem,3vw,2.25rem)", { lineHeight: "1.15", letterSpacing: "-0.03em" }],
      },
      boxShadow: {
        glow: "0 0 80px -20px rgba(139, 92, 246, 0.35)",
        "glow-sm": "0 0 48px -16px rgba(139, 92, 246, 0.28)",
        card: "0 4px 40px -12px rgba(0, 0, 0, 0.55)",
        "inner-soft": "inset 0 1px 0 0 rgba(255,255,255,0.06)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "100%": { transform: "translateX(100%)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out forwards",
        shimmer: "shimmer 1.2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
