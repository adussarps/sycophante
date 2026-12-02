export interface Pole2AnnualPoint {
  readonly year: string
  readonly fxGbpAvg: number
  readonly fxGbpPeak?: number
  readonly discountRateMax: number
  readonly discountRateEnd: number
  readonly notesBn: number
  readonly goldBn: number
  readonly stateAdvancesBn: number
  readonly regime: string
  readonly highlight: string
  readonly sourceIds: ReadonlyArray<string>
}

export interface Pole2Clash {
  readonly id: string
  readonly period: string
  readonly title: string
  readonly direction: "banque_vers_etat" | "etat_vers_banque" | "mixte"
  readonly directionTag: string
  readonly summary: string
  readonly facts: ReadonlyArray<string>
  readonly sourceIds: ReadonlyArray<string>
}

export interface Pole2Actor {
  readonly id: string
  readonly name: string
  readonly role: string
  readonly camp: "regent" | "gouverneur"
  readonly portrait: string
  readonly mythVsFact: string
  readonly sourceIds: ReadonlyArray<string>
}

export interface InternationalPillar {
  readonly id: string
  readonly date: string
  readonly title: string
  readonly stat: string
  readonly body: string
  readonly nuance: string
  readonly sourceIds: ReadonlyArray<string>
}

export const INTERNATIONAL_PILLARS: ReadonlyArray<InternationalPillar> = [
  {
    id: "int-morgan",
    date: "Mars & nov. 1924",
    title: "L'emprunt J.P. Morgan (100 M $) : Wall Street dicte le budget français",
    stat: "117,1 F → 65,1 F/£",
    body:
      "En mars 1924, la livre touche 117,10 F : J.P. Morgan & Co. (New York) accorde un crédit de 100 M $ gagé sur l'or de la Banque de France (+ 4 M £ à Londres, exécuté via Lazard), qui écrase les spéculateurs. En contrepartie, Wall Street exige publiquement le vote du « double décime » (+20 % d'impôts, loi du 22 mars), le gel des emprunts non couverts et l'orthodoxie monétaire — puis impose un renouvellement tendu à 7 % sur 25 ans sous Herriot en novembre.",
    nuance:
      "Preuve que la contrainte sur le Cartel des gauches ne vient pas seulement de la rue de La Vrillière, mais aussi des banquiers américains.",
    sourceIds: ["P2-006", "P2-001"]
  },
  {
    id: "int-circuit",
    date: "1924–1932",
    title: "Le circuit triangulaire USA → Allemagne → France → USA",
    stat: "4,23 Mds $ de dette FR aux USA",
    body:
      "Avant 1914, les USA devaient de l'argent à l'Europe ; après 1918, ils sont le créancier du monde. Wall Street prête à l'Allemagne (Plan Dawes 1924, Plan Young 1929), qui paie les réparations à la France, qui doit rembourser 4,23 Mds $ de dettes de guerre à Washington (accord Mellon–Bérenger d'avril 1926, ratifié par 300 voix contre 292 en juillet 1929). Lorsque Wall Street ferme le robinet après 1929 et que Hoover décrète un moratoire (juin 1931), tout s'écroule — jusqu'au défaut français du 15 déc. 1932 (chute d'Herriot III par 403 contre 187).",
    nuance:
      "Confirme directement l'intuition : les États-Unis sortent grand gagnants financiers de 1914–1918 et tiennent le levier de l'Europe entière.",
    sourceIds: ["P2-006"]
  },
  {
    id: "int-gold",
    date: "1926–1932",
    title: "Guerre Moreau vs Montagu Norman & « Pompe à or française »",
    stat: "7 % → 27 % de l'or mondial",
    body:
      "Une rivalité féroce oppose Émile Moreau (Banque de France) à Montagu Norman (Banque d'Angleterre), arbitrée par Benjamin Strong (NY Fed) et Hjalmar Schacht (Reichsbank). Entre 1927 et 1932, Paris accumule des devises puis convertit massivement en métal : la part française des réserves d'or mondiales bondit de 7 % à 27 % (« The French Gold Sink », Irwin 2012), contribuant à étrangler Londres. Quand la livre abandonne l'or le 21 sept. 1931, la Banque de France perd 2,35 Mds F sur ses £62 M (couverts par 2,1 Mds de bons CAA).",
    nuance:
      "La Banque de France n'est pas qu'un acteur intérieur : son accumulation stérilisée d'or a accéléré la déflation mondiale de 1929–1932.",
    sourceIds: ["P2-006", "BF-011", "P2-005"]
  },
  {
    id: "int-bri",
    date: "Mai 1930 – Mars 1939",
    title: "La BRI de Bâle : club des gouverneurs & test face à Lacroix-Riz",
    stat: "23,1 t d'or tchèque (mars 1939)",
    body:
      "Créée en mai 1930 à Bâle (500 M CHF-or, dirigée par Pierre Quesnay venu de la Banque de France, élu contre les voix allemandes), la BRI gère les réparations du Plan Young et sert de club mensuel discret aux gouverneurs. Deux réalités coexistent : elle coopère avec Schacht jusqu'en 1939 et exécute sous contrainte le transfert de 23,1 tonnes d'or tchécoslovaque (5,6–6 M £) le 18 mars 1939 (puis restitue ~3,7 t d'or pillé en 1948) — mais elle est impuissante dès la fin des réparations en 1931.",
    nuance:
      "Tri critique : des compromissions bancaires réelles et documentées (Hansard 11 juil. 1939), mais rien qui prouve un « gouvernement mondial synarchique » piloté par fiches policières tardives.",
    sourceIds: ["P2-006", "BF-023"]
  },
  {
    id: "int-tripartite",
    date: "25 septembre 1936",
    title: "L'accord tripartite Londres–Washington–Paris : les Trésors prennent la main",
    stat: "35 $/oz · Dévaluation encadrée",
    body:
      "La dévaluation du franc par Léon Blum (loi du 1er oct. 1936) n'est pas un acte isolé : elle est négociée secrètement entre Henry Morgenthau (Trésor US), Neville Chamberlain (Londres) et Vincent Auriol (avec Mönick, Baumgartner, Rueff). L'accord du 25 septembre affirme la primauté de la « prospérité intérieure » et refuse les dévaluations compétitives.",
    nuance:
      "Tournant historique majeur : le centre de gravité monétaire mondial bascule des gouverneurs de banques centrales privées vers les Trésors nationaux.",
    sourceIds: ["P2-006", "P2-003"]
  }
]

