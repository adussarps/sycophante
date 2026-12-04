export interface PrecedentStage {
  readonly id: string
  readonly period: string
  readonly name: string
  readonly actors: string
  readonly innovation: string
  readonly failureMechanism: string
  readonly legacy: string
  readonly sourceIds: ReadonlyArray<string>
}

export interface MonopolyStep {
  readonly step: string
  readonly date: string
  readonly title: string
  readonly narrative: string
  readonly sourceIds: ReadonlyArray<string>
}

export interface MonopolyLoser {
  readonly group: string
  readonly scale: string
  readonly mechanism: string
  readonly archiveVoice: string
  readonly sourceIds: ReadonlyArray<string>
}

export interface FounderPortrait {
  readonly id: string
  readonly name: string
  readonly dates: string
  readonly seat: string
  readonly tagline: string
  readonly category: "equilibriste" | "tacticien" | "speculateur"
  readonly narrative: ReadonlyArray<string>
  readonly intrigueTitle: string
  readonly intrigueText: string
  readonly sourcedFacts: ReadonlyArray<string>
  readonly legendCheck: string
  readonly sourceIds: ReadonlyArray<string>
}

export interface PrivateArchiveLead {
  readonly id: string
  readonly fonds: string
  readonly cote: string
  readonly depot: string
  readonly region: "france_banques" | "france_politique" | "etranger"
  readonly dates: string
  readonly whyItMatters: string
  readonly access: string
  readonly url: string
}

export interface GlossaryItem {
  readonly term: string
  readonly plainDefinition: string
  readonly whyItMatters: string
  readonly sourceIds: ReadonlyArray<string>
}

export interface FallenFate {
  readonly actor: string
  readonly event: string
  readonly whatHappenedToWealth: string
  readonly whoGotIt: string
  readonly sourceIds: ReadonlyArray<string>
}

export interface RateComparisonRow {
  readonly market: string
  readonly monthlyRate: string
  readonly annualizedRate: string
  readonly status: "primaire_lu" | "secondaire_a_verifier"
  readonly source: string
  readonly note: string
  readonly sourceId: string
}

export interface TimelinePair {
  readonly year: string
  readonly era: "empire" | "entre_deux_guerres"
  readonly shortMacro: string
  readonly shortBank: string
  readonly macroEvent: string
  readonly bankEvent: string
  readonly impact: "choc" | "tournant" | "construction"
  readonly sourceId: string
}

export interface WitnessScene {
  readonly id: string
  readonly date: string
  readonly title: string
  readonly witnessName: string
  readonly witnessSource: string
  readonly witnessQuote: string
  readonly witnessNarrative: string
  readonly coldArchive: string
  readonly witnessBias: string
  readonly sourceIds: ReadonlyArray<string>
}

export const WITNESS_SCENES: ReadonlyArray<WitnessScene> = [
  {
    id: "sc-1",
    date: "24–28 septembre 1805",
    title: "La queue devant la Banque : Perregaux et Laffitte pris sur le fait",
    witnessName: "Joseph Fouché (Bulletin secret n° 309, p. 103)",
    witnessSource: "Hauterive, t. 2, p. 103 (fac-similé lu)",
    witnessQuote:
      "« Quelques-uns ont été arrêtés, et parmi eux se sont trouvés deux commissionnaires du caissier de M. Perrégaux, ayant chacun un billet de 1 000 francs à changer. Le sieur Laffitte, associé de M. Perrégaux, s'est présenté pour se disculper et a déclaré que c'était une erreur personnelle du caissier. »",
    witnessNarrative:
      "Dès 8 h du matin, 200 personnes attendent devant les caisses de remboursement, 400 à 9 h. La police contrôle les passeports pour chasser les prête-noms et tombe sur deux employés de la banque privée du propre président de la Banque de France.",
    coldArchive:
      "Cinq jours plus tôt (PVCG18050924.pdf, primaire_lu), le même Perregaux signait la lettre à Napoléon avouant ~1,2 M F d'encaisse et réclamait dès le 24 une « défense confidentielle » d'enregistrer les protêts — sans jamais mentionner l'incident au registre.",
    witnessBias:
      "Sur le fac-similé original (p. 103), Fouché corrige lui-même à la plume en marge l'exagération de son préfet de police : « Il y a exagération de plus des 11/12 : il ne s'en est pas retiré 25. »",
    sourceIds: ["POL-002", "BF-017"]
  },
  {
    id: "sc-2",
    date: "2 octobre & 8 novembre 1805",
    title: "Benjamin Delessert seul contre le « too big to fail »",
    witnessName: "Benjamin Delessert (protestation au Conseil général)",
    witnessSource: "PV-BdF 10 vend. & 17 brum. an XIV (Bignon et al. 2026)",
    witnessQuote:
      "« Que la Banque étoit même dans l'impossibilité physique de lui fournir des Secours Suffisans pour l'empêcher de se liquider […] qu'il ne dépendoit pas des Régens de disposer ainsi de la fortune des actionnaires, mais qu'ils devoient avant tout penser au Salut de la Banque. »",
    witnessNarrative:
      "Alors que la majorité du Conseil général cède à l'argument « too big to fail » pour sauver Médard Desprez (105 M d'engagements), Delessert fait consigner son refus écrit. Le 8 novembre (lendemain de Trafalgar), il renverse la majorité et obtient la suppression définitive de tout escompte extraordinaire.",
    coldArchive:
      "Quatre jours plus tard (12 novembre 1805), le régent Récamier fait faillite ; le 16 novembre, Desprez reconnaît en séance que la chute de Récamier paralyse toute négociation.",
    witnessBias:
      "Récit interne d'un régent défendant la ligne orthodoxe des maisons « sages » (Delessert, Mallet, Hottinguer) contre les munitionnaires. Reste à passer de secondaire_a_verifier à primaire_lu sur PVCG18051002.pdf.",
    sourceIds: ["BF-017", "CAP-001"]
  },
  {
    id: "sc-3",
    date: "10–12 novembre 1805",
    title: "Le dernier dîner de Juliette Récamier avant la faillite",
    witnessName: "Amélie Lenormant (nièce de Mme Récamier) & Chateaubriand",
    witnessSource: "Souvenirs de Mme Récamier (1859, t. I, pp. 127–131)",
    witnessQuote:
      "« Le prêt d'un million qui semblait une chose si naturelle fut durement refusé, et le lundi matin les bureaux de la maison de banque ne s'ouvrirent point aux paiements. »",
    witnessNarrative:
      "Un samedi soir, Jacques Récamier annonce à Juliette qu'il suspendra ses paiements le lundi si la Banque ne lui avance pas un million. Il part à la campagne et la charge de tenir seule, le dimanche, un grand dîner qu'on ne peut décommander sans semer la panique. Le lundi matin, les guichets restent fermés ; Juliette vend ses bijoux et l'hôtel de la rue du Mont-Blanc sera vendu en 1808 au banquier Mosselmann.",
    coldArchive:
      "Bulletin de Fouché (13–14 nov. 1805) : onde de choc immédiate, billets de banque à 7–8 % de perte. Bilan déposé au tribunal (AP D11U3 33, 1er févr. 1806) : déséquilibre profond lié aux piastres espagnoles et à Grandin. Le vote de Delessert du 8 novembre avait déjà coupé l'oxygène.",
    witnessBias:
      "Témoignage familial tardif (1859) qui se trompe même d'année (« automne 1806 ») et impute tout à Napoléon. Preuve décisive : le mot apocryphe « Je ne suis pas l'amant de Mme Récamier » n'y figure même pas.",
    sourceIds: ["POL-002", "CAP-001"]
  },
  {
    id: "sc-4",
    date: "27 janvier 1806",
    title: "La foudre aux Tuileries : Napoléon face à Desprez, Ouvrard et Barbé-Marbois",
    witnessName: "Nicolas-François Mollien (futur ministre du Trésor)",
    witnessSource: "Mémoires d'un ministre du Trésor public (1837 / 1898)",
    witnessQuote:
      "« Pendant une heure, il me sembla que la foudre tombait sur trois individus sans abri. L'un, Desprez, fondait en larmes ; l'autre, Roger, balbutiait des mots incohérents ; le troisième, Ouvrard, restait immobile comme un roc, ne proférant pas une parole, semblant dire par son attitude que, rien n'étant plus passager qu'une tempête, il suffit d'en attendre la fin… »",
    witnessNarrative:
      "Rentré vainqueur d'Austerlitz la veille au soir, Napoléon convoque ministres et financiers aux Tuileries. Le soir même, il renvoie Barbé-Marbois et nomme Mollien ministre du Trésor ; le débet des Négociants réunis sera arrêté à 141–142 millions.",
    coldArchive:
      "Contrepoint froid de PVCG18060129.pdf (primaire_lu) : deux jours après cette scène de foudre, le 29 janvier 1806, Médard Desprez figure encore sur la liste des régents désignés au Comité d'escompte ! Sa confiscation intervient seulement le 6 avril, et la loi de tutelle le 22 avril.",
    witnessBias:
      "Mollien rédige ses Mémoires des décennies plus tard (et les remanie entre 1837 et 1845) pour opposer sa propre orthodoxie à la faiblesse de son prédécesseur Barbé-Marbois.",
    sourceIds: ["BF-008", "BF-018", "BF-003"]
  },
  {
    id: "sc-5",
    date: "Juin 1928 (et mai 1935)",
    title: "Le bras de fer Émile Moreau vs Raymond Poincaré",
    witnessName: "Émile Moreau (gouverneur de la Banque de France, 1926–1930)",
    witnessSource: "Souvenirs d'un gouverneur (1954, Gallica bpt6k922465)",
    witnessQuote:
      "« Mais moi, j'avais le rôle ingrat de représenter les techniciens, ceux qui savaient qu'après la saignée financière des dernières années, il était impossible de retrouver la parité du franc de germinal. […] [J'ai convaincu] Poincaré au début de juin 1928, en mettant dans la balance de son jugement la menace de ma démission. »",
    witnessNarrative:
      "Après avoir stabilisé le franc de fait à 125 F la livre, Moreau impose au président du Conseil la dévaluation légale (franc Poincaré du 25 juin 1928) contre le rêve d'un retour au franc-or d'avant 1914. Sept ans plus tard, en mai 1935 (crise Flandin, 1069199612 AR 7), le gouverneur Tannery utilise à nouveau le taux d'escompte et le réescompte des bons du Trésor pour exiger les pleins pouvoirs budgétaires.",
    coldArchive:
      "Loi monétaire du 25 juin 1928 : fin du cours forcé, franc ramené à 65,5 mg d'or (environ 1/5 du franc germinal) et couverture-or minimale de 35 %. Un an après mai 1935, le rapport de force s'inverse à nouveau en juin–juillet 1936.",
    witnessBias:
      "Journal publié en 1954 (préfacé par Jacques Rueff) qui met en scène le « technicien clairvoyant » face à l'homme politique — à croiser avec les PV de juin 1928 et les papiers Poincaré.",
    sourceIds: ["BF-011", "P2-001", "P2-002"]
  }
]

