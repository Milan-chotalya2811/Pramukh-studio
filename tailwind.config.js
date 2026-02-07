/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                background: "#F9F8F6", // Ivory
                surface: "#EFECE5",    // Soft beige
                muted: "#A09D98",      // Warm grey
                accent: "#C5B358",     // Muted gold
                foreground: "#1A1A1A", // Deep charcoal
            },
            fontFamily: {
                serif: ["'Playfair Display'", "serif"],
                sans: ["'Inter'", "sans-serif"],
            },
            letterSpacing: {
                widest: "0.2em",
            }
        },
    },
    plugins: [],
}
