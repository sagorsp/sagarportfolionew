/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}", "./public/index.html"],
  theme: {
    extend: {
      colors: {
        neon: {
          cyan: "#00f5ff",
          purple: "#b347ff",
          pink: "#ff2d9b",
        },
        dark: {
          DEFAULT: "#020408",
          card: "#080f1a",
          surface: "#0d1b2e",
          border: "rgba(0,245,255,0.1)",
        },
      },
      fontFamily: {
        orb: ["Orbitron", "sans-serif"],
        raj: ["Rajdhani", "sans-serif"],
        mono: ["Space Mono", "monospace"],
      },
      animation: {
        "float": "float 8s ease-in-out infinite",
        "float-delay": "float 8s ease-in-out infinite -4s",
        "marquee": "marquee 22s linear infinite",
        "pulse-dot": "pulseDot 1.5s infinite",
        "shimmer": "shimmer 3s linear infinite",
        "bounce-slow": "bounceSlow 2s infinite",
        "fade-up": "fadeUp 0.8s ease both",
        "blink": "blink 0.7s infinite",
        "spin-slow": "spin 8s linear infinite",
      },
      keyframes: {
        float: {
          "0%,100%": { transform: "translateY(0) scale(1)" },
          "50%": { transform: "translateY(-40px) scale(1.05)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        pulseDot: {
          "0%,100%": { transform: "scale(1)", opacity: "1" },
          "50%": { transform: "scale(1.5)", opacity: "0.5" },
        },
        shimmer: {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(200%)" },
        },
        bounceSlow: {
          "0%,100%": { transform: "translateX(-50%) translateY(0)" },
          "50%": { transform: "translateX(-50%) translateY(8px)" },
        },
        fadeUp: {
          from: { opacity: "0", transform: "translateY(30px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        blink: {
          "0%,100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
      },
      backgroundImage: {
        "grid-pattern":
          "linear-gradient(rgba(0,245,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,245,255,0.04) 1px, transparent 1px)",
        "grad-cyan-purple": "linear-gradient(135deg, #00f5ff, #b347ff)",
        "grad-full": "linear-gradient(135deg, #00f5ff 0%, #b347ff 50%, #ff2d9b 100%)",
        "grad-card": "linear-gradient(135deg, rgba(0,245,255,0.05), rgba(179,71,255,0.05))",
      },
      backgroundSize: {
        "grid": "60px 60px",
      },
    },
  },
  plugins: [require("daisyui")],
  daisyui: {
    themes: [
      {
        sagor: {
          primary: "#00f5ff",
          "primary-content": "#000000",
          secondary: "#b347ff",
          "secondary-content": "#ffffff",
          accent: "#ff2d9b",
          "accent-content": "#ffffff",
          neutral: "#0d1b2e",
          "neutral-content": "#e8f4ff",
          "base-100": "#020408",
          "base-200": "#080f1a",
          "base-300": "#0d1b2e",
          "base-content": "#e8f4ff",
          info: "#00f5ff",
          success: "#00c896",
          warning: "#ffaa00",
          error: "#ff2d9b",
        },
      },
    ],
    darkTheme: "sagor",
  },
};
