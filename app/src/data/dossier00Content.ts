import type {
  DossierEntrySpec,
  DossierNavItem,
  PieceEvidenceBlock,
  SectionGapSpec,
  WorkfileLink
} from "../framework/dossierTemplate.ts"
import type { ClaimVerdict, LayerKind, SourcePiece } from "../framework/types.ts"

export type Dossier00PageId =
  | "d0_entree"
  | "d0_s1"
  | "d0_s2"
  | "d0_s3"
  | "d0_s4"
  | "d0_s5"
  | "d0_s6"
  | "d0_a1"
  | "d0_a2"
  | "d0_a3"

export const DOSSIER00_NAV_ITEMS: ReadonlyArray<DossierNavItem> = [
  { id: "d0_entree", kind: "entry", code: "00", shortTitle: "Entrée" },
  {
    id: "d0_s1",
    kind: "section",
    code: "1",
    shortTitle: "Deux banques qui marchaient",
    question: "Les deux premières banques d'émission étaient-elles vouées à faillir ?"
  },
  {
    id: "d0_s2",
    kind: "section",
    code: "2",
    shortTitle: "Ce qui est contesté",
    question: "Sur quels points les récits du XVIIIe siècle cèdent-ils aux pièces ?"
  },
  {
    id: "d0_s3",
    kind: "section",
    code: "3",
    shortTitle: "Le plancher",
    question: "Quelle décision fait basculer le Système de Law en mars 1720 ?"
  },
  {
    id: "d0_s4",
    kind: "section",
    code: "4",
    shortTitle: "La saignée",
    question: "Comment le Trésor épuise-t-il la Caisse d'Escompte de 1783 à 1793 ?"
  },
  {
    id: "d0_s5",
    kind: "section",
    code: "5",
    shortTitle: "Les assignats",
    question: "Comment un bon hypothécaire à 5 % tombe-t-il à 0,36 livre ?"
  },
  {
    id: "d0_s6",
    kind: "section",
    code: "6",
    shortTitle: "Londres, même siècle",
    question: "Pourquoi Londres tient-elle vingt-quatre ans sans or ni hyperinflation ?"
  },
  {
    id: "d0_a1",
    kind: "annex",
    code: "A1",
    shortTitle: "Les récits et l'écart"
  },
  {
    id: "d0_a2",
    kind: "annex",
    code: "A2",
    shortTitle: "Inventaire et contrôle"
  },
  {
    id: "d0_a3",
    kind: "annex",
    code: "A3",
    shortTitle: "Archives et chantiers ouverts"
  }
]

const W0 = (file: string, label: string): WorkfileLink => ({
  label,
  repoPath: `enquetes/00-law-caisse-escompte-assignats-1716-1797/analyses/${file}`
})

export const DOSSIER00_ENTRY: DossierEntrySpec = {
  code: "00",
  title: "Law, Escompte et Assignats, 1716–1797",
  question:
    "Pourquoi trois expériences françaises de papier-monnaie ont-elles cédé là où Londres a tenu ?",
  answer:
    "La Banque générale (1716–1718) et la Caisse d'Escompte (1776–1783) ont fonctionné tant qu'elles sont restées séparées du déficit public ; chacune s'effondre dès que cette frontière saute (5 mars 1720, février 1787, 29 septembre 1790). La Banque d'Angleterre traverse le même siècle et vingt-quatre ans d'inconvertibilité (1797–1821) avec 1,61 % d'inflation annuelle moyenne parce que le Parlement vote l'impôt et garantit une dette de marché liquide.",
  contested: [
    {
      label: "Thèse de la malédiction française",
      statement:
        "attribue les trois faillites à une défiance culturelle contre le billet ; les pièces montrent deux banques convertibles viables avant capture fiscale.",
      sourceIds: ["PRE-001", "PRE-005"]
    },
    {
      label: "Légende du krach de 1720",
      statement:
        "prête à l'action un pic à 18 000 livres et au Visa une protection des petits porteurs ; le pic attesté est à 10 100 livres et les certificats cotent 22 à 25 % en 1722.",
      sourceIds: ["PRE-003", "PRE-004"]
    },
    {
      label: "Loi mécanique de l'inconvertibilité",
      statement:
        "affirme que tout billet inconvertible mène à l'hyperinflation ; Londres suspend l'or de 1797 à 1821 tout en finançant 888,7 millions de livres de dette.",
      sourceIds: ["BF-027"]
    }
  ],
  proofStatus: "provisoire",
  proofDetail:
    "Dix pièces primaires lues, trois séries chiffrées vérifiées (Law, Assignats, Biens nationaux) et les grands livres de la Banque d'Angleterre (1793–1821) établissent le mécanisme commun. Les brouillons autographes de Law (AN G/7/1628–1629), les dossiers originaux de la série Q/2 et l'annexe C.1 des Lords (1819) restent à ouvrir en salle.",
  firstSectionId: "d0_s1",
  firstSectionLabel: "Lire la section 1",
  updatedLabel: "Mis à jour déc. 2026"
}

