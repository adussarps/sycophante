import type {
  DossierEntrySpec,
  DossierNavItem,
  DossierTimelineSpec,
  PieceEvidenceBlock,
  SectionGapSpec,
  WorkfileLink
} from "../framework/dossierTemplate.ts"
import type { ClaimVerdict, LayerKind } from "../framework/types.ts"

export type Dossier02PageId =
  | "d2_entree"
  | "d2_s1"
  | "d2_s2"
  | "d2_s3"
  | "d2_s4"
  | "d2_s5"
  | "d2_s6"
  | "d2_s7"
  | "d2_a1"
  | "d2_a2"
  | "d2_a3"

export const DOSSIER02_NAV_ITEMS: ReadonlyArray<DossierNavItem> = [
  { id: "d2_entree", kind: "entry", code: "00", shortTitle: "Grande frise" },
  {
    id: "d2_s1",
    kind: "section",
    code: "1",
    dateLabel: "1945–1973",
    shortTitle: "Le Circuit",
    question:
      "Comment l'État finance-t-il la reconstruction avec un bilan central contenu à 13,2 % du PIB ?"
  },
  {
    id: "d2_s3",
    kind: "section",
    code: "2",
    dateLabel: "1948–1983",
    shortTitle: "La contrainte extérieure",
    question:
      "Pourquoi le franc dévalue-t-il neuf fois malgré le contrôle des changes, jusqu'à l'épuisement des réserves en mars 1983 ?"
  },
  {
    id: "d2_s4",
    kind: "section",
    code: "3",
    dateLabel: "1973",
    shortTitle: "Le mythe de 1973",
    question:
      "Que dit l'article 19 de la loi du 3 janvier 1973, et pourquoi 36 milliards d'avances subsistent-ils encore fin 1992 ?"
  },
  {
    id: "d2_s5",
    kind: "section",
    code: "4",
    dateLabel: "1984–1990",
    shortTitle: "La mise en marché",
    question:
      "Pourquoi Bercy construit-il seul les OAT, le MATIF et les SVT avant même le traité de Maastricht ?"
  },
  {
    id: "d2_s6",
    kind: "section",
    code: "5",
    dateLabel: "Août–Déc. 1993",
    shortTitle: "La censure",
    question:
      "Pourquoi le Conseil constitutionnel censure-t-il l'indépendance le 3 août 1993 avant son entrée en vigueur le 1er janvier 1994 ?"
  },
  {
    id: "d2_s7",
    kind: "section",
    code: "6",
    dateLabel: "2008–2025",
    shortTitle: "Le bilan central",
    question:
      "Comment l'Eurosystème rachète-t-il 830 milliards de dette française sans lever le veto de Francfort ni éviter le choc comptable de 2023–2025 ?"
  },
  {
    id: "d2_s2",
    kind: "transversal",
    code: "T1",
    dateLabel: "Débats",
    shortTitle: "Ce qui est contesté",
    question:
      "Sur quels points le mythe de 1973, la mémoire officielle et la lecture franco-française cèdent-ils aux textes ?"
  },
  {
    id: "d2_a1",
    kind: "annex",
    code: "A1",
    shortTitle: "Les récits et l'écart"
  },
  {
    id: "d2_a2",
    kind: "annex",
    code: "A2",
    shortTitle: "Inventaire et contrôle"
  },
  {
    id: "d2_a3",
    kind: "annex",
    code: "A3",
    shortTitle: "Archives et chantiers ouverts"
  }
]

const W2 = (file: string, label: string): WorkfileLink => ({
  label,
  repoPath: `enquetes/02-banque-de-france-1945-2025/analyses/${file}`
})

export const DOSSIER02_ENTRY: DossierEntrySpec = {
  code: "02",
  title: "Banque de France, 1945–2025",
  question:
    "Quand et par quels textes l'État cesse-t-il de financer sa trésorerie par sa propre banque centrale : en 1973, entre 1984 et 1986, ou en 1993 ?",
  answer:
    "Non en 1973 : l'article 19 de la loi du 3 janvier 1973 maintient les avances au Trésor et la convention du 17 septembre fixe un plafond de 20,5 milliards dont 10,5 gratuits. La mise en marché s'opère entre 1984 et 1990 sous impulsion de Bercy, et la rupture juridique intervient le 3 août 1993 (censure 93-324 DC) avant l'entrée en vigueur du 1er janvier 1994.",
  contested: [
    {
      label: "Récit sur la loi de 1973",
      statement:
        "impute la hausse de la dette à l'article 25 de 1973 ; la dette reste à 21,1 % du PIB en 1980 et 36,03 milliards d'avances subsistent fin 1992.",
      sourceIds: ["MOD-004", "MOD-005", "MOD-021"]
    },
    {
      label: "Mémoire officielle BdF et BCE",
      statement:
        "décrit l'indépendance comme une neutralité technique ; la décision 93-324 DC la qualifie de transfert politique et la BCE exerce un veto direct en 2011 et 2015.",
      sourceIds: ["MOD-008", "MOD-022", "MOD-023"]
    },
    {
      label: "Thèse d'un basculement purement interne",
      statement:
        "explique la réforme par la seule doctrine de Bercy ; les archives étrangères montrent le choc Volcker (19,93 % en 1981) et l'épuisement des réserves en mars 1983.",
      sourceIds: ["MOD-028"]
    }
  ],
  proofStatus: "provisoire",
  proofDetail:
    "Vingt-huit pièces du bordereau (lois verbatim, décision 93-324 DC, arrêts européens, comptes INSEE, AFT, BCE et BdF, 47 pièces étrangères déclassifiées) établissent la chronologie des trois régimes. La série annuelle continue des concours directs 1945–1993, les délibérations du Conseil national du crédit (ABF 1427200301) et le dossier Vide-Gousset (ABF 1280200801 AR 411) restent à ouvrir en salle.",
  firstSectionId: "d2_s1",
  firstSectionLabel: "Ouvrir l'épisode 1 (1945–1973)",
  updatedLabel: "Mis à jour déc. 2026"
}