export const RATE_TABLE_1796_1800: ReadonlyArray<RateComparisonRow> = [
  {
    market: "Banque de France (jour 1, 21 févr. 1800) & Caisse des comptes courants (1796)",
    monthlyRate: "0,5 % / mois",
    annualizedRate: "6 % / an",
    status: "primaire_lu",
    source: "PVCG 2 ventôse an VIII (21 févr. 1800, p. 4, via Gobin 2025)",
    note: "« Le taux d'escompte est réglé quant à présent à demi pour-cent par mois. » Réservé au papier à 3 signatures solvables.",
    sourceId: "BF-001"
  },
  {
    market: "Banquiers privés à Paris (marché commercial courant)",
    monthlyRate: "1,5 à 3 % / mois",
    annualizedRate: "18 à 36 % / an",
    status: "secondaire_a_verifier",
    source: "Louis Bergeron (chap. IV, § 6) & Alain Plessis (2000)",
    note: "Non pas de l'inflation, mais une violente déflation / pénurie de pièces métalliques après la mort des assignats (1796) : 3 à 6 fois plus cher que la Banque.",
    sourceId: "BF-024"
  },
  {
    market: "Trésor public (escompte des obligations fiscales à court terme)",
    monthlyRate: "1 à 2 % / mois",
    annualizedRate: "12 à 24 % / an",
    status: "secondaire_a_verifier",
    source: "Mollien (Cour des comptes 2018) & Dix Négociants réunis (1800)",
    note: "En 1802, Bonaparte exige de ramener le taux des banquiers du Trésor de 2 %/mois à 1 %/mois.",
    sourceId: "BF-008"
  },
  {
    market: "Prêts usuraires / papier très risqué (pics de panique)",
    monthlyRate: "3 à 7 % / mois",
    annualizedRate: "36 à 84 % / an",
    status: "secondaire_a_verifier",
    source: "Gobin 2025 & chroniques du 18 Brumaire",
    note: "Taux extrêmes hors papier de 1er ordre avant le plafonnement légal de l'intérêt par la loi du 3 septembre 1807 (5 % civil / 6 % commercial).",
    sourceId: "ARC-002"
  }
]

