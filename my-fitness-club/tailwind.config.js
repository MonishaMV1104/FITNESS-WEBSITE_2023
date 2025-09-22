module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        indigoPinkGradientStart: '#4b0082',
        indigoPinkGradientEnd: '#ff69b4',
        customFooterBg: '#818080',
        customButtonHover: '#e64a19',
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(to right, #4b0082, #ff69b4)',
        'services-gradient': 'linear-gradient(to bottom, #ea8cf7 , #58177b)',
      },
    },
  },
  plugins: [],
};
