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

export type Dossier06PageId =
  | "d6_entree"
  | "d6_s1"
  | "d6_s2"
  | "d6_s3"
  | "d6_s4"
  | "d6_s5"
  | "d6_a1"
  | "d6_a2"
  | "d6_a3"

export const DOSSIER06_NAV_ITEMS: ReadonlyArray<DossierNavItem> = [
  { id: "d6_entree", kind: "entry", code: "06", shortTitle: "Grande frise" },
  {
    id: "d6_s1",
    kind: "section",
    code: "I",
    dateLabel: "1870–1943",
    shortTitle: "Paris, un urinoir et le New Deal",
    question:
      "Comment l'art moderne et la future École de New York naissent-ils entre Paris, un urinoir de 1917 et les chèques de Roosevelt, avant même que la CIA existe ?"
  },
  {
    id: "d6_s3",
    kind: "section",
    code: "II",
    dateLabel: "1946–1967",
    shortTitle: "Le Congrès hostile et la CIA",
    question:
      "Pourquoi la CIA finance-t-elle en secret à l'étranger un art que le président Truman et le Congrès qualifient d'« élucubrations communistes » ?"
  },
  {
    id: "d6_s4",
    kind: "section",
    code: "III",
    dateLabel: "1950–1986",
    shortTitle: "La niche fiscale qui gonfle les cotes",
    question:
      "Comment un article du code des impôts de 1917 permet-il à un donateur américain d'obtenir en crédit d'impôt plus que ce qu'il a payé la toile ?"
  },
  {
    id: "d6_s5",
    kind: "section",
    code: "IV",
    dateLabel: "1973–2025",
    shortTitle: "La vente Scull et le prix-signal",
    question:
      "Pourquoi un galeriste retire-t-il une toile plutôt que de baisser son prix, et comment le top 0,1 % tire-t-il mécaniquement les enchères ?"
  },
  {
    id: "d6_s2",
    kind: "transversal",
    code: "T1",
    dateLabel: "Débats",
    shortTitle: "Ce qui est contesté",
    question:
      "Qu'est-ce qui cède devant les pièces dans les deux camps : le complot créateur de la CIA comme le mythe du génie sans État ?"
  },
  {
    id: "d6_a1",
    kind: "annex",
    code: "A1",
    shortTitle: "Thèses, Datalog et audit"
  },
  {
    id: "d6_a2",
    kind: "annex",
    code: "A2",
    shortTitle: "Bordereau et séries CSV"
  },
  {
    id: "d6_a3",
    kind: "annex",
    code: "A3",
    shortTitle: "Archives à ouvrir en salle"
  }
]

const W6 = (file: string, label: string): WorkfileLink => ({
  label,
  repoPath: `enquetes/06-art-moderne/analyses/${file}`
})

export const DOSSIER06_ENTRY: DossierEntrySpec = {
  code: "06",
  title: "Art moderne, État américain et fabrique du prix",
  question:
    "Comment un urinoir refusé en 1917, des peintres payés 23,60 dollars par semaine sous le New Deal et des toiles liquidées 50 dollars en surplus de guerre en 1948 finissent-ils par s'arracher des dizaines de millions ? L'État américain a-t-il fabriqué l'art moderne, et pourquoi ce qui est cher finit-il par produire de la valeur ?",
  answer:
    "Non, la CIA n'a pas inventé l'art moderne : le marché des galeries naît à Paris, Marcel Duchamp renverse le critère artisanal en 1917, et Peggy Guggenheim lance Jackson Pollock en 1943, quatre ans avant la création de la CIA. Mais l'État américain a joué un rôle massif sur trois étages disjoints : le salariat civil du New Deal (35 millions de dollars), le contournement clandestin d'un Congrès hostile via le MoMA et le Congrès pour la liberté de la culture (1950–1967), et surtout la déduction fiscale à la valeur de marché (IRC § 170). Une fois le critère artisanal disparu, le prix cesse de refléter la valeur : soutenu par les galeries, les musées et les revenus du top 0,1 %, il en devient la preuve.",
  contested: [
    {
      label: "Complot CIA créateur (TH-01)",
      statement:
        "affirme que l'État américain aurait inventé l'art moderne comme arme psychologique ; Duchamp (1917) et Pollock chez Guggenheim (1943) précèdent la CIA (1947), et le Congrès liquide l'art moderne comme surplus en 1948.",
      sourceIds: ["ART-001", "ART-005", "ART-006"]
    },
    {
      label: "Thèse contrarienne du génie sans État (TH-02)",
      statement:
        "attribue le triomphe de New York au seul marché libre ; la WPA-FAP a salarié 5 300 artistes (35 millions de dollars), le rapport Katzenbach confirme les fonds secrets de 1950–1967 et l'IRC § 170 subventionne les dons depuis 1917.",
      sourceIds: ["ART-003", "ART-011", "ART-016"]
    },
    {
      label: "Thèse contrarienne du pur bluff social (TH-04)",
      statement:
        "réduit toute cote élevée à un canular snob ; la valeur durable naît du couplage entre rareté marchande, validation muséale et concentration du top 0,1 % (+15 % par point de part de revenu).",
      sourceIds: ["ART-018", "ART-020", "ART-021"]
    }
  ],
  proofStatus: "provisoire",
  proofDetail:
    "Vingt-quatre pièces sont fichées (21 lues, 9 PDF miroirs locaux archivés en Git LFS, 3 fonds localisés) et testées en CUE v2 + Datalog. Restent à ouvrir sur place les 786 boîtes MoMA ICIP (ART-022), les 674 boîtes CCF/Farfield à Chicago (ART-023) et les séries fiscales NARA RG 56 (ART-024).",
  firstSectionId: "d6_s1",
  firstSectionLabel: "Ouvrir l'Acte I : Paris, un urinoir et le New Deal",
  updatedLabel: "Mis à jour déc. 2026"
}