export const PARALLEL_TIMELINE: ReadonlyArray<TimelinePair> = [
  {
    year: "1720",
    era: "empire",
    shortMacro: "Krach de Law",
    shortBank: "Mot « banque » tabou",
    macroEvent: "Krach du Système de John Law (Régence)",
    bankEvent: "Faillite de la Banque royale : le mot « banque » devient tabou pour 80 ans",
    impact: "choc",
    sourceId: "BF-024"
  },
  {
    year: "1776",
    era: "empire",
    shortMacro: "Turgot / Louis XVI",
    shortBank: "Caisse d'Escompte",
    macroEvent: "Réformes de Turgot sous Louis XVI",
    bankEvent: "Création de la Caisse d'Escompte (4 %, 40 M de billets en 1783 ; panique dès 6 M promis au Trésor)",
    impact: "construction",
    sourceId: "BF-024"
  },
  {
    year: "1796",
    era: "empire",
    shortMacro: "Fin des assignats",
    shortBank: "Caisse comptes cour.",
    macroEvent: "Mort des assignats (planche brûlée place Vendôme) & crise de déflation métallique",
    bankEvent: "Projet avorté (févr.) puis Caisse des comptes courants (29 juin, Perregaux, Mallet, Le Couteulx)",
    impact: "construction",
    sourceId: "CAP-001"
  },
  {
    year: "1799",
    era: "empire",
    shortMacro: "18 Brumaire",
    shortBank: "3 M sur 12 M prêtés",
    macroEvent: "Coup d'État du 18 Brumaire (9 nov.) · Rente 5 % à 11,38 F · Trésor vide (167 kF)",
    bankEvent: "24 nov. : les 12 banquiers n'avancent que 3 M sur 12 M ; Le Couteulx & Perregaux nommés sénateurs",
    impact: "tournant",
    sourceId: "CAP-001"
  },
  {
    year: "1800",
    era: "empire",
    shortMacro: "Consulat · Méfiance",
    shortBank: "Statuts privés (13/02)",
    macroEvent: "Consolidation du Consulat & défiance marchande anti-État (police 19–23 janv.)",
    bankEvent: "Arrêté du 18 janv. (dépôts publics 5 M actions + 5 M compte) · Statuts privés du 13 févr. · 0,5 %/mois",
    impact: "tournant",
    sourceId: "BF-001"
  },
  {
    year: "1802–03",
    era: "empire",
    shortMacro: "Guerre Angleterre",
    shortBank: "Monopole & art. 30",
    macroEvent: "Paix d'Amiens (1802), puis rupture avec l'Angleterre (1803) & Franc germinal (7 avr.)",
    bankEvent: "Fermeture militaire de la Caisse d'escompte du commerce (27 déc. 1802) · Monopole Paris & art. 30 (14 avr. 1803)",
    impact: "tournant",
    sourceId: "BF-002"
  },
  {
    year: "1805",
    era: "empire",
    shortMacro: "Trafalgar / Austerlitz",
    shortBank: "Krach 1,2 M · Récamier",
    macroEvent: "Troisième Coalition · Trafalgar (21 oct.) · Vienne (13 nov.) · Austerlitz (2 déc.)",
    bankEvent: "Encaisse à ~1,2 M (23 sept.), Perregaux dans la queue (28 sept.), purge Delessert (8 nov.), faillite Récamier (12 nov.)",
    impact: "choc",
    sourceId: "BF-017"
  },
  {
    year: "1806",
    era: "empire",
    shortMacro: "Blocus continental",
    shortBank: "Capture (22 avr. 06)",
    macroEvent: "Conseil des Tuileries (27 janv. : renvoi Barbé-Marbois) · Blocus continental (nov.)",
    bankEvent: "Loi du 22 avril : capture exécutive (Gouverneur à veto art. 19) · Action plonge à 1 077,50 F le 8 mai",
    impact: "choc",
    sourceId: "BF-003"
  },
  {
    year: "1808",
    era: "empire",
    shortMacro: "Apogée & majorats",
    shortBank: "Hôtel de Toulouse",
    macroEvent: "Apogée impérial · Guerre d'Espagne · Majorats de la noblesse d'Empire",
    bankEvent: "Statuts définitifs (16 janv., plancher 6 % art. 21) · Achat Hôtel de Toulouse (6 mars) · 1 000 actions attribuées à Napoléon (via Bergeron/Plessis, à vérifier en salle)",
    impact: "construction",
    sourceId: "BF-004"
  },
  {
    year: "1812–14",
    era: "empire",
    shortMacro: "Russie & Invasion",
    shortBank: "Avances 343 M",
    macroEvent: "Campagne de Russie (1812), Allemagne (1813), Invasion alliée & abdication (avr. 1814)",
    bankEvent: "Sucre de Passy Delessert (janv. 1812) · Avances au Trésor record : 343 M (1813) & 317 % des escomptes (1814)",
    impact: "choc",
    sourceId: "BF-020"
  },
  {
    year: "1848",
    era: "empire",
    shortMacro: "IIe République",
    shortBank: "Monopole national",
    macroEvent: "Révolution de février 1848 · Crise financière et chute de la Monarchie de Juillet",
    bankEvent: "Cours forcé (1848–50), billet de 100 F et absorption des 9 banques départementales : la Banque de Paris devient la Banque de France",
    impact: "tournant",
    sourceId: "BF-031"
  },
  {
    year: "1871",
    era: "empire",
    shortMacro: "Commune & 5 Mds",
    shortBank: "350 F/act. (1873)",
    macroEvent: "Défaite face à la Prusse, Commune de Paris (mars–mai 1871) & indemnité de 5 milliards",
    bankEvent: "16,69 M versés à la Commune vs 257–315 M à Versailles ; avances Thiers à 1 % → jackpot actionnarial (270, 320, 350 F net en 1871–73)",
    impact: "choc",
    sourceId: "BF-031"
  },
  {
    year: "1897",
    era: "empire",
    shortMacro: "IIIe République",
    shortBank: "Redevance à l'État",
    macroEvent: "Consolidation républicaine · Renouvellement négocié du privilège jusqu'en 1920",
    bankEvent: "Redevance annuelle sur la circulation productive + 180 M gratuits : en 1913 l'État capte 18,13 M (≈ 50 % des dividendes nets)",
    impact: "construction",
    sourceId: "BF-031"
  },
  {
    year: "1914",
    era: "entre_deux_guerres",
    shortMacro: "Grande Guerre",
    shortBank: "Mort du franc-or",
    macroEvent: "Déclenchement de la Première Guerre mondiale (août 1914) · Mobilisation générale",
    bankEvent: "Loi du 5 août : cours forcé après 111 ans de franc germinal, activation des conventions secrètes de 1911 (2,9 Mds) et petites coupures 5/20 F",
    impact: "choc",
    sourceId: "P2-007"
  },
  {
    year: "1925",
    era: "entre_deux_guerres",
    shortMacro: "Cartel · Herriot",
    shortBank: "43 Mds · Chute",
    macroEvent: "Cartel des gauches (Édouard Herriot) · Cours forcé du franc depuis 1914",
    bankEvent: "6–9 avr. : visite Élysée (Robineau, Rothschild, Wendel), publication du bilan réel 43,00 Mds → chute d'Herriot (10 avr.)",
    impact: "choc",
    sourceId: "P2-001"
  },
  {
    year: "1928",
    era: "entre_deux_guerres",
    shortMacro: "Poincaré · Stabilité",
    shortBank: "Franc Poincaré",
    macroEvent: "Raymond Poincaré · Fin du cours forcé et stabilisation légale",
    bankEvent: "Loi monétaire du 25 juin (franc Poincaré = 1/5e de 1803) après menace de démission d'Émile Moreau ; couverture-or 35 %",
    impact: "tournant",
    sourceId: "BF-011"
  },
  {
    year: "1935",
    era: "entre_deux_guerres",
    shortMacro: "Bloc-or · Flandin",
    shortBank: "Taux 2,5→6 % (5 j)",
    macroEvent: "Déflation du Bloc-or · Dévaluation belge · Crise du cabinet Flandin (mai 1935)",
    bankEvent: "Veto par instrument : taux matraqué à 6 % en 5 jours (23–28 mai), réescompte conditionné aux pleins pouvoirs → chute de Flandin le 31 mai",
    impact: "choc",
    sourceId: "P2-005"
  },
  {
    year: "1936",
    era: "entre_deux_guerres",
    shortMacro: "Front populaire",
    shortBank: "+24 Mds · Loi 24/07",
    macroEvent: "Victoire du Front populaire (Léon Blum, mai) · Grèves & accords Matignon",
    bankEvent: "Zéro veto (+24 Mds à 2 ‰ le 18 juin) · Loi du 24 juillet : fin des 200 familles · Dévaluation du 1er oct. (accord tripartite)",
    impact: "tournant",
    sourceId: "P2-003"
  },
  {
    year: "1945",
    era: "entre_deux_guerres",
    shortMacro: "Libération · CNR",
    shortBank: "Nationalisation",
    macroEvent: "Libération & programme du Conseil national de la Résistance",
    bankEvent: "Loi du 2 décembre 1945 : nationalisation intégrale du capital de la Banque de France",
    impact: "tournant",
    sourceId: "P2-003"
  }
]

export const GLOSSARY_ITEMS: ReadonlyArray<GlossaryItem> = [
  {
    term: "Escompte & lettre de change",
    plainDefinition:
      "Un fabricant vend des marchandises payables dans 90 jours contre une promesse écrite (lettre de change). La banque lui achète cette créance aujourd'hui, moins un intérêt (l'escompte, ex. 5 %).",
    whyItMatters:
      "Ce n'est pas que « faire de l'argent avec de l'argent » : c'est acheter du temps pour que les salaires et les matières premières tournent sans attendre 3 mois. Sous le Directoire, ce temps coûtait 24–36 %/an.",
    sourceIds: ["BF-001", "BF-004"]
  },
  {
    term: "Banque ordinaire vs Banque d'émission",
    plainDefinition:
      "Une banque ordinaire prête l'argent qu'elle possède (capital + dépôts). Une banque d'émission paie les traites avec ses propres billets en papier, payables à vue en métal.",
    whyItMatters:
      "C'est le saut du seigneuriage : avec 1 F d'or ou d'argent en cave, elle peut faire circuler 3 à 5 F de billets portant intérêt — « faire de l'argent avec de la confiance », jusqu'au jour où la confiance rompt.",
    sourceIds: ["BF-001", "BF-024"]
  },
  {
    term: "Barrière des trois signatures",
    plainDefinition:
      "Règle statutaire (1800, art. 5 ; 1808, art. 11) : la Banque n'accepte à l'escompte que des traites garanties par au moins trois signataires notoirement solvables à ≤ 90 jours.",
    whyItMatters:
      "Protège la Banque contre les impayés, mais exclut les petits et moyens commerçants qui doivent payer un banquier (souvent un régent) pour ajouter sa 3e signature et se refinancer à 4–5 %.",
    sourceIds: ["BF-001", "BF-004", "ARC-002"]
  },
  {
    term: "Convertibilité à vue vs Cours forcé",
    plainDefinition:
      "Convertible à vue = tout porteur peut exiger au guichet l'échange du billet contre des pièces d'argent ou d'or. Cours forcé = l'État dispense la banque de rembourser en métal (comme de 1914 à 1928).",
    whyItMatters:
      "En 1800–1815, la convertibilité est la limite physique qui empêche la planche à billets infinie (crises de 1805 et 1814). En 1925 (cours forcé), le frein physique disparaît et est remplacé par le plafond légal voté par le Parlement.",
    sourceIds: ["BF-001", "BF-017", "P2-001"]
  },
  {
    term: "Avance au Trésor (et pourquoi l'État n'imprime pas ses propres billets)",
    plainDefinition:
      "Un prêt — généralement versé en billets en papier imprimés par la Banque — fait au Trésor public (la caisse de l'État) en attendant que les impôts rentrent. L'État n'imprime plus ses propres billets depuis le traumatisme des assignats (1796) : plus personne ne les accepterait.",
    whyItMatters:
      "Oui, la Banque privée gagne un intérêt sur l'argent qu'elle crée pour l'État (4–6 % sous l'Empire, moins cher que le marché à 12 %, puis abaissé jusqu'à 0,2 % — 2 ‰ — le 18 juin 1936). Ce privilège d'actionnaires privés financés par l'État explique la nationalisation du 2 décembre 1945 : depuis, la Banque appartient à l'État et lui reverse ses bénéfices.",
    sourceIds: ["BF-017", "P2-002", "P2-003"]
  },
  {
    term: "Levier « 66× » (billets / encaisse métal)",
    plainDefinition:
      "En septembre 1805, 79 millions de francs de billets papier circulent pour seulement 1,2 million de francs de pièces métalliques dans les coffres (79 ÷ 1,2 ≈ 66) : 66 francs de promesses en papier pour 1 seul franc d'or ou d'argent réel.",
    whyItMatters:
      "En temps normal, une banque prudente reste entre 2× et 4×. À 66×, il suffit que 2 % des porteurs viennent réclamer des écus le même jour pour vider complètement la banque — ce qui provoque la ruée du 24 septembre 1805.",
    sourceIds: ["BF-017", "POL-002"]
  },
  {
    term: "Obligations des receveurs généraux",
    plainDefinition:
      "Billets souscrits d'avance par les collecteurs d'impôts départementaux sur les recettes fiscales futures de l'année.",
    whyItMatters:
      "En les faisant escompter par la Banque de France (80 M sur 97 M du portefeuille en déc. 1805, pris à 6 % quand le marché exige 12–18 %), l'État transforme la Banque en avanceur d'impôts — et vide ses caves.",
    sourceIds: ["BF-001", "BF-017", "BF-020"]
  },
  {
    term: "Rente 5 % consolidés & Majorat",
    plainDefinition:
      "La rente 5 % est la dette publique perpétuelle de l'État. Le majorat (décrets 1808) permet d'immobiliser des actions de la Banque comme un domaine noble inaliénable et insaisissable.",
    whyItMatters:
      "Dès 1803 (art. 8–9), l'État oblige la Banque à placer ses profits excédentaires en rentes 5 % ; en 1808 (art. 5–7), il ancre les actions de la Banque dans le patrimoine de la nouvelle noblesse impériale.",
    sourceIds: ["BF-002", "BF-004"]
  }
]

