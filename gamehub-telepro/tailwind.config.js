import { nextui } from "@nextui-org/react";

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{ts,tsx}",
    "./node_modules/@nextui-org/theme/dist/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#00F0FF",
        secondary: "#8B5CF6",
        success: "#00FF41",
        danger: "#FF006E",
        warning: "#FF6B00",
      },
      borderRadius: {
        card: "16px",
        button: "12px",
      },
      fontFamily: {
        heading: ["Space Grotesk", "system-ui", "sans-serif"],
        body: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  darkMode: "class",
  plugins: [
    nextui({
      defaultTheme: "dark",
      themes: {
        dark: {
          colors: {
            primary: "#00F0FF",
            secondary: "#8B5CF6",
            success: "#00FF41",
            danger: "#FF006E",
            warning: "#FF6B00",
          },
        },
      },
    }),
  ],
};
