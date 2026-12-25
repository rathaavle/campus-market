import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      colors: {
        primary: "#2563A6",
        "dark-blue": "#194B7A",
        "light-blue": "#E8F1FC",
        surface: "#FFFFFF",
        "page-bg": "#F5F7FA",
        "main-text": "#1F2937",
        "secondary-text": "#6B7280",
        "border-color": "#E5E7EB",
        success: "#16A34A",
        error: "#DC2626",
      },
    },
  },
  plugins: [],
};

export default config;