export const FALLEN_FATES: ReadonlyArray<FallenFate> = [
  {
    actor: "Caisse d'escompte du commerce & caisses concurrentes (1802–1803)",
    event: "Fermeture militaire (27 déc. 1802) puis suppression par l'art. 30 (14 avr. 1803)",
    whatHappenedToWealth:
      "Les actionnaires de la Caisse d'escompte du commerce ne sont pas spoliés de tout leur capital : l'établissement est absorbé par fusion forcée dans la Banque de France (dont le capital passe de 30 à 45 M F), tandis que Comptoir commercial et Factorerie doivent retirer tous leurs billets avant le 24 sept. 1803.",
    whoGotIt:
      "La Banque de France récupère le monopole parisien et la clientèle d'émission ; les marchands moyens perdent définitivement leur caisse d'escompte à 2 signatures.",
    sourceIds: ["BF-002", "ARC-002"]
  },
  {
    actor: "Jacques & Juliette Récamier",
    event: "Faillite le 12 novembre 1805 (bilan déposé le 1er févr. 1806, AP D11U3 33)",
    whatHappenedToWealth:
      "Jacques abandonne tous ses biens à ses créanciers (qui le maintiennent à la tête de la liquidation) ; Juliette vend ses bijoux et garde seulement sa propriété propre d'Épinay. La fortune bancaire est anéantie.",
    whoGotIt:
      "Les créanciers se partagent l'actif liquidé ; le somptueux hôtel de la rue du Mont-Blanc (ex-Necker) est loué puis vendu le 1er septembre 1808 au banquier François-Dominique Mosselmann.",
    sourceIds: ["POL-002", "CAP-001"]
  },
  {
    actor: "Médard Desprez",
    event: "Biens confisqués par décret impérial (6 avril 1806) · Faillite 26 nov. 1807 (13,13 M F)",
    whatHappenedToWealth:
      "Détenait 17,6 % du capital de la Banque en 1805 et 105 M d'engagements : ses biens personnels et fonciers sont saisis par l'État pour couvrir le débet des Négociants réunis ; il fait de la prison pour dettes à Sainte-Pélagie et finit ruiné.",
    whoGotIt:
      "Le Trésor impérial (saisies directes sous Mollien) et les créanciers de la liquidation ; ses parts à la Banque sont dispersées.",
    sourceIds: ["BF-018", "CAP-001"]
  },
  {
    actor: "Gabriel-Julien Ouvrard",
    event: "Débet arrêté à 141–142 M F (janv. 1806) · Prison à Sainte-Pélagie (1809) & Vincennes (1810–1813)",
    whatHappenedToWealth:
      "L'État lui confisque ses créances espagnoles et l'empêche de solder le château du Raincy ; il passe des années en détention. Mais il met une partie de ses actifs à l'abri et rebondit sous la Restauration (indemnités de guerre 1815–1818) avant de mourir ruiné à Londres en 1846.",
    whoGotIt:
      "Le Trésor récupère les traites espagnoles ; les banquiers Hope & Co. (Amsterdam) et Baring (Londres) encaissent les plus gros profits du montage des piastres entre 1806 et 1808.",
    sourceIds: ["CAP-001", "ARC-001"]
  }
]

export const HISTORICAL_PRECEDENTS: ReadonlyArray<PrecedentStage> = [
  {
    id: "law",
    period: "1716–1720",
    name: "Le Système de John Law (Banque générale → Banque royale)",
    actors: "John Law & le Régent Philippe d'Orléans",
    innovation:
      "Première grande expérience capitaliste française de levier monétaire : remplacer le métal rare par des billets payables au porteur et à vue, adossés à l'escompte puis à la Compagnie du Mississipi.",
    failureMechanism:
      "Dès que la banque devient « royale » (1718) et sert à monétiser la dette publique et la spéculation boursière, l'émission de papier explose sans rapport avec l'encaisse métallique. La ruée de 1720 détruit la confiance et provoque une banqueroute traumatique.",
    legacy:
      "Le mot même de « banque » devient tabou en France pendant quatre-vingts ans — au point qu'en 1776, Turgot doit baptiser son institut « Caisse d'Escompte ».",
    sourceIds: ["BF-024"]
  },
  {
    id: "caisse-escompte",
    period: "1776–1793",
    name: "La Caisse d'Escompte (Turgot, Panchaud, Le Couteulx)",
    actors: "Turgot, Isaac Panchaud, Le Couteulx, Laffon-Ladébat",
    innovation:
      "Escompte commercial plafonné à 4 %, billets payables à vue (de 1 M de livres en 1778 à plus de 40 M en 1783) et discipline de caisse : pendant sept ans, le levier sur le métal fonctionne et abaisse le coût du crédit à Paris.",
    failureMechanism:
      "En août 1783, la simple promesse d'une avance de 6 M de livres au Trésor royal suffit à déclencher une panique. Par la suite, la monarchie puis la Révolution vident la Caisse par des prêts forcés (265 M effectifs prêtés à l'État) avant sa suppression par la Convention en 1793.",
    legacy:
      "La leçon que retient toute la génération de Perregaux et Le Couteulx : un billet convertible ne survit que s'il reste hermétiquement séparé des déficits du Trésor.",
    sourceIds: ["BF-024", "CAP-001"]
  },
  {
    id: "assignats",
    period: "1790–1797",
    name: "Les assignats & la banqueroute des Deux-Tiers",
    actors: "Constituante, Convention, Directoire",
    innovation:
      "Papier-monnaie d'État gagé sur les biens nationaux, converti en cours forcé pour financer la guerre révolutionnaire.",
    failureMechanism:
      "Hyperinflation totale, effondrement du papier en 1796, liquidation des deux tiers de la dette publique (sept. 1797) : la rente 5 % tombe à 7 F en 1799 et le loyer de l'argent commercial atteint 24 à 36 % par an.",
    legacy:
      "Explique les rapports de police des 19 et 23 janvier 1800 : dès que le commerce soupçonne la main de l'État derrière une banque, il boycotte la souscription.",
    sourceIds: ["POL-001", "BF-024"]
  },
  {
    id: "pari-1796",
    period: "1796–1803",
    name: "Le pari capitaliste : Caisse des comptes courants → Banque de France",
    actors: "Perregaux, Le Couteulx, Mallet, Périer, Delessert",
    innovation:
      "Reconstruire un effet de levier fractionnaire sur l'or et l'argent (ramener l'escompte à 4–6 %) en verrouillant l'actif sur des effets commerciaux courts (≤ 90 jours, 3 signatures solvables) et en affichant une gouvernance privée.",
    failureMechanism:
      "Le pari se brise dès que l'État impose le monopole (1803) puis réintroduit le papier public dans le portefeuille : en sept. 1805, le levier grimpe à 66× (79 M de billets pour 1,2 M de métal), reproduisant à petite échelle le piège de 1783.",
    legacy:
      "La loi du 22 avril 1806 ne résout pas la contradiction : elle donne la direction à l'Empereur tout en garantissant aux actionnaires une rente monopolistique de 40 ans.",
    sourceIds: ["BF-001", "BF-002", "BF-003", "BF-017"]
  }
]

