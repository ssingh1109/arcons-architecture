/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        sand: {
          50: '#FAF9F6',
          100: '#F5F2EB',
          200: '#EAE4D9',
          300: '#DBD2C3',
          400: '#C4B7A2',
          500: '#A6967E',
          600: '#82745E',
          700: '#5F5545',
          800: '#3E372E',
          900: '#231F1A',
          950: '#14120F',
        },
        clay: {
          light: '#D38A6C',
          DEFAULT: '#B45A38',
          dark: '#873F24',
        },
        charcoal: {
          DEFAULT: '#181715',
          light: '#2B2925',
          muted: '#5A564F',
        }
      },
      fontFamily: {
        serif: ['var(--font-cormorant)', 'Playfair Display', 'Georgia', 'serif'],
        sans: ['var(--font-inter)', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      letterSpacing: {
        'architectural': '0.22em',
        'subtle': '0.08em',
      },
    },
  },
  plugins: [],
}
