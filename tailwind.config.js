/** @type {import('tailwindcss').Config} */
import tailwindcssAnimate from "tailwindcss-animate";

/** @type {import('tailwindcss').Config} */
const config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",

    // Or if using `src` directory:
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      screens: {
        1440: "1440px",
      },
      colors: {
        background: "#fcfcfc",
        foreground: "#202020",
        "grey-100": "#e8e8e8",
        "grey-200": "#868686",
        "wh-bg-nav": "#dedede33",
        "bk-bg-nav": "#fcfcfc1a",
      },
      backgroundImage: {
        modernMonitoringBg:
          "linear-gradient(90deg, #3A23ED -25.94%, #BF5198 51.69%, #FFA231 130.92%)",
      },
      fontFamily: {
        "chakra-petch": ["Chakra Petch", "sans-serif"],
        "britti-sans": ["Britti Sans", "sans-serif"],
      },
      animation: {
        blink: "blink 1s infinite",
        fadeInOut: "fadeInOut 1.5s forwards",
        fadeInText: "fadeInText 1s forwards",
      },
      keyframes: {
        blink: {
          "0%, 50%, 100%": { opacity: "0" },
          "25%, 75%": { opacity: "1" },
        },
        fadeInOut: {
          "0%": { opacity: "0" },
          "50%": { opacity: "1" },
          "100%": { opacity: "0" },
        },
        fadeInText: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
    },
  },
  plugins: [tailwindcssAnimate],
};

export default config;
