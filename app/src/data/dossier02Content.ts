import type {
  DossierEntrySpec,
  DossierNavItem,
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
  { id: "d2_entree", kind: "entry", code: "00", shortTitle: "Entrée" },
  {
    id: "d2_s1",
    kind: "section",
    code: "1",
    shortTitle: "Le Circuit",
    question: "Comment le Circuit du Trésor finance-t-il l'État de 1945 à 1973 ?"
  },
  {
    id: "d2_s2",
    kind: "section",
    code: "2",
    shortTitle: "Ce qui est contesté",
    question: "Sur quels points les récits de 1945–2025 cèdent-ils aux textes ?"
  },
  {
    id: "d2_s3",
    kind: "section",
    code: "3",
    shortTitle: "La contrainte extérieure",
    question: "Pourquoi le Circuit cède-t-il malgré le contrôle des changes ?"
  },
  {
    id: "d2_s4",
    kind: "section",
    code: "4",
    shortTitle: "Le mythe de 1973",
    question: "La loi du 3 janvier 1973 interdit-elle les avances au Trésor ?"
  },
  {
    id: "d2_s5",
    kind: "section",
    code: "5",
    shortTitle: "La mise en marché",
    question: "Qui construit l'ordre de la dette de marché entre 1984 et 1990 ?"
  },
  {
    id: "d2_s6",
    kind: "section",
    code: "6",
    shortTitle: "La censure",
    question: "Quelle décision acte le transfert de souveraineté monétaire ?"
  },
  {
    id: "d2_s7",
    kind: "section",
    code: "7",
    shortTitle: "Le bilan central",
    question: "Que change le retour du bilan géant sous QE puis le choc des taux ?"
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
    "Y a-t-il eu dépossession de la souveraineté monétaire, et à quelle date exacte ?",
  answer:
    "Non en 1973 : l'article 19 de la loi du 3 janvier 1973 maintient les avances au Trésor et la convention du 17 septembre fixe un plafond de 20,5 milliards dont 10,5 gratuits. Oui le 3 août 1993 : le Conseil constitutionnel censure l'indépendance au nom des articles 20 et 21, avant son entrée en droit le 1er janvier 1994 sur le fondement de Maastricht.",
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
  firstSectionLabel: "Lire la section 1",
  updatedLabel: "Mis à jour déc. 2026"
}

export interface Dossier02SectionSpec {
  readonly id: Dossier02PageId
  readonly code: string
  readonly title: string
  readonly question: string
  readonly answer: string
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
  title: "Le Circuit",
  question: "Comment le Circuit du Trésor finance-t-il l'État de 1945 à 1973 ?",
  answer:
    "Non par une planche à billets sans limite, mais par un système administré de répression financière : nationalisation du 2 décembre 1945, planchers obligatoires de bons du Trésor (25 % des dépôts bancaires dès 1948, ramenés à 20 % en 1961 puis supprimés en 1967), contrôle des changes et crédit sélectif du Conseil national du crédit, avec un bilan central contenu à 13,2 % du PIB.",
  blocks: [
    {
      contextBefore:
        "La nationalisation votée le 2 décembre 1945 transfère la propriété de la Banque de France à l'État au 1er janvier 1946, mais n'en fait pas un guichet monétaire discrétionnaire. Elle organise un partage précis entre le Trésor (François Bloch-Lainé) et le Conseil national du crédit.",
      pieceHeading: "Loi n° 45-015 du 2 décembre 1945 et planchers de bons du Trésor (1948–1967)",
      sourceId: "MOD-001",
      cote: "JORF 3 déc. 1945 · JO CEE 1961 P038 · Rapport MEC AN n° 6 (2015–2016)",
      folio: "Art. 1–2 ; planchers 25 % (1948), 20 % (1961), suppression (1967)",
      pieceSays:
        "Les actionnaires privés sont indemnisés en obligations à 3 % remboursables sur vingt ans. Dès 1948, les banques commerciales doivent immobiliser 25 % de leurs dépôts en bons du Trésor en compte courant. Sur 1949–2006, le bilan de la Banque de France reste en moyenne à 13,2 % du PIB (Bulletin BdF n° 234), pendant que la dette publique reflue de 27,4 % du PIB en 1950 à 15,2 % en 1970.",
      conclusion:
        "Le Circuit du Trésor finance la reconstruction par répression financière et gel des liquidités bancaires, pas par une planche à billets illimitée.",
      cannotDraw:
        "Ce bilan contenu n'implique pas un financement gratuit sans coût : l'inflation et la contrainte extérieure pèsent sur toute la période."
    },
    {
      contextBefore:
        "Même nationalisée à 100 %, la Banque de France conserve une capacité publique de friction face au gouvernement lorsque l'inflation et le déficit menacent la parité du franc.",
      pieceHeading: "Lettre-remontrance de Wilfrid Baumgartner à Edgar Faure (29 février 1952)",
      sourceId: "MOD-019",
      cote: "Feiertag (IGPDE 2006, ch. VIII) · Blancheton (GREThA 2013-21) · Paris Match n° 156",
      folio: "Paris Match n° 156 (8 mars 1952)",
      pieceSays:
        "Face à une inflation de 17 % en 1951 et à la demande d'avance de 25 milliards d'anciens francs formulée par Edgar Faure le 28 février 1952, le gouverneur Baumgartner adresse le lendemain une lettre publique exigeant le redressement budgétaire. François Bloch-Lainé parle du « dernier éclat d'un astre éclipsé ».",
      conclusion:
        "Sous le Circuit, le centre de gravité du crédit passe au Trésor, mais la Banque nationalisée conserve une autonomie publique de friction."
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
  code: "2",
  title: "Ce qui est contesté",
  question: "Sur quels points les récits de 1945–2025 cèdent-ils aux textes ?",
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
  code: "3",
  title: "La contrainte extérieure",
  question: "Pourquoi le Circuit cède-t-il malgré le contrôle des changes ?",
  answer:
    "Parce qu'une économie ouverte ne peut défendre indéfiniment sa monnaie par la réglementation interne : entre 1945 et 1969, la France dévalue six fois, perd 925 millions de dollars d'or en 1968–1969 après Mai 1968, puis subit le choc Volcker (19,93 % en juillet 1981) et trois dévaluations en dix-huit mois avant l'épuisement de ses réserves propres en mars 1983.",
  blocks: [
    {
      contextBefore:
        "Les archives américaines déclassifiées (23 câbles FRUS, 3 notes CIA CREST et 4 comptes rendus FOMC) éclairent l'envers externe du Circuit du Trésor, du Plan Marshall à la fin de Bretton Woods.",
      pieceHeading: "Guerre de l'or (1965–1966), retournement de Mai 1968 et Camp David (15 août 1971)",
      sourceId: "MOD-027",
      cote: "FRUS 1964–68 Vol. VIII (d99, d203) · FRUS 1969–76 Vol. III · ABF 1280200801 AR 411",
      folio: "FRUS Vol. VIII, doc. 99 et 203 ; U.S. Treasury Bulletin janv. 1971",
      pieceSays:
        "En 1965–1966, la France convertit 1 485,1 millions de dollars en or auprès des États-Unis (environ 1 320 tonnes, depuis la Fed de New York via l'opération Vide-Gousset). Dès Mai 1968, la crise fait perdre près de 3 milliards de dollars de réserves et oblige Paris à revendre 925 millions de dollars d'or au Trésor américain en 1968–1969 (62,3 % des achats de 1965–1966), avant la sixième dévaluation le 9 août 1969 et la suspension du dollar-or le 15 août 1971.",
      conclusion:
        "Même sous contrôle des changes strict, la balance des paiements impose six dévaluations entre 1945 et 1969 et renverse en deux ans les gains de la guerre de l'or."
    },
    {
      contextBefore:
        "Douze ans plus tard, la tentative de relance française de 1981–1982 se heurte de plein fouet au resserrement monétaire américain et aux règles de change européennes.",
      pieceHeading: "Choc Volcker (18 mai 1981), épuisement des réserves (mars 1983) et prêt CEE",
      sourceId: "MOD-028",
      cote: "FOMC FRASER (18 mai 1981) · CIA EUR M 82-10038 / DI IEEW 83-027 · Décision 83/298/CEE",
      folio: "FOMC 18 mai 1981 ; JO L 153 (pp. 44–45)",
      pieceSays:
        "Huit jours après l'élection de François Mitterrand, le 18 mai 1981, le FOMC porte sa bande cible des Fed Funds à 16–22 % (taux hebdomadaire à 19,93 % en juillet 1981), précipitant 11,4 milliards de dollars de sorties de capitaux hors de France dès 1981. Après trois dévaluations en dix-huit mois et 14 milliards de dollars de sorties entre août 1982 et mars 1983, les réserves propres sont épuisées et le prêt communautaire de 4 milliards d'Écus (16 mai 1983) impose le plafond de 3 % de déficit et la désindexation.",
      conclusion:
        "Le tournant de mars 1983 est dicté par l'épuisement des réserves sous le choc Volcker et les conditions du prêt européen, avant même les réformes financières de Bercy."
    }
  ],
  chartTitle: "Dévaluations du franc et réserves d'or (1945–1983)",
  chartCaption:
    "En haut : ampleur des neuf dévaluations du franc entre décembre 1945 et mars 1983 (six sous le Circuit du Trésor, trois sous le SME). En bas : guerre de l'or (+1 485 M$ en 1965–1966) puis revente (-925 M$ en 1968–1969).",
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
  code: "4",
  title: "Le mythe de 1973",
  question: "La loi du 3 janvier 1973 interdit-elle les avances au Trésor ?",
  answer:
    "Non. Son article 25 interdit seulement au Trésor de présenter ses propres effets à l'escompte, mais son article 19 maintient explicitement les avances et prêts par convention, son article 24 autorise l'achat de titres publics, la convention du 17 septembre 1973 fixe 20,5 milliards de concours dont 10,5 gratuits, et 36,03 milliards d'avances subsistent encore fin 1992.",
  blocks: [
    {
      contextBefore:
        "La lecture verbatim de la loi n° 73-7 du 3 janvier 1973 et de sa convention d'application de septembre 1973 suffit à trancher un débat qui dure depuis près de vingt ans.",
      pieceHeading: "Loi n° 73-7 du 3 janvier 1973 (art. 19, 24 et 25) et convention du 17 septembre 1973",
      sourceId: "MOD-004",
      cote: "JORF 4 janv. 1973 (JORFTEXT000000334815) · Rapport Sénat 1973–1974 n° 90",
      folio: "Art. 19, 24 et 25 ; convention art. 1, 2 et 5",
      pieceSays:
        "L'article 19 dispose que « les conditions dans lesquelles l'État peut obtenir de la Banque des avances et des prêts sont fixées par des conventions passées entre le ministre de l'économie et des finances et le gouverneur, autorisées par le conseil général » et approuvées par le Parlement. La convention du 17 septembre 1973 (loi n° 73-1121) consolide un plafond de 20,5 milliards de francs dont 10,5 milliards non rémunérés, majorés automatiquement des pertes du Fonds de stabilisation des changes.",
      conclusion:
        "La loi du 3 janvier 1973 ne supprime ni les avances au Trésor (art. 19) ni les achats de titres publics (art. 24) ; la dette reste à 21,1 % du PIB en 1980."
    },
    {
      contextBefore:
        "Deux faits postérieurs confirment que 1973 n'a institué ni l'indépendance du gouverneur ni la disparition des concours directs au Trésor.",
      pieceHeading: "Limogeage d'Olivier Wormser (juin 1974) et apurement des 36,03 milliards (juillet 1993)",
      sourceId: "MOD-021",
      cote: "Archives diplomatiques 314PAAP · Loi n° 93-944 (23 juil. 1993) · Rapport Sénat n° 404",
      folio: "Répertoire 314PAAP ; Sénat n° 404 (Jean Arthuis), pp. 18–19",
      pieceSays:
        "Pour avoir critiqué la ligne budgétaire de Valéry Giscard d'Estaing dans Le Figaro du 25 mai 1974, le gouverneur Olivier Wormser est remplacé dès juin 1974 par Bernard Clappier. Quant aux concours directs de la Banque au Trésor, le rapport du sénateur Jean Arthuis (6 juillet 1993) établit qu'ils s'élèvent encore à 36,03 milliards de francs au 31 décembre 1992, soldés par 12,03 milliards prélevés sur la réserve de réévaluation de l'or et 24 milliards remboursés sur dix ans.",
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
  code: "5",
  title: "La mise en marché",
  question: "Qui construit l'ordre de la dette de marché entre 1984 et 1990 ?",
  answer:
    "La Direction du Trésor elle-même, sous Pierre Bérégovoy et Jean-Charles Naouri (1984–1986) puis Édouard Balladur (1986–1988) : loi bancaire de 1984, obligations assimilables du Trésor (1985), marché à terme MATIF (1986), spécialistes en valeurs du Trésor (1987), fin de l'encadrement du crédit (1987) et levée du contrôle des changes (1990). Fin 2025, 55 % de la dette négociable est détenue par des non-résidents.",
  blocks: [
    {
      contextBefore:
        "Après le tournant de mars 1983, Bercy choisit délibérément de remplacer le financement administré par un marché obligataire liquide et standardisé, capable d'attirer l'épargne internationale et d'abaisser la prime de risque sur la signature française.",
      pieceHeading: "Loi bancaire du 24 janvier 1984 et création des OAT, du MATIF et des SVT (1985–1990)",
      sourceId: "MOD-006",
      cote: "JORF 25 janv. 1984 (art. 94) · Lemoine (2016) · Blancheton (2015)",
      folio: "Loi n° 84-46, art. 94 ; décrets 1985–1987",
      pieceSays:
        "L'article 94 de la loi bancaire du 24 janvier 1984 abroge l'essentiel de l'architecture dirigiste de 1945 (hors propriété publique de la Banque). En trois ans, le Trésor crée les obligations assimilables du Trésor (OAT, 1985), ouvre le marché à terme financier (MATIF, février 1986), institue les spécialistes en valeurs du Trésor (SVT, 1987), supprime l'encadrement du crédit (1987) et lève totalement le contrôle des changes au 1er janvier 1990.",
      conclusion:
        "L'architecture de la dette de marché est construite par la Direction du Trésor entre 1984 et 1990, avant même le traité de Maastricht."
    },
    {
      contextBefore:
        "Quarante ans après cette mise en marché, les bilans de l'Agence France Trésor et de la Banque de France mesurent l'exposition structurelle qui en résulte sur une dette portée à 3 460,1 milliards d'euros fin 2025.",
      pieceHeading: "Structure de détention de la dette négociable de l'État (AFT et Banque de France, 2025)",
      sourceId: "MOD-014",
      cote: "AFT Bulletin mensuel n° 425 (oct. 2025) et n° 428 (janv. 2026) · INSEE Première 2106",
      folio: "BM AFT n° 425 ; encours négociable fin 2025 = 2 737 Mds€",
      pieceSays:
        "Au deuxième trimestre 2025, les investisseurs non-résidents détiennent 55,4 % de la dette négociable française (55,1 % au T3 2025, et 80,8 % des bons du Trésor à court terme BTF). Les autres résidents français (incluant l'Eurosystème) représentent 23,1 %, devant les banques françaises (10,3 %), les compagnies d'assurance françaises (9,8 %) et les OPCVM (1,7 %). La dette publique totale atteint 115,7 % du PIB fin 2025 (3 460,1 Mds€) puis 119,0 % au T2 2026 (3 595,5 Mds€).",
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
  code: "6",
  title: "La censure",
  question: "Quelle décision acte le transfert de souveraineté monétaire ?",
  answer:
    "La décision n° 93-324 DC du Conseil constitutionnel du 3 août 1993. En censurant l'indépendance de la Banque de France tant que le traité de Maastricht n'est pas en vigueur, le juge constitutionnel établit par texte que la politique monétaire appartenait au Gouvernement (art. 20 et 21). L'interdiction des avances au Trésor et l'indépendance entrent en droit le 1er janvier 1994.",
  blocks: [
    {
      contextBefore:
        "Le transfert juridique de souveraineté monétaire trouve sa source dans la négociation de Maastricht (1989–1992), où la Bundesbank pose dès le 19 septembre 1990 ses conditions constitutionnelles (indépendance, stabilité des prix, interdiction du financement monétaire), ratifiées par référendum le 20 septembre 1992 à 51,04 % des suffrages exprimés.",
      pieceHeading: "Traité de Maastricht (art. 104 et 107) et décision 93-324 DC du 3 août 1993",
      sourceId: "MOD-008",
      cote: "Proclamation 20 sept. 1992 · Conseil constitutionnel 93-324 DC (cons. 3, 4, 8 et 10)",
      folio: "Décision 93-324 DC, considérants 8 et 10",
      pieceSays:
        "Saisi de la loi Balladur rendant la Banque de France indépendante avant l'entrée en vigueur du traité, le Conseil constitutionnel censure le texte le 3 août 1993 : il juge que « la définition de la politique monétaire est un élément essentiel et indissociable de la politique économique générale dont la détermination et la conduite incombent au Gouvernement » (art. 20 et 21) et que ce retrait est inconstitutionnel hors entrée en vigueur de Maastricht (art. 88-2).",
      conclusion:
        "La décision 93-324 DC établit en droit positif que l'indépendance de la banque centrale constitue un transfert de prérogative constitutionnelle, et non un aménagement technique."
    },
    {
      contextBefore:
        "La chronologie des lois promulguées entre août et décembre 1993 fixe la date exacte de basculement du droit positif français, vingt ans après le mythe de 1973.",
      pieceHeading: "Loi n° 93-980 du 4 août 1993 (art. 3 et 35), loi n° 93-1444 du 31 décembre 1993 et TFUE art. 123",
      sourceId: "MOD-009",
      cote: "JORFTEXT000000180850 · JORFTEXT000000361988 · CELEX:12008E123",
      folio: "Loi n° 93-980 art. 3 ; loi n° 93-1444 art. 1 ; TFUE art. 123 et 130",
      pieceSays:
        "L'article 3 de la loi du 4 août 1993 interdit à compter du 1er janvier 1994 à la Banque de France « d'autoriser des découverts ou d'accorder tout autre type de crédit au Trésor public » (abrogeant la loi de 1973 à l'art. 35). Après l'entrée en vigueur de Maastricht le 1er novembre 1993, la loi du 31 décembre 1993 rétablit l'indépendance au 1er janvier 1994. L'article 123 du TFUE proscrit l'acquisition directe sur le marché primaire, mais ne prohibe pas les achats sur le marché secondaire.",
      conclusion:
        "L'interdiction absolue des avances au Trésor et l'indépendance statutaire entrent ensemble en vigueur le 1er janvier 1994, sur la base du traité ratifié par référendum."
    }
  ],
  noChartNote:
    "Section sans courbe : la rupture du 3 août 1993 au 1er janvier 1994 est une césure constitutionnelle et législative établie sur texte verbatim (93-324 DC, lois n° 93-980 et 93-1444), non un fait statistique.",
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
  code: "7",
  title: "Le bilan central",
  question:
    "Que change le retour du bilan géant sous QE puis le choc des taux ?",
  answer:
    "Entre 2015 et 2022, l'Eurosystème contourne de fait l'article 123 TFUE par le marché secondaire en rachetant 830 milliards d'euros de titres publics français (bilan BdF à 2 042,8 milliards fin 2021), mais sans souveraineté nationale et sous veto possible de Francfort (2011, 2015). Lorsque les taux remontent en 2022–2024, les pertes ordinaires atteignent -12,4 puis -17,9 milliards, apurées en 2025 par 9,7 milliards repris sur la réserve d'or et devises.",
  blocks: [
    {
      contextBefore:
        "Le paradoxe de l'Eurosystème apparaît dans toute son ampleur après 2015 : la banque centrale qui interdit le marché primaire devient le premier acheteur de dette publique française par le marché secondaire, au prix d'un conflit ouvert entre juges européens et allemands.",
      pieceHeading: "Programmes PSPP et PEPP (2015–2026) et arrêts Gauweiler, Weiss et Karlsruhe",
      sourceId: "MOD-015",
      cote: "BCE PSPP/PEPP CSV · CJUE C-62/14 et C-493/17 · BVerfG 2 BvR 859/15 (5 mai 2020)",
      folio: "Pic 830,4 Mds€ (printemps 2022) ; arrêt BVerfG 5 mai 2020",
      pieceSays:
        "Au printemps 2022, les achats cumulés de dette publique française atteignent 830,4 milliards d'euros (528,1 Mds€ en PSPP et 302,3 Mds€ en PEPP), abaissant la charge d'intérêts au plancher historique de 1,3–1,4 % du PIB en 2020 (32,7 Mds€). La CJUE valide le programme (Weiss, 2018), mais la Cour de Karlsruhe qualifie cet arrêt d'ultra vires le 5 mai 2020. Le bilan BdF atteint 2 042,8 milliards fin 2021 avant le reflux du QT (650 Mds€ de titres publics fin 2025).",
      conclusion:
        "Sous QE européen, le bilan central rapporté au PIB dépasse cinq fois sa moyenne du Circuit du Trésor, tout en ouvrant un conflit constitutionnel non résolu."
    },
    {
      contextBefore:
        "Ce retour du bilan central ne restitue aucune souveraineté nationale : en crise souveraine, la liquidité reste subordonnée au Conseil des gouverneurs de Francfort, comme le prouvent deux épisodes documentés sur archives publiques BCE.",
      pieceHeading: "Lettres confidentielles du 5 août 2011 et gel de l'ELA grecque (28 juin 2015)",
      sourceId: "MOD-022",
      cote: "BCE déclassifiée 19 déc. 2014 · ECB Press Release pr150628 · Lettres L/MD/15/543",
      folio: "Lettre à Zapatero (5 août 2011) ; communiqué 28 juin 2015",
      pieceSays:
        "Le 5 août 2011, Jean-Claude Trichet (avec Fernández Ordóñez puis Mario Draghi) prescrit en « STRICTLY CONFIDENTIAL » à Madrid et Rome des réformes du marché du travail et des salaires quarante-huit heures avant de réactiver les achats souverains (SMP). Le 28 juin 2015, au lendemain de l'annonce du référendum grec, la BCE gèle le plafond ELA des banques grecques, déclenchant leur fermeture le 29 juin jusqu'à l'accord politique du 16 juillet.",
      conclusion:
        "À la différence de la Bank of England et de la Federal Reserve, l'Eurosystème exerce une conditionnalité politique directe sur les États membres en crise."
    },
    {
      contextBefore:
        "À partir de 2022, le relèvement des taux directeurs à 4 % renverse l'équilibre comptable de l'Eurosystème : la rémunération des réserves bancaires dépasse le coupon des obligations acquises pendant le QE, plongeant la Banque de France dans des pertes ordinaires inédites.",
      pieceHeading: "Comptes annuels de la Banque de France (2023–2025) et charge d'intérêts 2025",
      sourceId: "MOD-017",
      cote: "Rapport annuel BdF 2024 · Comprendre les comptes 2025 · Cour des comptes (avr. 2026)",
      folio: "Présentation RA 2024 p. 2 ; Comprendre les comptes 2025",
      pieceSays:
        "Après 36,8 milliards versés à l'État sur 2015–2025, le revenu monétaire net tombe à -14,9 milliards (2023) puis -15,3 milliards (2024), creusant un résultat ordinaire de -12,4 milliards (2023, absorbé par le FRG) puis -17,9 milliards en 2024 (-7,7 milliards net, zéro dividende). En 2025, malgré un revenu monétaire encore négatif (-5,2 Mds€), la Banque affiche +8,1 milliards net en reprenant 9,7 milliards sur la réserve RRRODE adossée au stock d'or (257 Mds€ de plus-values latentes), tandis que la charge d'intérêts publique remonte à 64,7 milliards (2,2 % du PIB).",
      conclusion:
        "Le retournement des taux transfère des dizaines de milliards vers la rémunération des réserves bancaires, privant l'État de dividendes et mobilisant les réserves d'or pour apurer le bilan."
    }
  ],
  chartTitle: "Bilan BdF, achats QE/PEPP et choc comptable (2021–2025)",
  chartCaption:
    "À gauche : reflux du bilan de la Banque de France (2 042,8 à 1 521 Mds€) et des encours PSPP+PEPP France après le pic de 830 Mds€ en 2022. À droite : résultat ordinaire et résultat net BdF de 2021 à 2025 (apurement 2025 par reprise RRRODE +9,7 Mds€).",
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
    gap: "Déplacée de vingt ans : l'art. 19 maintient les avances, la convention de sept. 1973 consolide 20,5 Mds F (10,5 gratuits) et la dette reste à 21,1 % en 1980.",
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
    gap: "Lisse la censure 93-324 DC, les lettres d'août 2011, le gel ELA grec de juin 2015 et les -30,2 Mds€ de revenu monétaire cumulé en 2023–2024.",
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
