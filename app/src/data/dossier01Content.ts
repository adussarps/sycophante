import type {
  DossierEntrySpec,
  DossierNavItem,
  PieceEvidenceBlock,
  SectionGapSpec,
  WorkfileLink
} from "../framework/dossierTemplate.ts"
import type { ClaimVerdict, LayerKind } from "../framework/types.ts"

export type Dossier01PageId =
  | "d1_entree"
  | "d1_s1"
  | "d1_s2"
  | "d1_s3"
  | "d1_s4"
  | "d1_s5"
  | "d1_s6"
  | "d1_s7"
  | "d1_s8"
  | "d1_a1"
  | "d1_a2"
  | "d1_a3"

export const DOSSIER01_NAV_ITEMS: ReadonlyArray<DossierNavItem> = [
  { id: "d1_entree", kind: "entry", code: "00", shortTitle: "Entrée" },
  {
    id: "d1_s1",
    kind: "section",
    code: "1",
    shortTitle: "Le contrat privé",
    question: "Qui crée la Banque de France en 1800 ?"
  },
  {
    id: "d1_s2",
    kind: "section",
    code: "2",
    shortTitle: "Ce qui est contesté",
    question: "Sur quels points les récits dominants résistent-ils aux pièces ?"
  },
  {
    id: "d1_s3",
    kind: "section",
    code: "3",
    shortTitle: "La caisse vide",
    question: "Que fait une banque d'émission quand le Trésor lui a pris son métal ?"
  },
  {
    id: "d1_s4",
    kind: "section",
    code: "4",
    shortTitle: "La tutelle",
    question: "Qui commande la Banque après avril 1806 ?"
  },
  {
    id: "d1_s5",
    kind: "section",
    code: "5",
    shortTitle: "Le monopole national",
    question: "Comment la Banque de Paris devient-elle la Banque de France ?"
  },
  {
    id: "d1_s6",
    kind: "section",
    code: "6",
    shortTitle: "La Commune et la redevance",
    question: "Que coûte le privilège à l'État, et que rapporte-t-il ?"
  },
  {
    id: "d1_s7",
    kind: "section",
    code: "7",
    shortTitle: "Le chiffre",
    question: "Comment une banque fait-elle tomber un ministère sans fermer ses guichets ?"
  },
  {
    id: "d1_s8",
    kind: "section",
    code: "8",
    shortTitle: "La réforme",
    question: "Que reste-t-il des régents après juillet 1936 ?"
  },
  {
    id: "d1_a1",
    kind: "annex",
    code: "A1",
    shortTitle: "Les récits et l'écart"
  },
  {
    id: "d1_a2",
    kind: "annex",
    code: "A2",
    shortTitle: "Inventaire et contrôle"
  },
  {
    id: "d1_a3",
    kind: "annex",
    code: "A3",
    shortTitle: "Archives et chantiers ouverts"
  }
]

/**
 * Entrée du Dossier 01 (alignée sur architecture-annales.md §11).
 */
export const DOSSIER01_ENTRY: DossierEntrySpec = {
  code: "01",
  title: "Banque de France, 1796–1945",
  question: "Qui, de l'État ou de la Banque, a obtenu le dernier mot ?",
  answer:
    "L'État, trois fois : la loi du 22 avril 1806 retire la direction aux régents pour la confier à un gouverneur nommé par l'Empereur, la loi du 24 juillet 1936 retire les banquiers du Conseil général, la loi du 2 décembre 1945 retire le capital aux actionnaires. En avril 1925, la Banque exerce une pression documentée en publiant un chiffre jusque-là masqué, sans fermer ses guichets, suivie de la chute d'Herriot au Sénat le 10 avril.",
  contested: [
    {
      label: "Mémoire de la Banque",
      statement:
        "fait de 1800 une fondation impériale ; l'arrêté du 28 nivôse dépose des fonds, il ne fonde rien.",
      sourceIds: ["BF-001", "BF-015"]
    },
    {
      label: "Henri Guillemin",
      statement:
        "en fait un cadeau aux banquiers de Brumaire ; c'est un contrat privé, que l'Empereur leur reprend six ans plus tard.",
      sourceIds: ["BF-003", "BF-022"]
    },
    {
      label: "Annie Lacroix-Riz",
      statement:
        "en fait un veto permanent ; le veto existe, en mai 1935, et il passe par le taux, non par un refus d'avances.",
      sourceIds: ["P2-005", "BF-023"]
    }
  ],
  proofStatus: "provisoire",
  proofDetail:
    "Établi sur pièces normatives et sur dix exercices de comptes rendus contrôlés au centime. Six restent à ouvrir sur Gallica ; la ventilation du portefeuille de 1805 attend les Situations générales, en salle de lecture.",
  firstSectionId: "d1_s1",
  firstSectionLabel: "Commencer par : 1. Le contrat privé (1800)",
  updatedLabel: "Mis à jour avril 2026"
}

export interface Dossier01SectionSpec {
  readonly code: string
  readonly title: string
  readonly question: string
  readonly answer: string
  readonly introParagraphs?: ReadonlyArray<string>
  readonly evidenceBlocks: ReadonlyArray<PieceEvidenceBlock>
  readonly closingParagraphs?: ReadonlyArray<string>
  readonly gap: SectionGapSpec
  readonly workfiles: ReadonlyArray<WorkfileLink>
}

const W = (file: string, label: string): WorkfileLink => ({
  label,
  repoPath: `enquetes/01-banque-de-france-1796-1945/analyses/${file}`
})

/**
 * Section 1 — Le contrat privé
 */
export const SECTION_1: Dossier01SectionSpec = {
  code: "1",
  title: "Le contrat privé",
  question: "Qui crée la Banque de France en 1800 ?",
  answer:
    "Sept banquiers, par contrat privé du 13 février 1800, avec l'argent des cautionnements de l'État. L'arrêté consulaire du 28 nivôse dépose des fonds dans une banque à venir ; il ne la crée pas.",
  evidenceBlocks: [
    {
      contextBefore:
        "La mémoire institutionnelle retient la date du 18 janvier 1800 (28 nivôse an VIII) comme acte de naissance par décret. La lecture conjointe de l'arrêté consulaire et des statuts fondamentaux montre deux actes juridiques distincts, séparés de vingt-six jours.",
      pieceHeading: "Arrêté du 28 nivôse an VIII (18 janvier 1800) et Statuts du 24 pluviôse (13 février 1800)",
      sourceId: "BF-001",
      cote: "Législation relative à la Banque de France, 1800–1936",
      folio: "pp. 1–7, art. 1–4 de l'arrêté et art. 1, 7, 15, 25–26 des statuts",
      pieceSays:
        "L'arrêté du 28 nivôse ordonne le versement de la moitié des fonds reçus par la Caisse d'amortissement en compte courant à la Banque de France et l'achat d'actions pour cinq millions de francs. Le 13 février 1800, sept négociants et banquiers — Perregaux, Le Couteulx-Canteleu, Mallet, Demautort, Périer, Perrée et Robillard — signent des statuts de société particulière au capital de trente millions divisés en trente mille actions, sans aucun représentant de l'État ni au Comité central ni au Conseil de régence.",
      conclusion:
        "L'État fournit la trésorerie d'amorçage (5 000 actions sur les 7 590 libérées de l'An VIII), mais la société est fondée et gouvernée par un contrat privé enregistré au Tribunal de commerce."
    },
    {
      contextBefore:
        "Cette création ne sort pas du néant au lendemain de Brumaire : elle prolonge l'établissement privé que ces mêmes banquiers administrent depuis 1796.",
      pieceHeading: "Continuité de la Caisse des comptes courants (1796–1800) et prêt de novembre 1799",
      sourceId: "CAP-001",
      cote: "AN Minutier central (actes Perregaux) et dossiers biographiques",
      folio: "Notice de synthèse (pièce localisée)",
      pieceSays:
        "Huit des quinze premiers régents de 1800 proviennent de la Caisse des comptes courants fondée le 29 juin 1796, qui apporte ses locaux de l'hôtel Massiac et 24,56 millions d'actifs. Lorsque Bonaparte réunit les banquiers parisiens le 24 novembre 1799 pour obtenir douze millions d'urgence, ceux-ci n'avancent que trois millions.",
      conclusion:
        "Les fondateurs transfèrent leur propre caisse privée dans le nouvel instrument, tout en limitant leur exposition directe au Trésor.",
      cannotDraw:
        "Cette notice étant au palier localisé et les papiers personnels de Perregaux ayant disparu avant 1808, on ne peut prouver aucun pacte financier secret préalable au 18 Brumaire."
    },
    {
      contextBefore:
        "Les rapports quotidiens du ministère de la Police générale permettent d'observer comment la place de Paris accueille le projet dans la semaine qui suit l'arrêté du 28 nivôse.",
      pieceHeading: "Bulletins de police des 19 et 23 janvier 1800",
      sourceId: "POL-001",
      cote: "Archives nationales, F/7 (édition Aulard, t. 1)",
      folio: "pp. 98 et 108",
      pieceSays:
        "Les négociants manifestent « la plus grande répugnance à confier des fonds à une banque qui tiendrait au gouvernement » (19 janvier), redoutant qu'un établissement public ne répète la faillite des assignats. Quatre jours plus tard, le bulletin note que les souscripteurs veulent « que cette banque soit entièrement indépendante du gouvernement ».",
      conclusion:
        "L'indépendance statutaire de février 1800 répond aussi à une contrainte de crédit : quatre ans après le mandat territorial, une banque d'État ne trouverait pas de souscripteurs.",
      cannotDraw:
        "Les bulletins de Fouché mesurent l'état d'esprit du commerce parisien et ce que la police surveille ; ils ne documentent pas les négociations tenues chez le ministre Gaudin."
    },
    {
      contextBefore:
        "Trois ans après la fondation, l'État accorde le premier monopole légal, en échange d'une première limite posée aux dividendes.",
      pieceHeading: "Loi du 24 germinal an XI (14 avril 1803)",
      sourceId: "BF-002",
      cote: "Législation relative à la Banque de France, 1800–1936",
      folio: "pp. 9–14, art. 1, 8–9, 28 et 30",
      pieceSays:
        "La loi confère à la Banque le privilège exclusif d'émettre des billets à Paris pour quinze ans, impose la liquidation des caisses concurrentes et porte le capital statutaire à 45 millions. En contrepartie, le dividende annuel est plafonné à 6 %, le surplus étant converti en rentes 5 % consolidés immobilisées au bilan.",
      conclusion:
        "En 1803, l'État vend le monopole parisien et capture le surplus de bénéfice en dette publique, mais laisse la direction entièrement entre les mains des quinze régents."
    }
  ],
  gap: {
    text: "Les procès-verbaux préparatoires de décembre 1799–janvier 1800 manquent au corpus (papiers Perregaux détruits avant 1808) ; la liste complète des souscripteurs antérieurs à 1808 attend le Grand Livre des Actionnaires en salle de lecture.",
    sourceIds: ["BF-029", "ARC-001"]
  },
  workfiles: [
    W("01-textes-fondateurs-vs-memoire.md", "Textes fondateurs et mémoire (01)"),
    W("06-pouvoir-du-capital-et-genese-brumaire.md", "Genèse de Brumaire (06)"),
    W("08-bulletins-police-fouche-1800-1806.md", "Bulletins de police 1800–1806 (08)"),
    W("16-controle-primaire-comptes-rendus-1800-1815.md", "Contrôle primaire 1800–1815 (16)")
  ]
}

