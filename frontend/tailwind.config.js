/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: "class",
    theme: {
        extend: {
            colors: {
                primary: "#3A78E9",
                "background-light": "#EFEFEF",
                "background-dark": "#1F2937",
                "card-light": "#FDFDFD",
                "card-dark": "#374151",
                "text-light": "#111827",
                "text-dark": "#F9FAFB",
            },
            fontFamily: {
                nexon: ['"Nexon Lv1 Gothic"', 'sans-serif'],
                noto: ['"Noto Sans"', 'sans-serif'],
                // Mapping sans to Noto Sans KR as per reference, but I'll keep 'noto' explicitly available too.
                sans: ['"Noto Sans"', 'sans-serif'],
            },
            borderRadius: {
                'lg': '0.75rem',
                'xl': '1rem',
            },
            boxShadow: {
                'custom': '0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03)',
            },
            keyframes: {
              checkPop: {
                '0%': { transform: 'scale(0)', opacity: '0' },
                '60%': { transform: 'scale(1.2)', opacity: '1' },
                '100%': { transform: 'scale(1)' },
              },
            },
            animation: {
              'check-pop': 'checkPop 0.6s ease-out forwards',
            },

        },
    },
    plugins: [
      require("tailwindcss-animate"),
    ],
}
