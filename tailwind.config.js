/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          background: "#eeeeec",
          card: "#f9f8f6",
          button: "#739370",
          icon: "#496f54",
          text: "#2f3d34",
          muted: "#556354",
        },
        slate: {
          50: "#f7f7f5",
          100: "#ecefe8",
          200: "#d8ddd4",
          300: "#c2cabf",
          400: "#8b978c",
          500: "#697669",
          600: "#556354",
          700: "#414f42",
          800: "#2f3d34",
          900: "#243028",
        },
        sky: {
          50: "#f9f8f6",
          100: "#eef1eb",
          200: "#d9e1d4",
          300: "#bbcbba",
          400: "#97ae95",
          500: "#7f9b7d",
          600: "#739370",
          700: "#496f54",
          800: "#3d5a45",
          900: "#2d4635",
        },
        medical: {
          50: "#edf2ea",
          100: "#dde6d8",
          200: "#c8d7c3",
          300: "#abc39f",
          400: "#8daf84",
          500: "#739370",
          600: "#5f7f5d",
          700: "#496f54",
          800: "#3d5a45",
          900: "#2d4635",
        },
      },
      boxShadow: {
        soft: "0 10px 36px rgba(73, 111, 84, 0.14)",
      },
    },
  },
  plugins: [],
};
