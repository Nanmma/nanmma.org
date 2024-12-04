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
        amigo: ["var(--font-amigo)"]
      },
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        primary: "#0C244D"
      },
    },
  },
  plugins: [],
};