export const DOSSIER02_TIMELINE: DossierTimelineSpec = {
  spanLabel: "1945–2025",
  storyIn30s: [
    {
      period: "1945–1973",
      text: "Nationalisée fin 1945, la Banque de France encadre le Circuit du Trésor : les banques doivent placer une part de leurs dépôts en bons de l'État pour financer la reconstruction sans faire tourner la planche à billets."
    },
    {
      period: "1948–1983",
      text: "Malgré le contrôle des changes, le franc subit neuf dévaluations jusqu'en mars 1983, quand les réserves de change s'épuisent face à la hausse mondiale des taux d'intérêt."
    },
    {
      period: "1973–1993",
      text: "Contrairement au mythe, la loi de 1973 n'interdit pas les avances au Trésor (36 milliards subsistent fin 1992). Bercy crée un marché moderne de la dette en 1984–1990, puis Maastricht interdit les avances directes en janvier 1994."
    },
    {
      period: "2008–2025",
      text: "Dans la zone euro, la Banque centrale européenne rachète massivement la dette sur le marché secondaire tout en gardant un pouvoir de conditionnalité, jusqu'au choc comptable provoqué par la remontée des taux en 2023–2025."
    }
  ],
  stripTitle: "Trajectoire de la dette publique en % du PIB (1950–2025)",
  stripSubtitle:
    "Série INSEE et comptes longs (MOD-012) : reflux sous le Circuit (27,4 % à 15,2 %), stagnation après 1973 (21,1 % en 1980), décollage après le choc Volcker puis 115,7 % fin 2025.",
  stripUnit: "Dette publique en % du PIB · cliquer un jalon",
  stripPoints: [
    { year: "1950", label: "Circuit", value: 27.4, targetId: "d2_s1" },
    { year: "1970", label: "Point bas", value: 15.2, targetId: "d2_s1" },
    { year: "1980", label: "Après 1973", value: 21.1, targetId: "d2_s4" },
    { year: "1983", label: "Mars 1983", value: 27.4, targetId: "d2_s3", alert: true },
    { year: "1990", label: "Marché OAT", value: 36.5, targetId: "d2_s5" },
    { year: "1993", label: "Censure DC", value: 47.9, targetId: "d2_s6", alert: true },
    { year: "2008", label: "Crise", value: 68.2, targetId: "d2_s7" },
    { year: "2020", label: "PEPP Covid", value: 114.8, targetId: "d2_s7", alert: true },
    { year: "2025", label: "115,7 % PIB", value: 115.7, targetId: "d2_s7", alert: true }
  ],
  episodes: [
    {
      id: "d2_s1",
      startYear: 1945,
      endYear: 1973,
      dateLabel: "1945–1973",
      code: "1",
      title: "Le Circuit",
      question:
        "Comment l'État finance-t-il la reconstruction avec un bilan central contenu à 13,2 % du PIB ?",
      summary:
        "Nationalisée au 1er janvier 1946, la Banque encadre un système de répression financière (planchers de bons du Trésor à 25 % puis 20 %, crédit dirigé) tout en gardant une autonomie publique de friction (Baumgartner 1952).",
      whatChanges:
        "L'État nationalise la Banque de France et oblige les banques commerciales à immobiliser jusqu'à 25 % de leurs dépôts en bons du Trésor pour financer la reconstruction.",
      triggersNext:
        "Ce financement captif réduit la dette en pourcentage du PIB mais alimente l'inflation et expose le franc aux crises de change.",
      quote:
        "A compter du 1er janvier 1946, la Banque de France est nationalisée. […] Les actions de la Banque sont transférées à l'État, qui les détient en propriété.",
      quoteSourceId: "MOD-001",
      quoteCote: "Loi n° 45-015 du 2 décembre 1945, art. 1er · JORF 3 déc. 1945",
      quoteKind: "statute",
      depthLabel: "2 pièces · 1 graphique · bilan 13,2 % PIB"
    },
    {
      id: "d2_s3",
      startYear: 1948,
      endYear: 1983,
      dateLabel: "1948–1983",
      code: "2",
      title: "La contrainte extérieure",
      question:
        "Pourquoi le franc dévalue-t-il neuf fois malgré le contrôle des changes, jusqu'à l'épuisement des réserves en mars 1983 ?",
      summary:
        "Des contreparties du Plan Marshall à la guerre de l'or (1965–1966) renversée par Mai 1968 puis au choc Volcker (19,93 % en juillet 1981), les archives étrangères documentent l'étau de balance des paiements qui ferme l'ancien régime.",
      whatChanges:
        "À chaque poussée d'inflation ou fuite de capitaux, les réserves de devises fondent et imposent neuf dévaluations du franc jusqu'au choc des taux américains de 1981–1983.",
      triggersNext:
        "L'épuisement des réserves en mars 1983 rend intenable le vieux financement fermé et pousse Bercy à réformer entièrement l'emprunt public.",
      quote:
        "Entre le 15 août 1982 — date à laquelle les pressions sur le franc français sont réapparues — et le 21 mars 1983 les sorties ont été de l'ordre de $14 milliards",
      quoteSourceId: "MOD-028",
      quoteCote: "Renaud de La Genière, Comité des gouverneurs européens, 10 mai 1983",
      quoteKind: "archive",
      depthLabel: "47 pièces étrangères lues · 1 graphique"
    },
    {
      id: "d2_s4",
      startYear: 1973,
      endYear: 1973,
      dateLabel: "Janv.–Sept. 1973",
      code: "3",
      title: "Le mythe de 1973",
      question:
        "Que dit l'article 19 de la loi du 3 janvier 1973, et pourquoi 36 milliards d'avances subsistent-ils encore fin 1992 ?",
      summary:
        "Loin d'interdire les avances au Trésor, la loi n° 73-7 les maintient expressément à l'article 19 ; la convention du 17 septembre consolide 20,5 milliards dont 10,5 gratuits, et l'encours atteint encore 36,03 milliards fin 1992.",
      whatChanges:
        "La loi de janvier 1973 codifie les statuts de la Banque mais maintient explicitement les prêts au Trésor (20,5 milliards dont 10,5 gratuits), sans rompre la trajectoire de la dette.",
      triggersNext:
        "Puisque 1973 n'a pas coupé le financement public, le basculement effectif vers les marchés financiers se joue onze ans plus tard, à Bercy.",
      quote:
        "Les concours de trésorerie apportés par la Banque au Trésor public s'élèvent à un montant maximum de 20,5 milliards de francs. Dans la limite de 10,5 milliards de francs, ces concours ne sont pas rémunérés.",
      quoteSourceId: "MOD-005",
      quoteCote: "Convention du 17 septembre 1973, art. 2 · Rapport Sénat n° 90",
      quoteKind: "statute",
      depthLabel: "3 pièces verbatim · 1 graphique · 1970–1996",
      contestedTargetId: "d2_s2",
      contestedTag: "Récit confronté"
    },
    {
      id: "d2_s5",
      startYear: 1984,
      endYear: 1990,
      dateLabel: "1984–1990",
      code: "4",
      title: "La mise en marché",
      question:
        "Pourquoi Bercy construit-il seul les OAT, le MATIF et les SVT avant même le traité de Maastricht ?",
      summary:
        "De la loi bancaire du 24 janvier 1984 à la levée du contrôle des changes (1990), la Direction du Trésor bâtit un marché obligataire standardisé qui finance aujourd'hui 115,7 % du PIB dont 55,4 % détenus par des non-résidents.",
      whatChanges:
        "Entre 1984 et 1990, Bercy crée des emprunts d'État standardisés vendus aux enchères aux investisseurs internationaux et lève le contrôle des changes pour abaisser le coût de la dette.",
      triggersNext:
        "L'État se finance désormais sur un marché obligataire ouvert, préparant l'inscription juridique de l'indépendance dans le traité de Maastricht.",
      quote:
        "Sont abrogés […] la loi n° 45-015 du 2 décembre 1945 relative à la nationalisation de la Banque de France et des grandes banques et à l'organisation du crédit, à l'exception de ses articles 1er, 3, 6, 7 et 8.",
      quoteSourceId: "MOD-006",
      quoteCote: "Loi bancaire n° 84-46 du 24 janvier 1984, art. 94 · JORF",
      quoteKind: "statute",
      depthLabel: "2 pièces · 1 graphique dette et détenteurs"
    },
    {
      id: "d2_s6",
      startYear: 1993,
      endYear: 1993,
      dateLabel: "Août–Déc. 1993",
      code: "5",
      title: "La censure",
      question:
        "Pourquoi le Conseil constitutionnel censure-t-il l'indépendance le 3 août 1993 avant son entrée en vigueur le 1er janvier 1994 ?",
      summary:
        "La décision 93-324 DC établit que la politique monétaire appartient au Gouvernement (art. 20–21) et ne peut être transférée que par l'entrée en vigueur du traité de Maastricht ; l'interdiction absolue des avances s'applique le 1er janvier 1994.",
      whatChanges:
        "Le Conseil constitutionnel rappelle que la monnaie relève du gouvernement tant que le traité de Maastricht n'est pas en vigueur ; au 1er janvier 1994, les prêts directs à l'État sont définitivement interdits.",
      triggersNext:
        "Cette interdiction du financement direct prépare le passage à l'euro et déplace le levier monétaire vers les rachats de titres sur le marché secondaire.",
      quote:
        "Considérant que la définition de la politique monétaire est un élément essentiel et indissociable de la politique économique générale dont la détermination et la conduite incombent au Gouvernement",
      quoteSourceId: "MOD-008",
      quoteCote: "Conseil constitutionnel, Décision n° 93-324 DC, 3 août 1993, cons. 8",
      quoteKind: "statute",
      depthLabel: "2 pièces constitutionnelles et légales verbatim",
      contestedTargetId: "d2_s2",
      contestedTag: "Récit confronté"
    },
    {
      id: "d2_s7",
      startYear: 2008,
      endYear: 2025,
      dateLabel: "2008–2025",
      code: "6",
      title: "Le bilan central",
      question:
        "Comment l'Eurosystème rachète-t-il 830 milliards de dette française sans lever le veto de Francfort ni éviter le choc comptable de 2023–2025 ?",
      summary:
        "Le marché secondaire (rachats PSPP et PEPP) porte le bilan de la Banque de France à 2 042,8 milliards d'euros fin 2021 mais maintient la conditionnalité supranationale (2011, 2015), avant que la hausse des taux ne creuse -17,9 milliards d'euros de résultat ordinaire en 2024.",
      whatChanges:
        "Pour contenir les crises de 2011–2020, la Banque centrale européenne rachète massivement la dette française aux investisseurs, puis subit de lourdes pertes comptables quand les taux remontent en 2023–2025.",
      triggersNext:
        "Bilan du cycle : comparer ce cadre européen aux contre-champs de la Banque d'Angleterre et de la Réserve fédérale américaine (Annexe A3).",
      quote:
        "Given the current circumstances, the Governing Council decided to maintain the ceiling to the provision of emergency liquidity assistance (ELA) to Greek banks at the level decided on Friday (26 June 2015).",
      quoteSourceId: "MOD-023",
      quoteCote: "ECB Press Release, 28 juin 2015 · pr150628.en.html",
      quoteKind: "statute",
      depthLabel: "4 pièces · 1 graphique 2021–2025",
      mirrorTag: "Contre-champ : Bank of England et Fed",
      mirrorTargetId: "d2_a3"
    }
  ],
  transversals: [
    {
      id: "d2_s2",
      kind: "confrontation",
      kicker: "Banc de confrontation",
      title: "Ce qui est contesté",
      summary:
        "Mythe de 1973, neutralité technique de l'Eurosystème et thèse d'un basculement purement franco-français confrontés aux textes.",
      sourceIds: ["MOD-004", "MOD-008", "MOD-022", "MOD-028"]
    },
    {
      id: "d2_a3",
      kind: "counterpart",
      kicker: "Contre-champ synchronisé",
      title: "Bank of England et Federal Reserve",
      summary:
        "Découvert souverain Ways and Means britannique (2020), transferts de la Banque d'Angleterre au Trésor, perte comptable différée (Deferred Asset) de la Fed (243,5 milliards de dollars fin 2025) et 47 pièces étrangères.",
      sourceIds: ["MOD-024", "MOD-025", "MOD-026"]
    },
    {
      id: "d2_a1",
      kind: "balance",
      kicker: "Confrontation verbatim",
      title: "Loi de 1973 article par article",
      summary:
        "Cinq écoles contemporaines et tableau article par article des dispositions de la loi n° 73-7 du 3 janvier 1973.",
      sourceIds: ["MOD-004", "MOD-005"]
    }
  ],
  annexes: [
    {
      id: "d2_a1",
      kind: "annex",
      kicker: "A1",
      title: "Les récits et l'écart",
      summary: "Cinq lectures confrontées et loi de 1973 article par article."
    },
    {
      id: "d2_a2",
      kind: "annex",
      kicker: "A2",
      title: "Inventaire et contrôle",
      summary: "Clause des trois régimes, bordereau des 28 pièces et limites."
    },
    {
      id: "d2_a3",
      kind: "annex",
      kicker: "A3",
      title: "Archives et chantiers ouverts",
      summary: "47 pièces étrangères, contre-champ BoE/Fed et acteurs."
    }
  ]
}