export const MONOPOLY_FORCE_STEPS: ReadonlyArray<MonopolyStep> = [
  {
    step: "Acte I",
    date: "1797–1801",
    title: "Une « banque libre » parisienne — et une rivale qui dérange",
    narrative:
      "Contrairement au mythe d'un désert financier, Paris connaît entre 1796 et 1802 une vraie concurrence d'instituts d'émission. Face à la Caisse des comptes courants (puis Banque de France), qui réserve son escompte à la haute banque derrière le mur des trois signatures, des marchands et fabricants fondent le 24 novembre 1797 la Caisse d'escompte du commerce (rue Ménars) pour « échapper à la tyrannie coûteuse de la troisième signature » (Bergeron). Elle admet le papier à deux signatures, passe de 12 à 596 actionnaires et escompte 153 millions en an IX — flanquée du Comptoir commercial (Caisse Jabach, ~14 M/an) et de la Factorerie (petites coupures de 25 à 100 F en billon).",
    sourceIds: ["ARC-002", "CAP-001"]
  },
  {
    step: "Acte II",
    date: "Févr. 1800 & Juil. 1802",
    title: "Police et blocage administratif",
    narrative:
      "Dès février 1800, la résistance interne à l'absorption de la Caisse des comptes courants est brisée par des arrestations menées par le préfet de police Dubois (qui reçoit 20 actions gratuites de la nouvelle Banque selon Manas 2016 / Rouanet 2019). Puis, lorsque la Caisse d'escompte du commerce décide le 5 juillet 1802 d'augmenter son capital de 2 400 à 3 600 actions pour baisser son taux à 5 %, le gouvernement lui interdit purement et simplement de dépasser 2 400 actions (AN AF/IV/1070).",
    sourceIds: ["ARC-002", "BF-001"]
  },
  {
    step: "Acte III",
    date: "27 décembre 1802",
    title: "Raid bancaire, puis fermeture par la troupe",
    narrative:
      "La Banque de France tente d'abord d'asphyxier sa rivale en présentant brutalement une masse de billets de la Caisse d'escompte du commerce au remboursement en espèces. Le raid échoue : la Caisse tient. Quelques semaines plus tard, le 27 décembre 1802, un détachement militaire investit les bureaux de la rue Ménars, ferme la Caisse et saisit ses papiers et effets (Courcelle-Seneuil / Rouanet 2019). La Caisse pétitionne Bonaparte en dénonçant « une invasion déguisée » et « une calamité publique ».",
    sourceIds: ["ARC-002"]
  },
  {
    step: "Acte IV",
    date: "14 avril 1803",
    title: "L'article 30 de la loi du 24 germinal an XI : mise à mort légale",
    narrative:
      "L'article 30 nomme explicitement les concurrents pour les supprimer : « La Caisse d'Escompte du Commerce, le Comptoir Commercial, la Factorerie et autres associations qui ont émis des billets à Paris ne pourront, à dater de la publication de la présente, en créer de nouveaux, et seront tenus de retirer ceux qu'ils ont en circulation d'ici au 1er vendémiaire prochain. » L'article 31 interdit en outre toute création de banque en province sans autorisation gouvernementale. Le monopole naît par la baïonnette et le Bulletin des lois.",
    sourceIds: ["BF-002", "ARC-002"]
  }
]

export const MONOPOLY_LOSERS: ReadonlyArray<MonopolyLoser> = [
  {
    group: "1. Les banques concurrentes & maisons moyennes de Paris",
    scale: "102 banques en 1800 → ~40 en 1814",
    mechanism:
      "Liquidation légale de la Caisse d'escompte du commerce, du Comptoir commercial et de la Factorerie (art. 30, 1803) ; concentration du crédit d'émission entre les mains d'un seul conseil. Les anciens actionnaires de la Caisse pétitionneront encore Louis XVIII en 1814 pour rétablir un institut concurrent (ABF 1069200401/233).",
    archiveVoice:
      "Pétition de la Caisse d'escompte du commerce (1803) : dénonce « une invasion déguisée » et « une calamité publique ».",
    sourceIds: ["BF-002", "ARC-002"]
  },
  {
    group: "2. Le petit et moyen commerce, artisans et fabricants parisiens",
    scale: "Coupure min. 500 F (~1 an de salaire ouvrier) + barrière des 3 signatures",
    mechanism:
      "Privés de leurs unions de crédit à deux signatures, les commerçants moyens ne peuvent accéder directement au guichet de la Banque de France (3 signatures notoirement solvables + coupures de 500 et 1 000 F, art. 4 de 1803). Ils doivent passer par un banquier intermédiaire (souvent un régent) qui leur prête cher et se refinance, lui, à 4–5 % à la Banque. Même l'article 15 du décret de 1808 reconnaîtra implicitement que les avantages de la Banque ne descendaient pas jusqu'au « petit commerce à Paris ».",
    archiveVoice:
      "Rapports de police 1802–1803 (AN F/7/3831 & F/7/3703) : les négociants accusent la Banque de ne « servir qu'à escompter le papier des banquiers » et d'avoir « ouvert la large route des banqueroutes ».",
    sourceIds: ["BF-002", "BF-004", "ARC-002"]
  },
  {
    group: "3. Les places de province & le négoce maritime",
    scale: "Trafic de Bordeaux ÷ 5 sous le Blocus ; 2 comptoirs seulement en 1809",
    mechanism:
      "L'article 31 de 1803 interdit toute banque départementale sans autorisation de Paris (et interdit même d'imprimer des billets ailleurs qu'à Paris). La Banque de France reste pendant près d'un demi-siècle la « Banque de Paris » : ses comptoirs impériaux (Lyon, Rouen en 1809, Lille en 1811) sont rares, contrôlés depuis la capitale et peu adaptés au crédit local.",
    archiveVoice:
      "Art. 31 loi de 1803 : « Aucune Banque ne pourra se former dans les départements que sous l'autorisation du Gouvernement […] Il ne pourra en être fabriqué ailleurs qu'à Paris. »",
    sourceIds: ["BF-002", "BF-020"]
  }
]