export interface WwiMatrixPoint {
  readonly year: string
  readonly notesBn: number
  readonly capBn: number
  readonly advancesBn: number
  readonly russianBondsBn: number
  readonly wholesaleIdx: number
  readonly fxGbp: number
}

export const WWI_MATRIX_SERIES: ReadonlyArray<WwiMatrixPoint> = [
  { year: "1913", notesBn: 5.71, capBn: 6.8, advancesBn: 0.0, russianBondsBn: 0.0, wholesaleIdx: 102.1, fxGbp: 25.25 },
  { year: "1914", notesBn: 10.04, capBn: 12.0, advancesBn: 3.6, russianBondsBn: 0.0, wholesaleIdx: 103.8, fxGbp: 25.12 },
  { year: "1915", notesBn: 13.31, capBn: 15.0, advancesBn: 5.0, russianBondsBn: 0.63, wholesaleIdx: 142.8, fxGbp: 26.49 },
  { year: "1916", notesBn: 16.68, capBn: 18.0, advancesBn: 7.4, russianBondsBn: 1.8, wholesaleIdx: 192.2, fxGbp: 28.06 },
  { year: "1917", notesBn: 22.34, capBn: 24.0, advancesBn: 12.5, russianBondsBn: 3.22, wholesaleIdx: 267.2, fxGbp: 27.46 },
  { year: "1918", notesBn: 30.25, capBn: 33.0, advancesBn: 17.15, russianBondsBn: 3.53, wholesaleIdx: 346.2, fxGbp: 26.76 },
  { year: "1919", notesBn: 37.28, capBn: 40.0, advancesBn: 25.5, russianBondsBn: 3.76, wholesaleIdx: 363.9, fxGbp: 32.35 },
  { year: "1920", notesBn: 37.9, capBn: 41.0, advancesBn: 26.6, russianBondsBn: 3.98, wholesaleIdx: 520.2, fxGbp: 52.05 },
  { year: "1921", notesBn: 36.49, capBn: 41.0, advancesBn: 24.6, russianBondsBn: 4.14, wholesaleIdx: 352.2, fxGbp: 51.63 },
  { year: "1922", notesBn: 36.36, capBn: 41.0, advancesBn: 23.6, russianBondsBn: 4.36, wholesaleIdx: 333.5, fxGbp: 54.01 },
  { year: "1923", notesBn: 37.91, capBn: 41.0, advancesBn: 23.3, russianBondsBn: 4.58, wholesaleIdx: 427.6, fxGbp: 75.23 },
  { year: "1924", notesBn: 40.6, capBn: 41.0, advancesBn: 22.6, russianBondsBn: 4.87, wholesaleIdx: 498.8, fxGbp: 84.35 }
]