export interface Dossier02SectionSpec {
  readonly id: Dossier02PageId
  readonly code: string
  readonly dateLabel?: string
  readonly title: string
  readonly question: string
  readonly answer: string
  readonly contestedTargetId?: string
  readonly contestedTag?: string
  readonly blocks: ReadonlyArray<PieceEvidenceBlock>
  readonly chartTitle?: string
  readonly chartCaption?: string
  readonly chartSourceIds?: ReadonlyArray<string>
  readonly noChartNote?: string
  readonly gap: SectionGapSpec
  readonly workfiles: ReadonlyArray<WorkfileLink>
}

export const D2_SECTION_1: Dossier02SectionSpec = {
  id: "d2_s1",
  code: "1",
  dateLabel: "1945–1973",
  title: "Le Circuit",
  question:
    "Comment l'État finance-t-il la reconstruction avec un bilan central contenu à 13,2 % du PIB ?",
  answer:
    "Par un système administré de répression financière (l'État fixe des taux bas et oblige les banques à lui prêter) plutôt que par la planche à billets : nationalisation du 2 décembre 1945, planchers obligatoires de bons du Trésor (25 % des dépôts bancaires immobilisés dès 1948, 20 % en 1961, supprimés en 1967), contrôle des changes et crédit sélectif du Conseil national du crédit.",
  blocks: [
    {
      contextBefore:
        "La loi du 2 décembre 1945 transfère la propriété intégrale de la Banque de France à l'État au 1er janvier 1946 en indemnisant les actionnaires par obligations négociables, tout en organisant le crédit dirigé avec le Trésor.",
      pieceHeading: "Loi n° 45-015 du 2 décembre 1945, article 1er",
      sourceId: "MOD-001",
      cote: "JORF 3 déc. 1945 · Légifrance LEGITEXT000006072686",
      folio: "Art. 1er et 2",
      date: "2 décembre 1945",
      quoteKind: "statute",
      pieceSays:
        "A compter du 1er janvier 1946, la Banque de France est nationalisée. Elle continue à assurer seule l'émission des billets de banque sur l'ensemble du territoire métropolitain. Les actions de la Banque sont transférées à l'État, qui les détient en propriété. Les conseillers et censeurs désignés par les actionnaires cessent d'exercer leurs fonctions le 31 décembre 1945.",
      pieceContext:
        "À partir du 30 septembre 1948, les banques commerciales doivent immobiliser 25 % de leurs dépôts en bons du Trésor (ramenés à 20 % en 1961 puis supprimés en 1967 sous Michel Debré, MOD-003). Sur 1949–2006, le bilan de la Banque de France reste à 13,2 % du PIB en moyenne (MOD-016), tandis que la dette publique reflue de 27,4 % du PIB en 1950 à 15,2 % en 1970.",
      conclusion:
        "Le Circuit du Trésor finance la reconstruction par répression financière et gel des liquidités bancaires, pas par une planche à billets illimitée.",
      cannotDraw:
        "Ce bilan contenu n'implique pas un financement sans coût : l'inflation et la contrainte extérieure pèsent sur toute la période."
    },
    {
      contextBefore:
        "Même nationalisée à 100 %, la Banque de France conserve une autonomie publique de friction. Face à 17 % d'inflation en 1951 et à la demande de 25 milliards d'anciens francs d'avances (250 millions de nouveaux francs après 1960) formulée par Edgar Faure le 28 février 1952, le gouverneur Wilfrid Baumgartner publie le lendemain une lettre-remontrance retentissante.",
      pieceHeading: "Lettre-remontrance de Wilfrid Baumgartner à Edgar Faure (29 février 1952)",
      sourceId: "MOD-019",
      cote: "Paris Match n° 156 (8 mars 1952) · Feiertag (IGPDE 2006, ch. VIII)",
      folio: "Paris Match n° 156, 8 mars 1952",
      date: "29 février 1952",
      quoteKind: "archive",
      pieceSays:
        "Les Français se croient riches alors qu'ils sont pauvres. L'ouvrier comme l'agriculteur, comme l'industriel et l'État lui-même se partagent les responsabilités de la crise.",
      pieceContext:
        "Selon le témoignage de François Bloch-Lainé, cet affrontement public marque le « dernier éclat d'un astre éclipsé » : le centre de gravité du crédit passe au Trésor, sans réduire la Banque à un simple guichet passif.",
      conclusion:
        "Sous le Circuit, le Trésor pilote le financement administré mais la Banque nationalisée conserve une capacité publique d'alerte."
    }
  ],
  chartTitle: "Bilan BdF (% PIB) et dette publique (1950–2020)",
  chartCaption:
    "À gauche : taille moyenne du bilan de la Banque de France rapportée au PIB (13,2 % sous le Circuit 1949–2006 face à 68,2 % en juin 2020). À droite : reflux de la dette publique de 1950 à 1970 avant le virage des années 1980.",
  chartSourceIds: ["MOD-016", "MOD-012", "MOD-003"],
  gap: {
    text:
      "Les procès-verbaux complets du Conseil national du crédit (ABF 1427200301 AR 1–372) et la série annuelle continue des concours directs 1945–1973 restent à dépouiller en salle aux Archives de la Banque de France.",
    sourceIds: ["MOD-002", "MOD-003"]
  },
  workfiles: [
    W2("01-circuit-du-tresor-1945-1973.md", "Le Circuit du Trésor 1945–1973 (01)"),
    W2("04b-hommes-et-coulisses-1945-2025.md", "Hommes et coulisses 1945–2025 (04b)")
  ]
}

