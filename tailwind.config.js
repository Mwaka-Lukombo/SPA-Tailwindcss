/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{html,js,tsx}"
  ],
  theme: {
    extend: {
      colors:{
        "overlay":"#30302f"
      },
      backgroundImage: {
        "banner": "url('/src/img/1757011910857.png')",
       
      },
      backgroundPosition:{
        "banner-cover":"100% 100%",
      }
    },
  },
  plugins: [],
}

