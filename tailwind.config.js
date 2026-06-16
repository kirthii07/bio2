/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        biovolt: {
          bg: "#020617",
          card: "#0F172A",
          border: "rgba(15, 23, 42, 0.8)",
          panel: "rgba(15, 23, 42, 0.95)",
          glass: "rgba(15, 23, 42, 0.6)",
        },
        neon: {
          green: "#00FF9D",
          cyan: "#00E5FF",
          yellow: "#FFC107",
          red: "#FF4D4D",
        }
      },
      boxShadow: {
        'glow-green': '0 0 10px rgba(0, 255, 157, 0.3), 0 0 20px rgba(0, 255, 157, 0.1)',
        'glow-cyan': '0 0 10px rgba(0, 229, 255, 0.3), 0 0 20px rgba(0, 229, 255, 0.1)',
        'glow-yellow': '0 0 10px rgba(255, 193, 7, 0.3), 0 0 20px rgba(255, 193, 7, 0.1)',
        'glow-red': '0 0 10px rgba(255, 77, 77, 0.3), 0 0 20px rgba(255, 77, 77, 0.1)',
        'inner-glow': 'inset 0 0 15px rgba(0, 229, 255, 0.1)',
      },
      fontFamily: {
        mono: ['Space Mono', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
        sans: ['Outfit', 'Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'pulse-fast': 'pulse 1.5s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin 12s linear infinite',
        'scanline': 'scanline 8s linear infinite',
        'matrix': 'matrix 20s linear infinite',
      },
      keyframes: {
        scanline: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        }
      }
    },
  },
  plugins: [],
}
