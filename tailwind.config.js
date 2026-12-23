/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        electric: '#2455F5',
        vibrant: '#FF7138',
        sunshine: '#FFD84D',
        lavender: '#A78BFA',
        cyanpop: '#55DDF5',
        offwhite: '#F4F5F7',
        charcoal: '#171923',
      },
      fontFamily: {
        display: ['"Syne"', '"Space Grotesk"', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        brutal: '6px 6px 0px 0px #171923',
        'brutal-sm': '4px 4px 0px 0px #171923',
        'brutal-lg': '10px 10px 0px 0px #171923',
        'brutal-blue': '6px 6px 0px 0px #2455F5',
        'brutal-orange': '6px 6px 0px 0px #FF7138',
        soft: '0 20px 60px -15px rgba(23, 25, 35, 0.12)',
      },
      animation: {
        'float-slow': 'float 6s ease-in-out infinite',
        'spin-slow': 'spin 18s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
      },
    },
  },
  plugins: [],
};
