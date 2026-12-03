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
        ink: {
          950: "#0B1220",
          900: "#121A2B",
          800: "#1C2740",
          700: "#2A3757",
        },
        paper: {
          50: "#F8F6F1",
          100: "#F1EEE6",
          200: "#E4DFD3",
        },
        crimson: {
          DEFAULT: "#A51C30",
          soft: "#C43B4E",
          deep: "#7A1222",
          mist: "rgba(165, 28, 48, 0.12)",
        },
        sage: {
          DEFAULT: "#3D7A62",
          soft: "#5FA88A",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        lift: "0 18px 50px -24px rgba(11, 18, 32, 0.45)",
        soft: "0 8px 30px -12px rgba(11, 18, 32, 0.25)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "200% 0" },
          "100%": { backgroundPosition: "-200% 0" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-6px)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s ease-out both",
        shimmer: "shimmer 8s linear infinite",
        float: "float 5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
