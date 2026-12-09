import type {
  DossierEntrySpec,
  DossierNavItem,
  DossierTimelineSpec,
  EpisodeCalloutSpec,
  EpisodeSubLink,
  FiveStepEpisodeSpec,
  PieceEvidenceBlock,
  SectionGapSpec,
  WorkfileLink
} from "../framework/dossierTemplate.ts"
import type { ClaimVerdict, LayerKind, SourcePiece } from "../framework/types.ts"

export type Dossier00PageId =
  | "d0_entree"
  | "d0_s1"
  | "d0_s2"
  | "d0_s4"
  | "d0_s5"
  | "d0_s6"
  | "d0_a1"
  | "d0_a2"
  | "d0_a3"

export const DOSSIER00_NAV_ITEMS: ReadonlyArray<DossierNavItem> = [
  { id: "d0_entree", kind: "entry", code: "00", shortTitle: "Grande frise" },
  {
    id: "d0_s1",
    kind: "section",
    code: "I",
    dateLabel: "1716–1720",
    shortTitle: "John Law, de l'essai au krach",
    question:
      "Comment des billets de papier recherchés en 1716 provoquent-ils seize morts rue Vivienne en juillet 1720 ?"
  },
  {
    id: "d0_s4",
    kind: "section",
    code: "II",
    dateLabel: "1776–1793",
    shortTitle: "La Caisse d'Escompte",
    question:
      "Comment une banque privée prudente qui fonctionne sept ans finit-elle vidée par le Trésor royal puis supprimée en 1793 ?"
  },
  {
    id: "d0_s5",
    kind: "section",
    code: "III",
    dateLabel: "1789–1797",
    shortTitle: "Les assignats et les biens nationaux",
    question:
      "Pourquoi un billet garanti par des terres réelles perd-il 99,64 % de sa valeur en six ans, et qui rachète les domaines à 3 % du prix ?"
  },
  {
    id: "d0_s6",
    kind: "section",
    code: "IV",
    dateLabel: "1797–1821",
    shortTitle: "Contrepoint : la Banque d'Angleterre",
    question:
      "En 1797, Londres cesse aussi de payer ses billets en or : pourquoi son papier tient-il vingt-quatre ans de guerre sans faillite ?"
  },
  {
    id: "d0_s2",
    kind: "transversal",
    code: "T1",
    dateLabel: "Débats",
    shortTitle: "Ce qui est contesté",
    question:
      "Qu'est-ce que la mémoire du XVIIIe siècle monétaire prête à Law et aux assignats que les pièces démentent ?"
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
    "Par quel mécanisme la France brûle-t-elle trois fois son papier-monnaie entre 1716 et 1797, alors qu'au même moment Londres suspend l'or pendant vingt-quatre ans sans faire faillite ?",
  answer:
    "Par trois fois, des billets français fonctionnent tant qu'ils restent séparés du déficit de l'État, puis s'effondrent dès que le Trésor s'en sert pour payer ses dettes ou sa guerre (1720, 1787–1788, 1790–1796). À Londres, le billet tient vingt-quatre ans sans or (1797–1821) avec 1,61 % d'inflation annuelle moyenne parce que le Parlement vote l'impôt et soutient un emprunt public crédible.",
  contested: [
    {
      label: "Thèse de la malédiction française",
      statement:
        "attribue les trois faillites à une défiance culturelle contre le billet ; les pièces montrent deux banques échangeables en pièces viables avant ponction royale.",
      sourceIds: ["PRE-001", "PRE-005"]
    },
    {
      label: "Légende du krach de 1720",
      statement:
        "prête à l'action un pic à 18 000 livres et au Visa une protection des petits porteurs ; le pic attesté est à 10 100 livres et les certificats cotent 22 à 25 % en 1722.",
      sourceIds: ["PRE-003", "PRE-004"]
    },
    {
      label: "Loi mécanique de la fin de l'or",
      statement:
        "affirme que tout billet non échangeable en pièces mène à l'hyperinflation ; Londres suspend l'or de 1797 à 1821 tout en finançant 888,7 millions de livres sterling de dette.",
      sourceIds: ["BF-027"]
    }
  ],
  proofStatus: "provisoire",
  proofDetail:
    "Dix pièces primaires lues, trois séries chiffrées vérifiées (Law, Assignats, Biens nationaux) et les grands livres de la Banque d'Angleterre (1793–1821) établissent le mécanisme commun. Les brouillons autographes de Law (AN G/7/1628–1629), les dossiers originaux de la série Q/2 et l'annexe C.1 des Lords (1819) restent à ouvrir en salle.",
  firstSectionId: "d0_s1",
  firstSectionLabel: "Ouvrir l'Acte I : John Law",
  updatedLabel: "Mis à jour déc. 2026"
}

export const DOSSIER00_TIMELINE: DossierTimelineSpec = {
  spanLabel: "1716–1797",
  storyIn30s: [
    {
      period: "1716–1720",
      text: "John Law ouvre la première banque de billets en France : succès pendant deux ans, puis le Roi s'en empare pour effacer sa dette. Le billet s'effondre et ruine un demi-million de familles."
    },
    {
      period: "1720–1776",
      text: "Traumatisé, le royaume reste cinquante-six ans sans aucune banque d'émission. Le mot même de « banque » devient tabou."
    },
    {
      period: "1776–1793",
      text: "Turgot contourne le tabou en créant la Caisse d'Escompte. Elle fonctionne sept ans pour les marchands, puis le Trésor royal la vide en quatre ponctions avant que la Convention ne la supprime."
    },
    {
      period: "1789–1797",
      text: "La Révolution imprime ses propres billets gagés sur les terres du clergé — les assignats — mais la guerre fait tourner la planche jusqu'à la ruine. Au même moment, Londres arrête aussi de payer en or en 1797 et tient vingt-quatre ans."
    }
  ],
  stripTitle: "Tenue du papier-monnaie en France (1716–1797) et contrepoint anglais",
  stripSubtitle:
    "Indice synthétique de valeur du papier (100 = échange au pair en pièces d'or ou d'argent) : trois expériences françaises séparées par 56 ans sans banque, puis Londres en bloc comparatif détaché.",
  stripUnit: "Base 100 = valeur pleine en pièces · cliquer un jalon",
  stripPoints: [
    { year: "1716", label: "Banque générale", value: 100, targetId: "d0_s1" },
    { year: "1720", label: "Krach de Law", value: 18, targetId: "d0_s1", alert: true },
    { year: "1776", label: "Caisse d'Escompte", value: 100, targetId: "d0_s4" },
    { year: "1788", label: "Cours forcé", value: 42, targetId: "d0_s4", alert: true },
    { year: "1790", label: "Assignat forcé", value: 91, targetId: "d0_s5" },
    { year: "1796", label: "0,36 livre", value: 1, targetId: "d0_s5", alert: true }
  ],
  stripSegments: [
    {
      label: "1. John Law",
      points: [
        { year: "1716", label: "Banque générale", value: 100, targetId: "d0_s1" },
        { year: "1718", label: "Banque royale", value: 96, targetId: "d0_s1" },
        { year: "1720", label: "Krach de Law", value: 18, targetId: "d0_s1", alert: true }
      ],
      gapAfterLabel: "1720–1776 · 56 ans sans banque"
    },
    {
      label: "2. Caisse d'Escompte",
      points: [
        { year: "1776", label: "Caisse privée", value: 100, targetId: "d0_s4" },
        { year: "1783", label: "Prêt secret", value: 84, targetId: "d0_s4" },
        { year: "1788", label: "Cours forcé", value: 42, targetId: "d0_s4", alert: true }
      ],
      gapAfterLabel: "1789 · Révolution"
    },
    {
      label: "3. Assignats",
      points: [
        { year: "1790", label: "Assignat forcé", value: 91, targetId: "d0_s5" },
        { year: "1793", label: "Maximum", value: 52, targetId: "d0_s5" },
        { year: "1796", label: "0,36 livre", value: 1, targetId: "d0_s5", alert: true }
      ]
    }
  ],
  stripCounterpart: {
    year: "1797–1821",
    label: "Londres",
    detail: "Sans or 24 ans · +1,61 %/an",
    value: 86,
    targetId: "d0_s6"
  },
  episodes: [
    {
      id: "d0_s1",
      startYear: 1716,
      endYear: 1720,
      dateLabel: "1716–1720",
      code: "I",
      title: "John Law, de l'essai au krach",
      question:
        "Comment des billets de papier recherchés en 1716 provoquent-ils seize morts rue Vivienne en juillet 1720 ?",
      summary:
        "Pendant deux ans, la banque privée de John Law rassure le commerce avec des billets échangeables en pièces. Dès que le Roi s'en empare et garantit l'action de la Compagnie des Indes à 9 000 livres en billets neufs, l'imprimerie s'emballe et s'effondre.",
      whatChanges:
        "La Banque générale privée réussit deux ans (1716–1718) grâce à des billets échangeables en pièces d'argent. Nationalisée par le Roi puis liée à la Bourse, elle promet de racheter chaque action à 9 000 livres en billets neufs : la masse de papier double tout le métal du royaume et provoque seize morts rue Vivienne.",
      triggersNext:
        "Traumatisée par la ruine de 511 000 déposants, la France reste cinquante-six ans sans aucune banque d'émission et bannit le mot « banque ».",
      quote:
        "Hier, mercredi 17, la rue Vivienne fut remplie de quinze mille âmes, dès trois heures du matin. La foule fut si considérable, qu'il y eut seize personnes d'étouffées avant cinq heures.",
      quoteSourceId: "PRE-003",
      quoteCote: "Edmond Barbier, Chronique, juil. 1720, t. I, pp. 43–57",
      quoteKind: "archive",
      depthLabel: "5 pièces lues · 1 graphique 3 panneaux · 1 rectification",
      contestedTargetId: "d0_s2",
      contestedTag: "Récit confronté"
    },
    {
      id: "d0_s4",
      startYear: 1776,
      endYear: 1793,
      dateLabel: "1776–1793",
      code: "II",
      title: "La Caisse d'Escompte",
      question:
        "Comment une banque privée prudente qui fonctionne sept ans finit-elle vidée par le Trésor royal puis supprimée en 1793 ?",
      summary:
        "Créée en 1776 sans prononcer le mot « banque », la Caisse d'Escompte finance les commerçants parisiens à 4 % sans incident pendant sept ans, jusqu'à ce que le Trésor royal lui prenne 265 millions de livres en quatre ponctions.",
      whatChanges:
        "Turgot autorise une caisse privée dédiée aux crédits courts des marchands, plafonnés à 4 % l'an. Elle fonctionne sept ans sans crise, puis quatre prélèvements du Trésor royal (265 millions de livres fin 1789) la forcent à suspendre les paiements en pièces avant sa suppression en août 1793.",
      triggersNext:
        "Lorsque la Révolution éclate en 1789, la Caisse est déjà asphyxiée : les députés décident de se passer de banque et d'imprimer directement leur propre papier.",
      quote:
        "Les associations connues sous le nom de Caisse d'escompte […] sont supprimées, et se libéreront d'ici au 1er janvier prochain.",
      quoteSourceId: "PRE-005",
      quoteCote: "Décret du 24 août 1793, art. 1er · AP t. LXXII, p. 701",
      quoteKind: "statute",
      depthLabel: "3 pièces lues · 1 graphique 2 panneaux · 1 analyse"
    },
    {
      id: "d0_s5",
      startYear: 1789,
      endYear: 1797,
      dateLabel: "1789–1797",
      code: "III",
      title: "Les assignats et les biens nationaux",
      question:
        "Pourquoi un billet garanti par des terres réelles perd-il 99,64 % de sa valeur en six ans, et qui rachète les domaines à 3 % du prix ?",
      summary:
        "Né fin 1789 comme simple bon d'achat sur les terres du clergé, l'assignat devient une monnaie papier obligatoire en septembre 1790. La guerre et l'effondrement fiscal poussent l'État à imprimer 45,58 milliards de francs, réduisant 100 livres d'assignats à 0,36 livre en pièces.",
      whatChanges:
        "D'abord simple bon rémunéré à 5 % pour acheter les terres saisies au clergé, l'assignat devient monnaie obligatoire en septembre 1790. La guerre de 1792 fait imprimer 45,58 milliards de francs : en février 1796, un billet de 100 livres ne vaut plus que 0,36 livre en pièces et certains acquéreurs paient les terres à 3 % du prix affiché.",
      triggersNext:
        "En 1799, après trois faillites en quatre-vingts ans, l'État français n'a plus aucun crédit. Avant de voir naître la Banque de France en 1800, un détour par Londres éclaire pourquoi le papier n'est pas condamné par nature.",
      quote:
        "Avec de l'argent on pourra toujours se passer d'assignats, tandis qu'il sera impossible avec des assignats de se passer d'argent.",
      quoteSourceId: "PRE-006",
      quoteCote: "Talleyrand, Constituante, 18 sept. 1790, p. 7",
      quotePage: 7,
      quoteKind: "archive",
      depthLabel: "3 pièces lues · fac-similé · 1 graphique · 18 ventes archivées",
      contestedTargetId: "d0_s2",
      contestedTag: "Récit confronté",
      mirrorTag: "Acte IV : Londres tient 24 ans",
      mirrorTargetId: "d0_s6"
    },
    {
      id: "d0_s6",
      startYear: 1797,
      endYear: 1821,
      dateLabel: "1797–1821",
      code: "IV",
      title: "Contrepoint : la Banque d'Angleterre",
      question:
        "En 1797, Londres cesse aussi de payer ses billets en or : pourquoi son papier tient-il vingt-quatre ans de guerre sans faillite ?",
      summary:
        "Un an après la destruction des planches d'assignats à Paris, la Banque d'Angleterre arrête elle aussi de rembourser ses billets en or. Elle tient pourtant vingt-quatre ans avec 1,61 % d'inflation par an grâce à l'impôt voté par le Parlement.",
      whatChanges:
        "En février 1797, face à une panique d'invasion, Londres suspend l'échange des billets contre de l'or jusqu'en 1821. Pourtant la livre ne s'effondre pas (+1,61 % d'inflation par an) car le Parlement vote l'impôt sur le revenu (1799) et garantit un emprunt public crédible.",
      triggersNext:
        "Vers le Dossier 01 : en 1800, pour sortir des ruines des assignats, sept banquiers privés parisiens tentent à leur tour de fonder la Banque de France.",
      quote:
        "It is the unanimous opinion of the Board, that it is indispensably necessary for the public service, that the directors of the Bank of England should forbear issuing any cash in payment, until the sense of parliament can be taken on that subject.",
      quoteSourceId: "BF-027",
      quoteCote: "Order in Council, 26 fév. 1797 · 37 Geo. 3 c. 45",
      quoteKind: "statute",
      depthLabel: "2 pièces lues · grands livres BoE · 1 graphique 3 panneaux",
      contestedTargetId: "d0_s2",
      contestedTag: "Récit confronté"
    }
  ],
  transversals: [
    {
      id: "d0_s2",
      kind: "confrontation",
      kicker: "Banc de confrontation",
      title: "Ce qui est contesté",
      summary:
        "Trois clichés du XVIIIe siècle confrontés aux registres : malédiction française, légende des 18 000 livres de Law et fatalité de la fin de l'or.",
      sourceIds: ["PRE-001", "PRE-003", "BF-027"]
    },
    {
      id: "d0_a3",
      kind: "balance",
      kicker: "Bilan patrimonial (1720–1799)",
      title: "Qui gagne, qui perd : Visa et Biens nationaux",
      summary:
        "Dix-huit ventes nominatives de biens nationaux vérifiées sur quittances (3 % à 20 % du nominal) et cotes prioritaires à ouvrir en salle.",
      sourceIds: ["PRE-004", "PRE-009"]
    }
  ],
  annexes: [
    {
      id: "d0_a1",
      kind: "annex",
      kicker: "A1",
      title: "Les récits et l'écart",
      summary: "Cinq récits confrontés et matrice comparative des quatre expériences."
    },
    {
      id: "d0_a2",
      kind: "annex",
      kicker: "A2",
      title: "Inventaire et contrôle",
      summary: "Bordereau des 10 pièces du Dossier 00 et séries CSV archivées."
    },
    {
      id: "d0_a3",
      kind: "annex",
      kicker: "A3",
      title: "Archives et chantiers ouverts",
      summary: "Ventes nominatives de biens nationaux et plan de tir en salle."
    }
  ]
}

export const D0_LAW_CALLOUT: EpisodeCalloutSpec = {
  kicker: "Rectification documentaire",
  title: "Non, l'action de Law n'est jamais montée à 18 000 livres",
  text:
    "À Paris en 1719–1720, les actions de 500 livres de valeur de départ étaient cotées en pourcentage du prix initial (100 = 500 livres). Lorsque le chroniqueur Marmont du Hautchamp (1739) note un sommet à « dix-huit cents », il s'agit de 1 800 % du prix de départ (9 000 livres), recopié à tort en « dix-huit mille » durant deux siècles. Les cours quotidiens attestés (Gazette d'Amsterdam, Leydse Courant, Giraudeau / Yale ICF) culminent à 10 025 livres le 2 décembre 1719 et 10 100 livres le 8 janvier 1720.",
  sourceIds: ["PRE-002", "PRE-003"]
}

export const D0_LAW_SUBLINKS: ReadonlyArray<EpisodeSubLink> = [
  {
    label: "Qui gagne, qui perd (1720–1799)",
    targetId: "d0_a3",
    detail: "Biens nationaux, quittances vérifiées et cotes AN G/7 à ouvrir en salle"
  },
  {
    label: "Acte II : cinquante-six ans plus tard, la Caisse d'Escompte",
    targetId: "d0_s4",
    detail: "Comment Turgot évite le mot « banque » en 1776 et comment la Caisse cède à son tour"
  },
  {
    label: "Acte IV : Londres, même siècle",
    targetId: "d0_s6",
    detail: "Pourquoi la Banque d'Angleterre traverse 24 ans sans or avec 1,61 % d'inflation"
  },
  {
    label: "Banc de confrontation (1716–1797)",
    targetId: "d0_s2",
    detail: "Les trois clichés du XVIIIe siècle confrontés aux textes primaires"
  }
]

export interface Dossier00SectionSpec {
  readonly id: Dossier00PageId
  readonly code: string
  readonly dateLabel?: string
  readonly title: string
  readonly question: string
  readonly answer: string
  readonly contestedTargetId?: string
  readonly contestedTag?: string
  readonly fiveSteps: FiveStepEpisodeSpec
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
  code: "I",
  dateLabel: "1716–1720",
  title: "John Law, de l'essai au krach",
  question:
    "Comment des billets de papier recherchés en 1716 provoquent-ils seize morts rue Vivienne en juillet 1720 ?",
  answer:
    "La Banque générale privée réussit deux ans grâce à des billets échangeables en pièces d'argent de poids fixe. Nationalisée par le Roi puis engagée à racheter chaque action à 9 000 livres en billets neufs le 5 mars 1720, elle double tout le métal du royaume et s'effondre.",
  contestedTargetId: "d0_s2",
  contestedTag: "Récit confronté",
  fiveSteps: {
    problem: [
      "Lorsque Louis XIV meurt le 1er septembre 1715, la France est financièrement bloquée. Des décennies de guerre ont laissé à l'État une dette de 2,82 milliards de livres — près de dix-sept années entières d'impôts (les recettes royales atteignent 165,6 millions de livres par an). Une fois payées les dépenses courantes du royaume (117,8 millions), il ne reste que 47,7 millions par an alors que les seuls intérêts promis dépassent 86,7 millions.",
      "Pour tenir, le gouvernement distribue des reconnaissances de dettes impayées qui se revendent à moitié prix et manipule la valeur des pièces : on compte les prix en livres (la livre tournois, ancêtre du franc), mais on paie avec des pièces d'argent (les écus) et d'or (les louis). Par décret, le Roi décide régulièrement qu'un même poids d'argent vaut davantage de livres — en décembre 1715, il refond les pièces pour prélever 20 % au passage. Ceux qui ont des pièces les cachent, le commerce manque de moyens de paiement et personne ne veut plus prêter à l'État.",
      "Dans cette impasse, un financier écossais installé à Paris, John Law, propose au Régent d'importer une innovation déjà éprouvée à Amsterdam et à Londres : une banque qui émet des billets de papier. Après le refus de treize banquiers parisiens face à un projet de banque d'État (9 voix contre 4 le 24 octobre 1715), Law obtient en mai 1716 l'autorisation d'ouvrir une banque strictement privée : la Banque générale."
    ],
    mechanismExample: {
      title: "Suivons un marchand de Paris en 1716, puis un actionnaire en mars 1720",
      intro:
        "Avant d'exploser en 1720, la première banque de Law fonctionne remarquablement bien pendant deux ans et demi :",
      steps: [
        "Un marchand vend du drap pour 1 000 livres à un client qui ne peut payer que dans 60 jours et lui signe une promesse de paiement datée (une lettre de change, l'ancêtre du chèque différé). Mais le marchand doit payer ses ouvriers dès cette semaine.",
        "Il apporte cette promesse au guichet de Law. La banque lui verse aussitôt environ 990 livres en billets de papier et se fera rembourser les 1 000 livres par le client deux mois plus tard. Les 10 livres gardées pour ce service s'appellent l'escompte : grâce à Law, son taux tombe à 4 % à 6 % par an.",
        "Les commerçants acceptent ces billets pour trois raisons : ils sont échangeables à tout moment contre des pièces d'argent (c'est la convertibilité), la banque garde environ la moitié du montant émis en pièces dans ses coffres (son encaisse, avec seulement 39,5 millions de livres de billets fin 1718), et chaque billet promet un poids d'argent invariable qui protège des coups de force du Roi. À partir d'avril 1717, le Roi les accepte aussi pour payer les impôts.",
        "La confiance se mesure au taux de change entre Paris et Londres, qui indique combien de deniers anglais (il y a 240 deniers dans une livre sterling) un banquier de Londres donne pour un écu français. À poids d'argent égal, cet écu vaut 45,3 deniers anglais ; entre mai 1716 et juin 1717, Londres en donne 47 à 48,5 deniers : le billet français vaut plus que le métal.",
        "En mars 1720, le mécanisme s'inverse complètement : un détenteur d'action (une part de propriété de la Compagnie des Indes, qui varie en Bourse et n'est pas un billet à valeur fixe) achetée 500 ou 2 000 livres apprend que la Banque royale lui garantit un rachat à 9 000 livres. Il apporte son action au guichet ; n'ayant pas ces pièces en caisse, la banque imprime 9 000 livres de billets neufs pour le payer, et le vendeur se dépêche de convertir ce papier en terres ou en or expédié à l'étranger."
      ],
      takeaway:
        "Tant que le billet finance le commerce avec une réserve de pièces et un poids d'argent garanti, il tient ; dès qu'il sert à racheter des actions en Bourse à prix garanti, chaque vente déclenche automatiquement la planche à billets."
    },
    tippingPoint: [
      "Fort du succès de 1716–1718, le Régent et Law veulent effacer toute la dette de 1715 en faisant sauter quatre verrous l'un après l'autre. Le 4 décembre 1718, le Roi rachète la banque pour en faire la Banque royale. Le 22 avril 1719, les nouveaux billets ne promettent plus un poids d'argent fixe mais de simples livres dont le Roi peut changer la valeur. Entre août 1719 et février 1720, Law s'appuie sur la Compagnie des Indes pour prêter 1,5 milliard de livres au Roi afin de rembourser ses créanciers — les détenteurs de rentes, c'est-à-dire d'emprunts d'État versant un intérêt annuel — en les poussant à replacer cet argent en actions de la Compagnie. Rue Quincampoix, l'action émise à 500 livres grimpe jusqu'à 10 025 livres le 2 décembre 1719 et 10 100 livres le 8 janvier 1720 (et non 18 000 livres).",
      "Fin février 1720, quand le cours commence à faiblir, Law fusionne la Banque et la Compagnie, interdit aux particuliers de garder plus de 500 livres en pièces chez eux (27 février), puis ouvre le guichet fatal du 5 mars 1720 : rachat illimité de toute action à 9 000 livres en billets neufs. Entre mars et fin mai, la Compagnie imprime entre 1,21 et 1,32 milliard de livres neuves pour racheter 27 à 28 % de ses propres actions. En un seul mois (mars–avril 1720), la circulation bondit de 792 millions de livres, puis atteint 2,36 milliards de livres en juin — le double de tout l'or et tout l'argent du royaume (environ 1,2 milliard de livres).",
      "Piégé par ce déluge de papier, Law publie le 21 mai 1720 un arrêt réduisant progressivement de moitié actions et billets. Même annulé six jours plus tard, cet aveu détruit la confiance. Les guichets sont rationnés à un billet de 10 livres par personne ; le 17 juillet 1720, 15 000 Parisiens s'écrasent rue Vivienne et seize personnes meurent étouffées. À Londres, l'écu en papier tombe à 6 deniers anglais le 20 septembre (-80 % depuis avril 1719). Les billets sont démonétisés le 1er novembre et Law fuit Paris le 14 décembre. Lors de la liquidation du Visa (1721–1724, 511 000 déposants), les petits porteurs sont épargnés sur le papier mais leurs certificats ne se revendent qu'à 22 à 25 % en 1722 (17 à 20 livres récupérées pour 100 livres), tandis que des initiés munis d'ordres spéciaux de Law avaient déjà encaissé en pièces."
    ],
    bridgeToNext: {
      text:
        "Le choc de 1720 ruine un demi-million de foyers et laisse un tabou durable : pendant cinquante-six ans, la France reste sans aucune banque d'émission. Quand le ministre Turgot veut enfin relancer le crédit aux marchands en 1776, il évite jusqu'au mot « banque » et fonde la Caisse d'Escompte.",
      targetId: "d0_s4",
      targetLabel: "Ouvrir l'Acte II : la Caisse d'Escompte (1776–1793)"
    }
  },
  blocks: [
    {
      contextBefore:
        "Six mois après le rejet par treize banquiers parisiens d'un projet de banque d'État (24 octobre 1715), John Law obtient une banque strictement privée au capital de 6 millions de livres, fermée par trois clés distinctes et soumise à deux interdictions statutaires strictes : aucun commerce (article XVIII) et aucun emprunt à intérêt (article XIX). La promesse imprimée sur ses billets fixe un poids d'argent invariable.",
      pieceHeading: "Lettres patentes du 2 mai 1716 · Formule des billets de la Banque générale",
      sourceId: "PRE-001",
      cote: "BnF F-20974 (93) · Gallica ark:/12148/bd6t54204102p · AN E//1985",
      folio: "Art. I, XVIII–XIX ; Velde (2014, p. 194)",
      date: "2 & 20 mai 1716",
      quoteKind: "statute",
      pieceSays:
        "La Banque promet payer au Porteur à veüe […] Écus d'Espèces du poids & titre de ce jour.",
      pieceContext:
        "Admis en paiement de tous les impôts royaux par l'arrêt du 10 avril 1717, ces billets protègent le porteur lors de la refonte monétaire de mai 1718 : le stock net en circulation reste contenu à 39,5 millions de livres fin 1718 pour environ 50 % de réserve en pièces.",
      conclusion:
        "Entre 1716 et décembre 1718, la Banque générale fonctionne comme une banque d'émission privée solvable, soutenue par des règles prudentielles strictes.",
      cannotDraw:
        "Ce succès initial ne prouve pas la viabilité du Système élargi de 1719–1720, qui fusionne ensuite dette publique, Compagnie des Indes et émission."
    },
    {
      contextBefore:
        "L'ancien caissier Nicolas Dutot consigne les cotes mensuelles du change Paris–Londres dès l'ouverture des guichets : alors que l'équivalence en métal s'établit à 45,3 deniers anglais pour un écu français, la cote se hisse entre 47,1 et 48,5 deniers anglais de mai 1716 à juin 1717.",
      pieceHeading: "Nicolas Dutot · Réflexions politiques sur les finances et le commerce",
      sourceId: "PRE-002",
      cote: "La Haye, 1738, t. II",
      folio: "t. II, pp. 105–116",
      page: 107,
      date: "Juillet 1716 (éd. 1738)",
      quoteKind: "archive",
      pieceSays: "La Banque générale soutenoit le Change.",
      conclusion:
        "Loin d'être rejeté par le public, le billet privé protégé contre les manipulations royales redresse immédiatement le crédit extérieur de Paris."
    },
    {
      contextBefore:
        "Malgré l'arrêt du 27 février 1720 qui interdit de détenir plus de 500 livres en espèces sous peine de confiscation et de dénonciation, la fuite vers l'or s'accélère dès l'ouverture du guichet de rachat à 9 000 livres. Depuis Paris, le député britannique William Pulteney décrit l'hémorragie métallique à son ministre James Craggs.",
      pieceHeading: "Dépêche diplomatique de William Pulteney à James Craggs",
      sourceId: "PRE-003",
      cote: "The National Archives (Kew), PRO SP 78/166",
      folio: "fol. 195 (18 avril 1720)",
      date: "18 avril 1720",
      quoteKind: "archive",
      pieceSays:
        "J'ai avis de Calais que douze millions de livres en or y ont été embarqués le 12 courant pour Londres ; j'ai lieu de croire que ce n'est ni la première ni la dernière cargaison.",
      pieceContext:
        "Entre mars et fin mai 1720, la Compagnie dépense entre 1 213,5 et 1 319,5 millions de livres en billets neufs pour racheter 27 à 28 % de ses propres actions (Dutot 1738, t. II, pp. 363–365 ; Velde 2014). En un seul mois (mars–avril 1720), la circulation nette bondit de 792 millions de livres.",
      conclusion:
        "Le prix garanti de 9 000 livres transforme chaque vendeur d'actions en créateur automatique de monnaie et précipite la fuite du métal hors du royaume."
    },
    {
      contextBefore:
        "Coincé par l'explosion du papier, Law fait publier le 21 mai 1720 un arrêt réduisant progressivement de moitié actions et billets (brouillon autographe localisé sous AN G/7/1628–1629). Six jours plus tard, le Conseil recule en avouant l'échec, puis rationne les guichets de la rue Vivienne à un seul billet de 10 livres par personne. Deux chroniqueurs notent sur le vif l'émeute du 17 juillet.",
      pieceHeading: "Edmond Barbier (Chronique) et Mathieu Marais (Journal)",
      sourceId: "PRE-003",
      cote: "Barbier, Chronique t. I, pp. 43–57 · Marais, Journal · Hautchamp t. VI, p. 103",
      folio: "Mercredi 17 juillet 1720",
      page: 43,
      date: "17 juillet 1720",
      quoteKind: "archive",
      pieceSays:
        "Hier, mercredi 17, la rue Vivienne fut remplie de quinze mille âmes, dès trois heures du matin. La foule fut si considérable, qu'il y eut seize personnes d'étouffées avant cinq heures. […] à six heures, on en porta trois à la porte du Palais-Royal.",
      pieceContext:
        "Le même jour, Mathieu Marais écrit : « On ne veut point ni billets parce qu'ils sont décrédités, ni argent parce qu'il diminue tous les jours. » La Banque suspend ses paiements en espèces le 17 juillet ; le change Paris–Londres touche 6 deniers anglais le 20 septembre (-80 %) ; tous les billets sont démonétisés le 1er novembre et Law quitte Paris le 14 décembre 1720.",
      conclusion:
        "L'arrêt du 21 mai brise la promesse de valeur du billet ; la révocation du 27 mai ne rétablit jamais la confiance et ouvre cinq mois d'agonie jusqu'à la démonétisation."
    },
    {
      contextBefore:
        "Entre 1721 et 1724, les frères Pâris liquident le Système par le Visa (552 362 déclarations dans BnF NAF 2560, fol. 870). Alors que le public ordinaire n'encaisse au marché que 17 à 20 % en 1722, le mémoire de l'inspecteur de la Banque Fénelon documente l'accès privilégié des initiés aux pièces.",
      pieceHeading: "Mémoire de l'inspecteur Fénelon et bilan du Visa (1721–1724)",
      sourceId: "PRE-004",
      cote: "AN G/7/1119 (mémoire Fénelon) · BnF NAF 2560, fol. 870 · Velde (2014, p. 107)",
      folio: "AN G/7/1119 ; BnF NAF 2560, fol. 870",
      date: "1720–1724",
      quoteKind: "archive",
      pieceSays:
        "il était d'usage établi à la Banque de payer en espèces les billets aux porteurs d'ordres spéciaux de M. Law",
      pieceContext:
        "Au Visa, les créances inférieures à 500 livres ne subissent aucune coupe nominale, mais les certificats de liquidation ne s'échangent qu'à 22 à 25 % en 1722 (récupération réelle de 17 à 20 %). L'État allège surtout sa dette en réduisant de 44 % le poids d'argent contenu dans chaque livre entre 1715 et 1726 (de 28 livres à 49,8 livres taillées dans un marc d'argent).",
      quoteTierNote: "Cité via Velde (2014, p. 107), cote AN G/7/1119 localisée",
      conclusion:
        "La liquidation répartit les pertes de manière asymétrique : les initiés réalisent en pièces et en terres tandis que les porteurs ordinaires perdent environ quatre cinquièmes de leur valeur marchande."
    }
  ],
  chartTitle: "Billets, action et change sous John Law (1716–1721)",
  chartCaption:
    "En haut : billets en circulation (calmes jusqu'en décembre 1718, puis +792 millions de livres en un mois après le 5 mars 1720). Au milieu : cours attesté de l'action (pic à 10 025 livres en décembre 1719, prix garanti à 9 000 livres). En bas : valeur d'un écu français à Londres (en deniers anglais), qui chute de 48 à 6 deniers.",
  chartSourceIds: ["PRE-001", "PRE-002", "PRE-003", "PRE-004"],
  gap: {
    text:
      "Les bilans mensuels originaux de la Banque générale (1716–1718), les brouillons autographes de Law (AN G/7/1628–1629) et les cartons nominatifs du Visa (AN V/11) n'ont pas encore été ouverts en salle ; les chiffres proviennent de Dutot (1738), de l'état de synthèse BnF NAF 2560 (fol. 870) et des travaux de Velde.",
    sourceIds: ["PRE-001", "PRE-002", "PRE-003", "PRE-004"]
  },
  workfiles: [
    W0("01-systeme-de-law-1716-1720.md", "Le Système de Law 1716–1720 (01)"),
    W0("03-biens-nationaux-et-qui-gagne-qui-perd-1720-1799.md", "Transferts patrimoniaux 1720–1799 (03)")
  ]
}

export const D0_SECTION_2_HEADER = {
  code: "T1",
  title: "Ce qui est contesté",
  question:
    "Qu'est-ce que la mémoire du XVIIIe siècle monétaire prête à Law et aux assignats que les pièces démentent ?",
  answer:
    "Trois lieux communs dominent la mémoire du XVIIIe siècle monétaire : l'idée d'une malédiction française du billet, les chiffres légendaires du krach de 1720 et l'assimilation mécanique entre inconvertibilité et hyperinflation. Les pièces déplacent chacun des trois."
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

export const D0_SECTION_4: Dossier00SectionSpec = {
  id: "d0_s4",
  code: "II",
  dateLabel: "1776–1793",
  title: "La Caisse d'Escompte",
  question:
    "Comment une banque privée prudente qui fonctionne sept ans finit-elle vidée par le Trésor royal puis supprimée en 1793 ?",
  answer:
    "Créée en 1776 pour avancer de l'argent aux marchands à 4 %, la Caisse d'Escompte tourne sans incident jusqu'en 1783. Quatre prélèvements successifs du Trésor royal (265 millions de livres fin 1789) la forcent à suspendre les paiements en pièces avant sa suppression par la Convention le 24 août 1793.",
  fiveSteps: {
    problem: [
      "Pendant cinquante-six ans après la chute de John Law, la France n'a plus aucune banque capable d'émettre des billets. Les marchands et les fabricants de Paris qui veulent transformer leurs factures à échéance en argent disponible doivent passer par des prêteurs privés, souvent à des taux élevés, ce qui freine tout le commerce.",
      "En mars 1776, le ministre des Finances Turgot et le banquier genevois Isaac Panchaud décident de combler ce vide, mais sans prononcer le mot tabou de « banque ». Ils fondent une société privée au nom volontairement technique : la Caisse d'Escompte. Pour éviter toute dérive comparable à 1720, ses statuts lui interdisent toute aventure coloniale et plafonnent ses frais de crédit à 4 % par an."
    ],
    mechanismExample: {
      title: "Suivons un négociant parisien à la Caisse d'Escompte en 1778, puis en 1787",
      intro:
        "Le métier de la Caisse est volontairement simple — et c'est précisément ce qui disparaît quand l'État s'invite dans ses coffres :",
      steps: [
        "En 1778, un négociant apporte à la Caisse une promesse de paiement commerciale (une lettre de change) de 10 000 livres payable dans 90 jours. La Caisse la lui rachète aussitôt en billets pour environ 9 900 livres : elle prélève 100 livres d'escompte, soit un intérêt annuel plafonné à 4 %.",
        "Tant que les billets restent adossés à des factures commerciales solides et à une réserve de pièces (l'encaisse) prête à rembourser tout porteur au guichet (la convertibilité), le public les accepte au pair : la circulation passe de 1 million de livres en 1778 à plus de 40 millions en 1783 sans la moindre crise.",
        "En 1783, tout se grippe sur un premier prêt secret : le contrôleur général réclame en sous-main 6 millions de livres pour le Trésor royal. Dès que la rumeur court à Paris, les porteurs se ruent aux guichets pour récupérer leurs pièces ; l'encaisse tombe à 138 000 livres en septembre 1783 et la Caisse frôle la fermeture.",
        "En février 1787, le ministre Calonne fait beaucoup plus fort : il oblige la Caisse à augmenter son capital à 100 millions de livres, puis saisit 70 millions en dépôt forcé au Trésor royal. À la place de factures marchandes remboursées en 90 jours, la Caisse se retrouve remplie de reconnaissances de dettes d'un État incapable de rembourser à temps."
      ],
      takeaway:
        "Une banque commerciale n'a pas besoin de spéculer en Bourse pour tomber : il suffit que l'État remplace ses crédits courts aux marchands par des prêts forcés et illiquides au Trésor."
    },
    tippingPoint: [
      "Au départ, les fondateurs avaient obtenu une garantie essentielle : par l'arrêt du 22 septembre 1776, la Caisse avait été dispensée de déposer 10 millions de livres au Trésor royal. C'est cette muraille entre la caisse des marchands et les déficits du Roi qui assure sept années calmes, même pendant la guerre d'Amérique.",
      "Mais à partir de 1783, les finances de la monarchie s'enfoncent dans le déficit et les ministres puisent quatre fois dans la Caisse : 6 millions de livres en secret en août 1783, 70 millions prélevés sur le capital en février 1787, puis 25 millions en janvier 1789 suivis de deux nouvelles avances de 90 et 80 millions — soit 265 millions de livres d'engagements cumulés sur l'État fin 1789.",
      "Dès le 18 août 1788, la Caisse n'a plus assez de pièces pour payer tout le monde : le Roi décrète le cours forcé, c'est-à-dire que les citoyens sont obligés d'accepter les billets sans pouvoir exiger leur échange en pièces d'or ou d'argent au guichet. Dans leurs Observations de février 1790, les administrateurs reconnaissent rétrospectivement qu'en septembre 1788 « la banqueroute était faite ». Écartée par la Révolution, la Caisse ne compte plus que 2,6 millions de billets en mai 1793 avant d'être supprimée par décret de la Convention le 24 août 1793."
    ],
    bridgeToNext: {
      text:
        "Quand les députés de la Révolution cherchent de l'argent dès l'automne 1789, la Caisse d'Escompte est déjà vidée et déconsidérée. Ils refusent d'en faire une banque nationale et décident d'émettre directement le papier de l'État, garanti sur les terres saisies au clergé : les assignats.",
      targetId: "d0_s5",
      targetLabel: "Ouvrir l'Acte III : les assignats et les biens nationaux (1789–1797)"
    }
  },
  blocks: [
    {
      contextBefore:
        "Cinquante-six ans après la chute de Law, Turgot et le banquier genevois Isaac Panchaud évitent jusqu'au mot « banque » pour fonder une caisse privée. Pour empêcher tout emballement, l'arrêt fondateur encadre étroitement ses opérations et son taux d'intérêt.",
      pieceHeading: "Arrêt du Conseil du 24 mars 1776 · Caisse d'Escompte",
      sourceId: "PRE-005",
      cote: "Gallica btv1b86150360 · Mirabeau, De la Caisse d'escompte (1785)",
      folio: "Art. II ; Pièces justificatives, p. 128",
      page: 128,
      date: "24 mars 1776",
      quoteKind: "statute",
      pieceSays:
        "escompter des lettres de change et autres effets commerçables, à la volonté des administrateurs, à un taux d'intérêt qui ne pourra, dans aucun cas, excéder quatre pour cent l'an",
      pieceContext:
        "Une fois dispensée par l'arrêt du 22 septembre 1776 de déposer 10 millions de livres au Trésor, la Caisse porte sa circulation de 1 million en 1778 à plus de 40 millions en 1783 tout en remboursant ses billets à vue en pièces.",
      conclusion:
        "Pendant sept ans, cette seconde expérience privée prouve qu'un billet français fonctionne sans crise tant que le Trésor royal n'y puise pas."
    },
    {
      contextBefore:
        "Après la panique de septembre 1783 (réserve de pièces tombée à 138 000 livres) et la ponction de 70 millions de livres sur le nouveau capital imposée par Calonne le 18 février 1787, l'État décrète le cours forcé le 18 août 1788. Dans leurs Observations de février 1790, les administrateurs rappellent comment ils ont été aspirés par la trésorerie royale.",
      pieceHeading: "Observations des administrateurs de la Caisse d'escompte et rapport AP t. XIX",
      sourceId: "PRE-005",
      cote: "ARTFL frc/5077 (fév. 1790) · Archives parlementaires t. XV et t. XIX, p. 3",
      folio: "AP t. XIX, p. 3",
      page: 3,
      date: "Janvier 1789 – Février 1790",
      quoteKind: "archive",
      pieceSays:
        "En janvier 1789, les actionnaires de la caisse d'escompte voulant venir au secours de l'État qui succombait sous le poids des besoins offrirent au gouvernement de lui prêter 25 millions",
      pieceContext:
        "Aux 70 millions de 1787 et aux 25 millions de janvier 1789 s'ajoutent deux avances de 90 et 80 millions — soit 265 millions de livres d'engagements cumulés sur le Trésor fin 1789. Dans leurs Observations de février 1790, les administrateurs résument la situation de septembre 1788 en quatre mots : « la banqueroute était faite ».",
      conclusion:
        "La capture fiscale de la Caisse d'Escompte est consommée dès 1787–1789, vidant son assise commerciale avant la création des assignats."
    },
    {
      contextBefore:
        "Écartée par la Constituante qui préfère émettre directement ses propres assignats, la Caisse ne conserve plus que 2,6 millions de livres de billets en mai 1793. Le 24 août 1793, sur rapport de Joseph Cambon, la Convention vote sa suppression.",
      pieceHeading: "Décret de la Convention nationale du 24 août 1793, article 1er",
      sourceId: "PRE-005",
      cote: "Archives parlementaires, t. LXXII, p. 701",
      folio: "AP t. LXXII, p. 701",
      page: 701,
      date: "24 août 1793",
      quoteKind: "statute",
      pieceSays:
        "Les associations connues sous le nom de Caisse d'escompte, de Compagnie d'assurance à vie, et généralement toutes celles dont le fonds capital repose sur des actions au porteur, ou sur des effets négociables, ou sur des inscriptions sur un livre, transmissibles à volonté, sont supprimées, et se libéreront d'ici au 1er janvier prochain.",
      conclusion:
        "Le décret de 1793 liquide une institution déjà asphyxiée depuis quatre ans par les avances forcées au Trésor."
    }
  ],
  chartTitle: "Caisse d'Escompte : phase saine et capture (1777–1789)",
  chartCaption:
    "En haut : billets en circulation et réserve de pièces pendant la phase commerciale (1777–1785), avec l'alerte d'août 1783 (encaisse tombée à 0,14 million de livres après le prêt secret de 6 millions). En bas : accumulation des prélèvements du Trésor royal, de 6 millions (1783) à 265 millions de livres fin 1789.",
  chartSourceIds: ["PRE-005"],
  gap: {
    text:
      "Les registres internes d'escompte de la période 1776–1783 n'ont pas survécu et les procès-verbaux manuscrits du conseil d'administration (AN AF/I et série T) restent à dépouiller pour mesurer au mois le mois la part exacte du crédit commercial après 1787.",
    sourceIds: ["PRE-005"]
  },
  workfiles: [
    W0("02-caisse-escompte-et-assignats-1776-1797.md", "Caisse d'Escompte et Assignats (02)")
  ]
}

export const D0_SECTION_5: Dossier00SectionSpec = {
  id: "d0_s5",
  code: "III",
  dateLabel: "1789–1797",
  title: "Les assignats et les biens nationaux",
  question:
    "Pourquoi un billet garanti par des terres réelles perd-il 99,64 % de sa valeur en six ans, et qui rachète les domaines à 3 % du prix ?",
  answer:
    "Né comme simple bon d'achat rémunéré à 5 % sur les terres du clergé, l'assignat devient monnaie papier obligatoire le 29 septembre 1790. La guerre et l'effondrement des impôts font imprimer 45,58 milliards de francs : en février 1796, 100 livres en papier ne valent plus que 0,36 livre en pièces.",
  contestedTargetId: "d0_s2",
  contestedTag: "Récit confronté",
  fiveSteps: {
    problem: [
      "En 1789, l'État révolutionnaire hérite de la faillite de la monarchie : les caisses sont vides, les anciens impôts ne rentrent presque plus et la Caisse d'Escompte ne peut plus avancer de pièces. Pour payer les dettes pressantes sans augmenter aussitôt les taxes, l'Assemblée nationale saisit les biens immobiliers du clergé (les biens nationaux) le 2 novembre 1789.",
      "Mais on ne vend pas des centaines de milliers d'hectares d'abbayes et de fermes du jour au lendemain sans faire chuter les prix. En décembre 1789, les députés imaginent donc un reçu provisoire : l'assignat. À l'origine, il ne s'agit pas encore de monnaie courante, mais d'un bon hypothécaire limité à 400 millions de livres, qui rapporte 5 % d'intérêt par an et sert à acheter ces terres avant d'être brûlé une fois rentré dans les caisses."
    ],
    mechanismExample: {
      title: "Suivons un billet de 100 livres d'assignats et un acheteur de terre (1790–1796)",
      intro:
        "Pourquoi un papier garanti par des terres réelles a-t-il perdu presque toute sa valeur, et comment certains acheteurs en ont-ils profité ?",
      steps: [
        "Le 29 septembre 1790, l'Assemblée change complètement l'outil : elle supprime l'intérêt de 5 %, triple l'émission à 1,2 milliard de livres et impose le cours forcé — chacun est légalement tenu d'accepter l'assignat comme monnaie courante, sans pouvoir l'échanger contre des pièces d'or ou d'argent.",
        "Comme le souligne aussitôt Talleyrand à la tribune, une pièce d'argent s'accepte partout, y compris à l'étranger et pour de petits achats, alors qu'une terre ne se découpe pas en monnaie de poche. Dès décembre 1791, avant même le début de la guerre, un billet de 100 livres en assignats ne s'échange déjà plus que contre 68,50 livres en pièces.",
        "À partir d'avril 1792, la guerre contre l'Europe vide les recettes fiscales (qui tombent jusqu'à 6,4 % des dépenses publiques en 1795). Pour payer les armées, l'État imprime sans limite — environ 82 % de ses dépenses réelles passent par la planche à billets entre 1792 et 1795, jusqu'à 45,58 milliards de francs cumulés.",
        "Regardons un acheteur de bien national à Toulouse en février 1795 (domaine de Las Brugues, archives de Haute-Garonne) : le terrain est adjugé 125 000 livres payables en plusieurs échéances en assignats. Comme la valeur du papier fond entre l'achat et chaque versement, l'acquéreur règle légalement ses 125 000 livres papier pour une valeur réelle en métal de 3 708 livres — soit 2,97 % du prix affiché."
      ],
      takeaway:
        "Un bien immobilier ne stabilise pas une monnaie de papier si l'État imprime bien plus de billets qu'il n'en retire par l'impôt ; et la chute du billet transfère massivement la propriété foncière à ceux qui peuvent étaler leurs paiements."
    },
    tippingPoint: [
      "Pendant un an (fin 1793 – décembre 1794), la Terreur parvient à remonter de force le cours du papier grâce au Maximum général (prix plafonnés par décret et peine de mort pour qui refuse l'assignat) : 100 livres d'assignats remontent de 30 livres en octobre 1793 à 51,50 livres en décembre 1793. Mais dès que le Maximum est aboli le 24 décembre 1794, l'hyperinflation éclate : le billet de 100 livres tombe à 23 livres fin 1794, 4 livres en juin 1795, puis 0,3625 livre le 19 février 1796 (-99,64 %).",
      "Ce 19 février 1796, le Directoire fait briser solennellement les planches à billets place Vendôme. Une tentative de remplacement — les mandats territoriaux (2,4 milliards) — perd 82 % dès le premier mois et disparaît à 1 % de sa valeur en février 1797. Pour solder la dette publique, l'État proclame le 30 septembre 1797 la banqueroute des Deux-Tiers : il efface deux tiers des dettes de l'État (les rentes qui promettaient 5 % d'intérêt annuel) et ne conserve qu'un « Tiers consolidé », dont un titre de 100 francs se revend à peine 7 francs en septembre 1799.",
      "Sur environ 4,725 millions d'hectares de biens nationaux vendus entre 1790 et 1799, la bourgeoisie achète environ la moitié des surfaces et la paysannerie 35 à 40 %. Les quittances vérifiées montrent des rabais réels entre 3 % et 20 % du prix affiché pour les paiements étalés en 1795–1796 — comme le rachat des mines d'Anzin par Claude Périer et Jean-Barthélemy Le Couteulx, qui siègent cinq ans plus tard parmi les fondateurs de la Banque de France."
    ],
    bridgeToNext: {
      text:
        "En 1796–1799, l'échec des assignats semble prouver une loi absolue : dès qu'on ne peut plus échanger un billet contre de l'or, le papier finirait forcément à zéro. Pourtant, un an exactement après le bris des planches à Paris, la Banque d'Angleterre arrête elle aussi de payer en or — et tient vingt-quatre ans.",
      targetId: "d0_s6",
      targetLabel: "Ouvrir l'Acte IV : le contrepoint de la Banque d'Angleterre (1797–1821)"
    }
  },
  blocks: [
    {
      contextBefore:
        "Né en décembre 1789 comme simple bon hypothécaire à 5 % gagé sur les biens du clergé, l'assignat bascule le 29 septembre 1790 en monnaie forcée sans intérêt. Onze jours avant le vote, Charles-Maurice de Talleyrand expose à la Constituante la mécanique exacte de la dépréciation à venir.",
      pieceHeading: "Talleyrand · Opinion sur la fabrication des assignats-monnoie",
      sourceId: "PRE-006",
      cote: "Internet Archive opinion00unse_3cx · Archives parlementaires t. XVIII–XIX",
      folio: "pp. 7 et 12 (séance du 18 sept. 1790)",
      page: 7,
      date: "18 septembre 1790",
      quoteKind: "archive",
      pieceSays:
        "avec de l'argent on pourra toujours se passer d'assignats, tandis qu'il sera impossible avec des assignats de se passer d'argent […] il sera impossible d'obliger les vendeurs à les prendre au pair des espèces",
      pieceContext:
        "Malgré les mises en garde convergentes de Talleyrand, Dupont de Nemours, Condorcet et Necker, la Constituante porte l'émission à 1,2 milliard de livres sans intérêt le 29 septembre 1790. Avant même l'entrée en guerre d'avril 1792, le papier perd déjà 31,5 % en décembre 1791.",
      conclusion:
        "Le passage du bon hypothécaire à la monnaie forcée est acté dès septembre 1790 en pleine conscience du risque de dépréciation, dix-huit mois avant la guerre."
    },
    {
      contextBefore:
        "L'entrée en guerre d'avril 1792 transforme la planche en budget de dernier recours (environ 82 % des dépenses publiques réelles entre avril 1792 et août 1795 selon Sargent et Velde). L'échelle officielle de dépréciation de la Seine et les comptes des émissions consignent le rebond contraint du Maximum puis la chute finale.",
      pieceHeading: "Tableau officiel de dépréciation de la Seine et bilan Salefranque",
      sourceId: "PRE-007",
      cote: "BHVP 28148 · Salefranque, JSFS t. 39 (1898), pp. 97–100",
      folio: "Tableau de la Seine (an VI) ; JSFS 1898, p. 97",
      page: 97,
      date: "1791–1796",
      quoteKind: "statute",
      pieceSays:
        "Oct. 1793 : 30,00 l. ; déc. 1793 (Maximum et Terreur) : 51,50 l. ; déc. 1794 (abolition du Maximum) : 23,00 l. ; juin 1795 : 4,00 l. ; 19 févr. 1796 (30 pluviôse an IV) : 45 581 412 018 F émis, 100 l. = 0,3625 l. (-99,64 %).",
      pieceContext:
        "Le 19 février 1796, les planches sont brisées place Vendôme. Les 2,4 milliards de mandats territoriaux lancés ensuite cotent 18 francs dès mars 1796 et sont démonétisés à 1 % le 4 février 1797 ; la banqueroute des Deux-Tiers (30 septembre 1797) ramène la rente publique à 5 % jusqu'à 7 francs pour 100 francs de nominal en septembre–octobre 1799 (PRE-008).",
      conclusion:
        "Une fois les recettes fiscales effondrées et le Maximum aboli, l'hyperinflation dissout la valeur du papier et ruine le crédit public jusqu'à la veille de 1800."
    },
    {
      contextBefore:
        "Qui profite de cette fonte monétaire ? Les quittances vérifiées sur les sommiers des Domaines (Cher, Haute-Garonne, Vosges) et les actes notariés d'Anzin mesurent le prix réel en métal payé par les acquéreurs qui étalent leurs paiements en 1795–1796.",
      pieceHeading: "Sommiers des Domaines et quittances vérifiées (1793–1796)",
      sourceId: "PRE-009",
      cote: "Marion (1908, p. XVII) · AD 31 6 Q · Schwab (Vosges) · AN MC/ET/XLVIII/550",
      folio: "Quittances échelonnées 1793–1796",
      date: "1793–1796",
      quoteKind: "archive",
      pieceSays:
        "Toulouse, Las Brugues (AD 31 6 Q) : 125 000 l. (févr. 1795), 3 708 l. réelles (2,97 %). Mines d'Anzin (46,18 %, 10 juil. 1795) : Claude Périer et Le Couteulx, 2 261 700 l. en assignats = 79 160 à 84 814 l. métal.",
      pieceContext:
        "Sur environ 4,725 millions d'hectares vendus entre 1790 et 1799 (Bodinier et Teyssier 2000), la bourgeoisie acquiert environ la moitié des surfaces et la paysannerie 35 à 40 %. Les deux acquéreurs d'Anzin, Claude Périer et Jean-Barthélemy Le Couteulx, siègent cinq ans plus tard parmi les fondateurs de la Banque de France.",
      conclusion:
        "L'effondrement de l'assignat opère un transfert foncier et industriel mesurable sur quittances au profit des acheteurs capables d'étaler leurs versements."
    }
  ],
  chartTitle: "Dépréciation de l'assignat et émissions (1789–1799)",
  chartCaption:
    "En haut : valeur en pièces de 100 livres d'assignats selon le tableau officiel de la Seine (rebond contraint sous le Maximum à 51,50 livres fin 1793, puis chute à 0,36 livre en février 1796), suivie du cours de la rente 5 % après 1797. En bas : total cumulé des émissions jusqu'à 45,58 milliards de francs.",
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
  code: "IV",
  dateLabel: "1797–1821",
  title: "Contrepoint : la Banque d'Angleterre",
  question:
    "En 1797, Londres cesse aussi de payer ses billets en or : pourquoi son papier tient-il vingt-quatre ans de guerre sans faillite ?",
  answer:
    "La suspension de l'or votée par le Parlement britannique s'appuie sur un nouvel impôt sur le revenu (1799), dix années d'excédents budgétaires hors intérêts et des emprunts publics liquides. Avec seulement 7,9 % d'or en caisse en 1815, Londres finance 888,7 millions de livres sterling de dette avec 1,61 % d'inflation par an.",
  contestedTargetId: "d0_s2",
  contestedTag: "Récit confronté",
  fiveSteps: {
    problem: [
      "Un an jour pour jour après la destruction des planches d'assignats à Paris, la guerre contre la France révolutionnaire frappe les finances britanniques de plein fouet. En février 1797, un petit débarquement français au pays de Galles (Fishguard) déclenche une panique dans les campagnes : les déposants courent retirer leurs pièces d'or.",
      "Les réserves d'or de la Banque d'Angleterre (son encaisse) tombent à 1,11 million de livres sterling face à 9,19 millions de billets en circulation. Le 26 février 1797, le gouvernement britannique interdit à la Banque d'Angleterre de rembourser ses billets en pièces d'or — une suspension (le cours forcé) confirmée par le Parlement le 3 mai 1797 et qui durera vingt-quatre ans, jusqu'au 1er mai 1821."
    ],
    mechanismExample: {
      title: "Suivons 100 livres sterling prêtées à l'État britannique pendant la guerre (1797–1815)",
      intro:
        "Pourquoi les marchands de Londres continuent-ils d'accepter un billet qu'on ne peut plus échanger contre de l'or pendant vingt-quatre ans ?",
      steps: [
        "Dès le 27 février 1797, 4 000 marchands et banquiers de la Cité de Londres signent un engagement public pour continuer à recevoir les billets de la Banque d'Angleterre à leur valeur pleine, parce que l'État les accepte au pair pour payer tous les impôts.",
        "Au lieu de financer la guerre uniquement par la planche à billets comme Paris en 1793–1795, le Parlement britannique vote en 1799 un nouvel impôt direct — l'impôt sur le revenu (Income Tax) — et dégage dix années consécutives d'excédents budgétaires avant paiement des intérêts entre 1802 et 1812.",
        "Un épargnant qui dispose de 100 livres sterling peut les prêter à l'État en achetant des emprunts publics perpétuels appelés Consols à 3 % (l'équivalent anglais des rentes d'État), faciles à revendre chaque jour à la Bourse de Londres. Parce que les impôts rentrent, l'État britannique paie rubis sur l'ongle un intérêt régulier de 4,2 % à 5,9 % sur sa dette, qui passe de 410 millions à 888,7 millions de livres sterling (environ 22,4 milliards de francs) entre 1797 et 1815.",
        "Pendant ce temps, la Banque d'Angleterre laisse ses billets monter modérément de 9,19 millions (1797) à 26,09 millions de livres sterling (1815) — moins d'un triplement en dix-huit ans de guerre totale, alors que Paris avait multiplié ses assignats par plus de cent en cinq ans."
      ],
      takeaway:
        "Ce qui fait tenir un billet sans or n'est pas le métal dans la cave (tombé à 7,9 % des billets en 1815), mais un Parlement capable de voter l'impôt et de limiter l'imprimerie."
    },
    tippingPoint: [
      "Cette stabilité n'est pourtant pas due à la sagesse automatique des banquiers de Londres. Lorsque le prix du lingot d'or monte en 1809–1810, une commission parlementaire convoque les dirigeants de la Banque d'Angleterre pour le célèbre Bullion Report (8 juin 1810). À la stupéfaction des députés, le gouverneur John Whitmore avoue qu'il ne regarde jamais le prix de l'or ni le taux de change lorsqu'il accorde des crédits.",
      "C'est le débat public au Parlement — nourri par les économistes Henry Thornton (1802) et David Ricardo (1810) — qui oblige la Banque à rendre des comptes. Les Communes refusent de revenir à l'or en pleine guerre en mai 1811 pour ne pas paralyser l'effort militaire, puis organisent la reprise complète des paiements en or le 1er mai 1821 une fois la paix revenue.",
      "Le bilan comparé clôt le débat du XVIIIe siècle : entre 1797 et 1815, l'inflation annuelle moyenne britannique reste contenue à 1,61 % malgré vingt-quatre ans sans convertibilité métallique. La leçon éclaire rétrospectivement les trois échecs français : la monnaie de papier ne détruit pas le crédit par nature, elle cède quand un État sans impôt voté s'en sert pour boucher son déficit."
    ],
    bridgeToNext: {
      text:
        "En 1800, au lendemain de ces trois faillites françaises et face au modèle anglais, sept banquiers privés parisiens tentent une quatrième fois de créer une banque d'émission en France : la Banque de France, objet du Dossier 01.",
      targetId: "d0_a1",
      targetLabel: "Comparer les quatre expériences en Annexe A1"
    }
  },
  blocks: [
    {
      contextBefore:
        "Un an jour pour jour après le bris des planches d'assignats à Paris, la Banque d'Angleterre voit sa réserve d'or tomber à 1,11 million de livres sterling après le débarquement français de Fishguard. Le 26 février 1797, le Conseil privé suspend les paiements en pièces ; 4 000 marchands de la Cité s'engagent dès le lendemain à accepter le billet, avant confirmation parlementaire le 3 mai.",
      pieceHeading: "Order in Council (26 février 1797) et Bank Restriction Act (3 mai 1797)",
      sourceId: "BF-027",
      cote: "37 Geo. 3 c. 45, préambule & s. II · Grands livres BoE 1696–2019",
      folio: "37 Geo. 3 c. 45 (3 mai 1797)",
      date: "26 février & 3 mai 1797",
      quoteKind: "statute",
      pieceSays:
        "It is the unanimous opinion of the Board, that it is indispensably necessary for the public service, that the directors of the Bank of England should forbear issuing any cash in payment, until the sense of parliament can be taken on that subject.",
      pieceContext:
        "L'article II du Bank Restriction Act dispose ensuite qu'« it shall not be lawful for the said Governor and Company to issue any Cash in Payment of any Debt or Demand ». Les billets passent de 9,19 millions de livres sterling (1797) à 26,09 millions (1815) pour 2,05 millions de réserve d'or (7,9 %), tandis que l'impôt sur le revenu (1799) et les emprunts Consols 3 % financent 888,7 millions de livres sterling de dette avec 1,61 % d'inflation annuelle moyenne.",
      conclusion:
        "La suspension de l'or ne détruit pas la monnaie lorsque le billet s'adosse à un Parlement qui vote l'impôt et à une dette consolidée liquide."
    },
    {
      contextBefore:
        "Loin d'être dû à la sagesse spontanée des directeurs de la Banque d'Angleterre, le contrôle de l'émission naît d'un débat parlementaire ouvert. Auditionné par le comité du Bullion Report (8 juin 1810), le gouverneur John Whitmore avoue ne pas même surveiller le prix du lingot ou le change.",
      pieceHeading: "Bullion Report · Audition du gouverneur John Whitmore",
      sourceId: "BF-027",
      cote: "Report from the Select Committee on the High Price of Gold Bullion (8 juin 1810)",
      folio: "Bullion Report, pp. 48–50 (Min. pp. 125–128)",
      page: 48,
      date: "8 juin 1810",
      quoteKind: "archive",
      pieceSays:
        "jamais juger nécessaire de prêter attention au prix de l'or ou à l'état du change les jours où nous accordons nos avances",
      pieceContext:
        "Face à cet aveu, Henry Thornton (1802, p. 138 : « The bank is prohibited, by the state of the law, from demanding, even in time of war, an interest of more than five per cent ») et David Ricardo (1810) réfutent l'idée qu'une banque puisse émettre sans surveillance tant qu'elle prête sur factures commerciales. Les Communes écartent la reprise immédiate en mai 1811 pour gagner la guerre, puis appliquent la doctrine du rapport en 1819–1821.",
      conclusion:
        "La stabilité britannique tient à la discipline fiscale et à la transparence parlementaire, pas à la clairvoyance d'un conseil ni à un automatisme métallique.",
      cannotDraw:
        "Ce modèle suppose une assemblée fiscale souveraine et un marché profond de dette perpétuelle, absents en France en 1790 comme en 1800."
    }
  ],
  chartTitle: "Banque d'Angleterre sans or (1793–1821)",
  chartCaption:
    "En haut : billets de la Banque d'Angleterre et réserve d'or en millions de livres sterling (couverture tombée à 7,9 % en 1815 puis remontée à 53,9 % en 1821). Au milieu : dette publique britannique. En bas : rendement stable des emprunts publics Consols 3 %.",
  chartSourceIds: ["BF-027"],
  gap: {
    text:
      "L'annexe C.1 du comité des Lords (1819) sur les avances mensuelles exactes de la Banque d'Angleterre au Trésor et les procès-verbaux originaux de la Court of Directors (BoE G4/31–32) restent à ouvrir aux archives de Threadneedle Street.",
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
    whyItWorked: "Billets échangeables en écus de poids fixe, escompte à 4–6 %, circulation contenue (39,5 millions de livres), change à 48 deniers anglais.",
    trigger: "Nationalisation (4 déc. 1718), reprise de 1,5 milliard de dette royale, puis prix garanti à 9 000 livres en billets neufs (5 mars 1720) et arrêt du 21 mai.",
    outcome: "Circulation multipliée par 60 (2,36 milliards de livres), change tombé à 6 deniers (-80 %), 16 morts rue Vivienne, 17 à 20 % récupérés au Visa.",
    sourceIds: ["PRE-001", "PRE-002", "PRE-003", "PRE-004"]
  },
  {
    institution: "Caisse d'Escompte (Turgot et Panchaud)",
    dates: "1776–1793",
    whyItWorked: "Crédits commerciaux plafonnés à 4 % l'an, aucune spéculation coloniale : circulation de 1 million à plus de 40 millions sans incident de 1776 à 1783.",
    trigger: "Avance secrète de 6 millions (août 1783), prélèvement de 70 millions sur le capital (fév. 1787), cours forcé (août 1788) et 265 millions d'engagements fin 1789.",
    outcome: "Réserve en pièces réduite à 138 000 livres en sept. 1783 ; suppression votée par la Convention sur rapport de Cambon le 24 août 1793.",
    sourceIds: ["PRE-005"]
  },
  {
    institution: "Assignats et Mandats territoriaux",
    dates: "1789–1797",
    whyItWorked: "Créés en décembre 1789 comme bons hypothécaires à 5 % (400 millions de livres) gagés sur les biens du clergé et destinés à être brûlés.",
    trigger: "Cours forcé sans intérêt (29 sept. 1790), guerre (avril 1792), effondrement fiscal (82 % des dépenses par la planche) et fin du Maximum (déc. 1794).",
    outcome: "45,58 milliards de francs émis au 19 fév. 1796, valeur tombée à 0,36 livre (-99,64 %), mandats à 1 %, banqueroute des Deux-Tiers (30 sept. 1797) et rente à 7 francs en sept. 1799.",
    sourceIds: ["PRE-006", "PRE-007", "PRE-008"]
  },
  {
    institution: "Contrepoint : Banque d'Angleterre",
    dates: "1797–1821",
    whyItWorked: "Société privée à dirigeants élus depuis 1694, adossée au Parlement fiscal (impôt sur le revenu 1799, excédents 1802–1812) et aux emprunts Consols 3 %.",
    trigger: "Panique rurale et débarquement de Fishguard (fév. 1797) entraînant vingt-quatre ans sans échange en or sous contrôle parlementaire.",
    outcome: "Dette portée à 888,7 millions de livres sterling (22,4 milliards de francs) à 4,2–5,25 %, inflation de 1,61 % par an (1797–1815), retour intégral à l'or le 1er mai 1821.",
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
  readonly shortLabel: string
  readonly dept: string
  readonly acquereur: string
  readonly regime: string
  readonly prixNominal: string
  readonly valeurReelle: string
  readonly partPayeePct: number
  readonly gainReelPct: number
  readonly gainReelLabel: string
  readonly multipleLabel: string
  readonly isDirectReceipt: boolean
  readonly note: string
  readonly status: "primaire_lu" | "localise" | "secondaire_a_verifier"
}

export const BIENS_NATIONAUX: ReadonlyArray<BienNationalRow> = [
  { id: 1, date: "2 janv. 1791", bien: "Domaine du Terral (ex-évêques de Maguelone)", shortLabel: "Domaine du Terral (1791)", dept: "Hérault (34)", acquereur: "Pierre-Joseph Cambon et frères", regime: "14 mai 1790 (12 annuités)", prixNominal: "131 000 livres tournois", valeurReelle: "119 865 livres (91,5 %, borne haute)", partPayeePct: 91.5, gainReelPct: 8.5, gainReelLabel: "au moins 8,5 %", multipleLabel: "×1,1 (ou plus si étalé)", isDirectReceipt: false, note: "Cours Seine 91,5 % ; gain nettement plus élevé si payé par annuités jusqu'en 1795", status: "primaire_lu" },
  { id: 2, date: "4 janv. 1791", bien: "Château et domaine de Saint-Drézéry", shortLabel: "Saint-Drézéry (1791)", dept: "Hérault (34)", acquereur: "J.-J.-R. de Cambacérès (futur Deuxième Consul)", regime: "14 mai 1790 (12 annuités)", prixNominal: "50 100 livres tournois", valeurReelle: "45 842 livres (91,5 %, borne haute)", partPayeePct: 91.5, gainReelPct: 8.5, gainReelLabel: "au moins 8,5 %", multipleLabel: "×1,1 (ou plus si étalé)", isDirectReceipt: false, note: "Via prête-nom ; borne haute au cours de janv. 1791 (91,5 %)", status: "secondaire_a_verifier" },
  { id: 3, date: "17 janv. 1791", bien: "Clos de Vougeot (50 ha vignes) et Château de Gilly", shortLabel: "Clos de Vougeot (1791)", dept: "Côte-d'Or (21)", acquereur: "Focard puis banquiers L. et P.-A. Ravel", regime: "14 mai 1790 (12 annuités)", prixNominal: "1 140 600 livres tournois", valeurReelle: "1 043 649 livres (91,5 %, borne haute)", partPayeePct: 91.5, gainReelPct: 8.5, gainReelLabel: "au moins 8,5 %", multipleLabel: "×1,1 (ou plus si étalé)", isDirectReceipt: false, note: "Estimé 400 000 livres ; borne haute au cours de janv. 1791", status: "secondaire_a_verifier" },
  { id: 4, date: "Janv. 1791", bien: "Granges de Vaulerent (234 ha) et Longperrier (643 ha)", shortLabel: "Vaulerent & Longperrier (1791)", dept: "Seine-et-Oise (95)", acquereur: "L.-M. Lepeletier de Saint-Fargeau (député)", regime: "14 mai 1790 (12 annuités)", prixNominal: "1 312 000 livres tournois", valeurReelle: "1 200 480 livres (91,5 %, borne haute)", partPayeePct: 91.5, gainReelPct: 8.5, gainReelLabel: "au moins 8,5 %", multipleLabel: "×1,1 (ou plus si étalé)", isDirectReceipt: false, note: "Ex-abbaye de Chaalis ; borne haute au cours de janv. 1791", status: "secondaire_a_verifier" },
  { id: 5, date: "Janv.–mars 1791", bien: "Ferme du Château de Tremblay (1 240 arpents)", shortLabel: "Ferme de Tremblay (1791)", dept: "Seine-et-Oise (93)", acquereur: "Jean Girardot de Marigny (Caisse d'Escompte)", regime: "14 mai 1790 (12 annuités)", prixNominal: "1 079 700 livres tournois", valeurReelle: "977 129 à 987 926 livres (90,5–91,5 %)", partPayeePct: 91.0, gainReelPct: 9.0, gainReelLabel: "au moins 8,5 à 9,5 %", multipleLabel: "×1,1 (ou plus si étalé)", isDirectReceipt: false, note: "AD Yvelines Q 354 ; borne haute si étalé sur 12 ans", status: "localise" },
  { id: 6, date: "4 mai 1791", bien: "Abbaye de Cîteaux (bâtiments et 800 ha)", shortLabel: "Abbaye de Cîteaux (1791)", dept: "Côte-d'Or (21)", acquereur: "Société Duleu/Dardelin puis J.-F.-X. Fromme d'Amance", regime: "14 mai 1790 (12 annuités)", prixNominal: "862 000 livres tournois", valeurReelle: "734 855 livres (85,3 %, borne haute)", partPayeePct: 85.25, gainReelPct: 14.75, gainReelLabel: "au moins 14,8 %", multipleLabel: "×1,2 (ou plus si étalé)", isDirectReceipt: false, note: "AD Côte-d'Or Q 822–825 ; cours Seine mai 1791 = 85,25 %", status: "localise" },
  { id: 7, date: "Mai 1791", bien: "Abbaye de Royaumont (filature de 300 ouvriers)", shortLabel: "Abbaye de Royaumont (1791)", dept: "Seine-et-Oise (95)", acquereur: "Marquis Bourguet de Guilhem de Travanet", regime: "14 mai 1790 (12 annuités)", prixNominal: "642 341 livres tournois", valeurReelle: "547 596 livres (85,3 %, borne haute)", partPayeePct: 85.25, gainReelPct: 14.75, gainReelLabel: "au moins 14,8 %", multipleLabel: "×1,2 (ou plus si étalé)", isDirectReceipt: false, note: "AN F/17/1263 ; cours Seine mai 1791 = 85,25 %", status: "localise" },
  { id: 8, date: "25–30 mai 1791", bien: "Fermes de Chalmassy et de l'Archevêché à Tremblay", shortLabel: "Fermes de Chalmassy (1791)", dept: "Seine-et-Oise (93)", acquereur: "Guillaume Mallet (3e régent fondateur BdF)", regime: "14 mai 1790 (12 annuités)", prixNominal: "270 000 livres tournois", valeurReelle: "230 175 livres (85,3 %, borne haute)", partPayeePct: 85.25, gainReelPct: 14.75, gainReelLabel: "au moins 14,8 %", multipleLabel: "×1,2 (ou plus si étalé)", isDirectReceipt: false, note: "ANMT 57 AQ ; Chalmassy érigée en majorat impérial (1813)", status: "localise" },
  { id: 9, date: "17 janv. 1792", bien: "Abbaye de Saint-Wandrille (Fontenelle)", shortLabel: "Saint-Wandrille (1792)", dept: "Seine-Inf. (76)", acquereur: "Nicolas-Cyprien Lenoir (industriel d'Yvetot)", regime: "14 mai 1790 (12 annuités)", prixNominal: "100 000 livres tournois", valeurReelle: "64 500 livres (64,5 %, borne haute)", partPayeePct: 64.5, gainReelPct: 35.5, gainReelLabel: "au moins 35,5 %", multipleLabel: "×1,6 (ou plus si étalé)", isDirectReceipt: false, note: "Cours Seine janv. 1792 = 64,5 % (borne haute)", status: "secondaire_a_verifier" },
  { id: 10, date: "10 févr. 1792", bien: "Abbaye de Clairvaux (papeterie puis prison d'État)", shortLabel: "Abbaye de Clairvaux (1792)", dept: "Aube (10)", acquereur: "Pierre Cauzon (architecte à Bar-sur-Aube)", regime: "14 mai 1790 (12 annuités)", prixNominal: "160 500 livres tournois", valeurReelle: "91 485 à 103 523 livres (57–64,5 %)", partPayeePct: 60.75, gainReelPct: 39.25, gainReelLabel: "au moins 35,5 à 43,0 %", multipleLabel: "×1,6 à ×1,8", isDirectReceipt: false, note: "Confirmé par décret du 8 avr. 1794 ; borne haute", status: "primaire_lu" },
  { id: 11, date: "Janv. 1793", bien: "Domaine rural du Cher (cas comptable sur quittances)", shortLabel: "Domaine du Cher (1793)", dept: "Cher (18)", acquereur: "Acquéreur du Cher (relevé AD Cher Q)", regime: "Annuités soldées 1793–95", prixNominal: "30 000 francs", valeurReelle: "5 903,80 francs (19,7 %)", partPayeePct: 19.7, gainReelPct: 80.3, gainReelLabel: "80,3 % (quittance)", multipleLabel: "payé 5 fois moins cher", isDirectReceipt: true, note: "Calcul direct sur quittances par Marcel Marion (1908, p. XVII)", status: "primaire_lu" },
  { id: 12, date: "28 sept. 1793", bien: "Abbaye royale de Chaalis (bâtiments et bois)", shortLabel: "Abbaye de Chaalis (1793)", dept: "Oise (60)", acquereur: "Pierre-Étienne-Joseph Paris (négociant)", regime: "Assignats (2e phase)", prixNominal: "159 000 livres tournois", valeurReelle: "47 700 livres (30,0 %, borne haute)", partPayeePct: 30.0, gainReelPct: 70.0, gainReelLabel: "au moins 70,0 %", multipleLabel: "payé 3,3 fois moins cher", isDirectReceipt: false, note: "Estimée 331 405 livres en 1791 ; cours Seine sept. 1793 = 30 %", status: "secondaire_a_verifier" },
  { id: 13, date: "Févr.–mars 1795", bien: "Domaine de Las Brugues (Saint-Simon, Toulouse)", shortLabel: "Las Brugues, Toulouse (1795)", dept: "Haute-Garonne (31)", acquereur: "Acquéreur toulousain (sommier AD 31 6 Q)", regime: "Assignats hyperinflation", prixNominal: "125 000 livres tournois", valeurReelle: "3 708 livres (2,97 %)", partPayeePct: 2.97, gainReelPct: 97.03, gainReelLabel: "97,0 % (quittance)", multipleLabel: "payé 34 fois moins cher", isDirectReceipt: true, note: "Calcul direct sur sommiers des Domaines 6 Q par Henri Martin", status: "primaire_lu" },
  { id: 14, date: "10 juil. 1795", bien: "Compagnie des Mines d'Anzin (46,18 % du capital)", shortLabel: "Mines d'Anzin (1795)", dept: "Nord (59)", acquereur: "Claude Périer, Le Couteulx, Sabatier et Desprez", regime: "Biens d'émigrés (assignats)", prixNominal: "2 261 700 livres tournois", valeurReelle: "79 160 à 84 814 livres (3,5–3,75 %)", partPayeePct: 3.63, gainReelPct: 96.37, gainReelLabel: "96,3 à 96,5 %", multipleLabel: "payé ~27 fois moins cher", isDirectReceipt: false, note: "AN MC/ET/XLVIII/550 ; cours Seine juil. 1795 = 3,50 à 3,75 %", status: "localise" },
  { id: 15, date: "Mai–juin 1796", bien: "Abbaye de Chaumousey et plus de 48 ha de terres", shortLabel: "Abbaye de Chaumousey (1796)", dept: "Vosges (88)", acquereur: "Soumissionnaire sans enchères (Vosges)", regime: "Mandats (28 ventôse IV)", prixNominal: "54 989 livres (estim.)", valeurReelle: "6 500 francs (11,8 %)", partPayeePct: 11.8, gainReelPct: 88.2, gainReelLabel: "88,2 % (quittance)", multipleLabel: "payé 8,5 fois moins cher", isDirectReceipt: true, note: "Calcul direct sur dossiers des Vosges par Léon Schwab", status: "primaire_lu" },
  { id: 16, date: "12 juin 1796", bien: "Château et domaine de Vilgénis (455,5 ha ex-Condé)", shortLabel: "Château de Vilgénis (1796)", dept: "Seine-et-Oise (91)", acquereur: "Dettmar Basse (diplomate de Francfort)", regime: "Mandats (28 ventôse IV)", prixNominal: "727 588 livres tournois", valeurReelle: "29 104 à 58 207 livres (4–8 %)", partPayeePct: 6.0, gainReelPct: 94.0, gainReelLabel: "92,0 à 96,0 %", multipleLabel: "payé 12 à 25 fois moins cher", isDirectReceipt: false, note: "Soumission sans enchères ; cours mandats prairial IV = 4 à 8 %", status: "secondaire_a_verifier" },
  { id: 17, date: "Juil.–août 1796", bien: "Maison rue Tolosane (Toulouse)", shortLabel: "Rue Tolosane, Toulouse (1796)", dept: "Haute-Garonne (31)", acquereur: "Soumissionnaire toulousain (sommier AD 31 6 Q)", regime: "Mandats (28 ventôse IV)", prixNominal: "36 000 livres (estim.)", valeurReelle: "6 048 livres (16,8 %)", partPayeePct: 16.8, gainReelPct: 83.2, gainReelLabel: "83,2 % (quittance)", multipleLabel: "payé 6 fois moins cher", isDirectReceipt: true, note: "Soldée par 151 200 livres de mandats à 4 % ; calcul direct H. Martin", status: "primaire_lu" },
  { id: 18, date: "21 avr. 1798", bien: "Abbaye de Cluny (Cluny III)", shortLabel: "Abbaye de Cluny (1798)", dept: "Saône-et-Loire (71)", acquereur: "Bâtonnard, Vachier et Génillon", regime: "Bons des Deux-Tiers (an VI)", prixNominal: "2 014 000 francs", valeurReelle: "38 266 à 50 000 francs (1,9–2,5 %)", partPayeePct: 2.2, gainReelPct: 97.8, gainReelLabel: "97,5 à 98,1 %", multipleLabel: "payé 40 à 50 fois moins cher", isDirectReceipt: false, note: "Payée en bons des Deux-Tiers (1,90 %) et numéraire, non en assignats", status: "secondaire_a_verifier" }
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
    facsimile: {
      src: "./archives/facsimiles/assignat-original.webp",
      caption:
        "Assignat original de la période révolutionnaire (fac-similé d'archive, domaine public)."
    },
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
