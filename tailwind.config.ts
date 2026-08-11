import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}", "./data/**/*.{js,ts}"],
  theme: { extend: { colors: { "brand-pink": "var(--brand-pink)", "brand-lilac": "var(--brand-lilac)", "brand-blue": "var(--brand-blue)", "brand-turquoise": "var(--brand-turquoise)", "brand-deep": "var(--brand-deep)", cream: "var(--background)", surface: "var(--surface)", ink: "var(--foreground)", muted: "var(--muted)", line: "var(--border)" } } },
  plugins: [],
};
export default config;