export const D2_SECTION_2_HEADER = {
  code: "T1",
  title: "Ce qui est contesté",
  question:
    "Sur quels points le mythe de 1973, la mémoire officielle et la lecture franco-française cèdent-ils aux textes ?",
  answer:
    "Trois récits se partagent l'interprétation des quatre-vingts dernières années : la légende de la loi du 3 janvier 1973, la mémoire officielle d'une indépendance purement technique et la lecture purement franco-française du tournant des années 1980. Les textes de loi et les archives déclassifiées corrigent chacun des trois."
} as const

export interface D2ContestedBlock {
  readonly id: string
  readonly heading: string
  readonly layer: LayerKind
  readonly holds: string
  readonly breaks: string
  readonly sourceIds: ReadonlyArray<string>
}

export const D2_SECTION_2_BLOCKS: ReadonlyArray<D2ContestedBlock> = [
  {
    id: "d2c_1973",
    heading: "Le récit souverainiste sur la loi du 3 janvier 1973",
    layer: "interpretation",
    holds:
      "Une rupture juridique interdisant le financement monétaire direct et transférant la souveraineté monétaire existe bien dans le droit français.",
    breaks:
      "Elle ne date pas de 1973 mais de vingt ans plus tard (1992–1994). L'article 19 de la loi n° 73-7 maintient les avances au Trésor, la convention du 17 septembre 1973 consolide 20,5 milliards de francs dont 10,5 gratuits, et 36,03 milliards d'avances subsistent encore fin 1992.",
    sourceIds: ["MOD-004", "MOD-005", "MOD-021"]
  },
  {
    id: "d2c_memoire",
    heading: "Mémoire officielle d'une banque techniquement neutre",
    layer: "memoire",
    holds:
      "L'ancrage anti-inflationniste et la crédibilité de l'euro abaissent fortement le taux apparent de la dette française, de 6,4 % en 1996 à 1,25 % en 2020.",
    breaks:
      "Le Conseil constitutionnel (93-324 DC) constate lui-même que la politique monétaire est indissociable de la politique économique du Gouvernement ; en crise souveraine, la BCE prescrit des réformes nationales (lettres du 5 août 2011) et gèle la liquidité bancaire d'un État membre (Grèce, 28 juin 2015).",
    sourceIds: ["MOD-008", "MOD-013", "MOD-022", "MOD-023"]
  },
  {
    id: "d2c_interne",
    heading: "Thèse d'un basculement purement interne ou bruxellois",
    layer: "interpretation",
    holds:
      "La Direction du Trésor (Debré en 1967, Bérégovoy en 1984–1986, Balladur en 1986–1988) conçoit et exécute elle-même les instruments de la dette de marché (OAT, MATIF, SVT).",
    breaks:
      "Ce choix n'est ni hors sol ni imposé ex nihilo par Bruxelles : les archives américaines et allemandes déclassifiées documentent l'étau externe du choc Volcker (19,93 % en juillet 1981), l'épuisement des réserves en mars 1983 et les conditions de la Bundesbank du 19 septembre 1990.",
    sourceIds: ["MOD-006", "MOD-018", "MOD-028"]
  }
]

export const D2_SECTION_2_GAP: SectionGapSpec = {
  text:
    "Les archives internes de la Direction du Trésor (CAEF, série B) pour 1983–1993 et les comptes rendus du Conseil des gouverneurs de la BCE (clos trente ans) restent à confronter aux 47 pièces étrangères déjà lues.",
  sourceIds: ["MOD-002", "MOD-018", "MOD-028"]
}

export const D2_SECTION_2_WORKFILES: ReadonlyArray<WorkfileLink> = [
  W2("02-mythe-1973-et-bascule-beregovoy-1973-1993.md", "Mythe de 1973 et bascule Bérégovoy (02)"),
  W2("03-maastricht-censure-1993-et-eurosysteme-1992-2025.md", "Maastricht, censure 1993 et Eurosystème (03)"),
  W2("05a-coulisses-etrangeres-1979-1992-volcker-1983-maastricht.md", "Coulisses étrangères 1979–1992 (05a)")
]

export const D2_SECTION_3: Dossier02SectionSpec = {
  id: "d2_s3",
  code: "2",
  dateLabel: "1948–1983",
  title: "La contrainte extérieure",
  question:
    "Pourquoi le franc dévalue-t-il neuf fois malgré le contrôle des changes, jusqu'à l'épuisement des réserves en mars 1983 ?",
  answer:
    "Parce qu'une économie ouverte ne peut défendre indéfiniment sa parité par la seule réglementation interne : six dévaluations sous le Circuit (1945–1969), revente de 925 millions de dollars d'or après Mai 1968, puis choc Volcker (19,93 % en juillet 1981) et 14 milliards de dollars de sorties jusqu'en mars 1983.",
  blocks: [
    {
      contextBefore:
        "Les archives américaines déclassifiées (23 câbles FRUS, 3 notes CIA CREST et 4 comptes rendus FOMC) montrent la limite externe du Circuit, de la conditionnalité Marshall jusqu'à la « guerre de l'or » de 1965–1966. Dès le 17 mars 1965, le secrétaire au Trésor Douglas Dillon rend compte à Lyndon Johnson des conversions françaises en or.",
      pieceHeading: "Câble FRUS de Douglas Dillon à Lyndon Johnson (17 mars 1965) et retournement de 1968",
      sourceId: "MOD-027",
      cote: "FRUS 1964–68 Vol. VIII, Doc. 53, 99 et 203 · U.S. Treasury Bulletin janv. 1971",
      folio: "FRUS Vol. VIII, Doc. 53 (17 mars 1965)",
      date: "17 mars 1965",
      quoteKind: "archive",
      pieceSays:
        "We have backgrounded the financial press thoroughly so that the drop in the gold stock should be attributed to France.",
      pieceContext:
        "Entre 1965 et 1966, Paris convertit 1 485,1 millions de dollars en or auprès de Washington (~1 320 tonnes rapatriées via l'opération Vide-Gousset) au point que Washington étudie dès 1966 une « inconvertibilité sélective ». Mais Mai 1968 fait perdre près de 3 milliards de dollars de réserves et force la France à revendre 925 millions de dollars d'or au Trésor américain en 1968–1969 avant la sixième dévaluation du 9 août 1969 et la fermeture du guichet-or de Camp David le 15 août 1971.",
      conclusion:
        "Même sous contrôle des changes strict, la balance des paiements impose six dévaluations entre 1945 et 1969 et renverse en deux ans les gains de la guerre de l'or."
    },
    {
      contextBefore:
        "Douze ans plus tard, la relance française de 1981–1982 percute de front le resserrement de la Réserve fédérale (bande Fed Funds portée à 16–22 % le 18 mai 1981, pic hebdomadaire à 19,93 % en juillet 1981). Devant ses homologues européens le 10 mai 1983, le gouverneur Renaud de La Genière chiffre l'hémorragie qui précède le tournant de la rigueur.",
      pieceHeading: "Bilan du gouverneur Renaud de La Genière à Bâle (10 mai 1983)",
      sourceId: "MOD-028",
      cote: "Archives BCE, Comité des gouverneurs (176e séance) · FOMC 18 mai 1981 · Décision 83/298/CEE",
      folio: "176e séance du Comité des gouverneurs, 10 mai 1983",
      date: "10 mai 1983",
      quoteKind: "archive",
      pieceSays:
        "Entre le 15 août 1982 — date à laquelle les pressions sur le franc français sont réapparues — et le 21 mars 1983 les sorties ont été de l'ordre de $14 milliards dont la moitié environ a été récupérée entre le 21 mars et début mai 1983.",
      pieceContext:
        "Dès le 7 janvier 1983, une note à l'Élysée constatait que les réserves étaient « constituées en totalité par des ressources empruntées ». Après trois dévaluations en dix-huit mois, le prêt communautaire de 4 milliards d'Écus (16 mai 1983) grave dans le droit européen le plafond de 3 % de déficit et la désindexation.",
      conclusion:
        "Le tournant de mars 1983 est dicté par l'épuisement des réserves propres sous le choc Volcker et la conditionnalité du prêt européen, avant même les réformes financières de Bercy."
    }
  ],
  chartTitle: "Dévaluations du franc et réserves d'or (1945–1983)",
  chartCaption:
    "En haut : ampleur des neuf dévaluations du franc entre décembre 1945 et mars 1983 (six sous le Circuit du Trésor, trois sous le Système monétaire européen). En bas : guerre de l'or (+1 485 millions de dollars en 1965–1966) puis revente (-925 millions de dollars en 1968–1969).",
  chartSourceIds: ["MOD-003", "MOD-027", "MOD-028"],
  gap: {
    text:
      "Le dossier d'archive de l'opération Vide-Gousset (ABF 1280200801 AR 411) et les mémorandums français de mars 1983 au CAEF (série B) restent à consulter en salle pour croiser les sources américaines et allemandes.",
    sourceIds: ["MOD-027", "MOD-028"]
  },
  workfiles: [
    W2("04a-coulisses-americaines-1947-1971-marshall-or-de-gaulle-nixon.md", "Coulisses américaines 1947–1971 (04a)"),
    W2("05a-coulisses-etrangeres-1979-1992-volcker-1983-maastricht.md", "Coulisses étrangères 1979–1992 (05a)"),
    W2("01-circuit-du-tresor-1945-1973.md", "Le Circuit du Trésor 1945–1973 (01)")
  ]
}