export const FOUNDER_PORTRAITS: ReadonlyArray<FounderPortrait> = [
  {
    id: "perregaux",
    name: "Jean-Frédéric Perregaux",
    dates: "1744–1808",
    seat: "1er régent (1800) · Président du Comité central (1801–1806) · Sénateur",
    tagline: "L'équilibriste neuchâtelois de la Terreur, de Lord Auckland et de Bonaparte",
    category: "equilibriste",
    narrative: [
      "Protestant de Neuchâtel (alors sous souveraineté prussienne), formé à Mulhouse, Amsterdam et Londres, installé à Paris dès 1765, Perregaux bâtit une maison sans équivalent sur la place : la banque de la clientèle cosmopolite, britannique et aristocratique, puis des grands maréchaux de l'Empire. 327 lettres originales de ses débuts parisiens (1769–1783) dorment à la BPUN de Neuchâtel.",
      "Sous la Terreur, arrêté deux fois — notamment le 14 décembre 1793 après qu'un condamné à mort, le duc du Châtelet, a tenté d'acheter ses geôliers avec un chèque de 100 000 livres sur sa banque — il est entièrement blanchi par Cambon à la Convention le 23 décembre 1793 (Archives parlementaires, primaire_lu) et devient indispensable au Comité de salut public : il mobilise 50 millions de lettres de change sur l'étranger en février 1794 tout en gardant ses lignes ouvertes avec Londres (Lord Auckland, British Library Add MS 54224).",
      "Le 12 avril 1798, il scelle son alliance avec le clan Bonaparte en mariant sa fille Hortense au futur maréchal Marmont (dot d'1 million + 500 000 F donnés par Bonaparte). Sénateur dès décembre 1799, il préside la Banque jusqu'en avril 1806, cède progressivement sa maison à son commis Jacques Laffitte (1806–1807), brûle ses papiers personnels compromettants avant sa mort en 1808 et est inhumé au Panthéon."
    ],
    intrigueTitle: "Pris dans la queue aux guichets le 28 sept. 1805 — et l'énigme de la lettre « Whitehall »",
    intrigueText:
      "Cinq jours après avoir supplié Napoléon de protéger les caisses vides de la Banque (~1,2 M F, PVCG18050924), deux commissionnaires de sa propre maison sont arrêtés par la police dans la file d'attente en train de convertir des billets en espèces ; Laffitte accourt plaider « l'erreur du caissier » (Fouché n° 309). Par ailleurs, une lettre anonyme « Whitehall, vendredi 13 » (AN AF/II/49) l'accuse d'avoir distribué des fonds anglais sous la Terreur — pièce isolée, non signée, dont l'authenticité reste débattue.",
    sourcedFacts: [
      "Blanchi par Cambon à la Convention le 3 nivôse an II (primaire_lu)",
      "Correspondance avérée avec Carmarthen & Lord Auckland (BL Add MS 28060, 54224)",
      "Incident des 2 commissionnaires le 28 sept. 1805 (Fouché, primaire_edite_lu)",
      "327 lettres originales conservées à la BPUN Neuchâtel (MS 1192)"
    ],
    legendCheck:
      "Légendes à écarter : l'embauche de Laffitte « pour avoir ramassé une épingle » (il était recommandé par son patron bayonnais) et le rôle de financeur secret exclusif du 18 Brumaire (aucun versement comptable prouvé avant le 19 brumaire).",
    sourceIds: ["BF-001", "BF-017", "POL-002", "ARC-001"]
  },
  {
    id: "lecouteulx",
    name: "Jean-Barthélemy Le Couteulx de Canteleu",
    dates: "1746–1818",
    seat: "2e régent (1800–1804) · 1er président de la Régence · Sénateur & Pair de France",
    tagline: "L'art de traverser cinq régimes — et le piège espagnol du Banco de San Carlos",
    category: "equilibriste",
    narrative: [
      "Héritier de la plus vénérable dynastie bancaire catholique française (Rouen puis Paris dès 1670, endogamie familiale systématique, négoce à Cadix et Caisse d'Escompte dès 1776), Le Couteulx traverse cinq régimes sans jamais disparaître : premier échevin de Rouen sous Louis XVI, député constituant, emprisonné onze mois sous la Terreur, acheteur de ~9,55 % des mines d'Anzin en 1795, sénateur dès le 24 décembre 1799, comte d'Empire en 1808, puis Pair de France nommé par Louis XVIII le 4 juin 1814 après avoir voté la déchéance de Napoléon.",
      "Le 30 octobre 1799, il s'entretient avec Bonaparte rue de la Victoire ; son cousin Le Couteulx du Molay vient de vendre le château de Malmaison à Joséphine (325 000 F) ; selon ses propres Souvenirs, il propose sa maison d'Auteuil au général le soir du 18 Brumaire et décline le ministère des Finances."
    ],
    intrigueTitle: "Le procès de 17,65 millions du Banco de San Carlos — tranché sur pièces espagnoles",
    intrigueText:
      "Derrière la réussite politique se cache un désastre patrimonial : les 6 mémoires imprimés du procès numérisés par le Banco de España (repositorio.bde.es, 17624, 20251–20255) prouvent que le litige de 1805–1809 naît d'une spéculation ratée de 1788–1791 (31 M réaux d'effets publics français, perte >10 M, séquestre 1793–1795), réglée en 1809 par Cabarrús lui-même (ministre des Finances de Joseph Bonaparte), qui oblige Le Couteulx à emprunter à Pourtalès et vendre ses domaines avant sa mort en 1818.",
    sourcedFacts: [
      "Cinq régimes traversés jusqu'à Pair de France en juin 1814 (primaire_lu)",
      "1er président de la Régence de la Banque (1800–1801) ; co-acheteur d'Anzin (1795)",
      "Procès San Carlos documenté sur 6 mémoires imprimés à Madrid (spéculation 1788–1791, tranchée par Cabarrús en 1809)"
    ],
    legendCheck:
      "Tranché sur pièces espagnoles (ARC-004) : l'avance politique de 1792–1793 (~2–2,3 M l. via José de Ocáriz, AHN Estado leg. 3446/1) pour sauver Louis XVI existe bien en parallèle, mais Le Couteulx l'utilise surtout comme habillage royaliste en novembre 1814 (AN O/2/1448). L'hébergement d'Auteuil repose encore sur ses Souvenirs tardifs.",
    sourceIds: ["BF-001", "CAP-001", "ARC-004"]
  },
  {
    id: "perier",
    name: "Claude Périer & ses fils (Scipion, Casimir)",
    dates: "1742–1801 · dynastie jusqu'en 1894",
    seat: "5e régent (1800) · puis 3 fils régents · Casimir président du Conseil (1831)",
    tagline: "Du « Périer-Milord » de Vizille à la conquête du pouvoir d'État",
    category: "tacticien",
    narrative: [
      "Banquier et manufacturier grenoblois surnommé « Périer-Milord », Claude Périer achète en 1780 le château seigneurial de Vizille (1 024 000 livres) et y ouvre la salle du Jeu de paume aux États généraux du Dauphiné le 21 juillet 1788 — répétition générale de 1789. Loin d'être ruiné par la Révolution, il solde Vizille en assignats dépréciés, dirige la manufacture d'armes de Grenoble et rafle des biens nationaux.",
      "Le 10 juillet 1795, il réalise le coup de maître patrimonial de la décennie : il avance 2,2 millions de livres pour racheter en syndicat (avec Le Couteulx, Sabatier et Pierre Desprez) 46,18 % de la Compagnie des mines d'Anzin confisqués aux émigrés, s'assurant ~9,55 % du premier bassin houiller de France. Architecte discret des Statuts de 1800, il meurt en février 1801 en laissant ~5,8 M F (variante 3,65–4,65 M)."
    ],
    intrigueTitle: "La transformation la plus achevée du capital manufacturier en dynastie d'État",
    intrigueText:
      "Dès avril 1801, ses fils Scipion et Casimir fondent Périer Frères à Paris, prennent en 1805 la direction d'Anzin (faisant de leur banque le trésorier du géant minier), puis occupent la Régence de la Banque sur trois frères (Scipion, Casimir, Joseph) — avant que Casimir Périer ne devienne président du Conseil de Louis-Philippe en 1831 et son petit-fils président de la République en 1894.",
    sourcedFacts: [
      "Assemblée de Vizille (21 juil. 1788) et avance de 2,2 M l. sur Anzin (10 juil. 1795)",
      "5e régent fondateur (art. 25, primaire_lu) ; plus de 1 000 lettres familiales aux AD Isère / BM Grenoble",
      "Trois fils régents de la Banque + sommet de l'État au XIXe siècle"
    ],
    legendCheck:
      "À trancher en archives : montant exact de la succession de 1801 (BM Grenoble R 90564 ; AD Isère 3 E 3509–3510) et part réelle de Claude Périer dans la rédaction des statuts face au juriste Berryer.",
    sourceIds: ["BF-001", "CAP-001", "ARC-001"]
  },
  {
    id: "recamier",
    name: "Jacques & Juliette Récamier",
    dates: "1751–1830",
    seat: "9e régent fondateur (1800–1805) · Faillite le 12 novembre 1805",
    tagline: "Finance spéculative, salon d'opposition mondaine — et anatomie d'une fausse citation",
    category: "speculateur",
    narrative: [
      "Antithèse de la prudence genevoise, Jacques-Rose Récamier est un spéculateur engagé dans les fournitures, les barrières, les laines et les piastres. En 1798, il achète l'hôtel Necker rue du Mont-Blanc, où sa jeune épouse Juliette (épousée en 1793 à 15 ans, en mariage non consommé) tient le salon le plus couru de Paris — foyer de l'opposition libérale et mondaine avec Germaine de Staël, Montmorency, Bernadotte et le général Moreau.",
      "À l'été 1805, Fouché propose à Juliette une place de dame du palais au nom de Napoléon ; elle refuse. Le 12 novembre 1805, la banque Récamier suspend ses paiements (~21 M de passif brut selon Stokle/Bergeron ; 9,61 M consolidés selon Herriot), faisant bondir la décote des billets de la Banque de France à 7–8 % (Fouché n° 495)."
    ],
    intrigueTitle: "Démystification : « Je ne suis pas l'amant de Mme Récamier » est apocryphe",
    intrigueText:
      "La légende prête à Napoléon refusant un secours d'1 million le mot célèbre : « Je ne suis pas l'amant de Mme Récamier, moi ! » Or la phrase est ABSENTE des Souvenirs de sa nièce Amélie Lenormant (1859, lus directement) et impossible chronologiquement : le 12 novembre 1805, Napoléon n'est pas à Paris mais aux portes de Vienne, et Junot n'est pas gouverneur de Paris. La chute s'explique d'abord par le vote du 8 novembre 1805 où Benjamin Delessert coupe tout escompte extraordinaire au Conseil général.",
    sourcedFacts: [
      "9e régent fondateur (16 févr. 1800, primaire_lu) ; faillite suivie en direct par Fouché (13–14 nov. 1805)",
      "Vote de Delessert du 8 nov. 1805 coupant les escomptes extraordinaires quatre jours avant le krach",
      "Mot célèbre absent de Lenormant (1859, primaire_edite_lu) et contredit par le calendrier militaire"
    ],
    legendCheck:
      "Classé legende_a_verifier : le mot « Je ne suis pas l'amant de Mme Récamier » (popularisé au XXe siècle) et la rumeur que Jacques Récamier aurait été le père biologique de Juliette (sans preuve documentaire).",
    sourceIds: ["BF-001", "POL-002", "CAP-001", "ARC-001"]
  },
  {
    id: "delessert",
    name: "Benjamin Delessert",
    dates: "1773–1847",
    seat: "12e régent pendant 45 ans (1802–1847) · Baron d'Empire (1812)",
    tagline: "Le tacticien protestant : du putsch anti-Desprez au triomphe du sucre de Passy",
    category: "tacticien",
    narrative: [
      "Fils d'un banquier vaudois ami de Franklin et de Rousseau, ancien auditeur d'Adam Smith à Édimbourg et visiteur des ateliers de James Watt à Birmingham, Benjamin Delessert incarne la haute banque industrielle et rigoureuse. Régent pendant 45 ans, il laisse plus de 11 millions de francs en 1847.",
      "Loin de l'image lisse du philanthrope de la Caisse d'épargne (1818), il mène en octobre–novembre 1805 une bataille féroce au sein du Conseil général contre Médard Desprez : le 2 octobre, il fait consigner au procès-verbal son opposition solitaire à un sauvetage « too big to fail » ; le 8 novembre (lendemain de Trafalgar), il renverse la majorité et obtient la suppression de tout escompte extraordinaire — précipitant la purge de Récamier et Desprez."
    ],
    intrigueTitle: "Dénoncé à Fouché en nov. 1805, sacré héros du Blocus à Passy en janv. 1812",
    intrigueText:
      "Au même moment (nov. 1805), Bourrienne le dénonce dans le bulletin secret de Fouché (n° 466) comme l'un de ceux qui « ont le plus contribué à discréditer nos finances à Hambourg ». Six ans plus tard, retournement spectaculaire : avec le chimiste Quéruel et Chaptal, il réussit l'industrialisation du sucre de betterave dans sa raffinerie de Passy. Le 2 janvier 1812, Napoléon visite l'usine, lui accorde la Légion d'honneur (Moniteur, primaire_lu) puis le fait baron — transformant le Blocus en rente industrielle colossale.",
    sourcedFacts: [
      "Protestation écrite au PV du 2 oct. 1805 et coupure des escomptes le 8 nov. 1805 (Bignon et al. 2026)",
      "Dénonciation par Bourrienne dans Fouché n° 466 (nov. 1805, primaire_edite_lu)",
      "Visite impériale à Passy et Légion d'honneur attestées au Moniteur du 2/3 janv. 1812 (primaire_lu)"
    ],
    legendCheck:
      "Nuance legende_a_verifier : l'image d'Épinal de Napoléon « détachant sa propre croix pour l'épingler sur la poitrine de Delessert » ne figure pas dans le Moniteur (qui note sobrement l'octroi de la décoration).",
    sourceIds: ["POL-002", "CAP-001", "ARC-001"]
  },
  {
    id: "mallet-hottinguer",
    name: "Guillaume Mallet & Jean-Conrad Hottinguer",
    dates: "1747–1826 · 1764–1841",
    seat: "3e fauteuil Mallet (1800–1936 : 136 ans !) · Hottinguer (1803–1936)",
    tagline: "La stratégie de l'ombre, la toile matrimoniale protestante et le record de 136 ans",
    category: "tacticien",
    narrative: [
      "Guillaume Mallet (dynastie genevoise établie à Paris dès 1713) et le Zurichois Jean-Conrad Hottinguer (formé chez Le Couteulx, dot américaine de 100 000 £ Redwood, un temps agent « X » du scandale franco-américain dit affaire XYZ en 1797 avant de rentrer dans le rang) incarnent le secret le mieux gardé du capitalisme français : ne jamais faire de bruit, refuser les paris munitionnaires, et tenir la durée.",
      "Là où Perregaux marie ses enfants aux maréchaux de l'Empire, Mallet et Hottinguer verrouillent une toile endogame avec l'industrie : Guillaume Mallet épouse la tante de Benjamin Delessert ; ses deux fils épousent les deux filles d'Oberkampf (Toiles de Jouy) ; les générations suivantes s'allient aux Neuflize et aux Delessert (Jean-Henri Hottinguer épouse Caroline Delessert en 1832)."
    ],
    intrigueTitle: "Un fauteuil tenu sans interruption de Bonaparte à Léon Blum (1800–1936)",
    intrigueText:
      "Hottinguer confie dans ses mémoires que les régents se sentaient « piégés » par les baronnies impériales de 1810. Mais la prudence paie au siècle : au 3e fauteuil de régent, quatre Mallet se succèdent pendant 136 ans (Guillaume → James → Alphonse → Ernest Mallet, encore face à Léon Blum en juillet 1936 !), et quatre Hottinguer de 1803 à 1936. Les empires passent, les maisons restent.",
    sourcedFacts: [
      "Chaîne exacte des 4 régents Mallet (1800–1936) et 4 régents Hottinguer (1803–1936)",
      "Rôle d'agent « X » de Hottinguer dans l'affaire XYZ (1797) et succession 4 M F (AP DQ7/5616)",
      "Fonds privés Banque Mallet conservés aux ANMT (57 AQ / 2003 056, 1714–1999)"
    ],
    legendCheck:
      "Correspondances privées de Guillaume Mallet durant la crise de 1805–1806 à vérifier dans ANMT 2003 056 267 (1791–1809, sur autorisation du déposant).",
    sourceIds: ["BF-001", "CAP-001", "P2-002", "ARC-001"]
  },
  {
    id: "desprez-ouvrard",
    name: "Médard Desprez & Gabriel-Julien Ouvrard",
    dates: "1764–1842 · 1770–1846",
    seat: "Desprez : 5e régent (1801–1806), 17,6 % du capital · Ouvrard : hors Régence",
    tagline: "Le montage mondial des piastres mexicaines et la foudre du 27 janvier 1806",
    category: "speculateur",
    narrative: [
      "Ouvrard, génie spéculatif des fournitures militaires sous le Directoire, est écarté de la Régence dès 1800 et même arrêté par Bonaparte en janvier 1800. Mais dès la reprise de la guerre (1803), le Trésor (Barbé-Marbois) dépend de son syndicat des Négociants réunis — et son allié Médard Desprez est à l'intérieur de la citadelle : banquier du Trésor, régent et premier actionnaire de la Banque de France en 1805 (17,6 % du capital !).",
      "Fin 1804, Ouvrard monte l'opération la plus audacieuse de l'époque : pour payer à Napoléon le subside espagnol (72 M/an) bloqué au Mexique par la Royal Navy, il obtient de Madrid le monopole des piastres de Vera Cruz… puis passe par Amsterdam (Hope & Co. / Labouchère) et Londres (Francis & Alexander Baring) pour obtenir du gouvernement William Pitt des licences navales protégeant des navires américains chargés d'extraire l'argent du Mexique !"
    ],
    intrigueTitle: "L'argent espagnol extrait avec l'accord de Londres — et le conseil des Tuileries du 27 janv. 1806",
    intrigueText:
      "En pleine guerre totale, Amsterdam et Londres acceptent le montage (Londres a besoin d'argent métal pour la Banque d'Angleterre), mais le retard des convois en 1805 (1,6 M de piastres reçues sur 7 M promises) laisse Desprez avec 105 M d'engagements qui vident la Banque. Rentré d'Austerlitz, Napoléon foudroie le syndicat le 27 janvier 1806 aux Tuileries (Mollien : « Desprez fondait en larmes… Ouvrard restait immobile comme un roc »), limoge Barbé-Marbois, arrête le débet à 141–142 M F, confisque les biens de Desprez (faillite 13,13 M en 1807) et envoie Ouvrard en prison à Sainte-Pélagie puis Vincennes — tandis que Hope & Baring empochent finalement le jackpot des piastres en 1806–1808.",
    sourcedFacts: [
      "Alexander Baring siège comme Directeur de la Bank of England (1805–1817) tout en pilotant le Plan « SD » (Baring NP/1/B8 & B19–20) avec frégates royales (HMS Resistance…) alimentant à la fois Amsterdam et Londres (pic BoE £7,86 M en 1808)",
      "Desprez encore présent au Comité d'escompte le 29 janv. 1806 (PVCG18060129, primaire_lu) avant confiscation",
      "Fonds personnel Ouvrard librement communicable aux ANMT (164 AQ)"
    ],
    legendCheck:
      "À contrôler sur l'édition originale de Mollien (1845) : le mot exact prêté à Napoléon contre Barbé-Marbois (« la friponnerie a des bornes, la bêtise n'en a point ! »).",
    sourceIds: ["BF-018", "POL-002", "CAP-001", "ARC-003"]
  }
]