/**
 * Section 2 — Ce qui est contesté (arbitrage validé : juste après la 1re section de preuve)
 * 600 à 900 mots, précis et sourcé ; meilleur argument de chaque récit avant la pièce qui le limite.
 */
export interface NarrativeDebateBlock {
  readonly id: string
  readonly heading: string
  readonly layer: LayerKind
  readonly bestArgument: string
  readonly pieceLimit: string
  readonly sourceIds: ReadonlyArray<string>
}

export const SECTION_2_HEADER = {
  code: "2",
  title: "Ce qui est contesté",
  question: "Sur quels points les récits dominants résistent-ils aux pièces ?",
  answer:
    "Aucun des trois récits les plus répandus ne tient intact devant les textes : la mémoire officielle efface le contrat privé de 1800 et la crise de 1805, Henri Guillemin inverse la loi de 1806, et Annie Lacroix-Riz projette un veto constant sur un siècle où la contrainte change de sens."
} as const

export const SECTION_2_BLOCKS: ReadonlyArray<NarrativeDebateBlock> = [
  {
    id: "memoire",
    heading: "Mémoire institutionnelle (Crétet 1806, Villeroy 2025)",
    layer: "memoire",
    bestArgument:
      "Ce récit s'appuie sur trois faits avérés. En 1800, la Caisse d'amortissement souscrit effectivement cinq mille actions sur les sept mille cinq cent quatre-vingt-dix libérées du premier exercice, ce qui rend le démarrage possible. Le franc germinal défini en 1803 conserve ensuite sa parité métallique pendant cent onze ans, jusqu'en août 1914. Enfin, l'escompte commercial tombe de dix-huit à trente-six pour cent sous le Directoire à quatre à six pour cent sous l'Empire, ce qui abaisse durablement le coût du crédit pour le négoce parisien.",
    pieceLimit:
      "Les pièces normatives et comptables démentent en revanche la continuité institutionnelle que ce discours construit. L'arrêté du 28 nivôse an VIII ne fonde pas la Banque : il dépose des fonds publics dans une société particulière constituée par contrat privé le 13 février 1800. Le discours du 225e anniversaire (18 janvier 2025) présente une lignée ininterrompue de gouverneurs depuis 1800 et qualifie la loi du 22 avril 1806 de simple renforcement d'influence, alors que la fonction de gouverneur est créée en 1806 pour retirer aux régents le Comité central après la crise de caisse de septembre 1805, elle-même absente du récit commémoratif.",
    sourceIds: ["BF-001", "BF-003", "BF-015", "BF-016", "BF-017"]
  },
  {
    id: "guillemin",
    heading: "Henri Guillemin (Napoléon tel quel, 1969, pp. 86–144)",
    layer: "interpretation",
    bestArgument:
      "La lecture intégrale des pages 86 à 144 montre un historien juste sur l'essentiel de la fondation : Guillemin voit que les statuts de février 1800 fondent une entreprise privée sous enseigne nationale, que les fonds des cautionnements publics amorcent l'établissement et que la haute banque y gagne le monopole parisien en 1803. Contrairement à une lecture hâtive de ce dossier corrigée depuis, Guillemin suit bien l'histoire de la Banque jusqu'en 1814 et n'ignore ni la crise de 1805 ni la réforme de 1806.",
    pieceLimit:
      "Cinq écarts précis séparent toutefois son récit des pièces ouvertes. Il date la fondation du 6 février 1800 au lieu du 13 février. Il inverse surtout le sens de la loi du 22 avril 1806 : il réduit Emmanuel Crétet à un « gouverneur pour rire », attribue aux banquiers l'entrée des trois receveurs généraux que l'article 9 impose pourtant contre eux, et passe sous silence le droit de veto absolu de l'article 19 comme la chute de l'action à 1 077,50 francs le 8 mai 1806. Il prête enfin un taux de 9 % aux avances consenties à l'État (4 à 6 % sur pièces), porte les bénéfices de 1808 à 6,5 millions contre 5,40 millions au compte rendu officiel du 19 janvier 1809, et omet la confiscation des biens du régent Desprez en avril 1806.",
    sourceIds: ["BF-003", "BF-019", "BF-020", "POL-002", "BF-022"]
  },
  {
    id: "lacroix_riz",
    heading: "Annie Lacroix-Riz (2016 et 2018)",
    layer: "interpretation",
    bestArgument:
      "Sur 1936–1937, le travail repose sur un dépouillement effectif des registres de la Banque de France (trente notes sur soixante-neuf dans l'étude de 2016). Plusieurs faits et chiffres de séances vérifiés directement sur les procès-verbaux numérisés sont exacts : la sortie d'or de 2 738 millions arrêtée au 8 mai 1936, les propos d'Ernest Mallet à la séance du 30 juillet, l'effectif réduit à huit membres présents le 13 août, ainsi que le poids social durable des grandes familles de la haute banque et de l'industrie lourde au Conseil général.",
    pieceLimit:
      "Deux séries d'écarts limitent la thèse d'un veto permanent de la Banque sur l'État. Pour l'Empire, l'auteure date à plusieurs reprises la fondation de 1802 et soutient l'existence d'une tutelle bancaire continue que démentent le rationnement de 1805, la loi de 1806 et la ponction de 1811–1814. Pour mai–juin 1936, les procès-verbaux ouverts du Registre 126 ne contiennent pas les conditions attribuées à Rothschild et Wendel le 22 mai (séance datée par erreur du 28 mai en note 41) et montrent le vote unanime des 24 milliards d'avances à deux pour mille le 18 juin. Le veto bancaire existe bien dans l'entre-deux-guerres, mais en mai 1935 par le taux d'escompte porté à 6 % en cinq jours, non en juin 1936 par un refus d'avances.",
    sourceIds: ["BF-003", "BF-023", "P2-002", "P2-003", "P2-005"]
  }
]

export const SECTION_2_GAP: SectionGapSpec = {
  text: "Quarante-six des soixante-neuf notes du bordereau Lacroix-Riz restent au palier cité (cartons de police AN F/7, APP et dossiers SPAHI non ouverts en salle). L'origine exacte d'une citation prêtée à Perregaux par Guillemin reste à contrôler chez Vandal et Ramon.",
  sourceIds: ["BF-022", "BF-023"]
}

export const SECTION_2_WORKFILES: ReadonlyArray<WorkfileLink> = [
  W("04-confrontation-guillemin-lacroix-riz.md", "Confrontation Guillemin et Lacroix-Riz (04)"),
  W("05-pole2-1924-1936-et-bordereau-lacroix-riz.md", "Bordereau Lacroix-Riz 1924–1936 (05)")
]

/**
 * Section 3 — La caisse vide (section témoin fidèle à architecture-annales.md §10)
 */
