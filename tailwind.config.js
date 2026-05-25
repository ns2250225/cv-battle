/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
      padding: "2rem",
    },
    extend: {
      colors: {
        neo: {
          bg: "#fdf8f5", // Cream background
          pink: "#ff66a3",
          yellow: "#ffde59",
          blue: "#4db8ff",
          green: "#00cc99",
          black: "#111111",
          gray: "#e0dcd9",
        }
      },
      fontFamily: {
        sans: ['"Inter"', 'ui-sans-serif', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"Space Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
        pixel: ['"Press Start 2P"', 'monospace'], // Fallback if we add a pixel font
      },
      boxShadow: {
        'brutal': '4px 4px 0px 0px rgba(17, 17, 17, 1)',
        'brutal-lg': '8px 8px 0px 0px rgba(17, 17, 17, 1)',
        'brutal-sm': '2px 2px 0px 0px rgba(17, 17, 17, 1)',
      },
      borderWidth: {
        '3': '3px',
      }
    },
  },
  plugins: [],
};
