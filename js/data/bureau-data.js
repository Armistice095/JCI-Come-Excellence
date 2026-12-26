// =========================================================
// DONNÉES DU BUREAU EXÉCUTIF 2027
// Pour ajouter une photo : déposez le fichier dans
// assets/images/bureau/  et renseignez le champ "photo".
// Convention de nommage suggérée : prenom-nom.jpg
// Ex : "assets/images/bureau/herman-gbodossou.jpg"
// =========================================================
const BUREAU_DATA = [
  {
    id: "noelie-kpohlo",
    prenom: "Amèvi Noëlie",
    nom: "KPOHLO",
    role: "Présidente",
    roleShort: "Présidente",
    classe: "president",
    niveau: 1,
    annee: 2027,
    theme: "Consolidons l'amitié.",
    photo: "assets/images/bureau/noelie-kpohlo-2027.webp"
  },
  {
    id: "methode-hounkanrin",
    prenom: "Méthode Jaurès",
    nom: "HOUNKANRIN",
    role: "Vice-Président Exécutif",
    roleShort: "Vice-Président Exécutif",
    classe: "vice-president",
    niveau: 2,
    photo: "assets/images/bureau/methode-hounkanrin-2027.webp"
  },
  {
    id: "herman-gbodossou",
    prenom: "K. Herman",
    nom: "GBODOSSOU",
    role: "Immediate Past Président",
    roleShort: "Immediate Past Président",
    classe: "membre",
    niveau: 2,
    annee: 2026,
    theme: "Ravivons l'amitié.",
    photo: "assets/images/bureau/herman-gbodossou-2027.webp"
  },
  {
    id: "leroi-zanda",
    prenom: "Leroi Trésor",
    nom: "ZANDA",
    role: "Trésorier Général",
    roleShort: "Trésorier Général",
    classe: "membre",
    niveau: 2,
    photo: "assets/images/bureau/leroi-zanda-2027.webp"
  },
  {
    id: "valerie-nikoue",
    prenom: "A. G. Valérie",
    nom: "NIKOUE",
    role: "Vice-Présidente Relations Extérieures",
    roleShort: "Vice-Présidente Relations Ext.",
    classe: "membre",
    niveau: 3,
    photo: "assets/images/bureau/valerie-nikoue-2027.webp"
  },
  {
    id: "carmel-lokossoudjin",
    prenom: "Espéro Carmel",
    nom: "LOKOSSOUDJIN",
    role: "Vice-Président Affaires & Entrepreneuriat",
    roleShort: "VP Affaires & Entrepreneuriat",
    classe: "membre",
    niveau: 3,
    photo: "assets/images/bureau/carmel-lokossoudjin-2027.webp"
  },
  {
    id: "blaise-adoukonou",
    prenom: "Blaise Mawuli",
    nom: "ADOUKONOU",
    role: "Vice-Président Communication & Marketing",
    roleShort: "VP Communication & Marketing",
    classe: "membre",
    niveau: 3,
    photo: "assets/images/bureau/blaise-adoukonou-2027.webp"
  },
  {
    id: "viviane-tossavi",
    prenom: "Viviane",
    nom: "TOSSAVI",
    role: "Commissaire aux Comptes",
    roleShort: "Commissaire aux Comptes",
    classe: "membre",
    niveau: 3,
    photo: "assets/images/bureau/viviane-tossavi-2027.webp"
  }
];

// =========================================================
// PASTS PRÉSIDENTS (anciens présidents)
// Pour ajouter une photo : assets/images/pasts/prenom-nom.jpg
// =========================================================
const PASTS_DATA = [
  { annee: 2013, prenom: "Maurice",        nom: "TOSSOU",    theme: "L'engagement change le monde", photo: "assets/images/pasts/maurice-tossou.jpg" },
  { annee: 2014, prenom: "Abraham",        nom: "KAKPO",     theme: "Toujours engagé pour une OL plus forte", photo: "assets/images/pasts/abraham-kakpo.jpg" },
  { annee: 2015, prenom: "Carole",         nom: "GODJO",     theme: "Impactons par l'action", photo: "assets/images/pasts/carole-codjo.jpg" },
  { annee: 2016, prenom: "Apollinaire",    nom: "SAGBO",     theme: "Vivons l'impact", photo: "assets/images/pasts/apollinaire-sagbo.jpg" },
  { annee: 2017, prenom: "Parfait",        nom: "GBOGBE",    theme: "Excellons dans l'impact", photo: "assets/images/pasts/parfait-gbogbe.jpg" },
  { annee: 2018, prenom: "Richard",        nom: "TANDJOMA",  theme: "Excellence mon impact", photo: "assets/images/pasts/richard-tandjoma.jpg" },
  { annee: 2019, prenom: "Pierre",         nom: "HOUNNOUVI", theme: "Maintenons l'impact", photo: "assets/images/pasts/pierre-hounnouvi.jpg" },
  { annee: 2020, prenom: "Jean de Dieu",   nom: "HOUNDETE",  theme: "Impactons par Excellence", photo: "assets/images/pasts/jean-houndete.jpg" },
  { annee: 2021, prenom: "Germain",        nom: "KAKPOSSA",  theme: "Agissons ensemble pour plus d'impact durable", photo: "assets/images/pasts/germain-kakpossa.jpg" },
  { annee: 2022, prenom: "Wilfried",       nom: "EHAKO",     theme: "Redynamisons l'excellence", photo: "assets/images/pasts/wilfried-ehako.jpg" },
  { annee: 2023, prenom: "Placide",        nom: "KOCOU",     theme: "Vivons l'excellence", photo: "assets/images/pasts/placide-cokou.jpg" },
  { annee: 2024, prenom: "Coovi Reynald José",     nom: "EDOH",      theme: "Rise Together", photo: "assets/images/pasts/reynard-edoh.jpg" },
  { annee: 2025, prenom: "Claudel",        nom: "AMEDJROVI", theme: "Let's Excel Together", photo: "assets/images/pasts/claudel-amedjrovi.jpg" },
  { annee: 2026, prenom: "Herman",         nom: "GBODOSSOU", theme: "Ravivons l'amitié.", photo: "assets/images/bureau/herman-gbodossou.jpg" },
  { annee: 2027, prenom: "Amèvi Noëlie",   nom: "KPOHLO",    theme: "Consolidons l'amitié.", statut: "Présidente actuelle", photo: "assets/images/bureau/noelie-kpohlo-2027.webp" }
];