export const SECTION_3: Dossier01SectionSpec = {
  code: "3",
  title: "La caisse vide",
  question: "Que fait une banque d'émission quand le Trésor lui a pris son métal ?",
  answer:
    "Elle rationne les paiements en espèces, et elle demande qu'on n'enregistre pas les protêts.",
  introParagraphs: [
    "En septembre 1805, Napoléon quitte Boulogne pour l'Allemagne. Le Trésor est à court d'espèces. Ses fournisseurs, les Négociants réunis, ont payé la Grande Armée avec des traites sur les recettes futures de l'Empire, et ils ont fait escompter ces traites par la Banque de France contre des billets convertibles en or et en argent. Le 23 septembre 1805, le papier du Trésor représente l'essentiel du portefeuille de la Banque ; ses caves ne tiennent plus que 1 200 000 francs d'espèces en face de billets en circulation qui montent jusqu'à 79 millions dans l'exercice."
  ],
  evidenceBlocks: [
    {
      pieceHeading: "Procès-verbal du Conseil général, séances des 21 et 24 septembre 1805",
      sourceId: "BF-017",
      cote: "Archives historiques de la Banque de France, 1069201116 AR 2",
      folio: "Registre 3, f° 276–279",
      pieceSays:
        "Le 21 septembre 1805, le Conseil admet encore à l'escompte 477 000 francs pour compléter le crédit de douze millions accordé au Trésor ; le 23 septembre, Perregaux écrit à l'Empereur qu'il ne reste qu'environ douze cent mille francs en numéraire. Le 24 septembre (2 vendémiaire an XIV), les régents décident que les deux Caisses de Dépense ne paieront en espèces que « les appoints audessous de cinq cents francs » et qu'il ne sera payé « qu'un Billet à chacune des parties prenantes », puis demandent aux ministres une « défense confidentielle à tous les agents de l'administration des Domaines à Paris et aux environs d'enregistrer les protêts faute de payement » lorsque le débiteur offre des billets de Banque.",
      conclusion:
        "Pour éviter le dépôt de bilan formel après avoir absorbé le papier du Trésor, la banque privée rationne le remboursement en espèces dès le 24 septembre et sollicite de l'administration des Domaines la suspension confidentielle de l'enregistrement des protêts."
    },
    {
      pieceHeading: "Bulletins du ministère de la Police générale, octobre–novembre 1805",
      sourceId: "POL-002",
      cote: "Archives nationales, F/7 (édition d'Hauterive, t. 2)",
      folio: "Bulletins d'octobre–novembre 1805",
      pieceSays:
        "Les billets se négocient en ville à 8 à 10 % de perte. Les files d'attente s'allongent devant l'hôtel Massiac. Le 5 novembre, Jacques Récamier — régent de la Banque — dépose son bilan pour 21 millions de francs. Les rapports de Fouché suivent l'inquiétude des commerçants et des porteurs devant les guichets rationnés.",
      conclusion:
        "La perte sur le billet et la faillite d'un régent traduisent la rupture de confiance dès que la convertibilité à vue cesse d'être assurée."
    },
    {
      pieceHeading: "Procès-verbaux du Conseil général des 25 et 29 janvier 1806",
      sourceId: "BF-018",
      cote: "Archives historiques de la Banque de France, 1069201116 AR 2",
      folio: "Registre 4, f° 16–20",
      pieceSays:
        "Le 25 janvier 1806, la Régence vote de ne pas envoyer de lettre justificative à l'Empereur et abroge tous les arrêtés d'exception pris entre le 24 septembre et le 8 novembre 1805 (rationnement des espèces, distribution des bulletins de remboursement par les maires des douze arrondissements de Paris, et acheminement de monnaie de cuivre dans un rayon de soixante lieues). Le 29 janvier 1806, deux jours après le renvoi de Barbé-Marbois aux Tuileries, le régent Médard Desprez siège encore au Comité d'escompte.",
      conclusion:
        "Le rationnement court effectivement du 24 septembre 1805 au 25 janvier 1806 ; l'abrogation des mesures d'urgence précède de trois mois la reprise en main statutaire par la loi du 22 avril 1806."
    }
  ],
  closingParagraphs: [
    "La Banque n'a pas fait faillite. Elle a repris les paiements à vue en janvier 1806, dès que les contributions de guerre autrichiennes et le redressement du Trésor ont regarni ses caves. Mais le 22 avril 1806, la loi met fin au régime privé de 1800 : elle crée un gouverneur nommé par l'Empereur, doté d'un droit de veto absolu, et fait entrer trois receveurs généraux au Conseil général. L'État a répondu à la crise en prenant la direction (voir Section 4)."
  ],
  gap: {
    text: "La ventilation quotidienne exacte du portefeuille entre effets de commerce et papier du Trésor avant 1820 manque aux bilans imprimés ; elle attend l'ouverture des Situations générales quotidiennes (1245200215 AR 4 à 469) en salle de lecture.",
    sourceIds: ["BF-020", "BF-021"]
  },
  workfiles: [
    W("02-crise-1805-1806-et-serie-chiffree.md", "Crise 1805–1806 et série chiffrée (02)"),
    W("08-bulletins-police-fouche-1800-1806.md", "Bulletins de police 1800–1806 (08)"),
    W("11-scenes-temoins-et-pole2-intermediaire.md", "Scènes témoins et procès-verbaux (11)")
  ]
}

/**
 * Section 4 — La tutelle
 */
export const SECTION_4: Dossier01SectionSpec = {
  code: "4",
  title: "La tutelle",
  question: "Qui commande la Banque après avril 1806 ?",
  answer:
    "L'Empereur : un gouverneur nommé et assermenté détient un veto absolu sur toute délibération, trois receveurs généraux entrent au Conseil, et le Conseil d'État statue sans recours.",
  evidenceBlocks: [
    {
      contextBefore:
        "Trois mois après la convocation aux Tuileries, le Corps législatif adopte la réforme organique qui fixe l'architecture de la Banque pour cent trente ans.",
      pieceHeading: "Loi du 22 avril 1806",
      sourceId: "BF-003",
      cote: "Législation relative à la Banque de France, 1800–1936",
      folio: "pp. 15–19, art. 9, 10, 12, 16, 19 et 21",
      pieceSays:
        "La direction des affaires est exercée par un gouverneur et deux sous-gouverneurs nommés par l'Empereur (art. 10 et 12). « Nulle délibération ne pourra être exécutée, si elle n'est revêtue de la signature du gouverneur » (art. 19). Trois régents doivent être pris parmi les receveurs généraux des contributions publiques (art. 9), le capital est doublé à 90 millions et le Conseil d'État connaît sans recours des infractions (art. 21).",
      conclusion:
        "La loi retire aux régents la direction exécutive (suppression du Comité central) et place la Banque sous le veto permanent du représentant de l'État."
    },
    {
      contextBefore:
        "L'installation du premier gouverneur révèle le contraste entre la rhétorique apaisante et la réaction immédiate du marché financier.",
      pieceHeading: "Discours d'installation d'Emmanuel Crétet (13 mai 1806) et bulletin de police (8 mai 1806)",
      sourceId: "BF-016",
      cote: "Le Moniteur universel, mai 1806 ; AN F/7 (bulletin du 8 mai 1806)",
      folio: "Installation du 13 mai 1806 ; bulletin du 8 mai 1806",
      pieceSays:
        "Le 13 mai 1806, Crétet présente la réforme comme une « simple substitution » de forme qui « ne change rien aux principes constitutifs » de l'établissement. Cinq jours plus tôt, le bulletin de police du 8 mai constate pourtant que l'action de la Banque a plongé à 1 077,50 francs en Bourse et que les régents diffèrent l'émission des nouvelles actions créées par la loi.",
      conclusion:
        "Les actionnaires lisent la loi de 1806 comme une prise de contrôle, à l'opposé de la formule apaisante du gouverneur et de la lecture de Guillemin."
    },
    {
      contextBefore:
        "Le décret statutaire de janvier 1808 achève le compromis impérial : tutelle administrative ferme, contre garanties patrimoniales pour les porteurs.",
      pieceHeading: "Décret impérial du 16 janvier 1808 (Statuts fondamentaux)",
      sourceId: "BF-004",
      cote: "Législation relative à la Banque de France, 1800–1936",
      folio: "pp. 21–31, art. 5, 16, 21, 22 et 38",
      pieceSays:
        "Le décret autorise les avances sur effets publics à échéance fixe (art. 16), permet d'immobiliser les actions en majorats (art. 5), garantit un plancher de dividende de 6 % par prélèvement sur la réserve (art. 21) et ne laisse aux trois censeurs élus qu'un seul contre-pouvoir : un vote unanime pour arrêter une émission de billets (art. 38).",
      conclusion:
        "L'Empire offre aux actionnaires un titre sûr, garanti à 6 % et anobli par le majorat, en échange de leur docilité administrative."
    },
    {
      contextBefore:
        "Les comptes rendus annuels lus sur Le Moniteur et la collection Goldsmith montrent comment la tutelle fonctionne en pratique entre 1807 et 1814 : répit fiscal jusqu'en 1810, puis mobilisation croissante dans les campagnes de 1811–1814.",
      pieceHeading: "Comptes rendus des assemblées générales (19 janvier 1809 et 27 janvier 1814)",
      sourceId: "BF-030",
      cote: "Le Moniteur universel et Comptes rendus annuels (collection Goldsmith / Gallica)",
      folio: "AG du 19 janv. 1809 (BF-019) et AG du 27 janv. 1814 (rapport du censeur Martin)",
      pieceSays:
        "En 1808, le bénéfice net s'élève à 5,40 millions de francs (pour 62 480 puis 73 449 actions rémunérées, dividende de 73 francs) et les avances au Trésor tombent à 35,1 millions (6,3 % des escomptes). Dès 1811, les avances repartent à la hausse : 161,4 millions (1811), 273,4 millions (1812), 343,3 millions (1813). À l'assemblée du 27 janvier 1814, le censeur Martin fils d'André constate que les effets publics, portés à 75 millions, « produisirent la majeure partie du dividende » ; en 1814, les avances représentent 317,2 % des escomptes commerciaux effondrés à 84,7 millions.",
      conclusion:
        "Sous tutelle impériale, la Banque sert d'abord le commerce en 1807–1810 grâce à la Caisse de service de Mollien, puis finance massivement les dernières campagnes de l'Empire jusqu'en 1814."
    }
  ],
  gap: {
    text: "Six exercices de comptes rendus (An XIII, An XIV–1806, 1809, 1810, 1814 et 1815) restent à vérifier directement sur Gallica (cb327033321), et les procès-verbaux manuscrits des séances du Conseil général de mars–mai 1806 attendent transcription.",
    sourceIds: ["BF-005", "BF-019", "BF-020"]
  },
  workfiles: [
    W("01-textes-fondateurs-vs-memoire.md", "Textes fondateurs et mémoire (01)"),
    W("03-bilan-actionnaires-1800-1815.md", "Bilan actionnaires 1800–1815 (03)"),
    W("16-controle-primaire-comptes-rendus-1800-1815.md", "Contrôle primaire 10/16 exercices (16)"),
    W("18-archives-etrangeres-londres-amsterdam-1796-1815.md", "Fonds étrangers Londres et Amsterdam (18)")
  ]
}

/**
 * Section 5 — Le monopole national
 */
