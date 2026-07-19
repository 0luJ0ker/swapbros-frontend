/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        podium: ["'Bebas Neue'", "sans-serif"],
        inter: ["'Inter'", "sans-serif"],
        mono: ["'IBM Plex Mono'", "monospace"],
      },
      colors: {
        ink: "#0B0E10",
        surface: "#14181B",
        "surface-2": "#1C2124",
        paper: "#F2EFE9",
        amber: "#F2B705",
        teal: "#3FA79A",
        coral: "#E8637A",
        violet: "#8B7FD1",
      },
    },
  },
  plugins: [],
};