export const D2_SECTION_4: Dossier02SectionSpec = {
  id: "d2_s4",
  code: "3",
  dateLabel: "Janv.–Sept. 1973",
  title: "Le mythe de 1973",
  question:
    "Que dit l'article 19 de la loi du 3 janvier 1973, et pourquoi 36 milliards d'avances subsistent-ils encore fin 1992 ?",
  answer:
    "L'article 19 maintient explicitement les avances et prêts à l'État par convention approuvée au Parlement, et la convention du 17 septembre 1973 ouvre 20,5 milliards de concours dont 10,5 milliards sans intérêt. L'article 25 interdit seulement au Trésor d'escompter ses propres effets, et 36,03 milliards d'avances subsistent encore au 31 décembre 1992.",
  contestedTargetId: "d2_s2",
  contestedTag: "Récit confronté",
  blocks: [
    {
      contextBefore:
        "La lecture verbatim de l'article 19 de la loi n° 73-7 et de l'article 2 de sa convention d'application suffit à trancher un débat qui dure depuis près de vingt ans.",
      pieceHeading: "Loi n° 73-7 du 3 janvier 1973 (art. 19) et convention du 17 septembre 1973 (art. 2)",
      sourceId: "MOD-005",
      cote: "JORF 4 janv. 1973 (MOD-004) · Rapport Sénat 1973–1974 n° 90 (MOD-005)",
      folio: "Loi n° 73-7 art. 19, 24, 25 ; convention art. 2",
      date: "3 janvier & 17 septembre 1973",
      quoteKind: "statute",
      pieceSays:
        "ARTICLE 2. — Les concours de trésorerie apportés par la Banque au Trésor public s'élèvent à un montant maximum de 20,5 milliards de francs. Dans la limite de 10,5 milliards de francs, ces concours ne sont pas rémunérés. À concurrence de 10 milliards de francs, ils sont rémunérés au taux le plus bas pratiqué par la Banque à l'occasion de ses interventions les plus récentes, au jour le jour ou à très court terme, sur le marché monétaire.",
      pieceContext:
        "L'article 19 de la loi n° 73-7 (MOD-004) prévoit expressément ces conventions d'avances et l'article 24 autorise l'achat de créances sur l'État ; seul l'article 25 reprend la règle de 1936 interdisant au Trésor de présenter lui-même ses effets à l'escompte (se faire avancer directement du liquide sur ses propres bons par la Banque). Sept ans après la loi, la dette publique reste à 21,1 % du PIB (1980).",
      conclusion:
        "La loi du 3 janvier 1973 ne supprime ni les avances au Trésor (art. 19) ni les achats de titres publics (art. 24) ; elle ne déclenche pas la hausse de la dette publique."
    },
    {
      contextBefore:
        "Vingt ans plus tard, lorsque la France prépare l'entrée en vigueur du traité de Maastricht, le rapport du sénateur Jean Arthuis sur l'apurement des concours de la Banque au Trésor confirme que le guichet ouvert en 1973 fonctionne toujours.",
      pieceHeading: "Rapport Sénat n° 404 (Jean Arthuis, 6 juillet 1993) — Concours au 31 décembre 1992",
      sourceId: "MOD-021",
      cote: "Sénat 1992–1993, Rapport n° 404 · Loi n° 93-944 (23 juil. 1993)",
      folio: "pp. 18–19",
      page: 18,
      date: "6 juillet 1993",
      quoteKind: "archive",
      pieceSays:
        "L'article 2 de la convention du 10 juin 1993 organise le remboursement des concours au Trésor public, s'élevant à 36,03 milliards au 31 décembre 1992. Le montant de ces concours résulte de l'enveloppe maximale de 20,5 milliards de francs, augmentée des pertes du Fonds de stabilisation des changes, liées notamment à la politique du « franc fort ».",
      pieceContext:
        "Ces 36,03 milliards sont apurés en 1993 par 12,03 milliards prélevés sur la réserve de réévaluation de l'or et 24 milliards remboursés sur dix ans. Quant à l'indépendance du gouverneur, Olivier Wormser avait été remplacé dès juin 1974 après une tribune critique dans Le Figaro (MOD-020).",
      conclusion:
        "En 1974 comme en 1992, le gouverneur reste révocable et les avances directes restent actives ; la bascule juridique ne date pas de 1973."
    }
  ],
  chartTitle: "Dette publique et charge d'intérêts en % du PIB (1970–1996)",
  chartCaption:
    "Cinq à sept ans après la loi de janvier 1973, la dette publique stagne encore à 21,4 % (1978) et 21,1 % du PIB (1980). L'envolée intervient après 1981 avec le choc des taux réels et les déficits récurrents.",
  chartSourceIds: ["MOD-012", "MOD-013", "MOD-004"],
  gap: {
    text:
      "La série annuelle complète des tirages effectifs au compte courant du Trésor à la Banque de France entre 1974 et 1992 (entre le plancher de 0 F au S1 1983 et les 36,03 Mds F de fin 1992) reste à reconstituer sur bilans annuels BdF.",
    sourceIds: ["MOD-005", "MOD-021"]
  },
  workfiles: [
    W2("02-mythe-1973-et-bascule-beregovoy-1973-1993.md", "Mythe de 1973 et bascule Bérégovoy (02)"),
    W2("04b-hommes-et-coulisses-1945-2025.md", "Hommes et coulisses 1945–2025 (04b)")
  ]
}