export const SECTION_5: Dossier01SectionSpec = {
  code: "5",
  title: "Le monopole national",
  question: "Comment la Banque de Paris devient-elle la Banque de France ?",
  answer:
    "Par la crise de 1848 : le Gouvernement provisoire lui livre par décret les neuf banques départementales en échange de 150 millions de prêts, puis le Second Empire double son capital en 1857 contre 100 millions de rentes et une avance permanente.",
  introParagraphs: [
    "Jusqu'en février 1848, la Banque de France n'a de monopole qu'à Paris et dans la quinzaine de villes où elle a ouvert des comptoirs. Neuf banques départementales d'émission (Rouen, Nantes, Bordeaux, Lyon, Marseille, Lille, Le Havre, Toulouse et Orléans) battent billet en province. La loi du 30 juin 1840 a déjà introduit une asymétrie juridique décisive : une simple ordonnance suffit à la Banque de France pour ouvrir un comptoir, tandis qu'une loi votée par les Chambres est exigée pour créer ou proroger une banque départementale."
  ],
  evidenceBlocks: [
    {
      pieceHeading: "Décrets des 15 mars, 27 avril et 2 mai 1848 (cours forcé et absorption des neuf banques)",
      sourceId: "BF-031",
      cote: "DFIH (Annuaire de la Compagnie des Agents de Change 1880 & 1888) ; JSFS 1880",
      folio: "Notice statutaire BdF (dfih.fr/issuers/104)",
      pieceSays:
        "Le 15 mars 1848, le Gouvernement provisoire établit le cours légal et le cours forcé, abaisse la plus petite coupure à 100 francs et fixe un plafond d'émission de 350 millions. Les 27 avril et 2 mai 1848, il fusionne les neuf banques départementales dans la Banque de France par échange titre pour titre : le capital passe de 67,90 millions (après le rachat de 22 100 actions propres sous la Restauration) à 91,25 millions (+23 350 actions), et le plafond unifié à 452 millions (puis 525 millions en décembre 1849 ; circulation moyenne de 356 millions en 1848). En échange, la Banque prête 150 millions à l'État (ramenés à 75 millions en août 1850) et soutient Paris et Marseille.",
      conclusion:
        "La IIe République achète sa trésorerie d'urgence en supprimant d'un trait de plume la concurrence bancaire provinciale."
    },
    {
      pieceHeading: "Loi du 9 juin 1857, convention du 10 juin 1857 et décret du 8 avril 1865",
      sourceId: "BF-031",
      cote: "DFIH (Annuaire CAC 1880 & 1888) ; JSFS 1893 et 1911",
      folio: "Prorogation de 1857 et rachat de la Banque de Savoie (1865)",
      pieceSays:
        "Dix ans avant l'échéance de 1867, le Second Empire proroge le privilège jusqu'au 31 décembre 1897 et autorise la Banque à relever l'escompte au-delà de 6 %. En contrepartie, le capital est doublé à 182,5 millions (182 500 actions souscrites à 1 100 francs par les porteurs), dont 100 millions sont versés au Trésor contre des rentes 3 % à 75 francs, assortis d'une avance permanente de 60 millions à 3 %. Le 8 avril 1865, le rachat du privilège de la Banque de Savoie met fin à la tentative des frères Pereire d'ouvrir une banque d'émission rivale.",
      conclusion:
        "À partir de 1865, la Banque dispose du monopole national complet d'émission, consolidé par un double pacte financier avec l'État impérial."
    }
  ],
  gap: {
    text: "Les effectifs annuels d'actionnaires avant 1857 (10 611 titulaires en 1857) et les bilans complets des exercices 1848–1865 restent à dépouiller sur les Comptes rendus Gallica et le Grand Livre des Actionnaires.",
    sourceIds: ["BF-005", "BF-020"]
  },
  workfiles: [
    W("17-pole-central-1815-1914-autonomie-relative-et-richesse.md", "Pôle central 1815–1914 (17)")
  ]
}

/**
 * Section 6 — La Commune et la redevance
 */
export const SECTION_6: Dossier01SectionSpec = {
  code: "6",
  title: "La Commune et la redevance",
  question: "Que coûte le privilège à l'État, et que rapporte-t-il ?",
  answer:
    "En franc-or sans inflation, le titre distribue 4 874,8 F de dividendes entre 1815 et 1857, puis 18 219,84 F pour deux actions entre 1858 et 1913 (162,7 F par an et par action). À partir de 1897, la République reprend une part croissante du surplus, jusqu'à 18,13 millions prélevés en 1913.",
  evidenceBlocks: [
    {
      contextBefore:
        "La guerre franco-prussienne et le printemps 1871 exposent les deux versants du pacte : service de trésorerie à 1 % pour l'État, mais bénéfices records pour les actionnaires grâce au volume des avances sous cours forcé.",
      pieceHeading: "Commune de Paris (mars–mai 1871) et emprunts de libération (1871–1874)",
      sourceId: "BF-031",
      cote: "DFIH (Annuaire CAC 1880) et tableaux JSFS 1880, 1884, 1906",
      folio: "Série annuelle des dividendes et avances 1870–1875",
      pieceSays:
        "Sous le cours forcé rétabli le 12 août 1870 (plafond porté jusqu'à 3,2 milliards en juillet 1872), la Banque conserve 2,98 milliards de valeurs en cave au printemps 1871 : elle remet 16,69 millions à la Commune (dont 9,4 millions appartenant déjà à la Ville de Paris) et avance 257 à 315 millions au gouvernement de Versailles. Elle prête ensuite 1 470 à 1 530 millions à 1 % pour régler l'indemnité de cinq milliards. Les volumes portent le dividende net à 270 F (1871), 320 F (1872), 350 F net (360,81 F brut en 1873) et 285 F net (1874), soit 227,1 millions versés en quatre ans.",
      conclusion:
        "L'État obtient une liquidité d'urgence à 1 % que le marché privé facturait 5 à 6 %, tandis que l'expansion du bilan assure aux actionnaires les quatre exercices les plus rémunérateurs du siècle."
    },
    {
      contextBefore:
        "Entre 1815 et 1913, la parité métallique du franc germinal (322,58 mg d'or à 900/1000) reste inchangée : un franc de dividende en 1845 ou en 1913 est un franc-or réel.",
      pieceHeading: "Rendement cumulé en franc-or et composition de l'actionnariat (1815–1913)",
      sourceId: "BF-031",
      cote: "DFIH (dfih.fr/issuers/104/profit-dividends) et Neymarck, JSFS 1893, 1896, 1911, 1914",
      folio: "Série annuelle complète 1815–1913 et répartition 1910",
      pieceSays:
        "Un porteur achetant une action en 1815 (1 228 F au plus haut) et souscrivant une seconde action en 1857 (1 100 F) engage 2 328 F ; ses deux titres valent 9 310 F fin 1913 (pic à 6 880 F en octobre 1881). Sur la série annuelle DFIH, il perçoit 4 874,8 F de dividendes bruts de 1815 à 1857 (plus 200 F de réserve en 1820), puis 18 219,84 F pour ses deux actions de 1858 à 1913, soit 162,7 F par an et par action (14,8 % sur le prix d'émission de 1 100 F). Les actionnaires passent de 10 611 (1857) à 32 251 (1913), dont 78,8 % détiennent une à cinq actions en 1910 ; seuls les 200 plus forts porteurs (16,4 % du capital en 1895) votent à l'Assemblée générale.",
      conclusion:
        "La diffusion du titre parmi trente-deux mille rentiers coexiste avec le verrouillage électoral réservé aux deux cents plus gros actionnaires."
    },
    {
      contextBefore:
        "À l'expiration du privilège de 1857, la IIIe République modifie durablement le partage du seigneuriage.",
      pieceHeading: "Loi du 17 novembre 1897 et convention de 1911 (redevance et avances gratuites)",
      sourceId: "BF-031",
      cote: "Loi du 17 novembre 1897 (art. 5–7) ; Théry JSFS 1910 ; Neymarck JSFS 1914",
      folio: "Barème de redevance 1897–1913 et dotation du Crédit agricole",
      pieceSays:
        "La loi de 1897 supprime tout intérêt sur les avances permanentes portées à 180 millions (200 millions en 1911), affecte 40 millions et une redevance proportionnelle sur la circulation productive au financement du Crédit agricole (50,13 millions de redevance sur 1897–1907) et impose la gratuité des services de trésorerie (plus de 10 milliards d'opérations en 1908). En 1913, impôts et redevance atteignent 18,13 millions de francs contre 36,50 millions de dividendes nets, soit 49,7 % des dividendes nets (un tiers du surplus partagé).",
      conclusion:
        "À la veille de 1914, l'État a repris un tiers du profit distribuable, des avances permanentes gratuites et un trésor de guerre de 3,52 milliards d'or."
    }
  ],
  gap: {
    text: "Le détail annuel des prélèvements fiscaux pour les exercices 1908–1912 et les listes nominatives d'émargement des 200 actionnaires sous le Premier et le Second Empire restent à contrôler sur Gallica et en salle de lecture.",
    sourceIds: ["BF-005", "BF-029"]
  },
  workfiles: [
    W("17-pole-central-1815-1914-autonomie-relative-et-richesse.md", "Pôle central 1815–1914 (17)"),
    W("14-matrice-1911-1924-guerre-et-mort-franc-germinal.md", "Matrice 1911–1924 et fin du franc germinal (14)")
  ]
}

/**
 * Section 7 — Le chiffre (section témoin fidèle à architecture-annales.md §10)
 * Inclut la clause de commensurabilité en trois lignes sur la comparaison 1805 / 1925
 * et la prudence stricte sur Herriot.
 */
