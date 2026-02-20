/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                bg: 'rgb(var(--color-bg-rgb) / <alpha-value>)',
                surface: 'rgb(var(--color-surface-rgb) / <alpha-value>)',
                card: 'rgb(var(--color-card-rgb) / <alpha-value>)',
                border: 'rgb(var(--color-border-rgb) / <alpha-value>)',
                primary: 'rgb(var(--color-primary-rgb) / <alpha-value>)',
                accent: 'rgb(var(--color-accent-rgb) / <alpha-value>)',
                success: 'rgb(var(--color-success-rgb) / <alpha-value>)',
                warning: '#F59E0B', // Statik kalabilir veya eklenir
                info: 'rgb(var(--color-primary-rgb) / <alpha-value>)',
                text: 'rgb(var(--color-text-rgb) / <alpha-value>)',
                'text-muted': 'rgb(var(--color-text-muted-rgb) / <alpha-value>)',
                'text-dim': 'rgb(var(--color-text-muted-rgb) / 0.6)',
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
            },
            animation: {
                'fade-in': 'fadeIn 0.4s ease-out',
                'slide-up': 'slideUp 0.4s ease-out',
                'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                'bounce-in': 'bounceIn 0.5s cubic-bezier(0.36, 0.07, 0.19, 0.97)',
            },
            keyframes: {
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
                slideUp: {
                    '0%': { opacity: '0', transform: 'translateY(20px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
                bounceIn: {
                    '0%': { transform: 'scale(0.8)', opacity: '0' },
                    '60%': { transform: 'scale(1.05)', opacity: '1' },
                    '100%': { transform: 'scale(1)' },
                },
            },
            boxShadow: {
                'glow': '0 0 20px rgba(108, 99, 255, 0.3)',
                'glow-accent': '0 0 20px rgba(255, 101, 132, 0.3)',
                'glow-success': '0 0 20px rgba(67, 217, 173, 0.3)',
                'card': '0 4px 24px rgba(0, 0, 0, 0.4)',
            }
        },
    },
    plugins: [],
}
