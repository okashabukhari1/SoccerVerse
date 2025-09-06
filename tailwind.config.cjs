module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {100:'#F6F6F4',200:'#EDEBE8'},
        earth: {500:'#E7D57A',600:'#D8C15A'},
        brand: {DEFAULT:'#0b1020',accent:'#27e1a8'}
      },
      fontFamily: {
        heading: ['Oswald','sans-serif'],
        body: ['Poppins','sans-serif']
      }
    },
  },
  plugins: [],
}
