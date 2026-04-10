/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: "rgb(var(--color-navy) / <alpha-value>)",
        "royal-blue": "rgb(var(--color-royal-blue) / <alpha-value>)",
        "sky-blue": "rgb(var(--color-sky-blue) / <alpha-value>)",
        "pearl-white": "rgb(var(--color-pearl-white) / <alpha-value>)",
        mist: "rgb(var(--color-mist) / <alpha-value>)",
        charcoal: "rgb(var(--color-charcoal) / <alpha-value>)",
        line: "rgb(var(--color-line) / <alpha-value>)",
      },
      fontFamily: {
        heading: ["var(--font-cormorant)", "serif"],
        body: ["var(--font-dm-sans)", "sans-serif"],
      },
      boxShadow: {
        panel: "0 24px 64px rgba(0, 31, 63, 0.08)",
        hover: "0 28px 72px rgba(0, 31, 63, 0.12)",
      },
      maxWidth: {
        content: "1200px",
      },
      borderRadius: {
        ui: "12px",
      },
    },
  },
  plugins: [],
};
