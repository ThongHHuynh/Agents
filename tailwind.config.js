/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        signal: {
          ok: "#178f62",
          warn: "#b7791f",
          danger: "#c2410c",
          info: "#2563eb"
        },
        page: "#eef1f6",
        sidebar: "#111827",
        "text-primary": "#18202f",
        "border-line": "#d9dde8",
        field: "#f7f8fb"
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
};
