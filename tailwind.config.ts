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
        navy: "#0D1B2A",
        slateBlue: "#3B82F6",
        seafoam: "#C8F2EA",
        mist: "#F4F8FB",
        sand: "#FFF6E7",
      },
      boxShadow: {
        float: "0 24px 70px rgba(13, 27, 42, 0.12)",
      },
      backgroundImage: {
        grid: "linear-gradient(to right, rgba(13, 27, 42, 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(13, 27, 42, 0.06) 1px, transparent 1px)",
      },
      fontFamily: {
        display: [
          "\"Arial Rounded MT Bold\"",
          "\"Trebuchet MS\"",
          "\"Avenir Next\"",
          "\"Segoe UI\"",
          "sans-serif",
        ],
        sans: [
          "\"Avenir Next\"",
          "\"Trebuchet MS\"",
          "\"Segoe UI\"",
          "\"Helvetica Neue\"",
          "sans-serif",
        ],
      },
    },
  },
  plugins: [],
};

export default config;
