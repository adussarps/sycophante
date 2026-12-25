import type { CycleTag, DossierCardMeta } from "../framework/dossierTemplate.ts"

/**
 * Ordre éditorial explicite de la bibliothèque (non déduit des identifiants).
 * Le Dossier 01 ouvre le site ; les Dossiers 00 et 02 suivent.
 * Le Dossier 07 précède le Dossier 06 dans le cycle « Culture, marché et État » :
 * il en fournit le cadre d'ensemble (binôme affiché côte à côte).
 */
export const DOSSIERS_EDITORIAL_ORDER = ["01", "00", "02", "04", "03", "05", "07", "06", "08"] as const

export const AVAILABLE_CYCLES: ReadonlyArray<CycleTag> = [
  "Monnaie et État",
  "Réseaux et complots",
  "Culture, marché et État",
  "Résistance et mémoire"
]

const DOSSIERS_BY_CODE: Readonly<
  Record<(typeof DOSSIERS_EDITORIAL_ORDER)[number], DossierCardMeta>
> = {
  "01": {
    id: "banque-de-france-1796-1945",
    code: "01",
    title: "Banque de France, 1796–1945",
    question:
      "Qui choisit les régents, qui approuve les crédits et qui touche les dividendes ?",
    result:
      "Les deux cents plus forts actionnaires élisent les régents. Dès 1806, le gouverneur nommé par l’Empereur doit aussi approuver les escomptes. L’assemblée s’ouvre en 1936. La loi du 2 décembre 1945 transfère le capital à l’État au 1er janvier 1946.",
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
      "Pourquoi les billets de Law, ceux de la Caisse d’Escompte et les assignats ont-ils perdu la confiance de leurs porteurs ?",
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
  "04": {
    id: "prix-de-la-monnaie",
    code: "04",
    title: "Le prix de la monnaie, 1716–2025",
    question: "Que reste-t-il en 1928 du pouvoir d’achat de cent francs de 1913 ?",
    result: "Aux prix de gros, cent francs conservés sans intérêt n’achètent plus en 1928 que l’équivalent de seize francs de 1913. Le coût de la vie d’une famille peut évoluer autrement.",
    proofStatus: "en_cours",
    proofGap: "Pour chiffrer les pertes par groupe, il manque les encours détenus, leurs dates de remboursement et les revenus perçus.",
    cycle: "Monnaie et État"
  },
  "03": {
    id: "synarchie",
    code: "03",
    title: "La synarchie, 1880–2025",
    question:
      "Une société secrète unifiée de financiers a-t-elle piloté la défaite de 1940 et Vichy, et les sources d'Annie Lacroix-Riz l'établissent-elles ?",
    result:
      "Retirer les passages attribués au rapport Chavin laisse d’autres récits, mais leur indépendance reste à établir. L’enquête n’a pas retrouvé l’acte fondateur allégué de 1922.",
    proofStatus: "provisoire",
    proofGap:
      "Le carton AN F/7/15343 (rapport Chavin original, note Martin, notes RG de 1945–1946) et les dossiers de Haute-Cour 3W restent à ouvrir en salle de lecture.",
    cycle: "Réseaux et complots"
  },
  "05": {
    id: "mystere-moulin",
    code: "05",
    title: "Le mystère Moulin, 1942–2026",
    question:
      "Jean Moulin a-t-il été livré à Caluire par René Hardy seul, ou par un accord entre Barbie, Combat et Allen Dulles comme l'affirme Annie Lacroix-Riz ?",
    result:
      "La responsabilité opérationnelle de Hardy est étayée par deux rapports allemands indépendants (Kaltenbrunner II lu et Flora) et son mensonge sur Chalon. Les archives allemandes classent Frenay en cible prioritaire, et le rapport Ryan (DOJ 1983) date le lien américain avec Barbie d'avril 1947 (CIC).",
    proofStatus: "en_cours",
    proofGap:
      "Le dossier AN BB/18/7182 (8 BL 4173, rapport Boissarie du 8 mars 1947), les trois cartons de La Contemporaine et le double dossier BCRA de Hardy (SHD GR 28 P 11) restent à lire sur place.",
    cycle: "Réseaux et complots"
  },
  "07": {
    id: "transatlantique",
    code: "07",
    title: "Architecture transatlantique, 1945–1995",
    question:
      "Quelle influence les financements américains ont-ils exercée sur les choix européens ?",
    result:
      "Richard Aldrich rapporte plus de trois millions de dollars versés par le comité américain ACUE, en majorité d’origine gouvernementale. La part exacte de la CIA et l’effet sur les décisions restent à établir.",
    proofStatus: "provisoire",
    proofGap:
      "Les cartons ACUE de Georgetown, les comptes AMW de la Fondation Jean Monnet à Lausanne et les comptes IMG de NARA RG 469 restent à ouvrir sur place.",
    cycle: "Culture, marché et État"
  },
  "08": {
    id: "parti-des-fusilles",
    code: "08",
    title: "Le parti des fusillés, 1940–1946",
    question: "Qui sont les « 75 000 fusillés » du PCF ?",
    result: "Le 3 septembre 1944, L’Humanité annonce 75 000 fusillés en région parisienne, dont plus de 60 000 membres du PCF et de ses Jeunesses. Les recensements contredisent ces deux chiffres.",
    proofStatus: "en_cours",
    proofGap: "Retrouver le passage attribué à Cachin, comparer les 48 noms au dossier allemand RW 35/536 et la note de police à sa traduction.",
    cycle: "Résistance et mémoire"
  },
  "06": {
    id: "art-moderne",
    code: "06",
    title: "Art moderne, 1870–2025",
    question:
      "Un urinoir refusé en 1917, des peintres payés 23,60 dollars par semaine sous le New Deal et 117 toiles fédérales bradées 5 544 dollars en 1948 : l'État américain a-t-il fabriqué l'art moderne, et pourquoi ce qui est cher finit-il par valoir ?",
    result:
      "La CIA n'a pas inventé l'art moderne (Duchamp 1917 et Guggenheim-Pollock 1943 la précèdent, et le Congrès le combat en 1947–1949), mais New York capte le marché par trois leviers : salariat WPA (35 millions de dollars), relais MoMA/CCF (1950–1967) et niche fiscale IRC § 170. En incertitude radicale, prix-signal, tabou sur la baisse et top 0,1 % (+15 % par point) fabriquent la valeur.",
    proofStatus: "provisoire",
    proofGap:
      "Les 786 boîtes MoMA ICIP, les 674 boîtes CCF/Farfield à Chicago et les séries fiscales NARA RG 56 sur l'IRC § 170 restent à dépouiller sur place.",
    cycle: "Culture, marché et État"
  }
}

export const DOSSIERS_CATALOG: ReadonlyArray<DossierCardMeta> =
  DOSSIERS_EDITORIAL_ORDER.map((code) => DOSSIERS_BY_CODE[code])
