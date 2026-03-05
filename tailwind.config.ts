import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: "#1D4ED8",
          secondary: "#0EA5E9",
          accent: "#F59E0B",
        },
      },
    },
  },
  plugins: [],
} satisfies Config;
