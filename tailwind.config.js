/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: "#1e3a8a",
                secondary: "#2563eb",
                accent: "#7c3aed",
                background: "#f8fafc",
                dark: "#0f172a",
                "text-main": "#1f2937",
            },
            borderRadius: {
                '2xl': '1rem',
                '3xl': '1.5rem',
            },
            boxShadow: {
                'premium': '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
                'soft': '0 10px 15px -3px rgb(0 0 0 / 0.05), 0 4px 6px -4px rgb(0 0 0 / 0.05)',
            },
            animation: {
                'float': 'float 6s ease-in-out infinite',
                'float-slow': 'float 8s ease-in-out infinite',
                'pulse-soft': 'pulse-soft 4s ease-in-out infinite',
                'underline-expand': 'underline-expand 2.5s ease-in-out infinite',
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-20px)' },
                },
                'pulse-soft': {
                    '0%, 100%': { opacity: 1, scale: 1 },
                    '50%': { opacity: 0.8, scale: 1.05 },
                },
                'underline-expand': {
                    '0%, 100%': { width: '0', left: '50%' },
                    '50%': { width: '100%', left: '0' },
                }
            }
        },
    },
    plugins: [],
}