export const D2_SECTION_5: Dossier02SectionSpec = {
  id: "d2_s5",
  code: "4",
  dateLabel: "1984–1990",
  title: "La mise en marché",
  question:
    "Pourquoi Bercy construit-il seul les OAT, le MATIF et les SVT avant même le traité de Maastricht ?",
  answer:
    "Pour capter l'épargne internationale et réduire la prime de risque après l'épuisement des réserves de 1983 : la loi bancaire de 1984 abroge le cadre dirigiste de 1945, puis Pierre Bérégovoy et Édouard Balladur créent les OAT (1985), le MATIF (1986), les SVT (1987) et lèvent le contrôle des changes (1990). Fin 2025, 55,4 % de la dette négociable est détenue par des non-résidents.",
  blocks: [
    {
      contextBefore:
        "Après le tournant de mars 1983, la Direction du Trésor remplace délibérément le financement administré par un marché obligataire liquide. L'acte fondateur est l'abrogation quasi totale du dispositif dirigiste de 1945.",
      pieceHeading: "Loi bancaire n° 84-46 du 24 janvier 1984, article 94",
      sourceId: "MOD-006",
      cote: "JORF 25 janv. 1984 · JORFTEXT000000504724, art. 94",
      folio: "Article 94",
      date: "24 janvier 1984",
      quoteKind: "statute",
      pieceSays:
        "Sont abrogés […] la loi n° 45-015 du 2 décembre 1945 relative à la nationalisation de la Banque de France et des grandes banques et à l'organisation du crédit, à l'exception de ses articles 1er, 3, 6, 7 et 8.",
      pieceContext:
        "Seule subsiste la propriété publique de la Banque. En trois ans, le Trésor crée les obligations assimilables du Trésor (OAT, 1985), ouvre le marché à terme financier (MATIF, février 1986), institue les spécialistes en valeurs du Trésor (SVT, 1987), supprime l'encadrement du crédit (1987) et lève totalement le contrôle des changes au 1er janvier 1990.",
      conclusion:
        "L'architecture de la dette de marché est construite par la Direction du Trésor entre 1984 et 1990, avant même le traité de Maastricht."
    },
    {
      contextBefore:
        "Quarante ans après cette mise en marché, les comptes de l'INSEE et les bulletins de l'Agence France Trésor chiffrent la taille de la dette négociable et la part détenue hors de France.",
      pieceHeading: "Insee Première n° 2106 et Bulletin mensuel AFT n° 425 (2025–2026)",
      sourceId: "MOD-014",
      cote: "BM AFT n° 425 (oct. 2025) et n° 428 · Insee Première 2106 (MOD-012)",
      folio: "Structure de détention T2 2025 ; dette fin 2025",
      date: "Octobre 2025 – Mai 2026",
      quoteKind: "statute",
      pieceSays:
        "Détention des titres de la dette négociable de l'État (2e trimestre 2025, en valeur de marché) : Non-résidents 55,4 % · Autres (français, incluant Eurosystème) 23,1 % · Établissements de crédit français 10,3 % · Compagnies d'assurance françaises 9,8 % · OPCVM français 1,7 %.",
      pieceContext:
        "Sur les bons à court terme (BTF, émis à moins d'un an), les non-résidents détiennent 82,5 % au T2 2025 (80,8 % au T3). La dette publique totale au sens de Maastricht atteint 115,7 % du PIB fin 2025 (3 460,1 milliards d'euros) puis 119,0 % au T2 2026 (3 595,5 milliards d'euros, MOD-012).",
      conclusion:
        "La mise en marché procure un accès profond à l'épargne mondiale, au prix d'une détention majoritaire de la dette négociable par des investisseurs non-résidents.",
      cannotDraw:
        "La part « non-résidents » agrège des fonds souverains, des banques centrales étrangères et des gestionnaires européens : elle ne permet pas de distinguer les porteurs finaux par nationalité."
    }
  ],
  chartTitle: "Dette publique (1978–2025) et détenteurs en 2025",
  chartCaption:
    "À gauche : trajectoire homogène INSEE de la dette publique au sens de Maastricht (21,4 % en 1978 à 115,7 % fin 2025). À droite : répartition de la détention négociable en 2025 (55,4 % de non-résidents).",
  chartSourceIds: ["MOD-012", "MOD-014"],
  gap: {
    text:
      "Les notes préparatoires de Bercy sur la création des OAT et des SVT (CAEF, série B 1984–1987) n'ont pas encore été ouvertes en salle ; la chronologie repose sur les textes légaux, les archives AFT et les travaux de Lemoine et Blancheton.",
    sourceIds: ["MOD-006", "MOD-014", "MOD-018"]
  },
  workfiles: [
    W2("02-mythe-1973-et-bascule-beregovoy-1973-1993.md", "Mythe de 1973 et bascule Bérégovoy (02)"),
    W2("05a-coulisses-etrangeres-1979-1992-volcker-1983-maastricht.md", "Coulisses étrangères 1979–1992 (05a)")
  ]
}

export const D2_SECTION_6: Dossier02SectionSpec = {
  id: "d2_s6",
  code: "5",
  dateLabel: "Août–Déc. 1993",
  title: "La censure",
  question:
    "Pourquoi le Conseil constitutionnel censure-t-il l'indépendance le 3 août 1993 avant son entrée en vigueur le 1er janvier 1994 ?",
  answer:
    "Parce que la politique monétaire relève des articles 20 et 21 de la Constitution tant que le traité de Maastricht n'est pas entré en vigueur. La décision 93-324 DC du 3 août 1993 prouve par texte que l'indépendance est un transfert politique ; l'interdiction absolue des avances et l'indépendance entrent en vigueur le 1er janvier 1994.",
  contestedTargetId: "d2_s2",
  contestedTag: "Récit confronté",
  blocks: [
    {
      contextBefore:
        "Négocié sur la base des conditions posées par la Bundesbank le 19 septembre 1990 et ratifié par référendum le 20 septembre 1992 (51,04 % de oui), le traité de Maastricht n'est pas encore en vigueur lorsque le gouvernement Balladur fait voter dès l'été 1993 l'indépendance de la Banque de France. Le juge constitutionnel censure le texte.",
      pieceHeading: "Conseil constitutionnel · Décision n° 93-324 DC du 3 août 1993, cons. 8",
      sourceId: "MOD-008",
      cote: "Conseil constitutionnel, Décision n° 93-324 DC (cons. 3, 4, 8 et 10)",
      folio: "Considérants 8 et 10",
      date: "3 août 1993",
      quoteKind: "statute",
      pieceSays:
        "Considérant que la définition de la politique monétaire est un élément essentiel et indissociable de la politique économique générale dont la détermination et la conduite incombent au Gouvernement, sous la direction du Premier ministre, en vertu des dispositions constitutionnelles précitées ;",
      pieceContext:
        "Au considérant 10, le Conseil censure les dispositions organisant l'indépendance au motif qu'elles « ne peuvent être regardées comme résultant de l'application du Traité visé par l'article 88-2 » avant son entrée en vigueur effective (1er novembre 1993).",
      conclusion:
        "La décision 93-324 DC établit en droit positif que l'indépendance de la banque centrale constitue un transfert de prérogative constitutionnelle, et non un simple aménagement technique."
    },
    {
      contextBefore:
        "Les deux lois promulguées en août puis décembre 1993 fixent la date exacte de basculement du droit positif français, vingt ans après le mythe de 1973.",
      pieceHeading: "Loi n° 93-980 du 4 août 1993 (art. 3) et loi n° 93-1444 du 31 décembre 1993 (art. 1er)",
      sourceId: "MOD-009",
      cote: "JORFTEXT000000180850 (art. 3) · JORFTEXT000000361988 (art. 1er) · TFUE art. 123",
      folio: "Loi n° 93-980 art. 3 ; loi n° 93-1444 art. 1er",
      date: "4 août & 31 décembre 1993",
      quoteKind: "statute",
      pieceSays:
        "Il est interdit à la Banque de France d'autoriser des découverts ou d'accorder tout autre type de crédit au Trésor public ou à tout autre organisme ou entreprise publics. L'acquisition directe par la Banque de France de titres de leur dette est également interdite.",
      pieceContext:
        "L'article 35 abroge la loi de 1973 au 1er janvier 1994. Après l'entrée en vigueur de Maastricht le 1er novembre 1993, la loi du 31 décembre 1993 rétablit l'indépendance : le gouverneur « ne peut ni solliciter ni accepter d'instructions du Gouvernement ». L'article 123 TFUE proscrit l'acquisition directe sur le marché primaire mais laisse ouvert le marché secondaire.",
      conclusion:
        "L'interdiction absolue des avances au Trésor et l'indépendance statutaire entrent ensemble en vigueur le 1er janvier 1994, sur la base du traité ratifié par référendum."
    }
  ],
  noChartNote:
    "Épisode sans courbe : la rupture du 3 août 1993 au 1er janvier 1994 est une césure constitutionnelle et législative établie sur texte verbatim (93-324 DC, lois n° 93-980 et 93-1444), non un fait statistique.",
  gap: {
    text:
      "Les délibérations internes du Conseil constitutionnel sur la décision 93-324 DC ont été versées aux Archives nationales en 2018 (règle des 25 ans) et restent à consulter pour éclairer l'arbitrage exact entre les articles 20–21 et 88-2.",
    sourceIds: ["MOD-008", "MOD-009"]
  },
  workfiles: [
    W2("03-maastricht-censure-1993-et-eurosysteme-1992-2025.md", "Maastricht, censure 1993 et Eurosystème (03)"),
    W2("05a-coulisses-etrangeres-1979-1992-volcker-1983-maastricht.md", "Coulisses étrangères 1979–1992 (05a)"),
    W2("04b-hommes-et-coulisses-1945-2025.md", "Hommes et coulisses 1945–2025 (04b)")
  ]
}

