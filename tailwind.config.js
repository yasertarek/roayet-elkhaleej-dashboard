/** @type {import('tailwindcss').Config} */
import typography from "@tailwindcss/typography"
export default {
  content: [
    "./components/**/*.{js,vue,ts}",
    "./layouts/**/*.vue",
    "./pages/**/*.vue",
    "./plugins/**/*.{js,ts}",
    "./app.vue",
    "./error.vue",
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1rem",
        sm: "1rem",
        lg: "2rem",
        xl: "3rem",
        "2xl": "4rem",
      },
    },
    extend: {
      gridTemplateColumns: {
        blogMans: 'repeat(auto-fill, minmax(120px, 1fr))'
      },
      boxShadow: {
        'service': '10px 2px 8px rgba(0, 0, 0, 0.05)',
        'service-rev': '-10px 2px 8px rgba(0, 0, 0, 0.05)',
      },
      colors: {
        green: '#00B69B',
        red: '#d64141',
        yellow: {
          DEFAULT: '#FDCC0D',
          50: '#fffae6',
          100: '#feefb3',
          200: '#fee481',
          300: '#feda4e',
          400: '#fdcf1b',
          500: '#e4b602',
          600: '#b18d01',
          700: '#7e6501',
          800: '#4c3d01',
          900: '#191400',
        },
        error: {
          DEFAULT: '#C13457',
          50: "#faebef",
          100: "#efc3ce",
          200: "#e49bad",
          300: "#d9728c",
          400: "#ce4a6b",
          500: "#b53151",
          600: "#8d263f",
          700: "#641b2d",
          800: "#3c101b",
          900: "#140509",

        },
        primary: {
          DEFAULT: "#0069CB",

          50: "#E7F2FF",
          100: "#BFDEFF",
          200: "#96C9FF",
          300: "#6DB4FF",
          400: "#449FFF",
          500: "#1C8AFF",
          600: "#006FCC",
          700: "#005499",
          800: "#003966",
          900: "#001E33",
          950: "#00111A"
        },
        white: "#fff",
        black: "#202224",
        grey: {
          DEFAULT: "#D8D8D8",
          100: "#ffffff",
          200: "#FCFDFD",
          300: "#F5F6FA",
          400: "#f0f0f0",
          500: "#d9d9d9",
          600: "#bfbfbf",
          700: "#8c8c8c",
          800: "#595959",
          900: "#434343",
          925: "#262626",
          950: "#1f1f1f",
          975: "#141414",
          999: "#000000",
        },
        bgColor: "#f9fafb"
      },
      backgroundImage: {
        "hero-pattern":
          "linear-gradient(189deg, rgba(0, 101, 198, 0.2), #003160)",
        "wa-pattern":
          "linear-gradient(90deg, rgb(7, 94, 84), rgb(37, 211, 102))",
        "sec-pattern":
          "linear-gradient(173deg, transparent 4%, rgba(255, 255, 255, 0.9) 10%, white 22%)",
        "featsPattern":
          "linear-gradient(to bottom, rgba(0, 105, 203, 0.8), rgba(0, 40, 70, 0.8)), url(/imgs/feat-bg.webp)",
        "cta-fixed-btn":
          "linear-gradient(to bottom, #4DA9FF, #0077E6)",
        "servicesHeadPat":
          "linear-gradient(to bottom, rgba(229, 243, 255, 0.5) 70%, #B3DAFF)",
        "servicesHeadDec":
          "linear-gradient(35deg, #E5F3FF, #1A90FF)",
        "serPattern":
          "linear-gradient(155deg, transparent 20%, rgb(0 92 179 / 85%), rgb(0 40 77 / 85%))",
        "adminPattern":
          "linear-gradient(to top, transparent 50%, rgb(0 92 179) 20%, rgb(0 40 77))",


      },
      fontFamily: {
        sans: ["Almarai", "serif"],
      },
      keyframes: {
        wiggle: {
          '10%, 90%': {
            transform: 'translate3d(-1px, -1px, 0)'
          },
          '20%, 80%': {
            transform: 'translate3d(2px, -2px, 0)'
          },
          '30%, 50%, 70%': {
            transform: 'translate3d(-3px, -1px, 0)'
          },
          '40%, 60%': {
            transform: 'translate3d(3px, 1px, 0)'
          },
        },
        deco: {
          '10%, 90%': {
            transform: 'translate(50%, -50%)'
          },
          '20%, 80%': {
            transform: 'translate(45%, -45%)'
          },
          '30%, 50%, 70%': {
            transform: 'translate(55%, -55%)'
          },
          '40%, 60%': {
            transform: 'translate(50%, -50%)'
          },
        },
        fadeDownShow: {
          'from': {
            opacity: 0,
            transform: 'translateY(-25%)'
          },
          'to': {
            opacity: 1,
            transform: 'translateY(0)'
          },
        },
        fadeDownHide: {
          'from': {
            opacity: 1,
            transform: 'translateY(0)'
          },
          'to': {
            opacity: 0,
            transform: 'translateY(-25%)'
          },
        },
        progressTail: {
          '0%': { transform: 'translateX(-100%) skewX(-30deg)' },
          '100%': { transform: 'translateX(200%) skewX(-30deg)' },
        },
        gradient: {
          '0%': {
            'background-position': '0% 50%'
          },
          '50%': {
            'background-position': '100% 50%'
          },
          '100%': {
            'background-position': '0% 50%'
          },
        },
        translatePing: {
          '0%': { 'transform': 'translateX(50%)' },
          '50%': { 'transform': 'translateX(-150%)' },
          '100%': { 'transform': 'translateX(50%)' },
        }
      },
      animation: {
        wiggle: 'wiggle 1s ease-in-out infinite',
        deco: 'deco 10s ease-in-out infinite',
        fadeDownShow: 'fadeDownShow 0.25s ease-in',
        fadeDownHide: 'fadeDownHide 0.25s ease-in',
        progressTail: 'progressTail 1.5s infinite linear',
        translatePing: 'translatePing 2s ease-in-out infinite',
        gradient: 'gradient 5s ease infinite'

      }
    },
  },
  plugins: [
    typography
  ],
};
