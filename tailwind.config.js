/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [require("daisyui")],
  daisyui: {
    themes: [
      {
        orientapsi: {
          "primary": "#4A90E2",
          "primary-content": "#ffffff",
          "secondary": "#667eea",
          "secondary-content": "#ffffff",
          "accent": "#9013FE",
          "accent-content": "#ffffff",
          "neutral": "#2C3E50",
          "neutral-content": "#ffffff",
          "base-100": "#ffffff",
          "base-200": "#F8F9FA",
          "base-300": "#E9ECEF",
          "base-content": "#2C3E50",
          "info": "#4A90E2",
          "info-content": "#ffffff",
          "success": "#28A745",
          "success-content": "#ffffff",
          "warning": "#FFC107",
          "warning-content": "#2C3E50",
          "error": "#DC3545",
          "error-content": "#ffffff",
        },
      },
      "light",
      "dark",
    ],
    defaultTheme: "orientapsi",
  },
}
