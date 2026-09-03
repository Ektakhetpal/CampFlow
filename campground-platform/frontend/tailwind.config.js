/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Blossom Theme 🌸
        primary: '#6b3f6b',    // Deep purple
        secondary: '#d48395',   // Soft pink
        accent: '#f5c6d0',      // Light pink
        light: '#fdf5f7',       // Very light pink background
        dark: '#1e293b',        // Dark text
        white: '#ffffff',
        gray: '#94a3b8',
      },
      fontFamily: {
        'sans': ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 4px 20px rgba(107, 63, 107, 0.08)',
        'hover': '0 8px 30px rgba(107, 63, 107, 0.15)',
      },
      borderRadius: {
        'xl': '12px',
        '2xl': '16px',
      },
    },
  },
  plugins: [],
}