export const PRIVATE_ARCHIVE_LEADS: ReadonlyArray<PrivateArchiveLead> = [
  {
    id: "pa-1",
    fonds: "The Baring Archive (Northbrook Papers & Plan « SD »)",
    cote: "NP/1/B8 (Plan « SD » annoté 7 oct. 1805) · NP/1/B19–20 (Lord Grenville) · NP/1/A19/05 · NP/1/A3/18 (12 mars 1806) · HC7 (post-1820)",
    depot: "The Baring Archive (Londres)",
    region: "etranger",
    dates: "1783–1903",
    whyItMatters:
      "Vrai cœur londonien du montage des piastres mexicaines : lettres ostensibles vs privées, licences britanniques, frégates royales et rôle d'Alexander Baring, alors Directeur de la Bank of England (1805–1817).",
    access: "Partiellement numérisé (Preservica) & sur RDV (Londres)",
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
      "Gisement européen n° 1 sur les coulisses de 1803–1808 : lettres intégrales de Labouchère et Hope avec Baring, Ouvrard, Barbé-Marbois et Parish.",
    access: "Libre sur place ; inventaire en ligne",
    url: "https://www.amsterdam.nl/stadsarchief/stukken/geld/louisiana-purchase/"
  },
  {
    id: "pa-3",
    fonds: "British Library — Lettres Perregaux & Auckland Papers",
    cote: "Add MS 45691 (Perregaux-Laffitte 1804–07) · Add MS 28060 · Add MS 54224 · Add MS 34412–34471",
    depot: "British Library (Londres)",
    region: "etranger",
    dates: "1785–1807",
    whyItMatters:
      "Meilleur contournement de la destruction des papiers Perregaux : lettres originales à Carmarthen, Lord Auckland et aux prisonniers britanniques à Verdun.",
    access: "Libre sur Reader Pass (BL Londres)",
    url: "https://searcharchives.bl.uk/catalog/040-001959713"
  },
  {
    id: "pa-4",
    fonds: "Société typographique de Neuchâtel — 327 lettres de Perregaux",
    cote: "MS 1192 (ff. 7–675)",
    depot: "BPUN Neuchâtel (Suisse)",
    region: "etranger",
    dates: "1769–1783",
    whyItMatters:
      "327 lettres originales de Jean-Frédéric Perregaux : gisement épistolaire massif sur son implantation parisienne et ses réseaux suisses avant 1789.",
    access: "Libre à Neuchâtel ; base métadonnées en ligne",
    url: "https://fbtee.westernsydney.edu.au/stn/interface/browse.php?id=cl1684&t=client"
  },
  {
    id: "pa-5",
    fonds: "Trinity College Cambridge — Lettre Perregaux & Sérurier",
    cote: "Crewe MS/11/f. 15 (19 janv. 1798, lue) · Add. MS c/66/42 (13 mars 1806)",
    depot: "Trinity College Library (Cambridge)",
    region: "etranger",
    dates: "1798 & 1806",
    whyItMatters:
      "Transcription intégrale en ligne d'une lettre de Perregaux au ministre Ramel-Nogaret + lettre du maréchal Sérurier en pleine crise de mars 1806.",
    access: "Catalogue et transcription en ligne",
    url: "https://archives.trin.cam.ac.uk/index.php/letter-from-jean-frederic-perregaux-to-dominique-vincent-ramel-nogaret"
  },
  {
    id: "pa-6",
    fonds: "Banque Mallet Frères & Cie",
    cote: "57 AQ & 2003 056 (dont 2003 056 267 : correspondances 1791–1809)",
    depot: "ANMT (Roubaix)",
    region: "france_banques",
    dates: "1714–1999",
    whyItMatters:
      "Gisement français n° 1 d'une maison fondatrice : 285 ans d'archives de la famille qui a tenu le 3e fauteuil de régent sans interruption de 1800 à 1936.",
    access: "Privé — sur autorisation du déposant",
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
      "Attention : resté à Pierrefitte (non à Roubaix). Correspondances européennes, arbitrages franco-genevois-hollandais et emprunts 1816 avec Baring/Hope.",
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
      "Archives personnelles de Gabriel-Julien Ouvrard : dossiers financiers, créances et contentieux post-1806.",
    access: "Librement communicable",
    url: "https://www2.assemblee-nationale.fr/sycomore/fiche/9175"
  },
  {
    id: "pa-9",
    fonds: "Compagnie des mines d'Anzin",
    cote: "49 AQ (12–16) · 40 AS 251 · AN F/14/7820–7822",
    depot: "ANMT (Roubaix) & Centre historique minier de Lewarde",
    region: "france_banques",
    dates: "1720–1990",
    whyItMatters:
      "Pivot industriel commun où siègent Périer, Le Couteulx, Sabatier et Desprez après le rachat de 46,18 % en 1795.",
    access: "Libre (selon fonds)",
    url: "https://archives-nationales-travail.culture.gouv.fr/Mediatheque/Images/Expo-mines2/Synopsis-de-l-exposition"
  },
  {
    id: "pa-10",
    fonds: "Fonds château de Vizille & famille Périer (+ Chaper)",
    cote: "AD Isère 11 J (dont 11 J 30) & 3 E 3509–3510 · BM Grenoble R 90564",
    depot: "AD Isère & BM Grenoble",
    region: "france_banques",
    dates: "1741–1931",
    whyItMatters:
      "Plus de 1 000 lettres familiales des frères Périer (Scipion, Casimir, Augustin…), biens nationaux et liquidation de la succession de 1801.",
    access: "Libre (inventaire Blanc & Chomel 1985)",
    url: "https://web.archive.org/web/20151007064521/http:/www.archives-isere.fr/2887-archives-privees-personnelles-et-familiales.htm"
  },
  {
    id: "pa-11",
    fonds: "Papiers Mollien, Gaudin, Roederer & Sieyès",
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
    fonds: "Dossier Perregaux (Affaires étrangères) & Fonds Marmont",
    cote: "Archives diplomatiques 460PAAP/48 (numérisé) · AM Châtillon-sur-Seine (Marmont)",
    depot: "Archives diplomatiques (La Courneuve) & Châtillon-sur-Seine",
    region: "france_politique",
    dates: "1774–1852",
    whyItMatters:
      "Dossier diplomatique Perregaux consultable en ligne + papiers privés de son gendre le maréchal Marmont (dot d'1 M F et affaires industrielles).",
    access: "460PAAP/48 en ligne ; Marmont libre sur place",
    url: "https://archivesdiplomatiques.diplomatie.gouv.fr/ark:/14366/nxjphvwc365f/f478886c-52d6-4565-bb8b-71f8470e9b37"
  },
  {
    id: "pa-13",
    fonds: "Archivo Histórico del Banco de España (Banco de San Carlos) & AHN Madrid",
    cote: "repositorio.bde.es (6 mémoires 17624, 20251–20255) · AHBE 022693, 000194, 022696, Caja 1072 · AHN Estado leg. 3446/1 (Ocáriz)",
    depot: "Banco de España & AHN (Madrid)",
    region: "etranger",
    dates: "1782–1814",
    whyItMatters:
      "Tranche le procès Le Couteulx (spéculation 1788–1791 vs avance royaliste Ocáriz 1792–1793) et documente les traités Godoy / Ouvrard / Consolidación vus de Madrid.",
    access: "6 mémoires numérisés en ligne (repositorio.bde.es) ; legajos sur place",
    url: "https://repositorio.bde.es/"
  },
  {
    id: "pa-14",
    fonds: "Staatsarchiv Zürich — Maison Hottinger & réseau zurichois",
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
