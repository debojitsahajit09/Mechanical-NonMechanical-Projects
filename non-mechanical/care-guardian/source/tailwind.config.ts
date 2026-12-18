import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eef4ff",
          100: "#dbe6fe",
          200: "#bcd0fd",
          300: "#8fb2fb",
          400: "#5c8bf6",
          500: "#3868ef",
          600: "#2649e0",
          700: "#2138c2",
          800: "#20329c",
          900: "#1f2f7c",
        },
        success: { 50: "#effaf3", 500: "#1f9d55", 600: "#188241" },
        warning: { 50: "#fff8ec", 500: "#c98a12", 600: "#a9700a" },
        critical: { 50: "#fdf0f0", 500: "#d23a3a", 600: "#b02a2a" },
        surface: "#f6f7fb",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(16, 24, 40, 0.04), 0 1px 3px rgba(16, 24, 40, 0.06)",
      },
      borderRadius: {
        xl2: "1rem",
      },
    },
  },
  plugins: [],
};
export default config;