export const SECTION_7: Dossier01SectionSpec = {
  code: "7",
  title: "Le chiffre",
  question: "Comment une banque fait-elle tomber un ministère sans fermer ses guichets ?",
  answer:
    "En publiant, le 9 avril 1925, le dépassement qu'elle avait masqué jusque-là.",
  introParagraphs: [
    "La Première Guerre mondiale brise le franc germinal. Dès le 5 août 1914, le cours forcé est décrété et la convention secrète du 11 novembre 1911 active 2,9 milliards d'avances à 1 %. De 1913 à 1924, la circulation de billets passe de 5,71 à 40,60 milliards. La convention François-Marsal du 29 décembre 1920 fixe un plafond légal d'émission à 41 milliards. Dès le 13 mars 1924, sous le ministère Poincaré, la Banque commence à ajuster ses bilans hebdomadaires pour ne pas afficher le franchissement de ce plafond.",
    "La scène qui suit se joue un an plus tard, face au gouvernement du Cartel des gauches présidé par Édouard Herriot."
  ],
  evidenceBlocks: [
    {
      pieceHeading: "Procès-verbaux du Conseil général des 2, 7 et 8 avril 1925",
      sourceId: "P2-001",
      cote: "Archives historiques de la Banque de France, 1069201116 AR 57",
      folio: "Registre 113, f° 208, 217–224 (séances des 2, 7 et 8 avril 1925)",
      pieceSays:
        "Le 2 avril 1925, le gouverneur Georges Robineau lit au Conseil général l'état réel de la circulation : elle dépasse de 2 milliards le plafond légal de 41 milliards fixé par la loi. Depuis le 13 mars 1924, les bilans hebdomadaires étaient présentés de manière à masquer le dépassement. Le 6 avril, une délégation de la Banque va à l'Élysée en informer le président Doumergue. Le 7, le Conseil adresse une lettre aux commissions des finances de la Chambre et du Sénat. Le 8, il vote la publication du bilan réel le lendemain : 43 milliards au lieu de 41.",
      conclusion:
        "La Banque ne ferme pas ses guichets et ne refuse pas l'escompte : elle rend public un dépassement comptable qu'elle couvrait depuis treize mois."
    },
    {
      pieceHeading: "Chronologie des 9–15 avril 1925 et séries de billets (1924–1926)",
      sourceId: "P2-005",
      cote: "Séries Webstat Banque de France et lois de relèvement du plafond (1925)",
      folio: "Bilans hebdomadaires d'avril 1925 ; lois des 15 avril, 27 juin et 4 décembre 1925",
      pieceSays:
        "Le 9 avril 1925, le bilan hebdomadaire affiche 43,00 milliards de billets. Le 10 avril, Édouard Herriot est renversé au Sénat sur un vote budgétaire. Cinq jours plus tard, le 15 avril 1925, le Parlement porte le plafond légal à 45 milliards, puis à 51 milliards le 27 juin et à 58,5 milliards le 4 décembre 1925. La crise des changes ne se clôt qu'avec la stabilisation de fait de décembre 1926 puis la loi du 25 juin 1928 (franc Poincaré).",
      conclusion:
        "Trois faits sont établis sur pièce : la démarche à l'Élysée le 6, la lettre aux commissions le 7, la publication du chiffre réel les 8–9 avril. La formulation rigoureuse sur Herriot est : pression documentée, chute le 10 avril au Sénat — plus solide qu'une causalité attribuée sans aveu au procès-verbal.",
      cannotDraw:
        "Le procès-verbal ne contient à aucun moment de délibération déclarant renverser le président du Conseil ; il établit une séquence de pression publique suivie d'un vote sénatorial, non un aveu de complot."
    }
  ],
  gap: {
    text: "Sur les 103 séances recensées pour 1925, trois séances d'avril sont lues directement ; les séances des 30–31 mars et 9 avril 1925 ainsi que les cartons « Avances à l'État » (1069198802 AR 7 à AR 21) restent à dépouiller.",
    sourceIds: ["P2-001", "P2-007"]
  },
  workfiles: [
    W("05-pole2-1924-1936-et-bordereau-lacroix-riz.md", "Pôle 2 et bordereau Lacroix-Riz (05)"),
    W("14-matrice-1911-1924-guerre-et-mort-franc-germinal.md", "Matrice 1911–1924 (14)"),
    W("11-scenes-temoins-et-pole2-intermediaire.md", "Scènes témoins 1925 (11)")
  ]
}

/**
 * Clause de commensurabilité (3 lignes strictes) insérée en Section 7 lors de la comparaison 1805 / 1925.
 */
export const COMMENSURABILITY_CLAUSE: ReadonlyArray<{
  readonly axis: string
  readonly text: string
}> = [
  {
    axis: "Régime monétaire",
    text: "En 1805, le billet est convertible à vue en métal (contrainte physique d'encaisse) ; en 1925, le cours forcé remplace l'encaisse par un plafond légal voté au Parlement."
  },
  {
    axis: "Marché de refinancement",
    text: "En 1805, l'établissement escompte surtout du papier parisien en coupures de 500 francs ; en 1925, il fait face à une dette flottante de masse (bons de la Défense nationale) et aux changes de Londres et New York."
  },
  {
    axis: "Doctrine",
    text: "En 1805, les régents défendent encore une société d'escompte à privilège local ; en 1925, la Banque agit comme banque centrale nationale gardienne d'une parité insérée dans la finance internationale."
  }
]

/**
 * Section 8 — La réforme
 */
export const SECTION_8: Dossier01SectionSpec = {
  code: "8",
  title: "La réforme",
  question: "Que reste-t-il des régents après juillet 1936 ?",
  answer:
    "Leurs actions, pas leur siège : la loi du 24 juillet 1936 retire les banquiers du Conseil général et supprime le vote par procuration, sans toucher à la propriété du capital, qui reste privée jusqu'au 2 décembre 1945.",
  evidenceBlocks: [
    {
      contextBefore:
        "Un an avant le Front populaire, la Banque exerce un veto documenté — mais contre un gouvernement de centre-droit, Pierre-Étienne Flandin, et par l'arme du taux d'escompte.",
      pieceHeading: "Série quotidienne du taux d'escompte et sorties d'or (1935–1936)",
      sourceId: "P2-005",
      cote: "Webstat Banque de France et Annuaire statistique de la France (1934–1936)",
      folio: "Relevés quotidiens du taux officiel et bilans hebdomadaires d'encaisse-or",
      pieceSays:
        "Entre le 23 et le 28 mai 1935, la Banque porte son taux d'escompte de 2,5 % à 6 % en cinq jours (3 % le 23, 4 % le 25, 6 % le 28) en subordonnant le réescompte des bons du Trésor aux pleins pouvoirs budgétaires ; le cabinet Flandin tombe le 31 mai. Les sorties d'or démarrent dès mars 1935 : sur 32,52 milliards perdus entre mars 1935 et juin 1936, 20,70 milliards (près des deux tiers) sortent avant le premier tour électoral d'avril 1936.",
      conclusion:
        "La pression monétaire la plus brutale de la période s'exerce en mai 1935 par le taux d'escompte, et l'hémorragie d'or précède d'un an l'arrivée du Front populaire."
    },
    {
      contextBefore:
        "Entre la victoire électorale du 3 mai 1936 et l'entrée en vigueur de la réforme, les procès-verbaux lus du Conseil général montrent une conduite inverse de la légende d'un blocus financier.",
      pieceHeading: "Procès-verbaux du Conseil général des 22 mai, 15 juin et 18 juin 1936",
      sourceId: "P2-002",
      cote: "Archives historiques de la Banque de France, 1069201116 AR 64",
      folio: "Registre 126, séances 25 (pp. 235–246), 31 et 32",
      pieceSays:
        "Le 22 mai 1936, sur demande du ministre sortant Marcel Régnier (Tannery précise n'avoir pas encore vu Vincent Auriol, absent de Paris), le Conseil vote à l'unanimité +1,5 milliard de réescompte sans poser de conditions. Le 15 juin, les régents (dont Édouard de Rothschild et René Duchemin) votent encore +750 millions. Le 18 juin, ils adoptent à l'unanimité la convention ouvrant 24 milliards d'avances nouvelles à deux pour mille, tandis que le taux d'escompte est ramené de 6 % à 3 % entre le 23 juin et le 9 juillet.",
      conclusion:
        "En mai–juin 1936, l'ancienne Régence ne refuse pas les avances au gouvernement Blum ; elle accompagne la transition en attendant la loi annoncée."
    },
    {
      contextBefore:
        "La loi votée en juillet et son décret d'application d'août liquident l'architecture électorale de 1800–1806 sans nationaliser le capital.",
      pieceHeading: "Loi du 24 juillet 1936 et décret du 13 août 1936",
      sourceId: "P2-003",
      cote: "Législation relative à la Banque de France, 1800–1936",
      folio: "pp. 207–213, art. 1–13 de la loi et art. 8 du décret",
      pieceSays:
        "Tous les actionnaires français siègent désormais à l'Assemblée générale à raison d'une voix par porteur, sans vote par procuration (décret du 13 août, art. 8), mettant fin au collège des 200. Le Conseil général compte vingt conseillers et exclut tout administrateur de banque privée (art. 9) ; un Comité permanent de sept membres est créé (art. 11) ; l'article 13 impose le réescompte illimité des bons du Trésor à trois mois au plus, sauf au profit direct du Trésor. Le capital reste privé jusqu'à la loi du 2 décembre 1945.",
      conclusion:
        "La réforme de 1936 retire aux banquiers leurs sièges de régents, mais maintient la propriété privée des actions et ne lève pas la contrainte extérieure de l'étalon-or, qui impose l'accord tripartite du 25 septembre et la dévaluation du 1er octobre 1936."
    }
  ],
  closingParagraphs: [
    "L'accord tripartite signé le 25 septembre 1936 entre Paris, Londres et Washington (P2-006) clôt le cycle du franc Poincaré et abaisse le taux d'escompte à 2 % dès le 15 octobre. Neuf ans plus tard, la loi du 2 décembre 1945 retire à son tour le capital aux actionnaires privés, ouvrant le régime étudié au Dossier 02."
  ],
  gap: {
    text: "Les papiers du gouverneur Jean Tannery pour mai 1935 (1069199612 AR 7) et les fonds du Mouvement général des Fonds au CAEF (F/30) restent localisés mais non ouverts ; quarante-six notes du bordereau Lacroix-Riz demeurent au palier cité.",
    sourceIds: ["P2-006", "BF-023"]
  },
  workfiles: [
    W("05-pole2-1924-1936-et-bordereau-lacroix-riz.md", "Pôle 2 et bordereau Lacroix-Riz (05)"),
    W("13-pole2-approfondi-1924-1936-serie-acteurs-crises.md", "Séries, acteurs et crises 1924–1936 (13)"),
    W("15-finance-internationale-1924-1936-morgan-norman-bri.md", "Finance internationale 1924–1936 (15)")
  ]
}

/**
 * Annexe A1 — Les récits et l'écart (neuf énoncés confrontés, sept écoles, règle policière)
 */
export interface AnnexClaimRow {
  readonly id: string
  readonly group: "memoire" | "guillemin" | "lacroix_riz_1800" | "lacroix_riz_1936"
  readonly author: string
  readonly locator: string
  readonly quote: string
  readonly verdict: ClaimVerdict
  readonly verdictLabel: string
  readonly ecart: string
  readonly sourceIds: ReadonlyArray<string>
}

