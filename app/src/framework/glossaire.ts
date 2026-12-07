import type { View } from "@effect/ui"
import type { Html } from "@effect/ui/html"

export type GlossKind = "unit" | "term"

export interface UnitGlossEntry {
  readonly id: string
  readonly kind: "unit"
  readonly label: string
  readonly meaning: string
  readonly benchmark: string
}

export interface TermGlossEntry {
  readonly id: string
  readonly kind: "term"
  readonly label: string
  readonly definition: string
  readonly example?: string | undefined
}

export type GlossEntry = UnitGlossEntry | TermGlossEntry

/**
 * Registre 1 : Unités, monnaies anciennes et abréviations chiffrées.
 * Chaque entrée associe (1) la signification exacte de l'unité et
 * (2) un repère concret d'époque (ordre de grandeur historique établi ou issu du corpus).
 */
export const UNIT_GLOSSARY: Readonly<Record<string, UnitGlossEntry>> = {
  livre_tournois: {
    id: "livre_tournois",
    kind: "unit",
    label: "Livre tournois (L ou l.)",
    meaning:
      "Monnaie de compte de la France royale jusqu'en 1795 : 1 livre se divise en 20 sous (s.) et 240 deniers (d.).",
    benchmark:
      "Repère historique : vers 1789, un manœuvre ou ouvrier parisien gagne environ 1 à 1,5 livre par jour (le pain de 4 livres absorbe près de la moitié de son salaire). Ainsi, 1 000 livres représentent environ 2 à 3 ans de salaire ouvrier, et 10 000 livres près de 25 à 30 ans."
  },
  sou_denier: {
    id: "sou_denier",
    kind: "unit",
    label: "Sou (s.) et denier (d.)",
    meaning:
      "Subdivisions de la livre tournois : 1 livre vaut 20 sous (ou sols) et 1 sou vaut 12 deniers (soit 240 deniers par livre).",
    benchmark:
      "Repère historique : en temps ordinaire à la fin du XVIIIe siècle, un pain de 4 livres (environ 2 kg) coûte autour de 8 à 12 sous. Quand 100 livres d'assignats ne valent plus que 7 sous 3 deniers (0,36 livre) en février 1796, le billet a perdu plus de 99,6 % de sa valeur."
  },
  ecu_3_livres: {
    id: "ecu_3_livres",
    kind: "unit",
    label: "Écu de change (3 livres tournois)",
    meaning:
      "Unité de change utilisée sur les places étrangères (notamment Londres) pour coter la monnaie française : 1 écu de change équivaut à 3 livres tournois.",
    benchmark:
      "Repère historique : en 1716, au pair métallique, 1 écu de 3 livres vaut environ 45,3 pence sterling à Londres (un peu moins de 2 shillings). En 1720, sa chute à 6 pence signifie que la monnaie française a perdu plus de 80 % de sa valeur à l'étranger."
  },
  penny_sterling_1720: {
    id: "penny_sterling_1720",
    kind: "unit",
    label: "Penny sterling (d.) à Londres (1716–1720)",
    meaning:
      "Subdivision de la livre sterling britannique : 1 livre sterling (£) vaut 20 shillings (s.) et 240 pence (d., du latin denarius). Au XVIIIe siècle, le change Paris–Londres s'exprime en pence sterling donnés pour 1 écu français de 3 livres tournois.",
    benchmark:
      "Repère historique : en 1716, le pair métallique est de 45,3 pence sterling pour 1 écu de 3 livres. Quand le change tombe à 6 pence en octobre 1720, un Français doit payer plus de sept fois plus de livres pour acheter la même marchandise à Londres."
  },
  penny_sterling_1795: {
    id: "penny_sterling_1795",
    kind: "unit",
    label: "Penny sterling (d.) à Londres (1789–1796)",
    meaning:
      "Subdivision de la livre sterling (240 pence pour 1 £). Sur la place de Londres, le cours mesure combien de pence sterling les changeurs donnent contre un titre libellé en livres françaises.",
    benchmark:
      "Repère historique : avant 1789, le change de la livre française à Londres avoisine 29 à 30 pence sterling. S'il tombe autour de 0,8 penny, le papier français a perdu environ 97 % de sa valeur à Londres."
  },
  marc_argent: {
    id: "marc_argent",
    kind: "unit",
    label: "Livre par marc d'argent (L/marc)",
    meaning:
      "Poids officiel de référence de la Monnaie royale : 1 marc de Paris pèse 244,75 grammes d'argent. Plus on taille de livres dans un seul marc, moins chaque livre contient d'argent fin (c'est une dévaluation métallique).",
    benchmark:
      "Repère historique : passer de 28 livres par marc en 1715 à 49,8 livres par marc après 1726 revient à diviser presque par deux le poids d'argent contenu dans chaque livre."
  },
  livre_sterling: {
    id: "livre_sterling",
    kind: "unit",
    label: "Livre sterling (£)",
    meaning:
      "Monnaie officielle du Royaume-Uni. Avant la décimalisation de 1971, 1 £ = 20 shillings = 240 pence (d.).",
    benchmark:
      "Repère historique : vers 1797–1815, 1 livre sterling vaut environ 24 à 25 francs-or (ou livres tournois d'avant-crise). Aujourd'hui, 1 milliard de livres sterling (£1 bn) équivaut environ à 1,15–1,20 milliard d'euros."
  },
  franc_germinal: {
    id: "franc_germinal",
    kind: "unit",
    label: "Franc germinal (1803–1914)",
    meaning:
      "Franc défini par la loi du 7 germinal an XI (28 mars 1803) par un poids fixe de métal précieux : 4,5 grammes d'argent fin ou 0,2903 gramme d'or fin. Sa parité métallique reste inchangée pendant 111 ans.",
    benchmark:
      "Repère historique : dans la première moitié du XIXe siècle, un ouvrier qualifié gagne environ 2 à 3,5 francs par jour. 1 million de francs germinal représente alors environ 1 000 à 1 500 années de salaire ouvrier."
  },
  franc_poincare: {
    id: "franc_poincare",
    kind: "unit",
    label: "Franc Poincaré (1928–1936)",
    meaning:
      "Franc stabilisé légalement le 25 juin 1928 à 65,5 milligrammes d'or à 900 millièmes, soit un cinquième exactement du poids d'or du franc germinal d'avant 1914.",
    benchmark:
      "Repère historique : un épargnant qui possédait 1 000 francs en titres d'avant 1914 ne retrouve en 1928 que l'équivalent de 200 francs-or d'avant-guerre (perte de 80 % en or)."
  },
  ancien_franc: {
    id: "ancien_franc",
    kind: "unit",
    label: "Ancien franc et Nouveau franc (1960)",
    meaning:
      "De 1945 à 1959, la France compte en francs d'après-guerre fortement érodés par l'inflation. Au 1er janvier 1960, la réforme Pinay-Rueff divise les montants par 100 : 100 anciens francs deviennent 1 nouveau franc.",
    benchmark:
      "Repère historique : 25 milliards d'anciens francs en 1952 valent 250 millions de nouveaux francs (après 1960), mais représentaient à l'époque plusieurs semaines de trésorerie courante de l'État."
  },
  franc_contemporain: {
    id: "franc_contemporain",
    kind: "unit",
    label: "Franc français (1960–1998)",
    meaning:
      "Monnaie nationale issue du nouveau franc de 1960 jusqu'au passage à l'euro le 1er janvier 1999 (taux de conversion définitif : 1 euro = 6,55957 francs).",
    benchmark:
      "Repère historique : en 1973, 20,5 milliards de francs représentent environ 1,8 % du PIB annuel français (et environ 10 % du budget annuel de l'État de l'époque)."
  },
  milliard_euros: {
    id: "milliard_euros",
    kind: "unit",
    label: "Milliard d'euros (Md€ / Mds€)",
    meaning:
      "Unité de compte des grands agrégats publics contemporains : 1 milliard d'euros = 1 000 millions d'euros.",
    benchmark:
      "Repère contemporain : pour la France en 2024–2025, le PIB annuel avoisine 2 900 milliards d'euros et le budget général de l'État environ 450 à 500 milliards. Ainsi, 30 milliards d'euros pèsent à peu près 1 % du PIB."
  },
  pour_mille: {
    id: "pour_mille",
    kind: "unit",
    label: "Pour mille (‰)",
    meaning:
      "Proportion rapportée à 1 000 (dix fois plus petite que le pourcentage %). Ainsi, 2 ‰ signifie 2 unités sur 1 000, soit 0,2 %.",
    benchmark:
      "Exemple chiffré : un droit de timbre de 2 ‰ sur 1 000 francs de billets en circulation coûte 2 francs par an à la Banque."
  },
  point_de_base: {
    id: "point_de_base",
    kind: "unit",
    label: "Point de base (pb / bp)",
    meaning:
      "Un centième de point de pourcentage (0,01 %). On l'utilise pour mesurer de faibles écarts de taux d'intérêt sans ambiguïté.",
    benchmark:
      "Exemple chiffré : si le taux d'emprunt de la France passe de 3,00 % à 3,50 %, il augmente de 50 points de base (0,50 point)."
  },
  ecu_europeen: {
    id: "ecu_europeen",
    kind: "unit",
    label: "Écu européen (ECU, 1979–1998)",
    meaning:
      "Unité de compte européenne composée d'un panier des monnaies de la Communauté économique européenne, ancêtre comptable de l'euro (1 Écu a été remplacé par 1 euro au 1er janvier 1999).",
    benchmark:
      "Repère historique : en 1983, le prêt communautaire de 4 milliards d'Écus accordé à la France équivalait à environ 27 milliards de francs de l'époque."
  }
}

/**
 * Registre 2 : Termes financiers, monétaires et institutionnels.
 * Définitions en français courant (1 à 2 phrases) + exemple concret chiffré quand utile.
 */
