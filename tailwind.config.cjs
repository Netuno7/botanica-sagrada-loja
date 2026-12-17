module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        mata: '#1F2A1E',        // verde-floresta profundo (textos e fundos escuros)
        musgo: '#3E5641',       // verde-musgo (cor principal)
        salvia: '#8A9A7B',      // verde-sálvia (detalhes)
        'salvia-claro': '#DCE3D2',
        papel: '#F6F1E7',       // creme de papel envelhecido (fundo)
        pergaminho: '#EFE6D4',
        linho: '#E2DACB',       // bordas
        ouro: '#B08D57',        // dourado suave
        argila: '#8C3B2E',      // terracota (acentos pontuais)
        tinta: '#5B6455'        // texto secundário
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Jost', 'system-ui', 'sans-serif']
      }
    },
  },
  plugins: [],
}
