import type { CycleTag, DossierCardMeta } from "../framework/dossierTemplate.ts"

/**
 * Ordre éditorial explicite de la bibliothèque (non déduit des identifiants).
 * Le Dossier 01 ouvre le site ; les Dossiers 00 et 02 suivent.
 * Le Dossier 07 précède le Dossier 06 dans le cycle « Culture, marché et État » :
 * il en fournit le cadre d'ensemble (binôme affiché côte à côte).
 */
export const DOSSIERS_EDITORIAL_ORDER = ["01", "00", "02", "03", "05", "07", "06"] as const

export const AVAILABLE_CYCLES: ReadonlyArray<CycleTag> = [
  "Monnaie et État",
  "Réseaux et complots",
  "Culture, marché et État"
]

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
    title: "La synarchie, 1880–2025",
    question:
      "Une société secrète unifiée de financiers a-t-elle piloté la défaite de 1940 et Vichy, et les sources d'Annie Lacroix-Riz l'établissent-elles ?",
    result:
      "Aucun acte fondateur de 1922, aucun registre ni procès-verbal n'est produit. Les réseaux patronaux et bancaires existent, mais neuf appuis majeurs remontent par chaîne de citations à une matrice unique de 1941 (le Pacte et le rapport Chavin).",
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
      "Un prêt de 650 millions de dollars lié à un quota de cinéma, plus de 3 millions de dollars de la CIA versés au Mouvement européen : l'Europe d'après-guerre est-elle une création de Washington, ou un compromis asymétrique que les Européens ont sollicité et combattu ?",
    result:
      "Washington bâtit trois étages d'influence : commercial (Blum-Byrnes 1946, Plan Marshall, dérogation agricole au GATT 1955), public (Smith-Mundt 1948) et clandestin (NSC 10/2, ACUE, CCF), dont l'art moderne du Dossier 06 est le volet des élites artistiques. Mais Monnet est fédéraliste dès 1940, Paris taxe les billets américains en 1948, la CEE déclenche la guerre du poulet en 1962 et la France obtient l'exception culturelle en 1993.",
    proofStatus: "provisoire",
    proofGap:
      "Les cartons ACUE de Georgetown, les comptes AMW de la Fondation Jean Monnet à Lausanne et les comptes IMG de NARA RG 469 restent à ouvrir sur place.",
    cycle: "Culture, marché et État"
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
