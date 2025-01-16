/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        romelio: ["var(--font-romelio)"],
        amigo: ["var(--font-amigoRegular)"],
        amigoBold: ["var(--font-amigoBold)"],
        amigoLight: ["var(--font-amigoLight)"],
        instrument: ["var(--font-instrument)"],
      },
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        primary: "#0C244D",
        secondary: "#D0394C",
        tertiary: "#EAAAB2",
        quaternary: "#636363",
      },
    },
  },
  plugins: [],
};