export const D2_SECTION_7: Dossier02SectionSpec = {
  id: "d2_s7",
  code: "6",
  dateLabel: "2008–2025",
  title: "Le bilan central",
  question:
    "Comment l'Eurosystème rachète-t-il 830 milliards de dette française sans lever le veto de Francfort ni éviter le choc comptable de 2023–2025 ?",
  answer:
    "En contournant l'article 123 TFUE par le marché secondaire (830,4 milliards d'euros de titres publics français rachetés au pic de 2022, bilan BdF à 2 042,8 milliards), tout en gardant la liquidité subordonnée à Francfort (2011, 2015). Lorsque les taux remontent en 2022–2024, le résultat ordinaire plonge à -17,9 milliards en 2024 avant un apurement 2025 de +9,7 milliards repris sur la réserve d'or et devises.",
  blocks: [
    {
      contextBefore:
        "Entre 2015 et 2022, les achats cumulés de dette publique française (PSPP + PEPP) culminent à 830,4 milliards d'euros et abaissent la charge d'intérêts au plancher historique de 1,3–1,4 % du PIB en 2020. Le 5 mai 2020, la Cour constitutionnelle de Karlsruhe conteste l'arrêt Weiss de la CJUE sur ce contournement.",
      pieceHeading: "Bundesverfassungsgericht (Karlsruhe) · Arrêt du 5 mai 2020",
      sourceId: "MOD-011",
      cote: "BVerfG 2 BvR 859/15 (version française officielle) · BCE PSPP/PEPP CSV (MOD-015)",
      folio: "2 BvR 859/15, 5 mai 2020",
      date: "5 mai 2020",
      quoteKind: "statute",
      pieceSays:
        "Dans la mesure où l'arrêt de la Cour de justice du 11 décembre 2018 considère qu'il n'y a pas violation de l'article 123, paragraphe 1, TFUE, cette appréciation suscite de sérieuses objections.",
      pieceContext:
        "Le bilan de la Banque de France atteint 2 042,8 milliards d'euros fin 2021 (68,2 % du PIB dès juin 2020, soit plus de cinq fois la moyenne du Circuit du Trésor, MOD-016), avant le reflux du resserrement quantitatif (650 milliards d'euros de titres publics fin 2025, MOD-015).",
      conclusion:
        "Sous QE européen, le bilan central devient le premier acheteur de dette publique sur le marché secondaire, tout en ouvrant un conflit constitutionnel non résolu."
    },
    {
      contextBefore:
        "Ce retour du bilan géant ne restitue aucune souveraineté nationale : en crise souveraine, la BCE conditionne son soutien à des réformes nationales (lettres confidentielles du 5 août 2011 à Zapatero et Berlusconi, MOD-022) ou gèle la liquidité d'urgence d'un État membre.",
      pieceHeading: "Communiqué BCE du 28 juin 2015 (gel ELA grecque) et lettre Trichet du 5 août 2011",
      sourceId: "MOD-023",
      cote: "ECB Press Release pr150628 · Lettres L/MD/15/543 · Lettre 5 août 2011 (MOD-022)",
      folio: "pr150628.en.html (28 juin 2015)",
      date: "5 août 2011 · 28 juin 2015",
      quoteKind: "statute",
      pieceSays:
        "Given the current circumstances, the Governing Council decided to maintain the ceiling to the provision of emergency liquidity assistance (ELA) to Greek banks at the level decided on Friday (26 June 2015).",
      pieceContext:
        "Quatre ans plus tôt (5 août 2011, MOD-022), Jean-Claude Trichet écrivait en « STRICTLY CONFIDENTIAL » à Madrid que des réformes du travail et des salaires étaient « essential » quarante-huit heures avant de réactiver les achats souverains. En contre-champ, le 9 avril 2020, HM Treasury et la Bank of England réactivaient explicitement leur découvert souverain « Ways and Means » (MOD-024).",
      conclusion:
        "À la différence de la Bank of England et de la Federal Reserve, l'Eurosystème exerce une conditionnalité politique directe sur les États membres en crise."
    },
    {
      contextBefore:
        "À partir de 2022, le relèvement des taux directeurs à 4 % renverse l'équilibre comptable : la rémunération des réserves bancaires dépasse les coupons acquis pendant le QE, plongeant la Banque de France dans des pertes ordinaires inédites.",
      pieceHeading: "Rapport annuel 2024 et Comprendre les comptes 2025 de la Banque de France",
      sourceId: "MOD-017",
      cote: "Présentation RA 2024 p. 2 · Comprendre les comptes 2025 (mars 2026) · Cour des comptes",
      folio: "RA 2024 p. 2 ; comptes 2025",
      page: 2,
      date: "Mars 2025 & Mars 2026",
      quoteKind: "statute",
      pieceSays:
        "Les revenus monétaires nets sont restés fortement déficitaires en 2024 à un montant comparable à celui de 2023 : -15,3 G€ contre -14,9 G€ en 2023. […] Résultat ordinaire : -17,9 G€ après -12,4 G€ en 2023 […] couvert par une reprise du FRG à hauteur de 10,1 G€, soit un résultat net de -7,7 G€.",
      pieceContext:
        "En 2025, malgré un revenu monétaire encore négatif (-5,2 milliards d'euros), la Banque affiche +8,1 milliards net en reprenant 9,7 milliards sur la réserve RRRODE adossée au stock d'or (257 milliards d'euros de plus-values latentes), tandis que la charge d'intérêts de la dette publique remonte à 64,7 milliards d'euros (2,2 % du PIB).",
      conclusion:
        "Le retournement des taux transfère des dizaines de milliards vers la rémunération des réserves bancaires, prive l'État de dividendes et mobilise la réserve d'or pour apurer le bilan."
    }
  ],
  chartTitle: "Bilan BdF, achats QE/PEPP et choc comptable (2021–2025)",
  chartCaption:
    "À gauche : reflux du bilan de la Banque de France (2 042,8 à 1 521 milliards d'euros) et des encours PSPP+PEPP France après le pic de 830 milliards d'euros en 2022. À droite : résultat ordinaire et résultat net BdF de 2021 à 2025 (apurement 2025 par reprise sur réserve d'or RRRODE +9,7 milliards d'euros).",
  chartSourceIds: ["MOD-015", "MOD-016", "MOD-017"],
  gap: {
    text:
      "Les comptes rendus des séances du Conseil des gouverneurs de la BCE de 2011, 2015 et 2022–2024 restent soumis au délai de trente ans ; l'analyse repose sur les communiqués, les lettres déclassifiées et les comptes certifiés.",
    sourceIds: ["MOD-017", "MOD-022", "MOD-023"]
  },
  workfiles: [
    W2("03-maastricht-censure-1993-et-eurosysteme-1992-2025.md", "Maastricht, censure 1993 et Eurosystème (03)"),
    W2("05b-veto-supranational-et-contre-champ-boe-fed.md", "Veto supranational et contre-champ BoE et Fed (05b)")
  ]
}

// ============================================================================
// Annexe A1 — Les récits et l'écart (5 écoles + mise à plat de 1973)
// ============================================================================

export interface D2SchoolRow {
  readonly id: string
  readonly school: string
  readonly authors: string
  readonly layer: LayerKind
  readonly verdict: ClaimVerdict
  readonly verdictLabel: string
  readonly holds: string
  readonly gap: string
  readonly sourceIds: ReadonlyArray<string>
}

