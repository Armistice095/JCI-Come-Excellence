// =========================================================
// MANDAT EN COURS — seul fichier à modifier chaque année
// pour tout ce qui est « identité du mandat ».
// (Le design du site, lui, ne change pas : il repose sur
//  le logo permanent de la JCI Comé Excellence.)
// =========================================================
const MANDAT = {
  annee: 2027,
  theme: "Consolidons l'amitié",
  fondation: 2012,
  logo: "assets/images/mandat/logo-consolidons-lamitie.png",
  logoCarre: "assets/images/mandat/logo-consolidons-lamitie-carre.png",
  president: {
    prenom: "Noëlie",
    nom: "KPOHLO",
    prenomComplet: "Amèvi Noëlie",
    titre: "Présidente",
    photo: "assets/images/bureau/noelie-kpohlo.jpg"
  },
  // Chiffres affichés sur le site (validés par le bureau)
  chiffres: { membresActifs: 30, projetsRealises: 40, viesImpactees: 1000 },
  // Événement phare du mandat
  evenementPhare: {
    id: "15-ans",
    titre: "15 ans de la JCI Comé Excellence",
    date: "Septembre 2027",
    description: "Une grande fête pour commémorer quinze années d'existence, reconnaître les contributions passées et valoriser notre héritage."
  },
  // Les 3 axes du mandat 2027
  axes: [
    { id: "entreprendre", numero: 1, titre: "Entreprendre", description: "Développer le potentiel des jeunes et agir sur les enjeux de société." },
    { id: "perenniser",   numero: 2, titre: "Pérenniser",   description: "Consolider la vie et la mémoire de l'Organisation Locale." },
    { id: "souvrir",      numero: 3, titre: "S'ouvrir",     description: "Renforcer notre rayonnement à travers les relations, les partenariats et la coopération avec d'autres Organisations Locales." }
  ],
  ambitions: [
    "Consolider les liens entre les membres et les différentes générations de Jaycees",
    "Renforcer les compétences des membres et des jeunes de la communauté",
    "Accroître l'impact communautaire à travers des projets répondant aux besoins réels de la population",
    "Préparer l'avenir en misant sur la relève, le développement des partenariats et la préservation de la mémoire institutionnelle"
  ],
  vision: "Être une organisation locale de référence, portée par des jeunes leaders unis, compétents et engagés, dont les actions contribuent durablement au développement de la communauté de Comé.",
  mission: "Donner aux jeunes de Comé des opportunités de développement personnel et professionnel, renforcer leur capacité à prendre des initiatives et les mobiliser autour d'actions utiles à leur communauté.",
  valeurs: [
    { id: "personne-humaine", titre: "La personne humaine", icone: "user" },
    { id: "fraternite",       titre: "La fraternité",       icone: "handshake" },
    { id: "liberte",          titre: "La liberté",          icone: "arrow-up-right" },
    { id: "justice",          titre: "La justice",          icone: "scale" },
    { id: "responsabilite",   titre: "La responsabilité",   icone: "shield-check" },
    { id: "service",          titre: "Le service",          icone: "heart" }
  ],
  recrutement: [
    { debut: 1, fin: 5,  libelle: "Janvier – Mai" },
    { debut: 7, fin: 11, libelle: "Juillet – Novembre" }
  ],
  // Assemblées générales (publiques : date seulement)
  assemblees: [
    { id: "ago-1", type: "AGO 1", date: "27 mars 2027" },
    { id: "ago-2", type: "AGO 2", date: "26 juin 2027" },
    { id: "age",   type: "AGE",   date: "Août 2027" },
    { id: "ago-3", type: "AGO 3", date: "25 septembre 2027" },
    { id: "ago-4", type: "AGO 4", date: "18 décembre 2027" }
  ],
  reseaux: {
    facebook:  "https://www.facebook.com/JCI.ComeExcellence?locale=fr_FR",
    instagram: "https://www.instagram.com/jcicomeexcellence/",
    linkedin:  "https://www.linkedin.com/in/jci-com%C3%A9-excellence-3124ab263/",
    youtube:   "https://www.youtube.com/@JCIcomeexcellence",
    tiktok:    "",   // À FOURNIR
    x:         "",   // À FOURNIR
    whatsapp:  ""    // À FOURNIR (lien de la chaîne)
  }
};
