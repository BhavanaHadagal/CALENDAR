/** @type {import('tailwindcss').Config} */
const labels = ["indigo", "gray", "green", "blue", "red", "purple"];
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  safelist: [
    ...labels.map((lbl) => `bg-${lbl}-500`),
    ...labels.map((lbl) => `bg-${lbl}-200`),
    ...labels.map((lbl) => `text-${lbl}-400`),
  ],
  theme: {
    extend: {
      gridTemplateColumns: {
        "1/5": "1fr 5fr",
      },
    },
  },
  plugins: [require("@tailwindcss/forms")],
};
