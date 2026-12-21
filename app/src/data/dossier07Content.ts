import type {
  DossierBridgeSpec,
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
import type { LayerKind } from "../framework/types.ts"

export type Dossier07PageId =
  | "d7_entree"
  | "d7_s1"
  | "d7_s2"
  | "d7_s3"
  | "d7_s4"
  | "d7_s5"
  | "d7_a1"
  | "d7_a2"
  | "d7_a3"

export const DOSSIER07_NAV_ITEMS: ReadonlyArray<DossierNavItem> = [
  { id: "d7_entree", kind: "entry", code: "07", shortTitle: "Grande frise" },
  {
    id: "d7_s1",
    kind: "section",
    code: "I",
    dateLabel: "1946–1955",
    shortTitle: "Blum-Byrnes, cinéma et libre-échange asymétrique",
    question:
      "Pourquoi un prêt de 650 millions de dollars négocié en mai 1946 décide-t-il du nombre de semaines où les salles françaises projettent des films français ?"
  },
  {
    id: "d7_s3",
    kind: "section",
    code: "II",
    dateLabel: "1947–1967",
    shortTitle: "Les trois étages du soft power et le lien Art moderne",
    question:
      "Comment Washington organise-t-il en trois étages distincts son influence culturelle en Europe, et où se place l'art moderne du Dossier 06 ?"
  },
  {
    id: "d7_s4",
    kind: "section",
    code: "III",
    dateLabel: "1940–1960",
    shortTitle: "ACUE, CIA et Jean Monnet : la fabrique européenne",
    question:
      "La CIA a-t-elle fabriqué Jean Monnet et le Mouvement européen, ou a-t-elle financé un projet qui existait déjà depuis 1940 ?"
  },
  {
    id: "d7_s5",
    kind: "section",
    code: "IV",
    dateLabel: "1957–1993",
    shortTitle: "Ordolibéralisme, guerre du poulet et exception culturelle",
    question:
      "Si l'Europe n'est qu'une filiale de Washington, pourquoi la CEE déclenche-t-elle une guerre douanière en 1962 et la France gagne-t-elle l'exception culturelle en 1993 ?"
  },
  {
    id: "d7_s2",
    kind: "transversal",
    code: "T1",
    dateLabel: "Débats",
    shortTitle: "Banc de confrontation",
    question:
      "Qu'est-ce qui cède devant les pièces : l'Europe marionnette de la CIA, l'Europe spontanée sans ingérence, ou le seul déterminisme américain ?"
  },
  {
    id: "d7_a1",
    kind: "annex",
    code: "A1",
    shortTitle: "Chronologie et affirmations"
  },
  {
    id: "d7_a2",
    kind: "annex",
    code: "A2",
    shortTitle: "Bordereau et salle de lecture"
  },
  {
    id: "d7_a3",
    kind: "annex",
    code: "A3",
    shortTitle: "Audit épistémique CUE et Datalog"
  }
]

const W7 = (file: string, label: string): WorkfileLink => ({
  label,
  repoPath: `enquetes/07-architecture-transatlantique/analyses/${file}`
})

export const DOSSIER07_ENTRY: DossierEntrySpec = {
  code: "07",
  title: "L'architecture transatlantique d'après-guerre",
  question:
    "Un prêt de 650 millions de dollars lié à un quota de cinéma en 1946, une loi de 1948 qui protège les médias américains, plus de 3 millions de dollars d’aide via l’ACUE selon Aldrich : l'Europe d'après-guerre est-elle une création pilotée par Washington, ou un compromis asymétrique que les Européens ont sollicité, amendé et parfois combattu ?",
  answer:
    "Ni marionnette ni Europe spontanée. Washington bâtit entre 1946 et 1967 une architecture à trois étages : un étage commercial négocié à découvert (Blum-Byrnes, Plan Marshall, dérogation agricole au GATT), un étage public voté par le Congrès (Smith-Mundt) et un étage clandestin (NSC 10/2, ACUE, Congrès pour la liberté de la culture), dont l'art moderne du Dossier 06 constitue le volet destiné aux élites artistiques. Mais les Européens ne sont pas passifs : Monnet est fédéraliste dès 1940, Paris taxe les billets des films américains dès 1948, la CEE déclenche la guerre du poulet en 1962 et la France obtient l'exception culturelle en 1993.",
  contested: [
    {
      label: "Europe marionnette de la CIA (TH-01)",
      statement:
        "affirme que Washington a recruté Monnet et piloté la CEE ; le projet d'union de Monnet date du 16 juin 1940, huit ans avant l'ACUE, et la CEE déclenche la guerre du poulet en 1962.",
      sourceIds: ["TRN-001", "TRN-010", "TRN-012"]
    },
    {
      label: "Thèse contrarienne irénique (TH-02)",
      statement:
        "décrit une Europe spontanée sans ingérence ; la clause de liaison Blum-Byrnes, la directive NSC 10/2 et l’aide clandestine décrite par Aldrich la réfutent.",
      sourceIds: ["TRN-002", "TRN-006", "TRN-012"]
    },
    {
      label: "Déterminisme américain exclusif (TH-04)",
      statement:
        "attribue toute la doctrine européenne de concurrence à Washington ; la loi Bundesbank du 26 juillet 1957 ancre une matrice ordolibérale allemande autonome.",
      sourceIds: ["TRN-008", "TRN-009"]
    }
  ],
  proofStatus: "provisoire",
  proofDetail:
    "Vingt-deux pièces sont fichées (19 lues, 8 PDF miroirs locaux archivés en Git LFS, 3 fonds localisés) et testées en CUE v2 + Datalog. Restent à ouvrir sur place les cartons ACUE de Georgetown (TRN-020), les comptes AMW et la correspondance AMKC 23 de la Fondation Jean Monnet (TRN-021) et les comptes IMG de NARA RG 469 (TRN-022).",
  firstSectionId: "d7_s1",
  firstSectionLabel: "Ouvrir l'Acte I : Blum-Byrnes, cinéma et libre-échange asymétrique",
  updatedLabel: "Mis à jour déc. 2026"
}

export const DOSSIER07_TIMELINE: DossierTimelineSpec = {
  spanLabel: "1940–1993",
  storyIn30s: [
    {
      period: "1940–1946",
      text: "Jean Monnet rêve d'une union franco-britannique dès juin 1940. En mai 1946, la France ruinée signe à Washington les accords Blum-Byrnes : 650 millions de dollars de crédit, en échange d'une ouverture commerciale et des écrans à Hollywood."
    },
    {
      period: "1947–1950",
      text: "Washington construit trois étages d'influence : le Plan Marshall et sa garantie pour les médias américains, la diplomatie publique votée par le Congrès, et un étage secret de la CIA qui finance le Mouvement européen puis le Congrès pour la liberté de la culture."
    },
    {
      period: "1948–1963",
      text: "Les Européens ripostent. Paris taxe chaque billet de cinéma dès 1948, l'Assemblée rejette la CED en 1954 malgré l'argent américain, et la CEE ferme son marché aux poulets américains en 1962, déclenchant une guerre douanière."
    },
    {
      period: "1967–1993",
      text: "La directive Johnson coupe les fonds secrets en mars 1967. Le libre-échange financier s'impose dans les années 1984–1994, mais la France et l'Europe excluent l'audiovisuel du GATT en décembre 1993, quarante-cinq ans après la loi de 1948."
    }
  ],
  stripTitle: "Trois étages américains et quatre ripostes européennes",
  stripSubtitle:
    "Repère qualitatif construit par le dossier (échelle 0 à 100, non une mesure) de l'emprise américaine documentée sur pièces, avec les ripostes européennes détachées à droite.",
  stripUnit: "Repère chronologique · cliquer un jalon pour ouvrir l'acte",
  stripPoints: [
    { year: "1940", label: "Union Monnet", value: 10, targetId: "d7_s4" },
    { year: "1946", label: "Blum-Byrnes", value: 62, targetId: "d7_s1" },
    { year: "1948", label: "NSC 10/2 et IMG", value: 88, targetId: "d7_s3", alert: true },
    { year: "1952", label: "Budgets spéciaux", value: 95, targetId: "d7_s4", alert: true },
    { year: "1963", label: "Guerre du poulet", value: 48, targetId: "d7_s5" },
    { year: "1993", label: "Exception culturelle", value: 30, targetId: "d7_s5" }
  ],
  stripSegments: [
    {
      label: "1. Antériorité européenne",
      points: [{ year: "1940", label: "Union Monnet", value: 10, targetId: "d7_s4" }],
      gapAfterLabel: "1945 · Pénurie de dollars"
    },
    {
      label: "2. Les trois étages américains",
      points: [
        { year: "1946", label: "Blum-Byrnes", value: 62, targetId: "d7_s1" },
        { year: "1948", label: "NSC 10/2 et IMG", value: 88, targetId: "d7_s3", alert: true },
        { year: "1952", label: "Budgets spéciaux", value: 95, targetId: "d7_s4", alert: true },
        { year: "1955", label: "Waiver GATT", value: 80, targetId: "d7_s1" }
      ],
      gapAfterLabel: "1957 · Traité de Rome"
    },
    {
      label: "3. Ripostes européennes",
      points: [
        { year: "1963", label: "Guerre du poulet", value: 48, targetId: "d7_s5" },
        { year: "1967", label: "Directive Johnson", value: 35, targetId: "d7_s3" },
        { year: "1993", label: "Exception culturelle", value: 30, targetId: "d7_s5" }
      ]
    }
  ],
  stripCounterpart: {
    year: "1948–1993",
    label: "Ripostes",
    detail: "Loi cinéma, CED, PAC, GATS",
    value: 40,
    targetId: "d7_s5"
  },
  episodes: [
    {
      id: "d7_s4",
      startYear: 1940,
      endYear: 1960,
      dateLabel: "1940–1960",
      code: "III",
      title: "ACUE, CIA et Jean Monnet : la fabrique européenne",
      question:
        "La CIA a-t-elle fabriqué Jean Monnet et le Mouvement européen, ou a-t-elle financé un projet qui existait déjà depuis 1940 ?",
      summary:
        "Monnet porte un projet d’union franco-britannique dès 1940. Aldrich décrit plus de 3 millions de dollars d’aide via l’ACUE en 1949–1960. Quelle part des ressources du Mouvement européen venait de la CIA ?",
      whatChanges:
        "L'argent américain amplifie un fédéralisme européen déjà né : il paie congrès, campagnes de jeunesse et Collège d'Europe, sans dicter les votes nationaux, comme le montre le rejet de la CED par l'Assemblée nationale le 30 août 1954.",
      triggersNext:
        "Pour comprendre pourquoi Washington finance ainsi des fédéralistes, il faut remonter à la négociation fondatrice de mai 1946 : un prêt contre une ouverture commerciale, jusque dans les salles de cinéma.",
      quote:
        "The two Governments declare that France and Great Britain shall no longer be two nations but one Franco-British Union.",
      quoteSourceId: "TRN-001",
      quoteCote: "House of Commons Official Report, vol. 365, cols. 701–702 (16 juin 1940)",
      quoteKind: "statute",
      depthLabel: "6 pièces lues · 2 PDF miroirs · 2 fonds localisés · 1 graphique",
      contestedTargetId: "d7_s2",
      contestedTag: "Récit confronté"
    },
    {
      id: "d7_s1",
      startYear: 1946,
      endYear: 1955,
      dateLabel: "1946–1955",
      code: "I",
      title: "Blum-Byrnes, cinéma et libre-échange asymétrique",
      question:
        "Pourquoi un prêt de 650 millions de dollars négocié en mai 1946 décide-t-il du nombre de semaines où les salles françaises projettent des films français ?",
      summary:
        "Le 28 mai 1946, la France obtient un crédit Eximbank de 650 millions de dollars sous clause de liaison globale et accepte un quota d'écran de 4 semaines sur 13. Deux ans plus tard, elle renégocie à 5 semaines et taxe chaque billet vendu, y compris pour les films américains.",
      whatChanges:
        "Le libre-échange d'après-guerre apparaît asymétrique : Washington exige l'ouverture des écrans et garantit en dollars les recettes de ses médias (IMG, 1948) tout en obtenant au GATT, le 5 mars 1955, une dérogation sans limite pour protéger son agriculture.",
      triggersNext:
        "Le cinéma n'est que l'étage visible. À partir de 1947, Washington ajoute une diplomatie publique votée par le Congrès et un étage secret confié à la CIA.",
      quote:
        "On commercial policy we have secured France's articulate support to our views as well as the removal of certain practices adverse to our business interests.",
      quoteSourceId: "TRN-002",
      quoteCote: "FRUS 1946, vol. V, doc. 308 (télégramme Caffery, 29 mai 1946)",
      quoteKind: "archive",
      depthLabel: "5 pièces lues · 3 PDF miroirs · 1 fonds localisé · 1 graphique",
      contestedTargetId: "d7_s2",
      contestedTag: "Récit confronté"
    },
    {
      id: "d7_s3",
      startYear: 1947,
      endYear: 1967,
      dateLabel: "1947–1967",
      code: "II",
      title: "Les trois étages du soft power et le lien Art moderne",
      question:
        "Comment Washington organise-t-il en trois étages distincts son influence culturelle en Europe, et où se place l'art moderne du Dossier 06 ?",
      summary:
        "Smith-Mundt (janvier 1948) fonde la diplomatie publique, le Plan Marshall garantit les médias américains (avril 1948) et la directive NSC 10/2 (juin 1948) ouvre l'étage clandestin. Thomas Braden passe du MoMA à l'ACUE puis à la CIA, où il finance le Congrès pour la liberté de la culture.",
      whatChanges:
        "L'art moderne du Dossier 06 cesse d'être une énigme isolée : il devient le volet des élites artistiques d'une architecture qui vise aussi le grand public (Hollywood) et les élites politiques (Mouvement européen), jusqu'à l'arrêt ordonné par Johnson le 29 mars 1967.",
      triggersNext:
        "L'étage clandestin a un précédent plus politique encore : dès l'été 1948, Donovan et Dulles financent en secret le Mouvement européen, autour d'un fédéralisme que Monnet portait depuis 1940.",
      quote:
        "the overt foreign activities of the US Government must be supplemented by covert operations.",
      quoteSourceId: "TRN-006",
      quoteCote: "NSC 10/2, 18 juin 1948 (FRUS 1945–1950 Intelligence, doc. 292)",
      quoteKind: "statute",
      depthLabel: "6 pièces lues · 2 PDF miroirs · 1 graphique · lien Dossier 06",
      contestedTargetId: "d7_s2",
      contestedTag: "Récit confronté",
      mirrorTag: "Volet élites artistiques : Dossier 06"
    },
    {
      id: "d7_s5",
      startYear: 1957,
      endYear: 1993,
      dateLabel: "1957–1993",
      code: "IV",
      title: "Ordolibéralisme, guerre du poulet et exception culturelle",
      question:
        "Si l'Europe n'est qu'une filiale de Washington, pourquoi la CEE déclenche-t-elle une guerre douanière en 1962 et la France gagne-t-elle l'exception culturelle en 1993 ?",
      summary:
        "Le Traité de Rome crée une union douanière protégée et la loi Bundesbank du 26 juillet 1957 ancre l'ordolibéralisme allemand. En 1962, la PAC fait chuter de 98 % les exportations américaines de volaille ; Johnson riposte par une surtaxe de 25 %. En décembre 1993, l'audiovisuel est exclu du GATS.",
      whatChanges:
        "Trois forces façonnent l'Europe communautaire : l'impulsion atlantique, la matrice ordolibérale allemande et le compromis planificateur français. L'ouverture financière totale n'arrive qu'entre 1984 et 1994, et le cinéma reste protégé.",
      triggersNext:
        "Le dossier débouche sur trois fonds à ouvrir en salle de lecture (Georgetown, Lausanne, NARA) et sur l'audit formel CUE + Datalog de ses six thèses.",
      quote:
        "WHEREAS the European Economic Community maintains unreasonable import restrictions upon imports of poultry from the United States",
      quoteSourceId: "TRN-010",
      quoteCote: "Presidential Proclamation 3564, 77 Stat. 1035 (4 décembre 1963)",
      quoteKind: "statute",
      depthLabel: "5 pièces lues · 2 PDF miroirs · 1 graphique · lien Dossier 02",
      contestedTargetId: "d7_s2",
      contestedTag: "Récit confronté"
    }
  ],
  transversals: [
    {
      id: "d7_s2",
      kind: "confrontation",
      kicker: "Banc de confrontation",
      title: "Banc de confrontation",
      summary:
        "Six thèses passées au banc des pièces : Europe marionnette de la CIA, thèse contrarienne irénique, Empire by Invitation, déterminisme américain exclusif, continuum à trois étages et américanisation institutionnelle (Réveillard).",
      sourceIds: ["TRN-001", "TRN-002", "TRN-009", "TRN-012", "TRN-023"]
    },
    {
      id: "d7_a3",
      kind: "balance",
      kicker: "Audit CUE v2 + Datalog",
      title: "Six thèses, douze affirmations et invalidations formelles",
      summary:
        "Deux anachronismes causaux et des contradictions d'alliance dérivés mécaniquement sur TH-01, deux hypothèses ouvertes (TH-03 et TH-06) bornées par les fonds localisés.",
      sourceIds: ["TRN-001", "TRN-003", "TRN-010", "TRN-020", "TRN-023"]
    }
  ],
  annexes: [
    {
      id: "d7_a1",
      kind: "annex",
      kicker: "A1",
      title: "Chronologie et affirmations",
      summary: "Dix-sept jalons datés 1940–1993, les trois étages et les douze affirmations confrontées."
    },
    {
      id: "d7_a2",
      kind: "annex",
      kicker: "A2",
      title: "Bordereau et salle de lecture",
      summary: "Les 25 pièces (8 PDF miroirs LFS), les 2 séries CSV et les 3 fonds à ouvrir sur place."
    },
    {
      id: "d7_a3",
      kind: "annex",
      kicker: "A3",
      title: "Audit épistémique CUE et Datalog",
      summary: "Six thèses, statuts formels et sortie vérifiée du moteur Datalog stratifié."
    }
  ]
}

/** Passerelle inter-dossiers affichée à l'entrée du Dossier 07. */
export const D7_ENTRY_BRIDGE: DossierBridgeSpec = {
  kicker: "Passerelles inter-dossiers",
  title: "Le cadre d'ensemble des Dossiers 06 et 02",
  text:
    "Ce dossier instruit l'architecture complète dont le Dossier 06 (Art moderne) détaille un seul étage : la promotion de l'expressionnisme abstrait par le MoMA et le Congrès pour la liberté de la culture, financé par la CIA, en constitue le volet destiné aux élites artistiques. Le versant monétaire et financier français du même arc historique (circuit du Trésor, tournant 1984–1986, Maastricht) est instruit dans le Dossier 02.",
  links: [
    {
      label: "Dossier 06 · Art moderne",
      targetId: "art-moderne",
      detail: "Le volet élites artistiques : MoMA, CCF, Tom Braden et IRC § 170"
    },
    {
      label: "Dossier 06 · Acte II (Congrès hostile et CIA)",
      targetId: "art-moderne/episode/congres-cia-moma",
      detail: "Pourquoi la CIA contourne un Congrès hostile à l'art moderne"
    },
    {
      label: "Dossier 02 · Banque de France, 1945–2025",
      targetId: "banque-de-france-1945-2025",
      detail: "Le versant monétaire : du circuit du Trésor à Maastricht"
    }
  ],
  sourceIds: ["TRN-011", "TRN-019", "ART-008", "ART-011"]
}

export const D7_ACT2_CALLOUT: EpisodeCalloutSpec = {
  kicker: "Lien avec le Dossier 06",
  title: "L'art moderne, volet élites artistiques du même dispositif",
  text:
    "Le cinéma de Blum-Byrnes vise le grand public et repose sur un géant industriel privé. L'art moderne vise le public que Hollywood rebute : intellectuels, critiques et conservateurs européens tentés par le neutralisme ou le Parti communiste. Le même cadre légal (Smith-Mundt, Plan Marshall, NSC 10/2), le même homme (Thomas Braden, du MoMA à l'ACUE puis à la CIA) et la même directive d'arrêt (29 mars 1967) relient les deux volets.",
  sourceIds: ["TRN-004", "TRN-006", "TRN-011", "TRN-019", "ART-010"]
}

export const D7_ACT2_SUBLINKS: ReadonlyArray<EpisodeSubLink> = [
  {
    label: "Dossier 06 · Art moderne (Acte II)",
    targetId: "art-moderne/episode/congres-cia-moma",
    detail: "Le Congrès hostile, le MoMA et la laisse longue de la CIA (1946–1967)"
  },
  {
    label: "Acte III : ACUE, CIA et Jean Monnet",
    targetId: "d7_s4",
    detail: "Plus de 3 millions de dollars d’aide via l’ACUE selon Aldrich (1949–1960)"
  },
  {
    label: "Banc de confrontation (T1)",
    targetId: "d7_s2",
    detail: "Ce qui tient et ce qui cède dans les six thèses"
  }
]

export const D7_ACT4_SUBLINKS: ReadonlyArray<EpisodeSubLink> = [
  {
    label: "Dossier 02 · Le tournant 1984–1994",
    targetId: "banque-de-france-1945-2025",
    detail: "Big Bang Bérégovoy, mise en marché de la dette publique et Maastricht"
  },
  {
    label: "Audit épistémique CUE + Datalog (A3)",
    targetId: "d7_a3",
    detail: "Les contradictions d'alliance dérivées sur TH-01 et TH-04"
  }
]

export interface Dossier07SectionSpec {
  readonly id: Dossier07PageId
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
  readonly gap: SectionGapSpec
  readonly workfiles: ReadonlyArray<WorkfileLink>
}

export const D7_SECTION_1: Dossier07SectionSpec = {
  id: "d7_s1",
  code: "I",
  dateLabel: "1946–1955",
  title: "Blum-Byrnes, cinéma et libre-échange asymétrique",
  question:
    "Pourquoi un prêt de 650 millions de dollars négocié en mai 1946 décide-t-il du nombre de semaines où les salles françaises projettent des films français ?",
  answer:
    "Parce que Washington lie explicitement son crédit Eximbank à l'ensemble des concessions françaises, cinéma compris : le quota d'écran tombe à 4 semaines sur 13. Mais Paris riposte dès septembre 1948 (5 semaines et taxe sur chaque billet), tandis que Washington protège ses propres secteurs sensibles, des médias garantis en dollars (1948) à l'agriculture exemptée au GATT (1955).",
  contestedTargetId: "d7_s2",
  contestedTag: "Récit confronté",
  fiveSteps: {
    problem: [
      "Au printemps 1946, la France manque de tout ce qui se paie en dollars : charbon, blé, machines-outils. Le général de Gaulle a démissionné le 20 janvier, et le gouvernement envoie à Washington Léon Blum, accompagné de Jean Monnet, négocier l'effacement de la dette de guerre et un nouveau crédit.",
      "Le 28 mai 1946, les accords Blum-Byrnes sont signés : effacement du prêt-bail, rachat en bloc des surplus américains et crédit de l'Export-Import Bank de 650 millions de dollars. Une annexe porte sur un sujet en apparence secondaire : le temps d'écran des films américains en France.",
      "En 1947, plus de 300 films hollywoodiens déjà amortis aux États-Unis arrivent sur les écrans français. Les professionnels manifestent en janvier 1948. Le récit d'une capitulation de Blum s'installe : a-t-il vendu le cinéma français contre un prêt ?"
    ],
    mechanismExample: {
      title: "Suivons une salle parisienne entre mai 1946 et septembre 1948",
      intro:
        "Les archives diplomatiques américaines et la loi française de 1948 permettent de suivre trimestre par trimestre ce qui change pour un exploitant :",
      steps: [
        "Avant 1946, un contingentement de 1936 plafonne le nombre de films américains doublés autorisés en France. L'annexe cinéma de Blum-Byrnes le supprime et le remplace par un quota d'écran : sur 13 semaines par trimestre, 4 seulement sont réservées aux films français (30,8 %), les 9 autres sont ouvertes à tous.",
        "Le même jour, le National Advisory Council américain insère dans l'accord un paragraphe de liaison : si la France ne ratifie pas l'un des volets, aucun ne prend effet, et le crédit Eximbank non plus. Le cinéma est donc tenu par le prêt.",
        "Le lendemain, l'ambassadeur Jefferson Caffery se félicite d'avoir obtenu le soutien articulé de la France aux vues américaines sur la politique commerciale et la suppression de pratiques défavorables aux affaires américaines.",
        "En septembre 1948, Paris renégocie : le quota passe à 5 semaines sur 13 (38,5 %). Surtout, la loi n° 48-1474 du 23 septembre 1948 crée la taxe spéciale additionnelle, prélevée sur toutes les entrées en salles, y compris celles des films américains, pour financer la production française via le CNC.",
        "Chaque billet vendu pour un film hollywoodien finance désormais une part du cinéma français : la loi d'urgence de 1948 devient en 1953 un Fonds de développement, puis en 1959 l'avance sur recettes."
      ],
      takeaway:
        "Le choc de 1947 est établi sur pièces, mais la capitulation définitive ne l'est pas : la France retourne en dix-huit mois le succès commercial de Hollywood en source de financement de son propre cinéma."
    },
    tippingPoint: [
      "L'asymétrie ne tient pas au seul cinéma. Dans la loi du Plan Marshall du 3 avril 1948, la section 111(b)(3) crée l'Informational Media Guaranty : jusqu'à 15 millions de dollars dès la première année pour convertir en dollars, auprès du Trésor américain, les recettes que les studios et éditeurs américains accumulent en devises européennes inconvertibles.",
      "Au GATT, le 5 mars 1955, Washington obtient une dérogation sans limite de durée pour maintenir ses quotas agricoles (section 22 de l'Agricultural Adjustment Act), tout en exigeant de ses partenaires le désarmement tarifaire industriel. Les parties contractantes regrettent officiellement ces restrictions ; la dérogation tiendra jusqu'en 1994.",
      "Le libre-échange d'après-guerre est donc négocié à découvert et asymétrique. Mais il ne suffit pas à Washington : face à des partis communistes qui pèsent 25 à 30 % des voix en France et en Italie, il faut aussi gagner les opinions et les élites."
    ],
    bridgeToNext: {
      text:
        "Entre décembre 1947 et juin 1948, Washington ajoute à cet étage commercial une diplomatie publique votée par le Congrès et un étage clandestin confié à la CIA, dont l'art moderne du Dossier 06 deviendra un volet.",
      targetId: "d7_s3",
      targetLabel: "Ouvrir l'Acte II : les trois étages du soft power"
    }
  },
  blocks: [
    {
      contextBefore:
        "Les minutes de la séance du National Advisory Council du 28 mai 1946, déclassifiées dans les Foreign Relations of the United States, tranchent le débat sur le lien entre crédit et concessions.",
      pieceHeading: "Minutes du National Advisory Council (28 mai 1946)",
      sourceId: "TRN-002",
      cote: "FRUS 1946, vol. V, doc. 307",
      folio: "30e séance, Washington",
      date: "28 mai 1946",
      quoteKind: "archive",
      pieceSays:
        "The principal change made in the draft was the insertion of a paragraph to make it clear that no one of the various settlements would be valid or in effect if circumstances should make it impossible for any of the other settlements to be finalized. [...] It was the intent of the U.S. group to make sure that the Export-Import Bank credit would not be effective, in the event that this ratification, or any other necessary steps were not taken by the French on other agreements.",
      conclusion:
        "Le crédit Eximbank de 650 millions de dollars est juridiquement lié à l'ensemble des concessions françaises, annexe cinéma comprise.",
      cannotDraw:
        "Ces minutes ne disent pas quelle part revient aux pressions de la MPAA et quelle part à l'optimisme de la délégation française sur ses studios : les minutes de la sous-commission cinéma restent à ouvrir (TRN-022)."
    },
    {
      contextBefore:
        "Deux ans après Blum-Byrnes, le Parlement français vote une loi d'aide temporaire au cinéma dont la Cour des comptes rappelle en 2012 qu'elle fonde la plus ancienne taxe affectée au CNC.",
      pieceHeading: "Loi n° 48-1474 du 23 septembre 1948 (taxe spéciale additionnelle)",
      sourceId: "TRN-003",
      cote: "Sénat, rapport r12-012 annexe (Cour des comptes, août 2012)",
      folio: "PDF miroir local archivé",
      date: "23 septembre 1948",
      quoteKind: "statute",
      pieceSays:
        "Créée par la loi du 23 septembre 1948 [Loi n° 48-1474 du 23 septembre 1948 instituant une aide temporaire à l'industrie cinématographique], la taxe spéciale additionnelle (TSA) est la plus ancienne des taxes affectées au CNC. Acquittée par les exploitants d'établissements de spectacle cinématographique situés en France métropolitaine, la taxe est assise sur les recettes générées par les entrées en salles.",
      conclusion:
        "La France répond à l'ouverture de 1946 par une taxe assise sur toutes les entrées, y compris celles des films américains, au profit de sa propre production.",
      cannotDraw:
        "La loi ne mesure pas à elle seule l'évolution de la part de marché américaine en France sur les décennies suivantes."
    },
    {
      contextBefore:
        "Dans la loi du Plan Marshall, une disposition technique protège directement les industries américaines de l'information et du divertissement.",
      pieceHeading: "Economic Cooperation Act of 1948, section 111(b)(3)",
      sourceId: "TRN-005",
      cote: "P.L. 80-472, ch. 169, 62 Stat. 137 & 145",
      folio: "PDF miroir local archivé",
      date: "3 avril 1948",
      quoteKind: "statute",
      pieceSays:
        "including guaranties of investments in enterprises producing or distributing informational media: Provided, That the amount of such guaranties in the first year after the date of the enactment of this Act does not exceed $15,000,000",
      conclusion:
        "Le Congrès garantit en dollars les recettes européennes des médias américains, ce qui lève l'obstacle des devises inconvertibles pour Hollywood et les éditeurs.",
      cannotDraw:
        "La ventilation des conversions par pays et par studio reste dans les comptes NARA RG 469 (TRN-022), non ouverts."
    },
    {
      contextBefore:
        "Au même moment où Washington pousse l'ouverture industrielle, il obtient au GATT une exemption pour sa propre agriculture.",
      pieceHeading: "GATT · Décision du 5 mars 1955 (US Waiver, BISD 3S/32)",
      sourceId: "TRN-007",
      cote: "GATT Spec(84)9 ; Working Party 6 (3 mars 1955)",
      folio: "PDF miroir local archivé",
      date: "5 mars 1955",
      quoteKind: "statute",
      pieceSays:
        "they regretted that circumstances make it necessary for the United States to continue to apply import restrictions which, in certain cases, adversely affected the trade of a number of contracting parties, impaired concessions granted by the United States and thus impeded the attainment of the objectives of the General Agreement",
      conclusion:
        "L'asymétrie du libre-échange d'après-guerre est actée dans un texte officiel du GATT, avec le regret explicite des autres parties.",
      cannotDraw:
        "Cette dérogation agricole ne dit rien des concessions américaines accordées par ailleurs, notamment la tolérance envers le tarif extérieur commun de 1957."
    }
  ],
  chartTitle: "Cinéma franco-américain : quotas d'écran 1946–1948",
  chartCaption:
    "Part du temps d'écran réservée aux films français (origine 0, en pourcentage) : 4 semaines sur 13 sous Blum-Byrnes (30,8 %), 5 semaines sur 13 après la renégociation de septembre 1948 (38,5 %), et assiette de la taxe spéciale additionnelle de 1948, qui porte sur 100 % des billets, films américains compris.",
  chartSourceIds: ["TRN-002", "TRN-003", "TRN-016"],
  gap: {
    text:
      "Les minutes de la sous-commission cinéma de mai 1946 et les comptes IMG par pays et par studio (NARA RG 59 et RG 469, TRN-022) restent à ouvrir pour chiffrer la part exacte de la pression hollywoodienne.",
    sourceIds: ["TRN-022"]
  },
  workfiles: [
    W7("01-blum-byrnes-cinema-et-libre-echange-asymetrique.md", "Blum-Byrnes, cinéma et libre-échange asymétrique (01)")
  ]
}

export const D7_SECTION_3: Dossier07SectionSpec = {
  id: "d7_s3",
  code: "II",
  dateLabel: "1947–1967",
  title: "Les trois étages du soft power et le lien Art moderne",
  question:
    "Comment Washington organise-t-il en trois étages distincts son influence culturelle en Europe, et où se place l'art moderne du Dossier 06 ?",
  answer:
    "En trois étages qui ne visent pas le même public : un étage commercial (Plan Marshall, garantie IMG), un étage public voté par le Congrès (Smith-Mundt) et un étage clandestin autorisé par NSC 4-A puis NSC 10/2. L'art moderne du Dossier 06 en est le volet destiné aux élites artistiques, relié aux autres par un même homme, Thomas Braden, et clos par la même directive du 29 mars 1967.",
  contestedTargetId: "d7_s2",
  contestedTag: "Récit confronté",
  fiveSteps: {
    problem: [
      "Le Dossier 06 montre que la CIA a financé en secret, de 1950 à 1967, le Congrès pour la liberté de la culture qui exposait la peinture américaine en Europe. Isolé, cet épisode paraît étrange : pourquoi un service de renseignement se mêlerait-il d'expositions de peinture ?",
      "La réponse se trouve dans la carte complète des instruments créés à Washington entre décembre 1947 et juin 1948. En France et en Italie, les partis communistes pèsent alors 25 à 30 % des suffrages. Washington veut gagner à la fois les foules, les gouvernements et les élites intellectuelles.",
      "Or ces publics ne se gagnent pas avec les mêmes outils, ni sous le même contrôle politique. Le Congrès conservateur qui vote volontiers des crédits pour Hollywood refuse de payer pour des peintres d'avant-garde soupçonnés de sympathies de gauche."
    ],
    mechanismExample: {
      title: "Suivons Thomas Braden du MoMA à la CIA entre 1948 et 1954",
      intro:
        "Une seule biographie vérifiable relie les trois étages et le Dossier 06 :",
      steps: [
        "Le 27 janvier 1948, le Smith-Mundt Act (P.L. 80-402) fonde l'étage public : un service d'information et un service d'échanges éducatifs et artistiques à l'étranger, financés par des crédits que le Congrès vote et contrôle.",
        "Le 3 avril 1948, la loi du Plan Marshall complète l'étage commercial : l'Informational Media Guaranty garantit en dollars les recettes européennes des médias américains, jusqu'à 15 millions de dollars la première année.",
        "Le 18 juin 1948, la directive Top Secret NSC 10/2 ouvre l'étage clandestin : les activités ouvertes du gouvernement doivent être complétées par des opérations couvertes, confiées à un nouvel Office of Special Projects au sein de la CIA.",
        "De 1948 à 1949, Thomas W. Braden est secrétaire exécutif du MoMA à New York ; en 1949–1950, il dirige l'American Committee on United Europe qui finance le Mouvement européen ; de 1951 à 1954, il dirige l'International Organizations Division de la CIA, qui finance le Congrès pour la liberté de la culture (environ 1 million de dollars par an).",
        "Le 29 mars 1967, après les révélations de Ramparts, la directive Johnson interdit à toute agence fédérale de financer en secret des organisations privées : elle ferme d'un coup l'étage clandestin, art moderne compris."
      ],
      takeaway:
        "Braden le dit lui-même en mai 1967 : le Congrès n'aurait jamais approuvé ces projets. L'étage clandestin existe parce que l'étage public reste sous le veto d'élus hostiles aux avant-gardes."
    },
    tippingPoint: [
      "Cette carte remet le Dossier 06 à sa place : l'art moderne n'est ni le cœur du dispositif ni une fantaisie isolée. Le cinéma de Blum-Byrnes vise le grand public et s'appuie sur une industrie privée ; l'art moderne vise le public que Hollywood rebute, les intellectuels et conservateurs européens tentés par le neutralisme.",
      "Les montants confirment la hiérarchie des étages : le crédit Eximbank de 1946 (650 millions de dollars) écrase la garantie IMG (15 millions la première année), l'ACUE (plus de 3 millions sur 1949–1960) et le CCF (environ 1 million par an). L'étage clandestin est petit en dollars mais ciblé sur les élites.",
      "Reste à savoir si cet étage clandestin a fabriqué l'Europe politique qu'il finançait. C'est la question de l'ACUE et de Jean Monnet."
    ],
    bridgeToNext: {
      text:
        "Avant le CCF et l'art moderne, le premier grand client de l'étage clandestin est le Mouvement européen, financé dès l'été 1948 par Donovan et Dulles autour d'un fédéralisme que Monnet portait depuis 1940.",
      targetId: "d7_s4",
      targetLabel: "Ouvrir l'Acte III : ACUE, CIA et Jean Monnet"
    }
  },
  blocks: [
    {
      contextBefore:
        "Le Smith-Mundt Act fonde en temps de paix la diplomatie publique américaine et inclut explicitement les arts dans ses échanges.",
      pieceHeading: "Smith-Mundt Act, section 2 (P.L. 80-402)",
      sourceId: "TRN-004",
      cote: "P.L. 80-402, ch. 36, 62 Stat. 6",
      folio: "PDF miroir local archivé",
      date: "27 janvier 1948",
      quoteKind: "statute",
      pieceSays:
        "The Congress hereby declares that the objectives of this Act are to enable the Government of the United States to promote a better understanding of the United States in other countries, and to increase mutual understanding between the people of the United States and the people of other countries.",
      conclusion:
        "L'étage public du soft power américain repose sur une loi votée, donc sur des crédits soumis au contrôle du Congrès.",
      cannotDraw:
        "La loi ne dit rien des opérations clandestines ; elle explique au contraire pourquoi les projets refusés par les élus passeront ailleurs."
    },
    {
      contextBefore:
        "Six mois plus tard, le National Security Council crée le cadre juridique des opérations couvertes de guerre froide.",
      pieceHeading: "Directive NSC 10/2 (18 juin 1948)",
      sourceId: "TRN-006",
      cote: "NARA RG 273 ; FRUS 1945–1950 Intelligence, doc. 292",
      folio: "doc. 292",
      date: "18 juin 1948",
      quoteKind: "statute",
      pieceSays:
        "The National Security Council, taking cognizance of the vicious covert activities of the USSR, its satellite countries and Communist groups to discredit and defeat the aims and activities of the United States and other Western powers, has determined that, in the interests of world peace and US national security, the overt foreign activities of the US Government must be supplemented by covert operations. [...] A new Office of Special Projects shall be created within the Central Intelligence Agency to plan and conduct covert operations.",
      conclusion:
        "L'étage clandestin est un choix d'État formalisé en juin 1948, et non une dérive spontanée de quelques agents.",
      cannotDraw:
        "La directive ne nomme aucune organisation bénéficiaire : ni l'ACUE, ni le CCF, ni le MoMA n'y figurent."
    },
    {
      contextBefore:
        "Vingt ans plus tard, l'ancien directeur de l'International Organizations Division de la CIA défend publiquement le financement secret des organisations culturelles.",
      pieceHeading: "Thomas W. Braden · « I'm Glad the CIA Is 'Immoral' »",
      sourceId: "TRN-019",
      cote: "The Saturday Evening Post, 20 mai 1967, pp. 10–14",
      folio: "pièce miroir d'ART-010 (Dossier 06)",
      date: "20 mai 1967",
      quoteKind: "archive",
      pieceSays:
        "Does anyone think that congressmen would foster a foreign tour by an artist who has or had had left-wing connections? [...] the idea that Congress would have approved of many of our projects was about as likely as the John Birch society's approving medicare.",
      quoteTierNote:
        "Étage mémoire : plaidoyer rétrospectif d'un acteur, à croiser avec les traces primaires TRN-006 et TRN-011.",
      conclusion:
        "Un même acteur relie le MoMA, l'ACUE et la CIA, et justifie l'étage clandestin par le veto d'un Congrès hostile.",
      cannotDraw:
        "Ce témoignage ne chiffre pas la part des fonds allée aux arts plastiques face aux revues, syndicats et congrès."
    },
    {
      contextBefore:
        "Après les révélations de Ramparts, la commission Katzenbach remet ses conclusions et le président tranche.",
      pieceHeading: "Directive du président Lyndon B. Johnson (29 mars 1967)",
      sourceId: "TRN-011",
      cote: "Weekly Compilation of Presidential Documents, vol. 3, p. 556",
      folio: "pièce croisée avec ART-011 (Dossier 06)",
      date: "29 mars 1967",
      quoteKind: "statute",
      pieceSays:
        "No federal agency shall provide any covert financial assistance or support, direct or indirect, to any of the nation's educational or private voluntary organizations. This policy specifically applies to all foreign activities of such organizations and it reaffirms present policy with respect to their domestic activities.",
      conclusion:
        "La même directive ferme d'un coup l'ensemble de l'étage clandestin culturel, Mouvement européen, CCF et tournées artistiques compris.",
      cannotDraw:
        "L'interdiction de 1967 ne dit pas quelles organisations exactes ont été financées, ni pour quels montants annuels."
    }
  ],
  chartTitle: "Échelle des financements transatlantiques (1946–1967)",
  chartCaption:
    "Échelle linéaire stricte (origine 0, en millions de dollars courants) : le crédit Eximbank de Blum-Byrnes (650) écrase la garantie IMG de la première année (15), les plus de 3 millions de l'ACUE cumulés sur 1949–1960 et le flux annuel d'environ 1 million du CCF. L'étage clandestin est minuscule en dollars et ciblé sur les élites.",
  chartSourceIds: ["TRN-002", "TRN-005", "TRN-012", "TRN-019", "ART-008"],
  gap: {
    text:
      "La ventilation budgétaire fine entre arts plastiques, revues, syndicats et action politique reste à établir dans les comptes CCF/Farfield de Chicago (ART-023) et les cartons ACUE de Georgetown (TRN-020).",
    sourceIds: ["ART-023", "TRN-020"]
  },
  workfiles: [
    W7("02-trois-etages-du-soft-power-et-lien-art-moderne.md", "Trois étages du soft power et lien Art moderne (02)")
  ]
}

export const D7_SECTION_4: Dossier07SectionSpec = {
  id: "d7_s4",
  code: "III",
  dateLabel: "1940–1960",
  title: "ACUE, CIA et Jean Monnet : la fabrique européenne",
  question:
    "La CIA a-t-elle fabriqué Jean Monnet et le Mouvement européen, ou a-t-elle financé un projet qui existait déjà depuis 1940 ?",
  answer:
    "Monnet porte un projet d’union franco-britannique dès 1940. Selon Aldrich, l’ACUE soutient ensuite les fédéralistes avec des fonds surtout gouvernementaux, mais aussi privés. La part propre à la CIA reste à établir. Le rejet de la CED en 1954 montre que le financement ne garantissait pas l’issue du vote.",
  contestedTargetId: "d7_s2",
  contestedTag: "Récit confronté",
  fiveSteps: {
    problem: [
      "Un récit viral affirme que la CIA aurait recruté Jean Monnet et fabriqué de toutes pièces l'intégration européenne après 1947. Il s'appuie sur un fait établi : un comité américain dirigé par d'anciens chefs du renseignement a financé en secret le Mouvement européen.",
      "Mais un récit inverse, celui des manuels européens, décrit une réconciliation spontanée de Schuman, Adenauer et De Gasperi, sans un dollar américain. Les deux récits ne peuvent pas être exacts en même temps.",
      "Pour trancher, il faut dater : quand naît le fédéralisme de Monnet, quand naît l'ACUE, combien elle verse, et ce que cet argent obtient ou n'obtient pas."
    ],
    mechanismExample: {
      title: "Suivons Jean Monnet de Londres en juin 1940 au Comité d'action de 1955",
      intro:
        "Les archives de Lausanne, les débats de Westminster et les travaux d'Aldrich permettent de reconstituer la séquence :",
      steps: [
        "Entre 1924 et 1940, Monnet mène une carrière de banquier d'affaires international, notamment à New York. Il y côtoie John Foster Dulles, John McCloy et George Ball bien avant la guerre froide, ce qui explique ses réseaux américains sans supposer de recrutement.",
        "Le 16 juin 1940, président du Comité de coordination franco-britannique, il co-élabore à Londres la déclaration d'union indissoluble : organes communs de défense, d'économie et de finance, citoyenneté commune. La CIA n'existe pas encore ; elle naîtra sept ans plus tard.",
        "À l'été 1948, William Donovan (ancien chef de l'OSS) et Allen Dulles fondent l'American Committee on United Europe, avec Thomas Braden comme directeur exécutif. Ils répondent aux sollicitations de fédéralistes européens déjà actifs, comme Churchill et Coudenhove-Kalergi.",
        "Aldrich décrit plus de 3 millions de dollars d’aide en 1949–1960. Les fonds destinés à des projets comme la Campagne européenne de la jeunesse ne figurent pas tous au budget ordinaire du Mouvement.",
        "En octobre 1955, Monnet fonde le Comité d'action pour les États-Unis d'Europe, installé à Lausanne, en liaison constante avec Washington ; la part exacte des fonds américains dans ses comptes reste à chiffrer."
      ],
      takeaway:
        "L'argent américain amplifie et oriente un mouvement européen qui existait avant lui ; il ne le crée pas, et il ne commande pas les parlements."
    },
    tippingPoint: [
      "La preuve la plus nette des limites du levier clandestin tombe le 30 août 1954 : malgré les fonds de l'ACUE mobilisés en faveur de la Communauté européenne de défense, l'Assemblée nationale française rejette la CED. L'historien Christophe Réveillard (1995–2002) souligne que ce rejet stoppe la greffe directe d'un modèle constitutionnel fédéral d'inspiration américaine (CED 1952 et Communauté politique européenne 1953), distinct du fonctionnalisme de la CECA, comme le confirme l'enquête sociologique d'Antonin Cohen (2005) sur l'ACUE et les juristes comparatistes.",
      "L'historien Geir Lundestad propose en 1986 une formule qui rend compte des deux faits à la fois : l'hégémonie américaine en Europe occidentale fut largement un empire par invitation. Les gouvernements européens demandent l'aide américaine, que Washington accorde en orientant les choix, tandis que Réveillard pointe la tension durable entre logique supranationale technicienne et souverainetés nationales.",
      "Ces lectures (TH-03 et TH-06) restent toutefois des hypothèses ouvertes dans le modèle formel : seuls les cartons ACUE de Georgetown (TRN-020) et les comptes AMW de Lausanne (TRN-021) permettront de mesurer la frontière entre soutien sollicité, circulation institutionnelle et dépendance politique."
    ],
    bridgeToNext: {
      text:
        "Si l'Europe politique n'est pas une marionnette, l'Europe économique de 1957 l'est-elle davantage ? Le Traité de Rome, la Bundesbank et la guerre du poulet répondent.",
      targetId: "d7_s5",
      targetLabel: "Ouvrir l'Acte IV : ordolibéralisme, guerre du poulet et exception culturelle"
    }
  },
  blocks: [
    {
      contextBefore:
        "Le 16 juin 1940, à la veille de la demande d'armistice, Londres transmet au gouvernement Reynaud un projet d'union élaboré avec Jean Monnet.",
      pieceHeading: "Déclaration d'union franco-britannique (16 juin 1940)",
      sourceId: "TRN-001",
      cote: "House of Commons Official Report, 5th Series, vol. 365, cols. 701–702 ; Fondation Jean Monnet, AME 8/2",
      folio: "cols. 701–702",
      date: "16 juin 1940",
      quoteKind: "statute",
      pieceSays:
        "The two Governments declare that France and Great Britain shall no longer be two nations but one Franco-British Union. The constitution of the Union will provide for joint organs of defence, foreign, financial, and economic policies. Every citizen of France will enjoy immediately citizenship of Great Britain, every British subject will become a citizen of France.",
      conclusion:
        "Le supranationalisme de Monnet est documenté sept ans avant la CIA et huit ans avant l'ACUE.",
      cannotDraw:
        "La pièce ne dit rien des financements américains dont bénéficieront les réseaux pro-européens dans les années 1950."
    },
    {
      contextBefore:
        "Richard Aldrich reconstitue en 1997, sur archives déclassifiées américaines et britanniques, le circuit financier de l'ACUE.",
      pieceHeading: "Richard J. Aldrich · « OSS, CIA and European Unity » (1997)",
      sourceId: "TRN-012",
      cote: "Diplomacy & Statecraft, vol. 8, n° 1, mars 1997, pp. 184–227",
      folio: "p. 185, vue PDF 3 · réserves p. 212 et 214",
      date: "Mars 1997",
      quoteKind: "archive",
      pieceSays:
        "It will be argued here that the discreet injection of over three million dollars between 1949 and 1960, mostly from US government sources, was central to efforts to drum up mass support for the Schuman Plan, the European Defence Community and a European Assembly with sovereign powers. This covert contribution never formed less than half the European Movement's budget and, after 1952, probably two-thirds.",
      quoteTierNote:
        "Étage interprétation : article universitaire fondé sur archives déclassifiées ; les cartons primaires de l'ACUE (TRN-020) restent à ouvrir.",
      conclusion:
        "Aldrich estime importante la contribution américaine. Il précise p. 214 que les budgets de 1953 à 1960 ne sont pas connus avec précision.",
      cannotDraw:
        "Aldrich ne montre pas que cet argent a créé le mouvement : il souligne que Donovan et Dulles répondaient à des demandes européennes."
    },
    {
      contextBefore:
        "En 1986, Geir Lundestad formule le concept qui structure depuis l'historiographie des relations transatlantiques.",
      pieceHeading: "Geir Lundestad · « Empire by Invitation? » (1986)",
      sourceId: "TRN-013",
      cote: "Journal of Peace Research, vol. 23, n° 3, pp. 263–277",
      folio: "résumé",
      date: "Septembre 1986",
      quoteKind: "archive",
      pieceSays:
        "Second, if this American expansion created what we could call an American empire, this was to a large extent an empire by invitation. Unlike the Soviet Union, which frequently had to rely on force to further its interests, the United States possessed an arsenal of diverse instruments. In fact, the United States was often invited to play a more active role.",
      quoteTierNote: "Étage interprétation : cadre historiographique, non une trace primaire.",
      conclusion:
        "La convergence entre besoins européens et puissance américaine explique la période 1945–1952 mieux qu'une contrainte unilatérale.",
      cannotDraw:
        "Le concept ne gomme ni l'asymétrie de négociation ni la clandestinité vis-à-vis des parlements européens."
    },
    {
      contextBefore:
        "L'historien Christophe Réveillard (Centre Roland Mousnier, CNRS / Sorbonne Université) déplace l'analyse des seuls financements vers le transfert du modèle institutionnel fédéral américain dans les projets de 1952–1954 (CED et CPE), prolongé en sociologie politique par Antonin Cohen (2005).",
      pieceHeading: "Christophe Réveillard · Modèle américain et fédération (2002)",
      sourceId: "TRN-023",
      cote: "Thèse Paris IV (1995PA040059) ; IRHiS / Lille III, 2002, pp. 179–197",
      folio: "résumé éditeur (DOI 10.4000/books.irhis.1900)",
      date: "2001–2002",
      quoteKind: "archive",
      pieceSays:
        "American influence on post-war France extended beyond the economic sphere to institutional settings. The fathers of European integration were divided between “functionalists” and “federalists”. The former took their inspiration from 19th Century thinkers ranging from St Simon to Proudhon. Their ideas presided over the creation of the European Community for Coal and Steel. But American influence was greatest amongst the federalists who promoted the project of common European Defence. Their brand of federalism was closest to Jeffersonian and Hamiltonian ideals, although “total federalism” was advocated by a few.",
      quoteTierNote:
        "Étage interprétation : travaux universitaires (1995–2002) croisés avec Antonin Cohen (TRN-025), à distinguer des essais souverainistes ultérieurs de l'auteur.",
      conclusion:
        "Réveillard rapproche le fédéralisme des promoteurs de la CED des modèles américains. Le vote du 30 août 1954 met en échec la CED, sans prouver la disparition de toute influence américaine.",
      cannotDraw:
        "Cette filiation doctrinale n'efface ni l'ancrage européen du fonctionnalisme (CECA), ni le compromis intergouvernemental du Traité de Rome (1957), ni les comptes primaires encore fermés (TRN-020, TRN-021)."
    }
  ],
  chartTitle: "Fonds américains : deux bases de calcul",
  chartCaption:
    "Aldrich (p. 214) reprend les estimations de Rebattet puis retranche les fonds européens antérieurs à l’aide américaine. Ce changement de base ne mesure ni une hausse annuelle ni la part de la CIA. Pour 1953–1960, il avance deux tiers à titre d’hypothèse, faute de budgets précis.",
  chartSourceIds: ["TRN-012", "TRN-020"],
  gap: {
    text:
      "Les boîtes 1 et 2 du fonds ACUE de Georgetown (TRN-020) et les comptes AMW et la correspondance AMKC 23 de la Fondation Jean Monnet (TRN-021) restent à ouvrir pour ventiler année par année fonds gouvernementaux, dons privés et consignes politiques.",
    sourceIds: ["TRN-020", "TRN-021"]
  },
  workfiles: [
    W7("03-acue-cia-et-jean-monnet-construction-europeenne.md", "ACUE, CIA et Jean Monnet (03)")
  ]
}

export const D7_SECTION_5: Dossier07SectionSpec = {
  id: "d7_s5",
  code: "IV",
  dateLabel: "1957–1993",
  title: "Ordolibéralisme, guerre du poulet et exception culturelle",
  question:
    "Si l'Europe n'est qu'une filiale de Washington, pourquoi la CEE déclenche-t-elle une guerre douanière en 1962 et la France gagne-t-elle l'exception culturelle en 1993 ?",
  answer:
    "Parce que la CEE de 1957 n'est pas un libre-échange mondial mais une union douanière protégée, appuyée sur une matrice ordolibérale allemande autonome. En 1962, sa politique agricole fait chuter de 98 % les exportations américaines de volaille et Washington riposte par une surtaxe de 25 %. L'ouverture financière totale n'arrive qu'entre 1984 et 1994, et le cinéma, point de départ du dossier, est exclu du GATS en décembre 1993.",
  contestedTargetId: "d7_s2",
  contestedTag: "Récit confronté",
  fiveSteps: {
    problem: [
      "Une lecture répandue fait du Traité de Rome du 25 mars 1957 l'acte de naissance d'un libre-échange mondial voulu par Washington, la Communauté européenne n'étant qu'un relais commercial des intérêts américains.",
      "Le texte du traité dit autre chose : à l'intérieur, les Six suppriment progressivement leurs droits de douane ; à l'extérieur, ils bâtissent un tarif douanier commun et une politique agricole commune protectrice. Quatre mois plus tard, la loi du 26 juillet 1957 sur la Deutsche Bundesbank consacre l'indépendance monétaire et la priorité donnée à la stabilité des prix.",
      "Si la CEE était une filiale américaine, ses premières décisions agricoles n'auraient pas provoqué de conflit avec Washington. Or c'est l'inverse qui se produit dès 1962."
    ],
    mechanismExample: {
      title: "Suivons un poulet américain exporté vers Hambourg entre 1962 et 1974",
      intro:
        "La guerre du poulet chiffre sur un produit banal le rapport de force entre Washington et la jeune CEE :",
      steps: [
        "En 1962, les éleveurs américains vendent pour 30,7 millions de dollars de poulets à l'Allemagne de l'Ouest, premier débouché européen de la volaille industrielle américaine.",
        "La même année, le Règlement 22 de la PAC remplace le droit allemand par un prélèvement communautaire : le tarif triple, de 4,5 à environ 13,5 cents par livre.",
        "Le 4 décembre 1963, Lyndon Johnson signe la Proclamation 3564 : il dénonce des restrictions déraisonnables et suspend des concessions tarifaires, avec une surtaxe de 25 % sur les utilitaires légers, le cognac et la fécule, des produits venus à 94 % de pays de la CEE.",
        "La surtaxe ne rouvre pas le marché : en 1974, les exportations américaines de volaille vers toute la CEE ne pèsent plus que 572 000 dollars, soit une chute de 98 %.",
        "La CEE tient sa politique agricole ; la surtaxe américaine sur les utilitaires légers reste en vigueur pendant des décennies."
      ],
      takeaway:
        "Une Communauté soumise n'aurait pas tenu un conflit douanier frontal avec Washington : la CEE de 1957–1963 défend ses intérêts avec ses propres instruments."
    },
    tippingPoint: [
      "La bascule vers la libre circulation totale des capitaux et l'ouverture financière globale n'intervient qu'une génération plus tard : Big Bang Bérégovoy de 1984–1986, Acte unique de 1986, Maastricht en 1992 et création de l'OMC en 1994. Ce versant monétaire français est instruit dans le Dossier 02.",
      "Sur le terrain qui avait ouvert le dossier en 1946, la France tient. Le 29 septembre 1993, auteurs, artistes et producteurs européens publient simultanément dans cinq grands journaux une déclaration en faveur de l'exception culturelle. En décembre 1993, l'audiovisuel, deuxième poste d'exportation américain, est exclu des engagements de libéralisation du GATS.",
      "La ligne tracée par la loi cinéma du 23 septembre 1948 tient donc quarante-cinq ans. L'architecture transatlantique est asymétrique, mais elle reste négociée et contestée."
    ],
    bridgeToNext: {
      text:
        "Pour tester les six interprétations face à face, de l'Europe marionnette de la CIA au continuum à trois étages et à la critique de Réveillard, ouvrez le banc de confrontation et l'audit formel CUE + Datalog.",
      targetId: "d7_s2",
      targetLabel: "Ouvrir le Banc de confrontation (T1)"
    }
  },
  blocks: [
    {
      contextBefore:
        "La loi fondatrice de la banque centrale allemande fixe sa mission en termes que reprendra le traité de Maastricht trente-cinq ans plus tard.",
      pieceHeading: "Gesetz über die Deutsche Bundesbank (26 juillet 1957)",
      sourceId: "TRN-009",
      cote: "BGBl. I 1957 S. 745, § 2 et § 3",
      folio: "texte consolidé, Gesetze im Internet",
      date: "26 juillet 1957",
      quoteKind: "statute",
      pieceSays:
        "Die Deutsche Bundesbank ist eine bundesunmittelbare juristische Person des öffentlichen Rechts. [...] Sie wirkt an der Erfüllung seiner Aufgaben mit dem vorrangigen Ziel mit, die Preisstabilität zu gewährleisten.",
      conclusion:
        "La priorité donnée à la stabilité des prix possède une racine juridique allemande propre, distincte de la seule pression américaine.",
      cannotDraw:
        "La loi de 1957 n'efface pas l'impulsion américaine de 1948 qui avait créé la Bank deutscher Länder."
    },
    {
      contextBefore:
        "Face au Règlement 22 de la PAC, le président des États-Unis signe une proclamation de représailles.",
      pieceHeading: "Presidential Proclamation 3564 (4 décembre 1963)",
      sourceId: "TRN-010",
      cote: "77 Stat. 1035",
      folio: "PDF miroir local archivé",
      date: "4 décembre 1963",
      quoteKind: "statute",
      pieceSays:
        "WHEREAS the European Economic Community maintains unreasonable import restrictions upon imports of poultry from the United States; WHEREAS such unreasonable import restrictions directly and substantially burden United States commerce; [...] NOW, THEREFORE, I, LYNDON B. JOHNSON, President of the United States of America, [...] do hereby proclaim [...] the suspension of the application of the benefits of certain trade agreement concessions.",
      conclusion:
        "Washington et la CEE s'affrontent ouvertement sur le commerce six ans après le Traité de Rome.",
      cannotDraw:
        "La proclamation ne mesure pas les effets du conflit ; le chiffrage de la chute de 98 % vient du Cato Institute (TRN-018)."
    },
    {
      contextBefore:
        "Au terme du cycle d'Uruguay, le juriste Ivan Bernier documente la mobilisation qui a permis d'exclure l'audiovisuel de la libéralisation.",
      pieceHeading: "Ivan Bernier · L'exception culturelle dans l'Uruguay Round (1993)",
      sourceId: "TRN-017",
      cote: "Chaire UNESCO, Université Laval, 1993",
      folio: "p. 1 et p. 6 (PDF miroir local archivé)",
      date: "Décembre 1993",
      quoteKind: "archive",
      pieceSays:
        "Les dénonciations de ce type par la suite se multiplièrent, en France et en Europe, pour aboutir, le 29 septembre 1993, à la publication simultanée, dans cinq grands journaux européens, d'une déclaration des auteurs, artistes interprètes et producteurs européens en faveur d'une exception culturelle dans le GATT.",
      quoteTierNote: "Étage interprétation : analyse juridique contemporaine des négociations.",
      conclusion:
        "Le conflit culturel ouvert en 1946 se prolonge jusqu'en 1993 et se conclut par l'exclusion de l'audiovisuel des engagements de libéralisation.",
      cannotDraw:
        "L'exception de 1993 ne règle pas le cycle suivant des plateformes numériques, hors période."
    }
  ],
  chartTitle: "Guerre du poulet : exportations et représailles 1962–1974",
  chartCaption:
    "À gauche, exportations américaines de volaille (origine 0, en millions de dollars) : 30,7 vers l'Allemagne de l'Ouest en 1962, 0,572 vers toute la CEE en 1974 (-98 %). À droite, représailles de la Proclamation 3564 : surtaxe de 25 % sur des produits venus à 94 % de la CEE.",
  chartSourceIds: ["TRN-010", "TRN-018"],
  gap: {
    text:
      "Le chiffrage de la guerre du poulet repose sur une synthèse secondaire (Cato Institute, 2003) ; les séries douanières primaires du Département de l'Agriculture et d'Eurostat restent à intégrer au corpus.",
    sourceIds: ["TRN-018"]
  },
  workfiles: [
    W7(
      "04-ordoliberalisme-guerre-du-poulet-et-exception-culturelle.md",
      "Ordolibéralisme, guerre du poulet et exception culturelle (04)"
    )
  ]
}

export const D7_SECTION_2_HEADER = {
  code: "T1",
  title: "Banc de confrontation",
  question:
    "Qu'est-ce qui cède devant les pièces : l'Europe marionnette de la CIA, l'Europe spontanée sans ingérence, le déterminisme américain ou la critique de la supranationalité ?",
  answer:
    "Six récits s'affrontent sur l'Europe d'après-guerre. Passés au banc des pièces primaires et du moteur CUE + Datalog, trois cèdent (le complot maximaliste, la thèse contrarienne irénique et le déterminisme américain exclusif), deux restent des hypothèses ouvertes (Empire by Invitation et l'américanisation institutionnelle de Réveillard) et le continuum à trois étages résiste à l'épreuve."
} as const

export interface D7ContestedBlock {
  readonly id: string
  readonly heading: string
  readonly layer: LayerKind
  readonly holds: string
  readonly breaks: string
  readonly sourceIds: ReadonlyArray<string>
}

export const D7_SECTION_2_BLOCKS: ReadonlyArray<D7ContestedBlock> = [
  {
    id: "d7c_marionnette",
    heading: "L'Europe marionnette de la CIA (TH-01)",
    layer: "memoire",
    holds:
      "Aldrich décrit plus de 3 millions de dollars d’aide clandestine via l’ACUE en 1949–1960. Thomas Braden a revendiqué en 1967 le financement secret d’organisations culturelles.",
    breaks:
      "Deux anachronismes causaux la ruinent : NSC 10/2 et l'ACUE (1948) sont postérieurs de huit ans au projet d'union de Monnet (16 juin 1940). Trois ripostes documentées contredisent toute alliance de soumission : la loi cinéma de 1948, la guerre du poulet de 1963 et l'exception culturelle de 1993.",
    sourceIds: ["TRN-001", "TRN-003", "TRN-010", "TRN-015", "TRN-017"]
  },
  {
    id: "d7c_irenique",
    heading: "La thèse contrarienne irénique (TH-02)",
    layer: "interpretation",
    holds:
      "Le fédéralisme européen a des racines propres (Monnet 1940) et le Traité de Rome est un compromis négocié entre Européens.",
    breaks:
      "Elle efface cinq traces primaires : la clause de liaison Blum-Byrnes, la garantie IMG, la dérogation agricole américaine au GATT, les directives NSC 10/2 et Johnson, et les fonds ACUE versés au Mouvement européen.",
    sourceIds: ["TRN-002", "TRN-005", "TRN-006", "TRN-007", "TRN-011", "TRN-012"]
  },
  {
    id: "d7c_invitation",
    heading: "L'hégémonie sollicitée, Empire by Invitation (TH-03)",
    layer: "interpretation",
    holds:
      "Les demandes françaises de crédits (1946) et les sollicitations fédéralistes auprès de Donovan et Dulles (1948) montrent une convergence active des élites européennes.",
    breaks:
      "Sa portée exacte reste une hypothèse ouverte tant que les cartons ACUE (TRN-020), les comptes AMW de Lausanne (TRN-021) et les comptes IMG (TRN-022) n'ont pas mesuré la frontière entre soutien sollicité et dépendance.",
    sourceIds: ["TRN-012", "TRN-013", "TRN-014", "TRN-020", "TRN-021", "TRN-022"]
  },
  {
    id: "d7c_determinisme",
    heading: "Le déterminisme américain exclusif (TH-04)",
    layer: "interpretation",
    holds:
      "L'impulsion américaine de 1946–1948 sur l'ouverture commerciale et la reconstruction monétaire allemande est documentée.",
    breaks:
      "Elle omet la matrice ordolibérale allemande consacrée par la loi Bundesbank du 26 juillet 1957 et l'union douanière protégée du Traité de Rome, confirmée par la guerre du poulet.",
    sourceIds: ["TRN-008", "TRN-009", "TRN-010"]
  },
  {
    id: "d7c_continuum",
    heading: "Le continuum à trois étages (TH-05)",
    layer: "trace",
    holds:
      "Un même cadre légal, un même personnel et une même directive d'arrêt relient l'étage commercial, l'étage public et l'étage clandestin, dont l'art moderne du Dossier 06 est le volet des élites artistiques.",
    breaks:
      "Consensus provisoire : il serait révisé si les fonds TRN-020 à TRN-022 montraient que les flux clandestins dictaient les décisions européennes, ou que les étages n'avaient aucun lien budgétaire.",
    sourceIds: ["TRN-004", "TRN-005", "TRN-006", "TRN-011", "TRN-019", "ART-008"]
  },
  {
    id: "d7c_reveillard",
    heading: "Américanisation institutionnelle, Réveillard (TH-06)",
    layer: "interpretation",
    holds:
      "Christophe Réveillard (1995–2002) éclaire le clivage entre fonctionnalistes (CECA) et fédéralistes (CED et CPE 1952–1954), chez qui la référence constitutionnelle américaine fut décisive, en convergence avec la sociologie de l'ACUE par Antonin Cohen (2005) et la tension entre supranationalité et souverainetés nationales jusqu'au vote d'août 1954.",
    breaks:
      "Hypothèse ouverte et nuancée : le Traité de Rome (1957) réintroduit un compromis intergouvernemental hybride, l'ordolibéralisme allemand répond à une logique propre, la généralisation de la supranationalité en ferment mécanique de conflit reste débattue, et les essais souverainistes ultérieurs de l'auteur doivent être distingués de ses travaux universitaires sur archives.",
    sourceIds: ["TRN-008", "TRN-009", "TRN-012", "TRN-023", "TRN-024", "TRN-025"]
  }
]

export const D7_SECTION_2_GAP: SectionGapSpec = {
  text:
    "Trois zones restent à arbitrer sur pièces : la comptabilité ACUE de Georgetown (TRN-020), la part des fonds américains dans le Comité d'action de Monnet (TRN-021) et les minutes cinéma de 1946 avec les comptes IMG par pays (TRN-022).",
  sourceIds: ["TRN-020", "TRN-021", "TRN-022"]
}

export const D7_SECTION_2_WORKFILES: ReadonlyArray<WorkfileLink> = [
  W7("05-theses-contrariennes-et-invalidations.md", "Thèses contrariennes et invalidations (05)")
]

export const D7_CSV_SERIES = [
  {
    file: "archives/series/transatlantique-1940-1995.csv",
    scope:
      "17 jalons datés et classés par étage (Europe, commercial, public, clandestin, riposte) de l'union Monnet de 1940 à l'exception culturelle de 1993.",
    rows: "17 lignes · 1940–1993",
    sourceIds: ["TRN-001", "TRN-002", "TRN-006", "TRN-010", "TRN-012", "TRN-017"]
  },
  {
    file: "archives/series/transatlantique-budgets-et-cinema-1946-1974.csv",
    scope:
      "8 repères chiffrés : crédit Eximbank 650 millions de dollars, IMG 15 millions, ACUE plus de 3 millions, CCF environ 1 million par an, quotas d'écran 30,8 % et 38,5 %, exportations de volaille 30,7 millions puis 572 000 dollars.",
    rows: "8 lignes · 1946–1974",
    sourceIds: ["TRN-002", "TRN-003", "TRN-005", "TRN-012", "TRN-018"]
  }
] as const

export const D7_ALL_WORKFILES: ReadonlyArray<WorkfileLink> = [
  W7("01-blum-byrnes-cinema-et-libre-echange-asymetrique.md", "Blum-Byrnes, cinéma et libre-échange asymétrique (01)"),
  W7("02-trois-etages-du-soft-power-et-lien-art-moderne.md", "Trois étages du soft power et lien Art moderne (02)"),
  W7("03-acue-cia-et-jean-monnet-construction-europeenne.md", "ACUE, CIA et Jean Monnet (03)"),
  W7(
    "04-ordoliberalisme-guerre-du-poulet-et-exception-culturelle.md",
    "Ordolibéralisme, guerre du poulet et exception culturelle (04)"
  ),
  W7("05-theses-contrariennes-et-invalidations.md", "Thèses contrariennes et invalidations (05)")
]
