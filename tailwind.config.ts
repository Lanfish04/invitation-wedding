import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Montserrat', 'sans-serif'],
        serif: ['Cormorant Garamond', 'serif'],
      },
      colors: {
        // Blush Noir Palette
        'blush': {
          light: '#F4E5E0',
          DEFAULT: '#E8D5D0',
          dark: '#8B7267',
        },
        'mocha': {
          DEFAULT: '#6B5A52',
          dark: '#1A1A1A',
        },
      },
    },
  },
  plugins: [],
};
export default config;
