/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all of your component files.
  content: ["./App.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: "#3b82f6",
        secondary: "#64748b",
        accent: "#10b981",
        background: "#f8fafc",
        surface: "#ffffff",
        text: "#0f172a",
        muted: "#64748b",
      },
      fontFamily: {
        heading: ["System"],
        body: ["System"],
      },
    },
  },
  plugins: [],
}