export interface Dossier00SectionSpec {
  readonly id: Dossier00PageId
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

export const D0_SECTION_1: Dossier00SectionSpec = {
  id: "d0_s1",
  code: "1",
  title: "Deux banques qui marchaient",
  question:
    "Les deux premières banques d'émission françaises étaient-elles condamnées dès leur fondation ?",
  answer:
    "Non. Entre mai 1716 et décembre 1718, la Banque générale privée de John Law soutient le change au-dessus du pair avec des billets en écus invariables ; entre 1776 et 1783, la Caisse d'Escompte escompte à 4 % sans incident tant que le Trésor n'y puise pas.",
  blocks: [
    {
      contextBefore:
        "Les lettres patentes fondatrices de mai 1716 ne créent ni une planche à billets illimitée ni une banque d'État. Elles instituent une société privée soumise à deux interdictions strictes et à une clause de stabilité métallique.",
      pieceHeading: "Lettres patentes des 2 et 20 mai 1716 et arrêt du 10 avril 1717",
      sourceId: "PRE-001",
      cote: "BnF F-20974 (93) · AN E//1985 et E//1989",
      folio: "Art. XVIII–XIX ; Dutot (1738), t. II, pp. 105–116",
      pieceSays:
        "La Banque générale au capital de 6 millions de livres a interdiction formelle de faire commerce (art. XVIII) et d'emprunter à intérêt (art. XIX). Ses billets sont payables à vue en écus de banque de poids et titre invariables, admis au paiement des impôts dès le 10 avril 1717 ; la circulation atteint 39,5 millions net fin 1718 avec une encaisse proche de 50 % et un change Paris–Londres entre 47,1 et 48,0 deniers sterling (pair à 45,3 d.).",
      conclusion:
        "Entre 1716 et décembre 1718, la Banque générale fonctionne comme une banque d'émission privée solvable, soutenue par des règles prudentielles strictes.",
      cannotDraw:
        "Ce succès initial ne prouve pas la viabilité du Système élargi de 1719–1720, qui fusionne ensuite dette publique, Compagnie des Indes et émission."
    },
    {
      contextBefore:
        "Cinquante-six ans après la chute de Law, Turgot et le banquier Isaac Panchaud évitent jusqu'au mot « banque » pour fonder en mars 1776 une simple caisse commerciale privée. Pendant sept ans, l'établissement fonctionne comme banque d'escompte disciplinée.",
      pieceHeading: "Arrêt du Conseil du 24 mars 1776 (Caisse d'Escompte)",
      sourceId: "PRE-005",
      cote: "Gallica btv1b86150360 · Archives parlementaires t. XV",
      folio: "Arrêt fondateur et rapport d'Allarde (mai 1790)",
      pieceSays:
        "Cantonnée à l'escompte commercial plafonné à 4 % et privée de toute entreprise coloniale ou spéculative, la Caisse d'Escompte porte sa circulation de 1 million de livres en 1778 à plus de 40 millions en 1783, tout en remboursant ses billets à vue en espèces métalliques.",
      conclusion:
        "Deux banques d'émission françaises distinctes ont fonctionné sans crise monétaire tant que leur bilan est resté séparé du déficit royal."
    }
  ],
  chartTitle: "Deux banques viables avant capture fiscale (1716–1783)",
  chartCaption:
    "À gauche : change Paris–Londres tenu au-dessus du pair (45,3 d.) et billets disciplinés de la Banque générale (1716–1718). À droite : essor commercial de la Caisse d'Escompte à 4 % avant la ponction de 1783.",
  chartSourceIds: ["PRE-001", "PRE-002", "PRE-005"],
  gap: {
    text:
      "Les bilans mensuels originaux de la Banque générale (1716–1718) et de la Caisse d'Escompte (1776–1783) ne sont connus qu'à travers les tableaux imprimés par Dutot (1738) et le rapport d'Allarde (1790) ; les registres internes d'escompte n'ont pas survécu.",
    sourceIds: ["PRE-001", "PRE-002", "PRE-005"]
  },
  workfiles: [
    W0("01-systeme-de-law-1716-1720.md", "Le Système de Law 1716–1720 (01)"),
    W0("02-caisse-escompte-et-assignats-1776-1797.md", "Caisse d'Escompte et Assignats (02)")
  ]
}

export const D0_SECTION_2_HEADER = {
  code: "2",
  title: "Ce qui est contesté",
  question: "Sur quels points les récits du XVIIIe siècle cèdent-ils aux pièces ?",
  answer:
    "Trois lieux communs dominent la mémoire du XVIIIe siècle monétaire : l'idée d'une malédiction française du billet, les chiffres légendaires du krach de 1720 et l'assimilation mécanique entre inconvertibilité et hyperinflation. Les pièces en déplacent chacun."
} as const

export interface D0ContestedBlock {
  readonly id: string
  readonly heading: string
  readonly layer: LayerKind
  readonly holds: string
  readonly breaks: string
  readonly sourceIds: ReadonlyArray<string>
}

export const D0_SECTION_2_BLOCKS: ReadonlyArray<D0ContestedBlock> = [
  {
    id: "d0c_malediction",
    heading: "Le récit d'une malédiction française contre le billet",
    layer: "memoire",
    holds:
      "L'échec de 1720 laisse bien un tabou durable sur le mot « banque » jusqu'en 1800, et l'hyperinflation de 1795–1796 marque durablement la place de Paris.",
    breaks:
      "L'échec ne vient pas du billet lui-même : la Banque générale (1716–1718) et la Caisse d'Escompte (1776–1783) circulent sans crise tant qu'elles restent convertibles et indépendantes du déficit royal.",
    sourceIds: ["PRE-001", "PRE-005"]
  },
  {
    id: "d0c_law",
    heading: "Les chiffres légendaires du Système de Law et du Visa",
    layer: "interpretation",
    holds:
      "La bulle de la rue Quincampoix, la ruée de juillet 1720 et la ruine de nombreux porteurs tardifs sont pleinement attestées par les journaux de Marais et Barbier et les comptes du Visa.",
    breaks:
      "L'action n'a jamais atteint 18 000 livres : les relevés quotidiens (Yale ICF, Gazette d'Amsterdam) fixent le pic à 10 025 livres (2 décembre 1719) et 10 100 livres (8 janvier 1720), la légende venant d'une confusion avec 1 800 % du pair. De même, la protection nominale des petits porteurs au Visa masque une perte marchande réelle de 80 à 83 % en 1722.",
    sourceIds: ["PRE-002", "PRE-003", "PRE-004"]
  },
  {
    id: "d0c_inconvertibilite",
    heading: "L'équation mécanique entre cours forcé et hyperinflation",
    layer: "interpretation",
    holds:
      "Dès septembre 1790, Talleyrand et Dupont de Nemours prévoient exactement qu'un papier forcé sans recette fiscale finira par perdre sa valeur face aux prix.",
    breaks:
      "Ce n'est pas la suspension de l'or seule qui détruit la monnaie : Londres suspend la convertibilité vingt-quatre ans (1797–1821) avec une inflation annuelle moyenne de 1,61 % sur 1797–1815, parce que l'impôt voté par le Parlement garantit la dette.",
    sourceIds: ["PRE-006", "BF-027"]
  }
]

export const D0_SECTION_2_GAP: SectionGapSpec = {
  text:
    "Les brochures et dépêches diplomatiques contemporaines (Pulteney, Marais, Barbier) sont lues via leurs éditions imprimées ; les dossiers originaux des brouillons de Law (AN G/7/1628–1629) et les dépêches manuscrites de Kew (TNA SP 78/166) restent à confronter en salle.",
  sourceIds: ["PRE-003", "PRE-004", "BF-027"]
}

export const D0_SECTION_2_WORKFILES: ReadonlyArray<WorkfileLink> = [
  W0("01-systeme-de-law-1716-1720.md", "Système de Law 1716–1720 (01)"),
  W0("02-caisse-escompte-et-assignats-1776-1797.md", "Caisse d'Escompte et Assignats (02)"),
  W0("04-contre-champ-banque-angleterre-1797-1815.md", "Contre-champ Banque d'Angleterre (04)")
]

export const D0_SECTION_3: Dossier00SectionSpec = {
  id: "d0_s3",
  code: "3",
  title: "Le plancher",
  question: "Quelle décision fait basculer le Système de Law en mars 1720 ?",
  answer:
    "L'arrêt du Conseil du 5 mars 1720, qui engage la Banque royale à racheter toute action de la Compagnie des Indes au prix fixe de 9 000 livres en billets neufs. En un mois, la circulation saute de 792 millions de livres ; deux mois plus tard, l'arrêt du 21 mai brise la confiance.",
  blocks: [
    {
      contextBefore:
        "Après la nationalisation du 4 décembre 1718 en Banque royale et la conversion de 1,5 milliard de livres de dette publique en actions de la Compagnie des Indes à l'été 1719, Law tente d'empêcher le reflux du cours boursier en garantissant un prix fixe à guichet ouvert.",
      pieceHeading: "Arrêt du Conseil du 5 mars 1720 et séries de Nicolas Dutot",
      sourceId: "PRE-002",
      cote: "AN G/7/1628–1629 · Dutot (1738), t. II, pp. 363–365",
      folio: "Tableaux de circulation et brouillon autographe localisé",
      pieceSays:
        "L'arrêt du 5 mars 1720 ouvre un guichet garantissant le rachat de chaque action au prix fixe de 9 000 livres en billets de banque. Le stock net de billets saute de 1 261,5 millions en mars 1720 à 2 054,0 millions en avril (+792 millions en trente jours), puis culmine entre 2 359 et 2 380 millions en juin, soit soixante fois le niveau de fin 1718.",
      conclusion:
        "Le prix plancher de 9 000 livres transforme chaque vendeur d'actions en créateur automatique de monnaie et rompt définitivement l'équilibre monétaire du Système.",
      cannotDraw:
        "Le pic boursier attesté (10 025–10 100 livres) reste très en deçà du chiffre légendaire de 18 000 livres souvent répété sans source primaire."
    },
    {
      contextBefore:
        "Pour tenter d'éponger ce papier, l'arrêt du 21 mai 1720 programme une réduction progressive de moitié des billets et des actions. Révoqué six jours plus tard, le texte détruit définitivement le crédit du système et ouvre la liquidation sociale du Visa.",
      pieceHeading: "Journaux de Marais et Barbier (17 juillet 1720), dépêche Pulteney et Visa (1721–1724)",
      sourceId: "PRE-004",
      cote: "PRO/TNA SP 78/166 · BnF NAF 2560 (fol. 870) · AN G/7/1119",
      folio: "17 juillet 1720 ; fol. 870 (552 362 déclarations)",
      pieceSays:
        "Le 17 juillet 1720, seize personnes meurent étouffées devant les guichets de la rue Vivienne ; le change Paris–Londres tombe à 8 deniers en août puis 6,0 deniers le 20 septembre (-80 %). Lors du Visa (1721–1724), 552 362 déclarations présentent 2 222,5 millions de papier réduits à 1 700,7 millions de certificats qui ne s'échangent qu'à 22–25 % en 1722, tandis que le mémoire de Fénelon (AN G/7/1119) atteste les remboursements en espèces réservés aux porteurs d'ordres spéciaux.",
      conclusion:
        "Le Visa ne protège pas les porteurs ordinaires, qui récupèrent 17 à 20 % en valeur de marché, tandis que la Couronne allège sa dette réelle par 44 % de dévaluation métallique."
    }
  ],
  chartTitle: "Billets de la Banque royale et cours de l'action (1716–1721)",
  chartCaption:
    "En haut : explosion du stock net de billets après la garantie de cours du 5 mars 1720 (+792 M L en un mois). En bas : cours attesté de l'action (pic 10 025–10 100 L), plancher à 9 000 L et chute après l'arrêt du 21 mai.",
  chartSourceIds: ["PRE-002", "PRE-003", "PRE-004"],
  gap: {
    text:
      "Les brouillons autographes de Law (AN G/7/1628–1629) et les cartons nominatifs du Visa (AN V/11) n'ont pas encore été ouverts en salle ; les chiffres de liquidation proviennent de l'état de synthèse BnF NAF 2560 (fol. 870) et des travaux de Velde.",
    sourceIds: ["PRE-002", "PRE-003", "PRE-004"]
  },
  workfiles: [
    W0("01-systeme-de-law-1716-1720.md", "Le Système de Law 1716–1720 (01)"),
    W0("03-biens-nationaux-et-qui-gagne-qui-perd-1720-1799.md", "Transferts patrimoniaux 1720–1799 (03)")
  ]
}

export const D0_SECTION_4: Dossier00SectionSpec = {
  id: "d0_s4",
  code: "4",
  title: "La saignée",
  question: "Comment le Trésor épuise-t-il la Caisse d'Escompte de 1783 à 1793 ?",
  answer:
    "Par quatre ponctions successives qui substituent des créances sur le Trésor royal à son encaisse commerciale : une avance secrète de 6 millions provoque la panique d'août 1783, 70 millions sont prélevés sur son capital en février 1787, le cours forcé est imposé le 18 août 1788 et ses engagements sur l'État atteignent 265 millions fin 1789 avant suppression le 24 août 1793.",
  blocks: [
    {
      contextBefore:
        "La première alerte survient dès l'été 1783, lorsque le contrôleur général d'Ormesson obtient une avance secrète de 6 millions pour soulager la trésorerie royale à l'issue de la guerre d'Amérique.",
      pieceHeading: "Panique d'août–septembre 1783 et prélèvement de février 1787",
      sourceId: "PRE-005",
      cote: "Archives parlementaires t. XV (rapport d'Allarde, mai 1790) · Mirabeau (1785)",
      folio: "AP t. XV, mai 1790",
      pieceSays:
        "La rumeur de l'avance secrète déclenche une ruée qui fait chuter l'encaisse métallique à 138 000 livres en septembre 1783. La Caisse rétablit la convertibilité après publication de ses comptes, mais Calonne l'oblige en février 1787 à porter son capital à 100 millions dont 70 millions sont aussitôt déposés au Trésor royal en garantie de son privilège.",
      conclusion:
        "Dès 1787, le Trésor royal prélève 70 % du nouveau capital de la Caisse, vidant son assise commerciale deux ans avant la réunion des États généraux."
    },
    {
      contextBefore:
        "Dès que le Trésor n'honore plus ses échéances à l'été 1788, l'État décrète le cours forcé des billets de la Caisse puis multiplie les appels d'urgence jusqu'à absorber toute sa capacité d'émission.",
      pieceHeading: "Cours forcé (18 août 1788), bilan des 265 millions (fin 1789) et décret du 24 août 1793",
      sourceId: "PRE-005",
      cote: "Archives parlementaires t. XV, t. XIX et t. LXXII, p. 701",
      folio: "AP t. LXXII, p. 701 (rapport Cambon, 24 août 1793)",
      pieceSays:
        "Aux 70 millions de 1787 s'ajoutent trois avances successives (25, 90 puis 80 millions), portant les engagements cumulés de la Caisse sur l'État à 265 millions de livres fin 1789. Privée de base commerciale et concurrencée par l'assignat, elle est supprimée par la Convention sur rapport de Joseph Cambon le 24 août 1793.",
      conclusion:
        "La capture fiscale de la Caisse d'Escompte est consommée dès 1789 ; le décret de 1793 liquide une institution déjà asphyxiée par les avances au Trésor."
    }
  ],
  chartTitle: "Engagements de la Caisse d'Escompte sur l'État (1783–1789)",
  chartCaption:
    "Progression des ponctions du Trésor sur le bilan de la Caisse : avance secrète (6 M, 1783), prélèvement sur le capital (70 M, 1787), puis avances de 1788–1789 portant le total à 265 millions de livres.",
  chartSourceIds: ["PRE-005"],
  gap: {
    text:
      "Les procès-verbaux manuscrits du conseil d'administration de la Caisse d'Escompte (AN AF/I et série T) restent à dépouiller pour mesurer au mois le mois la part exacte de l'escompte commercial après 1787.",
    sourceIds: ["PRE-005"]
  },
  workfiles: [
    W0("02-caisse-escompte-et-assignats-1776-1797.md", "Caisse d'Escompte et Assignats (02)")
  ]
}

export const D0_SECTION_5: Dossier00SectionSpec = {
  id: "d0_s5",
  code: "5",
  title: "Les assignats",
  question: "Comment un bon hypothécaire à 5 % tombe-t-il à 0,36 livre ?",
  answer:
    "En trois actes : le décret du 29 septembre 1790 transforme un bon hypothécaire à 5 % (400 millions) en papier-monnaie forcé sans intérêt (1,2 milliard) ; la guerre de 1792 et l'effondrement fiscal font reposer 82 % des dépenses sur la planche ; après l'abolition du Maximum (24 décembre 1794), l'émission atteint 45,58 milliards et 100 livres d'assignats ne valent plus que 0,3625 livre le 19 février 1796.",
  blocks: [
    {
      contextBefore:
        "L'assignat ne naît pas comme monnaie fiduciaire : les décrets des 19–21 décembre 1789 créent 400 millions de bons portant 5 % d'intérêt, gagés sur les biens du clergé et destinés à être brûlés lors des ventes. Le basculement est débattu et annoncé à la tribune en septembre 1790.",
      pieceHeading: "Débats de septembre 1790 et décret du 29 septembre 1790",
      sourceId: "PRE-006",
      cote: "Archives parlementaires t. XVIII (pp. 365, 530, 684) et t. XIX (pp. 48–52, 313–316)",
      folio: "Opinion de Talleyrand (18 sept. 1790)",
      pieceSays:
        "Malgré les avertissements de Talleyrand (« aucune loi ne peut forcer un vendeur à ne pas hausser ses prix »), Dupont de Nemours, Condorcet et Necker, la Constituante vote le 29 septembre 1790 l'émission de 1,2 milliard d'assignats sans intérêt à cours forcé. Avant même la guerre, le billet perd déjà 31,5 % en décembre 1791.",
      conclusion:
        "Le passage du bon hypothécaire à la monnaie forcée est acté dès septembre 1790 en pleine conscience du risque d'inflation, dix-huit mois avant la guerre."
    },
    {
      contextBefore:
        "L'entrée en guerre d'avril 1792 transforme la planche en budget de dernier recours : selon la reconstitution de Sargent et Velde (1995), le seigneuriage finance environ 82 % des dépenses publiques réelles entre avril 1792 et août 1795.",
      pieceHeading: "Tableau officiel de dépréciation de la Seine et bilan des émissions (19 février 1796)",
      sourceId: "PRE-007",
      cote: "BHVP 28148 · Salefranque, JSFS t. 39 (1898), pp. 97–100",
      folio: "Tableau de la Seine (an VI) ; JSFS 1898, p. 97",
      pieceSays:
        "Pour 100 livres nominales dans la Seine, l'assignat recule de 91,50 livres (janvier 1791) à 30,00 livres (octobre 1793), connaît un rebond coercitif à 51,50 livres en décembre 1793 sous la loi du Maximum et la Terreur, puis plonge dès l'abolition du Maximum (24 décembre 1794) : 10,25 livres en avril 1795, 0,46 livre en décembre 1795 et 0,3625 livre (-99,64 %) le 19 février 1796 après 45 581 412 018 francs émis.",
      conclusion:
        "Une fois les recettes fiscales effondrées (6,4 % des dépenses en avril 1795) et le contrôle coercitif levé, l'hyperinflation dissout entièrement la valeur du billet."
    },
    {
      contextBefore:
        "La sortie de l'hyperinflation ne rétablit pas le crédit de l'État : la tentative des mandats territoriaux échoue en quelques mois et débouche sur une banqueroute partielle suivie d'une déflation sévère.",
      pieceHeading: "Mandats territoriaux (1796–1797), loi du 9 vendémiaire an VI et cours de la rente",
      sourceId: "PRE-008",
      cote: "Loi 16 pluviôse an V · Loi 9 vendémiaire an VI · Courtois, JSFS t. 18 (1877), p. 88",
      folio: "Courtois (1877), p. 88",
      pieceSays:
        "Les 2,4 milliards de mandats territoriaux cotent 18 francs dès mars 1796 et sont démonétisés autour de 1 % le 4 février 1797. La loi du 30 septembre 1797 (banqueroute des Deux-Tiers) ampute deux tiers de la dette inscrite ; le Tiers consolidé 5 % tombe à 7,00 francs en septembre–octobre 1799 avant de remonter à 11,38 francs le 8 novembre 1799.",
      conclusion:
        "Le Directoire sort de l'assignat par une banqueroute partielle qui ruine durablement le crédit public et prépare la fondation privée de la Banque de France en 1800."
    }
  ],
  chartTitle: "Dépréciation de l'assignat et émissions (1789–1799)",
  chartCaption:
    "En haut : valeur métallique officielle dans la Seine de 100 livres d'assignats (rebond coercitif du Maximum à 51,50 l. en déc. 1793, puis chute à 0,3625 l. en févr. 1796). En bas : stock cumulé émis (45,58 Mds F).",
  chartSourceIds: ["PRE-006", "PRE-007", "PRE-008"],
  gap: {
    text:
      "Le tableau officiel de la Seine (an VI) mesure le cours légal à Paris et peut diverger des cours de marché en province ; les dossiers nominatifs de la série AN Q/2 restent à dépouiller pour affiner les rabais effectifs par département.",
    sourceIds: ["PRE-006", "PRE-007", "PRE-008", "PRE-009"]
  },
  workfiles: [
    W0("02-caisse-escompte-et-assignats-1776-1797.md", "Caisse d'Escompte et Assignats (02)"),
    W0("03-biens-nationaux-et-qui-gagne-qui-perd-1720-1799.md", "Biens nationaux et transferts (03)")
  ]
}

export const D0_SECTION_6: Dossier00SectionSpec = {
  id: "d0_s6",
  code: "6",
  title: "Londres, même siècle",
  question:
    "Pourquoi Londres tient-elle vingt-quatre ans sans or ni hyperinflation ?",
  answer:
    "Parce que l'inconvertibilité votée en 1797 s'appuie sur un Parlement qui crée l'impôt sur le revenu (1799), dégage des excédents primaires de 1802 à 1812 et emprunte sur le marché liquide des Consols 3 %. Avec seulement 7,9 % de couverture or en 1815, Londres finance 888,7 millions de livres de dette avec 1,61 % d'inflation annuelle moyenne.",
  blocks: [
    {
      contextBefore:
        "Un an exactement après le bris des planches d'assignats à Paris, la Banque d'Angleterre voit son encaisse tomber à 1,11 million de livres en février 1797 après le débarquement français de Fishguard. L'État suspend la convertibilité métallique : le régime temporaire durera vingt-quatre ans.",
      pieceHeading: "Order in Council (26 février 1797), Bank Restriction Act (3 mai 1797) et Peel's Act (1819)",
      sourceId: "BF-027",
      cote: "37 Geo. 3 c. 45 · 59 Geo. 3 c. 49 · Grands livres BoE 1696–2019",
      folio: "Grands livres BoE feuille A1 ; statuts 1797 et 1819",
      pieceSays:
        "Le 26 février 1797, le Conseil privé interdit à la Banque d'Angleterre de payer en espèces ; 4 000 marchands de la Cité s'engagent dès le lendemain à accepter ses billets, avant ratification parlementaire le 3 mai. Les billets passent de 9,19 millions de livres (1797) à 26,09 millions (février 1815, environ 658 millions de francs) pour une encaisse de 2,05 millions (7,9 % de couverture), jusqu'à la reprise au pair le 1er mai 1821.",
      conclusion:
        "L'inconvertibilité ne provoque ni ruée ni perte de confiance lorsque le billet reste garanti par un accord commercial et parlementaire durable."
    },
    {
      contextBefore:
        "La différence avec Paris n'est pas l'absence de guerre ou de dette, mais la crédibilité fiscale du Parlement britannique. Alors que l'Ancien Régime et le Directoire ne parviennent plus à lever l'impôt, Westminster multiplie les recettes publiques par 4,4 entre 1792 et 1815.",
      pieceHeading: "Duties on Income Act (9 janvier 1799) et rendements des Consols 3 %",
      sourceId: "BF-027",
      cote: "39 Geo. 3 c. 13 · BoE Millennium of Macroeconomic Data (A1, A27, A47)",
      folio: "Feuilles A1, A27 et A47",
      pieceSays:
        "Créé par Pitt en 1799 (jusqu'à 10 %) puis retenu à la source par Addington dès 1803, l'impôt sur le revenu fournit 14,6 millions de livres en 1815 (18,5 % des recettes) et le budget dégage un excédent primaire chaque année de 1802 à 1812. Malgré une dette portée à 888,7 millions de livres en 1815 (164,6 % du PIB, environ 22,4 milliards de francs), les Consols 3 % empruntent entre 4,23 % et 5,25 % et la hausse cumulée des prix se limite à +33,3 % sur 1797–1815 (+1,61 % par an), pour une décote maximale du billet face à l'or de -29,2 % en août 1813.",
      conclusion:
        "Un billet inconvertible adossé à un impôt voté par le Parlement et à un marché profond de dette perpétuelle finance vingt-deux milliards de francs sans hyperinflation.",
      cannotDraw:
        "Ce modèle suppose une assemblée fiscale souveraine et une dette consolidée liquide, absentes en France en 1790 comme en 1800."
    },
    {
      contextBefore:
        "Loin d'abandonner toute discipline, l'inconvertibilité produit à Londres un débat public qui fonde la théorie moderne des banques centrales, au moment même où la France post-assignats s'enferme dans le dogme strict du métal.",
      pieceHeading: "Bullion Report (8 juin 1810), Henry Thornton (1802) et David Ricardo (1809–1811)",
      sourceId: "BF-027",
      cote: "Report from the Select Committee on the High Price of Gold Bullion (8 juin 1810)",
      folio: "Bullion Report, pp. 34, 48–56 et 66–71",
      pieceSays:
        "Le comité présidé par Francis Horner, avec Henry Thornton et William Huskisson, établit que les avances de la Banque au gouvernement avant 1810 restent inférieures à leur moyenne d'avant 1797 (p. 56), tout en réfutant la doctrine des directeurs selon laquelle l'escompte d'effets réels empêcherait toute surémission sans convertibilité. Les Communes rejettent le retour immédiat à l'or en mai 1811 pour financer la guerre, puis appliquent la doctrine du rapport en 1819–1821.",
      conclusion:
        "La stabilité britannique tient à la discipline fiscale et à la transparence parlementaire, pas à un automatisme mécanique du métal."
    }
  ],
  chartTitle: "Banque d'Angleterre sous Restriction (1793–1821)",
  chartCaption:
    "En haut : billets BoE en circulation et encaisse métallique en millions de livres (couverture tombée à 7,9 % en 1815 puis remontée à 53,9 % en 1821). En bas : dette publique britannique et stabilité du rendement des Consols 3 %.",
  chartSourceIds: ["BF-027"],
  gap: {
    text:
      "L'annexe C.1 du comité des Lords (1819) sur les avances mensuelles exactes de la BoE au Trésor et les procès-verbaux originaux de la Court of Directors (BoE G4/31–32) restent à ouvrir aux archives de Threadneedle Street.",
    sourceIds: ["BF-027"]
  },
  workfiles: [
    W0("04-contre-champ-banque-angleterre-1797-1815.md", "Contre-champ Banque d'Angleterre (04)")
  ]
}

// ============================================================================
// Annexe A1 — Les récits et l'écart
// ============================================================================

export interface D0ClaimRow {
  readonly id: string
  readonly narrative: string
  readonly layer: LayerKind
  readonly claim: string
  readonly verdict: ClaimVerdict
  readonly verdictLabel: string
  readonly evidenceGap: string
  readonly sourceIds: ReadonlyArray<string>
}

export const D0_A1_CLAIMS: ReadonlyArray<D0ClaimRow> = [
  {
    id: "d0cl_1",
    narrative: "Mémoire commune du XVIIIe siècle",
    layer: "memoire",
    claim: "Les Français rejettent le papier-monnaie par tempérament : Law, la Caisse d'Escompte et les Assignats en apportent trois preuves identiques.",
    verdict: "refute",
    verdictLabel: "Réfuté sur pièces",
    evidenceGap: "La Banque générale (1716–1718) et la Caisse d'Escompte (1776–1783) fonctionnent sans panique tant qu'elles restent convertibles et séparées du déficit royal.",
    sourceIds: ["PRE-001", "PRE-005"]
  },
  {
    id: "d0cl_2",
    narrative: "Légende boursière du Système de Law",
    layer: "interpretation",
    claim: "L'action de la Compagnie des Indes aurait grimpé à 18 000 livres rue Quincampoix avant un krach spontané.",
    verdict: "erreur_factuelle",
    verdictLabel: "Erreur factuelle",
    evidenceGap: "Les cours quotidiens attestés culminent à 10 025 livres (2 déc. 1719) et 10 100 livres (8 janv. 1720) ; la bascule est provoquée par le prix plancher de 9 000 livres en billets neufs du 5 mars 1720.",
    sourceIds: ["PRE-002", "PRE-003"]
  },
  {
    id: "d0cl_3",
    narrative: "Récit sur la justice sociale du Visa (1721)",
    layer: "interpretation",
    claim: "Le Visa des frères Pâris aurait protégé les petits porteurs en épargnant les dépôts de 500 livres et moins.",
    verdict: "tronque",
    verdictLabel: "Tronqué sur la perte réelle",
    evidenceGap: "La protection reste nominale : les certificats du Visa ne cotent que 22 à 25 % en 1722 (17 à 20 % récupérés en valeur marchande), tandis que des initiés munis d'ordres spéciaux de Law avaient encaissé en espèces (AN G/7/1119).",
    sourceIds: ["PRE-004"]
  },
  {
    id: "d0cl_4",
    narrative: "Orthodoxie métallique post-assignats",
    layer: "interpretation",
    claim: "Tout billet inconvertible est condamné à répéter la chute de l'assignat (-99,64 %).",
    verdict: "refute",
    verdictLabel: "Réfuté par le contre-champ anglais",
    evidenceGap: "Sous Bank Restriction Act (1797–1821), la Banque d'Angleterre tient vingt-quatre ans sans convertibilité avec +1,61 % d'inflation annuelle moyenne (1797–1815) et 7,9 % de couverture or en 1815.",
    sourceIds: ["PRE-007", "BF-027"]
  },
  {
    id: "d0cl_5",
    narrative: "Récits locaux sur les biens nationaux",
    layer: "memoire",
    claim: "Les grands domaines comme le château de Vizille ou Neuilly auraient été achetés pour rien en assignats fondus, et Cluny payée en assignats.",
    verdict: "erreur_factuelle",
    verdictLabel: "Erreurs de régime et de date",
    evidenceGap: "Claude Périer achète Vizille dès 1780 avant la Révolution ; Cluny est adjugée le 21 avril 1798 en bons des Deux-Tiers (1,90 % du nominal) et numéraire, deux ans après la destruction des assignats.",
    sourceIds: ["PRE-008", "PRE-009"]
  }
]

export interface ThreeExperiencesRow {
  readonly institution: string
  readonly dates: string
  readonly whyItWorked: string
  readonly trigger: string
  readonly outcome: string
  readonly sourceIds: ReadonlyArray<string>
}

export const D0_COMPARATIVE_MATRIX: ReadonlyArray<ThreeExperiencesRow> = [
  {
    institution: "Banque générale puis Banque royale (Law)",
    dates: "1716–1720",
    whyItWorked: "Billets convertibles en écus invariables, escompte à 4–6 %, circulation contenue (39,5 M L), change au-dessus du pair (48 d.).",
    trigger: "Nationalisation (4 déc. 1718), reprise de 1,5 Md de dette royale, puis prix plancher à 9 000 L en billets neufs (5 mars 1720) et arrêt du 21 mai.",
    outcome: "Circulation multipliée par 60 (2,36 Mds L), change tombé à 6 d. (-80 %), 16 morts rue Vivienne, 17 à 20 % récupérés au Visa.",
    sourceIds: ["PRE-001", "PRE-002", "PRE-003", "PRE-004"]
  },
  {
    institution: "Caisse d'Escompte (Turgot et Panchaud)",
    dates: "1776–1793",
    whyItWorked: "Escompte commercial plafonné à 4 %, aucune spéculation coloniale : circulation de 1 M à plus de 40 M sans incident de 1776 à 1783.",
    trigger: "Avance secrète de 6 M (août 1783), prélèvement de 70 M sur le capital (fév. 1787), cours forcé (août 1788) et 265 M d'engagements fin 1789.",
    outcome: "Encaisse réduite à 138 000 l. en sept. 1783 ; suppression votée par la Convention sur rapport de Cambon le 24 août 1793.",
    sourceIds: ["PRE-005"]
  },
  {
    institution: "Assignats et Mandats territoriaux",
    dates: "1789–1797",
    whyItWorked: "Créés en décembre 1789 comme bons hypothécaires à 5 % (400 M) gagés sur les biens du clergé et destinés à être brûlés.",
    trigger: "Cours forcé sans intérêt (29 sept. 1790), guerre (avril 1792), effondrement fiscal (82 % des dépenses par la planche) et fin du Maximum (déc. 1794).",
    outcome: "45,58 Mds F émis au 19 fév. 1796, valeur à 0,3625 l. (-99,64 %), mandats à 1 %, Deux-Tiers (30 sept. 1797) et rente à 7 F en sept. 1799.",
    sourceIds: ["PRE-006", "PRE-007", "PRE-008"]
  },
  {
    institution: "Contre-champ : Banque d'Angleterre",
    dates: "1797–1821",
    whyItWorked: "Société privée à dirigeants élus depuis 1694, adossée au Parlement fiscal (Income Tax 1799, excédents primaires 1802–1812) et aux Consols 3 %.",
    trigger: "Panique rurale et débarquement de Fishguard (fév. 1797) entraînant vingt-quatre ans d'inconvertibilité sous contrôle parlementaire.",
    outcome: "Dette portée à £888,7 M (22,4 Mds F) à 4,2–5,25 %, inflation de +1,61 % par an (1797–1815), retour intégral à l'or le 1er mai 1821.",
    sourceIds: ["BF-027"]
  }
]

// ============================================================================
// Séries chiffrées pour les graphiques Dossier 00
// ============================================================================

export interface LawPoint {
  readonly date: string
  readonly label: string
  readonly notesM: number
  readonly shareL?: number
  readonly fxD?: number
  readonly event: string
}

export const LAW_SERIES: ReadonlyArray<LawPoint> = [
  { date: "1716-05", label: "Mai 1716", notesM: 6, fxD: 48.0, event: "Banque générale privée (6 M L, écus invariables)" },
  { date: "1717-04", label: "Avr. 1717", notesM: 40, fxD: 47.1, event: "Billets admis en paiement des impôts" },
  { date: "1718-12", label: "Déc. 1718", notesM: 39.5, shareL: 283, event: "Nationalisation en Banque royale (4 déc.)" },
  { date: "1719-04", label: "Avr. 1719", notesM: 38.0, shareL: 445, fxD: 30.0, event: "Abandon de l'écu pour la livre tournois" },
  { date: "1719-07", label: "Juil. 1719", notesM: 159.9, shareL: 2225, event: "Compagnie des Indes et émissions filles" },
  { date: "1719-08", label: "Août 1719", notesM: 380.6, shareL: 4050, event: "Conversion de 1,5 Md L de dette royale" },
  { date: "1719-11", label: "Nov. 1719", notesM: 620.6, shareL: 9825, fxD: 25.25, event: "Frénésie rue Quincampoix" },
  { date: "1719-12", label: "Déc. 1719", notesM: 769.0, shareL: 10025, event: "Pic attesté : 10 025 L (10 100 L le 8 janv. 1720)" },
  { date: "1720-02", label: "Fév. 1720", notesM: 1069.7, shareL: 8825, event: "Fusion Banque et Compagnie ; plafond 500 L espèces" },
  { date: "1720-03", label: "Mars 1720", notesM: 1261.5, shareL: 9000, fxD: 19.25, event: "Prix plancher 9 000 L en billets (5 mars)" },
  { date: "1720-04", label: "Avr. 1720", notesM: 2054.0, shareL: 9033, fxD: 18.75, event: "+792 M L émis en un mois pour racheter les actions" },
  { date: "1720-05", label: "Mai 1720", notesM: 2235.1, shareL: 4100, fxD: 17.0, event: "Arrêt du 21 mai (-50 %), destitution de Law" },
  { date: "1720-06", label: "Juin 1720", notesM: 2359.0, shareL: 4740, fxD: 15.0, event: "Pic du papier (2,36 à 2,38 Mds L)" },
  { date: "1720-07", label: "Juil. 1720", notesM: 2081.7, shareL: 4840, fxD: 11.75, event: "17 juillet : 16 étouffés rue Vivienne" },
  { date: "1720-08", label: "Août 1720", notesM: 2006.8, shareL: 4367, fxD: 8.13, event: "Dépêche Pulteney (PRO SP 78/166) : 8 d." },
  { date: "1720-09", label: "Sept. 1720", notesM: 2001.7, shareL: 5133, fxD: 6.0, event: "Plancher du change papier (6,0 d., -80 %)" },
  { date: "1720-10", label: "Oct. 1720", notesM: 2069.0, shareL: 4117, fxD: 14.0, event: "Arrêt du 10 octobre : démonétisation au 1er nov." },
  { date: "1721-01", label: "Janv. 1721", notesM: 685.3, shareL: 240, event: "Fuite de Law ; ouverture du Visa (511 000 déposants)" }
]

export interface AssignatPoint {
  readonly date: string
  readonly label: string
  readonly issuedBn: number
  readonly seineValue: number
  readonly renteF?: number
  readonly phase: string
  readonly event: string
}

export const ASSIGNATS_SERIES: ReadonlyArray<AssignatPoint> = [
  { date: "1789-12", label: "Déc. 89", issuedBn: 0.4, seineValue: 100.0, phase: "Bon 5 %", event: "400 M de bons hypothécaires à 5 % sur les biens du clergé" },
  { date: "1790-09", label: "Sept. 90", issuedBn: 1.2, seineValue: 95.5, phase: "Cours forcé", event: "0 % et cours forcé (29 sept. 1790)" },
  { date: "1791-01", label: "Janv. 91", issuedBn: 0.56, seineValue: 91.5, phase: "Cours forcé", event: "Début du tableau officiel de la Seine" },
  { date: "1791-12", label: "Déc. 91", issuedBn: 1.8, seineValue: 68.5, phase: "Cours forcé", event: "Dépréciation déjà à -31,5 % avant la guerre" },
  { date: "1792-06", label: "Juin 92", issuedBn: 2.0, seineValue: 58.5, phase: "Guerre", event: "Guerre déclarée (20 avr.) : 82 % financés par la planche" },
  { date: "1792-10", label: "Oct. 92", issuedBn: 2.4, seineValue: 69.0, phase: "Guerre", event: "Rebond militaire après Valmy" },
  { date: "1793-08", label: "Août 93", issuedBn: 4.12, seineValue: 32.0, phase: "Guerre", event: "Suppression de la Caisse d'Escompte (24 août)" },
  { date: "1793-10", label: "Oct. 93", issuedBn: 5.0, seineValue: 30.0, phase: "Maximum", event: "Creux avant le Maximum général" },
  { date: "1793-12", label: "Déc. 93", issuedBn: 6.5, seineValue: 51.5, phase: "Maximum", event: "Rebond coercitif sous le Maximum (51,50 l.)" },
  { date: "1794-07", label: "Juil. 94", issuedBn: 8.0, seineValue: 34.0, phase: "Maximum", event: "9 Thermidor : maintien contraint autour de 34 l." },
  { date: "1794-12", label: "Déc. 94", issuedBn: 10.0, seineValue: 23.75, phase: "Hyperinflation", event: "Abolition du Maximum (24 déc.) : accélération" },
  { date: "1795-04", label: "Avr. 95", issuedBn: 14.0, seineValue: 10.25, phase: "Hyperinflation", event: "Disette (impôts réduits à 6,4 % des dépenses)" },
  { date: "1795-06", label: "Juin 95", issuedBn: 18.0, seineValue: 5.5, phase: "Hyperinflation", event: "Émeutes de Prairial" },
  { date: "1795-12", label: "Déc. 95", issuedBn: 30.0, seineValue: 0.46, phase: "Hyperinflation", event: "Passage sous 0,50 l. pour 100 l." },
  { date: "1796-02", label: "Fév. 96", issuedBn: 45.58, seineValue: 0.3625, phase: "Bris planches", event: "19 févr. 1796 : 45,58 Mds émis ; 0,3625 l. (-99,64 %)" },
  { date: "1797-01", label: "Janv. 97", issuedBn: 45.58, seineValue: 0, renteF: 8.25, phase: "Déflation", event: "Mandats démonétisés (4 févr.) ; rente 5 % à 8,25 F" },
  { date: "1797-06", label: "Juin 97", issuedBn: 45.58, seineValue: 0, renteF: 36.75, phase: "Déflation", event: "Sommet avant la banqueroute des Deux-Tiers (30 sept.)" },
  { date: "1799-09", label: "Sept. 99", issuedBn: 45.58, seineValue: 0, renteF: 7.0, phase: "Déflation", event: "Rente 5 % au plancher à 7,00 F avant Brumaire" }
]

export interface BoePoint {
  readonly year: number
  readonly notesM: number
  readonly bullionM: number
  readonly coverPct: number
  readonly debtM: number
  readonly consolsPct: number
}

export const BOE_RESTRICTION_SERIES: ReadonlyArray<BoePoint> = [
  { year: 1793, notesM: 11.24, bullionM: 4.09, coverPct: 36.4, debtM: 271.7, consolsPct: 3.96 },
  { year: 1796, notesM: 10.07, bullionM: 2.56, coverPct: 25.4, debtM: 380.5, consolsPct: 4.88 },
  { year: 1797, notesM: 9.19, bullionM: 1.11, coverPct: 12.1, debtM: 410.0, consolsPct: 5.91 },
  { year: 1798, notesM: 12.54, bullionM: 5.83, coverPct: 46.5, debtM: 450.5, consolsPct: 5.93 },
  { year: 1800, notesM: 16.12, bullionM: 6.14, coverPct: 38.1, debtM: 496.6, consolsPct: 4.70 },
  { year: 1802, notesM: 14.38, bullionM: 4.15, coverPct: 28.9, debtM: 561.3, consolsPct: 4.23 },
  { year: 1805, notesM: 16.86, bullionM: 5.88, coverPct: 34.9, debtM: 623.6, consolsPct: 5.07 },
  { year: 1808, notesM: 15.72, bullionM: 7.86, coverPct: 50.0, debtM: 670.0, consolsPct: 4.52 },
  { year: 1810, notesM: 20.12, bullionM: 3.50, coverPct: 17.4, debtM: 688.5, consolsPct: 4.41 },
  { year: 1812, notesM: 22.36, bullionM: 2.98, coverPct: 13.3, debtM: 734.7, consolsPct: 5.01 },
  { year: 1813, notesM: 22.19, bullionM: 2.92, coverPct: 13.2, debtM: 816.6, consolsPct: 5.11 },
  { year: 1814, notesM: 23.71, bullionM: 2.29, coverPct: 9.7, debtM: 844.1, consolsPct: 4.52 },
  { year: 1815, notesM: 26.09, bullionM: 2.05, coverPct: 7.9, debtM: 888.7, consolsPct: 5.04 },
  { year: 1819, notesM: 23.52, bullionM: 4.19, coverPct: 17.8, debtM: 873.1, consolsPct: 4.27 },
  { year: 1821, notesM: 22.28, bullionM: 12.01, coverPct: 53.9, debtM: 867.8, consolsPct: 4.00 }
]

// ============================================================================
// Annexe A2 — Séries CSV archivées
// ============================================================================

export const D0_CSV_SERIES: ReadonlyArray<{
  readonly file: string
  readonly scope: string
  readonly rows: string
  readonly sourceIds: ReadonlyArray<string>
}> = [
  {
    file: "archives/series/1716-1720-law.csv",
    scope: "Stock net de billets, cours de l'action Compagnie des Indes et change Paris–Londres (1716–1721)",
    rows: "18 jalons mensuels recoupés (Dutot 1738, Velde 2014, Yale ICF)",
    sourceIds: ["PRE-002", "PRE-003"]
  },
  {
    file: "archives/series/1789-1799-assignats-et-rente.csv",
    scope: "Émissions cumulées d'assignats, tableau officiel de la Seine et rente 5 % consolidée (1789–1799)",
    rows: "18 jalons vérifiés (Tableau de la Seine an VI, Salefranque 1898, Courtois 1877)",
    sourceIds: ["PRE-007", "PRE-008"]
  },
  {
    file: "archives/series/biens-nationaux-1791-1798.csv",
    scope: "18 ventes nominatives de biens nationaux avec distinction entre quittances directes et bornes hautes",
    rows: "18 adjudications (Marion 1908, AD 31 6 Q, AD Vosges, AN MC/ET/XLVIII/550)",
    sourceIds: ["PRE-009"]
  }
]

// ============================================================================
// Annexe A3 — Biens nationaux, transferts et plan de salle de lecture
// ============================================================================

export interface BienNationalRow {
  readonly id: number
  readonly date: string
  readonly bien: string
  readonly dept: string
  readonly acquereur: string
  readonly regime: string
  readonly prixNominal: string
  readonly valeurReelle: string
  readonly note: string
  readonly status: "primaire_lu" | "localise" | "secondaire_a_verifier"
}

export const BIENS_NATIONAUX: ReadonlyArray<BienNationalRow> = [
  { id: 1, date: "2 janv. 1791", bien: "Domaine du Terral (ex-évêques de Maguelone)", dept: "Hérault (34)", acquereur: "Pierre-Joseph Cambon et frères", regime: "14 mai 1790 (12 annuités)", prixNominal: "131 000 l.", valeurReelle: "119 865 l. (borne haute)", note: "Cours Seine 91,5 % ; valeur inférieure si étalé sur 12 ans", status: "primaire_lu" },
  { id: 2, date: "4 janv. 1791", bien: "Château et domaine de Saint-Drézéry", dept: "Hérault (34)", acquereur: "J.-J.-R. de Cambacérès (futur Deuxième Consul)", regime: "14 mai 1790 (12 annuités)", prixNominal: "50 100 l.", valeurReelle: "45 842 l. (borne haute)", note: "Via prête-nom ; borne haute au cours de janv. 1791 (91,5 %)", status: "secondaire_a_verifier" },
  { id: 3, date: "17 janv. 1791", bien: "Clos de Vougeot (50 ha vignes) et Château de Gilly", dept: "Côte-d'Or (21)", acquereur: "Focard puis banquiers L. et P.-A. Ravel", regime: "14 mai 1790 (12 annuités)", prixNominal: "1 140 600 l.", valeurReelle: "1 043 649 l. (borne haute)", note: "Estimé 400 000 l. ; borne haute au cours de janv. 1791", status: "secondaire_a_verifier" },
  { id: 4, date: "Janv. 1791", bien: "Granges de Vaulerent (234 ha) et Longperrier (643 ha)", dept: "Seine-et-Oise (95)", acquereur: "L.-M. Lepeletier de Saint-Fargeau (député)", regime: "14 mai 1790 (12 annuités)", prixNominal: "1 312 000 l.", valeurReelle: "1 200 480 l. (borne haute)", note: "Ex-abbaye de Chaalis ; borne haute au cours de janv. 1791", status: "secondaire_a_verifier" },
  { id: 5, date: "Janv.–mars 1791", bien: "Ferme du Château de Tremblay (1 240 arpents)", dept: "Seine-et-Oise (93)", acquereur: "Jean Girardot de Marigny (Caisse d'Escompte)", regime: "14 mai 1790 (12 annuités)", prixNominal: "1 079 700 l.", valeurReelle: "977 129 à 987 926 l.", note: "AD Yvelines Q 354 ; borne haute si étalé sur 12 ans", status: "localise" },
  { id: 6, date: "4 mai 1791", bien: "Abbaye de Cîteaux (bâtiments et 800 ha)", dept: "Côte-d'Or (21)", acquereur: "Société Duleu/Dardelin puis J.-F.-X. Fromme d'Amance", regime: "14 mai 1790 (12 annuités)", prixNominal: "862 000 l.", valeurReelle: "734 855 l. (borne haute)", note: "AD Côte-d'Or Q 822–825 ; cours Seine mai 1791 = 85,25 %", status: "localise" },
  { id: 7, date: "Mai 1791", bien: "Abbaye de Royaumont (filature de 300 ouvriers)", dept: "Seine-et-Oise (95)", acquereur: "Marquis Bourguet de Guilhem de Travanet", regime: "14 mai 1790 (12 annuités)", prixNominal: "642 341 l.", valeurReelle: "547 596 l. (borne haute)", note: "AN F/17/1263 ; cours Seine mai 1791 = 85,25 %", status: "localise" },
  { id: 8, date: "25–30 mai 1791", bien: "Fermes de Chalmassy et de l'Archevêché à Tremblay", dept: "Seine-et-Oise (93)", acquereur: "Guillaume Mallet (3e régent fondateur BdF)", regime: "14 mai 1790 (12 annuités)", prixNominal: "270 000 l.", valeurReelle: "230 175 l. (borne haute)", note: "ANMT 57 AQ ; Chalmassy érigée en majorat impérial (1813)", status: "localise" },
  { id: 9, date: "17 janv. 1792", bien: "Abbaye de Saint-Wandrille (Fontenelle)", dept: "Seine-Inf. (76)", acquereur: "Nicolas-Cyprien Lenoir (industriel d'Yvetot)", regime: "14 mai 1790 (12 annuités)", prixNominal: "100 000 l.", valeurReelle: "64 500 l. (borne haute)", note: "Cours Seine janv. 1792 = 64,5 % (borne haute)", status: "secondaire_a_verifier" },
  { id: 10, date: "10 févr. 1792", bien: "Abbaye de Clairvaux (papeterie puis prison d'État)", dept: "Aube (10)", acquereur: "Pierre Cauzon (architecte à Bar-sur-Aube)", regime: "14 mai 1790 (12 annuités)", prixNominal: "160 500 l.", valeurReelle: "91 485 à 103 523 l.", note: "Confirmé par décret du 8 avr. 1794 ; borne haute", status: "primaire_lu" },
  { id: 11, date: "Janv. 1793", bien: "Domaine rural du Cher (cas comptable sur quittances)", dept: "Cher (18)", acquereur: "Acquéreur du Cher (relevé AD Cher Q)", regime: "Annuités soldées 1793–95", prixNominal: "30 000 F", valeurReelle: "5 903,80 F (19,7 %)", note: "Calcul direct sur quittances par Marcel Marion (1908, p. XVII)", status: "primaire_lu" },
  { id: 12, date: "28 sept. 1793", bien: "Abbaye royale de Chaalis (bâtiments et bois)", dept: "Oise (60)", acquereur: "Pierre-Étienne-Joseph Paris (négociant)", regime: "Assignats (2e phase)", prixNominal: "159 000 l.", valeurReelle: "47 700 l. (borne haute)", note: "Estimée 331 405 l. en 1791 ; cours Seine sept. 1793 = 30 %", status: "secondaire_a_verifier" },
  { id: 13, date: "Févr.–mars 1795", bien: "Domaine de Las Brugues (Saint-Simon, Toulouse)", dept: "Haute-Garonne (31)", acquereur: "Acquéreur toulousain (sommier AD 31 6 Q)", regime: "Assignats hyperinflation", prixNominal: "125 000 l.", valeurReelle: "3 708 l. (2,97 %)", note: "Calcul direct sur sommiers 6 Q par Henri Martin", status: "primaire_lu" },
  { id: 14, date: "10 juil. 1795", bien: "Compagnie des Mines d'Anzin (46,18 % du capital)", dept: "Nord (59)", acquereur: "Claude Périer, Le Couteulx, Sabatier et Desprez", regime: "Biens d'émigrés (assignats)", prixNominal: "2 261 700 l.", valeurReelle: "79 160 à 84 814 l.", note: "AN MC/ET/XLVIII/550 ; cours Seine juil. 1795 = 3,50 à 3,75 %", status: "localise" },
  { id: 15, date: "Mai–juin 1796", bien: "Abbaye de Chaumousey et plus de 48 ha de terres", dept: "Vosges (88)", acquereur: "Soumissionnaire sans enchères (Vosges)", regime: "Mandats (28 ventôse IV)", prixNominal: "54 989 l. (estim.)", valeurReelle: "6 500 F (11,8 %)", note: "Calcul direct sur dossiers des Vosges par Léon Schwab", status: "primaire_lu" },
  { id: 16, date: "12 juin 1796", bien: "Château et domaine de Vilgénis (455,5 ha ex-Condé)", dept: "Seine-et-Oise (91)", acquereur: "Dettmar Basse (diplomate de Francfort)", regime: "Mandats (28 ventôse IV)", prixNominal: "727 588 l.", valeurReelle: "29 104 à 58 207 l.", note: "Soumission sans enchères ; cours mandats prairial IV = 4 à 8 %", status: "secondaire_a_verifier" },
  { id: 17, date: "Juil.–août 1796", bien: "Maison rue Tolosane (Toulouse)", dept: "Haute-Garonne (31)", acquereur: "Soumissionnaire toulousain (sommier AD 31 6 Q)", regime: "Mandats (28 ventôse IV)", prixNominal: "36 000 l. (estim.)", valeurReelle: "6 048 l. (16,8 %)", note: "Soldée par 151 200 l. de mandats à 4 % ; calcul direct H. Martin", status: "primaire_lu" },
  { id: 18, date: "21 avr. 1798", bien: "Abbaye de Cluny (Cluny III)", dept: "Saône-et-Loire (71)", acquereur: "Bâtonnard, Vachier et Génillon", regime: "Bons des Deux-Tiers (an VI)", prixNominal: "2 014 000 F", valeurReelle: "38 266 à 50 000 F", note: "Payée en bons des Deux-Tiers (1,90 %) et numéraire, non en assignats", status: "secondaire_a_verifier" }
]

export const D0_READING_ROOM_PLAN: ReadonlyArray<{
  readonly priority: string
  readonly depot: string
  readonly cote: string
  readonly question: string
}> = [
  {
    priority: "P1",
    depot: "Archives nationales (Pierrefitte)",
    cote: "G/7/1628–1629 et E//1985",
    question: "Vérifier directement les brouillons autographes de Law sur les arrêts de mars et mai 1720 et les minutes fondatrices de 1716."
  },
  {
    priority: "P2",
    depot: "Bibliothèque nationale de France",
    cote: "NAF 2560 (fol. 870) et AN G/7/1119",
    question: "Contrôler les tableaux nominatifs du Visa (552 362 déclarations) et les pièces du mémoire Fénelon sur les faveurs d'initiés."
  },
  {
    priority: "P3",
    depot: "Archives nationales / départementales",
    cote: "AN Q/2/1–222 et AN MC/ET/XLVIII/550",
    question: "Établir les dates exactes d'acquittement des annuités sur les adjudications de 1791–1795 et vérifier l'acte de cession des mines d'Anzin."
  },
  {
    priority: "P4",
    depot: "Parliamentary Archives / Bank of England",
    cote: "Lords 1819 Appendix C.1 et BoE Court Books (1797–1815)",
    question: "Contrôler directement la série mensuelle du prix de l'or en 1813–1816 et les délibérations des directeurs pendant la Restriction."
  }
]

export const D0_A3_WORKFILES: ReadonlyArray<WorkfileLink> = [
  W0("01-systeme-de-law-1716-1720.md", "Le Système de Law 1716–1720 (01)"),
  W0("02-caisse-escompte-et-assignats-1776-1797.md", "Caisse d'Escompte et Assignats (02)"),
  W0("03-biens-nationaux-et-qui-gagne-qui-perd-1720-1799.md", "Biens nationaux et transferts (03)"),
  W0("04-contre-champ-banque-angleterre-1797-1815.md", "Contre-champ Banque d'Angleterre (04)")
]

// ============================================================================
// Fiches de sources du Dossier 00 (PRE-001 à PRE-009 + BF-027)
// ============================================================================

export const DOSSIER00_SOURCES: ReadonlyArray<SourcePiece> = [
  {
    id: "PRE-001",
    title: "Lettres patentes des 2 et 20 mai 1716 (Banque générale de John Law) et arrêt du 10 avril 1717",
    cote: "BnF F-20974 (93) · Gallica ark:/12148/bd6t54204102p et btv1b86068910 · AN E//1985 et E//1989",
    depot: "Bibliothèque nationale de France / Archives nationales",
    date: "2 mai 1716 – 10 avril 1717",
    period: "1716-1797",
    nature: "Lettres patentes royales et règlement fondateur",
    layer: "trace",
    status: "lu",
    url: "https://gallica.bnf.fr/ark:/12148/bd6t54204102p",
    secondaryUrl: "https://gallica.bnf.fr/ark:/12148/btv1b86068910",
    summary:
      "Fonde la première banque d'émission privée de France (capital 6 M L, dont trois quarts en billets d'État), strictement interdite de commerce (art. XVIII) et d'emprunt (art. XIX). Les billets sont payables au porteur en écus de banque de poids et titre invariables, protégeant le porteur contre les manipulations royales de la monnaie. L'arrêt du 10 avril 1717 les admet en paiement de tous les impôts.",
    limits: "Exemplaires originaux AN E//1985 et E//1989 localisés ; articles XVIII et XIX vérifiés via Bindseil (BCE OP 234) et éditions imprimées.",
    excerpts: [
      {
        label: "La règle de la Banque générale privée (1716–1718)",
        locator: "Lettres patentes du 2 mai 1716 (art. XVIII–XIX) et arrêt du 10 avril 1717",
        text: "Capital 6 millions de livres ; billets payables à vue en écus de banque de poids et titre de ce jour (invariables malgré la refonte de mai 1718) ; interdiction formelle à la Banque de faire aucun commerce ni d'emprunter à intérêt. Circulation maintenue à 39,5 M L net fin 1718 (environ 50 % d'encaisse)."
      }
    ]
  },
  {
    id: "PRE-002",
    title: "Nicolas Dutot (1738), Réflexions politiques sur les finances et le commerce (séries 1716–1720)",
    cote: "La Haye, 1738, t. II, pp. 105–116 et 363–365 · Recoupé par Velde (2014, Table 9.2) et Yale ICF",
    depot: "BnF / Internet Archive / Yale ICF",
    date: "1738",
    period: "1716-1797",
    nature: "Source comptable primaire d'un ancien caissier de la Compagnie des Indes",
    layer: "trace",
    status: "lu",
    url: "https://archive.org/details/rflexionspolitiq02duto",
    summary:
      "Établit les deux temps du Système : en 1716–1717, la Banque générale soutient le change Paris–Londres au-dessus du pair (47 à 48,5 d. pour un écu de 3 L). En 1719–1720, après la nationalisation en Banque royale (4 déc. 1718) et la conversion de 1 499,8 M L de dette royale, le stock net de billets passe de 38 M L (avr. 1719) à 2 359–2 380 M L (juin 1720) sur 2,92 Mds imprimés.",
    limits: "Les cours journaliers de l'action Compagnie des Indes proviennent de la base Yale ICF (Gazette d'Amsterdam, Murphy 1997, Velde 2004).",
    excerpts: [
      {
        label: "Du soutien du change à la montée des billets",
        locator: "Dutot (1738), t. II, pp. 106–116 et 363–365",
        text: "Mai 1716 – avr. 1717 : change Paris–Londres à 47,1–48,0 d. (au-dessus du pair 45 1/3 d.).\nDéc. 1719 : 769 M L de billets ; mars 1720 : 1 261,5 M L ; avril 1720 : 2 054,0 M L (+792 M en un mois après le prix plancher de 9 000 L) ; juin 1720 : 2 359–2 380 M L."
      }
    ]
  },
  {
    id: "PRE-003",
    title: "Arrêts des 5 mars et 21 mai 1720, Journaux Marais et Barbier (17 juil.) et dépêche Pulteney (PRO SP 78/166)",
    cote: "AN G/7/1628–1629 (brouillon autographe Law) · PRO/TNA SP 78/166 · Journaux Marais et Barbier",
    depot: "Archives nationales / The National Archives (Kew) / BnF",
    date: "5 mars – 1er novembre 1720",
    period: "1716-1797",
    nature: "Arrêts du Conseil, dépêche diplomatique et journaux témoins",
    layer: "trace",
    status: "lu",
    url: "https://gallica.bnf.fr/ark:/12148/bpt6k3048400j",
    summary:
      "Documente l'engrenage de l'effondrement : arrêt du 5 mars 1720 garantissant un prix plancher de l'action à 9 000 L à guichet ouvert en billets neufs ; arrêt du 21 mai 1720 réduisant de moitié billets et actions (révoqué le 27 mai mais brisant la confiance) ; émeute du 17 juillet 1720 rue Vivienne (16 étouffés) ; change Paris–Londres tombé à 8 d. les 23–24 août (Pulteney, PRO SP 78/166) puis 6,0 d. le 20 sept., avant démonétisation au 1er nov. 1720.",
    limits: "Le brouillon autographe de Law (AN G/7/1628–1629) est localisé pour consultation physique ; les textes des arrêts et journaux sont lus sur éditions imprimées.",
    excerpts: [
      {
        label: "Rectification du pic boursier et chute de 1720",
        locator: "Analyse 01 (Yale ICF, Marais, Barbier et Pulteney SP 78/166)",
        text: "Pic attesté de l'action Compagnie des Indes : 10 025 L (2 déc. 1719) et 10 100 L (8 janv. 1720) ; la légende des « 18 000 L » vient d'une confusion sur « dix-huit cents » (% du pair).\n17 juillet 1720 : 16 personnes étouffées rue Vivienne devant la Banque ; 20 sept. 1720 : change à 6,0 d. (-80 %)."
      }
    ]
  },
  {
    id: "PRE-004",
    title: "Le Visa de 1721–1724 (frères Pâris) et Mémoire Fénelon sur les faveurs d'initiés",
    cote: "BnF NAF 2560 (fol. 870 : 552 362 déclarations) · AN G/7/1119 (Fénelon) · Velde (2014, 2016)",
    depot: "BnF / Archives nationales",
    date: "1721–1726",
    period: "1716-1797",
    nature: "Liquidation publique, mémoire d'inspection et bilans comptables",
    layer: "trace",
    status: "lu",
    url: "https://www.chicagofed.org/publications/working-papers/2016/wp2016-08",
    summary:
      "Bilan social du krach : environ 511 000 déposants (552 362 déclarations BnF NAF 2560), 2 222,5 M L de papier réduits à 1 700,7 M L. Malgré l'absence de coupe nominale sous 500 L, le porteur moyen ne récupère en valeur marchande réelle que 17 à 20 % en 1722, tandis que les princes (Conti, Bourbon) et porteurs d'ordres spéciaux de Law (AN G/7/1119) ont encaissé des espèces à temps. La Couronne réduit sa dette réelle par 44 % de dévaluation métallique (28 à 49,8 L/marc), mais le mot « banque » devient tabou pour quatre-vingts ans.",
    limits: "Données chiffrées issues des dépouillements primaires de F. Velde (2014, 2016) sur BnF NAF 2560 et AN G/7/1119 (cotes vérifiées).",
    excerpts: [
      {
        label: "Faveurs d'initiés et perte réelle des porteurs",
        locator: "AN G/7/1119 (Fénelon) et Velde (2016, Tables 1–5)",
        text: "Mémoire Fénelon (AN G/7/1119) : « il était d'usage établi à la Banque de payer en espèces les billets aux porteurs d'ordres spéciaux de M. Law ».\nVisa (1721–1724) : 2 222,5 M L présentés, 1 700,7 M L liquidés, certificats négociés à 22–25 % en 1722 (récupération réelle de 17 à 20 %)."
      }
    ]
  },
  {
    id: "PRE-005",
    title: "La Caisse d'Escompte (1776–1793) : arrêt du 24 mars 1776, capture fiscale à 265 M et suppression",
    cote: "Gallica btv1b86150360 (24 mars 1776) · AP t. XV (mai 1790), t. XIX et t. LXXII p. 701 (24 août 1793)",
    depot: "BnF Gallica / Archives parlementaires",
    date: "24 mars 1776 – 24 août 1793",
    period: "1716-1797",
    nature: "Arrêt du Conseil et débats parlementaires primaires",
    layer: "trace",
    status: "lu",
    url: "https://gallica.bnf.fr/ark:/12148/btv1b86150360",
    secondaryUrl: "https://gallica.bnf.fr/ark:/12148/bpt6k495339",
    summary:
      "Créée sous Turgot et Panchaud sans employer le mot « banque », la Caisse d'Escompte réussit pendant sept ans à 4 % (1 M en 1778 à plus de 40 M en 1783). Elle cède sous la ponction de l'État : panique d'août 1783 dès une avance secrète de 6 M (encaisse tombée à 138 000 l.), puis 70 M prélevés sur son capital de 100 M en févr. 1787, cours forcé le 18 août 1788 et 265 M d'engagements cumulés sur le Trésor fin 1789 (70 + 25 + 90 + 80 M, AP t. XV et XIX), avant suppression par Cambon le 24 août 1793.",
    limits: "L'original de Laffon de Ladébat (1807, Gallica bpt6k433350) est localisé ; les chiffres clés ont été vérifiés directement dans les Archives parlementaires et Mirabeau (1785).",
    excerpts: [
      {
        label: "Capture fiscale de la Caisse d'Escompte par le Trésor",
        locator: "AP t. XV (rapport d'Allarde, mai 1790) et t. LXXII (p. 701, 24 août 1793)",
        text: "Engagements sur le Trésor fin 1789 : 70 M (dépôt 1787) + 25 M + 90 M + 80 M = 265 M de livres. Suppression décrétée sur rapport de Cambon le 24 août 1793."
      }
    ]
  },
  {
    id: "PRE-006",
    title: "Débats de septembre 1790 sur les Assignats (Talleyrand, Dupont de Nemours, Condorcet, Necker) et décret du 29 sept. 1790",
    cote: "Archives parlementaires t. XVIII (pp. 365, 530, 684) et t. XIX (pp. 48–52, 313–316) · Archive.org opinion00unse_3cx",
    depot: "BnF Gallica / Internet Archive / ARTFL",
    date: "27 août – 29 septembre 1790",
    period: "1716-1797",
    nature: "Discours parlementaires imprimés et décret de la Constituante",
    layer: "trace",
    status: "lu",
    url: "https://archive.org/details/opinion00unse_3cx",
    summary:
      "Acte de basculement de l'assignat : né comme simple bon hypothécaire à 5 % (400 M, 19–21 déc. 1789), il devient le 29 sept. 1790 un papier-monnaie forcé sans intérêt plafonné à 1,2 Md, malgré les avertissements de Talleyrand (18 sept.), Dupont de Nemours (25 sept.), Condorcet et Necker.",
    limits: "Discours de Talleyrand et Dupont lus directement sur textes primaires ; Condorcet et Necker recoupés sur AP t. XVIII.",
    excerpts: [
      {
        label: "L'avertissement de Talleyrand (18 septembre 1790)",
        locator: "Opinion de M. l'Évêque d'Autun sur la fabrication des assignats-monnoie (18 sept. 1790)",
        text: "La loi peut forcer un créancier à recevoir l'assignat en paiement d'une vieille dette, mais aucune loi ne peut forcer un vendeur à ne pas hausser ses prix en proportion de la défiance envers le papier."
      }
    ]
  },
  {
    id: "PRE-007",
    title: "Tableau de dépréciation de la Seine (1797), Vigneti (1797), Neymarck (1889) et Salefranque (1898)",
    cote: "BHVP 28148 (Archive.org tableaudedprciat00sein_0) · ARTFL frc/22366 · Numdam JSFS 1889 et 1898",
    depot: "BHVP / Internet Archive / Numdam",
    date: "1791–1797 (éd. 1889–1898)",
    period: "1716-1797",
    nature: "Échelle officielle départementale de dépréciation et séries statistiques",
    layer: "trace",
    status: "lu",
    url: "https://archive.org/details/tableaudedprciat00sein_0",
    secondaryUrl: "https://www.numdam.org/item/JSFS_1889__30__81_0.pdf",
    summary:
      "Donne la courbe mensuelle officielle vérifiée de la valeur métallique de 100 l. d'assignats dans la Seine : 91,50 l. (janv. 1791), 30,00 l. (oct. 1793), rebond coercitif sous le Maximum et la Terreur à 51,50 l. (déc. 1793), 34,00 l. (juil. 1794), effondrement post-Maximum (24 déc. 1794) jusqu'à 0,3625 l. (-99,64 %) au 19 février 1796, jour du bris des planches place Vendôme après 45 581 412 018 F émis. Selon Sargent et Velde (1995), la planche finance environ 82 % des dépenses publiques réelles entre avril 1792 et août 1795.",
    limits: "Les 82 % de seigneuriage proviennent de la reconstitution économétrique de Sargent et Velde (1995, JPE pp. 506–507, secondaire à vérifier).",
    excerpts: [
      {
        label: "Du rebond du Maximum au bris des planches (19 février 1796)",
        locator: "Tableau de la Seine (an VI) · Vigneti (1797) · Salefranque JSFS (1898, p. 97)",
        text: "Oct. 1793 : 30,00 l. ; déc. 1793 (Maximum et Terreur) : 51,50 l. ; déc. 1794 (abolition du Maximum) : 23,00 l. ; juin 1795 : 4,00 l. ; 19 févr. 1796 (30 pluviôse an IV) : 45 581 412 018 F émis, 100 l. = 0,3625 l. (-99,64 %)."
      }
    ]
  },
  {
    id: "PRE-008",
    title: "Mandats territoriaux (1796–1797), Banqueroute des Deux-Tiers (30 sept. 1797) et Cours de la Rente 5 % (Courtois 1877)",
    cote: "Loi 16 pluviôse an V (ARTFL revlawallhub/91/231) · Loi 9 vendémiaire an VI · Numdam JSFS 1877 t. 18 p. 88",
    depot: "ARTFL / Numdam",
    date: "1796–1799 (éd. 1877)",
    period: "1716-1797",
    nature: "Lois de liquidation et série boursière primaire",
    layer: "trace",
    status: "lu",
    url: "https://www.numdam.org/item/JSFS_1877__18__86_0.pdf",
    summary:
      "Documente la sortie de l'hyperinflation qui précède 1800 : échec des 2,4 Mds de mandats territoriaux (18 F dès l'émission en mars 1796, 4 F en juin, démonétisés autour de 1 % le 4 févr. 1797), banqueroute des Deux-Tiers (30 sept. 1797) effaçant deux tiers de la dette publique, et déflation métallique de 1797–1799 où le Tiers consolidé 5 % tombe à 7,00 F (sept.–oct. 1799) avant le rebond du 18 Brumaire (11,38 F puis 44 F en 1800).",
    limits: "Série boursière Courtois 1877 archivée en PDF miroir local dans archives/pdf/PRE-008_courtois-1877-cours-bourse.pdf.",
    excerpts: [
      {
        label: "La rente à 7 francs à la veille de 1800",
        locator: "Alphonse Courtois, JSFS t. 18 (1877), p. 88",
        text: "17 janv. 1797 : 8,25 F ; juin 1797 : 36,75 F ; 7 janv. 1798 (après Deux-Tiers) : 7,00 F ; Tiers consolidé 5 % : 17,00 F (janv. 1798), 7,00 F (sept.–oct. 1799), 11,38 F (8 nov. 1799, veille du 18 Brumaire)."
      }
    ]
  },
  {
    id: "PRE-009",
    title: "Biens nationaux (1790–1799) : Marion (1908), sommiers AD 31 6 Q et Vosges, Bodinier et Teyssier (2000)",
    cote: "AN Q/2/1–222 · AP DQ10 · AD Cher Q (Marion 1908 p. XVII) · AD Haute-Garonne 6 Q · AD Vosges · AN MC/ET/XLVIII/550 (Anzin)",
    depot: "Archives nationales / Archives départementales / Internet Archive",
    date: "1790–1799 (éd. 1908–2010)",
    period: "1716-1797",
    nature: "Sommiers des Domaines, quittances d'acquéreurs et bilans statistiques nationaux",
    layer: "trace",
    status: "lu",
    url: "https://archive.org/details/laventedesbiens00marigoog",
    secondaryUrl: "https://archive.org/details/dpartementdesvos01schw",
    summary:
      "Sur environ 1,1 million de lots et 4,725 millions d'hectares (8,5 à moins de 10 % du territoire français, Bodinier et Teyssier 2000), la bourgeoisie (8,4 % de la population) acquiert environ 50 % des surfaces et la paysannerie 35 à 40 %. Les quittances dépouillées sur sommiers (Marion p. XVII, Martin AD 31 6 Q, Schwab Vosges) montrent des prix réels tombant entre 3 % et 20 % du nominal dès que les paiements glissent en 1795–1796.",
    limits: "Les 18 cas nominatifs distinguent strictement les calculs directs sur quittances échelonnées des bornes hautes calculées au cours officiel Seine de la date d'adjudication.",
    excerpts: [
      {
        label: "Cas comptables vérifiés sur quittances et sommiers (1793–1798)",
        locator: "Marion (1908 p. XVII) · H. Martin (AD 31 6 Q) · L. Schwab (Vosges) · AN MC/ET/XLVIII/550",
        text: "Cher (Marion p. XVII) : 30 000 F adjugés en janv. 1793, 5 903,80 F réels (19,7 %) grâce aux annuités soldées en 1795.\nToulouse, Las Brugues (AD 31 6 Q) : 125 000 l. (févr. 1795), 3 708 l. réelles (2,97 %).\nMines d'Anzin (46,18 %, 10 juil. 1795) : Claude Périer et Le Couteulx, 2 261 700 l. en assignats = 79 160 à 84 814 l. métal.\nAbbaye de Chaumousey et plus de 48 ha (mandats mai 1796) : estimée 54 989 l., environ 6 500 F réels (11,8 %)."
      }
    ]
  },
  {
    id: "BF-027",
    title: "Contre-champ : la Banque d'Angleterre en guerre (Bank Restriction Act 1797–1821 et Bullion Report 1810)",
    cote: "37 Geo. 3 c. 45 (3 mai 1797) · Bullion Report (8 juin 1810) · Grands livres BoE 1696–2019",
    depot: "Bank of England Archives / Parliamentary Papers (Dossier 00, analyse 04)",
    date: "1797–1821",
    period: "1716-1797",
    nature: "Statuts, séries statistiques officielles BoE et rapport parlementaire",
    layer: "trace",
    status: "lu",
    url: "https://www.bankofengland.co.uk/statistics/research-datasets",
    summary:
      "Londres suspend la convertibilité or pendant vingt-quatre ans (1797–1821) avec une inflation contenue (+33,3 % sur 1797–1815, soit +1,61 % par an) et une décote maximale du billet de -29,2 % (août 1813), tout en portant la dette publique à £888,7 M (environ 22,4 Mds F, soit 18 fois la dette perpétuelle française) grâce au Parlement, à l'Income Tax (1799) et aux Consols 3 %.",
    limits: "Modèle de crédibilité institutionnelle parlementaire propre au cadre britannique ; la série mensuelle détaillée du prix de l'or (Lords 1819 App. C.1) reste à contrôler sur l'original imprimé.",
    excerpts: [
      {
        label: "Le contre-champ Londres et Paris (1797–1815)",
        locator: "Dossier 00, analyse 04 (synthèse chiffrée BoE et BdF)",
        text: "Banque d'Angleterre (1694, gouvernance élue par les actionnaires) : inconvertible vingt-quatre ans, circulation 407–658 M F, couverture or 7,9 % en 1815, dette souveraine 22,4 Mds F à 4,2–5,25 %.\nBanque de France (1800, tutelle impériale en 1806) : convertible en métal, circulation 11–134 M F, dette perpétuelle 1,26 Md F, financée par plus de 26 % de contributions extérieures puis 343,3 M d'avances en 1813."
      }
    ]
  }
]

export const getDossier00SourceById = (id: string): SourcePiece | undefined =>
  DOSSIER00_SOURCES.find((s) => s.id === id)