export const DOSSIER06_TIMELINE: DossierTimelineSpec = {
  spanLabel: "1870–2025",
  storyIn30s: [
    {
      period: "1870–1943",
      text: "Tout commence avant la CIA : le marché des galeries naît à Paris, Duchamp signe un urinoir en 1917, et le New Deal de Roosevelt paie Jackson Pollock 23,60 dollars par semaine pendant huit ans."
    },
    {
      period: "1947–1949",
      text: "L'État officiel américain déteste l'art moderne. Truman moque des « gribouillages », le Congrès crie au complot communiste et vend 117 toiles fédérales comme surplus de guerre pour 5 544 dollars."
    },
    {
      period: "1950–1967",
      text: "Bloqué par les élus, l'establishment passe par la porte de derrière : le MoMA expose Pollock dans huit capitales européennes avec l'argent Rockefeller, pendant que la CIA finance en secret le Congrès pour la liberté de la culture."
    },
    {
      period: "1917–2025",
      text: "Le levier le plus puissant survit à la CIA : le fisc américain rembourse en déductions d'impôt les dons de toiles réévaluées. En 1973, la vente Scull fait × 94 sur un Rauschenberg ; le prix devient le principal signal de valeur."
    }
  ],
  stripTitle: "Quatre bascules d'un siècle : du salaire fédéral à l'actif spéculatif",
  stripSubtitle:
    "Indice synthétique d'institutionnalisation et de valorisation américaine (base 100 = plein régime marché-musée-fisc après 1973), avec le contrepoint parisien détaché à droite.",
  stripUnit: "Repère chronologique · cliquer un jalon pour ouvrir l'acte",
  stripPoints: [
    { year: "1917", label: "Fountain", value: 18, targetId: "d6_s1" },
    { year: "1935", label: "WPA (35 M$)", value: 42, targetId: "d6_s1" },
    { year: "1948", label: "Surplus 5 544 $", value: 12, targetId: "d6_s3", alert: true },
    { year: "1958", label: "MoMA Europe", value: 68, targetId: "d6_s3" },
    { year: "1969", label: "IRC § 170(e)", value: 78, targetId: "d6_s4" },
    { year: "1973", label: "Vente Scull", value: 96, targetId: "d6_s5", alert: true }
  ],
  stripSegments: [
    {
      label: "1. Avant la CIA",
      points: [
        { year: "1917", label: "Fountain & § 170", value: 18, targetId: "d6_s1" },
        { year: "1935", label: "WPA-FAP", value: 42, targetId: "d6_s1" },
        { year: "1943", label: "Guggenheim", value: 52, targetId: "d6_s1" }
      ],
      gapAfterLabel: "1947 · Guerre froide"
    },
    {
      label: "2. Fracture US & MoMA/CIA",
      points: [
        { year: "1948", label: "Surplus 5 544 $", value: 12, targetId: "d6_s3", alert: true },
        { year: "1952", label: "MoMA 625 k$", value: 56, targetId: "d6_s3" },
        { year: "1959", label: "8 capitales", value: 68, targetId: "d6_s3" }
      ],
      gapAfterLabel: "1967 · Fin fonds CIA"
    },
    {
      label: "3. Fisc & prix-signal",
      points: [
        { year: "1969", label: "Réforme § 170", value: 78, targetId: "d6_s4" },
        { year: "1973", label: "Vente Scull", value: 96, targetId: "d6_s5", alert: true },
        { year: "2011", label: "Top 0,1 % +15 %", value: 100, targetId: "d6_s5" }
      ]
    }
  ],
  stripCounterpart: {
    year: "1870–1925",
    label: "Paris",
    detail: "Marchand-critique avant NY",
    value: 60,
    targetId: "d6_s1"
  },
  episodes: [
    {
      id: "d6_s1",
      startYear: 1870,
      endYear: 1943,
      dateLabel: "1870–1943",
      code: "I",
      title: "Paris, un urinoir et le New Deal",
      question:
        "Comment la future École de New York naît-elle entre un urinoir de 1917, les chèques de Roosevelt et le salon de Peggy Guggenheim, avant même que la CIA existe ?",
      summary:
        "Le marché moderne des galeries naît à Paris, Duchamp détrône le savoir-faire manuel en mai 1917, le New Deal salarie 5 300 artistes entre 1935 et 1943, et Peggy Guggenheim met Pollock sous contrat en juillet 1943.",
      whatChanges:
        "Deux mythes tombent d'un coup : la rupture esthétique précède de trente ans la création de la CIA (septembre 1947), et la future avant-garde new-yorkaise a été nourrie pendant huit ans par un programme fédéral civil de 35 millions de dollars.",
      triggersNext:
        "En 1945, New York dispose d'ateliers, d'exilés européens et d'une génération professionnalisée. Mais quand Washington tente d'exporter ces toiles en 1946, le Congrès explose.",
      quote:
        "Whether Mr. Mutt with his own hands made the fountain or not has no importance. He CHOSE it.",
      quoteSourceId: "ART-001",
      quoteCote: "The Blind Man, n° 2, New York, mai 1917, p. 5",
      quoteKind: "archive",
      depthLabel: "4 pièces lues · 3 PDF miroirs · 1 graphique",
      contestedTargetId: "d6_s2",
      contestedTag: "Récit confronté"
    },
    {
      id: "d6_s3",
      startYear: 1946,
      endYear: 1967,
      dateLabel: "1946–1967",
      code: "II",
      title: "Le Congrès hostile et la CIA",
      question:
        "Pourquoi la CIA finance-t-elle en secret à l'étranger un art que le président Truman et le Congrès qualifient d'« élucubrations communistes » ?",
      summary:
        "En 1947, le Département d'État doit rappeler son exposition moderniste et liquider 117 tableaux en surplus pour 5 544 dollars. Bloqué au Congrès, le camp internationaliste passe par le MoMA et par la CIA (laisse longue) jusqu'au scandale de 1967.",
      whatChanges:
        "L'État américain apparaît profondément divisé : le Congrès combat le modernisme tandis que d'anciens responsables du MoMA entrés à la CIA (Tom Braden) et le programme international du MoMA (625 000 dollars Rockefeller) l'exportent en Europe face au réalisme socialiste soviétique.",
      triggersNext:
        "En mars 1967, Lyndon Johnson interdit tout financement secret de la CIA vers des organisations culturelles. Pourtant les prix de l'art moderne continuent d'exploser : le moteur le plus durable était ailleurs.",
      quote:
        "All these isms are of foreign origin, and truly should have no place in American art.",
      quoteSourceId: "ART-006",
      quoteCote: "George A. Dondero, Congressional Record, 16 août 1949",
      quoteKind: "archive",
      depthLabel: "11 pièces lues · 3 PDF miroirs · 1 graphique · 1 rectification",
      contestedTargetId: "d6_s2",
      contestedTag: "Récit confronté"
    },
    {
      id: "d6_s4",
      startYear: 1950,
      endYear: 1986,
      dateLabel: "1950–1986",
      code: "III",
      title: "La niche fiscale qui gonfle les cotes",
      question:
        "Comment un article du code des impôts de 1917 permet-il à un donateur américain de déduire la valeur réévaluée d'une toile sans payer d'impôt sur la plus-value ?",
      summary:
        "Depuis le Revenue Act de 1917 (IRC § 170), donner une œuvre à un musée américain ouvre droit à une déduction à sa juste valeur de marché du jour. Avec un impôt marginal de 70 % à 91 % dans les années 1950–1960, faire monter une cote devient fiscalement rentable.",
      whatChanges:
        "Le code fiscal aligne l'intérêt financier des collectionneurs, des galeries et des musées, tout en créant en 1969 une asymétrie brutale : le collectionneur déduit la valeur de marché, mais l'artiste vivant qui donne sa propre toile ne déduit que le prix de la toile et des tubes de peinture.",
      triggersNext:
        "Les musées américains se remplissent grâce à la dépense fiscale, créant une rareté certifiée. Quatre ans après la réforme de 1969, la vente Scull déclenche la financiarisation publique des artistes vivants.",
      quote:
        "In 1938 the House of Representatives passed an amendment which would have limited the charitable deduction to the donor's cost or fair market value, whichever was lower. The Senate Finance Committee rejected the House amendment.",
      quoteSourceId: "ART-016",
      quoteCote: "Fordham Law Review, vol. 28, 1959 (sur P.L. 65-50, 1917)",
      quoteKind: "statute",
      depthLabel: "2 pièces (1 lue, 1 localisée) · 1 PDF miroir · 1 graphique",
      contestedTargetId: "d6_s2",
      contestedTag: "Récit confronté"
    },
    {
      id: "d6_s5",
      startYear: 1973,
      endYear: 2025,
      dateLabel: "1973–2025",
      code: "IV",
      title: "La vente Scull et le prix-signal",
      question:
        "Pourquoi un galeriste retire-t-il une toile plutôt que de baisser son prix, et comment le top 0,1 % tire-t-il mécaniquement les enchères de +15 % ?",
      summary:
        "Le 18 octobre 1973, un magnat des taxis vend 50 toiles contemporaines pour 2,2 millions de dollars : un Rauschenberg acheté 900 dollars part à 85 000 dollars. Sans critère technique objectif, le prix élevé devient la preuve sociale de la valeur.",
      whatChanges:
        "Quatre rouages s'emboîtent : incertitude radicale sur la qualité (Karpik), tabou absolu sur la baisse des prix en galerie (Velthuis), double filtrage économique et culturel couplé aux musées (Bourdieu, Moulin), et afflux de liquidités du top 0,1 % (+15 % de hausse des prix de l'art par point de revenu capté).",
      triggersNext:
        "L'enquête débouche sur trois cartons américains précis à ouvrir sur place (MoMA, Chicago, NARA) et sur l'audit formel CUE + Datalog de ses six thèses.",
      quote:
        "I've been working my ass off for you to make that profit.",
      quoteSourceId: "ART-017",
      quoteCote: "Robert Rauschenberg à Robert Scull, Sotheby Parke Bernet, 18 oct. 1973",
      quoteKind: "archive",
      depthLabel: "5 pièces lues · 1 PDF miroir · 1 graphique · économétrie AER",
      contestedTargetId: "d6_s2",
      contestedTag: "Récit confronté"
    }
  ],
  transversals: [
    {
      id: "d6_s2",
      kind: "confrontation",
      kicker: "Banc de confrontation",
      title: "Ce qui est contesté",
      summary:
        "Quatre thèses opposées passées au banc des pièces : complot CIA maximaliste, thèse contrarienne du génie sans État, instrumentalisme MoMA/CCF et thèse contrarienne du pur bluff social.",
      sourceIds: ["ART-003", "ART-005", "ART-011", "ART-018"]
    },
    {
      id: "d6_a1",
      kind: "balance",
      kicker: "Audit CUE v2 + Datalog",
      title: "Six thèses, dix affirmations et invalidations formelles",
      summary:
        "Deux anachronismes causaux et deux contradictions d'alliance dérivés mécaniquement sur TH-01, une chambre d'écho sur TH-04, et un claim faible honnêtement signalé sur CL-08.",
      sourceIds: ["ART-001", "ART-006", "ART-010", "ART-021"]
    }
  ],
  annexes: [
    {
      id: "d6_a1",
      kind: "annex",
      kicker: "A1",
      title: "Thèses, Datalog et audit",
      summary: "Six thèses confrontées, dix affirmations vérifiées et moteur CUE + Datalog."
    },
    {
      id: "d6_a2",
      kind: "annex",
      kicker: "A2",
      title: "Bordereau et séries CSV",
      summary: "Les 24 pièces (9 PDF miroirs LFS) filtrables par statut et les 2 séries CSV."
    },
    {
      id: "d6_a3",
      kind: "annex",
      kicker: "A3",
      title: "Archives à ouvrir en salle",
      summary: "MoMA ICIP (786 boîtes), Chicago IACF (674 boîtes) et IRS / NARA RG 56."
    }
  ]
}

export const D6_CIA_CALLOUT: EpisodeCalloutSpec = {
  kicker: "Rectification documentaire",
  title: "La CIA n'est pas entrée par triomphalisme, mais par contournement du Congrès",
  text:
    "Le récit viral imagine un appareil d'État américain unifié fabriquant Pollock dans l'ombre. Les archives montrent l'inverse : en 1947–1949, l'État officiel (Harry Truman, le représentant John Taber, George Dondero) rejette l'art moderne avec violence et liquide 117 tableaux fédéraux comme surplus de guerre pour 5 544 dollars. C'est précisément cet échec parlementaire qui pousse le camp internationaliste — anciens du MoMA entrés à la CIA comme Tom Braden, mécènes Rockefeller et Congrès pour la liberté de la culture — à recourir à la « laisse longue » hors de tout vote du Congrès.",
  sourceIds: ["ART-005", "ART-006", "ART-010", "ART-014"]
}