export const TERM_GLOSSARY: Readonly<Record<string, TermGlossEntry>> = {
  escompte: {
    id: "escompte",
    kind: "term",
    label: "Escompte (et taux d'escompte)",
    definition:
      "Opération par laquelle une banque rachète avant échéance une promesse de paiement commerciale en retenant un intérêt (le taux d'escompte) pour prix de l'avance.",
    example:
      "Exemple concret : un marchand détient une facture acceptée de 1 000 livres payable dans 60 jours. La banque la lui rachète aujourd'hui 990 livres en espèces et garde 10 livres pour l'avance."
  },
  escompte_trois_signatures: {
    id: "escompte_trois_signatures",
    kind: "term",
    label: "Escompte à trois signatures",
    definition:
      "Règle de prudence imposée par la Banque de France : pour qu'elle avance de l'argent sur un effet de commerce, trois personnes solvables (le vendeur, l'acheteur et une banque intermédiaire) doivent le garantir.",
    example:
      "Exemple concret : si le client final fait faillite à l'échéance de 90 jours, la Banque de France peut se retourner contre le marchand puis contre la banque qui a apposé la troisième signature."
  },
  caisse_escompte: {
    id: "caisse_escompte",
    kind: "term",
    label: "Caisse d'Escompte (1776–1793)",
    definition:
      "Banque privée parisienne fondée par Turgot pour faire l'escompte du commerce — racheter aux négociants leurs créances avant échéance contre des billets remboursables en métal — sans prêter au roi.",
    example:
      "Exemple concret : un négociant lui porte une lettre de change de 1 000 livres à 60 jours et reçoit aussitôt 990 livres en espèces ou en billets convertibles ; le modèle casse dès que le roi y puise en secret."
  },
  lettre_de_change: {
    id: "lettre_de_change",
    kind: "term",
    label: "Lettre de change (effet de commerce)",
    definition:
      "Reconnaissance de dette écrite par laquelle un acheteur ou un banquier s'engage à payer une somme précise à une date future (souvent 30, 60 ou 90 jours), parfois dans une autre ville.",
    example:
      "Exemple concret : un drapier de Lyon livre un client à Paris contre une lettre de change de 1 000 livres payable dans deux mois ; plutôt que d'attendre, il peut la faire escompter à sa banque."
  },
  agiotage: {
    id: "agiotage",
    kind: "term",
    label: "Agiotage",
    definition:
      "Spéculation rapide sur les écarts de prix entre monnaies, billets ou actions, dans le but d'empocher un gain à court terme sans produire de richesse réelle.",
    example:
      "Exemple concret : rue Quincampoix en 1719–1720, acheter une action 5 000 livres le matin pour la revendre 6 500 livres le soir en misant sur l'afflux de nouveaux acheteurs."
  },
  encaisse_metallique: {
    id: "encaisse_metallique",
    kind: "term",
    label: "Encaisse métallique (réserve d'or et d'argent)",
    definition:
      "Stock physique de pièces et de lingots d'or et d'argent détenu dans les coffres de la banque centrale pour garantir le remboursement des billets en circulation.",
    example:
      "Exemple concret : si une banque a 100 millions de billets en circulation et 30 millions d'or en caisse, son taux de couverture métallique est de 30 %."
  },
  taux_couverture: {
    id: "taux_couverture",
    kind: "term",
    label: "Taux de couverture (or ou métal)",
    definition:
      "Part des billets en circulation qui pourrait être remboursée immédiatement grâce à l'or et à l'argent présents dans les coffres de la banque.",
    example:
      "Exemple concret : avec 20 millions d'espèces en caisse pour 100 millions de billets dehors (couverture de 20 %), il suffit qu'un cinquième des porteurs réclame son métal en même temps pour vider les coffres."
  },
  convertibilite: {
    id: "convertibilite",
    kind: "term",
    label: "Convertibilité (et inconvertibilité)",
    definition:
      "Droit pour tout porteur d'un billet de banque de se présenter au guichet et d'exiger en échange son poids garanti d'or ou d'argent. En cas d'inconvertibilité, la banque ferme ce guichet.",
    example:
      "Exemple concret : tant que la convertibilité tient, un billet de 100 francs s'échange à vue contre cinq pièces d'or de 20 francs ; dès qu'elle est suspendue, le billet dépend uniquement de la confiance."
  },
  cours_force: {
    id: "cours_force",
    kind: "term",
    label: "Cours forcé",
    definition:
      "Décision de l'État qui oblige tout le monde à accepter les billets en paiement tout en dispensant la banque de les rembourser en or ou en argent.",
    example:
      "Exemple concret : le 5 août 1914, l'État décrète le cours forcé pour protéger l'encaisse-or de la Banque de France : on continue de payer en billets, mais on ne peut plus les échanger contre des pièces d'or au guichet."
  },
  numeraire: {
    id: "numeraire",
    kind: "term",
    label: "Numéraire (espèces métalliques)",
    definition:
      "Monnaie en pièces d'or, d'argent ou de cuivre ayant une valeur physique par son métal, par opposition au papier-monnaie (billets ou assignats).",
    example:
      "Exemple concret : en 1795, un boulanger réclame 2 livres en numéraire (pièces d'argent) ou 200 livres en assignats de papier pour le même achat."
  },
  pair_metallique: {
    id: "pair_metallique",
    kind: "term",
    label: "Pair (ou pair métallique)",
    definition:
      "Valeur faciale officielle d'un billet ou taux de change correspondant exactement au poids d'or ou d'argent contenu dans deux monnaies.",
    example:
      "Exemple concret : un assignat de 100 livres qui s'échange contre 100 livres d'argent est « au pair » (100 %) ; s'il ne s'échange plus que contre 50 livres d'argent, il perd la moitié du pair."
  },
  rente: {
    id: "rente",
    kind: "term",
    label: "Rente d'État (rente perpétuelle)",
    definition:
      "Emprunt public par lequel l'État verse chaque année un intérêt fixe au prêteur (souvent 3 % ou 5 %), sans date fixe de remboursement du capital.",
    example:
      "Exemple concret : un rentier qui place 10 000 francs en rente 5 % touche 500 francs chaque année. Si les prix doublent, sa rente fixe de 500 francs perd la moitié de son pouvoir d'achat."
  },
  annuite: {
    id: "annuite",
    kind: "term",
    label: "Annuité",
    definition:
      "Versement annuel régulier comprenant une part du remboursement du capital emprunté et les intérêts dus.",
    example:
      "Exemple concret : pour un bien national rural acheté en 1791, l'acheteur paie 12 % comptant et règle les 88 % restants en 12 annuités égales à 5 % d'intérêt."
  },
  assignat: {
    id: "assignat",
    kind: "term",
    label: "Assignat (1789–1796)",
    definition:
      "À l'origine (décembre 1789), un bon du Trésor gagé sur la vente des terres confisquées au clergé (les Biens nationaux) ; transformé dès 1790 en papier-monnaie à cours forcé, émis à 45,5 milliards jusqu'à son effondrement total.",
    example:
      "Exemple concret : 100 livres d'assignats valent 91,5 livres d'argent en janvier 1791, 10 livres en avril 1795, puis seulement 0,36 livre (7 sous 3 deniers) en février 1796."
  },
  mandat_territorial: {
    id: "mandat_territorial",
    kind: "term",
    label: "Mandat territorial (1796–1797)",
    definition:
      "Nouveau papier-monnaie créé par le Directoire en mars 1796 pour remplacer l'assignat (à 1 mandat pour 30 assignats) et permettant d'acheter sans enchères un bien national à un prix fixé sur le revenu de 1790.",
    example:
      "Exemple concret : comme le mandat chute aussitôt à 5–15 % de sa valeur faciale, un acheteur peut emporter une ferme ou une abbaye pour seulement 5 à 15 % de sa valeur réelle."
  },
  banqueroute_deux_tiers: {
    id: "banqueroute_deux_tiers",
    kind: "term",
    label: "Banqueroute des Deux-Tiers (30 septembre 1797)",
    definition:
      "Défaut officiel de l'État français qui annule les deux tiers de sa dette publique : les rentiers ne conservent qu'un tiers inscrit (le « Tiers consolidé ») et reçoivent pour le reste des bons quasi sans valeur.",
    example:
      "Exemple concret : sur 3 000 francs de créance sur l'État, le créancier ne garde que 1 000 francs productifs d'intérêts ; les 2 000 francs restants en bons s'échangent à moins de 2 % sur le marché."
  },
  seigneuriage: {
    id: "seigneuriage",
    kind: "term",
    label: "Seigneuriage (et taxe inflationniste)",
    definition:
      "Gain net que tire l'État lorsqu'il fabrique de la monnaie (qui coûte presque rien à imprimer) pour acheter des biens réels ou payer ses armées. Quand l'émission fait grimper les prix, ce gain est payé par tous ceux dont la monnaie fond.",
    example:
      "Exemple concret : entre 1792 et 1795, imprimer des assignats finance environ 82 % des dépenses de guerre de la République, mais rogne d'autant le pouvoir d'achat des salariés et des épargnants."
  },
  mutation_monetaire: {
    id: "mutation_monetaire",
    kind: "term",
    label: "Mutation monétaire",
    definition:
      "Modification par le roi de la valeur officielle des pièces d'or et d'argent en livres tournois (sans changer le métal de la pièce), afin de dégager un gain fiscal ou de pousser le public vers les billets.",
    example:
      "Exemple concret : le roi décrète qu'un louis d'or qui valait 36 livres n'en vaudra plus que 30 le mois suivant, ce qui pousse chacun à déposer ses pièces contre du papier avant la baisse."
  },
  demonetisation: {
    id: "demonetisation",
    kind: "term",
    label: "Démonétisation",
    definition:
      "Retrait définitif du statut de monnaie légale à une pièce ou un billet : après une date limite, il n'est plus accepté pour payer ni les impôts ni les achats.",
    example:
      "Exemple concret : le 10 octobre 1720, le roi démonétise les billets de la Banque royale à compter du 1er novembre ; le 19 février 1796, la République brise publiquement les planches à assignats."
  },
  visa_1721: {
    id: "visa_1721",
    kind: "term",
    label: "Opération du Visa (1721–1723)",
    definition:
      "Grand audit administratif mené après la faillite du système de Law : chaque porteur doit déclarer l'origine de ses billets et actions, qui sont réduits à des taux variables selon la richesse et la spéculation supposée.",
    example:
      "Exemple concret : sur 2,22 milliards de livres de titres présentés par plus de 511 000 foyers, le Visa n'en conserve que 1,70 milliard en nouvelles rentes d'État à taux réduit."
  },
  consols: {
    id: "consols",
    kind: "term",
    label: "Consols 3 % (dette consolidée britannique)",
    definition:
      "Titres de dette perpétuelle de l'État britannique (Consolidated Annuities) rapportant 3 % d'intérêt annuel, adossés à des impôts votés par le Parlement et négociables à tout moment à Londres.",
    example:
      "Exemple concret : quand le cours du Consol 3 % est à 60 £ pour 100 £ de valeur nominale, l'acheteur touche toujours 3 £ par an, ce qui lui fait un rendement effectif de 5 %."
  },
  effets_reels: {
    id: "effets_reels",
    kind: "term",
    label: "Doctrine des effets réels",
    definition:
      "Principe selon lequel une banque d'émission ne devrait créer de billets qu'en escomptant de vraies factures commerciales à court terme (liées à des marchandises vendues), jamais pour boucher le déficit permanent de l'État.",
    example:
      "Exemple concret : avancer 10 000 livres sur une cargaison de tissus vendue à 60 jours crée un billet qui disparaît quand le client paie ; financer le déficit royal laisse le billet en circulation indéfiniment."
  },
  plafond_emission: {
    id: "plafond_emission",
    kind: "term",
    label: "Plafond d'émission (et plafond d'avances)",
    definition:
      "Limite maximale fixée par la loi au montant total de billets que la Banque de France a le droit de mettre en circulation (ou au total d'avances qu'elle peut consentir à l'État).",
    example:
      "Exemple concret : en avril 1925, la loi plafonne la circulation à 41 milliards de francs ; quand les billets atteignent 43 milliards, la Banque ne peut plus masquer le dépassement dans son bilan hebdomadaire."
  },
  bon_du_tresor: {
    id: "bon_du_tresor",
    kind: "term",
    label: "Bon du Trésor",
    definition:
      "Reconnaissance de dette à court terme (de quelques semaines à un an) émise par l'État pour payer ses dépenses courantes en attendant la rentrée des impôts.",
    example:
      "Exemple concret : le Trésor emprunte 1 000 francs pour 3 mois à une banque ou un épargnant et s'engage à lui rembourser 1 010 francs à l'échéance."
  },
  bons_defense_nationale: {
    id: "bons_defense_nationale",
    kind: "term",
    label: "Bons de la Défense nationale (1914–1926)",
    definition:
      "Bons du Trésor à très court terme (3 mois à 1 an) vendus massivement au grand public et aux banques pendant et après la Grande Guerre pour financer l'effort militaire et la reconstruction.",
    example:
      "Exemple concret : à chaque échéance de 3 mois, si les épargnants refusent de renouveler leurs bons et exigent d'être remboursés, le Trésor se retrouve aussitôt à court de liquidités."
  },
  dette_flottante: {
    id: "dette_flottante",
    kind: "term",
    label: "Dette flottante",
    definition:
      "Part de la dette de l'État composée de titres à très court terme (souvent moins d'un an) qu'il faut sans cesse rembourser et réemprunter, par opposition aux emprunts longs.",
    example:
      "Exemple concret : en 1924–1925, des dizaines de milliards de bons à court terme arrivent à échéance chaque trimestre ; un simple mouvement de méfiance suffit à vider les caisses du Trésor."
  },
  reescompte: {
    id: "reescompte",
    kind: "term",
    label: "Réescompte",
    definition:
      "Opération par laquelle une banque commerciale revend à la banque centrale un effet de commerce ou un bon du Trésor qu'elle a déjà escompté à un client, afin de récupérer immédiatement des liquidités.",
    example:
      "Exemple concret : une banque prête à l'État en achetant un bon du Trésor, puis porte ce bon au guichet de la Banque de France pour se faire avancer des billets neufs."
  },
  redevance: {
    id: "redevance",
    kind: "term",
    label: "Redevance sur la circulation productive",
    definition:
      "Impôt annuel payé à l'État par la Banque de France en contrepartie de son monopole d'émission de billets, calculé sur la part des billets qui lui rapporte des intérêts (au-delà de son stock d'or).",
    example:
      "Exemple concret : si la Banque émet 5 milliards de billets et possède 3 milliards d'or, seuls les 2 milliards de différence (la « circulation productive ») lui rapportent des intérêts et servent d'assiette à la redevance."
  },
  caisse_amortissement: {
    id: "caisse_amortissement",
    kind: "term",
    label: "Caisse d'amortissement",
    definition:
      "Caisse publique autonome créée en 1799 par Bonaparte pour gérer les dépôts obligatoires (cautionnements) et racheter progressivement la dette de l'État.",
    example:
      "Exemple concret : dès 1800, Bonaparte y fait déposer les cautions des percepteurs d'impôts et lui fait acheter 5 000 actions de la toute nouvelle Banque de France pour boucler son capital."
  },
  cautionnement: {
    id: "cautionnement",
    kind: "term",
    label: "Cautionnement",
    definition:
      "Somme d'argent qu'un comptable public (percepteur, receveur général) doit obligatoirement déposer en garantie auprès de l'État avant d'entrer en fonction.",
    example:
      "Exemple concret : en versant son cautionnement en espèces à la Caisse d'amortissement, le receveur garantit l'État contre d'éventuels détournements, tout en fournissant aussitôt du cash au Trésor."
  },
  protet: {
    id: "protet",
    kind: "term",
    label: "Protêt",
    definition:
      "Acte officiel dressé par un huissier ou un notaire pour constater qu'une lettre de change n'a pas été payée à son échéance.",
    example:
      "Exemple concret : un pic de protêts à Paris en 1805 signifie que les marchands ne parviennent plus à honorer leurs factures et que le crédit commercial se grippe."
  },
  majorat: {
    id: "majorat",
    kind: "term",
    label: "Majorat",
    definition:
      "Patrimoine rendu inaliénable (qu'on ne peut ni vendre ni diviser) et transmis intégralement à l'héritier d'un titre de noblesse impériale créé par Napoléon.",
    example:
      "Exemple concret : immobiliser des actions de la Banque de France dans un majorat garantit au titulaire un revenu annuel stable tout en liant la noblesse d'Empire à la banque centrale."
  },
  censeur: {
    id: "censeur",
    kind: "term",
    label: "Censeur (de la Banque de France)",
    definition:
      "Surveillant élu par les actionnaires pour contrôler les comptes et les décisions du Conseil général de la Banque de France, avec droit de parole mais sans droit de vote.",
    example:
      "Exemple concret : les 3 censeurs siègent aux côtés des 15 régents et rendent chaque année un rapport à l'assemblée générale des 200 plus gros actionnaires."
  },
  receveurs_generaux: {
    id: "receveurs_generaux",
    kind: "term",
    label: "Receveurs généraux",
    definition:
      "Hauts comptables chargés de collecter les impôts directs dans chaque département et d'avancer au Trésor des promesses de paiement mensuelles (obligations) avant même la rentrée complète des taxes.",
    example:
      "Exemple concret : en 1805, le financier Ouvrard fait escompter par la Banque de France des dizaines de millions d'obligations des receveurs généraux pour financer la guerre, vidant l'encaisse métallique."
  },
  effets_publics: {
    id: "effets_publics",
    kind: "term",
    label: "Effets publics",
    definition:
      "Titres de dette émis par l'État (rentes, bons du Trésor, obligations de receveurs), par opposition aux effets privés (factures et lettres de change du commerce).",
    example:
      "Exemple concret : quand le portefeuille de la Banque de France se remplit d'effets publics plutôt que de factures commerciales, elle finance directement le déficit de l'État."
  },
  etalon_or: {
    id: "etalon_or",
    kind: "term",
    label: "Étalon-or (et Bloc-or)",
    definition:
      "Système monétaire où chaque devise est définie par un poids fixe d'or et librement convertible en métal. Le « Bloc-or » (1933–1936) regroupe les derniers pays (dont la France) refusant de dévaluer après le Royaume-Uni et les États-Unis.",
    example:
      "Exemple concret : quand la livre sterling perd 30 % en 1931 et que la France maintient son franc-or intact, les produits français deviennent 30 % plus chers à l'exportation, aggravant la crise."
  },
  devaluation: {
    id: "devaluation",
    kind: "term",
    label: "Dévaluation",
    definition:
      "Décision officielle d'un État d'abaisser la valeur de sa monnaie par rapport à l'or ou aux autres devises (comme le dollar ou le mark allemand).",
    example:
      "Exemple concret : une dévaluation de 10 % du franc rend les exportations françaises 10 % moins chères à l'étranger, mais renchérit de 10 % le pétrole et les marchandises importées."
  },
  circuit_du_tresor: {
    id: "circuit_du_tresor",
    kind: "term",
    label: "Circuit du Trésor (1945–1985)",
    definition:
      "Système d'après-guerre dans lequel l'État finance ses déficits sans passer par les marchés financiers : l'argent déposé aux chèques postaux, dans les caisses d'épargne ou les banques revient automatiquement vers le Trésor public.",
    example:
      "Exemple concret : quand un Français dépose 1 000 francs sur son compte postal (CCP), cette somme est placée directement au Trésor, qui paie ses fonctionnaires ; une partie revient ensuite dans les mêmes guichets."
  },
  repression_financiere: {
    id: "repression_financiere",
    kind: "term",
    label: "Répression financière",
    definition:
      "Ensemble de règles étatiques (plafonds sur les taux d'intérêt, contrôle des capitaux, obligation pour les banques d'acheter de la dette publique) qui maintiennent le coût d'emprunt de l'État sous le niveau de l'inflation.",
    example:
      "Exemple concret : si l'État emprunte à 5 % par an pendant que les prix montent de 9 %, le poids réel de sa dette diminue de 4 % par an sans avoir à augmenter les impôts ; ce sont les épargnants qui perdent ce pouvoir d'achat."
  },
  planchers_bons_tresor: {
    id: "planchers_bons_tresor",
    kind: "term",
    label: "Planchers de bons du Trésor",
    definition:
      "Règle obligatoire (1948–1967) forçant les banques commerciales à placer en permanence une part minimale de leurs dépôts (jusqu'à 25 %) en bons du Trésor public.",
    example:
      "Exemple concret : avec un plancher à 25 %, toute banque qui recueille 100 millions de dépôts de ses clients doit obligatoirement prêter au moins 25 millions à l'État."
  },
  correspondants_du_tresor: {
    id: "correspondants_du_tresor",
    kind: "term",
    label: "Correspondants du Trésor",
    definition:
      "Institutions publiques ou semi-publiques (collectivités locales, comptes chèques postaux CCP, Caisse des dépôts CDC) qui déposent leur trésorerie sur un compte ouvert directement au Trésor public.",
    example:
      "Exemple concret : les liquidités des mairies et des comptes postaux servent automatiquement de matelas de trésorerie à l'État central, sans qu'il ait besoin d'emprunter sur les marchés."
  },
  encadrement_credit: {
    id: "encadrement_credit",
    kind: "term",
    label: "Encadrement du crédit",
    definition:
      "Plafonnement administratif direct du volume de nouveaux prêts que chaque banque est autorisée à accorder chaque année, afin de freiner l'inflation sans trop relever les taux d'intérêt.",
    example:
      "Exemple concret : la Banque de France impose qu'une banque n'augmente pas ses prêts de plus de 8 % sur l'année ; si elle dépasse le quota, elle doit bloquer des réserves non rémunérées."
  },
  controle_changes: {
    id: "controle_changes",
    kind: "term",
    label: "Contrôle des changes",
    definition:
      "Réglementation qui limite ou interdit aux citoyens et aux entreprises d'acheter librement des devises étrangères ou de transférer leur épargne hors du pays.",
    example:
      "Exemple concret : en mars 1983, les touristes français partant à l'étranger sont soumis au « carnet de change », plafonnant leurs achats de devises à 2 000 francs par adulte et par an."
  },
  balance_paiements: {
    id: "balance_paiements",
    kind: "term",
    label: "Balance des paiements",
    definition:
      "Compte qui enregistre tous les échanges d'argent entre un pays et le reste du monde (exportations, importations, tourisme, prêts et investissements).",
    example:
      "Exemple concret : si la France importe beaucoup plus qu'elle n'exporte, elle manque de devises étrangères (marks, dollars) pour payer ses achats et subit une pression à la dévaluation."
  },
  sme: {
    id: "sme",
    kind: "term",
    label: "Système monétaire européen (SME, 1979–1998)",
    definition:
      "Accord entre pays européens qui encadre les fluctuations de leurs monnaies dans une marge étroite (en pratique autour du mark allemand), préparant la monnaie unique.",
    example:
      "Exemple concret : quand l'inflation française dépasse l'inflation allemande en 1981–1983, le franc bute sur son plancher face au mark, forçant trois dévaluations successives puis le tournant de la rigueur."
  },
  choc_volcker: {
    id: "choc_volcker",
    kind: "term",
    label: "Choc Volcker (1979–1982)",
    definition:
      "Relèvement brutal des taux d'intérêt directeurs américains (jusqu'à près de 20 %) décidé par Paul Volcker, président de la Réserve fédérale (Fed), pour casser l'inflation.",
    example:
      "Exemple concret : en faisant bondir le loyer du dollar à près de 20 %, la Fed aspire les capitaux mondiaux et oblige tous les autres pays, dont la France, à emprunter beaucoup plus cher."
  },
  taux_reel: {
    id: "taux_reel",
    kind: "term",
    label: "Taux d'intérêt réel (positif ou négatif)",
    definition:
      "Taux d'intérêt corrigé de l'inflation (taux affiché moins hausse des prix). Il mesure ce qu'un emprunt coûte ou rapporte réellement en pouvoir d'achat.",
    example:
      "Exemple concret : un emprunt à 8 % quand l'inflation est à 12 % a un taux réel négatif de -4 % (la dette fond) ; un emprunt à 8 % quand l'inflation tombe à 3 % a un taux réel positif de +5 % (la dette pèse lourd)."
  },
  taux_apparent: {
    id: "taux_apparent",
    kind: "term",
    label: "Taux d'intérêt apparent de la dette",
    definition:
      "Intérêt moyen effectivement payé par l'État sur l'ensemble de sa dette en cours (charge d'intérêts annuelle divisée par le stock total de dette).",
    example:
      "Exemple concret : même si les nouveaux emprunts sortent à 3 %, le taux apparent peut rester à 2 % tant que la majorité de l'ancienne dette a été empruntée à taux très bas."
  },
  concours_directs: {
    id: "concours_directs",
    kind: "term",
    label: "Concours directs au Trésor (avances)",
    definition:
      "Prêts directs ou facilités de caisse accordés par la banque centrale à l'État, sans passer par des investisseurs privés. Ils ont été plafonnés puis interdits en Europe au 1er janvier 1994.",
    example:
      "Exemple concret : en septembre 1973, la convention entre l'État et la Banque de France prévoit jusqu'à 20,5 milliards de francs de concours directs, dont 10,5 milliards sans intérêt."
  },
  fsc: {
    id: "fsc",
    kind: "term",
    label: "Fonds de stabilisation des changes (FSC)",
    definition:
      "Compte créé en 1936 et géré par la Banque de France pour acheter ou vendre des devises étrangères et soutenir le cours du franc sur le marché des changes.",
    example:
      "Exemple concret : quand le franc est attaqué face au mark ou au dollar, le FSC vend des réserves de devises pour racheter des francs et stabiliser leur cours."
  },
  oat: {
    id: "oat",
    kind: "term",
    label: "OAT (Obligations assimilables du Trésor)",
    definition:
      "Emprunts à moyen et long terme (de 2 à 50 ans) émis par l'État français depuis 1985 sous une forme standardisée pour être achetés et revendus facilement par des investisseurs du monde entier.",
    example:
      "Exemple concret : au lieu d'émettre un emprunt isolé difficile à revendre, le Trésor regroupe des tranches successives sur une même « souche » OAT à 10 ans, liquide sur les marchés."
  },
  btf: {
    id: "btf",
    kind: "term",
    label: "BTF (Bons du Trésor à taux fixe)",
    definition:
      "Titres de dette de l'État français à court terme (moins d'un an), créés en 1985 pour couvrir les décalages de trésorerie quotidiens entre impôts et dépenses.",
    example:
      "Exemple concret : chaque semaine, l'Agence France Trésor émet des BTF à 3, 6 ou 12 mois achetés par des banques et fonds monétaires."
  },
  matif: {
    id: "matif",
    kind: "term",
    label: "MATIF (Marché à terme international de France)",
    definition:
      "Bourse financière créée à Paris en février 1986 permettant aux investisseurs de se couvrir contre les variations futures des taux d'intérêt sur les emprunts d'État.",
    example:
      "Exemple concret : une banque étrangère qui achète des obligations françaises à 10 ans peut verrouiller son risque de taux sur le MATIF, ce qui rend la dette française plus attractive."
  },
  svt: {
    id: "svt",
    kind: "term",
    label: "SVT (Spécialistes en valeurs du Trésor)",
    definition:
      "Club restreint de grandes banques sélectionnées par l'État depuis 1987 qui s'engagent à participer à chaque vente de dette publique française et à animer sa revente quotidienne.",
    example:
      "Exemple concret : quand le Trésor met aux enchères 10 milliards d'euros d'OAT, les SVT achètent les titres en gros (marché primaire) avant de les revendre aux assureurs, fonds et banques (marché secondaire)."
  },
  opcvm: {
    id: "opcvm",
    kind: "term",
    label: "OPCVM (fonds de placement collectifs)",
    definition:
      "Fonds d'investissement (comme les SICAV) qui regroupent l'épargne de nombreux particuliers ou entreprises pour acheter des titres financiers (actions, obligations, bons du Trésor).",
    example:
      "Exemple concret : dans les années 1980, les épargnants déplacent une partie de leur argent des livrets classiques vers les SICAV monétaires, qui achètent directement des titres de dette."
  },
  dette_maastricht: {
    id: "dette_maastricht",
    kind: "term",
    label: "Dette au sens de Maastricht",
    definition:
      "Définition européenne standardisée de la dette publique brute consolidée (État central, Sécurité sociale et collectivités locales), mesurée à sa valeur faciale.",
    example:
      "Exemple concret : en 2024–2025, la dette française au sens de Maastricht dépasse 3 200 milliards d'euros, soit plus de 110 % du PIB annuel."
  },
  non_residents: {
    id: "non_residents",
    kind: "term",
    label: "Détenteurs non-résidents",
    definition:
      "Investisseurs situés hors de France (banques étrangères, fonds de pension, banques centrales étrangères) qui achètent des titres de dette publique française.",
    example:
      "Exemple concret : passés d'environ 1 % de la dette négociable au milieu des années 1980 à plus de 50 % au début des années 2000, ils financent une large part des emprunts français."
  },
  spread: {
    id: "spread",
    kind: "term",
    label: "Spread (écart de taux)",
    definition:
      "Différence entre le taux d'intérêt payé par un État pour emprunter et celui d'un pays jugé plus sûr (en zone euro, l'Allemagne).",
    example:
      "Exemple concret : si la France emprunte à 10 ans à 3,20 % et l'Allemagne à 2,50 %, le spread franco-allemand est de 0,70 point (70 points de base)."
  },
  marche_primaire_secondaire: {
    id: "marche_primaire_secondaire",
    kind: "term",
    label: "Marché primaire et marché secondaire",
    definition:
      "Sur le marché primaire, l'État vend un titre neuf pour la première fois (en levant de l'argent neuf). Sur le marché secondaire, des investisseurs s'échangent des titres déjà existants.",
    example:
      "Exemple concret : l'article 123 du traité européen interdit à la BCE d'acheter une obligation directement à l'État (primaire), mais l'autorise à la racheter ensuite à une banque (secondaire)."
  },
  article_123: {
    id: "article_123",
    kind: "term",
    label: "Article 123 du TFUE (ex-article 104 de Maastricht)",
    definition:
      "Règle constitutionnelle de l'Union européenne qui interdit à la BCE et aux banques centrales nationales de prêter directement aux États ou d'acheter leur dette à l'émission.",
    example:
      "Exemple concret : entré en vigueur le 1er janvier 1994, cet article met fin au crédit direct de la Banque de France au Trésor, mais n'empêche pas les rachats sur le marché secondaire (PSPP, PEPP)."
  },
  qe_pspp_pepp: {
    id: "qe_pspp_pepp",
    kind: "term",
    label: "Assouplissement quantitatif (QE : PSPP et PEPP)",
    definition:
      "Achats massifs d'obligations d'État déjà existantes par la banque centrale (marché secondaire) en créant de la monnaie centrale, afin de faire baisser les taux d'intérêt et soutenir l'économie. PSPP (2015) et PEPP (pandémie 2020) sont les deux grands programmes de la BCE.",
    example:
      "Exemple concret : en rachetant des centaines de milliards d'euros d'OAT françaises aux banques entre 2015 et 2022, l'Eurosystème a fini par détenir plus d'un cinquième de la dette publique française."
  },
  qt: {
    id: "qt",
    kind: "term",
    label: "Resserrement quantitatif (QT)",
    definition:
      "Mouvement inverse du QE : la banque centrale cesse de réinvestir les obligations arrivées à échéance afin de réduire progressivement la taille de son bilan.",
    example:
      "Exemple concret : depuis 2023, quand une OAT détenue par la Banque de France arrive à échéance, l'État la rembourse et la Banque de France n'en rachète pas une nouvelle."
  },
  tltro: {
    id: "tltro",
    kind: "term",
    label: "TLTRO (prêts ciblés à long terme de la BCE)",
    definition:
      "Prêts pluriannuels accordés à taux très bas (parfois négatifs) par la BCE aux banques commerciales, à condition qu'elles continuent de prêter aux entreprises et aux ménages.",
    example:
      "Exemple concret : pendant le Covid (TLTRO III), les banques ont emprunté des centaines de milliards d'euros à la BCE jusqu'à -1 % d'intérêt pour éviter une panne du crédit."
  },
  ela: {
    id: "ela",
    kind: "term",
    label: "ELA (Aide d'urgence en liquidité)",
    definition:
      "Prêt exceptionnel accordé en dernier recours par une banque centrale nationale à une banque solvable mais momentanément à court de cash, aux risques de la banque nationale.",
    example:
      "Exemple concret : utilisé en Grèce en 2015 pour maintenir les guichets bancaires ouverts durant la crise des dépôts."
  },
  omt_smp: {
    id: "omt_smp",
    kind: "term",
    label: "SMP (2010) et OMT (2012)",
    definition:
      "Programmes d'intervention d'urgence de la BCE durant la crise de la zone euro : achats ciblés de dette grecque, italienne ou espagnole (SMP), puis promesse d'achats illimités sous conditions (OMT) qui a suffi à calmer les marchés sans jamais être activée.",
    example:
      "Exemple concret : après le « whatever it takes » de Mario Draghi (juillet 2012) et l'annonce de l'OMT, les taux d'emprunt espagnols et italiens ont chuté sans qu'un seul euro soit dépensé."
  },
  frg: {
    id: "frg",
    kind: "term",
    label: "FRG (Fonds pour risques généraux)",
    definition:
      "Réserve financière mise de côté par la Banque de France durant les années bénéficiaires pour absorber les pertes des années difficiles sans faire appel au budget de l'État.",
    example:
      "Exemple concret : en 2023, la Banque de France puise 12,4 milliards d'euros dans son FRG pour ramener son résultat comptable à zéro ; une fois ce matelas épuisé, la perte de 7,7 milliards en 2024 apparaît pleinement."
  },
  rrrode: {
    id: "rrrode",
    kind: "term",
    label: "RRRODE (Réserve de réévaluation de l'or et des devises)",
    definition:
      "Ligne du bilan comptable de la Banque de France enregistrant la hausse de valeur de son stock d'or et de devises, tant que cet or n'est pas vendu.",
    example:
      "Exemple concret : quand le prix de l'or monte, le stock de 2 437 tonnes de la Banque de France gagne des dizaines de milliards de plus-value latente, inscrite en réserve sans pouvoir servir à payer un dividende."
  },
  revenu_monetaire: {
    id: "revenu_monetaire",
    kind: "term",
    label: "Revenu monétaire net",
    definition:
      "Différence entre ce que rapportent les prêts et obligations achetés par la banque centrale et les intérêts qu'elle verse sur les dépôts des banques commerciales.",
    example:
      "Exemple concret : en 2023–2024, la Banque de France touche environ 1 % sur ses vieilles obligations mais verse jusqu'à 4 % sur les dépôts bancaires : l'écart devient négatif et crée une perte comptable."
  },
  ways_and_means: {
    id: "ways_and_means",
    kind: "term",
    label: "Compte « Ways and Means » (Banque d'Angleterre)",
    definition:
      "Ligne de découvert directe du Trésor britannique auprès de la Banque d'Angleterre, héritée du XVIIe siècle et conservée comme filet de sécurité d'urgence.",
    example:
      "Exemple concret : en avril 2020, Londres a temporairement rouvert ce découvert pour sécuriser la trésorerie face au choc sanitaire, sans avoir besoin d'y recourir durablement."
  },
  deferred_asset: {
    id: "deferred_asset",
    kind: "term",
    label: "Actif différé (« Deferred Asset » de la Fed)",
    definition:
      "Mécanisme comptable de la Réserve fédérale américaine : quand elle subit des pertes, elle n'appelle pas d'argent au Trésor, mais suspend ses versements futurs jusqu'à avoir comblé son déficit cumulé.",
    example:
      "Exemple concret : avec un actif différé dépassant 200 milliards de dollars en 2024, la Fed ne reversera aucun bénéfice au Trésor américain tant que ses gains futurs n'auront pas effacé cette ardoise."
  },
  gilts: {
    id: "gilts",
    kind: "term",
    label: "Gilts (obligations d'État britanniques)",
    definition:
      "Emprunts d'État émis par le Trésor du Royaume-Uni (équivalent britannique des OAT françaises), historiquement appelés ainsi à cause de la tranche dorée des certificats.",
    example:
      "Exemple concret : entre 2009 et 2021, la Banque d'Angleterre a racheté jusqu'à 875 milliards de livres sterling de gilts dans le cadre de son programme APF, garanti par le Trésor britannique."
  },
  sommiers_domaines: {
    id: "sommiers_domaines",
    kind: "term",
    label: "Sommiers des Domaines (et procès-verbaux d'adjudication)",
    definition:
      "Registres comptables tenus dans chaque département pendant la Révolution pour inscrire, paiement par paiement, les sommes réellement versées par les acheteurs de Biens nationaux.",
    example:
      "Exemple concret : un domaine adjugé 125 000 livres en 1795 mais payé en plusieurs fois dans les sommiers ne rapporte finalement à l'État que 3 708 livres réelles en valeur métal."
  },
  excedent_primaire: {
    id: "excedent_primaire",
    kind: "term",
    label: "Excédent primaire",
    definition:
      "Situation budgétaire où les impôts encaissés par l'État dépassent toutes ses dépenses publiques hors intérêts de la dette. C'est ce surplus qui permet de payer les intérêts sans emprunter indéfiniment.",
    example:
      "Exemple concret : au XVIIIe siècle, la Grande-Bretagne dégage régulièrement un excédent primaire après chaque guerre, rassurant les prêteurs sur sa capacité à honorer ses Consols."
  },
  monetisation: {
    id: "monetisation",
    kind: "term",
    label: "Monétisation de la dette",
    definition:
      "Financement d'un déficit public par création de monnaie centrale nouvelle plutôt que par l'impôt ou l'emprunt auprès d'épargnants existants.",
    example:
      "Exemple concret : lorsque l'État obtient une avance en billets neufs pour payer ses fournisseurs sans recette fiscale en face, la masse monétaire augmente directement."
  }
}

