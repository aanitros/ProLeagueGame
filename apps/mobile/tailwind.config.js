module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./App.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#9333ea',
          dark: '#7e22ce',
        },
        secondary: '#3b82f6',
        accent: '#f59e0b',
        success: '#10b981',
        danger: '#f87171',
        warning: '#fbbf24',
        info: '#3b82f6',
        dark: '#1a1a2e',
        darker: '#0f172a',
        light: '#f3f4f6',
        lighter: '#ffffff',
      },
      fontFamily: {
        sans: ['Rajdhani', 'sans-serif'],
        mono: ['Space Mono', 'monospace'],
      },
    },
  },
  plugins: [],
}
