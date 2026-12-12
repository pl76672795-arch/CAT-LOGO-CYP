/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        emeraldObsidian: {
          950: '#040E0A',
          900: '#071711',
          800: '#0D241B',
          700: '#143528',
        },
        goldGlow: '#E8CB8B',
        goldRich: '#C89B3C',
        waGreen: '#25D366',
        waHover: '#1EBE5D',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        goldGlow: '0 0 40px -10px rgba(232, 203, 139, 0.38)',
        waGlow: '0 10px 28px -8px rgba(37, 211, 102, 0.6)',
      },
    },
  },
  plugins: [],
};