interface CustomTipOptions {
  readonly title?: string | undefined
  readonly body?: string | undefined
  readonly extra?: string | undefined
}

/**
 * Affiche une unité ou une somme monétaire avec infobulle accessible
 * (survol souris, focus clavier, tap mobile).
 */
export const unitTip = <M>(
  h: Html.H<M>,
  unitId: keyof typeof UNIT_GLOSSARY,
  displayText: string,
  custom?: CustomTipOptions
): View.Content<M, never> | string => {
  const entry = UNIT_GLOSSARY[unitId]
  if (!entry) return displayText
  return h.button
    .class("gloss-tip", "gloss-tip--unit")
    .attrs({
      type: "button",
      "data-gloss-kind": "unit",
      "data-gloss-id": entry.id,
      "data-gloss-title": custom?.title ?? entry.label,
      "data-gloss-body": custom?.body ?? entry.meaning,
      "data-gloss-extra": custom?.extra ?? entry.benchmark,
      "aria-expanded": "false"
    })
    .children(displayText)
}

/**
 * Affiche un terme financier technique avec infobulle accessible
 * (définition en français courant + exemple concret chiffré).
 */
export const termTip = <M>(
  h: Html.H<M>,
  termId: keyof typeof TERM_GLOSSARY,
  displayText: string,
  custom?: CustomTipOptions
): View.Content<M, never> | string => {
  const entry = TERM_GLOSSARY[termId]
  if (!entry) return displayText
  const extra = custom?.extra ?? entry.example
  return h.button
    .class("gloss-tip", "gloss-tip--term")
    .attrs({
      type: "button",
      "data-gloss-kind": "term",
      "data-gloss-id": entry.id,
      "data-gloss-title": custom?.title ?? entry.label,
      "data-gloss-body": custom?.body ?? entry.definition,
      ...(extra !== undefined ? { "data-gloss-extra": extra } : {}),
      "aria-expanded": "false"
    })
    .children(displayText)
}

