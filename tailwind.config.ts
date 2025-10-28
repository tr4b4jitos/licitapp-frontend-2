import type { Config } from "tailwindcss"

const config = {
    darkMode: "class", content: [
        './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
        './src/components/**/*.{js,ts,jsx,tsx,mdx}',
        './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    prefix: "",
    theme: {
        container: {
            center: true,
            padding: "2rem",
            screens: {
                "2xl": "1400px",
            },
        },
        extend: {
            // ▼▼▼ AQUÍ ESTÁN TUS COLORES PERSONALIZADOS ▼▼▼
            colors: {
                'institutional-blue': 'var(--institutional-blue)',
                'institutional-blue-dark': 'var(--institutional-blue-dark)',
                'institutional-medium': 'var(--institutional-medium)',
                'institutional-light': 'var(--institutional-light)',
                'institutional-border': 'var(--institutional-border)',
                'institutional-text': 'var(--institutional-text)',
                'institutional-text-light': 'var(--institutional-text-light)',
            },
            // ▲▲▲ FIN DE LOS COLORES ▲▲▲

            borderRadius: {
                lg: "var(--radius)",
                md: "calc(var(--radius) - 2px)",
                sm: "calc(var(--radius) - 4px)",
            },
            keyframes: {
                "accordion-down": {
                    from: { height: "0" },
                    to: { height: "var(--radix-accordion-content-height)" },
                },
                "accordion-up": {
                    from: { height: "var(--radix-accordion-content-height)" },
                    to: { height: "0" },
                },
            },
            animation: {
                "accordion-down": "accordion-down 0.2s ease-out",
                "accordion-up": "accordion-up 0.2s ease-out",
            },
        },
    },
    plugins: [require("tailwindcss-animate")],
} satisfies Config

export default config