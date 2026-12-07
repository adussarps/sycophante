import type {
  DossierEntrySpec,
  DossierNavItem,
  DossierTimelineSpec,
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
  { id: "d1_entree", kind: "entry", code: "00", shortTitle: "Grande frise" },
  {
    id: "d1_s1",
    kind: "section",
    code: "1",
    dateLabel: "1800",
    shortTitle: "Le contrat privé",
    question:
      "Qui apporte l'argent, qui tient les clés, et pourquoi l'arrêté du 18 janvier ne crée-t-il rien ?"
  },
  {
    id: "d1_s3",
    kind: "section",
    code: "2",
    dateLabel: "Sept. 1805",
    shortTitle: "La caisse vide",
    question:
      "Quand il ne reste que 1,2 million en cave face à 79 millions de billets, que font les régents ?"
  },
  {
    id: "d1_s4",
    kind: "section",
    code: "3",
    dateLabel: "Avr. 1806",
    shortTitle: "La tutelle",
    question:
      "L'action chute à 1 077 francs cinq jours avant l'installation de Crétet : que prend Napoléon ?"
  },
  {
    id: "d1_s5",
    kind: "section",
    code: "4",
    dateLabel: "1848–1865",
    shortTitle: "Le monopole national",
    question:
      "Comment la révolution de 1848 offre-t-elle en six semaines le monopole national à la « Banque de Paris » ?"
  },
  {
    id: "d1_s6",
    kind: "section",
    code: "5",
    dateLabel: "1871–1913",
    shortTitle: "La Commune et la redevance",
    question:
      "Pourquoi la Banque remet-elle 16,7 millions à la Commune, 257 millions à Versailles, et 227 millions de dividendes ?"
  },
  {
    id: "d1_s7",
    kind: "section",
    code: "6",
    dateLabel: "Avr. 1925",
    shortTitle: "Le chiffre",
    question:
      "Sans fermer un seul guichet ni relever son taux, comment la Banque précipite-t-elle la chute d'Herriot ?"
  },
  {
    id: "d1_s8",
    kind: "section",
    code: "7",
    dateLabel: "1935–1945",
    shortTitle: "La réforme",
    question:
      "Pourquoi la Régence bloque-t-elle Flandin en mai 1935, vote-t-elle 24 milliards à Blum en juin 1936, puis perd ses sièges ?"
  },
  {
    id: "d1_s2",
    kind: "transversal",
    code: "T1",
    dateLabel: "Débats",
    shortTitle: "Ce qui est contesté",
    question:
      "Sur quels points précis la mémoire officielle, Guillemin et Lacroix-Riz cèdent-ils devant les pièces ?"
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
 * Entrée du Dossier 01.
 */
export const DOSSIER01_ENTRY: DossierEntrySpec = {
  code: "01",
  title: "Banque de France, 1796–1945",
  question:
    "Née privée en 1800 pour tenir l'État à distance, placée sous gouverneur en 1806, capable de faire chuter un gouvernement en 1925 : qui tient l'autre, de l'État ou de la Banque ?",
  answer:
    "L'État l'emporte trois fois par la loi : le 22 avril 1806 retire la direction aux régents pour la confier à un gouverneur nommé par l'Empereur, le 24 juillet 1936 retire les banquiers du Conseil général, le 2 décembre 1945 retire le capital aux actionnaires. En avril 1925, la Banque exerce une pression documentée en publiant un chiffre jusque-là masqué, sans fermer ses guichets, suivie de la chute d'Herriot au Sénat le 10 avril.",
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
  firstSectionLabel: "Ouvrir l'épisode 1 (1800)",
  updatedLabel: "Mis à jour déc. 2026"
}

export const DOSSIER01_TIMELINE: DossierTimelineSpec = {
  spanLabel: "1796–1945",
  storyIn30s: [
    {
      period: "1800–1806",
      text: "Après trois faillites du papier au XVIIIe siècle, sept banquiers ouvrent une banque privée à Paris en 1800. Après la crise de trésorerie de 1805, Napoléon lui impose un gouverneur d'État muni d'un veto absolu."
    },
    {
      period: "1848–1865",
      text: "La crise de 1848 permet à l'État d'absorber les banques régionales dans la Banque de France : elle obtient le monopole national du billet en échange de prêts au Trésor."
    },
    {
      period: "1871–1913",
      text: "Pendant la Commune, la Banque verse 16,7 millions à Paris et 257 millions à Versailles, tout en distribuant des dividendes records ; à partir de 1897, la République prélève une redevance croissante."
    },
    {
      period: "1925–1945",
      text: "En avril 1925, la publication d'un dépassement jusque-là masqué fait chuter le gouvernement Herriot. En juillet 1936, le Front populaire écarte les banquiers du Conseil, avant la nationalisation totale en décembre 1945."
    }
  ],
  stripTitle: "Taux d'escompte officiel aux crises clés (1800–1936)",
  stripSubtitle:
    "Courbe des taux officiels vérifiés sur pièces (BF-001, BF-031, Webstat P2-005) : de la baisse impériale à 4 % au pic de 1857 (10 %) puis aux coups de frein de 1925 (7 %) et mai 1935 (6 %).",
  stripUnit: "Taux officiel en % · cliquer un jalon",
  stripPoints: [
    { year: "1800", label: "Contrat privé", value: 6, targetId: "d1_s1" },
    { year: "1805", label: "Caisse vide", value: 6, targetId: "d1_s3", alert: true },
    { year: "1807", label: "Tutelle 4 %", value: 4, targetId: "d1_s4" },
    { year: "1857", label: "Pic 10 %", value: 10, targetId: "d1_s5", alert: true },
    { year: "1871", label: "Commune", value: 6, targetId: "d1_s6" },
    { year: "1897", label: "Encaisse-or", value: 2, targetId: "d1_s6" },
    { year: "1925", label: "Faux bilans", value: 7, targetId: "d1_s7", alert: true },
    { year: "1935", label: "Crise Flandin", value: 6, targetId: "d1_s8", alert: true },
    { year: "1936", label: "Réforme 2 %", value: 2, targetId: "d1_s8" }
  ],
  episodes: [
    {
      id: "d1_s1",
      startYear: 1800,
      endYear: 1803,
      dateLabel: "1800–1803",
      code: "1",
      title: "Le contrat privé",
      question:
        "Qui apporte l'argent, qui tient les clés, et pourquoi l'arrêté du 18 janvier ne crée-t-il rien ?",
      summary:
        "Le 13 février 1800, sept banquiers fondent une société particulière au capital privé mais amorcée par 5 000 actions de la Caisse d'amortissement ; en 1803, l'État leur accorde le monopole parisien contre un plafond de dividende à 6 %.",
      whatChanges:
        "Sept banquiers privés fondent une société indépendante pour prêter aux commerçants parisiens ; en 1803, Bonaparte leur accorde le monopole du billet à Paris contre un dividende plafonné.",
      triggersNext:
        "En reliant la jeune banque au financement de la Grande Armée, l'État la soumet aussitôt à la pression directe de ses dépenses militaires.",
      quote:
        "On ne voit de ressource que dans l'existence d'une banque formée par une association de particuliers et hors de la dépendance du gouvernement.",
      quoteSourceId: "POL-001",
      quoteCote: "Bulletin de police du 19 janvier 1800 · AN F/7 (Aulard t. 1, p. 98)",
      quotePage: 98,
      quoteKind: "archive",
      depthLabel: "4 pièces · fac-similé · 1 graphique",
      contestedTargetId: "d1_s2",
      contestedTag: "Récit confronté"
    },
    {
      id: "d1_s3",
      startYear: 1805,
      endYear: 1806,
      dateLabel: "Sept. 1805 – Janv. 1806",
      code: "2",
      title: "La caisse vide",
      question:
        "Quand il ne reste que 1,2 million en cave face à 79 millions de billets, que font les régents ?",
      summary:
        "Épuisée par le papier du Trésor escompté pour la Grande Armée, la Banque rationne ses remboursements le 24 septembre 1805 et demande aux Domaines de bloquer l'enregistrement des protêts.",
      whatChanges:
        "Saturée par les reconnaissances de dette du Trésor, la Banque n'a plus que 1,2 million de francs de pièces en cave face à 79 millions de billets et rationne ses guichets.",
      triggersNext:
        "Sitôt rentré d'Austerlitz, Napoléon décide de retirer aux banquiers privés la direction quotidienne de l'établissement.",
      quote:
        "Voilà, Sire, pourquoi avec un excédent de plus de Cinquante millions en valeurs de toute solidité, nous n'avons en ce moment qu'environ Douze cent mille francs en numéraire.",
      quoteSourceId: "BF-017",
      quoteCote: "Lettre de Perregaux à Napoléon, 23 sept. 1805 · ABF Reg. 3, f° 278",
      quoteKind: "archive",
      depthLabel: "3 pièces · procès-verbaux manuscrits · 1 graphique"
    },
    {
      id: "d1_s4",
      startYear: 1806,
      endYear: 1814,
      dateLabel: "Avr. 1806 – 1814",
      code: "3",
      title: "La tutelle",
      question:
        "L'action chute à 1 077 francs cinq jours avant l'installation de Crétet : que prend Napoléon ?",
      summary:
        "La loi du 22 avril 1806 place un gouverneur assermenté à veto absolu et trois receveurs généraux au Conseil ; le décret de 1808 garantit 6 % aux porteurs, avant la mobilisation fiscale de 1811–1814.",
      whatChanges:
        "Un gouverneur nommé par l'Empereur préside désormais le Conseil et peut bloquer toute décision, tandis que les actionnaires reçoivent un dividende garanti d'au moins 6 %.",
      triggersNext:
        "Ce compromis hybride — capitaux privés, direction d'État — tient quarante ans à Paris mais reste contesté par les banques régionales.",
      quote:
        "Le Gouverneur présidera le Conseil général de la Banque et tous les Comités ; nulle délibération ne pourra être exécutée si elle n'est revêtue de sa signature.",
      quoteSourceId: "BF-003",
      quoteCote: "Loi du 22 avril 1806, art. 19 · Législation BdF, p. 16",
      quotePage: 16,
      quoteKind: "statute",
      depthLabel: "4 pièces · fac-similé · 1 graphique 2 panneaux",
      contestedTargetId: "d1_s2",
      contestedTag: "Récit confronté"
    },
    {
      id: "d1_s5",
      startYear: 1848,
      endYear: 1865,
      dateLabel: "1848–1865",
      code: "4",
      title: "Le monopole national",
      question:
        "Comment la révolution de 1848 offre-t-elle en six semaines le monopole national à la « Banque de Paris » ?",
      summary:
        "Face à la panique de mars 1848, le Gouvernement provisoire fusionne les neuf banques départementales dans la Banque de France contre 150 millions de prêts ; le Second Empire double son capital en 1857 puis liquide la Banque de Savoie en 1865.",
      whatChanges:
        "La crise de 1848 balaie les neuf banques d'émission de province, fusionnées dans la Banque de France qui devient l'unique émetteur de billets sur tout le territoire.",
      triggersNext:
        "Devenue monopole national incontournable, la Banque se retrouve au cœur de la guerre de 1870 et de l'affrontement entre la Commune et Versailles.",
      quote:
        "L'association formée à Paris sous le nom de BANQUE DE FRANCE aura le privilège exclusif d'émettre des billets de Banque aux conditions énoncées par la présente Loi.",
      quoteSourceId: "BF-002",
      quoteCote: "Loi du 24 germinal an XI, art. 1er · point de départ parisien",
      quotePage: 7,
      quoteKind: "statute",
      depthLabel: "2 pièces · 1 graphique · 1848–1865"
    },
    {
      id: "d1_s6",
      startYear: 1871,
      endYear: 1913,
      dateLabel: "1871–1913",
      code: "5",
      title: "La Commune et la redevance",
      question:
        "Pourquoi la Banque remet-elle 16,7 millions à la Commune, 257 millions à Versailles, et 227 millions de dividendes ?",
      summary:
        "Sous le cours forcé de 1870–1877, le service de trésorerie à 1 % coexiste avec des dividendes records (360,81 F brut en 1873). À partir de 1897, la République reprend un tiers du surplus partagé par redevance et avances gratuites.",
      whatChanges:
        "La Banque traverse la Commune sans réquisition puis encaisse des profits records ; à partir de 1897, la République lui impose une redevance fiscale croissante et des avances gratuites.",
      triggersNext:
        "La guerre de 1914–1918 fait ensuite exploser les avances à l'État et les billets en circulation jusqu'au plafond légal de 41 milliards.",
      quote:
        "Enlevez la confiance, et le billet de banque n'est plus qu'un assignat.",
      quoteSourceId: "BF-031",
      quoteCote: "Charles Beslay, mars 1871 · cité par Maxime Du Camp (1878)",
      quoteKind: "archive",
      depthLabel: "3 blocs · série DFIH 1815–1913 · 1 graphique"
    },
    {
      id: "d1_s7",
      startYear: 1925,
      endYear: 1925,
      dateLabel: "Avr. 1925",
      code: "6",
      title: "Le chiffre",
      question:
        "Sans fermer un seul guichet ni relever son taux, comment la Banque précipite-t-elle la chute d'Herriot ?",
      summary:
        "Après treize mois de bilans ajustés, le gouverneur Robineau, Rothschild et Wendel saisissent l'Élysée (6 avril), transmettent leur lettre aux commissions du Parlement (7 avril) et publient le bilan réel à 43 milliards (9 avril).",
      whatChanges:
        "Après treize mois de bilans ajustés pour masquer le dépassement du plafond légal de billets, la Banque publie soudain le chiffre réel (43 milliards), exposant le gouvernement devant le Sénat.",
      triggersNext:
        "Cet épisode ancre l'image d'un « mur d'argent » et nourrit dix ans de conflit politique autour du pouvoir des régents.",
      quote:
        "la présente lettre doit être portée à la connaissance des Commissions financières du Parlement, en même temps que le texte de cette convention",
      quoteSourceId: "P2-001",
      quoteCote: "PVCG 7 avril 1925 · ABF 1069201116 AR 57, Reg. 113, f° 221",
      quoteKind: "archive",
      depthLabel: "2 pièces · clause 1805 / 1925 · 1 graphique",
      contestedTargetId: "d1_s2",
      contestedTag: "Récit confronté"
    },
    {
      id: "d1_s8",
      startYear: 1935,
      endYear: 1945,
      dateLabel: "1935–1945",
      code: "7",
      title: "La réforme",
      question:
        "Pourquoi la Régence bloque-t-elle Flandin en mai 1935, vote-t-elle 24 milliards à Blum en juin 1936, puis perd ses sièges ?",
      summary:
        "Le veto par le taux frappe Flandin en mai 1935 (2,5 % à 6 % en cinq jours). Un an plus tard, la Régence vote à l'unanimité les avances au Front populaire avant que la loi du 24 juillet 1936 n'évince les banquiers du Conseil.",
      whatChanges:
        "La Banque hausse brutalement son taux contre Flandin en mai 1935, puis cède devant le Front populaire : la loi du 24 juillet 1936 retire les banquiers du Conseil, avant la nationalisation totale en 1945.",
      triggersNext:
        "Vers le Dossier 02 : devenue propriété intégrale de l'État au 1er janvier 1946, la Banque de France entre dans l'ère du Circuit du Trésor.",
      quote:
        "Tous les Effets de la dette flottante émis par le Trésor public et venant à échéance dans un délai de trois mois au maximum sont admis sans limitation au réescompte de l'Institut d'Émission, sauf au profit du Trésor public.",
      quoteSourceId: "P2-003",
      quoteCote: "Loi du 24 juillet 1936, art. 13 · Législation BdF, p. 209",
      quotePage: 209,
      quoteKind: "statute",
      depthLabel: "3 pièces · fac-similé · 1 graphique quotidien",
      contestedTargetId: "d1_s2",
      contestedTag: "Récit confronté"
    }
  ],
  transversals: [
    {
      id: "d1_s2",
      kind: "confrontation",
      kicker: "Banc de confrontation",
      title: "Ce qui est contesté",
      summary:
        "Mémoire institutionnelle (1806, 2025), Henri Guillemin (1969) et Annie Lacroix-Riz (2016, 2018) passés au crible des procès-verbaux et lois.",
      sourceIds: ["BF-001", "BF-003", "BF-022", "BF-023"]
    },
    {
      id: "d1_a1",
      kind: "balance",
      kicker: "Historiographie",
      title: "Neuf énoncés et sept écoles",
      summary:
        "Tableau des neuf écarts constatés sur pièces, panorama des sept courants et règle critique sur les archives policières.",
      sourceIds: ["BF-015", "BF-022", "BF-023"]
    },
    {
      id: "d1_a2",
      kind: "balance",
      kicker: "Contrôle et audit",
      title: "10 exercices contrôlés et 69 notes auditées",
      summary:
        "Vérification primaire 1800–1815, recensement des 316 séances numérisées et audit des 69 notes d'archives Lacroix-Riz.",
      sourceIds: ["BF-019", "BF-030", "P2-002"]
    }
  ],
  annexes: [
    {
      id: "d1_a1",
      kind: "annex",
      kicker: "A1",
      title: "Les récits et l'écart",
      summary: "Neuf énoncés confrontés, sept écoles et règle policière."
    },
    {
      id: "d1_a2",
      kind: "annex",
      kicker: "A2",
      title: "Inventaire et contrôle",
      summary: "Bordereau, 10/16 exercices 1800–1815 et audit Lacroix-Riz."
    },
    {
      id: "d1_a3",
      kind: "annex",
      kicker: "A3",
      title: "Archives et chantiers ouverts",
      summary: "Plan de tir en salle, 24 fonds privés et question coloniale."
    }
  ]
}

export interface Dossier01SectionSpec {
  readonly code: string
  readonly dateLabel?: string
  readonly title: string
  readonly question: string
  readonly answer: string
  readonly contestedTargetId?: string
  readonly contestedTag?: string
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
  dateLabel: "1800–1803",
  title: "Le contrat privé",
  question:
    "Qui apporte l'argent, qui tient les clés, et pourquoi l'arrêté du 18 janvier ne crée-t-il rien ?",
  answer:
    "Sept banquiers signent un contrat privé le 13 février 1800 et gardent tous les sièges de direction, pendant que la Caisse d'amortissement fournit cinq millions sur les fonds de cautionnement. L'arrêté consulaire du 28 nivôse dépose des fonds dans une banque à venir ; il ne la fonde pas.",
  contestedTargetId: "d1_s2",
  contestedTag: "Récit confronté",
  evidenceBlocks: [
    {
      contextBefore:
        "La mémoire institutionnelle retient la date du 18 janvier 1800 (28 nivôse an VIII) comme acte de naissance par décret. Sur le plan juridique, l'arrêté consulaire ordonne seulement à la Caisse d'amortissement (la caisse publique qui reçoit les dépôts de garantie des percepteurs) de verser ses fonds dans la banque à venir et d'y acheter 5 000 actions de 1 000 francs chacune (soit 5 millions de francs). Vingt-six jours plus tard, sept négociants et banquiers — Perregaux, Le Couteulx-Canteleu, Mallet, Demautort, Périer, Perrée et Robillard — signent des statuts de société particulière enregistrés au Tribunal de commerce, sans aucun représentant de l'État.",
      pieceHeading: "Statuts primitifs du 24 pluviôse an VIII (13 février 1800), art. 15 et 26",
      sourceId: "BF-001",
      cote: "Législation relative à la Banque de France, 1800–1936",
      folio: "pp. 2–6, art. 15 et 26",
      page: 2,
      date: "13 février 1800",
      quoteKind: "statute",
      pieceSays:
        "ART. 15. Le Conseil général élit un Comité central composé de trois de ses membres. Ce Comité est spécialement et privativement chargé de l'ensemble des opérations de la Banque. […] ART. 26. Les présents Statuts serviront d'acte d'union entre les actionnaires […] ils seront enregistrés au Tribunal de commerce de Paris.",
      pieceContext:
        "Huit des quinze premiers régents proviennent directement de la Caisse des comptes courants fondée en 1796, qui apporte ses locaux de l'hôtel Massiac et 24,56 millions de francs d'actifs (CAP-001). Sur les 7 590 actions effectivement payées et rémunérées en An VIII, l'État en détient 5 000 via la Caisse d'amortissement (alimentée par les cautionnements obligatoires des receveurs d'impôts), mais ne siège ni au Comité central ni au Conseil de régence.",
      conclusion:
        "L'État fournit la trésorerie d'amorçage, mais la société est fondée et gouvernée par un contrat privé enregistré au Tribunal de commerce."
    },
    {
      contextBefore:
        "Les rapports quotidiens du ministère de la Police générale éclairent la contrainte de crédit qui s'impose au lendemain de l'arrêté du 28 nivôse : quatre ans après le mandat territorial, la place de Paris se défie de toute banque publique.",
      pieceHeading: "Bulletins de police des 19 et 23 janvier 1800",
      sourceId: "POL-001",
      cote: "Archives nationales, F/7 (édition Aulard, t. 1)",
      folio: "pp. 98 et 108",
      page: 98,
      date: "19 & 23 janvier 1800",
      quoteKind: "archive",
      pieceSays:
        "On ne voit de ressource que dans l'existence d'une banque formée par une association de particuliers et hors de la dépendance du gouvernement.",
      pieceContext:
        "Quatre jours plus tard (23 janvier, p. 108), le rapport ajoute que les négociants « insinuent qu'elle ne peut inspirer de confiance, puisqu'elle tiendra au gouvernement ». Lorsque Bonaparte avait réuni les banquiers parisiens le 24 novembre 1799 pour obtenir 12 millions d'urgence, ceux-ci n'avaient avancé que 3 millions (CAP-001).",
      conclusion:
        "L'indépendance statutaire de février 1800 répond aussi à une contrainte de marché : une banque d'État n'aurait pas trouvé de souscripteurs.",
      cannotDraw:
        "Les bulletins de Fouché mesurent l'état d'esprit du commerce parisien rapporté à la police ; les papiers personnels de Perregaux ayant disparu avant 1808, ils ne documentent pas les négociations tenues chez le ministre Gaudin."
    },
    {
      contextBefore:
        "Trois ans après la fondation, l'État accorde le premier monopole légal parisien pour quinze ans, impose la liquidation des caisses concurrentes et pose un premier plafond au dividende.",
      pieceHeading: "Loi du 24 germinal an XI (14 avril 1803), art. 1er et 8",
      sourceId: "BF-002",
      cote: "Législation relative à la Banque de France, 1800–1936",
      folio: "pp. 7–10, art. 1, 8, 9, 28 et 30",
      page: 7,
      date: "14 avril 1803",
      quoteKind: "statute",
      pieceSays:
        "ARTICLE PREMIER. L'association formée à Paris sous le nom de BANQUE DE FRANCE aura le privilège exclusif d'émettre des billets de Banque aux conditions énoncées par la présente Loi. […] ART. 8. Le dividende annuel, à compter du 1er vendémiaire an XIII, ne pourra excéder six pour cent pour chaque action de mille francs […] Le fonds de réserve sera converti en cinq pour cent consolidés.",
      pieceContext:
        "Le capital statutaire est porté de 30 à 45 millions de francs germinal (défini la même année par un poids fixe d'argent et d'or, alors qu'un ouvrier qualifié gagne environ 2 à 3 francs par jour) et l'article 30 impose aux caisses concurrentes de retirer leurs billets avant le 1er vendémiaire an XII, mais la direction reste intégralement aux mains des quinze régents.",
      conclusion:
        "En 1803, l'État vend le monopole parisien et capture le surplus de bénéfice en dette publique, sans encore prendre la direction exécutive."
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
 * Volet transversal T1 — Ce qui est contesté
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
  code: "T1",
  title: "Ce qui est contesté",
  question:
    "Sur quels points précis la mémoire officielle, Guillemin et Lacroix-Riz cèdent-ils devant les pièces ?",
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
 * Section 3 — La caisse vide (sept. 1805 – janv. 1806)
 */
export const SECTION_3: Dossier01SectionSpec = {
  code: "2",
  dateLabel: "Sept. 1805 – Janv. 1806",
  title: "La caisse vide",
  question:
    "Quand il ne reste que 1,2 million en cave face à 79 millions de billets, que font les régents ?",
  answer:
    "Ils rationnent les paiements en espèces à un billet par porteur dès le 24 septembre 1805, demandent aux Domaines une défense confidentielle d'enregistrer les protêts, et tiennent quatre mois jusqu'aux contributions d'Austerlitz.",
  introParagraphs: [
    "En septembre 1805, Napoléon quitte Boulogne pour l'Allemagne. Le Trésor est à court d'espèces. Ses fournisseurs, les Négociants réunis, ont payé la Grande Armée avec des promesses de paiement sur les impôts futurs de l'Empire et les ont fait escompter par la Banque de France (la Banque leur avance des billets neufs contre ces titres, en retenant un intérêt). Le 23 septembre 1805, le papier du Trésor occupe l'essentiel du portefeuille ; les caves ne contiennent plus qu'environ 1 200 000 francs en pièces d'or et d'argent (l'encaisse métallique) face à des billets montant jusqu'à 79 millions de francs — soit moins de 2 % de couverture en métal."
  ],
  evidenceBlocks: [
    {
      contextBefore:
        "Deux jours après avoir admis encore 477 000 francs présentés par le ministre du Trésor (21 septembre, f° 276), le président Jean-Frédéric Perregaux adresse à Napoléon un aveu chiffré de l'épuisement de l'encaisse.",
      pieceHeading: "Lettre de Perregaux à Napoléon (23 septembre 1805) et séance du 24 septembre",
      sourceId: "BF-017",
      cote: "Archives historiques de la Banque de France, 1069201116 AR 2",
      folio: "Registre 3, f° 276–279",
      date: "23 & 24 septembre 1805",
      quoteKind: "archive",
      pieceSays:
        "L'Empressement que la Banque met toujours à escompter les obligations qui lui sont présentées par les principaux agents du Trésor et par le Trésor lui-même. […] Voilà, Sire, pourquoi avec un excédent de plus de Cinquante millions en valeurs de toute solidité, nous n'avons en ce moment qu'environ Douze cent mille francs en numéraire.",
      pieceContext:
        "Dès le lendemain (24 septembre, 2 vendémiaire an XIV, f° 276–277), le Conseil décide que les Caisses de Dépense ne paieront en espèces que « les appoints audessous de cinq cents francs » et « qu'un Billet à chacune des parties prenantes », tout en sollicitant des ministres une « défense confidentielle à tous les agents de l'administration des Domaines à Paris et aux environs d'enregistrer les protêts faute de payement ».",
      conclusion:
        "Pour éviter le dépôt de bilan formel après avoir absorbé le papier du Trésor, la banque privée rationne le remboursement en espèces et demande à l'État la suspension confidentielle des protêts."
    },
    {
      contextBefore:
        "À l'extérieur de l'hôtel Massiac, les bulletins quotidiens de Fouché suivent les files d'attente (jusqu'à 400 personnes à 9 heures), la perte de 8 à 10 % sur le billet en ville et un incident que les procès-verbaux de la Banque passent sous silence.",
      pieceHeading: "Bulletin de police n° 309 du 28 septembre 1805",
      sourceId: "POL-002",
      cote: "Archives nationales, F/7 (édition d'Hauterive, t. 2)",
      folio: "t. 2, pp. 104–105",
      page: 104,
      date: "28 septembre 1805",
      quoteKind: "archive",
      pieceSays:
        "Quelques-uns ont été arrêtés, et parmi eux se sont trouvés deux commissionnaires du caissier de M. Perregaux, ayant chacun un billet de 1 000 francs à changer. Le sieur Laffitte, associé de M. Perregaux, s'est présenté pour se disculper et a déclaré que c'était une erreur personnelle du caissier.",
      pieceContext:
        "Les billets cèdent 8 à 10 % en ville ; le 5 novembre 1805, le régent Jacques Récamier dépose son bilan pour 21 millions de francs après que Benjamin Delessert a fait couper les escomptes extraordinaires au Conseil.",
      conclusion:
        "La perte sur le billet, les commissionnaires pris dans la queue et la faillite d'un régent traduisent la rupture de confiance dès que la convertibilité à vue cesse."
    },
    {
      contextBefore:
        "La sortie de crise est enregistrée au Registre 4 : quatre mois jour pour jour après le rationnement, la Régence abroge ses arrêtés d'exception sans adresser de justification à l'Empereur.",
      pieceHeading: "Procès-verbaux du Conseil général des 25 et 29 janvier 1806",
      sourceId: "BF-018",
      cote: "Archives historiques de la Banque de France, 1069201116 AR 2",
      folio: "Registre 4, f° 16–20",
      date: "25 & 29 janvier 1806",
      quoteKind: "archive",
      pieceSays:
        "Sont rapportés : les arrêtés des 2, 3, 4 et 8 vendémiaire an 14 (24, 25, 26 et 30 sept. 1805) sur les remboursements, dividendes, comptes courants et escomptes ; les arrêtés des 16 et 17 brumaire (7 et 8 nov. 1805) organisant la distribution des bulletins de remboursement par les maires des 12 arrondissements de Paris ; et l'ordre de faire venir de la monnaie de cuivre dans un rayon de 60 lieues (à 6–8 % de perte de port).",
      pieceContext:
        "Le 29 janvier 1806, deux jours après le renvoi du ministre Barbé-Marbois aux Tuileries, le régent Médard Desprez siège encore au Comité d'escompte : la sanction impériale tombe en avril (confiscation de Desprez et loi du 22 avril).",
      conclusion:
        "Le rationnement court effectivement du 24 septembre 1805 au 25 janvier 1806 et précède de trois mois la reprise en main statutaire par la loi du 22 avril 1806."
    }
  ],
  closingParagraphs: [
    "La Banque n'a pas fait faillite. Elle a repris les paiements à vue en janvier 1806, dès que les contributions de guerre autrichiennes et le redressement du Trésor ont regarni ses caves. Mais le 22 avril 1806, la loi met fin au régime privé de 1800 : elle crée un gouverneur nommé par l'Empereur, doté d'un droit de veto absolu, et fait entrer trois receveurs généraux au Conseil général."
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
 * Section 4 — La tutelle (1806–1814)
 */
export const SECTION_4: Dossier01SectionSpec = {
  code: "3",
  dateLabel: "Avr. 1806 – 1814",
  title: "La tutelle",
  question:
    "L'action chute à 1 077 francs cinq jours avant l'installation de Crétet : que prend Napoléon ?",
  answer:
    "La direction exécutive entière : un gouverneur nommé et assermenté détient le veto absolu sur toute délibération (art. 19), trois receveurs généraux entrent au Conseil (art. 9), et le Conseil d'État statue sans recours (art. 21). En échange, le décret de 1808 garantit un plancher de 6 % aux actionnaires.",
  contestedTargetId: "d1_s2",
  contestedTag: "Récit confronté",
  evidenceBlocks: [
    {
      contextBefore:
        "Trois mois après la convocation aux Tuileries, la loi organique du 22 avril 1806 supprime le Comité central privé des régents et fixe l'architecture de la Banque pour cent trente ans.",
      pieceHeading: "Loi du 22 avril 1806, articles 19 et 21",
      sourceId: "BF-003",
      cote: "Législation relative à la Banque de France, 1800–1936",
      folio: "pp. 14–16, art. 9, 10, 12, 16, 19 et 21",
      page: 16,
      date: "22 avril 1806",
      quoteKind: "statute",
      pieceSays:
        "ART. 19. Nul effet ne pourra être escompté que sur la proposition du Conseil général et sur l'approbation formelle du Gouverneur. […] Le Gouverneur présidera le Conseil général de la Banque et tous les Comités ; nulle délibération ne pourra être exécutée si elle n'est revêtue de sa signature.",
      pieceContext:
        "L'article 9 impose trois receveurs généraux des contributions publiques parmi les quinze régents, le capital est doublé à 90 millions et l'article 21 confie au Conseil d'État la juridiction définitive et sans recours sur les infractions.",
      conclusion:
        "La loi retire aux régents la direction exécutive et place toute décision sous le veto permanent du représentant de l'État."
    },
    {
      contextBefore:
        "Cinq jours après que le bulletin de police n° 1094 du 8 mai 1806 a relevé la chute de l'action à 1 077,50 francs (« les régents avaient répondu que le moment n'était pas opportun » pour émettre les actions nouvelles), le premier gouverneur Emmanuel Crétet habille la reprise en main en simple ajustement de forme.",
      pieceHeading: "Discours d'installation du gouverneur Emmanuel Crétet (13 mai 1806)",
      sourceId: "BF-016",
      cote: "Yale Program on Financial Stability, article 1994 · AN F/7 (POL-002, 8 mai 1806)",
      folio: "pp. 2–3",
      page: 2,
      date: "13 mai 1806",
      quoteKind: "archive",
      pieceSays:
        "À cette circonstance près, la loi ne change rien aux institutions fondamentales de la Banque. […] l'innovation introduite dans l'administration de la Banque se réduit à une substitution du Gouverneur et des deux Sous-Gouverneurs au Comité central…",
      pieceContext:
        "Cinq jours plus tôt (POL-002, p. 353), la Bourse cotait les actions à 1 077 fr. 50 et la rente à 61 fr. 90, sanctionnant la reprise en main que Crétet présente comme anodine.",
      conclusion:
        "Les actionnaires lisent la loi de 1806 comme une prise de contrôle, à l'opposé de la formule apaisante du gouverneur et de la lecture de Guillemin."
    },
    {
      contextBefore:
        "Le décret statutaire du 16 janvier 1808 achève le compromis impérial : tutelle administrative ferme contre garanties patrimoniales pour les porteurs.",
      pieceHeading: "Décret impérial du 16 janvier 1808 (Statuts fondamentaux), art. 21 et 38",
      sourceId: "BF-004",
      cote: "Législation relative à la Banque de France, 1800–1936",
      folio: "pp. 18–22, art. 5, 16, 21 et 38",
      page: 20,
      date: "16 janvier 1808",
      quoteKind: "statute",
      pieceSays:
        "ART. 21. En cas d'insuffisance des bénéfices pour ouvrir un dividende dans la proportion de six pour cent sur le capital de mille francs, il est pourvu en prenant sur les fonds de réserve. […] ART. 38. Toute délibération ayant pour objet la création ou l'émission des billets de Banque doit être approuvée par les Censeurs. Le refus unanime des Censeurs suspend l'effet.",
      pieceContext:
        "Le décret autorise également les avances sur effets publics à échéance fixe (art. 16) et l'immobilisation des actions en majorats héréditaires (art. 5). En 1808, le bénéfice net contrôlé atteint 5,40 millions de francs (BF-019) ; dès 1811–1814, les avances au Trésor remontent à 161,4 millions de francs (1811), 273,4 millions (1812) et 343,3 millions (1813), jusqu'à dépasser trois fois le volume des escomptes commerciaux (317,2 %) en 1814.",
      conclusion:
        "L'Empire offre aux actionnaires un titre garanti à 6 % et anobli par le majorat en échange de leur docilité, puis mobilise massivement le bilan dans les campagnes de 1811–1814."
    },
    {
      contextBefore:
        "À l'assemblée générale du 27 janvier 1814, le rapport du censeur Martin fils d'André constate sans détour que la rentabilité de la Banque ne repose plus sur le commerce mais sur les effets publics.",
      pieceHeading: "Compte rendu de l'Assemblée générale du 27 janvier 1814 (rapport du censeur Martin)",
      sourceId: "BF-030",
      cote: "Le Moniteur universel / Collection Goldsmith · AG du 27 janvier 1814",
      folio: "Rapport des censeurs, exercice 1813",
      date: "27 janvier 1814",
      quoteKind: "archive",
      pieceSays: "produisirent la majeure partie du dividende",
      pieceContext:
        "Portés à 75 millions en portefeuille alors que les escomptes commerciaux s'effondrent à 84,7 millions en 1814, les effets du gouvernement assurent l'essentiel du dividende, avant que l'article 21 ne complète le plancher de 6 %.",
      conclusion:
        "Sous tutelle impériale, la Banque sert le commerce en 1807–1810 grâce à la Caisse de service de Mollien, puis bascule dans le financement des dernières campagnes jusqu'en 1814."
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
 * Section 5 — Le monopole national (1848–1865)
 * Respect strict des paliers : BF-002 (confronté) pour le verrou initial parisien,
 * et citation 1845 explicitement balisée secondaire_a_verifier sur BF-031.
 */
export const SECTION_5: Dossier01SectionSpec = {
  code: "4",
  dateLabel: "1848–1865",
  title: "Le monopole national",
  question:
    "Comment la révolution de 1848 offre-t-elle en six semaines le monopole national à la « Banque de Paris » ?",
  answer:
    "En mettant fin au partage territorial de 1803 : le Gouvernement provisoire décrète le cours forcé le 15 mars 1848, cantonne les neuf banques départementales à leur ressort puis les absorbe les 27 avril et 2 mai en échange de 150 millions de prêts, avant le doublement du capital de 1857 et le rachat de la Banque de Savoie en 1865.",
  introParagraphs: [
    "Jusqu'en février 1848, la Banque de France n'a de monopole qu'à Paris et dans la quinzaine de villes où elle a ouvert des comptoirs. Neuf banques départementales d'émission (Rouen, Nantes, Bordeaux, Lyon, Marseille, Lille, Le Havre, Toulouse et Orléans) battent billet en province. La loi du 30 juin 1840 a déjà introduit une asymétrie décisive : une simple ordonnance suffit à la Banque de France pour ouvrir un comptoir, tandis qu'une loi est exigée pour créer ou proroger une banque départementale."
  ],
  evidenceBlocks: [
    {
      contextBefore:
        "Le texte statutaire de 1803 fixe le périmètre d'origine : le monopole légal s'arrête aux portes de Paris, ce qui avait permis l'essor des neuf banques départementales entre 1817 et 1838.",
      pieceHeading: "Loi du 24 germinal an XI (14 avril 1803), art. 30 — Périmètre parisien initial",
      sourceId: "BF-002",
      cote: "Législation relative à la Banque de France, 1800–1936",
      folio: "p. 10, art. 30",
      page: 10,
      date: "14 avril 1803",
      quoteKind: "statute",
      pieceSays:
        "La Caisse d'Escompte du Commerce, le Comptoir Commercial, la Factorerie et autres associations qui ont émis des billets à Paris ne pourront, à dater de la publication de la présente, en créer de nouveaux, et seront tenus de retirer ceux qu'ils ont en circulation d'ici au 1er vendémiaire prochain.",
      pieceContext:
        "Quarante-cinq ans plus tard, la crise de février–mars 1848 fait sauter la limite parisienne en six semaines (DFIH, Annuaire CAC 1880 & 1888, BF-031) : le 15 mars 1848, le cours forcé (dispense de rembourser les billets en or) est établi avec un plafond d'émission de 350 millions de francs et une coupure abaissée à 100 francs ; le 25 mars, les 9 banques départementales sont cantonnées à leur département (102 millions de plafonds) ; les 27 avril et 2 mai 1848, elles sont absorbées titre pour titre (+23 350 actions, capital porté de 67,90 millions à 91,25 millions de francs, plafond unifié à 452 puis 525 millions, circulation moyenne de 356 millions en 1848) contre 150 millions de francs de prêts à la République (ramenés à 75 millions en août 1850).",
      conclusion:
        "La IIe République achète sa trésorerie d'urgence en supprimant d'un trait de plume la concurrence bancaire provinciale laissée ouverte depuis 1803."
    },
    {
      contextBefore:
        "L'argument central que la Banque fait valoir auprès du pouvoir politique, de Guizot en 1845 à Napoléon III en 1857, est sa capacité de mobilisation instantanée au profit du Trésor.",
      pieceHeading: "Délégation de la Banque devant le président du Conseil (21 mars 1845) et pacte de 1857–1865",
      sourceId: "BF-031",
      cote: "Archives historiques BdF (cité in analyse 17) · DFIH Annuaire CAC 1880 & 1888",
      folio: "21 mars 1845 ; loi du 9 juin 1857 et décret du 8 avril 1865",
      date: "1845 · 1857–1865",
      quoteKind: "archive",
      pieceSays:
        "Une institution qui, dans un moment donné, peut sur-le-champ prêter 100 millions au Trésor…",
      quoteTierNote:
        "Citation de 1845 au palier secondaire à vérifier sur pièce originale (cité via Archives historiques BdF) ; chiffres 1848–1865 lus sur DFIH / Annuaire CAC 1880–1888 (BF-031).",
      pieceContext:
        "Par la loi du 9 juin 1857 et la convention du 10 juin 1857, le Second Empire proroge le privilège jusqu'en 1897 et autorise le taux d'escompte à dépasser 6 % ; en contrepartie, le capital double à 182,5 millions de francs (actions souscrites à 1 100 francs), dont 100 millions versés au Trésor en rentes 3 % à 75 francs, assortis d'une avance permanente de 60 millions à 3 %. Le 8 avril 1865, le rachat de la Banque de Savoie met fin à la tentative concurrente des frères Pereire.",
      conclusion:
        "À partir de 1865, la Banque détient le monopole national complet d'émission, consolidé par un double pacte financier avec l'État."
    }
  ],
  gap: {
    text: "Les textes intégraux des décrets de mars–mai 1848 et de la loi du 9 juin 1857 sont reconstitués via DFIH (Annuaire CAC 1880–1888) ; les effectifs d'actionnaires avant 1857 et les Comptes rendus 1848–1865 restent à ouvrir directement sur Gallica.",
    sourceIds: ["BF-005", "BF-020", "BF-031"]
  },
  workfiles: [
    W("17-pole-central-1815-1914-autonomie-relative-et-richesse.md", "Pôle central 1815–1914 (17)")
  ]
}

/**
 * Section 6 — La Commune et la redevance (1871–1913)
 */
export const SECTION_6: Dossier01SectionSpec = {
  code: "5",
  dateLabel: "1871–1913",
  title: "La Commune et la redevance",
  question:
    "Pourquoi la Banque remet-elle 16,7 millions à la Commune, 257 millions à Versailles, et 227 millions de dividendes ?",
  answer:
    "Parce qu'elle préserve ses 2,98 milliards d'actifs rue de La Vrillière tout en finançant Versailles à 1 % sous cours forcé, ce qui porte le dividende au sommet du siècle (360,81 F brut en 1873). À partir de 1897, la IIIe République reprend un tiers du surplus partagé par redevance et avances gratuites.",
  evidenceBlocks: [
    {
      contextBefore:
        "Au printemps 1871, le gouverneur Rouland organise une banque de repli à Versailles tandis que le sous-gouverneur de Plœuc négocie rue de La Vrillière avec Charles Beslay, délégué de la Commune, en invoquant le spectre de l'assignat. Beslay reprend la formule mot pour mot.",
      pieceHeading: "Face-à-face Plœuc / Charles Beslay (mars–mai 1871) et comptes 1871–1874",
      sourceId: "BF-031",
      cote: "Maxime Du Camp, Revue des Deux Mondes (1878, t. 27) · DFIH Annuaire CAC 1880 · JSFS 1906",
      folio: "Mars–mai 1871 ; série annuelle 1870–1875",
      date: "Mars–mai 1871",
      quoteKind: "archive",
      pieceSays:
        "Enlevez la confiance, et le billet de banque n'est plus qu'un assignat.",
      pieceContext:
        "Sur 2,98 milliards de francs conservés rue de La Vrillière, la Banque remet 16,69 millions de francs à la Commune (dont 9,4 millions appartenant déjà à la Ville de Paris) et mobilise 257 à 315 millions pour Versailles, avant de prêter 1 470 à 1 530 millions à 1 % pour régler l'indemnité de guerre de cinq milliards. Les volumes portent le dividende par action à 270 francs net (1871), 320 francs (1872), 350 francs net (360,81 francs brut en 1873) et 285 francs net (1874), soit 227,1 millions de francs versés aux actionnaires en quatre ans.",
      conclusion:
        "L'État obtient une liquidité d'urgence à 1 % que le marché facturait 5 à 6 %, tandis que l'expansion du bilan assure aux actionnaires les quatre exercices les plus rémunérateurs du siècle."
    },
    {
      contextBefore:
        "Sur la longue durée du franc-or (1815–1913), la série annuelle DFIH et les statistiques d'Alfred Neymarck mesurent à la fois le rendement réel du titre et le verrouillage électoral réservé aux deux cents plus forts actionnaires. Jean Bouvier résume cette alliance entre règle métallique et ordre patrimonial.",
      pieceHeading: "Série DFIH 1815–1913, loi du 17 novembre 1897 et note de Jean Bouvier",
      sourceId: "BF-031",
      cote: "DFIH (dfih.fr/issuers/104) · Loi du 17 nov. 1897 · Neymarck JSFS 1909 & 1914 · Bouvier Annales 1988, p. 951",
      folio: "Annales ESC 1988, p. 951 ; JSFS 1914, p. 119",
      page: 951,
      date: "1815–1913 (analyse 1988)",
      quoteKind: "archive",
      pieceSays:
        "La contrainte de la convertibilité métallique est une contrainte globale qui, disciplinant l'émission, sauve la monnaie, donc l'ordre social lui-même.",
      quoteTierNote:
        "Analyse historiographique (Jean Bouvier, Annales ESC 1988, p. 951) ; séries dividendes et prélèvements 1815–1913 lues sur pièces primaires DFIH et JSFS (BF-031).",
      pieceContext:
        "En franc-or constant, un porteur achetant une action en 1815 et souscrivant la seconde en 1857 (2 328 francs engagés) perçoit 4 874,8 francs de dividendes bruts sur 1815–1857 puis 18 219,84 francs sur 1858–1913 (162,7 francs par an et par action). À partir de la loi du 17 novembre 1897 (durcie en 1911), la République rend gratuites les avances permanentes (180 puis 200 millions de francs), dote le Crédit agricole et prélève 18,13 millions d'impôts et de redevance sur la circulation productive en 1913 contre 36,50 millions de dividendes nets (49,7 % des dividendes nets, un tiers du surplus partagé).",
      conclusion:
        "À la veille de 1914, la diffusion du titre parmi 32 251 rentiers coexiste avec le suffrage censitaire des 200 et une reprise fiscale d'un tiers du surplus par l'État républicain."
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
 * Section 7 — Le chiffre (avril 1925)
 */
export const SECTION_7: Dossier01SectionSpec = {
  code: "6",
  dateLabel: "Avr. 1925",
  title: "Le chiffre",
  question:
    "Sans fermer un seul guichet ni relever son taux, comment la Banque précipite-t-elle la chute d'Herriot ?",
  answer:
    "En publiant, le 9 avril 1925, le dépassement du plafond légal de 41 milliards qu'elle masquait depuis mars 1924, après avoir saisi le président Doumergue le 6 et transmis sa lettre comminatoire aux commissions financières du Parlement le 7.",
  contestedTargetId: "d1_s2",
  contestedTag: "Récit confronté",
  introParagraphs: [
    "La Première Guerre mondiale brise le franc germinal (la parité fixe en or tenue depuis 1803). Dès le 5 août 1914, le cours forcé est décrété et la convention secrète du 11 novembre 1911 active 2,9 milliards de francs d'avances à 1 %. De 1913 à 1924, la circulation de billets passe de 5,71 à 40,60 milliards de francs. La convention François-Marsal du 29 décembre 1920 fixe un plafond d'émission légal à 41 milliards de francs. Dès le 13 mars 1924, sous le ministère Poincaré, la Banque ajuste ses bilans hebdomadaires pour ne pas afficher le dépassement.",
    "La scène qui suit se joue un an plus tard, face au gouvernement du Cartel des gauches présidé par Édouard Herriot."
  ],
  evidenceBlocks: [
    {
      contextBefore:
        "Le 6 avril 1925 au soir, le gouverneur Georges Robineau et les régents Édouard de Rothschild et François de Wendel se rendent à l'Élysée informer le président Gaston Doumergue (f° 217). Le lendemain, le Conseil autorise une convention de +4 milliards mais y joint une lettre comminatoire adressée au Parlement.",
      pieceHeading: "Procès-verbal du Conseil général, séance extraordinaire n° 26 du 7 avril 1925",
      sourceId: "P2-001",
      cote: "Archives historiques de la Banque de France, 1069201116 AR 57",
      folio: "Registre 113, f° 217–221",
      date: "7 avril 1925",
      quoteKind: "archive",
      pieceSays:
        "d'éviter toute mesure susceptible de porter atteinte au renouvellement régulier des bons […] la présente lettre doit être portée à la connaissance des Commissions financières du Parlement, en même temps que le texte de cette convention",
      pieceContext:
        "Dans la même lettre (f° 220), le Conseil rappelle qu'il a évité « la suspension immédiate des paiements du Trésor » par des escomptes aux établissements privés tout en adressant quatre mises en garde écrites depuis décembre 1924. Le 8 avril (f° 222–224), il refuse de relever le taux d'escompte mais vote la publication du bilan réel le lendemain : 43 004 762 000 francs au lieu du plafond légal de 41 milliards.",
      conclusion:
        "La Banque ne ferme aucun guichet et ne relève pas son taux : elle porte le conflit devant l'Élysée et les commissions parlementaires puis rend public le dépassement comptable qu'elle couvrait depuis treize mois."
    },
    {
      contextBefore:
        "Vingt-quatre heures après la publication du bilan hebdomadaire du 9 avril (43,00 milliards), le cabinet Herriot est renversé au Sénat le 10 avril 1925 ; cinq jours plus tard, le Parlement relève le plafond légal à 45 milliards, puis à 51 et 58,5 milliards avant fin 1925 (P2-005). Trois ans plus tard, les souvenirs d'Émile Moreau éclairent un autre levier personnel du gouverneur face à Poincaré.",
      pieceHeading: "Émile Moreau · Souvenirs d'un gouverneur de la Banque de France",
      sourceId: "P2-005",
      cote: "Émile Moreau (1954, BnF Essentiels) · Webstat BdF · FRASER BMS Table 165",
      folio: "Juin 1928 ; séries hebdomadaires 1924–1926",
      date: "Avril 1925 · Juin 1928",
      quoteKind: "archive",
      pieceSays:
        "Mais moi, j'avais le rôle ingrat de représenter les techniciens, ceux qui savaient qu'après la saignée financière des dernières années, il était impossible de retrouver la parité du franc de germinal. […] [J'ai convaincu] Poincaré au début de juin 1928, en mettant dans la balance de son jugement la menace de ma démission.",
      pieceContext:
        "Sur avril 1925, trois faits sont établis sur procès-verbal (P2-001) : démarche à l'Élysée le 6, lettre aux commissions le 7, publication du chiffre réel les 8–9 avril, suivie du vote sénatorial du 10 avril. L'explication la plus solide reste : pression documentée, chute le 10 avril au Sénat.",
      conclusion:
        "Dans l'entre-deux-guerres, la Banque pèse sur l'exécutif par la transparence comptable (avril 1925) puis par l'expertise technique et la menace de démission du gouverneur (juin 1928).",
      cannotDraw:
        "Le procès-verbal d'avril 1925 ne contient à aucun moment de délibération déclarant renverser le président du Conseil ; il établit une séquence de pression publique suivie d'un vote sénatorial, non un aveu de complot."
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
 * Section 8 — La réforme (1935–1945)
 */
export const SECTION_8: Dossier01SectionSpec = {
  code: "7",
  dateLabel: "1935–1945",
  title: "La réforme",
  question:
    "Pourquoi la Régence bloque-t-elle Flandin en mai 1935, vote-t-elle 24 milliards à Blum en juin 1936, puis perd ses sièges ?",
  answer:
    "En mai 1935, la Banque porte son taux de 2,5 % à 6 % en cinq jours contre Flandin pour imposer les pleins pouvoirs budgétaires. En mai–juin 1936, déjà engagée dans 9,29 milliards de réescompte sous Laval et Sarraut, la Régence vote à l'unanimité les avances à Blum avant que la loi du 24 juillet 1936 ne retire aux banquiers leurs sièges de régents tout en laissant le capital privé jusqu'au 2 décembre 1945.",
  contestedTargetId: "d1_s2",
  contestedTag: "Récit confronté",
  evidenceBlocks: [
    {
      contextBefore:
        "En janvier 1935, Pierre-Étienne Flandin limoge le gouverneur Clément Moret qui refusait le réescompte des bons du Trésor. Quatre mois plus tard, son successeur Jean Tannery retourne l'arme du taux contre Flandin lui-même (2,5 % à 6 % en cinq jours, 23–28 mai 1935), précipitant sa chute le 31 mai.",
      pieceHeading: "Doctrine Moret (1934–1935) et série quotidienne Webstat (mai 1935 – juin 1936)",
      sourceId: "P2-005",
      cote: "Webstat BdF · Quennouëlle-Corre (2007, p. 5) · FRASER BMS (1935–1936)",
      folio: "Taux officiel quotidien et sorties d'or mars 1935 – juin 1936",
      date: "1935–1936",
      quoteKind: "archive",
      pieceSays:
        "D'après la tradition de la Banque, depuis 1804, le bon du Trésor n'est pas par principe un papier statutairement bancable, parce qu'il ne peut être protesté",
      quoteTierNote:
        "Citation Moret au palier secondaire (Quennouëlle-Corre 2007, p. 5) ; séries quotidiennes du taux d'escompte et de l'or lues directement sur Webstat et FRASER (P2-005).",
      pieceContext:
        "Entre le 23 et le 28 mai 1935, la Banque relève son taux à 3 %, 4 % puis 6 % en conditionnant le réescompte aux pleins pouvoirs budgétaires. Sur 32,52 milliards d'or perdus entre mars 1935 et juin 1936, 20,70 milliards (près des deux tiers) sortent avant le premier tour électoral d'avril 1936.",
      conclusion:
        "Le veto monétaire le plus dur de la période s'exerce en mai 1935 par le taux d'escompte, et l'hémorragie d'or précède d'un an l'arrivée du Front populaire."
    },
    {
      contextBefore:
        "Entre la victoire électorale du 3 mai 1936 et l'entrée en vigueur de la réforme, les procès-verbaux lus du Registre 126 montrent une conduite inverse de la légende d'un blocus financier : la Banque avait déjà absorbé 9,29 milliards de bons sous Laval et Sarraut et ne peut ouvrir de crise publique sans s'auto-incriminer.",
      pieceHeading: "Procès-verbaux du Conseil général des 22 mai, 15 juin et 18 juin 1936",
      sourceId: "P2-002",
      cote: "Archives historiques de la Banque de France, 1069201116 AR 64",
      folio: "Registre 126, séance 25 (pp. 4–6), séances 31 et 32",
      page: 5,
      date: "22 mai – 18 juin 1936",
      quoteKind: "archive",
      pieceSays:
        "au courant des concours que la Banque a fournis au Trésor et de celui qu'elle va lui apporter encore",
      pieceContext:
        "Le 22 mai 1936 (séance datée à tort du 28 mai en note 41 de Lacroix-Riz), Tannery rencontre le ministre sortant Marcel Régnier (il précise n'avoir pas encore vu Vincent Auriol, absent de Paris), Rothschild et Wendel ne posent aucune « condition », et le Conseil vote à l'unanimité +1,5 milliard de francs de réescompte. Le 15 juin, Duchemin et Rothschild votent encore +750 millions ; le 18 juin, l'ancienne Régence adopte à l'unanimité les 24 milliards de francs d'avances à 2 ‰ (soit 0,2 % d'intérêt annuel), tandis que le taux d'escompte revient de 6 % à 3 % le 9 juillet.",
      conclusion:
        "En mai–juin 1936, l'ancienne Régence ne refuse pas les avances au gouvernement Blum ; elle accompagne la transition en attendant la loi annoncée."
    },
    {
      contextBefore:
        "La loi votée en juillet et son décret d'application d'août liquident le collège des 200 familles, évince les banquiers du Conseil général et brise l'arme du refus de réescompte des bons du Trésor, sans encore nationaliser le capital.",
      pieceHeading: "Loi du 24 juillet 1936 (art. 13) et décret du 13 août 1936 (art. 8)",
      sourceId: "P2-003",
      cote: "Législation relative à la Banque de France, 1800–1936",
      folio: "pp. 207–213, art. 1–13 de la loi et art. 8 du décret",
      page: 209,
      date: "24 juillet & 13 août 1936",
      quoteKind: "statute",
      pieceSays:
        "Tous les Effets de la dette flottante émis par le Trésor public et venant à échéance dans un délai de trois mois au maximum sont admis sans limitation au réescompte de l'Institut d'Émission, sauf au profit du Trésor public.",
      pieceContext:
        "Tous les actionnaires français siègent désormais à l'Assemblée générale à raison d'une voix chacun, en personne « sans pouvoir se faire représenter » (décret du 13 août, art. 8). L'article 9 exclut tout administrateur de banque du Conseil général de 20 conseillers et l'article 11 crée le Comité permanent. Le capital reste privé jusqu'à la loi du 2 décembre 1945.",
      conclusion:
        "La réforme de 1936 retire aux banquiers leurs sièges de régents, mais maintient la propriété privée des actions et ne lève pas la contrainte de l'étalon-or, qui impose l'accord tripartite du 25 septembre et la dévaluation du 1er octobre 1936."
    }
  ],
  closingParagraphs: [
    "L'accord tripartite signé le 25 septembre 1936 entre Paris, Londres et Washington (P2-006) clôt le cycle du franc Poincaré (qui avait déjà divisé par cinq le poids d'or du franc germinal en 1928) et abaisse le taux d'escompte à 2 % dès le 15 octobre. Neuf ans plus tard, la loi du 2 décembre 1945 retire à son tour le capital aux actionnaires privés, ouvrant le régime étudié au Dossier 02."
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
