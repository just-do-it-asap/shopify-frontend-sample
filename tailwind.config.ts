import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#121926",
        sand: "#f6f1e8",
        clay: "#d97757",
        pine: "#1d4d4f",
        mist: "#eef2f1"
      },
      boxShadow: {
        card: "0 20px 50px rgba(18, 25, 38, 0.08)"
      },
      fontFamily: {
        sans: ['"Avenir Next"', '"Segoe UI"', "sans-serif"],
        serif: ['"Iowan Old Style"', '"Palatino Linotype"', "serif"]
      },
      backgroundImage: {
        "hero-glow":
          "radial-gradient(circle at top left, rgba(217, 119, 87, 0.18), transparent 34%), radial-gradient(circle at bottom right, rgba(29, 77, 79, 0.16), transparent 36%)"
      }
    }
  },
  plugins: []
};

export default config;
