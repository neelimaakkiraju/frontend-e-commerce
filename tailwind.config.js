/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./public/index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Soft aqua brand scale, with a periwinkle accent.
        brand: {
          50: "#EFFAFB", 100: "#D7F2F4", 200: "#AFE4E8", 300: "#7FD1D7", 400: "#4DBAC3",
          500: "#2AA3AE", 600: "#1F8A95", 700: "#1A6F78", 800: "#195A62", 900: "#174A51",
        },
        accent: {
          50: "#F2F5FE", 100: "#E2E9FC", 200: "#C8D5F9", 300: "#A1B8F3", 400: "#7A97EA",
          500: "#5D7BDE", 600: "#4B62CF", 700: "#3F50B3", 800: "#364491", 900: "#303C73",
        },
        ink: { DEFAULT: "#0F1E24", soft: "#41545C", mute: "#71838A" },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
        display: ['"Plus Jakarta Sans"', "Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 1px 2px rgba(15,30,36,.04), 0 8px 24px -12px rgba(15,30,36,.12)",
        lift: "0 2px 4px rgba(15,30,36,.04), 0 22px 40px -18px rgba(31,138,149,.35)",
      },
      keyframes: {
        "fade-in": { "0%": { opacity: 0 }, "100%": { opacity: 1 } },
        "fade-in-up": {
          "0%": { opacity: 0, transform: "translateY(12px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0) rotate(var(--r, 0deg))" },
          "50%": { transform: "translateY(-10px) rotate(var(--r, 0deg))" },
        },
        drift: {
          "0%": { transform: "translate(0,0) scale(1)" },
          "100%": { transform: "translate(40px,30px) scale(1.12)" },
        },
        shimmer: { "100%": { transform: "translateX(100%)" } },
      },
      animation: {
        "fade-in": "fade-in 0.3s ease-out",
        "fade-in-up": "fade-in-up 0.5s cubic-bezier(.2,.7,.2,1) both",
        float: "float 6s ease-in-out infinite",
        drift: "drift 18s ease-in-out infinite alternate",
      },
    },
  },
  plugins: [],
};