export const A1_CLAIMS: ReadonlyArray<AnnexClaimRow> = [
  {
    id: "C1",
    group: "memoire",
    author: "François Villeroy de Galhau (2025)",
    locator: "Discours du 225e anniversaire, 18 janv. 2025",
    quote:
      "La Banque de France aurait été créée par décret du 18 janvier 1800 et dirigée sans discontinuité par des gouverneurs nommés depuis l'origine.",
    verdict: "tronque",
    verdictLabel: "Anachronisme institutionnel",
    ecart:
      "L'arrêté du 28 nivôse an VIII dépose des fonds sans fonder la société (statuts privés du 13 février 1800) ; la fonction de gouverneur n'apparaît que le 22 avril 1806.",
    sourceIds: ["BF-001", "BF-003", "BF-015"]
  },
  {
    id: "C2",
    group: "memoire",
    author: "Emmanuel Crétet (1806)",
    locator: "Discours d'installation du 13 mai 1806",
    quote:
      "La loi du 22 avril 1806 ne serait qu'une simple substitution de forme ne changeant rien aux principes constitutifs de la Banque.",
    verdict: "tronque",
    verdictLabel: "Euphémisme officiel",
    ecart:
      "La loi supprime le Comité central privé, instaure le veto absolu du gouverneur (art. 19) et impose trois receveurs généraux (art. 9) ; cinq jours plus tôt l'action chute à 1 077,50 F.",
    sourceIds: ["BF-003", "BF-016", "POL-002"]
  },
  {
    id: "C3",
    group: "guillemin",
    author: "Henri Guillemin (1969)",
    locator: "Napoléon tel quel, pp. 86–93",
    quote:
      "Les statuts de février 1800 fondent une entreprise privée sous enseigne nationale, amorcée par l'argent public des cautionnements.",
    verdict: "confirme",
    verdictLabel: "Confirmé sur pièces",
    ecart:
      "Exact sur la nature juridique des statuts de février 1800 et sur les 5 000 actions de la Caisse d'amortissement ; seule la date (« 6 février ») est erronée (13 février).",
    sourceIds: ["BF-001", "BF-022"]
  },
  {
    id: "C4",
    group: "guillemin",
    author: "Henri Guillemin (1969)",
    locator: "Napoléon tel quel, pp. 108–109 et 142–144",
    quote:
      "Crétet serait un gouverneur sans pouvoir ; les banquiers auraient placé trois receveurs généraux au Conseil ; les avances à l'État rapporteraient 9 % et 1808 produirait 6,5 millions de bénéfices.",
    verdict: "erreur_factuelle",
    verdictLabel: "Inversion et erreurs chiffrées",
    ecart:
      "L'article 9 impose trois receveurs généraux contre les régents et l'article 19 donne le veto absolu au gouverneur ; les avances coûtent 4 à 6 % et le bénéfice net 1808 est de 5,40 millions.",
    sourceIds: ["BF-003", "BF-019", "BF-020", "BF-022"]
  },
  {
    id: "C5",
    group: "lacroix_riz_1800",
    author: "Annie Lacroix-Riz (2018)",
    locator: "Cause commune, 2018",
    quote:
      "La Banque de France aurait été fondée en 1802 et aurait exercé une dictature financière continue sur Napoléon.",
    verdict: "refute",
    verdictLabel: "Réfuté sur pièces",
    ecart:
      "Fondation en février 1800 (non 1802) ; la crise d'automne 1805, la loi de tutelle du 22 avril 1806, la confiscation de Desprez et les ponctions de 1811–1814 montrent l'ascendant impérial.",
    sourceIds: ["BF-001", "BF-003", "BF-017", "BF-020"]
  },
  {
    id: "C6",
    group: "lacroix_riz_1936",
    author: "Annie Lacroix-Riz (2016)",
    locator: "Léon Blum haïssait-il la finance ?, note 41 (p. 5) et note 70 (p. 9)",
    quote:
      "Lors de la séance du 28 mai 1936 (séance 25), Rothschild et Wendel auraient posé des conditions politiques aux avances demandées par Auriol.",
    verdict: "erreur_factuelle",
    verdictLabel: "Erreur de date et ajout hors texte",
    ecart:
      "La séance 25 date du 22 mai 1936 (non du 28), porte sur une demande de Régnier (Tannery n'a pas encore vu Auriol), vote +1,5 Md à l'unanimité et ne comporte aucune condition.",
    sourceIds: ["P2-002", "BF-023"]
  },
  {
    id: "C7",
    group: "lacroix_riz_1936",
    author: "Annie Lacroix-Riz (2016)",
    locator: "Léon Blum haïssait-il la finance ?, pp. 5–9",
    quote:
      "La Régence aurait bloqué ou saboté les avances au gouvernement du Front populaire en mai–juin 1936.",
    verdict: "refute",
    verdictLabel: "Décalage chronologique",
    ecart:
      "L'ancienne Régence vote à l'unanimité +1,5 Md (22 mai), +750 M (15 juin) et 24 Mds à 2 ‰ (18 juin). Le veto par le taux a eu lieu un an plus tôt, en mai 1935 contre Flandin.",
    sourceIds: ["P2-002", "P2-005", "BF-023"]
  },
  {
    id: "C8",
    group: "lacroix_riz_1936",
    author: "Annie Lacroix-Riz (2016)",
    locator: "Léon Blum haïssait-il la finance ?, notes 57, 74 et 75",
    quote:
      "Relevés précis sur la perte d'or de 2 738 millions au 8 mai 1936, les propos d'Ernest Mallet le 30 juillet et la séance réduite à huit présents le 13 août.",
    verdict: "confirme",
    verdictLabel: "Confirmé sur pièces",
    ecart:
      "Les trois relevés matériels tirés du Registre 126 sont exacts à la confrontation directe sur les procès-verbaux numérisés.",
    sourceIds: ["P2-002", "BF-023"]
  },
  {
    id: "C9",
    group: "lacroix_riz_1936",
    author: "Annie Lacroix-Riz (2016)",
    locator: "Léon Blum haïssait-il la finance ?, p. 11",
    quote:
      "La loi du 24 juillet 1936 aurait été une réforme de façade laissant intact le pouvoir des banquiers par le maintien du capital privé et du vote par procuration.",
    verdict: "tronque",
    verdictLabel: "Exact sur le capital, erroné sur la gouvernance",
    ecart:
      "Le capital reste bien privé jusqu'en 1945, mais l'article 9 exclut tout administrateur de banque du Conseil général et l'article 8 du décret du 13 août interdit le vote par procuration.",
    sourceIds: ["P2-003", "BF-023"]
  }
]

export interface CleanSchoolRow {
  readonly id: string
  readonly name: string
  readonly authors: string
  readonly thesis: string
  readonly confirmed: string
  readonly limited: string
  readonly sourceIds: ReadonlyArray<string>
}

export const A1_SEVEN_SCHOOLS: ReadonlyArray<CleanSchoolRow> = [
  {
    id: "memoire",
    name: "Mémoire institutionnelle",
    authors: "Crétet (1806), Ramon (1929), Villeroy de Galhau (2025)",
    thesis:
      "Fondation par l'État le 18 janvier 1800, continuité d'intérêt général et stabilité du franc germinal.",
    confirmed:
      "Amorçage public de 5 000 actions en 1800, abaissement du taux d'escompte et stabilité métallique 1803–1914.",
    limited:
      "Efface le contrat privé du 13 février 1800, la crise de 1805 et la rupture de gouvernance du 22 avril 1806.",
    sourceIds: ["BF-001", "BF-003", "BF-015"]
  },
  {
    id: "guillemin",
    name: "Critique républicaine et polémique",
    authors: "Henri Guillemin (1969)",
    thesis:
      "Cadeau de Brumaire aux banquiers privés qui gardent le contrôle malgré la façade de 1806.",
    confirmed:
      "Caractère privé des statuts de février 1800 et rôle des cautionnements publics au démarrage.",
    limited:
      "Inverse la loi de 1806 (veto de l'art. 19, receveurs généraux de l'art. 9) et commet plusieurs erreurs chiffrées.",
    sourceIds: ["BF-003", "BF-019", "BF-022"]
  },
  {
    id: "lacroix_riz",
    name: "Thèse du mur d'argent permanent",
    authors: "Annie Lacroix-Riz (2016, 2018)",
    thesis:
      "Souveraineté continue de la haute banque sur l'État, de l'Empire au sabotage supposé du Front populaire.",
    confirmed:
      "Poids social des dynasties bancaires et exactitude de plusieurs relevés de séances du Registre 126.",
    limited:
      "Contredite par 1806, 1811–1814 et les votes unanimes de mai–juin 1936 ; 39 % des notes reposent sur des archives de police non corroborées.",
    sourceIds: ["P2-002", "P2-003", "BF-023"]
  },
  {
    id: "bouvier_plessis",
    name: "Histoire économique et sociale",
    authors: "Jean Bouvier (1960–1988), Alain Plessis (1982–1985), Jean-Noël Jeanneney (1976)",
    thesis:
      "Coïncidence entre contrainte de convertibilité métallique, intérêts patrimoniaux des 200 actionnaires et arbitrage politique.",
    confirmed:
      "Rend compte à la fois de la tutelle de 1806, du pacte du XIXe siècle, de la séquence d'avril 1925 et de la sociologie des régents.",
    limited:
      "Plusieurs séries locales et dossiers privés (Situations générales de 1805, papiers Tannery) restent à compléter sur pièces primaires.",
    sourceIds: ["BF-020", "BF-031", "P2-001"]
  },
  {
    id: "blancheton_mouré",
    name: "Histoire monétaire et internationale",
    authors: "Bertrand Blancheton (2001), Kenneth Mouré (1991, 2002), Olivier Feiertag",
    thesis:
      "Autonomie relative structurée par les plafonds légaux, la dette flottante, les réserves d'or et le jeu Londres–New York.",
    confirmed:
      "Éclaire les bilans masqués dès mars 1924, la crise de mai 1935 par le taux et la contrainte extérieure de septembre 1936.",
    limited:
      "Les fonds de la Banque d'Angleterre et de la Réserve fédérale sur 1925–1936 restent à ouvrir directement dans ce dépôt.",
    sourceIds: ["P2-005", "P2-006", "P2-007"]
  },
  {
    id: "monetarisme",
    name: "Analyse monétaire et institutionnelle",
    authors: "Michael Bordo, Eugene White, Pierre Sicsic",
    thesis:
      "Crédibilité de l'ancrage métallique contre financement monétaire des déficits de guerre.",
    confirmed:
      "Explique la stabilité des prix 1803–1914 et la rupture provoquée par le cours forcé de 1914–1928.",
    limited:
      "Tend à sous-estimer les rapports de force politiques directs (1806, avril 1925, mai 1935, juillet 1936).",
    sourceIds: ["BF-002", "P2-005", "P2-007"]
  },
  {
    id: "prosopographie",
    name: "Histoire des réseaux marchands et coloniaux",
    authors: "R. Szramkiewicz (1974), L. Bergeron (1978), N. Stoskopf",
    thesis:
      "Ancrage de la haute banque fondatrice dans le négoce atlantique, les réseaux genevois-protestants et les spéculations du Directoire.",
    confirmed:
      "Documente les trajectoires individuelles (Perregaux, Delessert, Le Couteulx, Mallet, Hottinguer) et les rivalités de place.",
    limited:
      "Nombreux fonds privés encore au palier localisé (ANMT, Minutier central, Amsterdam, Londres, Neuchâtel).",
    sourceIds: ["CAP-001", "ARC-001", "ARC-003"]
  }
]

