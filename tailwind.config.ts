import type { Config } from "tailwindcss";
import tailwindcssAnimate from "tailwindcss-animate";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/ui/*.{ts,tsx}",
    "./@/components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        nunito: ["var(--font-nunito)"],
        supreme: ["var(--font-supreme)"],
      },
      colors: {
        primary: {
          // "50": "#F3E7FF",
          "50": "#00d3d9",
          "100": "#DAB3FF",
          "500": "#890BFF",
          "600": "#1F2937",
          // "600": "#004953",
          "700": "#002f34",
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          "500": "#E761F6",
          "600": "#00bfc5",
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        dark: {
          "100": "#000000",
          "200": "#1B1C1E",
          "600": "#151646",
        },
        grey: {
          "50": "#EAECEE",
          "55": "#E7E7E7",
          "60": "#D8D8FE",
          "100": "#F8F8F8",
          "110": "#E9EAEB",
          "120": "#F6F6F6",
          "200": "#929292",
          "300": "#616161",
          "400": "#424242",
          "500": "#131313",
          "550": "#25314C",
          "900": "#080808",
        },
        green: {
          "50": "#D1FAE5",
          "100": "#10B981",
        },
        yellow: {
          "50": "#FEF3C7",
          "100": "#F59E0B",
        },
        sidebar: {
          DEFAULT: "hsl(var(--sidebar-background))",
          foreground: "hsl(var(--sidebar-foreground))",
          primary: "hsl(var(--sidebar-primary))",
          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
          accent: "hsl(var(--sidebar-accent))",
          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
          border: "hsl(var(--sidebar-border))",
          ring: "hsl(var(--sidebar-ring))",
        },
        gradient:
          "linear-gradient(90deg, #890BFF 0%, #9B1AFD 14.29%, #AB26FB 28.57%, #B932FA 42.86%, #C63EF8 57.14%, #D24AF7 71.43%, #DD55F7 85.71%, #E761F6 100%)",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        chart: {
          "1": "hsl(var(--chart-1))",
          "2": "hsl(var(--chart-2))",
          "3": "hsl(var(--chart-3))",
          "4": "hsl(var(--chart-4))",
          "5": "hsl(var(--chart-5))",
        },
      },
      backgroundImage: {
        "custom-gradient":
          "linear-gradient(90deg, #890BFF 0%, #9B1AFD 14.29%, #AB26FB 28.57%, #B932FA 42.86%, #C63EF8 57.14%, #D24AF7 71.43%, #DD55F7 85.71%, #E761F6 100%)",
      },
      keyframes: {
        "slide-in": {
          "0%": {
            opacity: "0",
            transform: "translate(-50%, -50%) scale(0.9)",
          },
          "100%": {
            opacity: "1",
            transform: "translate(-50%, -50%) scale(1)",
          },
        },
        "accordion-down": {
          from: {
            height: "0",
          },
          to: {
            height: "var(--radix-accordion-content-height)",
          },
        },
        "accordion-up": {
          from: {
            height: "var(--radix-accordion-content-height)",
          },
          to: {
            height: "0",
          },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "slide-in": "slide-in 3s ease-out forwards",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
    },
  },
  plugins: [tailwindcssAnimate, require("tailwindcss-animate")],
};

export default config;
