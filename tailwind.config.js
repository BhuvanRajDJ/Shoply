/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      maxWidth:{
        container: "1440px"
      },
      screens: {
        'xs': '320px',
        'sm': '375px',
        'small': '425px',
        'md': '640px',
        'mdl': '768px',
        'lg': '960px',
        'lgl': '1024px',
        'xl': '1280px',
      },
      fontFamily: {
        titleFont: "Roboto",
        bodyFont: "Poppins",
      },
      colors: {
  shoply_light: "#D3DDF6",
  shoply_yellow: "#febd69",
  WhiteText: "#ffffff",
  lightText: "#ccc",
  quantity_box: "#f0f2f2",
  footerBottom: "#131a22",
},
boxShadow: {
  testShadow: "0px 0px 32px 1px rgba(199,199,199,1)",
  shoplyInput: "0 0 3px 2px rgb(228 121 17 / 50%)",
},


    },
  },
  plugins: [],
}
