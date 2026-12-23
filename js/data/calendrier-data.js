// =========================================================
// CALENDRIER 2027 — programme complet par axe (sans budget)
// type : "date" (ponctuel) | "periode" (mois de début → fin)
// =========================================================
const CALENDRIER_2027 = [
  // AXE 1 — ENTREPRENDRE
  { axe: "entreprendre", titre: "Jeunes filles artisanes", type: "date", date: "2027-05-28", projet: "jeunes-filles-artisanes-2027" },
  { axe: "entreprendre", titre: "Future Planète", type: "date", date: "2027-06-05", projet: "future-planete-2027" },
  { axe: "entreprendre", titre: "Campagne citoyenne · Acte 2 (Jeunesse sans drogue)", type: "date", date: "2027-06-26", projet: "campagne-citoyenne-drogue-2027" },
  { axe: "entreprendre", titre: "Impact Numérique 2027", type: "date", date: "2027-07-15", projet: "impact-numerique-2027" },
  { axe: "entreprendre", titre: "Campagne citoyenne · Acte 1 (Comprendre la loi)", type: "date", date: "2027-09-15", projet: "campagne-citoyenne-loi-2027" },
  { axe: "entreprendre", titre: "Brisons la solitude · PV-VIH", type: "date", date: "2027-12-01", projet: "brisons-la-solitude-2027" },
  // AXE 2 — PÉRENNISER
  { axe: "perenniser", titre: "Lancement officiel du mandat 2027", type: "date", date: "2027-01-16" },
  { axe: "perenniser", titre: "Recrutement et formation des aspirants (session 1)", type: "periode", debut: 1, fin: 5 },
  { axe: "perenniser", titre: "Recrutement et formation des aspirants (session 2)", type: "periode", debut: 7, fin: 11 },
  { axe: "perenniser", titre: "Formation et capacitation des membres", type: "periode", debut: 1, fin: 12 },
  { axe: "perenniser", titre: "Vie statutaire et suivi du Plan d'Actions", type: "periode", debut: 1, fin: 12 },
  { axe: "perenniser", titre: "AGO 1", type: "date", date: "2027-03-27" },
  { axe: "perenniser", titre: "Semence JCI 2027", type: "periode", debut: 4, fin: 4, projet: "semence-2027" },
  { axe: "perenniser", titre: "Révision des textes fondamentaux · Plan stratégique", type: "periode", debut: 5, fin: 8 },
  { axe: "perenniser", titre: "AGO 2", type: "date", date: "2027-06-26" },
  { axe: "perenniser", titre: "AGE", type: "periode", debut: 8, fin: 8 },
  { axe: "perenniser", titre: "Gala des 15 ans", type: "periode", debut: 9, fin: 9, projet: "15-ans-jci-come-excellence" },
  { axe: "perenniser", titre: "AGO 3", type: "date", date: "2027-09-25" },
  { axe: "perenniser", titre: "AGO 4", type: "date", date: "2027-12-18" },
  // AXE 3 — S'OUVRIR
  { axe: "souvrir", titre: "Soirée culturelle à Houéyogbé", type: "periode", debut: 8, fin: 8, projet: "soiree-culturelle-houeyogbe-2027" },
  { axe: "souvrir", titre: "Jumelage avec la JCI Ouaga Excellence", type: "periode", debut: 1, fin: 12, projet: "jumelage-jci-ouaga-excellence" },
  { axe: "souvrir", titre: "Relations extérieures", type: "periode", debut: 1, fin: 12 },
  { axe: "souvrir", titre: "Partenariats", type: "periode", debut: 1, fin: 12 },
  { axe: "souvrir", titre: "Convivialités et fraternité (une par trimestre)", type: "periode", debut: 1, fin: 12 }
];