interface PatternRule {
  readonly key: string
  readonly kind: GlossKind
  readonly entryId: string
  readonly regex: RegExp
  readonly buildCustom?: (match: RegExpExecArray) => CustomTipOptions | undefined
}

const parseFrenchNumber = (raw: string): number | null => {
  const cleaned = raw.replace(/[\s\u00A0\u202F]/g, "").replace(",", ".")
  const n = Number(cleaned)
  return Number.isFinite(n) ? n : null
}

const formatApproxFrench = (n: number): string => {
  if (n >= 1000) {
    return Math.round(n)
      .toString()
      .replace(/\B(?=(\d{3})+(?!\d))/g, "\u00A0")
  }
  if (n >= 10) return String(Math.round(n))
  if (n >= 1) return n.toFixed(1).replace(".", ",").replace(/,0$/, "")
  return n.toFixed(2).replace(".", ",")
}

/**
 * Construit un repère historique concret adapté au montant en livres tournois.
 * Base : un ouvrier/manœuvre parisien gagne environ 1 à 1,5 livre/jour (~300–400 livres/an) au XVIIIe siècle.
 */
const buildLivreBenchmark = (
  amountRaw: string,
  scaleRaw?: string | undefined
): CustomTipOptions | undefined => {
  const n = parseFrenchNumber(amountRaw)
  if (n === null || n <= 0) return undefined
  const scale = (scaleRaw ?? "").toLowerCase()
  let totalLivres = n
  if (scale.startsWith("milliard") || scale === "mds" || scale === "md") {
    totalLivres = n * 1_000_000_000
  } else if (scale.startsWith("million") || scale === "m") {
    totalLivres = n * 1_000_000
  }

  if (totalLivres >= 1_000_000_000) {
    const yearsOfRoyalRevenue = totalLivres / 500_000_000
    return {
      extra: `Ordre de grandeur XVIIIe s. : ${amountRaw}${scaleRaw ? ` ${scaleRaw}` : ""} de livres tournois représentent environ ${formatApproxFrench(yearsOfRoyalRevenue)} années entières de recettes fiscales du royaume de France (environ 500 millions de livres par an en 1788).`
    }
  }
  if (totalLivres >= 1_000_000) {
    const pctRoyalRev = (totalLivres / 500_000_000) * 100
    const workerYears = totalLivres / 350
    return {
      extra: `Ordre de grandeur XVIIIe s. : à raison d'environ 1 à 1,5 livre/jour pour un ouvrier parisien (~350 livres/an), cette somme représente près de ${formatApproxFrench(workerYears)} années de salaire ouvrier${pctRoyalRev >= 1 ? ` (soit environ ${formatApproxFrench(pctRoyalRev)} % des recettes annuelles de la monarchie)` : ""}.`
    }
  }
  if (totalLivres >= 500) {
    const yearsLow = Math.max(1, Math.round(totalLivres / 400))
    const yearsHigh = Math.max(yearsLow, Math.round(totalLivres / 300))
    return {
      extra: `Ordre de grandeur XVIIIe s. : un ouvrier parisien gagnant environ 1 à 1,5 livre par jour (~300 à 400 livres/an), ${amountRaw} livres tournois équivalent à environ ${yearsLow === yearsHigh ? yearsLow : `${yearsLow} à ${yearsHigh}`} années de salaire ouvrier.`
    }
  }
  return undefined
}

