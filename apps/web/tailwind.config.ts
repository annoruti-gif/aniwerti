import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'aniwerti': {
          'bg': '#100B18',
          'card': '#1A1228',
          'accent': '#7C3AED',
          'accent-hover': '#9333EA',
          'text': '#FFFFFF',
          'text-secondary': '#A9A1B8',
        },
      },
    },
  },
  plugins: [],
}
export default config