export const POLE2_SERIES: ReadonlyArray<Pole2AnnualPoint> = [
  {
    year: "1924",
    fxGbpAvg: 84.35,
    fxGbpPeak: 117.1,
    discountRateMax: 7.0,
    discountRateEnd: 7.0,
    notesBn: 40.6,
    goldBn: 3.68,
    stateAdvancesBn: 22.6,
    regime: "Cours forcé (or compté à la parité 1803)",
    highlight: "1re bataille du franc (emprunt Morgan mars 1924) ; faux bilans systématiques dès mars pour masquer le dépassement du plafond de 41 Mds.",
    sourceIds: ["P2-001", "P2-005"]
  },
  {
    year: "1925",
    fxGbpAvg: 101.3,
    fxGbpPeak: 129.2,
    discountRateMax: 7.0,
    discountRateEnd: 6.0,
    notesBn: 51.09,
    goldBn: 3.68,
    stateAdvancesBn: 35.95,
    regime: "Cours forcé · Plafond relevé 41 → 58,5 Mds",
    highlight: "Avril 1925 : la Banque (Robineau, Rothschild, Wendel) publie le vrai bilan (43,00 Mds) et fait tomber le cabinet Herriot le 10 avril.",
    sourceIds: ["P2-001", "P2-005"]
  },
  {
    year: "1926",
    fxGbpAvg: 149.82,
    fxGbpPeak: 243.0,
    discountRateMax: 7.5,
    discountRateEnd: 6.5,
    notesBn: 52.91,
    goldBn: 3.68,
    stateAdvancesBn: 36.0,
    regime: "Panique juil. (243 F/£) → Stabilisation de fait (20 déc.)",
    highlight: "Pic de la livre à 243 F le 21 juillet (chute Herriot II) ; arrivée de Poincaré et d'Émile Moreau ; taux record à 7,5 % le 31 juillet.",
    sourceIds: ["BF-011", "P2-005"]
  },
  {
    year: "1927",
    fxGbpAvg: 123.88,
    discountRateMax: 6.5,
    discountRateEnd: 4.0,
    notesBn: 56.55,
    goldBn: 3.68,
    stateAdvancesBn: 24.55,
    regime: "Stabilisation de fait (~124 F/£)",
    highlight: "Rapatriement massif des capitaux ; taux abaissé de 6,5 % à 4,0 % ; accumulation de devises avant la loi monétaire.",
    sourceIds: ["BF-011", "P2-005"]
  },
  {
    year: "1928",
    fxGbpAvg: 124.11,
    discountRateMax: 4.0,
    discountRateEnd: 3.5,
    notesBn: 63.92,
    goldBn: 31.98,
    stateAdvancesBn: 3.2,
    regime: "RUPTURE 25 JUIN : Franc Poincaré (65,5 mg or = 1/5 de 1803)",
    highlight: "Moreau menace de démissionner pour imposer la stabilisation à 124,21 F/£ ; la réévaluation de l'or (3,68 → 28,99 Mds) efface les avances temporaires.",
    sourceIds: ["BF-011", "P2-005"]
  },
  {
    year: "1929",
    fxGbpAvg: 124.02,
    discountRateMax: 3.5,
    discountRateEnd: 3.5,
    notesBn: 68.57,
    goldBn: 41.67,
    stateAdvancesBn: 3.2,
    regime: "Étalon-or (Franc Poincaré · couverture ≥ 35 %)",
    highlight: "Année de prospérité ; afflux d'or vers Paris avant le krach de Wall Street d'octobre.",
    sourceIds: ["P2-005"]
  },
  {
    year: "1930",
    fxGbpAvg: 123.88,
    discountRateMax: 3.5,
    discountRateEnd: 2.5,
    notesBn: 76.44,
    goldBn: 53.58,
    stateAdvancesBn: 3.2,
    regime: "Étalon-or · Clément Moret gouverneur",
    highlight: "Détente des taux à 2,5 % ; l'encaisse-or dépasse 53 Mds.",
    sourceIds: ["P2-005"]
  },
  {
    year: "1931",
    fxGbpAvg: 115.69,
    discountRateMax: 2.5,
    discountRateEnd: 2.5,
    notesBn: 85.73,
    goldBn: 68.86,
    stateAdvancesBn: 3.2,
    regime: "Choc du 21 sept. : la livre quitte l'or (86 F/£ en déc.)",
    highlight: "Londres dévalue ; la Banque subit une perte de change sur ses livres sterling (couverte par 2,1 Mds de bons CAA) et se réfugie dans l'or.",
    sourceIds: ["P2-005"]
  },
  {
    year: "1932",
    fxGbpAvg: 89.27,
    discountRateMax: 2.5,
    discountRateEnd: 2.5,
    notesBn: 85.03,
    goldBn: 83.02,
    stateAdvancesBn: 3.2,
    regime: "Bloc-or · Franc fortement surévalué",
    highlight: "Sommet fin d'année de l'encaisse-or (83,02 Mds, quasi 100 % des billets !) pendant que l'économie s'enfonce dans la déflation.",
    sourceIds: ["P2-005"]
  },
  {
    year: "1933",
    fxGbpAvg: 84.21,
    discountRateMax: 2.5,
    discountRateEnd: 2.5,
    notesBn: 82.61,
    goldBn: 77.1,
    stateAdvancesBn: 3.2,
    regime: "Choc du 19 avr. : le dollar quitte l'or",
    highlight: "Roosevelt dévalue le dollar ; la France s'entête seule dans le Bloc-or.",
    sourceIds: ["P2-005"]
  },
  {
    year: "1934",
    fxGbpAvg: 76.72,
    discountRateMax: 3.0,
    discountRateEnd: 2.5,
    notesBn: 83.41,
    goldBn: 82.12,
    stateAdvancesBn: 3.2,
    regime: "Bloc-or · Déflation Doumergue",
    highlight: "48 heures après l'émeute du 6 février 1934, la Banque relève son taux à 3 % (8 févr.). L'or frôle son pic historique (82,64 Mds en mars 1935).",
    sourceIds: ["P2-005"]
  },
  {
    year: "1935",
    fxGbpAvg: 74.25,
    discountRateMax: 6.0,
    discountRateEnd: 5.0,
    notesBn: 81.15,
    goldBn: 66.3,
    stateAdvancesBn: 3.2,
    regime: "Crise Flandin (mai) & Laval (nov.) · Bons du Trésor cachés",
    highlight: "Vrai veto par instrument : taux matraqué de 2,5 % à 6 % en 5 jours (23–28 mai) pour obtenir les pleins pouvoirs ; chute de Flandin le 31 mai ; -15,8 Mds d'or sur l'année.",
    sourceIds: ["P2-005", "P2-002"]
  },
  {
    year: "1936",
    fxGbpAvg: 81.3,
    fxGbpPeak: 105.15,
    discountRateMax: 6.0,
    discountRateEnd: 2.0,
    notesBn: 89.34,
    goldBn: 60.36,
    stateAdvancesBn: 20.9,
    regime: "RUPTURE 1er OCT. : Franc Auriol (43–49 mg) & Loi du 24 juil.",
    highlight: "Les 2/3 des fuites d'or (-20,7 sur -32,5 Mds ; creux à 50,11 Mds le 25 sept.) ont lieu AVANT mai 1936. Zéro veto (+24 Mds à 2 ‰ le 18 juin), loi du 24 juillet, puis dévaluation le 1er oct.",
    sourceIds: ["P2-002", "P2-003", "P2-005"]
  }
]