export const D2_A1_SCHOOLS: ReadonlyArray<D2SchoolRow> = [
  {
    id: "d2sc_1973",
    school: "Récit souverainiste populaire (loi de 1973)",
    authors: "Étienne Chouard et reprises militantes (depuis 2008)",
    layer: "interpretation",
    verdict: "refute",
    verdictLabel: "Réfuté sur 1973, validé sur 1993–1994",
    holds: "Une rupture juridique interdisant le financement direct et cédant la souveraineté monétaire existe bien.",
    gap: "Déplacée de vingt ans : l'art. 19 maintient les avances, la convention de sept. 1973 consolide 20,5 milliards de francs (dont 10,5 gratuits) et la dette reste à 21,1 % du PIB en 1980.",
    sourceIds: ["MOD-004", "MOD-005", "MOD-008", "MOD-009", "MOD-012"]
  },
  {
    id: "d2sc_officiel",
    school: "Mémoire institutionnelle BdF et BCE",
    authors: "Banque de France, BCE, Rapport Delors (1989)",
    layer: "memoire",
    verdict: "tronque",
    verdictLabel: "Confirmé sur les taux, tronqué sur le pouvoir",
    holds: "La crédibilité de l'euro fait reculer le taux apparent de la dette de 6,4 % (1996) à 1,25 % (2020).",
    gap: "Lisse la censure 93-324 DC, les lettres d'août 2011, le gel ELA grec de juin 2015 et les -30,2 milliards d'euros de revenu monétaire cumulé en 2023–2024.",
    sourceIds: ["MOD-008", "MOD-013", "MOD-017", "MOD-022", "MOD-023"]
  },
  {
    id: "d2sc_lemoine",
    school: "Socio-histoire de la dette publique",
    authors: "Benjamin Lemoine (2016), Laure Quennouëlle-Corre",
    layer: "interpretation",
    verdict: "confirme",
    verdictLabel: "Confirmé sur pièces",
    holds: "Bercy construit lui-même l'ordre de la dette de marché (Debré 1967, puis Bérégovoy et Balladur 1984–1987).",
    gap: "Minore parfois le poids autonome de la contrainte extérieure (neuf dévaluations 1945–1983, choc Volcker à 19,93 %).",
    sourceIds: ["MOD-003", "MOD-006", "MOD-014", "MOD-018", "MOD-028"]
  },
  {
    id: "d2sc_monnet",
    school: "Histoire monétaire archivistique",
    authors: "Éric Monnet (2018), Olivier Feiertag, Bertrand Blancheton",
    layer: "interpretation",
    verdict: "confirme",
    verdictLabel: "Confirmé sur pièces",
    holds: "Sous le Circuit, la Banque pilote un crédit dirigé anti-inflationniste (bilan 13,2 % PIB) avec autonomie de friction (Baumgartner 1952).",
    gap: "En insistant sur les continuités techniques, atténue parfois la rupture constitutionnelle et cambiste de 1993–1999.",
    sourceIds: ["MOD-002", "MOD-003", "MOD-016", "MOD-018", "MOD-019"]
  },
  {
    id: "d2sc_critique",
    school: "Économie politique critique",
    authors: "Michel Aglietta, André Orléan, Frédéric Lordon",
    layer: "interpretation",
    verdict: "confirme",
    verdictLabel: "Confirmé sur la tension structurelle",
    holds: "La séparation entre monnaie supranationale et souverains fiscaux génère des tensions judiciaires (Karlsruhe 2020) et politiques (Grèce 2015).",
    gap: "Sous-estime parfois le coût d'une sortie unilatérale dans un pays endetté à 115,7 % du PIB et financé à 55 % par des non-résidents.",
    sourceIds: ["MOD-010", "MOD-011", "MOD-014", "MOD-015", "MOD-023"]
  }
]

// ============================================================================
// Annexe A2 — Clause de commensurabilité et doutes
// ============================================================================

export const D2_COMMENSURABILITY: ReadonlyArray<{
  readonly regime: string
  readonly period: string
  readonly rules: string
  readonly constraint: string
}> = [
  {
    regime: "Circuit du Trésor et Bretton Woods",
    period: "1945–1973",
    rules: "Planchers de bons du Trésor (25 % puis 20 %), correspondants captifs (CDC, CCP), encadrement du crédit et contrôle des changes strict.",
    constraint: "Inflation chronique et crises de balance des paiements sanctionnées par six dévaluations majeures entre 1945 et 1969."
  },
  {
    regime: "Changes flottants, SME et mise en marché",
    period: "1973–1998",
    rules: "Suppression progressive des outils administrés, loi bancaire 1984, OAT (1985), MATIF (1986), SVT (1987), fin du contrôle des changes (1990), Maastricht et lois de 1993.",
    constraint: "Choc Volcker (1979–1981), trois dévaluations en 1981–1983, réserves épuisées en mars 1983 et taux réels élevés jusqu'en 1996."
  },
  {
    regime: "Eurosystème sans État fédéral",
    period: "1999–2025",
    rules: "Disparition de la dévaluation nationale, interdiction du marché primaire (art. 123 TFUE), mais achats massifs sur le marché secondaire (PSPP et PEPP).",
    constraint: "Liquidité conditionnée au Conseil des gouverneurs de Francfort, dépendance non-résidente (55 %) et choc des pertes centrales 2023–2024."
  }
]

// ============================================================================
// Annexe A3 — Archives étrangères, contre-champ BoE/Fed et salle de lecture
// ============================================================================

export const D2_FOREIGN_ARCHIVES_SUMMARY: ReadonlyArray<{
  readonly period: string
  readonly corpus: string
  readonly finding: string
  readonly sourceId: string
}> = [
  {
    period: "1947–1971",
    corpus: "30 pièces américaines lues (23 FRUS, 3 CIA CREST, 4 FOMC)",
    finding: "Contreparties du Plan Marshall ; guerre de l'or 1965–1966 (+1 485,1 M$ rapatriés depuis la Fed de New York par l'opération Vide-Gousset) ; retournement de Mai 1968 (-925 M$ d'or revendus aux États-Unis en 1968–1969) ; Camp David (15 août 1971).",
    sourceId: "MOD-027"
  },
  {
    period: "1979–1992",
    corpus: "17 pièces étrangères lues (5 FOMC, 3 CIA CREST, 4 FRUS, NSArchive, Bundesbank)",
    finding: "Choc Volcker (bande 16–22 % le 18 mai 1981, pic 19,93 %) ; sorties de 14 Mds$ d'août 1982 à mars 1983 et prêt CEE de 4 Mds d'Écus ; conditions de la Bundesbank du 19 sept. 1990 transposées aux art. 104–107 de Maastricht.",
    sourceId: "MOD-028"
  }
]

export const D2_READING_ROOM_PLAN: ReadonlyArray<{
  readonly priority: string
  readonly depot: string
  readonly cote: string
  readonly question: string
}> = [
  {
    priority: "P1",
    depot: "Archives historiques Banque de France",
    cote: "1427200301 AR 1–372 (Conseil national du crédit) et 1180200501 AR 5–6",
    question: "Consulter les délibérations internes du CNC et du Secrétariat général sur la fin du Circuit (1966–1987) et les bilans annuels des concours directs 1945–1993."
  },
  {
    priority: "P2",
    depot: "Archives historiques Banque de France",
    cote: "1280200801 AR 411 (Opération Vide-Gousset)",
    question: "Vérifier côté français le détail logistique et comptable des rapatriements d'or depuis la Fed de New York (1965–1966) et des reventes de 1968–1969."
  },
  {
    priority: "P3",
    depot: "CAEF (Savigny-le-Temple)",
    cote: "Direction du Trésor, série B (dette négociable 1984–1993)",
    question: "Documenter les arbitrages internes de Bercy sur la création des OAT, du MATIF et des SVT ainsi que le suivi journalier des réserves de mars 1983."
  },
  {
    priority: "P4",
    depot: "The National Archives (Kew)",
    cote: "TNA PREM19 (archives du Premier ministre britannique, 1983–1992)",
    question: "Confronter la lecture londonienne du tournant de mars 1983 et de la négociation monétaire de Maastricht aux pièces américaines et allemandes déjà lues."
  }
]

export const D2_ALL_WORKFILES: ReadonlyArray<WorkfileLink> = [
  W2("01-circuit-du-tresor-1945-1973.md", "Le Circuit du Trésor 1945–1973 (01)"),
  W2("02-mythe-1973-et-bascule-beregovoy-1973-1993.md", "Mythe de 1973 et bascule Bérégovoy (02)"),
  W2("03-maastricht-censure-1993-et-eurosysteme-1992-2025.md", "Maastricht, censure 1993 et Eurosystème (03)"),
  W2("04a-coulisses-americaines-1947-1971-marshall-or-de-gaulle-nixon.md", "Coulisses américaines 1947–1971 (04a)"),
  W2("04b-hommes-et-coulisses-1945-2025.md", "Hommes et coulisses 1945–2025 (04b)"),
  W2("05a-coulisses-etrangeres-1979-1992-volcker-1983-maastricht.md", "Coulisses étrangères 1979–1992 (05a)"),
  W2("05b-veto-supranational-et-contre-champ-boe-fed.md", "Veto supranational et contre-champ BoE et Fed (05b)")
]
