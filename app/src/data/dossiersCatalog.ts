import type { CycleTag, DossierCardMeta } from "../framework/dossierTemplate.ts"

/**
 * Ordre éditorial explicite de la bibliothèque (non déduit des identifiants).
 * Le Dossier 01 ouvre le site ; les Dossiers 00 et 02 suivent.
 */
export const DOSSIERS_EDITORIAL_ORDER = ["01", "00", "02"] as const

export const AVAILABLE_CYCLES: ReadonlyArray<CycleTag> = ["Monnaie et État"]

const DOSSIERS_BY_CODE: Readonly<
  Record<(typeof DOSSIERS_EDITORIAL_ORDER)[number], DossierCardMeta>
> = {
  "01": {
    id: "banque-de-france-1796-1945",
    code: "01",
    title: "Banque de France, 1796–1945",
    question: "Qui, de l'État ou de la Banque, a obtenu le dernier mot ?",
    result:
      "L'État, trois fois : en avril 1806, en juillet 1936 et en décembre 1945. En avril 1925, la Banque exerce une pression documentée en publiant un dépassement de plafond jusque-là masqué, suivie de la chute d'Herriot au Sénat le 10 avril.",
    proofStatus: "provisoire",
    proofGap:
      "Six exercices de comptes rendus 1800–1815 restent non contrôlés sur Gallica et les Situations générales de 1805 attendent la salle de lecture.",
    cycle: "Monnaie et État"
  },
  "00": {
    id: "law-escompte-assignats-1716-1797",
    code: "00",
    title: "Law, Escompte et Assignats, 1716–1797",
    question:
      "Pourquoi trois expériences françaises de papier-monnaie ont-elles cédé là où Londres a tenu ?",
    result:
      "Les banques d'émission tiennent tant qu'elles restent séparées du déficit public ; les trois s'effondrent dès que cette frontière saute (1720, 1787, 1790). La Banque d'Angleterre traverse le siècle grâce à l'impôt voté par le Parlement.",
    proofStatus: "provisoire",
    proofGap:
      "Les séries françaises et les grands livres de la Banque d'Angleterre sont lus ; les brouillons de Law (AN G/7) et l'annexe C.1 des Lords (1819) restent à ouvrir sur pièces d'archives.",
    cycle: "Monnaie et État"
  },
  "02": {
    id: "banque-de-france-1945-2025",
    code: "02",
    title: "Banque de France, 1945–2025",
    question:
      "Y a-t-il eu dépossession de la souveraineté monétaire, et à quelle date exacte ?",
    result:
      "Non en 1973 : l'article 19 maintient les avances au Trésor (20,5 milliards par convention du 17 septembre). Oui le 3 août 1993 : le Conseil constitutionnel censure l'indépendance, qui entre en droit le 1er janvier 1994.",
    proofStatus: "provisoire",
    proofGap:
      "La série annuelle continue des concours directs au Trésor 1945–1993 et les procès-verbaux du Conseil national du crédit restent à ouvrir.",
    cycle: "Monnaie et État"
  }
}

export const DOSSIERS_CATALOG: ReadonlyArray<DossierCardMeta> =
  DOSSIERS_EDITORIAL_ORDER.map((code) => DOSSIERS_BY_CODE[code])