const buildPenceBenchmark = (penceRaw: string): CustomTipOptions | undefined => {
  const n = parseFrenchNumber(penceRaw)
  if (n === null || n <= 0) return undefined
  const p1795 = UNIT_GLOSSARY.penny_sterling_1795
  const p1720 = UNIT_GLOSSARY.penny_sterling_1720
  if (n < 2 && p1795) {
    const loss = Math.max(0, Math.min(99.9, (1 - n / 30) * 100))
    return {
      title: p1795.label,
      body: p1795.meaning,
      extra: `Ordre de grandeur : avant 1789, le change de la livre française à Londres avoisinait 29 à 30 pence sterling. À ${penceRaw} penny, la monnaie papier française a perdu environ ${formatApproxFrench(loss)} % de sa valeur à Londres.`
    }
  }
  if (n <= 15 && p1720) {
    const loss = Math.max(0, Math.min(99, (1 - n / 45.3) * 100))
    return {
      title: p1720.label,
      body: p1720.meaning,
      extra: `Ordre de grandeur : en 1716, le pair métallique à Londres était de 45,3 pence sterling pour 1 écu de 3 livres tournois. À ${penceRaw} pence, la monnaie française perd environ ${formatApproxFrench(loss)} % de sa valeur face à la livre sterling.`
    }
  }
  if (!p1720) return undefined
  return {
    title: p1720.label,
    body: p1720.meaning,
    extra: `Ordre de grandeur : 45,3 pence sterling pour 1 écu de 3 livres correspond au pair métallique Paris–Londres en 1716 (1 £ sterling = 240 pence). Un cours proche de 45–48 pence indique une monnaie française stable.`
  }
}

