const { join } = require('path');

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [join(__dirname, 'src/**/!(*.stories|*.spec).{ts,html}')],
  theme: {
    extend: {
      fontFamily: {
        primary: 'var(--font-primary)',
        secondary: 'var(--font-secondary)',
      },
      colors: {
        text: '#3E3558',
      },
      backgroundImage: {
        'rainbow-gradient': `linear-gradient(
          90deg,
          #ff9393 0%,
          #ffc07d 18%,
          #ffde6a 36%,
          #92f6a3 53%,
          #8cfbda 68%,
          #8ccbfd 85%,
          #cbb8ff 100%
        )`,
      },
    },
  },
  plugins: [],
};
