/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic':
          'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
      colors: {
        'custom-darkBlack': "#242323",
        'custom-gray': '#8E8E8E',
        'custom-lightGray': '#D9D9D9',
        'custom-darkGray': '#7A7A7A',
        'custom-yellow': "#EBD96B",
        'custom-black': "#191919",
        'custom-darksGray': "#7F7F7F",
        'custom-darkGrayA': "#797979",
        'custom-lightGrayA': "#D9D9D9"

      }
      // fill: linear-gradient(91deg, #BCEAE1 0%, #F4DFA8 100%);

    },
  },
  plugins: [],
}