/**
 * Annexe A2 — Contrôle primaire des 10/16 exercices (1800–1815) et recensement des séances
 */
export interface PrimaryControlRow {
  readonly exercise: string
  readonly year: string
  readonly checked: boolean
  readonly source: string
  readonly finding: string
}

export const A2_PRIMARY_CONTROL_1800_1815: ReadonlyArray<PrimaryControlRow> = [
  { exercise: "An VIII (2e s.)", year: "1800", checked: true, source: "Le Moniteur / Goldsmith", finding: "7 590 actions rémunérées (dont 5 000 Caisse d'amortissement), dividende 50 F/sem." },
  { exercise: "An IX", year: "1801", checked: true, source: "Le Moniteur / Goldsmith", finding: "15 000 actions rémunérées, dividende 100 F (10 %)." },
  { exercise: "An X", year: "1802", checked: true, source: "Le Moniteur / Goldsmith", finding: "30 000 actions libérées, dividende 90 F." },
  { exercise: "An XI", year: "1803", checked: true, source: "Le Moniteur / Goldsmith", finding: "30 000 actions, dividende 113,71 F avant plafonnement de 1803." },
  { exercise: "An XII", year: "1804", checked: true, source: "Le Moniteur / Goldsmith", finding: "34 734 puis 34 944 actions rémunérées (corrige Courtois), dividende 80 F." },
  { exercise: "An XIII", year: "1805", checked: false, source: "Gallica cb327033321 à ouvrir", finding: "Série mixte : encaisse mini 1,2 M contrôlée sur BF-017, bilan imprimé complet à ouvrir." },
  { exercise: "An XIV–1806", year: "1806", checked: false, source: "Gallica cb327033321 à ouvrir", finding: "Série mixte : exercice de 15 mois, dividende 92 F (7,36 % annualisé)." },
  { exercise: "1807", year: "1807", checked: true, source: "Le Moniteur / Goldsmith", finding: "45 000 actions rémunérées (doublement non encore placé), avances 27,8 M." },
  { exercise: "1808", year: "1808", checked: true, source: "CR 19 janv. 1809 (BF-019)", finding: "62 480 puis 73 449 actions rémunérées, bénéfice net 5,40 M (réfute les 6,5 M de Guillemin)." },
  { exercise: "1809", year: "1809", checked: false, source: "Gallica cb327033321 à ouvrir", finding: "Série secondaire Courtois 1881 à contrôler sur compte rendu imprimé." },
  { exercise: "1810", year: "1810", checked: false, source: "Gallica cb327033321 à ouvrir", finding: "Série secondaire Courtois 1881 à contrôler sur compte rendu imprimé." },
  { exercise: "1811", year: "1811", checked: true, source: "Le Moniteur / Goldsmith", finding: "Rechute fiscale confirmée : avances 161,4 M, escomptes 391,2 M." },
  { exercise: "1812", year: "1812", checked: true, source: "Le Moniteur / Goldsmith", finding: "Avances 273,4 M (64,0 % des escomptes), dividende 69,75 F." },
  { exercise: "1813", year: "1813", checked: true, source: "CR 27 janv. 1814 (BF-030)", finding: "Avances 343,3 M ; rapport Martin : les effets du gouvernement assurent la majeure partie du dividende." },
  { exercise: "1814", year: "1814", checked: false, source: "Gallica cb327033321 à ouvrir", finding: "Ratio 317,2 % (Courtois 1881) et plancher 6 % garanti (art. 21) à confirmer sur compte rendu." },
  { exercise: "1815", year: "1815", checked: false, source: "Gallica cb327033321 à ouvrir", finding: "Cent-Jours et Restauration, dividende 64 F (confirmé DFIH), bilan complet à ouvrir." }
]

export const A2_SESSION_COUNTS: ReadonlyArray<{
  readonly period: string
  readonly total: number
  readonly detail: string
  readonly sourceIds: ReadonlyArray<string>
}> = [
  {
    period: "1805–1806",
    total: 141,
    detail: "66 séances du Conseil général, 52 du Comité central, 15 du Comité des livres et portefeuilles, 8 du Comité des billets.",
    sourceIds: ["BF-017", "BF-018"]
  },
  {
    period: "1925",
    total: 103,
    detail: "84 séances du Conseil général, 18 du Comité des livres et portefeuilles, 1 du Comité spécial.",
    sourceIds: ["P2-001"]
  },
  {
    period: "1936",
    total: 72,
    detail: "50 séances du Conseil général, 20 du Comité permanent (créé par la loi du 24 juillet), 2 du Comité des livres et portefeuilles.",
    sourceIds: ["P2-002", "P2-003"]
  }
]

/**
 * Annexe A3 — Plan de tir en salle de lecture, fortunes/rivalités et question coloniale
 */
export interface ReadingRoomTarget {
  readonly depot: string
  readonly cote: string
  readonly objective: string
  readonly status: "localise" | "lu"
}

export const A3_READING_ROOM_PLAN: ReadonlyArray<ReadingRoomTarget> = [
  {
    depot: "Archives historiques BdF (SPAHI)",
    cote: "1245200215 AR 4 à AR 469",
    objective: "Situations générales quotidiennes : ventilation exacte du portefeuille de septembre–décembre 1805 entre papier du Trésor et papier commercial.",
    status: "localise"
  },
  {
    depot: "Archives historiques BdF (SPAHI)",
    cote: "1069198802 AR 7 à AR 21",
    objective: "Cartons « Avances à l'État » 1924–1926 : correspondance Robineau–Herriot et suivi quotidien du dépassement du plafond.",
    status: "localise"
  },
  {
    depot: "Archives historiques BdF (SPAHI)",
    cote: "1069199612 AR 7",
    objective: "Papiers du gouverneur Jean Tannery : séances et notes préparatoires de la hausse du taux à 6 % en mai 1935.",
    status: "localise"
  },
  {
    depot: "Gallica (BnF)",
    cote: "cb327033321",
    objective: "Contrôle primaire des six exercices manquants de 1800–1815 (An XIII, An XIV–1806, 1809, 1810, 1814, 1815) et des exercices 1908–1912.",
    status: "localise"
  },
  {
    depot: "ANMT Roubaix et Minutier central (AN)",
    cote: "57 AQ (Mallet), 44 AQ (Neuflize), MC/ET/X/882 (Perregaux)",
    objective: "Correspondances privées des régents fondateurs et inventaires après décès (Delessert, Hottinguer, Périer).",
    status: "localise"
  },
  {
    depot: "CAEF Savigny-le-Temple",
    cote: "Série F/30 (Mouvement général des Fonds)",
    objective: "Dossiers du Trésor sur 1924–1926 et 1935–1936, totalement absents de l'appareil de notes Lacroix-Riz (0 %).",
    status: "localise"
  }
]

export const A3_FORTUNES_SUMMARY: ReadonlyArray<{
  readonly name: string
  readonly role: string
  readonly verified: string
  readonly sourceIds: ReadonlyArray<string>
}> = [
  {
    name: "Benjamin Delessert (1773–1847)",
    role: "Régent de 1802 à 1847 (45 ans), banque et industrie sucrière",
    verified: "Succession supérieure à 11 millions de francs (dont 266 actions BdF) ; figure des survivants diversifiés dans l'industrie continentale et la Caisse d'épargne (1818).",
    sourceIds: ["CAP-001", "BF-031"]
  },
  {
    name: "Médéric Desprez (1764–1842)",
    role: "Régent (1800–1806), pivot des Négociants réunis",
    verified: "Actifs confisqués par décret impérial d'avril 1806 après la crise d'automne 1805 ; son éviction illustre la limite imposée aux spéculateurs sur marchés publics.",
    sourceIds: ["BF-017", "BF-018", "CAP-001"]
  },
  {
    name: "Jacques Récamier (1751–1830)",
    role: "Régent fondateur (1800–1805)",
    verified: "Dépose son bilan le 5 novembre 1805 pour un passif de 21 millions de francs ; Napoléon refuse le sauvetage public sollicité en sa faveur.",
    sourceIds: ["POL-002", "BF-018", "CAP-001"]
  },
  {
    name: "Famille de Rothschild",
    role: "Absente de 1800–1815 ; fauteuil 9 de 1855 à 1936",
    verified: "En 1808, la maison de Francfort doit 58 121 F à la succession Perregaux (MC/ET/X/882). Alphonse entre au Conseil de régence le 25 janvier 1855 ; Édouard y siège jusqu'en juillet 1936.",
    sourceIds: ["ARC-001", "BF-031", "P2-002"]
  }
]

export interface PrivateArchiveLead {
  readonly id: string
  readonly fonds: string
  readonly cote: string
  readonly depot: string
  readonly region: "etranger" | "france_banques" | "france_politique"
  readonly dates: string
  readonly whyItMatters: string
  readonly access: string
  readonly url: string
}

