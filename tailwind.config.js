/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  prefix: "",
  theme: {
    fontFamily: {
      sans: ['Raleway', 'sans-serif'],
      display: ['TT Chocolates', 'sans-serif'],
    },
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "#363636", // Dark gray from logo
          foreground: "#F5F5F5", // Light gray from logo
        },
        secondary: {
          DEFAULT: "#F5F5F5", // Light gray from logo
          foreground: "#363636", // Dark gray from logo
        },
        destructive: {
          DEFAULT: "#be2625",
          foreground: "#ffffff",
        },
        muted: {
          DEFAULT: "#F5F5F5",
          foreground: "#363636",
        },
        accent: {
          DEFAULT: "#8B4513", // Coffee brown accent
          foreground: "#F5F5F5",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        // Kasumba Coffee colors
        'kasumba-dark': '#363636',
        'kasumba-light': '#F5F5F5',
        'kasumba-brown': '#8B4513',
        'kasumba-cream': '#FDF5E6',
        'kasumba-gold': '#DAA520',
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      fontFamily: {
        raleway: ['Raleway', 'sans-serif'],
        ttchocolates: ['TT Chocolates', 'sans-serif'],
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}