export const D6_ACT2_SUBLINKS: ReadonlyArray<EpisodeSubLink> = [
  {
    label: "Dossier 07 : l'architecture transatlantique d'après-guerre",
    targetId: "transatlantique/clandestin",
    detail: "Cinéma, Mouvement européen et art moderne : les trois étages du même dispositif"
  },
  {
    label: "Acte III : le levier qui survit à la CIA (IRC § 170)",
    targetId: "d6_s4",
    detail: "Comment la déduction fiscale à la valeur de marché aligne collectionneurs et musées dès 1917"
  },
  {
    label: "Banc de confrontation (T1)",
    targetId: "d6_s2",
    detail: "Complot CIA contre thèse contrarienne du génie sans État : ce qui tient et ce qui cède"
  },
  {
    label: "Audit formel CUE + Datalog (A1)",
    targetId: "d6_a1",
    detail: "Les 2 anachronismes et 2 contradictions d'alliance dérivés mécaniquement sur TH-01"
  },
  {
    label: "Plan de tir en salle (A3)",
    targetId: "d6_a3",
    detail: "Les 786 boîtes MoMA ICIP et 674 boîtes CCF à Chicago pour mesurer la part exacte des arts plastiques"
  }
]

/** Passerelle inter-dossiers affichée dès l'entrée du Dossier 06. */
export const D6_ENTRY_BRIDGE: DossierBridgeSpec = {
  kicker: "Mise en contexte · Dossier 07",
  title: "L'art moderne dans l'architecture transatlantique",
  text:
    "Ce dossier instruit en gros plan un seul étage d'un dispositif plus vaste. La promotion de l'expressionnisme abstrait par le MoMA et le Congrès pour la liberté de la culture, financé par la CIA de 1950 à 1967, constitue le volet « élites artistiques » de l'architecture transatlantique d'après-guerre instruite dans le Dossier 07 : accords Blum-Byrnes et cinéma (1946), Plan Marshall et garantie des médias (1948), diplomatie publique Smith-Mundt (1948) et financement secret du Mouvement européen par l'ACUE (1949–1960).",
  links: [
    {
      label: "Dossier 07 · Architecture transatlantique",
      targetId: "transatlantique",
      detail: "Le cadre d'ensemble : trois étages commercial, public et clandestin (1940–1993)"
    },
    {
      label: "Dossier 07 · L'étage clandestin",
      targetId: "transatlantique/clandestin",
      detail: "NSC 10/2, Thomas Braden du MoMA à l'ACUE puis à la CIA, directive de 1967"
    }
  ],
  sourceIds: ["TRN-006", "TRN-011", "TRN-019"]
}

/** Passerelle inter-dossiers affichée en tête de l'Acte II (d6_s3). */
export const D6_ACT2_BRIDGE: DossierBridgeSpec = {
  kicker: "Lien avec le Dossier 07",
  title: "Le volet élites artistiques d'un dispositif à trois étages",
  text:
    "La CIA ne finance pas l'art moderne isolément. Le même cadre juridique (directive NSC 10/2 du 18 juin 1948), le même homme (Tom Braden, passé du MoMA à l'American Committee on United Europe puis à la division des organisations internationales de la CIA) et la même directive d'arrêt (29 mars 1967) relient les tournées du MoMA au financement secret du Mouvement européen et à la diplomatie commerciale du cinéma, instruits dans le Dossier 07.",
  links: [
    {
      label: "Dossier 07 · Les trois étages du soft power",
      targetId: "transatlantique/clandestin",
      detail: "Smith-Mundt, Plan Marshall, NSC 10/2 et la passerelle Braden"
    },
    {
      label: "Dossier 07 · ACUE, CIA et Jean Monnet",
      targetId: "transatlantique/acue-monnet",
      detail: "Plus de 3 millions de dollars versés au Mouvement européen (1949–1960)"
    }
  ],
  sourceIds: ["TRN-006", "TRN-012", "TRN-019"]
}

