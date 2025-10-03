/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        border: "hsl(240, 6%, 20%)",
        input: "hsl(240, 6%, 20%)",
        ring: "hsl(262, 83%, 58%)",
        background: "hsl(240, 10%, 4%)",
        foreground: "hsl(0, 0%, 98%)",
        primary: {
          DEFAULT: "hsl(262, 83%, 58%)",
          foreground: "hsl(0, 0%, 98%)",
        },
        secondary: {
          DEFAULT: "hsl(240, 8%, 10%)",
          foreground: "hsl(0, 0%, 98%)",
        },
        destructive: {
          DEFAULT: "hsl(0, 84%, 60%)",
          foreground: "hsl(0, 0%, 98%)",
        },
        muted: {
          DEFAULT: "hsl(240, 8%, 10%)",
          foreground: "hsl(240, 5%, 64%)",
        },
        accent: {
          DEFAULT: "hsl(182, 100%, 42%)",
          foreground: "hsl(0, 0%, 98%)",
        },
        popover: {
          DEFAULT: "hsl(240, 8%, 10%)",
          foreground: "hsl(0, 0%, 98%)",
        },
        card: {
          DEFAULT: "hsl(240, 8%, 10%)",
          foreground: "hsl(0, 0%, 98%)",
        },
      },
      borderRadius: {
        lg: "16px",
        md: "10px",
        sm: "6px",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      boxShadow: {
        'card': '0 8px 24px hsla(240, 10%, 4%, 0.24)',
        'card-hover': '0 12px 32px hsla(240, 10%, 4%, 0.32)',
        'glow': '0 0 40px hsla(262, 83%, 58%, 0.3)',
      },
      animation: {
        'fade-in': 'fadeIn 0.25s ease-out',
        'slide-in': 'slideIn 0.25s ease-out',
        'glow-pulse': 'glowPulse 2s ease-in-out infinite alternate',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideIn: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        glowPulse: {
          '0%': { boxShadow: '0 0 20px hsla(262, 83%, 58%, 0.3)' },
          '100%': { boxShadow: '0 0 40px hsla(262, 83%, 58%, 0.6)' },
        },
      },
    },
  },
  plugins: [],
}