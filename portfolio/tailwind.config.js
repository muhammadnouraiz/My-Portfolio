/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        mono: ["JetBrains Mono", "ui-monospace", "monospace"],
        sans: ["JetBrains Mono", "ui-monospace", "monospace"],
      },
      colors: {
        bg:     "#0a0d12",
        panel:  "#0f141b",
        line:   "#243040",
        muted:  "#93a0b1",
        term: {
          green:  "#4ade80",
          cyan:   "#22d3ee",
          amber:  "#fbbf24",
          pink:   "#f472b6",
          violet: "#a78bfa",
        },
      },
    },
  },
  plugins: [],
};