export const POLE2_CLASHES: ReadonlyArray<Pole2Clash> = [
  {
    id: "cl-1925",
    period: "Acte I · Avril 1925",
    title: "Cartel des gauches (Herriot) : le veto comptable et parlementaire",
    direction: "banque_vers_etat",
    directionTag: "Banque → État (chute d'Herriot)",
    summary:
      "Sans fermer les guichets ni relever les taux, la Banque transforme la fin des « faux bilans » en bombe parlementaire qui renverse Édouard Herriot en quatre jours.",
    facts: [
      "6 avril 1925 : démarche à l'Élysée (Robineau, Rothschild, Wendel).",
      "7 avril : convention de +4 Mds assortie d'une lettre comminatoire transmise aux Commissions financières.",
      "8–9 avril : publication du bilan réel global (43 004 762 000 F > plafond légal de 41 Mds) → chute d'Herriot le 10 avril."
    ],
    sourceIds: ["P2-001", "P2-005"]
  },
  {
    id: "cl-1926",
    period: "Acte II · Juil. 1926 – Juin 1928",
    title: "Livre à 243 F, arrivée Poincaré–Moreau et duel sur la stabilisation",
    direction: "mixte",
    directionTag: "Banque vs État & vs Régents",
    summary:
      "Le 21 juillet 1926, la livre touche 243 F et l'ultimatum légaliste d'Émile Moreau fait tomber Herriot II. Mais en juin 1928, c'est contre Poincaré ET contre les régents revalorisateurs que Moreau impose la stabilisation légale par menace de démission.",
    facts: [
      "31 juillet 1926 : taux d'escompte au pic absolu de 7,5 % ; stabilisation de fait à ~124 F/£ dès le 20 déc. 1926.",
      "Juin 1928 : Moreau met sa démission dans la balance pour fixer le franc à 65,5 mg d'or (~1/5 du franc germinal).",
      "29 juin 1928 : la plus-value comptable sur l'or (3,68 → 28,99 Mds) efface les 21,7 Mds d'avances temporaires."
    ],
    sourceIds: ["BF-011", "P2-005"]
  },
  {
    id: "cl-1935",
    period: "Acte III · Mai 1935",
    title: "Crise Flandin : le vrai veto par instrument monétaire (2,5 % → 6 % en 5 jours)",
    direction: "banque_vers_etat",
    directionTag: "Banque → État (veto par taux & bons)",
    summary:
      "Souvent éclipsé par 1925 et 1936, mai 1935 est le cas d'école le plus net : après avoir limogé Moret en janvier, Flandin se heurte à son successeur Tannery et à la Régence qui matraquent les taux et conditionnent le réescompte aux pleins pouvoirs déflationnistes.",
    facts: [
      "23–28 mai 1935 : hausse éclair du taux de 2,5 % → 3 % → 4 % → 6 % (+3,5 pts en 5 jours) le jour du débat à la Chambre.",
      "23 mai : la Banque subordonne son soutien au vote des pleins pouvoirs et à un programme de redressement budgétaire → chute de Flandin le 31 mai.",
      "À partir du 28 mai 1935 : début du réescompte caché de bons du Trésor (jusqu'à 12,21 Mds le 12 juin 1936), tandis que 2/3 de l'hémorragie d'or surviennent AVANT mai 1936."
    ],
    sourceIds: ["P2-005", "P2-002"]
  },
  {
    id: "cl-1936",
    period: "Acte IV · Mai–octobre 1936",
    title: "Front populaire : capitulation sans veto, loi du 24 juillet et franc Auriol",
    direction: "etat_vers_banque",
    directionTag: "État → Banque (fin des 200 familles)",
    summary:
      "L'ancienne Régence ne bloque pas Léon Blum (+1,5 Md le 22 mai, +750 M le 15 juin, +24 Mds à 2 ‰ le 18 juin) et se voit évincée par la loi du 24 juillet — mais la contrainte extérieure de l'étalon-or force Blum à dévaluer le 1er octobre.",
    facts: [
      "15 & 18 juin 1936 : Duchemin et Rothschild votent +750 M, puis la Régence approuve 24 Mds d'avances à 0,2 %.",
      "24 juillet & 13 août 1936 : 1 actionnaire = 1 voix sans procuration, banquiers exclus du Conseil général de 20 membres (propriété privée maintenue jusqu'en 1945).",
      "1er octobre 1936 : creux d'or à 50,11 Mds (25 sept.) → dévaluation du franc Auriol (accord tripartite Londres–Washington–Paris)."
    ],
    sourceIds: ["P2-002", "P2-003", "P2-005"]
  }
]

