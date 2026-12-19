/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./public/index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Soft aqua brand scale, with a periwinkle accent.
        brand: {
          50: "#FFF6F1", 100: "#FFE9DD", 200: "#FFD3BC", 300: "#FDB591", 400: "#F8946A",
          500: "#EE7A4F", 600: "#D5643C", 700: "#B04F31", 800: "#8C412B", 900: "#6F3626",
        },
        accent: {
          50: "#FFF4F7", 100: "#FFE4EC", 200: "#FDC9D8", 300: "#F9A6BE", 400: "#F283A3",
          500: "#E5698C", 600: "#CC5276", 700: "#A9435F", 800: "#364491", 900: "#303C73",
        },
        ink: { DEFAULT: "#161A22", soft: "#41545C", mute: "#71838A" },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
        display: ['"Plus Jakarta Sans"', "Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 1px 2px rgba(22,26,34,.04), 0 8px 24px -12px rgba(22,26,34,.12)",
        lift: "0 2px 4px rgba(22,26,34,.04), 0 22px 40px -18px rgba(213,100,60,.35)",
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