export const PRIVATE_ARCHIVE_LEADS: ReadonlyArray<PrivateArchiveLead> = [
  {
    id: "pa-1",
    fonds: "The Baring Archive (Northbrook Papers et Plan « SD »)",
    cote: "NP/1/B8 (Plan « SD » annoté 7 oct. 1805) · NP/1/B19–20 (Lord Grenville) · NP/1/A19/05 · NP/1/A3/18 (12 mars 1806) · HC7 (post-1820)",
    depot: "The Baring Archive (Londres)",
    region: "etranger",
    dates: "1783–1903",
    whyItMatters:
      "Centre londonien du montage des piastres mexicaines : lettres ostensibles et privées, licences britanniques, frégates royales et rôle d'Alexander Baring, alors directeur de la Bank of England (1805–1817).",
    access: "Partiellement numérisé (Preservica) et sur rendez-vous (Londres)",
    url: "https://baring.access.preservica.com/"
  },
  {
    id: "pa-2",
    fonds: "Archief van de Firma Hope & Co.",
    cote: "Toegangsnummer 735 (185 mètres linéaires)",
    depot: "Stadsarchief Amsterdam (Pays-Bas)",
    region: "etranger",
    dates: "1679–1981",
    whyItMatters:
      "Premier gisement européen sur les coulisses de 1803–1808 : lettres intégrales de Labouchère et Hope avec Baring, Ouvrard, Barbé-Marbois et Parish.",
    access: "Libre sur place ; inventaire en ligne",
    url: "https://www.amsterdam.nl/stadsarchief/stukken/geld/louisiana-purchase/"
  },
  {
    id: "pa-3",
    fonds: "British Library (Lettres Perregaux et Auckland Papers)",
    cote: "Add MS 45691 (Perregaux-Laffitte 1804–07) · Add MS 28060 · Add MS 54224 · Add MS 34412–34471",
    depot: "British Library (Londres)",
    region: "etranger",
    dates: "1785–1807",
    whyItMatters:
      "Contournement de la destruction des papiers Perregaux : lettres originales à Carmarthen, Lord Auckland et aux prisonniers britanniques à Verdun.",
    access: "Libre sur Reader Pass (BL Londres)",
    url: "https://searcharchives.bl.uk/catalog/040-001959713"
  },
  {
    id: "pa-4",
    fonds: "Société typographique de Neuchâtel (327 lettres de Perregaux)",
    cote: "MS 1192 (ff. 7–675)",
    depot: "BPUN Neuchâtel (Suisse)",
    region: "etranger",
    dates: "1769–1783",
    whyItMatters:
      "327 lettres originales de Jean-Frédéric Perregaux : gisement épistolaire sur son implantation parisienne et ses réseaux suisses avant 1789.",
    access: "Libre à Neuchâtel ; base métadonnées en ligne",
    url: "https://fbtee.westernsydney.edu.au/stn/interface/browse.php?id=cl1684&t=client"
  },
  {
    id: "pa-5",
    fonds: "Trinity College Cambridge (Lettre Perregaux et Sérurier)",
    cote: "Crewe MS/11/f. 15 (19 janv. 1798, lue) · Add. MS c/66/42 (13 mars 1806)",
    depot: "Trinity College Library (Cambridge)",
    region: "etranger",
    dates: "1798 et 1806",
    whyItMatters:
      "Transcription intégrale en ligne d'une lettre de Perregaux au ministre Ramel-Nogaret et lettre du maréchal Sérurier en pleine crise de mars 1806.",
    access: "Catalogue et transcription en ligne",
    url: "https://archives.trin.cam.ac.uk/index.php/letter-from-jean-frederic-perregaux-to-dominique-vincent-ramel-nogaret"
  },
  {
    id: "pa-6",
    fonds: "Banque Mallet Frères & Cie",
    cote: "57 AQ et 2003 056 (dont 2003 056 267 : correspondances 1791–1809)",
    depot: "ANMT (Roubaix)",
    region: "france_banques",
    dates: "1714–1999",
    whyItMatters:
      "Principal gisement français d'une maison fondatrice : 285 ans d'archives de la famille qui a tenu le 3e fauteuil de régent sans interruption de 1800 à 1936.",
    access: "Privé, sur autorisation du déposant",
    url: "http://www.archivesnationales.culture.gouv.fr/camt/fr/egf/listeAlpha1.html"
  },
  {
    id: "pa-7",
    fonds: "Banque Greffulhe (Greffulhe, Montz & Cie)",
    cote: "61 AQ/1 à 61 AQ/383 (+ T//1710 à Paris)",
    depot: "Archives nationales (Pierrefitte-sur-Seine)",
    region: "france_banques",
    dates: "1736–1867",
    whyItMatters:
      "Conservé à Pierrefitte (non à Roubaix). Correspondances européennes, arbitrages franco-genevois-hollandais et emprunts de 1816 avec Baring et Hope.",
    access: "Libre (salle de lecture AN)",
    url: "https://francearchives.gouv.fr/fr/facomponent/5edbe142b06dc72a7dd22a69cbc9b604aa183cdf"
  },
  {
    id: "pa-8",
    fonds: "Fonds Ouvrard-Rochechouart-La Rochejacquelein",
    cote: "164 AQ (2 mètres linéaires)",
    depot: "ANMT (Roubaix)",
    region: "france_banques",
    dates: "1613–1907",
    whyItMatters:
      "Archives personnelles de Gabriel-Julien Ouvrard : dossiers financiers, créances et contentieux postérieurs à 1806.",
    access: "Librement communicable",
    url: "https://www2.assemblee-nationale.fr/sycomore/fiche/9175"
  },
  {
    id: "pa-9",
    fonds: "Compagnie des mines d'Anzin",
    cote: "49 AQ (12–16) · 40 AS 251 · AN F/14/7820–7822",
    depot: "ANMT (Roubaix) et Centre historique minier de Lewarde",
    region: "france_banques",
    dates: "1720–1990",
    whyItMatters:
      "Pivot industriel commun où siègent Périer, Le Couteulx, Sabatier et Desprez après le rachat de 46,18 % en 1795.",
    access: "Libre (selon fonds)",
    url: "https://archives-nationales-travail.culture.gouv.fr/Mediatheque/Images/Expo-mines2/Synopsis-de-l-exposition"
  },
  {
    id: "pa-10",
    fonds: "Fonds château de Vizille et famille Périer (+ Chaper)",
    cote: "AD Isère 11 J (dont 11 J 30) et 3 E 3509–3510 · BM Grenoble R 90564",
    depot: "AD Isère et BM Grenoble",
    region: "france_banques",
    dates: "1741–1931",
    whyItMatters:
      "Plus de 1 000 lettres familiales des frères Périer (Scipion, Casimir, Augustin), biens nationaux et liquidation de la succession de 1801.",
    access: "Libre (inventaire Blanc et Chomel 1985)",
    url: "https://web.archive.org/web/20151007064521/http:/www.archives-isere.fr/2887-archives-privees-personnelles-et-familiales.htm"
  },
  {
    id: "pa-11",
    fonds: "Papiers Mollien, Gaudin, Roederer et Sieyès",
    cote: "AN 132 AP (Mollien) · 188 AP (Gaudin) · 29 AP (Roederer) · 284 AP (Sieyès, lettre Perregaux juin 1799)",
    depot: "Archives nationales (Pierrefitte-sur-Seine)",
    region: "france_politique",
    dates: "1799–1815",
    whyItMatters:
      "Côté État : préparation du 18 Brumaire, lettres de banquiers reçues au ministère, liquidation des Négociants réunis et genèse de la loi du 22 avril 1806.",
    access: "Libre (AN Pierrefitte)",
    url: "https://www.siv.archives-nationales.culture.gouv.fr/siv/NP/FRAN_NP_050538"
  },
  {
    id: "pa-12",
    fonds: "Dossier Perregaux (Affaires étrangères) et Fonds Marmont",
    cote: "Archives diplomatiques 460PAAP/48 (numérisé) · AM Châtillon-sur-Seine (Marmont)",
    depot: "Archives diplomatiques (La Courneuve) et Châtillon-sur-Seine",
    region: "france_politique",
    dates: "1774–1852",
    whyItMatters:
      "Dossier diplomatique Perregaux consultable en ligne et papiers privés de son gendre le maréchal Marmont (dot de 1 M F et affaires industrielles).",
    access: "460PAAP/48 en ligne ; Marmont libre sur place",
    url: "https://archivesdiplomatiques.diplomatie.gouv.fr/ark:/14366/nxjphvwc365f/f478886c-52d6-4565-bb8b-71f8470e9b37"
  },
  {
    id: "pa-13",
    fonds: "Archivo Histórico del Banco de España et AHN Madrid",
    cote: "repositorio.bde.es (6 mémoires 17624, 20251–20255) · AHBE 022693, 000194, 022696, Caja 1072 · AHN Estado leg. 3446/1 (Ocáriz)",
    depot: "Banco de España et AHN (Madrid)",
    region: "etranger",
    dates: "1782–1814",
    whyItMatters:
      "Tranche le procès Le Couteulx (spéculation 1788–1791 et avance royaliste Ocáriz 1792–1793) et documente les traités Godoy, Ouvrard et Consolidación vus de Madrid.",
    access: "6 mémoires numérisés en ligne (repositorio.bde.es) ; legajos sur place",
    url: "https://repositorio.bde.es/"
  },
  {
    id: "pa-14",
    fonds: "Staatsarchiv Zürich (Maison Hottinger et réseau zurichois)",
    cote: "StAZH Z 1256 (Hottinger älter und Compagnie, 1743–1813) · Z 1249 (Escher) · X 169.9 c / X 198.14 (Usteri)",
    depot: "Staatsarchiv des Kantons Zürich (Suisse)",
    region: "etranger",
    dates: "1743–1818",
    whyItMatters:
      "Base arrière zurichoise de Jean-Conrad Hottinguer et du syndicat Usteri, Escher, Ott & Co. qui a financé son installation à Paris.",
    access: "Libre sur place à Zurich ; catalogue en ligne",
    url: "https://archives-quickaccess.ch/stazh"
  }
]

export const A3_WORKFILES: ReadonlyArray<WorkfileLink> = [
  W("07-fortunes-et-rivalites-capitalistes-1796-1815.md", "Fortunes et rivalités 1796–1815 (07)"),
  W("09-archives-privees-et-intrigues-fondateurs.md", "24 fonds privés (09)"),
  W("10-discours-1803-1806-et-question-coloniale.md", "Discours 1803–1806 et question coloniale (10)"),
  W("18-archives-etrangeres-londres-amsterdam-1796-1815.md", "Archives Londres et Amsterdam (18)"),
  W("19-archives-etrangeres-suisse-espagne-1785-1818.md", "Archives Suisse et Espagne (19)")
]
