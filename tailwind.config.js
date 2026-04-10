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
        navy: "#001F3F",
        "sky-blue": "#60A5FA",
        "royal-blue": "#1E3A8A",
        gold: "#D4AF37",
        "pearl-white": "#F8F9FA",
        beige: "#F5F5DC",
        charcoal: "#374151",
        teal: "#0F766E",
      },
      fontFamily: {
        heading: ["var(--font-playfair)", "serif"],
        body: ["var(--font-inter)", "sans-serif"],
      },
      boxShadow: {
        panel: "0 20px 60px rgba(0, 31, 63, 0.08)",
        glow: "0 10px 30px rgba(212, 175, 55, 0.16)",
      },
    },
  },
  plugins: [],
};
