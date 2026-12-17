const defaultTheme = require("tailwindcss/defaultTheme");

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        // Apple devices get San Francisco; everyone else gets Inter.
        sans: ["-apple-system", "BlinkMacSystemFont", "Inter", ...defaultTheme.fontFamily.sans],
      },
      transitionTimingFunction: {
        spring: "cubic-bezier(0.34, 1.4, 0.64, 1)",
      },
      keyframes: {
        shimmer: { from: { backgroundPosition: "200% 0" }, to: { backgroundPosition: "-200% 0" } },
        rise: { from: { opacity: "0", transform: "translateY(14px) scale(0.98)" } },
        float: { "50%": { transform: "translateY(-8px)" } },
        fall: { to: { transform: "translate(-20px, 110vh)" } },
        drift: { from: { transform: "translateX(-28rem)" }, to: { transform: "translateX(100vw)" } },
        glow: { "50%": { transform: "scale(1.15)", opacity: "0.6" } },
        lightning: { "92%, 94%": { opacity: "0.6" }, "0%, 90%, 93%, 96%, 100%": { opacity: "0" } },
      },
      animation: {
        shimmer: "shimmer 1.6s linear infinite",
        // "backwards" leaves transform free for hover effects once the entrance ends.
        rise: "rise 0.6s cubic-bezier(0.22, 1, 0.36, 1) backwards",
        float: "float 5s ease-in-out infinite",
        fall: "fall 1s linear infinite",
        drift: "drift 50s linear infinite",
        glow: "glow 6s ease-in-out infinite",
        lightning: "lightning 9s linear infinite",
      },
    },
  },
  plugins: [],
};