/**
 * Règles ordonnées de la plus spécifique à la plus générale pour enrichir
 * automatiquement les paragraphes éditoriaux sans altérer les chaînes sources
 * vérifiées par scripts/check-editorial.ts.
 *
 * IMPORTANT : ne JAMAIS appliquer sur les citations primaires verbatim (.archive-quote-text).
 */
const GLOSS_RULES: ReadonlyArray<PatternRule> = [
  // 1. Unités & montants historiques chiffrés
  {
    key: "unit:livre_tournois_amount",
    kind: "unit",
    entryId: "livre_tournois",
    regex:
      /\b(\d[\d\s\u00A0]*(?:,\d+)?)\s*(?:(milliards?|millions?)\s+de\s+)?livres?\s+tournois\b/gi,
    buildCustom: (m) => buildLivreBenchmark(m[1]!, m[2])
  },
  {
    key: "unit:marc_argent",
    kind: "unit",
    entryId: "marc_argent",
    regex: /\b\d+(?:,\d+)?\s+livres?\s+par\s+marc(?:\s+d'argent)?|\bmarcs?\s+d'argent\b/gi
  },
  {
    key: "unit:pence_amount",
    kind: "unit",
    entryId: "penny_sterling_1720",
    regex: /\b(\d+(?:,\d+)?)\s*(?:pence|penny)\s+sterling\b/gi,
    buildCustom: (m) => buildPenceBenchmark(m[1]!)
  },
  {
    key: "unit:sou_denier",
    kind: "unit",
    entryId: "sou_denier",
    regex: /\b\d+\s+sous(?:\s+\d+\s+deniers)?\b/gi
  },
  {
    key: "unit:ecu_3_livres",
    kind: "unit",
    entryId: "ecu_3_livres",
    regex: /\bécu(?:s)?\s+de\s+3\s+livres(?:\s+tournois)?\b/gi
  },
  {
    key: "unit:livre_tournois",
    kind: "unit",
    entryId: "livre_tournois",
    regex: /\blivres?\s+tournois\b/gi
  },
  {
    key: "unit:livre_sterling",
    kind: "unit",
    entryId: "livre_sterling",
    regex: /\blivres?\s+sterling\b/gi
  },
  {
    key: "unit:franc_germinal",
    kind: "unit",
    entryId: "franc_germinal",
    regex: /\bfrancs?\s+germinal\b|\bfranc-or\b|\bfrancs-or\b/gi
  },
  {
    key: "unit:franc_poincare",
    kind: "unit",
    entryId: "franc_poincare",
    regex: /\bfrancs?\s+Poincaré\b/gi
  },
  {
    key: "unit:ancien_franc",
    kind: "unit",
    entryId: "ancien_franc",
    regex: /\banciens?\s+francs?\b|\bnouveaux?\s+francs?\b/gi
  },
  {
    key: "unit:pour_mille",
    kind: "unit",
    entryId: "pour_mille",
    regex: /\b\d+(?:,\d+)?\s*‰/g
  },
  {
    key: "unit:point_de_base",
    kind: "unit",
    entryId: "point_de_base",
    regex: /\b\d+\s+points?\s+de\s+base\b/gi
  },
  {
    key: "unit:ecu_europeen",
    kind: "unit",
    entryId: "ecu_europeen",
    regex: /\b\d+(?:,\d+)?\s+(?:milliards?\s+d')?Écus\b/g
  },

  // 2. Termes financiers & institutionnels (expressions composées d'abord)
  {
    key: "term:escompte_trois_signatures",
    kind: "term",
    entryId: "escompte_trois_signatures",
    regex: /\bescompte\s+à\s+(?:trois|3)\s+signatures\b/gi
  },
  {
    key: "term:caisse_escompte",
    kind: "term",
    entryId: "caisse_escompte",
    regex: /\bCaisse\s+d'Escompte\b/g
  },
  {
    key: "term:escompte",
    kind: "term",
    entryId: "escompte",
    regex: /\btaux\s+d'escompte\b|\bescompter?\b|\bescomptés?\b|\bescomptant\b/gi
  },
  {
    key: "term:lettre_de_change",
    kind: "term",
    entryId: "lettre_de_change",
    regex: /\blettres?\s+de\s+change\b|\beffets?\s+(?:de\s+commerce|commerçables?)\b/gi
  },
  {
    key: "term:agiotage",
    kind: "term",
    entryId: "agiotage",
    regex: /\bagiotage\b|\bagioteurs?\b/gi
  },
  {
    key: "term:encaisse_metallique",
    kind: "term",
    entryId: "encaisse_metallique",
    regex: /\bencaisse(?:\s+(?:métallique|or|en\s+espèces))?\b/gi
  },
  {
    key: "term:taux_couverture",
    kind: "term",
    entryId: "taux_couverture",
    regex: /\btaux\s+de\s+couverture(?:\s+or)?\b|\bcouverture\s+(?:or|métallique)\b/gi
  },
  {
    key: "term:convertibilite",
    kind: "term",
    entryId: "convertibilite",
    regex: /\binconvertibilité\b|\bconvertibilité(?:\s+(?:or|métallique))?\b/gi
  },
  {
    key: "term:cours_force",
    kind: "term",
    entryId: "cours_force",
    regex: /\bcours\s+forcé\b/gi
  },
  {
    key: "term:numeraire",
    kind: "term",
    entryId: "numeraire",
    regex: /\bnuméraire\b/gi
  },
  {
    key: "term:pair_metallique",
    kind: "term",
    entryId: "pair_metallique",
    regex: /\bpair\s+métallique\b|\bau\s+pair\b/gi
  },
  {
    key: "term:banqueroute_deux_tiers",
    kind: "term",
    entryId: "banqueroute_deux_tiers",
    regex: /\bbanqueroute\s+des\s+Deux-Tiers\b|\bTiers\s+consolidé\b/gi
  },
  {
    key: "term:mandat_territorial",
    kind: "term",
    entryId: "mandat_territorial",
    regex: /\bmandats?\s+territoria(?:l|ux)\b/gi
  },
  {
    key: "term:assignat",
    kind: "term",
    entryId: "assignat",
    regex: /\bassignats?\b/gi
  },
  {
    key: "term:seigneuriage",
    kind: "term",
    entryId: "seigneuriage",
    regex: /\bseigneuriage\b/gi
  },
  {
    key: "term:mutation_monetaire",
    kind: "term",
    entryId: "mutation_monetaire",
    regex: /\bmutations?\s+monétaires?\b/gi
  },
  {
    key: "term:demonetisation",
    kind: "term",
    entryId: "demonetisation",
    regex: /\bdémonétisation\b|\bdémonétisés?\b/gi
  },
  {
    key: "term:visa_1721",
    kind: "term",
    entryId: "visa_1721",
    regex: /\bopération\s+du\s+Visa\b|\ble\s+Visa\b/g
  },
  {
    key: "term:consols",
    kind: "term",
    entryId: "consols",
    regex: /\bConsols(?:\s+3\s*%)?\b/g
  },
  {
    key: "term:effets_reels",
    kind: "term",
    entryId: "effets_reels",
    regex: /\bdoctrine\s+des\s+effets\s+réels\b/gi
  },
  {
    key: "term:plafond_emission",
    kind: "term",
    entryId: "plafond_emission",
    regex: /\bplafonds?\s+(?:d'émission|d'avances|léga(?:l|ux))\b/gi
  },
  {
    key: "term:bons_defense_nationale",
    kind: "term",
    entryId: "bons_defense_nationale",
    regex: /\bbons?\s+de\s+la\s+Défense\s+nationale\b/gi
  },
  {
    key: "term:planchers_bons_tresor",
    kind: "term",
    entryId: "planchers_bons_tresor",
    regex: /\bplanchers?\s+de\s+bons(?:\s+du\s+Trésor)?\b/gi
  },
  {
    key: "term:bon_du_tresor",
    kind: "term",
    entryId: "bon_du_tresor",
    regex: /\bbons?\s+du\s+Trésor\b/gi
  },
  {
    key: "term:dette_flottante",
    kind: "term",
    entryId: "dette_flottante",
    regex: /\bdette\s+flottante\b/gi
  },
  {
    key: "term:reescompte",
    kind: "term",
    entryId: "reescompte",
    regex: /\bréescompte\b|\bréescompter\b/gi
  },
  {
    key: "term:redevance",
    kind: "term",
    entryId: "redevance",
    regex: /\bredevance\b|\bcirculation\s+productive\b/gi
  },
  {
    key: "term:caisse_amortissement",
    kind: "term",
    entryId: "caisse_amortissement",
    regex: /\bCaisse\s+d'amortissement\b/gi
  },
  {
    key: "term:cautionnement",
    kind: "term",
    entryId: "cautionnement",
    regex: /\bcautionnements?\b/gi
  },
  {
    key: "term:protet",
    kind: "term",
    entryId: "protet",
    regex: /\bprotêts?\b/gi
  },
  {
    key: "term:majorat",
    kind: "term",
    entryId: "majorat",
    regex: /\bmajorats?\b/gi
  },
  {
    key: "term:censeur",
    kind: "term",
    entryId: "censeur",
    regex: /\bcenseurs?\b/gi
  },
  {
    key: "term:receveurs_generaux",
    kind: "term",
    entryId: "receveurs_generaux",
    regex: /\breceveurs?\s+généraux\b/gi
  },
  {
    key: "term:effets_publics",
    kind: "term",
    entryId: "effets_publics",
    regex: /\beffets\s+publics\b/gi
  },
  {
    key: "term:etalon_or",
    kind: "term",
    entryId: "etalon_or",
    regex: /\bétalon-or\b|\bBloc-or\b/gi
  },
  {
    key: "term:devaluation",
    kind: "term",
    entryId: "devaluation",
    regex: /\bdévaluations?\b/gi
  },
  {
    key: "term:circuit_du_tresor",
    kind: "term",
    entryId: "circuit_du_tresor",
    regex: /\b[Cc]ircuit\s+du\s+Trésor\b/g
  },
  {
    key: "term:repression_financiere",
    kind: "term",
    entryId: "repression_financiere",
    regex: /\brépression\s+financière\b/gi
  },
  {
    key: "term:correspondants_du_tresor",
    kind: "term",
    entryId: "correspondants_du_tresor",
    regex: /\bcorrespondants\s+du\s+Trésor\b/gi
  },
  {
    key: "term:encadrement_credit",
    kind: "term",
    entryId: "encadrement_credit",
    regex: /\bencadrement\s+du\s+crédit\b/gi
  },
  {
    key: "term:controle_changes",
    kind: "term",
    entryId: "controle_changes",
    regex: /\bcontrôle\s+des\s+changes\b/gi
  },
  {
    key: "term:balance_paiements",
    kind: "term",
    entryId: "balance_paiements",
    regex: /\bbalance\s+des\s+paiements\b/gi
  },
  {
    key: "term:sme",
    kind: "term",
    entryId: "sme",
    regex: /\bSystème\s+monétaire\s+européen\b|\bSME\b/g
  },
  {
    key: "term:choc_volcker",
    kind: "term",
    entryId: "choc_volcker",
    regex: /\bchoc\s+Volcker\b|\bFed\s+Funds\b/g
  },
  {
    key: "term:taux_reel",
    kind: "term",
    entryId: "taux_reel",
    regex: /\btaux\s+(?:d'intérêt\s+)?réels?\b/gi
  },
  {
    key: "term:taux_apparent",
    kind: "term",
    entryId: "taux_apparent",
    regex: /\btaux\s+(?:d'intérêt\s+)?apparent\b/gi
  },
  {
    key: "term:concours_directs",
    kind: "term",
    entryId: "concours_directs",
    regex: /\bconcours\s+directs?\b/gi
  },
  {
    key: "term:fsc",
    kind: "term",
    entryId: "fsc",
    regex: /\bFonds\s+de\s+stabilisation\s+des\s+changes\b|\bFSC\b/g
  },
  {
    key: "term:oat",
    kind: "term",
    entryId: "oat",
    regex: /\bOAT\b/g
  },
  {
    key: "term:btf",
    kind: "term",
    entryId: "btf",
    regex: /\bBTF\b/g
  },
  {
    key: "term:matif",
    kind: "term",
    entryId: "matif",
    regex: /\bMATIF\b/g
  },
  {
    key: "term:svt",
    kind: "term",
    entryId: "svt",
    regex: /\bSVT\b/g
  },
  {
    key: "term:opcvm",
    kind: "term",
    entryId: "opcvm",
    regex: /\bOPCVM\b/g
  },
  {
    key: "term:dette_maastricht",
    kind: "term",
    entryId: "dette_maastricht",
    regex: /\bdette\s+au\s+sens\s+de\s+Maastricht\b/gi
  },
  {
    key: "term:non_residents",
    kind: "term",
    entryId: "non_residents",
    regex: /\bnon-résidents\b/gi
  },
  {
    key: "term:spread",
    kind: "term",
    entryId: "spread",
    regex: /\bspreads?\b/gi
  },
  {
    key: "term:marche_primaire_secondaire",
    kind: "term",
    entryId: "marche_primaire_secondaire",
    regex: /\bmarché\s+(?:primaire|secondaire)\b/gi
  },
  {
    key: "term:article_123",
    kind: "term",
    entryId: "article_123",
    regex: /\barticle\s+123(?:\s+TFUE)?\b/gi
  },
  {
    key: "term:qe_pspp_pepp",
    kind: "term",
    entryId: "qe_pspp_pepp",
    regex: /\bPSPP\b|\bPEPP\b|\bQE\b|\bassouplissement\s+quantitatif\b/g
  },
  {
    key: "term:qt",
    kind: "term",
    entryId: "qt",
    regex: /\bQT\b|\bresserrement\s+quantitatif\b/g
  },
  {
    key: "term:tltro",
    kind: "term",
    entryId: "tltro",
    regex: /\bTLTRO(?:\s+III)?\b/g
  },
  {
    key: "term:ela",
    kind: "term",
    entryId: "ela",
    regex: /\bELA\b/g
  },
  {
    key: "term:omt_smp",
    kind: "term",
    entryId: "omt_smp",
    regex: /\bOMT\b|\bSMP\b/g
  },
  {
    key: "term:frg",
    kind: "term",
    entryId: "frg",
    regex: /\bFonds\s+pour\s+risques\s+généraux\b|\bFRG\b/g
  },
  {
    key: "term:rrrode",
    kind: "term",
    entryId: "rrrode",
    regex: /\bRRRODE\b/g
  },
  {
    key: "term:revenu_monetaire",
    kind: "term",
    entryId: "revenu_monetaire",
    regex: /\brevenu\s+monétaire(?:\s+net)?\b/gi
  },
  {
    key: "term:ways_and_means",
    kind: "term",
    entryId: "ways_and_means",
    regex: /\bWays\s+and\s+Means\b/g
  },
  {
    key: "term:deferred_asset",
    kind: "term",
    entryId: "deferred_asset",
    regex: /\bDeferred\s+Asset\b/g
  },
  {
    key: "term:gilts",
    kind: "term",
    entryId: "gilts",
    regex: /\bgilts\b/gi
  },
  {
    key: "term:sommiers_domaines",
    kind: "term",
    entryId: "sommiers_domaines",
    regex: /\bsommiers?\s+des\s+Domaines\b/gi
  },
  {
    key: "term:excedent_primaire",
    kind: "term",
    entryId: "excedent_primaire",
    regex: /\bexcédents?\s+primaires?\b/gi
  },
  {
    key: "term:monetisation",
    kind: "term",
    entryId: "monetisation",
    regex: /\bmonétisation\b|\bmonétiser\b/gi
  },
  {
    key: "term:rente",
    kind: "term",
    entryId: "rente",
    regex: /\brentes?(?:\s+(?:perpétuelles?|à\s+\d+\s*%|\d+\s*%))?\b/gi
  },
  {
    key: "term:annuite",
    kind: "term",
    entryId: "annuite",
    regex: /\bannuités?\b/gi
  }
]

interface TextMatch {
  readonly start: number
  readonly end: number
  readonly text: string
  readonly rule: PatternRule
  readonly custom?: CustomTipOptions | undefined
}

/**
 * Transforme une chaîne éditoriale en nœuds texte + infobulles accessibles
 * (`unitTip` et `termTip`), en ne soulignant chaque notion qu'une seule fois
 * par bloc pour préserver la lisibilité de l'édition critique.
 *
 * Ne JAMAIS appeler à l'intérieur d'un <button>, d'un <a>, ni sur une citation
 * primaire verbatim (.archive-quote-text).
 */
export const annotatePedagogicText = <M>(
  h: Html.H<M>,
  text: string
): ReadonlyArray<View.Content<M, never> | string> => {
  if (!text) return [""]

  const candidates: Array<TextMatch> = []
  for (const rule of GLOSS_RULES) {
    const re = new RegExp(rule.regex.source, rule.regex.flags)
    let m: RegExpExecArray | null
    while ((m = re.exec(text)) !== null) {
      if (m[0].length === 0) break
      candidates.push({
        start: m.index,
        end: m.index + m[0].length,
        text: m[0],
        rule,
        custom: rule.buildCustom ? rule.buildCustom(m) : undefined
      })
    }
  }

  if (candidates.length === 0) return [text]

  // Trier par position de début puis par longueur décroissante (préférence aux expressions composées)
  candidates.sort((a, b) => a.start - b.start || b.end - a.end)

  const accepted: Array<TextMatch> = []
  const seenEntries = new Set<string>()
  let cursor = 0

  for (const cand of candidates) {
    if (cand.start < cursor) continue
    // Pour les montants chiffrés en livres ou pence, on peut garder un repère par montant distinct ;
    // pour les termes généraux, une seule infobulle par entrée dans un même bloc.
    const dedupKey =
      cand.rule.key === "unit:livre_tournois_amount" ||
      cand.rule.key === "unit:pence_amount"
        ? `${cand.rule.key}:${cand.text.toLowerCase()}`
        : `${cand.rule.kind}:${cand.rule.entryId}`
    if (seenEntries.has(dedupKey)) continue
    seenEntries.add(dedupKey)
    accepted.push(cand)
    cursor = cand.end
  }

  if (accepted.length === 0) return [text]

  const out: Array<View.Content<M, never> | string> = []
  let pos = 0
  for (const item of accepted) {
    if (item.start > pos) {
      out.push(text.slice(pos, item.start))
    }
    if (item.rule.kind === "unit") {
      out.push(
        unitTip(
          h,
          item.rule.entryId as keyof typeof UNIT_GLOSSARY,
          item.text,
          item.custom
        )
      )
    } else {
      out.push(
        termTip(
          h,
          item.rule.entryId as keyof typeof TERM_GLOSSARY,
          item.text,
          item.custom
        )
      )
    }
    pos = item.end
  }
  if (pos < text.length) {
    out.push(text.slice(pos))
  }
  return out
}

/**
 * Contrôleur global léger pour l'infobulle unique ancrée sur <body> en position: fixed.
 * Garantit :
 * - ouverture au survol souris (hover), au focus clavier (focus-visible) et au tap/clic mobile ;
 * - positionnement intelligent borné au viewport (zéro débordement horizontal sur 390px) ;
 * - fermeture sur Escape, clic extérieur ou bouton ×.
 */
export const initGlossaryPopover = (): void => {
  if (typeof document === "undefined" || typeof window === "undefined") return
  if (document.getElementById("gloss-popover")) return

  const popover = document.createElement("div")
  popover.id = "gloss-popover"
  popover.className = "gloss-popover"
  popover.setAttribute("role", "tooltip")
  popover.setAttribute("aria-live", "polite")
  popover.hidden = true

  const header = document.createElement("div")
  header.className = "gloss-popover-head"

  const badge = document.createElement("span")
  badge.className = "gloss-popover-badge"

  const closeBtn = document.createElement("button")
  closeBtn.type = "button"
  closeBtn.className = "gloss-popover-close"
  closeBtn.setAttribute("aria-label", "Fermer l'explication")
  closeBtn.textContent = "×"

  header.append(badge, closeBtn)

  const titleEl = document.createElement("div")
  titleEl.className = "gloss-popover-title"

  const bodyEl = document.createElement("p")
  bodyEl.className = "gloss-popover-body"

  const extraEl = document.createElement("p")
  extraEl.className = "gloss-popover-extra"

  popover.append(header, titleEl, bodyEl, extraEl)
  document.body.appendChild(popover)

  let activeTrigger: HTMLElement | null = null
  let isPinned = false
  let hideTimer: number | null = null

  const clearHideTimer = () => {
    if (hideTimer !== null) {
      window.clearTimeout(hideTimer)
      hideTimer = null
    }
  }

  const positionPopover = (trigger: HTMLElement) => {
    const rect = trigger.getBoundingClientRect()
    const vw = window.innerWidth
    const vh = window.innerHeight
    const margin = 12
    const gap = 10

    // Mesure réelle après affichage hors-flux
    popover.style.left = "0px"
    popover.style.top = "0px"
    const popRect = popover.getBoundingClientRect()
    const popW = Math.min(popRect.width || 320, vw - margin * 2)
    const popH = popRect.height || 140

    const triggerCenterX = rect.left + rect.width / 2
    let left = triggerCenterX - popW / 2
    left = Math.max(margin, Math.min(vw - popW - margin, left))

    const spaceAbove = rect.top - margin
    const spaceBelow = vh - rect.bottom - margin
    const placeBelow = spaceAbove < popH + gap && spaceBelow >= spaceAbove

    let top = placeBelow ? rect.bottom + gap : rect.top - popH - gap
    top = Math.max(margin, Math.min(vh - popH - margin, top))

    const arrowX = Math.max(16, Math.min(popW - 16, triggerCenterX - left))
    popover.style.left = `${Math.round(left)}px`
    popover.style.top = `${Math.round(top)}px`
    popover.style.setProperty("--arrow-x", `${Math.round(arrowX)}px`)
    popover.dataset.placement = placeBelow ? "bottom" : "top"
  }

  const closePopover = () => {
    clearHideTimer()
    if (activeTrigger) {
      activeTrigger.setAttribute("aria-expanded", "false")
      activeTrigger.removeAttribute("aria-describedby")
      activeTrigger.classList.remove("is-open")
      activeTrigger = null
    }
    isPinned = false
    popover.hidden = true
    popover.classList.remove("is-visible")
  }

  const openPopover = (trigger: HTMLElement, pinned: boolean) => {
    clearHideTimer()
    if (activeTrigger && activeTrigger !== trigger) {
      activeTrigger.setAttribute("aria-expanded", "false")
      activeTrigger.removeAttribute("aria-describedby")
      activeTrigger.classList.remove("is-open")
    }
    activeTrigger = trigger
    isPinned = pinned

    const kind = trigger.dataset.glossKind === "unit" ? "unit" : "term"
    const title = trigger.dataset.glossTitle ?? trigger.textContent ?? ""
    const body = trigger.dataset.glossBody ?? ""
    const extra = trigger.dataset.glossExtra ?? ""

    popover.dataset.kind = kind
    badge.textContent =
      kind === "unit" ? "Unité & repère d'époque" : "Repère financier"
    titleEl.textContent = title
    bodyEl.textContent = body
    if (extra) {
      extraEl.textContent = extra
      extraEl.hidden = false
    } else {
      extraEl.textContent = ""
      extraEl.hidden = true
    }

    trigger.setAttribute("aria-expanded", "true")
    trigger.setAttribute("aria-describedby", popover.id)
    trigger.classList.add("is-open")

    popover.hidden = false
    positionPopover(trigger)
    popover.classList.add("is-visible")
  }

  const scheduleHide = () => {
    if (isPinned) return
    clearHideTimer()
    hideTimer = window.setTimeout(() => {
      if (!isPinned) closePopover()
    }, 180)
  }

  const findTrigger = (target: EventTarget | null): HTMLElement | null => {
    if (!(target instanceof Element)) return null
    return target.closest<HTMLElement>(".gloss-tip")
  }

  // Survol souris (pointeurs fins uniquement pour ne pas interférer avec le tap mobile)
  document.addEventListener("pointerover", (e) => {
    if (e.pointerType !== "mouse") return
    const trigger = findTrigger(e.target)
    if (trigger) {
      if (!isPinned || activeTrigger === trigger) {
        openPopover(trigger, isPinned && activeTrigger === trigger)
      }
    }
  })

  document.addEventListener("pointerout", (e) => {
    if (e.pointerType !== "mouse") return
    const trigger = findTrigger(e.target)
    if (trigger && trigger === activeTrigger) {
      const related = e.relatedTarget
      if (related instanceof Node && popover.contains(related)) return
      scheduleHide()
    }
  })

  popover.addEventListener("pointerenter", () => {
    clearHideTimer()
  })

  popover.addEventListener("pointerleave", (e) => {
    if (e.pointerType !== "mouse") return
    scheduleHide()
  })

  // Focus clavier accessible
  document.addEventListener("focusin", (e) => {
    const trigger = findTrigger(e.target)
    if (trigger) {
      openPopover(trigger, false)
    } else if (
      activeTrigger &&
      !(e.target instanceof Node && popover.contains(e.target))
    ) {
      closePopover()
    }
  })

  document.addEventListener("focusout", (e) => {
    const trigger = findTrigger(e.target)
    if (trigger && trigger === activeTrigger && !isPinned) {
      const next = e.relatedTarget
      if (next instanceof Node && popover.contains(next)) return
      scheduleHide()
    }
  })

  // Clic souris / tap mobile
  document.addEventListener("click", (e) => {
    const target = e.target
    if (target instanceof Node && popover.contains(target)) {
      if (target === closeBtn || (target instanceof Element && target.closest(".gloss-popover-close"))) {
        closePopover()
      }
      return
    }
    const trigger = findTrigger(target)
    if (trigger) {
      e.preventDefault()
      if (activeTrigger === trigger && isPinned) {
        closePopover()
      } else {
        openPopover(trigger, true)
      }
      return
    }
    if (activeTrigger) {
      closePopover()
    }
  })

  // Touche Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && activeTrigger) {
      const prev = activeTrigger
      closePopover()
      prev.focus()
    }
  })

  // Repositionnement ou fermeture au scroll / resize
  const handleViewportChange = () => {
    if (!activeTrigger || popover.hidden) return
    if (!activeTrigger.isConnected) {
      closePopover()
      return
    }
    const rect = activeTrigger.getBoundingClientRect()
    if (rect.bottom < 0 || rect.top > window.innerHeight) {
      closePopover()
      return
    }
    positionPopover(activeTrigger)
  }

  window.addEventListener("scroll", handleViewportChange, { passive: true })
  window.addEventListener("resize", handleViewportChange, { passive: true })
}
