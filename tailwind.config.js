/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#076D3A",
        },
      },
      fontFamily: {
        satoshi: ["Satoshi-Regular"],
        satoshiLight: ["Satoshi-Light"],
        satoshiMedium: ["Satoshi-Medium"],
        satoshiMediumItalic: ["Satoshi-MediumItalic"],
        satoshiBold: ["Satoshi-Bold"],
        sans: ["Satoshi-Regular", "ui-sans-serif", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
