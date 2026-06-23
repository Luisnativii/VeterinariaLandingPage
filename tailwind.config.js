/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#eef5ff",
          100: "#dceaff",
          500: "#2d6ee8",
          600: "#2058c3",
          700: "#1c469c"
        },
        secondary: {
          50: "#fbf8ef",
          100: "#f5edcf",
          500: "#b99b50",
          600: "#9e813d"
        },
        accent: {
          100: "#dcf7e4",
          400: "#53d67d",
          500: "#22c55e",
          600: "#16a34a",
          700: "#15803d"
        },
        background: {
          50: "#fbfcfe",
          100: "#f4f6f9",
          200: "#e8edf3",
          300: "#d8e0ea"
        },
        foreground: {
          300: "#b8bec7",
          400: "#8d96a3",
          500: "#697382",
          600: "#4f5967",
          700: "#394251",
          800: "#242b36",
          950: "#111722"
        }
      },
      fontFamily: {
        body: ["Inter", "system-ui", "sans-serif"],
        heading: ["Playfair Display", "Georgia", "serif"]
      },
      boxShadow: {
        soft: "0 18px 60px rgba(17, 23, 34, 0.08)"
      },
      keyframes: {
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" }
        }
      },
      animation: {
        "fade-in-up": "fadeInUp .7s ease forwards",
        float: "float 3s ease-in-out infinite"
      }
    }
  },
  plugins: []
};
