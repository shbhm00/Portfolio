/** @type {import('tailwindcss').Config} */

/**
 * Tailwind CSS Configuration — Stark Architectural Craft
 *
 * Pure monochrome foundation (#FFFFFF / #09090B) with surgical International Orange
 * accent (#D93800 light / #FF5C1A dark). Every pair passes WCAG 2.1 AA/AAA.
 */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        canvas: 'rgb(var(--color-canvas) / <alpha-value>)',
        surface: {
          DEFAULT: 'rgb(var(--color-surface) / <alpha-value>)',
          elevated: 'rgb(var(--color-surface-elevated) / <alpha-value>)',
          subtle: 'rgb(var(--color-surface-subtle) / <alpha-value>)',
          light: '#ffffff',
          dark: '#09090b',
        },
        ink: {
          DEFAULT: 'rgb(var(--color-ink) / <alpha-value>)',
          secondary: 'rgb(var(--color-ink-secondary) / <alpha-value>)',
          muted: 'rgb(var(--color-ink-muted) / <alpha-value>)',
        },
        line: {
          DEFAULT: 'rgb(var(--color-border) / <alpha-value>)',
          strong: 'rgb(var(--color-border-strong) / <alpha-value>)',
        },
        // Surgical International Orange Accent (used sparingly < 5% of UI)
        signal: {
          DEFAULT: 'rgb(var(--color-signal) / <alpha-value>)',
          soft: 'rgb(var(--color-signal-soft) / <alpha-value>)',
        },
        // Primary mapped to high-contrast orange scale for semantic accents & links
        primary: {
          50: '#fff4ed',
          100: '#ffe6d5',
          200: '#feccaa',
          300: '#fda974',
          400: '#ff7842',
          500: '#ff5c1a',
          600: '#d93800',
          700: '#b82f00',
          800: '#942706',
          900: '#78220c',
          950: '#410e03',
        },
        accent: {
          50: '#fafafa',
          100: '#f4f4f5',
          200: '#e4e4e7',
          300: '#d4d4d8',
          400: '#a1a1aa',
          500: '#71717a',
          600: '#52525b',
          700: '#3f3f46',
          800: '#27272a',
          900: '#18181b',
          950: '#09090b',
        },
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      animation: {
        'fade-in': 'fadeIn 0.4s ease-out forwards',
        'fade-up': 'fadeUp 0.45s ease-out forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
      },
      boxShadow: {
        'soft-sm': '0 1px 2px rgba(9, 9, 11, 0.04)',
        soft: '0 4px 16px -4px rgba(9, 9, 11, 0.08)',
        'soft-lg': '0 16px 40px -12px rgba(9, 9, 11, 0.16)',
        'soft-xl': '0 24px 64px -16px rgba(9, 9, 11, 0.28)',
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
};