export interface Dossier06SectionSpec {
  readonly id: Dossier06PageId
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

export const D6_SECTION_1: Dossier06SectionSpec = {
  id: "d6_s1",
  code: "I",
  dateLabel: "1870–1943",
  title: "Paris, un urinoir et le New Deal",
  question:
    "Comment la future École de New York naît-elle entre Paris, un urinoir de 1917 et les chèques de Roosevelt, avant même que la CIA existe ?",
  answer:
    "Trente ans avant la création de la CIA (septembre 1947), le marché moderne des galeries s'invente à Paris, Marcel Duchamp fait basculer la valeur du savoir-faire manuel vers le choix conceptuel, le New Deal salarie 5 300 artistes américains pour 35 millions de dollars, et Peggy Guggenheim met Jackson Pollock sous contrat en juillet 1943.",
  contestedTargetId: "d6_s2",
  contestedTag: "Récit confronté",
  fiveSteps: {
    problem: [
      "Quiconque affirme que « l'État américain a inventé l'art moderne pour la guerre froide » se heurte d'abord à un mur de dates. Bien avant 1945, la double rupture qui fonde l'art moderne — rupture de marché et rupture esthétique — est déjà accomplie en Europe. Dès la fin du XIXe siècle à Paris, des marchands comme Paul Durand-Ruel achètent des ateliers entiers d'impressionnistes, organisent des expositions personnelles et s'appuient sur la critique pour contourner le Salon officiel : c'est le système marchand-critique étudié par Harrison et Cynthia White (1965), dont l'économétrie de Léa Saint-Raymond (2019) montre qu'il coexiste longtemps avec l'Académie avant de l'emporter après la Grande Guerre.",
      "Sur le plan esthétique, le séisme qui rend possible toute l'économie contemporaine de la valeur a lieu à New York en avril–mai 1917 — sous l'impulsion d'un Français. Quand Marcel Duchamp soumet un urinoir industriel signé « R. Mutt » au Salon des Indépendants, puis publie sa défense dans The Blind Man n° 2, il coupe le lien séculaire entre la valeur d'une œuvre et les heures de virtuosité manuelle. La CIA ne sera créée que trente ans et quatre mois plus tard.",
      "Reste pourtant une question concrète : comment des peintres américains désargentés des années 1930 — Jackson Pollock, Mark Rothko, Willem de Kooning, Arshile Gorky, Lee Krasner — survivent-ils assez longtemps pendant la Grande Dépression pour fonder l'École de New York ? Non par le seul miracle du marché privé, mais par un employeur massif et inattendu : l'État fédéral de Franklin Roosevelt."
    ],
    mechanismExample: {
      title: "Suivons Jackson Pollock entre août 1935 et novembre 1943",
      intro:
        "Le dossier administratif de Pollock, reconstitué au MoMA par Francis V. O'Connor (1967), montre comment financement public civil et relais privé se succèdent sans rien devoir à la guerre froide :",
      steps: [
        "Au printemps 1935, à 23 ans, Pollock n'a ni fortune ni galerie. Après quelques mois sur un programme municipal d'urgence de New York, il est transféré le 1er août 1935 au tout nouveau Federal Art Project de la Works Progress Administration (WPA-FAP), formalisé à l'échelle fédérale le 29 août.",
        "Il reçoit un salaire public régulier : 103,40 dollars par mois au départ, puis 95,44 dollars toutes les quatre semaines (environ 23,60 dollars par semaine). En échange, il remet périodiquement une toile destinée aux bâtiments publics — écoles, hôpitaux, bibliothèques.",
        "Sur huit ans (1935–1943), l'État fédéral lui verse environ 7 800 dollars de salaires cumulés. À l'échelle du pays, le programme emploie jusqu'à 5 300 artistes à son pic de fin 1936 et coûte environ 35 millions de dollars : Rothko, de Kooning, Gorky, Krasner et Guston sont payés au même guichet.",
        "L'État ne commande pas d'abstraction (la WPA préfère les scènes sociales figuratives), mais il fabrique le temps libre, le statut professionnel et le réseau d'ateliers new-yorkais où la génération mûrit au contact des avant-gardes européennes exilées par le nazisme (Mondrian, Duchamp, Breton, Ernst).",
        "Au printemps 1943, lorsque la WPA ferme pour l'effort de guerre, deux exilés européens — Piet Mondrian et Marcel Duchamp — remarquent une toile de Pollock et poussent la mécène Peggy Guggenheim à le prendre sous contrat. En juillet 1943, elle lui verse 150 dollars par mois, lui commande Mural et ouvre sa première exposition personnelle en novembre 1943."
      ],
      takeaway:
        "Bien avant 1947, l'État fédéral du New Deal a payé l'incubation matérielle de la future École de New York, et la percée marchande de Pollock s'est enclenchée en 1943 par le croisement des exilés européens et du mécénat privé."
    },
    tippingPoint: [
      "Ce premier acte ferme simultanément deux impasses. D'un côté, la chronologie rend mécaniquement impossible la fable d'un art moderne « inventé par la CIA » : l'urinoir de 1917, l'atelier WPA de 1935 et le contrat Guggenheim de juillet 1943 précèdent tous le National Security Act du 26 juillet 1947. L'audit Datalog du dossier en déduit deux anachronismes causaux formels contre la thèse complotiste maximale (TH-01).",
      "De l'autre, les fiches de paie de la WPA réfutent la thèse contrarienne d'un triomphe dû au « seul marché libre sans État » (TH-02). Pendant huit années décisives de crise économique, le Trésor fédéral a littéralement nourri et professionnalisé la cohorte qui allait conquérir New York puis l'Europe.",
      "Mais en juin 1943, la WPA disparaît. Dès que la Seconde Guerre mondiale s'achève et que la guerre froide commence, la question bascule : que va faire Washington de cette avant-garde désormais prête à conquérir le monde ?"
    ],
    bridgeToNext: {
      text:
        "En 1946, le Département d'État tente de présenter officiellement ces peintres modernistes américains à l'étranger. La réaction de la Maison-Blanche et du Congrès va être d'une violence inattendue — et déclencher l'épisode clandestin de la CIA.",
      targetId: "d6_s3",
      targetLabel: "Ouvrir l'Acte II : le Congrès hostile et la CIA (1946–1967)"
    }
  },
  blocks: [
    {
      contextBefore:
        "En avril 1917, la Society of Independent Artists de New York écarte l'urinoir signé « R. Mutt ». Le mois suivant, Marcel Duchamp, Beatrice Wood et Henri-Pierre Roché publient dans The Blind Man n° 2 le texte qui acte la rupture conceptuelle de l'art moderne.",
      pieceHeading: "The Blind Man n° 2 · « The Richard Mutt Case »",
      sourceId: "ART-001",
      cote: "The Blind Man, n° 2, New York, mai 1917, p. 5",
      folio: "p. 5 (PDF miroir local archivé)",
      date: "Mai 1917",
      quoteKind: "archive",
      pieceSays:
        "Whether Mr. Mutt with his own hands made the fountain or not has no importance. He CHOSE it. He took an ordinary article of life, placed it so that its useful significance disappeared under the new title and point of view—created a new thought for that object.",
      pieceContext:
        "Trente ans avant la création de la CIA, la valeur cesse d'être indexée sur la prouesse manuelle pour basculer vers le geste, le cadre institutionnel et le discours critique.",
      conclusion:
        "La rupture conceptuelle qui fonde l'art moderne et l'incertitude radicale sur la qualité est attestée dès mai 1917.",
      cannotDraw:
        "Ce manifeste d'avant-garde n'explique pas à lui seul comment ce principe deviendra un marché à milliards un demi-siècle plus tard."
    },
    {
      contextBefore:
        "Pour la rétrospective Pollock de 1967 au MoMA, l'historien Francis V. O'Connor dépouille les dossiers fédéraux du Federal Art Project. Ses chiffres chiffrés détruisent le mythe d'artistes parvenus à maturité hors de toute aide publique.",
      pieceHeading: "Dossier WPA-FAP de Jackson Pollock (MoMA / O'Connor 1967)",
      sourceId: "ART-003",
      cote: "F. V. O'Connor, Jackson Pollock, MoMA, 1967 ; R. D. McKinzie, 1975, p. 126",
      folio: "Chronologie 1935 & bilan 35 M$ (PDF miroir local)",
      date: "1935–1943",
      quoteKind: "archive",
      pieceSays:
        "On August 1 Pollock signed up with the newly created Federal Art Project of the Works Progress Administration (WPA). He joined the easel division at an initial salary of $103.40 per month, which was changed to $95.44 per four-week fiscal period. [...] his total wages for the eight-year period amounted to about $7,800.",
      pieceContext:
        "Selon le bilan fédéral établi par Richard D. McKinzie (1975), l'ensemble du Federal Art Project mobilise environ 35 millions de dollars entre 1935 et 1943 et emploie jusqu'à 5 300 artistes à son pic de fin 1936.",
      conclusion:
        "L'État fédéral américain a financé l'infrastructure matérielle et salariale de la future École de New York douze ans avant la CIA.",
      cannotDraw:
        "La WPA-FAP ne commandait pas d'abstraction et répondait à une politique sociale de lutte contre le chômage, pas à une stratégie de guerre froide."
    },
    {
      contextBefore:
        "Dès la fermeture de la WPA en 1943, la galerie Art of This Century de Peggy Guggenheim assure le relais privé, directement conseillée par deux figures de l'avant-garde européenne réfugiées à New York.",
      pieceHeading: "National Gallery of Art · Contrat Peggy Guggenheim et Mural (1943)",
      sourceId: "ART-004",
      cote: "MoMA Pollock Chronology (1998) ; NGA Press Release (2 nov. 2017)",
      folio: "Juillet–novembre 1943",
      date: "1943",
      quoteKind: "archive",
      pieceSays:
        "After seeing the work, jurors Piet Mondrian and Marcel Duchamp urged Guggenheim to take note of the promising young painter. Guggenheim offered Pollock a contract with her gallery, including a solo exhibition in November of that year and a commission to execute a site-specific painting for the entry hall of her townhouse.",
      conclusion:
        "La consécration new-yorkaise de Pollock démarre en novembre 1943 sous impulsion européenne et mécénat privé, quatre ans avant le National Security Act.",
      cannotDraw:
        "Cette percée privée de 1943 n'exclut pas l'amplification internationale ultérieure par le MoMA et les réseaux de guerre froide dans les années 1950."
    }
  ],
  chartTitle: "New Deal (35 M$) et programmes d'après-guerre (1935–1967)",
  chartCaption:
    "Comparaison des financements documentés de l'art moderne américain (1935–1967) en millions de dollars courants (origine 0 stricte). La WPA-FAP civile (35 M$) représente plus de cinquante fois la dotation quinquennale du programme international du MoMA (0,625 M$) et plus de six mille fois le produit de la liquidation de 1948 (0,0055 M$).",
  chartSourceIds: ["ART-003", "ART-005", "ART-008", "ART-009"],
  gap: {
    text:
      "Le corpus ne dépouille pas encore les livres de comptes des galeries privées new-yorkaises (Betty Parsons, Sidney Janis, Leo Castelli) ni les archives de Clement Greenberg entre 1943 et 1973 ; la part respective du réseau privé et du socle public reste à affiner sur ces comptabilités.",
    sourceIds: ["ART-002", "ART-004"]
  },
  workfiles: [
    W6("01-anteriorite-europeenne-et-new-deal.md", "Antériorité européenne et New Deal (01)")
  ]
}

export const D6_SECTION_3: Dossier06SectionSpec = {
  id: "d6_s3",
  code: "II",
  dateLabel: "1946–1967",
  title: "Le Congrès hostile et la CIA",
  question:
    "Pourquoi la CIA finance-t-elle en secret à l'étranger un art que le président Truman et le Congrès qualifient d'« élucubrations communistes » ?",
  answer:
    "Parce que le gouvernement officiel américain rejette brutalement l'art moderne en 1947–1949 (rappel d'Advancing American Art et vente en surplus pour 5 544 dollars). Bloqué par le Congrès, le camp internationaliste contourne les élus par le MoMA (financé par les Rockefeller) et par la « laisse longue » clandestine de la CIA via le Congrès pour la liberté de la culture jusqu'en 1967.",
  contestedTargetId: "d6_s2",
  contestedTag: "Récit confronté",
  fiveSteps: {
    problem: [
      "Le paradoxe est au cœur de toute l'enquête : si la CIA a financé en sous-main une partie de la diplomatie culturelle occidentale dans les années 1950, ce n'est pas parce que Washington adorait l'art moderne, mais parce que Washington le détestait. En 1946, le Département d'État tente pourtant la voie officielle : le diplomate J. LeRoy Davidson achète 79 huiles et 38 aquarelles modernistes américaines (Georgia O'Keeffe, Ben Shahn, Stuart Davis, Yasuo Kuniyoshi) pour 49 000 dollars afin de montrer en Europe et en Amérique latine une Amérique libre et créative.",
      "À peine l'exposition Advancing American Art inaugurée au Metropolitan Museum puis envoyée à Prague et à La Havane, la presse Hearst et les élus conservateurs du Congrès déchaînent un scandale national. Le président Harry Truman écrit que ces toiles ne sont que « les élucubrations de paresseux à moitié cuits » et raille un art « œufs-au-bacon ». Le 16 août 1949, à la tribune de la Chambre des représentants, le député George A. Dondero compare cubisme, surréalisme et abstraction à des « termites » communistes venus saper la civilisation américaine.",
      "Pour l'aile internationaliste de l'establishment — banquiers, diplomates, fondations Rockefeller et dirigeants du Museum of Modern Art (MoMA) de New York —, la leçon est immédiate : aucun dollar voté publiquement par le Congrès ne pourra exporter la jeune peinture américaine face à la propagande culturelle soviétique. Il faudra passer hors du Congrès."
    ],
    mechanismExample: {
      title: "Suivons une toile liquidée 50 dollars en 1948, puis la tournée du MoMA de 1958",
      intro:
        "En dix ans à peine, la diplomatie artistique américaine passe du fiasco public au triomphe européen par relais privés et clandestins :",
      steps: [
        "En juin 1947, sous pression du président de la commission des crédits John Taber, le secrétaire d'État George C. Marshall ordonne le rappel immédiat d'Advancing American Art. L'année suivante, la War Assets Administration brade les 117 tableaux comme surplus de guerre — au même titre que des jeeps réformées — pour 5 544 dollars au total (une Georgia O'Keeffe part autour de 50 dollars).",
        "Presque au même moment, le National Security Act du 26 juillet 1947 crée la CIA, et les directives secrètes NSC 4-A (décembre 1947) puis NSC 10/2 (juin 1948) autorisent des opérations psychologiques et culturelles clandestines que Washington pourra nier de manière plausible.",
        "La passerelle entre musée et renseignement se joue à travers des hommes précis : Tom Braden quitte le poste de secrétaire exécutif du MoMA (1948–1949) pour diriger la division des organisations internationales de la CIA (1950–1954), qui finance le Congrès pour la liberté de la culture (CCF, fondé à Berlin en juin 1950, environ 1 million de dollars par an via des fondations-écrans comme la Farfield Foundation).",
        "En parallèle, Porter McCray passe des expositions du plan Marshall à Paris (1951) à la direction du Programme international du MoMA, doté en 1952 de 625 000 dollars sur cinq ans par le Rockefeller Brothers Fund. Le MoMA achète le pavillon américain de la Biennale de Venise et fait tourner en Europe Modern Art in the United States (1955–1956) puis The New American Painting (1958–1959) dans huit capitales européennes (Bâle, Milan, Madrid, Berlin, Amsterdam, Bruxelles, Paris, Londres).",
        "En mai 1959, le MoMA célèbre le retour triomphal de la tournée à New York : l'abstraction américaine est désormais présentée face au réalisme socialiste soviétique comme le manifeste visuel de la liberté individuelle. Le montage clandestin s'effondre huit ans plus tard, lorsque le New York Times (1966) et Ramparts (mars 1967) révèlent les fonds CIA, poussant le président Lyndon Johnson à interdire le 29 mars 1967 tout financement secret d'organisations culturelles (rapport Katzenbach)."
      ],
      takeaway:
        "La CIA n'a ni inventé le style ni acheté les toiles de Pollock ; comme le résume l'ancien officier Donald Jameson en 1995, elle a « reconnu la différence » et amplifié à l'étranger un mouvement déjà né, tandis que le MoMA et les Rockefeller assuraient l'infrastructure muséale que le Congrès refusait de payer."
    },
    tippingPoint: [
      "Cette séquence explique pourquoi les deux récits caricaturaux échouent. Face aux partisans du « complot CIA créateur » (TH-01), les faits sont têtus : l'État officiel était hostile, les artistes ignoraient généralement l'origine des fonds du CCF, et la demande de conservateurs européens (Willem Sandberg à Amsterdam, Alfred Barr au MoMA, galeristes parisiens) comptait autant que la guerre froide culturelle (Nancy Jachec, ART-015).",
      "Face aux formalistes du « pur génie sans État » (TH-02), les aveux de Tom Braden dans le Saturday Evening Post du 20 mai 1967 (« I'm Glad the CIA Is 'Immoral' », ART-010) et la directive présidentielle de Lyndon Johnson du 29 mars 1967 (ART-011) interdisent de nier le financement clandestin. En revanche, la part exacte des budgets Farfield/CCF consacrée aux arts plastiques face aux revues littéraires et à la musique reste ouverte tant que les 674 boîtes de Chicago (ART-023) et les 786 boîtes du MoMA (ART-022) n'ont pas été dépouillées.",
      "Surtout, un test chronologique simple remet la CIA à sa juste place : le robinet clandestin est coupé net le 29 mars 1967. Or c'est après 1967 que les prix de l'art moderne et contemporain américains s'envolent. Pourquoi ? Parce qu'un troisième levier fédéral, parfaitement légal et beaucoup plus puissant, tournait déjà à plein régime depuis 1917."
    ],
    bridgeToNext: {
      text:
        "Quand la CIA se retire en 1967, la machine à faire monter les cotes ne ralentit pas d'un millimètre. Elle repose sur un article méconnu du code des impôts américain : la section 170.",
      targetId: "d6_s4",
      targetLabel: "Ouvrir l'Acte III : la niche fiscale IRC § 170 (1917–1986)"
    }
  },
  blocks: [
    {
      contextBefore:
        "L'affaire Advancing American Art (1946–1948) apporte la preuve la plus concrète de l'hostilité de l'État officiel américain envers l'art moderne au début de la guerre froide.",
      pieceHeading: "Rappel et liquidation d'Advancing American Art (1947–1948)",
      sourceId: "ART-005",
      cote: "U.S. Dept. of State OICA ; War Assets Administration (1948) ; Emory / Southern Changes",
      folio: "vol. 12, n° 5",
      date: "1947–1948",
      quoteKind: "archive",
      pieceSays:
        "President Truman called the paintings \"merely the vaporings of halfbaked lazy people\"; [...] Secretary of State George Marshall recalled all the paintings in June 1947 [...] The 79, plus 38 watercolors separately purchased, were auctioned to tax-supported institutions. [...] The total purchase price, for oils and watercolors, was $5,544.",
      conclusion:
        "En 1947–1948, ni la Maison-Blanche ni le Congrès ne soutiennent l'art moderne américain : l'exécutif liquide la collection fédérale à 11 % de son prix d'achat.",
      cannotDraw:
        "Ce fiasco officiel ne signifie pas l'absence d'intervention américaine : il explique précisément le basculement vers des relais privés et clandestins."
    },
    {
      contextBefore:
        "Un an après la liquidation en surplus, le représentant républicain du Michigan George A. Dondero prononce à la Chambre un réquisitoire resté célèbre, reproduit intégralement au Congressional Record.",
      pieceHeading: "George A. Dondero · « Modern Art Shackled to Communism »",
      sourceId: "ART-006",
      cote: "Congressional Record, 81st Congress, 1st Session, House of Representatives",
      folio: "16 août 1949 (PDF miroir officiel GovInfo archivé)",
      date: "16 août 1949",
      quoteKind: "archive",
      pieceSays:
        "All these isms are of foreign origin, and truly should have no place in American art. [...] Art which does not portray our beautiful country in plain, simple terms that everyone can understand breeds dissatisfaction. It is therefore opposed to our government, and those who create and promote it are our enemies.",
      conclusion:
        "Une aile influente du Congrès assimile officiellement l'art moderne à un ennemi intérieur, rendant politiquement impossible tout financement culturel public ouvert.",
      cannotDraw:
        "La rhétorique de Dondero ne reflète pas l'ensemble des élites américaines, notamment l'aile internationaliste de la côte Est liée au MoMA."
    },
    {
      contextBefore:
        "Au terme de la tournée européenne financée par le programme international du MoMA (625 000 dollars du Rockefeller Brothers Fund en 1952), le musée publie un communiqué qui acte le basculement symbolique vers New York.",
      pieceHeading: "Communiqué du MoMA · The New American Painting (huit pays d'Europe)",
      sourceId: "ART-009",
      cote: "MoMA Press Release 326152 (26 mai 1959) ; MoMA Catalogue 1990",
      folio: "p. 1–2 (PDF miroir officiel MoMA archivé)",
      date: "26 mai 1959",
      quoteKind: "archive",
      pieceSays:
        "THE NEW AMERICAN PAINTING, an exhibition of 81 works by 17 Abstract Expressionist artists which has been touring Europe for the past year under the auspices of the International Council at The Museum of Modern Art, will open at the Museum on May 28.",
      conclusion:
        "Le MoMA a opéré comme le ministère privé officieux des Affaires culturelles des États-Unis en Europe entre 1952 et 1959.",
      cannotDraw:
        "Ce communiqué établit le rôle du MoMA et du financement Rockefeller, mais ne chiffre pas à lui seul d'éventuels cofinancements indirects du CCF (boîtes ART-022 à ouvrir)."
    },
    {
      contextBefore:
        "Après les révélations du New York Times (1966) et de Ramparts (mars 1967), la commission présidée par le sous-secrétaire d'État Nicholas Katzenbach remet ses recommandations à Lyndon Johnson, qui met officiellement fin au financement clandestin.",
      pieceHeading: "Rapport de la commission Katzenbach et directive Lyndon Johnson",
      sourceId: "ART-011",
      cote: "FRUS 1964–1968, vol. X, National Security Policy, docs. 199–200",
      folio: "29 mars 1967",
      date: "29 mars 1967",
      quoteKind: "statute",
      pieceSays:
        "No federal agency shall provide any covert financial assistance or support, direct or indirect, to any of the nation's educational or private voluntary organizations.",
      pieceContext:
        "Deux mois plus tard, le 20 mai 1967, Tom Braden confirme et défend publiquement le financement secret du CCF dans The Saturday Evening Post (ART-010, étage mémoire).",
      conclusion:
        "Les fonds clandestins de la CIA vers les organisations culturelles sont un fait d'État documenté, et leur arrêt officiel est daté au jour près du 29 mars 1967.",
      cannotDraw:
        "L'existence de ce flux vers le CCF ne dit pas quelle proportion exacte a financé des expositions d'expressionnisme abstrait par rapport aux revues, congrès et festivals musicaux."
    }
  ],
  chartTitle: "Quatre flux américains comparés (1935–1967)",
  chartCaption:
    "Échelle linéaire stricte (origine 0) comparant les quatre flux américains documentés entre 1935 et 1967. La liquidation officielle de 1948 (0,0055 M$) est quasiment invisible face aux 35 M$ du New Deal ; les flux CCF (~1 M$/an) et MoMA International Program (0,625 M$ sur 5 ans) restent très inférieurs au socle civil d'avant-guerre.",
  chartSourceIds: ["ART-003", "ART-005", "ART-008", "ART-009"],
  gap: {
    text:
      "Tant que les dossiers d'expositions du MoMA (ART-022, 786 boîtes) et la comptabilité de la Farfield Foundation à Chicago (ART-023, 674 boîtes) ne sont pas dépouillés en salle, la part exacte des fonds CIA allée aux arts plastiques américains reste une hypothèse ouverte (TH-03).",
    sourceIds: ["ART-022", "ART-023"]
  },
  workfiles: [
    W6("02-congres-hostile-cia-et-moma.md", "Congrès hostile, CIA et MoMA (02)")
  ]
}

export const D6_SECTION_4: Dossier06SectionSpec = {
  id: "d6_s4",
  code: "III",
  dateLabel: "1950–1986",
  title: "La niche fiscale qui gonfle les cotes",
  question:
    "Comment un article du code des impôts de 1917 permet-il à un donateur américain de déduire la valeur réévaluée d'une toile sans payer d'impôt sur la plus-value ?",
  answer:
    "Depuis le Revenue Act de 1917 (IRC § 170), un contribuable américain qui donne une œuvre à un musée déduit non son prix d'achat, mais la juste valeur de marché du jour, sans impôt sur la plus-value latente. Sous des taux marginaux de 70 % à 91 % dans les années 1950–1960, le fisc a subventionné durablement l'inflation des cotes — tout en excluant les artistes vivants de cet avantage en 1969.",
  contestedTargetId: "d6_s2",
  contestedTag: "Récit confronté",
  fiveSteps: {
    problem: [
      "Si la CIA cesse tout financement culturel clandestin en mars 1967, comment expliquer que les musées américains continuent de capter les collections majeures et que les prix de l'art moderne accélèrent encore dans les années 1960, 1970 et 1980 ? Pour le comprendre, il faut quitter les récits d'espionnage et ouvrir le code des impôts fédéral américain.",
      "Dès le War Revenue Act du 3 octobre 1917 (Public Law 65-50), le Congrès introduit la déduction des dons caritatifs sur l'impôt fédéral sur le revenu (future section 170 de l'Internal Revenue Code). Très vite, une règle décisive s'installe : lorsqu'un contribuable donne un bien qui a pris de la valeur — notamment un tableau — à un musée d'utilité publique, il peut déduire la juste valeur de marché (Fair Market Value) estimée au jour du don, sans jamais acquitter d'impôt sur la plus-value latente. En 1938, la Chambre des représentants tente bien de plafonner la déduction au prix d'achat initial ; la commission des Finances du Sénat rejette l'amendement.",
      "À première vue, la règle paraît anodine. Elle devient un accélérateur financier redoutable dès que le taux marginal supérieur de l'impôt fédéral sur le revenu américain grimpe à 91 % dans les années 1950 et reste autour de 70 % jusqu'en 1981."
    ],
    mechanismExample: {
      title: "Suivons un collectionneur taxé à 91 % en 1958, puis un artiste vivant après 1969",
      intro:
        "Un calcul élémentaire montre pourquoi le code fiscal américain transforme une hausse de cote en opération financière gagnante, même en donnant l'œuvre gratuitement :",
      steps: [
        "En 1951, un grand collectionneur achète une toile d'un jeune peintre américain pour 5 000 dollars. Quelques années plus tard, après des prêts à des expositions, des catalogues et des achats groupés soutenus par les galeries, la cote de l'artiste atteint 50 000 dollars.",
        "S'il revend le tableau en 1958, il paie l'impôt fédéral sur la plus-value de 45 000 dollars. S'il le donne à un musée américain reconnu (section 501(c)(3)), il ne paie zéro dollar d'impôt sur la plus-value et déduit 50 000 dollars de son revenu imposable.",
        "Au taux marginal supérieur de 91 % en vigueur dans les années 1950, cette déduction de 50 000 dollars réduit sa facture fiscale de 45 500 dollars — soit plus de neuf fois son investissement initial de 5 000 dollars. Même à 70 % (années 1970), l'économie d'impôt atteint 35 000 dollars (sept fois la mise), et encore 18 500 dollars aujourd'hui au taux fédéral de 37 %.",
        "En prime, le donateur obtient un siège au conseil d'administration (board) du musée, renforce la cote des œuvres du même artiste qu'il conserve chez lui, et transfère au contribuable américain le coût caché de la politique culturelle.",
        "En décembre 1969, le Tax Reform Act (IRC § 170(e)(1)(A)) ferme la brèche, mais uniquement pour les créateurs : désormais, un artiste vivant qui donne sa propre toile au musée ne peut déduire que le coût de ses matériaux (toile, châssis, peinture — quelques dizaines de dollars), alors que le collectionneur continue de déduire la pleine valeur de marché."
      ],
      takeaway:
        "Sans un seul agent secret, la section 170 aligne durablement les intérêts des collectionneurs, des marchands et des musées autour d'un objectif commun : faire monter la valeur estimée des œuvres."
    },
    tippingPoint: [
      "Le contrôle fiscal finit lui-même par confirmer l'ampleur des abus d'évaluation. Dès 1968, l'administration fiscale américaine (IRS) doit créer un comité spécialisé — l'Art Advisory Panel, composé de marchands, conservateurs et experts — chargé de vérifier si les œuvres données aux musées ne sont pas artificiellement surévaluées pour gonfler la déduction fiscale (ART-024).",
      "La réforme de 1969 laisse un déséquilibre structurel toujours en vigueur aujourd'hui : l'État américain subventionne par dépense fiscale l'accumulation patrimoniale des collectionneurs et l'enrichissement des musées privés (MoMA, Met, Whitney), bien plus que le revenu direct des artistes vivants. C'est ce mécanisme discret, beaucoup plus que la parenthèse de la CIA (1950–1967), qui installe la supériorité financière des musées américains dans la durée.",
      "Mais ce levier fiscal suppose une condition préalable : que les prix montent et que l'estimation de « juste valeur de marché » soit crédible. Comment une toile moderne atteint-elle une cote que tout le marché accepte comme indiscutable ? C'est ce qui bascule à New York en octobre 1973."
    ],
    bridgeToNext: {
      text:
        "Quatre ans après la réforme fiscale de 1969, une vente aux enchères chez Sotheby Parke Bernet fait entrer l'art d'artistes vivants dans l'ère de la spéculation de masse — et révèle le mécanisme social qui fait que ce qui est cher a de la valeur.",
      targetId: "d6_s5",
      targetLabel: "Ouvrir l'Acte IV : la vente Scull et le prix-signal (1973–2025)"
    }
  },
  blocks: [
    {
      contextBefore:
        "L'histoire législative de la section 170 montre que la déduction à la valeur de marché n'est pas un accident oublié : le Congrès a débattu explicitement de sa suppression dès 1938 et choisi de la maintenir.",
      pieceHeading: "Revenue Act de 1917 (P.L. 65-50) et histoire législative de l'IRC § 170",
      sourceId: "ART-016",
      cote: "P.L. 65-50 (3 oct. 1917) ; Fordham Law Review vol. 28 (1959) ; CRS R46178",
      folio: "p. 330 & p. 673 (PDF miroir P.L. 65-50 archivé)",
      date: "1917 / 1938 / 1969",
      quoteKind: "statute",
      pieceSays:
        "In 1938 the House of Representatives passed an amendment which would have limited the charitable deduction to the donor's cost or fair market value, whichever was lower. The Senate Finance Committee rejected the House amendment, stating that it would discourage charitable contributions.",
      pieceContext:
        "Le Tax Reform Act du 30 décembre 1969 ajoute la section 170(e)(1)(A), qui réduit au seul coût des matériaux la déduction des artistes donnant leurs propres œuvres, tout en préservant la Fair Market Value pour les collectionneurs donateurs.",
      conclusion:
        "L'État américain a délibérément maintenu une dépense fiscale qui récompense la réévaluation des œuvres données aux musées et favorise les collectionneurs par rapport aux artistes vivants.",
      cannotDraw:
        "La loi prouve l'incitation fiscale structurelle, mais le montant agrégé exact de la dépense fiscale attribuable à l'art moderne (1950–1986) reste à extraire des archives du Trésor (NARA RG 56, ART-024)."
    }
  ],
  chartTitle: "IRC § 170 : ce que rembourse le fisc pour un don au musée",
  chartCaption:
    "Simulation mécanique stricte d'après l'IRC § 170 et la réforme § 170(e)(1)(A) de 1969 (origine 0, en dollars). Pour un collectionneur, l'économie d'impôt atteint 45 500 $ au taux marginal de 91 % (années 1950), 35 000 $ à 70 % (années 1970) et 18 500 $ à 37 % (taux fédéral contemporain) — contre environ 185 $ seulement pour l'artiste vivant donnant la même toile après 1969 (déduction plafonnée aux matériaux, estimés ici à 500 $).",
  chartSourceIds: ["ART-016", "ART-024"],
  gap: {
    text:
      "Les procès-verbaux individuels de l'IRS Art Advisory Panel sont protégés par le secret fiscal (IRC § 6103), et les séries agrégées du Trésor américain (NARA RG 56, ART-024) restent à ouvrir sur place pour chiffrer la dépense fiscale exacte par mouvement artistique.",
    sourceIds: ["ART-024"]
  },
  workfiles: [
    W6("03-le-levier-fiscal-americain-section-170.md", "Le levier fiscal américain IRC § 170 (03)")
  ]
}

export const D6_SECTION_5: Dossier06SectionSpec = {
  id: "d6_s5",
  code: "IV",
  dateLabel: "1973–2025",
  title: "La vente Scull et le prix-signal",
  question:
    "Pourquoi un galeriste retire-t-il une toile plutôt que de baisser son prix, et comment le top 0,1 % tire-t-il mécaniquement les enchères ?",
  answer:
    "En l'absence de critère technique objectif, le prix cesse d'être la conséquence de la valeur pour en devenir le principal signal. Quatre rouages documentés verrouillent le système : l'incertitude radicale (Karpik), le tabou absolu sur la baisse des prix en galerie (Velthuis), le couplage musées-marché et la double distinction économique et culturelle (Bourdieu, Moulin), enfin la concentration des revenus du top 0,1 % (+15 % sur les prix de l'art par point de revenu capté).",
  contestedTargetId: "d6_s2",
  contestedTag: "Récit confronté",
  fiveSteps: {
    problem: [
      "Reste la seconde moitié de votre question — peut-être la plus fascinante : par quel mécanisme social et économique en arrive-t-on à un monde où « ce qui est cher a de la valeur » ? Dans la peinture académique du XIXe siècle, un acheteur profane pouvait encore raccrocher le prix à un travail visible : justesse anatomique, perspective, temps passé, rareté des pigments. Avec la rupture de Duchamp (1917) puis l'abstraction et l'art conceptuel, cette boussole artisanale disparaît.",
      "L'acheteur entre dans ce que le sociologue Lucien Karpik appelle une économie des singularités : chaque œuvre est unique, incommensurable, et sa qualité esthétique ne se mesure pas objectivement. Or, en situation d'incertitude radicale, les acteurs cherchent un raccourci crédible pour juger. Et le raccourci le plus visible, le plus immédiatement lisible par tous, c'est le prix lui-même.",
      "Ce mécanisme quitte le cercle étroit des amateurs pour entrer dans l'histoire financière le soir du 18 octobre 1973, chez Sotheby Parke Bernet à New York."
    ],
    mechanismExample: {
      title: "Suivons « Thaw » de Robert Rauschenberg (1958–1973), puis une galerie aujourd'hui",
      intro:
        "Deux scènes documentées — une enchère de 1973 et l'enquête de terrain d'Olav Velthuis dans les galeries de New York et d'Amsterdam (2003–2005) — rendent visible toute la mécanique du prix-signal :",
      steps: [
        "En 1958, Robert Scull, patron d'une flotte de taxis new-yorkais, achète Thaw de Robert Rauschenberg pour 900 dollars, puis Double White Map de Jasper Johns pour 10 000 dollars.",
        "Le 18 octobre 1973, Scull met 50 œuvres contemporaines aux enchères chez Sotheby Parke Bernet : la vente totalise 2,2 millions de dollars. Thaw s'envole à 85 000 dollars (× 94) et Double White Map à 240 000 dollars (× 24). À la sortie, devant les caméras, Rauschenberg bouscule Scull en lui reprochant de s'enrichir sur son travail. Scull lui réplique froidement qu'il vient de faire monter la cote de toutes ses prochaines toiles.",
        "Sur le marché primaire, Olav Velthuis observe la conséquence directe de ce régime : une grande galerie ne baisse pratiquement jamais publiquement le prix d'un artiste dont les œuvres ne se vendent pas. Elle préfère les retirer discrètement en réserve.",
        "Pourquoi ? Parce que pour un bien ordinaire, baisser le prix relance la demande ; pour un bien singulier et statutaire (effet Veblen), baisser le prix envoie un signal catastrophique sur la qualité et détruit instantanément la croyance qui soutenait toute la cote de l'artiste.",
        "Enfin, au niveau macroéconomique, William Goetzmann, Luc Renneboog et Christophe Spaenjers (American Economic Review, 2011) mesurent sur un siècle de données (1908–2005) ce qui se passe quand le sommet de la richesse s'enrichit : une hausse d'un point de pourcentage de la part du revenu national captée par le top 0,1 % s'accompagne en moyenne d'une hausse de 15 % des prix de l'art."
      ],
      takeaway:
        "Le prix élevé n'est pas un pur délire psychologique : il est produit par la rencontre entre un stock strictement limité d'œuvres certifiées par les musées, un rationnement rigide en galerie, un marqueur de double capital (économique et culturel, Bourdieu) et des liquidités concentrées tout en haut de la pyramide des revenus."
    },
    tippingPoint: [
      "Cette mécanique invalide la thèse contrarienne du « pur bluff social sans institution » (TH-04), que l'audit Datalog signale d'ailleurs comme une chambre d'écho mono-racine. Si n'importe quel objet vendu très cher suffisait à fabriquer une valeur durable, les bulles purement spéculatives d'artistes sans ancrage muséal ne s'effondreraient pas — or elles s'effondrent régulièrement sur le marché secondaire.",
      "Comme l'a démontré Raymonde Moulin (L'Artiste, l'institution et le marché, ART-020), la valeur durable au sommet exige le couplage entre deux arènes : la consécration non marchande des musées, curateurs et biennales (qui garantit la rareté historique) et la mise en scène financière des galeries et des maisons de ventes (qui transforme cette rareté en actif collatéralisable).",
      "La boucle de l'enquête est alors refermée : l'art moderne n'est pas une fabrication clandestine de la CIA, mais New York a réuni, à une échelle sans précédent, l'incubation du New Deal, la diplomatie du MoMA, la subvention fiscale permanente de la section 170, le prestige muséal et la concentration des grandes fortunes américaines puis mondiales."
    ],
    bridgeToNext: {
      text:
        "Pour tester toutes les interprétations face à face — complot CIA, génie sans État, instrumentalisme et pur bluff — ouvrez le banc de confrontation transversal et l'audit formel CUE + Datalog.",
      targetId: "d6_s2",
      targetLabel: "Ouvrir le Banc de confrontation (T1)"
    }
  },
  blocks: [
    {
      contextBefore:
        "La vente Robert et Ethel Scull du 18 octobre 1973 chez Sotheby Parke Bernet marque l'acte de naissance médiatique de l'art d'artistes vivants comme actif spéculatif à haut rendement.",
      pieceHeading: "Vente Robert et Ethel Scull · Sotheby Parke Bernet (18 oct. 1973)",
      sourceId: "ART-017",
      cote: "Sotheby Parke Bernet, New York, 18 oct. 1973 ; film America's Pop Collector (1974)",
      folio: "50 lots · 2,24 millions de dollars",
      date: "18 octobre 1973",
      quoteKind: "archive",
      pieceSays:
        "I've been working my ass off for you to make that profit.",
      pieceContext:
        "Thaw (1958) de Rauschenberg passe de 900 $ à 85 000 $ (× 94) et Double White Map de Jasper Johns de 10 000 $ à 240 000 $ (× 24), six ans après l'arrêt officiel des fonds CIA (1967).",
      conclusion:
        "La financiarisation spectaculaire de l'art contemporain américain s'accélère après le retrait de la CIA, portée par le marché secondaire new-yorkais et la visibilité médiatique des records.",
      cannotDraw:
        "Un record aux enchères montre la spéculation au sommet, mais ne reflète pas le revenu médian des artistes contemporains."
    },
    {
      contextBefore:
        "Sur le marché primaire, l'enquête ethnographique d'Olav Velthuis dans les galeries de New York et d'Amsterdam explique pourquoi le prix élevé fonctionne comme une preuve sociale de qualité.",
      pieceHeading: "Olav Velthuis · « Symbolic meanings of prices » (Theory and Society, 2003)",
      sourceId: "ART-021",
      cote: "Theory and Society, vol. 32, 2003 ; Talking Prices, Princeton UP, 2005",
      folio: "p. 181–215 (PDF miroir local archivé)",
      date: "2003 / 2005",
      quoteKind: "archive",
      pieceSays:
        "Dealers are reluctant to decrease prices even when demand is slack, because a price decrease is interpreted as a signal of declining artistic quality and undermines the confidence of existing collectors.",
      pieceContext:
        "Note d'audit Datalog : l'affirmation CL-08 sur ce tabou repose sur l'enquête ethnographique publiée (étage interprétation), en l'absence de livres de ventes primaires ouverts dans notre corpus — ce que le moteur signale explicitement.",
      conclusion:
        "En incertitude radicale sur la qualité, l'asymétrie des prix à la baisse protège la croyance collective et installe le prix comme signal de valeur.",
      cannotDraw:
        "Ce tabou protège le marché primaire des galeries, mais n'empêche pas des chutes brutales lors des reventes aux enchères."
    },
    {
      contextBefore:
        "À l'échelle d'un siècle entier, l'étude économétrique de Goetzmann, Renneboog et Spaenjers dans l'American Economic Review (2011) relie directement l'envolée des prix de l'art à la dynamique des très hauts revenus.",
      pieceHeading: "Goetzmann, Renneboog & Spaenjers · « Art and Money » (AER, 2011)",
      sourceId: "ART-018",
      cote: "American Economic Review, Papers & Proceedings, vol. 101(3), mai 2011",
      folio: "pp. 222–226 (données 1908–2005)",
      date: "Mai 2011",
      quoteKind: "archive",
      pieceSays:
        "A one percentage point increase in the share of total income earned by the top 0.1 percent triggers an increase in art prices of about 14 percent.",
      pieceContext:
        "Dans la spécification principale retenue par les auteurs, l'élasticité se situe autour de 14 à 15 % de hausse des prix de l'art pour +1 point de part de revenu captée par le top 0,1 %.",
      conclusion:
        "La hausse séculaire au sommet du marché de l'art suit statistiquement la concentration des très hauts revenus face à une offre rigide d'œuvres certifiées.",
      cannotDraw:
        "Cette relation macroéconomique explique le niveau agrégé des prix au sommet, pas le choix esthétique d'un artiste particulier."
    }
  ],
  chartTitle: "Vente Scull (1973) : prix d'achat contre adjudication",
  chartCaption:
    "Comparaison directe (origine 0, en milliers de dollars) des deux lots emblématiques de la vente Robert et Ethel Scull chez Sotheby Parke Bernet le 18 octobre 1973 : Thaw de Robert Rauschenberg (900 $ -> 85 000 $, × 94) et Double White Map de Jasper Johns (10 000 $ -> 240 000 $, × 24).",
  chartSourceIds: ["ART-017", "ART-018"],
  gap: {
    text:
      "Le corpus documente la dynamique macroéconomique (AER 2011) et ethnographique (Velthuis 2003–2005), mais ne comprend pas encore de série primaire issue des registres internes des maisons de ventes (garanties de tiers, rachats) ni des ports francs contemporains.",
    sourceIds: ["ART-017", "ART-018", "ART-021"]
  },
  workfiles: [
    W6("04-economie-des-singularites-et-prix-signal.md", "Économie des singularités et prix-signal (04)"),
    W6("05-theses-contrariennes-et-invalidations.md", "Thèses contrariennes et invalidations (05)")
  ]
}

export const D6_SECTION_2_HEADER = {
  code: "T1",
  title: "Ce qui est contesté",
  question:
    "Qu'est-ce qui cède devant les pièces dans les deux camps : le complot créateur de la CIA comme le mythe du génie sans État ?",
  answer:
    "Quatre grands récits s'affrontent sur l'art moderne américain et ses prix. Passés au banc des pièces primaires et du moteur CUE + Datalog, les deux positions extrêmes cèdent, une thèse reste suspendue aux archives fermées, et le schéma du triple levier couplé au prix-signal résiste à l'épreuve."
} as const

export interface D6ContestedBlock {
  readonly id: string
  readonly heading: string
  readonly layer: LayerKind
  readonly holds: string
  readonly breaks: string
  readonly sourceIds: ReadonlyArray<string>
}

export const D6_SECTION_2_BLOCKS: ReadonlyArray<D6ContestedBlock> = [
  {
    id: "d6c_cia_complot",
    heading: "Le complot CIA créateur de l'art moderne (TH-01)",
    layer: "memoire",
    holds:
      "La CIA a bien financé le Congrès pour la liberté de la culture (~1 million de dollars par an, 1950–1967) et d'anciens cadres du MoMA comme Tom Braden ont travaillé à l'agence.",
    breaks:
      "Deux anachronismes formels la ruinent : Duchamp (1917) et le contrat Guggenheim-Pollock (1943) précèdent la CIA (1947). Surtout, l'État officiel (Truman, Congrès, Dondero) combattait violemment le modernisme en 1947–1949 et a bradé 117 tableaux en surplus pour 5 544 dollars.",
    sourceIds: ["ART-001", "ART-004", "ART-005", "ART-006", "ART-014"]
  },
  {
    id: "d6c_genie_sans_etat",
    heading: "La thèse contrarienne du pur génie sans État (TH-02)",
    layer: "interpretation",
    holds:
      "Les exilés européens à New York, Peggy Guggenheim (1943) et la demande autonome des conservateurs européens ont joué un rôle moteur que la guerre froide ne suffit pas à expliquer.",
    breaks:
      "Elle efface trois interventions publiques massives prouvées sur traces primaires : le salariat WPA-FAP de 35 millions de dollars (5 300 artistes, 7 800 dollars pour Pollock), les fonds clandestins confirmés par Katzenbach/Johnson (1967) et la niche fiscale IRC § 170 maintenue depuis 1917.",
    sourceIds: ["ART-003", "ART-011", "ART-016"]
  },
  {
    id: "d6c_instrumentalisme",
    heading: "L'instrumentalisme MoMA / CIA (TH-03)",
    layer: "interpretation",
    holds:
      "La porosité entre conseil du MoMA, fondations Rockefeller et réseaux du CCF est solidement documentée, tout comme l'usage diplomatique de l'abstraction face au réalisme socialiste soviétique.",
    breaks:
      "Sa portée quantitative reste hypothèse ouverte tant que les 786 boîtes MoMA ICIP (ART-022) et les 674 boîtes CCF/Farfield à Chicago (ART-023) n'ont pas permis de mesurer la part exacte allée aux arts plastiques face au mécénat privé et à la réception européenne autonome.",
    sourceIds: ["ART-009", "ART-012", "ART-013", "ART-015", "ART-022", "ART-023"]
  },
  {
    id: "d6c_pur_bluff",
    heading: "La thèse contrarienne du pur bluff social (TH-04)",
    layer: "interpretation",
    holds:
      "Le mécanisme de distinction (Bourdieu), l'effet Veblen et le prix comme signal de qualité (Velthuis) jouent un rôle décisif une fois le critère artisanal abandonné.",
    breaks:
      "Réduire le marché à une simple escroquerie snob échoue devant les faits : sans co-validation muséale et rareté organisée (Moulin), les emballements purement spéculatifs s'effondrent. L'audit Datalog signale en outre cette thèse comme chambre d'écho mono-racine.",
    sourceIds: ["ART-019", "ART-020", "ART-021"]
  }
]

export const D6_SECTION_2_GAP: SectionGapSpec = {
  text:
    "Les deux zones qui restent à arbitrer quantitativement sont la part des budgets CCF/Farfield allée aux arts plastiques (Chicago, ART-023), la ventilation comptable des tournées du MoMA (ART-022) et la dépense fiscale cumulée de l'IRC § 170 par mouvement (NARA RG 56, ART-024).",
  sourceIds: ["ART-022", "ART-023", "ART-024"]
}

export const D6_SECTION_2_WORKFILES: ReadonlyArray<WorkfileLink> = [
  W6("05-theses-contrariennes-et-invalidations.md", "Thèses contrariennes et invalidations (05)")
]

export const D6_CSV_SERIES = [
  {
    file: "archives/series/art-moderne-1917-2011.csv",
    scope:
      "30 jalons chronologiques et institutionnels (Paris 1870–1925, Duchamp 1917, WPA 1935–1943, Advancing Art 1947–1948, MoMA/CCF 1950–1967, IRC § 170, vente Scull 1973, AER 2011).",
    rows: "30 lignes · 1917–2011",
    sourceIds: ["ART-001", "ART-003", "ART-005", "ART-009", "ART-016", "ART-017", "ART-018"]
  },
  {
    file: "archives/series/art-moderne-ventes-et-budget-1935-1973.csv",
    scope:
      "7 repères financiers et d'enchères chiffrés (WPA-FAP 35 M$, salaires Pollock 7 800 $, liquidation 1948 5 544 $, dotation MoMA 625 k$, vente Scull 2,2 M$, Thaw 85 k$, Double White Map 240 k$).",
    rows: "7 lignes · 1935–1973",
    sourceIds: ["ART-003", "ART-005", "ART-009", "ART-017"]
  }
] as const

export const D6_ALL_WORKFILES: ReadonlyArray<WorkfileLink> = [
  W6("01-anteriorite-europeenne-et-new-deal.md", "Antériorité européenne et New Deal (01)"),
  W6("02-congres-hostile-cia-et-moma.md", "Congrès hostile, CIA et MoMA (02)"),
  W6("03-le-levier-fiscal-americain-section-170.md", "Le levier fiscal américain IRC § 170 (03)"),
  W6("04-economie-des-singularites-et-prix-signal.md", "Économie des singularités et prix-signal (04)"),
  W6("05-theses-contrariennes-et-invalidations.md", "Thèses contrariennes et invalidations (05)")
]
