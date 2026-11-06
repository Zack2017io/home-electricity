/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',

  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],

  theme: {
    extend: {
      colors: {
        primary: '#00293d',
        'deep-navy': '#0C4059',
        'electric-amber': '#F2994A',

        'structure-base': '#F9F6F0',
        'safety-white': '#FFFFFF',

        'surface-container-low': '#f6f3ed',
        'surface-container': '#f0eee8',
        'surface-container-highest': '#e5e2dc',

        outline: '#72787d',
        'outline-variant': '#c1c7cd',

        'on-surface': '#1c1c18',
        'on-surface-variant': '#41484d',

        background: '#fcf9f3',
        surface: '#fcf9f3',

        'iron-grey': '#333333',
      },

      borderRadius: {
        DEFAULT: '0.25rem',
        lg: '1rem',
        xl: '1.5rem',
        full: '9999px',
      },

      spacing: {
        'edge-margin': '32px',
        'container-max': '1280px',
        gutter: '24px',
        'section-padding-desktop': '120px',
      },

      fontFamily: {
        headline: ['Manrope'],
        body: ['Hanken Grotesk'],
        mono: ['JetBrains Mono'],
      },
    },
  },

  plugins: [],
}