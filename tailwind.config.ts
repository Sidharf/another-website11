import type { Config } from "tailwindcss";

const colors = {
  primary: {
    primary_1: "#3EC6B6",
    primary_2: "#8B6DFF",
  },
  accent: {
    accent_1: "#FF8A65",
    accent_2: "#5DA9FF",
    accent_3: "#4CD3A1",
  },
  neutral: {
    border: "#E6EAF0",
    surface: "#FFFFFF",
    background: "#F7F9FB",
    primary_text: "#1F2933",
    secondary_text: "#6B7280",
  },
};

const fonts = {
  body: "sans-serif",
  display: "Inter",
};

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: colors.primary,
        accent: colors.accent,
        neutral: colors.neutral,
      },
      fontFamily: {
        display: [fonts.display, "sans-serif"],
        body: [fonts.body],
      },
    },
  },
  plugins: [],
};
export default config;
