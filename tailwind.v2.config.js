/** Design system v2 : charte tirée du logo. Ne contient AUCUNE règle de l'ancien design. */
module.exports = {
  content: ["./index.html", "./partials/*.html", "./js/site.js", "./js/pages/home.js", "./js/components/partners-marquee.js", "./js/components/icons.js"],
  theme: {
    extend: {
      colors: {
        jci: { DEFAULT: "#27377C", dark: "#1A2557", light: "#3A4DA0" },
        rouge: "#E93B32", orange: "#EC6724", ciel: "#168DC2",
        brume: "#EEF2FA", encre: "#141B3D", gris: "#4A5372",
      },
      fontFamily: {
        display: ["Bricolage Grotesque", "sans-serif"],
        texte: ["Figtree", "sans-serif"]
      }
    }
  }
};
