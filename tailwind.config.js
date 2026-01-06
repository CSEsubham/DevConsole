// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  // 1. Tell Tailwind where your components are located
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}', // Searches the entire 'app' directory
    './pages/**/*.{js,ts,jsx,tsx,mdx}', // Standard pages directory
    './components/**/*.{js,ts,jsx,tsx,mdx}', // Standard components directory
  ],
  // 2. Enable dark mode via CSS classes (what we are using)
  darkMode: 'class', 
  theme: {
    extend: {
      // 3. Define custom animations (like the Ticker/Marquee)
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-100%)' },
        },
      },
      animation: {
        marquee: 'marquee 40s linear infinite', // Ticker animation speed
      },
    },
  },
  plugins: [],
};