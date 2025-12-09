export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#2D2D2D",     // replace with Figma primary
        accent: "#E58411",      // replace with Figma accent
        dark: "#1B1B1B",
        light: "#FFFFFF",
        grey: "#A3A3A3"
      },

      fontFamily: {
        gilroy: ['Gilroy', 'sans-serif'],
      }, 
      
      container: {
        center: true,
        padding: "1rem",
        screens: {
          lg: "1120px",
          xl: "1240px"
        }
      }
    }
  },
  plugins: [],
}
