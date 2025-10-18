/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{js,jsx,ts,tsx}', './.storybook/**/*.{js,jsx,ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Animalia Design System - Neutral Colors (CSS Variables)
        neutral: {
          light: {
            0: 'var(--color-neutral-light-0)',
            5: 'var(--color-neutral-light-5)',
            10: 'var(--color-neutral-light-10)',
            20: 'var(--color-neutral-light-20)',
            30: 'var(--color-neutral-light-30)',
          },
          mid: {
            40: 'var(--color-neutral-mid-40)',
            60: 'var(--color-neutral-mid-60)',
          },
          dark: {
            70: 'var(--color-neutral-dark-70)',
            80: 'var(--color-neutral-dark-80)',
            90: 'var(--color-neutral-dark-90)',
            95: 'var(--color-neutral-dark-95)',
          },
        },
        // Animalia Design System - Brand Colors (Complete Scales)
        brand: {
          // Legacy single-digit aliases
          1: 'var(--color-brand-1)',
          2: 'var(--color-brand-2)',
          3: 'var(--color-brand-3)',
          // Brand 01 - Purple (Full Scale)
          '01': {
            darkest: 'var(--color-brand-01-darkest)',
            darker: 'var(--color-brand-01-darker)',
            dark: 'var(--color-brand-01-dark)',
            base: 'var(--color-brand-01-base)',
            light: 'var(--color-brand-01-light)',
            lighter: 'var(--color-brand-01-lighter)',
            lightest: 'var(--color-brand-01-lightest)',
          },
          // Brand 02 - Blue (Full Scale)
          '02': {
            darkest: 'var(--color-brand-02-darkest)',
            darker: 'var(--color-brand-02-darker)',
            dark: 'var(--color-brand-02-dark)',
            base: 'var(--color-brand-02-base)',
            light: 'var(--color-brand-02-light)',
            lighter: 'var(--color-brand-02-lighter)',
            lightest: 'var(--color-brand-02-lightest)',
          },
        },
        // Animalia Design System - Action Colors (CSS Variables)
        action: {
          default: 'var(--color-action-default)',
          hover: 'var(--color-action-hover)',
          pressed: 'var(--color-action-pressed)',
          focus: 'var(--color-action-focus)',
          disabled: 'var(--color-action-disabled)',
        },
        // Animalia Design System - Feedback Colors (CSS Variables)
        feedback: {
          positive: {
            lightest: 'var(--color-feedback-positive-lightest)',
            lighter: 'var(--color-feedback-positive-lighter)',
            light: 'var(--color-feedback-positive-light)',
            base: 'var(--color-feedback-positive-base)',
            dark: 'var(--color-feedback-positive-dark)',
            darker: 'var(--color-feedback-positive-darker)',
            darkest: 'var(--color-feedback-positive-darkest)',
          },
          negative: {
            lightest: 'var(--color-feedback-negative-lightest)',
            lighter: 'var(--color-feedback-negative-lighter)',
            light: 'var(--color-feedback-negative-light)',
            base: 'var(--color-feedback-negative-base)',
            dark: 'var(--color-feedback-negative-dark)',
            darker: 'var(--color-feedback-negative-darker)',
            darkest: 'var(--color-feedback-negative-darkest)',
          },
          warning: {
            lightest: 'var(--color-feedback-warning-lightest)',
            lighter: 'var(--color-feedback-warning-lighter)',
            light: 'var(--color-feedback-warning-light)',
            base: 'var(--color-feedback-warning-base)',
            dark: 'var(--color-feedback-warning-dark)',
            darker: 'var(--color-feedback-warning-darker)',
            darkest: 'var(--color-feedback-warning-darkest)',
          },
          info: {
            lightest: 'var(--color-feedback-info-lightest)',
            lighter: 'var(--color-feedback-info-lighter)',
            light: 'var(--color-feedback-info-light)',
            base: 'var(--color-feedback-info-base)',
            dark: 'var(--color-feedback-info-dark)',
            darker: 'var(--color-feedback-info-darker)',
            darkest: 'var(--color-feedback-info-darkest)',
          },
        },
        // Animalia Design System - Status Colors (CSS Variables)
        status: {
          2: 'var(--color-status-2)',
          4: 'var(--color-status-4)',
          5: 'var(--color-status-5)',
        },
        // Animalia Design System - Categorical Colors (CSS Variables)
        categorical: {
          1: 'var(--color-categorical-1)',
          2: 'var(--color-categorical-2)',
          3: 'var(--color-categorical-3)',
          4: 'var(--color-categorical-4)',
          5: 'var(--color-categorical-5)',
          6: 'var(--color-categorical-6)',
          7: 'var(--color-categorical-7)',
          8: 'var(--color-categorical-8)',
          overlay: {
            1: 'var(--color-categorical-overlay-1)',
            2: 'var(--color-categorical-overlay-2)',
            3: 'var(--color-categorical-overlay-3)',
            4: 'var(--color-categorical-overlay-4)',
            5: 'var(--color-categorical-overlay-5)',
            6: 'var(--color-categorical-overlay-6)',
            7: 'var(--color-categorical-overlay-7)',
            8: 'var(--color-categorical-overlay-8)',
          },
        },
        // Legacy colors (kept for backward compatibility)
        primary: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',
          950: '#172554',
        },
        secondary: {
          50: 'var(--color-neutral-light-5)',
          100: 'var(--color-neutral-light-10)',
          200: 'var(--color-neutral-light-20)',
          300: 'var(--color-neutral-light-30)',
          400: 'var(--color-neutral-mid-40)',
          500: 'var(--color-neutral-mid-60)',
          600: 'var(--color-neutral-dark-70)',
          700: 'var(--color-neutral-dark-80)',
          800: 'var(--color-neutral-dark-90)',
          900: 'var(--color-neutral-dark-90)',
          950: 'var(--color-neutral-dark-95)',
        },
        // Alias legacy names to Animalia feedback colors
        success: {
          50: 'var(--color-feedback-positive-lightest)',
          100: 'var(--color-feedback-positive-lighter)',
          200: 'var(--color-feedback-positive-light)',
          500: 'var(--color-feedback-positive-base)',
          600: 'var(--color-feedback-positive-dark)',
          700: 'var(--color-feedback-positive-darker)',
          900: 'var(--color-feedback-positive-darkest)',
        },
        warning: {
          50: 'var(--color-feedback-warning-lightest)',
          100: 'var(--color-feedback-warning-lighter)',
          200: 'var(--color-feedback-warning-light)',
          500: 'var(--color-feedback-warning-base)',
          600: 'var(--color-feedback-warning-dark)',
          700: 'var(--color-feedback-warning-darker)',
          900: 'var(--color-feedback-warning-darkest)',
        },
        danger: {
          50: 'var(--color-feedback-negative-lightest)',
          100: 'var(--color-feedback-negative-lighter)',
          200: 'var(--color-feedback-negative-light)',
          500: 'var(--color-feedback-negative-base)',
          600: 'var(--color-feedback-negative-dark)',
          700: 'var(--color-feedback-negative-darker)',
          900: 'var(--color-feedback-negative-darkest)',
        },
      },
      spacing: {
        18: '4.5rem',
        112: '28rem',
        128: '32rem',
      },
      fontSize: {
        '2xs': ['0.625rem', { lineHeight: '0.75rem' }],
        // Animalia Design System - Typography Scale
        xs: ['0.75rem', { lineHeight: '1' }], // 12px
        sm: ['0.875rem', { lineHeight: '1.5' }], // 14px
        base: ['1rem', { lineHeight: '1.5' }], // 16px (default)
        md: ['1.25rem', { lineHeight: '1' }], // 20px
        lg: ['1.5rem', { lineHeight: '1' }], // 24px
        xl: ['1.5rem', { lineHeight: '2rem' }], // 24px with 32px line-height
        '2xl': ['2rem', { lineHeight: '1' }], // 32px
        '3xl': ['2.5rem', { lineHeight: '1' }], // 40px
        '4xl': ['3rem', { lineHeight: '4.5rem' }], // 48px with 72px line-height
      },
      fontFamily: {
        sans: [
          'Inter',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'Roboto',
          'Helvetica Neue',
          'Arial',
          'sans-serif',
        ],
        mono: ['PT Mono', 'ui-monospace', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
      },
      fontWeight: {
        normal: '400',
        medium: '500',
        semibold: '600',
        bold: '700',
        black: '900',
      },
      opacity: {
        10: '0.1',
        20: '0.2',
        30: '0.3',
        40: '0.4',
        60: '0.6',
        70: '0.7',
        80: '0.8',
        90: '0.9',
      },
      blur: {
        xs: '4px',
        sm: '8px',
        md: '16px',
        lg: '24px',
        xl: '48px',
        '2xl': '64px',
      },
      borderRadius: {
        '4xl': '2rem',
      },
      boxShadow: {
        'inner-lg': 'inset 0 2px 4px 0 rgb(0 0 0 / 0.1)',
      },
      animation: {
        'fade-in': 'fadeIn 0.2s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'slide-down': 'slideDown 0.3s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};