export const POLE2_ACTORS: ReadonlyArray<Pole2Actor> = [
  {
    id: "wendel",
    name: "François de Wendel (1874–1949)",
    role: "Régent (Fauteuil 11, 1913–1936) · Président du Comité des forges · Député puis Sénateur",
    camp: "regent",
    portrait:
      "Figure tutélaire de la sidérurgie lorraine et cible privilégiée de la campagne contre les « 200 familles ». Acteur de premier plan de la démarche à l'Élysée en avril 1925 et partisan rigide de l'étalon-or.",
    mythVsFact:
      "Ses carnets privés publiés par Jean-Noël Jeanneney (1976) démentent une toute-puissance sans faille : dès mai 1936, il se sait impuissant à bloquer le Front populaire et ne pose aucune « condition » le 22 mai (PVCG19360522).",
    sourceIds: ["P2-001", "P2-002"]
  },
  {
    id: "rothschild",
    name: "Baron Édouard de Rothschild (1868–1949)",
    role: "Régent (Fauteuil 9, 1906–1936) · Banque Rothschild Frères · Compagnie du Nord",
    camp: "regent",
    portrait:
      "Petit-fils de James (entré en France seulement en 1811–1817 ; Alphonse 1er régent Rothschild en 1855). Présent à l'Élysée le 6 avril 1925 avec Robineau et Wendel.",
    mythVsFact:
      "Preuve primaire sur PVCG19360522 & 0615 : en mai–juin 1936, loin de mener un sabotage frontal des avances, il vote +1,5 Md (22 mai) puis soutient et vote +750 M demandés par Vincent Auriol (15 juin).",
    sourceIds: ["P2-001", "P2-002"]
  },
  {
    id: "ernest-mallet",
    name: "Ernest Mallet (1863–1956)",
    role: "Régent (Fauteuil 3, 1905–1936) · 4e génération sans interruption depuis 1800 !",
    camp: "regent",
    portrait:
      "Le trait d'union vivant entre nos deux pôles : arrière-petit-fils de Guillaume Mallet (nommé en 1800), il incarne 136 ans de présence continue au 3e fauteuil de régent, de Bonaparte à Léon Blum.",
    mythVsFact:
      "Le 30 juillet 1936 (PVCG19360730, primaire_lu), il lit au nom des régents sortants une protestation solennelle contre la loi du 24 juillet — confirmant la citation d'Annie Lacroix-Riz (n. 78) tout en corrigeant sa cote (Reg. 126, non 127).",
    sourceIds: ["BF-001", "P2-002", "BF-023"]
  },
  {
    id: "duchemin",
    name: "René Duchemin (1875–1963)",
    role: "Régent (Fauteuil 15, 1933–1936) · PDG de Kuhlmann · Président de la CGPF",
    camp: "regent",
    portrait:
      "Chef de la chimie lourde et du patronat français (CGPF), membre du Comité des experts de 1926, signataire des accords Matignon (8 juin 1936) avec Léon Blum.",
    mythVsFact:
      "Approuve encore le réescompte de +750 M le 15 juin 1936 (PVCG19360615, omis par Lacroix-Riz n. 74), avant d'être débarqué de la présidence de la CGPF à l'automne 1936 par l'aile dure du patronat.",
    sourceIds: ["P2-002", "BF-023"]
  },
  {
    id: "robineau-moreau",
    name: "Georges Robineau (1920–26) & Émile Moreau (1926–30)",
    role: "Gouverneurs de la Banque de France",
    camp: "gouverneur",
    portrait:
      "Deux visages opposés du gouvernorat : Robineau, issu du sérail, s'aligne sur les régents en avril 1925 et est limogé en juin 1926 ; Moreau, grand commis de l'État, mate à la fois la panique de 1926 et les régents revalorisateurs en 1928.",
    mythVsFact:
      "Preuve que le pouvoir de révocation gouvernemental (hérité de 1806) reste réel : 3 gouverneurs sont révoqués en 10 ans (Robineau 1926, Moret janv. 1935, Tannery juin 1936).",
    sourceIds: ["P2-001", "BF-011", "P2-005"]
  },
  {
    id: "moret-tannery-labeyrie",
    name: "Clément Moret (1930–35), Jean Tannery (1935–36) & Émile Labeyrie (1936–37)",
    role: "Les trois gouverneurs de la tourmente déflationniste et du Front populaire",
    camp: "gouverneur",
    portrait:
      "Moret, gardien inflexible du Bloc-or, est révoqué par Flandin (2 janv. 1935) ; Tannery mène le bras de fer de mai 1935 (taux à 6 %) mais vote les concours de mai 1936 avant d'être remplacé par Labeyrie (6 juin 1936), qui applique la réforme du 24 juillet.",
    mythVsFact:
      "En mai 1936 (PVCG19360514), Tannery impose des mesures anti-spéculation aux banques de la place (« scrupuleusement observées ») — fait vérifié sur PV et omis par les récits d'une complicité univoque.",
    sourceIds: ["P2-002", "P2-003", "P2-005"]
  }
]
