/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Design system — cinematic dark palette
        bg: {
          base: "#080808",
          section: "#0d0d11",
          card: "#111318",
          elevated: "#16181f",
        },
        accent: {
          purple: "#7B5CF6",
          "purple-light": "#9d7cff",
          "purple-dim": "#4a2d9e",
          blue: "#3B82F6",
          "blue-light": "#60a5fa",
        },
        text: {
          primary: "#F8F8F8",
          secondary: "#9CA3AF",
          muted: "#4B5563",
        },
        border: {
          subtle: "#1e2028",
          glow: "#7B5CF620",
        },
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        display: ["Playfair Display", "Georgia", "serif"],
      },
      fontSize: {
        "display-xl": ["clamp(3rem, 8vw, 6rem)", { lineHeight: "1.05" }],
        "display-lg": ["clamp(2rem, 5vw, 3.5rem)", { lineHeight: "1.1" }],
        "display-md": ["clamp(1.5rem, 3vw, 2.25rem)", { lineHeight: "1.2" }],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic": "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
        "hero-glow": "radial-gradient(ellipse 80% 60% at 60% 40%, rgba(123,92,246,0.15) 0%, transparent 70%)",
        "section-glow": "radial-gradient(ellipse 60% 40% at 50% 0%, rgba(59,130,246,0.08) 0%, transparent 70%)",
      },
      boxShadow: {
        "glow-purple": "0 0 30px rgba(123, 92, 246, 0.3)",
        "glow-purple-sm": "0 0 15px rgba(123, 92, 246, 0.2)",
        "glow-blue": "0 0 30px rgba(59, 130, 246, 0.25)",
        "card": "0 4px 32px rgba(0,0,0,0.6)",
        "card-hover": "0 8px 48px rgba(0,0,0,0.8), 0 0 20px rgba(123,92,246,0.15)",
      },
      animation: {
        "gradient-shift": "gradient-shift 6s ease infinite",
        "float": "float 6s ease-in-out infinite",
        "pulse-glow": "pulse-glow 3s ease-in-out infinite",
        "streak": "streak 4s linear infinite",
        "scan": "scan 8s linear infinite",
      },
      keyframes: {
        "gradient-shift": {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        "float": {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        "pulse-glow": {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "1" },
        },
        "streak": {
          "0%": { transform: "translateX(-100%) translateY(100%) rotate(-45deg)", opacity: "0" },
          "20%": { opacity: "1" },
          "80%": { opacity: "1" },
          "100%": { transform: "translateX(200%) translateY(-200%) rotate(-45deg)", opacity: "0" },
        },
        "scan": {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100vh)" },
        },
      },
      backdropBlur: {
        xs: "2px",
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.5rem",
      },
    },
  },
  plugins: [],
};
