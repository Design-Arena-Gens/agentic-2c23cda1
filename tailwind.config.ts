import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Poppins'", "var(--font-sans)"]
      },
      colors: {
        brand: {
          primary: "#5B4BFF",
          secondary: "#00D1FF",
          accent: "#FF8A5B"
        }
      },
      backgroundImage: {
        "glass-gradient": "linear-gradient(135deg, rgba(91,75,255,0.12), rgba(0,209,255,0.18))",
        "smoke-layer": "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.35), transparent 60%), radial-gradient(circle at 80% 0%, rgba(91,75,255,0.35), transparent 55%)",
        "prism": "linear-gradient(120deg, rgba(91,75,255,0.4), rgba(255,138,91,0.3), rgba(0,209,255,0.4))"
      },
      boxShadow: {
        glass: "0 25px 80px -30px rgba(91, 75, 255, 0.7)",
        glow: "0 0 30px rgba(0, 209, 255, 0.6)"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" }
        },
        shimmer: {
          "0%": { backgroundPosition: "0% 50%" },
          "100%": { backgroundPosition: "100% 50%" }
        },
        smoke: {
          "0%": { transform: "translate3d(0,0,0) scale(1)" },
          "50%": { transform: "translate3d(10px,-12px,0) scale(1.05)" },
          "100%": { transform: "translate3d(-10px,-20px,0) scale(1)" }
        }
      },
      animation: {
        float: "float 8s ease-in-out infinite",
        shimmer: "shimmer 6s linear infinite",
        smoke: "smoke 18s ease-in-out infinite"
      }
    }
  },
  plugins: []
};

export default config;
