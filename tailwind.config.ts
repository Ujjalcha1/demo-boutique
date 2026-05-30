import type { Config } from "tailwindcss";
import animate from "tailwindcss-animate";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}"
  ],
  theme: {
    container: {
      center: true,
      padding: "1rem",
      screens: {
        "2xl": "1280px"
      }
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))"
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))"
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))"
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))"
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))"
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))"
        },
        boutique: {
          ivory: "#fffaf1",
          pearl: "#f7efe2",
          blush: "#e9b9ba",
          rose: "#bd7881",
          gold: "#c7a35b",
          champagne: "#edd9a3",
          ink: "#16120f",
          charcoal: "#27211d",
          sage: "#8d9887"
        }
      },
      fontFamily: {
        display: ["Playfair Display", "Cormorant Garamond", "Georgia", "serif"],
        cinzel: ["Cinzel", "serif"],
        sans: ["Manrope", "Inter", "system-ui", "sans-serif"]
      },
      boxShadow: {
        glow: "0 0 48px rgba(199, 163, 91, 0.28)",
        blush: "0 20px 70px rgba(189, 120, 129, 0.22)"
      },
      backgroundImage: {
        "boutique-radial": "radial-gradient(circle at top left, rgba(233,185,186,.42), transparent 34%), radial-gradient(circle at 80% 10%, rgba(199,163,91,.28), transparent 30%)"
      },
      keyframes: {
        shimmer: {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(100%)" }
        }
      },
      animation: {
        shimmer: "shimmer 2.4s infinite"
      }
    }
  },
  plugins: [animate]
};

export default config;
