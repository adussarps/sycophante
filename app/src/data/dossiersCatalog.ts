import type { CycleTag, DossierCardMeta } from "../framework/dossierTemplate.ts"

/**
 * Ordre éditorial explicite de la bibliothèque (non déduit des identifiants).
 * Le Dossier 01 ouvre le site ; les Dossiers 00 et 02 suivent.
 */
export const DOSSIERS_EDITORIAL_ORDER = ["01", "00", "02", "03"] as const

export const AVAILABLE_CYCLES: ReadonlyArray<CycleTag> = ["Monnaie et État"]

const DOSSIERS_BY_CODE: Readonly<
  Record<(typeof DOSSIERS_EDITORIAL_ORDER)[number], DossierCardMeta>
> = {
  "01": {
    id: "banque-de-france-1796-1945",
    code: "01",
    title: "Banque de France, 1796–1945",
    question:
      "Née privée en 1800 pour tenir l'État à distance, placée sous gouverneur en 1806, capable de faire chuter un gouvernement en 1925 : qui tient l'autre, de l'État ou de la Banque ?",
    result:
      "L'État l'emporte trois fois par la loi : en avril 1806 (gouverneur à veto absolu), en juillet 1936 (éviction des banquiers du Conseil) et en décembre 1945 (nationalisation du capital). En avril 1925, la Banque exerce une pression documentée en publiant un dépassement jusque-là masqué, suivie de la chute d'Herriot au Sénat le 10 avril.",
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
      "Par quel mécanisme la France brûle-t-elle trois fois son papier-monnaie entre 1716 et 1797, alors que Londres suspend l'or vingt-quatre ans sans faire faillite ?",
    result:
      "La Banque générale (1716–1718) et la Caisse d'Escompte (1776–1783) fonctionnent tant qu'elles restent séparées du déficit public ; chacune s'effondre dès que cette frontière saute (5 mars 1720, février 1787, 29 septembre 1790). La Banque d'Angleterre tient grâce à l'impôt voté par le Parlement.",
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
      "Quand et par quels textes l'État cesse-t-il de financer sa trésorerie par sa propre banque centrale : en 1973, entre 1984 et 1986, ou en 1993 ?",
    result:
      "Non en 1973 : l'article 19 maintient les avances au Trésor (20,5 milliards dont 10,5 gratuits par convention du 17 septembre). La mise en marché s'opère de 1984 à 1990, et la rupture juridique intervient le 3 août 1993 (censure 93-324 DC) avant l'entrée en vigueur du 1er janvier 1994.",
    proofStatus: "provisoire",
    proofGap:
      "La série annuelle continue des concours directs au Trésor 1945–1993 et les procès-verbaux du Conseil national du crédit restent à ouvrir.",
    cycle: "Monnaie et État"
  },
  "03": {
    id: "synarchie",
    code: "03",
    title: "La synarchie, ou le complot introuvable",
    question:
      "La « synarchie » a-t-elle existé comme société secrète unifiée, et les sources d'Annie Lacroix-Riz permettent-elles de l'établir ?",
    result:
      "Non : les réseaux d'élites sont réels, mais aucune pièce ne produit l'acte de fondation, le registre ou les procès-verbaux du MSE. Les archives étrangères documentent la circulation du mythe, pas l'organisation.",
    proofStatus: "provisoire",
    proofGap:
      "Les cotes étrangères (NARA RG 84/226, U.S.S.M.E., PA AA/BA-MA, TNA, BAR, AAV) restent à ouvrir ; les originaux américains et italiens n'ont pas été lus.",
    cycle: "Monnaie et État"
  }
}

export const DOSSIERS_CATALOG: ReadonlyArray<DossierCardMeta> =
  DOSSIERS_EDITORIAL_ORDER.map((code) => DOSSIERS_BY_CODE[code])
