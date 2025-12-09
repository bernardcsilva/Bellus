/** @type {import('tailwindcss'.Config)} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                chocolate: "#4A2E17",
                chocolateLight: "#7A4e31",
                gold: "#C5A253",
                goldDark: "#A6843A",
                creme: "#EFE7DB",
                cremeLight: "#F7F3EC",
                blackPremium: "#1A1A1A"
            }
        }
    }
}