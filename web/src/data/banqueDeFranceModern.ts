import type {
  ClaimVerdict,
  DataGrade,
  DoubtItem,
  LayerKind,
  SourcePiece,
  VerdictPoint
} from "../framework/types.ts"

export interface ModernTimelineNode {
  readonly year: string
  readonly regime: "circuit" | "marche" | "eurosysteme"
  readonly regimeLabel: string
  readonly title: string
  readonly metric: string
  readonly summary: string
  readonly keyShift: string
  readonly sourceIds: ReadonlyArray<string>
}

export interface ModernDebtPoint {
  readonly year: string
  readonly debtPctGdp: number
  readonly debtBnEur?: number
  readonly interestPctGdp?: number
  readonly grade: DataGrade
  readonly regime: "circuit" | "marche" | "eurosysteme"
  readonly event: string
  readonly sourceIds: ReadonlyArray<string>
}

export interface DevaluationRow {
  readonly date: string
  readonly name: string
  readonly rate: string
  readonly parityNote: string
  readonly context: string
  readonly sourceIds: ReadonlyArray<string>
}

export interface Law1973ComparisonRow {
  readonly claim: string
  readonly textQuote: string
  readonly articleRef: string
  readonly verdict: ClaimVerdict
  readonly gap: string
  readonly sourceIds: ReadonlyArray<string>
}

export interface BdfResultPoint {
  readonly year: string
  readonly balanceSheetBn: number
  readonly monetaryIncomeBn?: number
  readonly ordinaryResultBn: number
  readonly netResultBn: number
  readonly stateTransferBn?: number
  readonly note: string
  readonly sourceIds: ReadonlyArray<string>
}

export interface HolderSlice {
  readonly id: string
  readonly label: string
  readonly pct: number
  readonly color: string
  readonly note: string
}

export interface ModernSchoolTest {
  readonly id: string
  readonly school: string
  readonly authors: string
  readonly thesis: string
  readonly layer: LayerKind
  readonly verdict: ClaimVerdict
  readonly verdictLabel: string
  readonly confirmedPart: string
  readonly blindSpot: string
  readonly sourceIds: ReadonlyArray<string>
}

export const MODERN_SOURCES: ReadonlyArray<SourcePiece> = [
  {
    id: "MOD-001",
    title: "Loi n° 45-015 du 2 décembre 1945 (nationalisation BdF, 4 grandes banques et CNC)",
    cote: "JORF 3 décembre 1945 / Légifrance LEGITEXT000006072686",
    depot: "Journal officiel / Légifrance",
    date: "2 décembre 1945",
    period: "1945-1973",
    nature: "Loi de nationalisation et d'organisation du crédit",
    layer: "trace",
    status: "confronte",
    url: "https://www.legifrance.gouv.fr/loda/id/LEGITEXT000006072686",
    secondaryUrl: "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000000313937",
    summary:
      "Transfère intégralement le capital de la Banque de France à l'État au 1er janvier 1946 (art. 1), met fin aux représentants des actionnaires au 31 décembre 1945, indemnise les porteurs en obligations nominatives amortissables (art. 2 : 4 obligations 3 % sur 20 ans), nationalise les 4 grandes banques de dépôts et crée le Conseil national du crédit.",
    gap: "Souvent idéalisée en « nationalisation absolue mettant la monnaie au service gratuit du peuple » : en réalité, les anciens actionnaires sont indemnisés jusqu'en 1965 et la politique monétaire reste encadrée par le CNC et la contrainte extérieure.",
    limits: "Texte fondateur de la propriété publique ; ne documente pas les tensions ultérieures entre gouverneurs (Baumgartner) et ministres des Finances.",
    excerpts: [
      {
        label: "Article 1er — Transfert intégral du capital à l'État",
        locator: "LEGITEXT000006072686, art. 1",
        text: "A compter du 1er janvier 1946, la Banque de France est nationalisée. Elle continue à assurer seule l'émission des billets de banque sur l'ensemble du territoire métropolitain. Les actions de la Banque sont transférées à l'État, qui les détient en propriété. Les conseillers et censeurs désignés par les actionnaires cessent d'exercer leurs fonctions le 31 décembre 1945."
      },
      {
        label: "Article 2 — Indemnisation des actionnaires par obligations négociables",
        locator: "LEGITEXT000006072686, art. 2",
        text: "Les actionnaires reçoivent des obligations nominatives négociables délivrées par la Banque, dont la valeur de remboursement est fixée à la valeur liquidative de l'action telle qu'elle sera déterminée par une commission […] Le montant retenu ne peut, toutefois, dépasser le cours moyen de la période écoulée du 1er septembre 1944 au 31 août 1945."
      }
    ]
  },
  {
    id: "MOD-002",
    title: "Archives du Conseil national du crédit & projets statutaires (1945–1991)",
    cote: "ABF 1201200401 AR 9 ; 1180200501 AR 5–6 ; 1427200301 AR 1–372 ; 1132201501 AR 1266–1740",
    depot: "Archives historiques de la Banque de France (SPAHI)",
    date: "1945–1991",
    period: "1945-1973",
    nature: "Fonds d'archives institutionnels (PV CNC, études juridiques, 467 registres d'obligations)",
    layer: "trace",
    status: "localise",
    url: "https://archives-historiques.banque-france.fr/archives/archives/fonds/10-1069_1427200301/view:all",
    secondaryUrl: "https://archives-historiques.banque-france.fr/ark:/56433/368685",
    summary:
      "Inventaires vérifiés des fonds primaires couvrant la nationalisation de 1945 (études CNR, SFIO, PCF, Ministère, Banque), les 467 registres d'indemnisation des anciens actionnaires (1947–1967), les projets de réforme statutaire de 1946 à 1973, et l'ensemble des séances plénières du Conseil national du crédit (1946–1991).",
    limits: "Fonds localisés et inventoriés en ligne, mais non encore dépouillés en salle de lecture.",
    excerpts: []
  },
  {
    id: "MOD-003",
    title: "Planchers de bons du Trésor (1948–1967) & audition MEC Assemblée nationale",
    cote: "JO CEE 1961 P038 + Assemblée nationale, MEC 2015–2016, CR n° 6",
    depot: "Journal officiel CEE / Assemblée nationale",
    date: "1948–1967 / 2015",
    period: "1945-1973",
    nature: "Rapport monétaire officiel CEE + compte rendu parlementaire",
    layer: "trace",
    status: "lu",
    url: "https://www.assemblee-nationale.fr/14/cr-mec/15-16/c1516006.asp",
    secondaryUrl: "https://www.assemblee-nationale.fr/14/pdf/cr-mec/15-16/c1516006.pdf",
    summary:
      "Documente le cœur du Circuit du Trésor : les planchers réglementaires contraignant les banques à détenir 25 % de leurs dépôts en bons du Trésor dès sept. 1948, ramenés à 20 % au 31 janv. 1961 lors de la création du coefficient de trésorerie à 30 %, puis supprimés en 1967 par Michel Debré et Jean-Yves Haberer au profit de réserves obligatoires.",
    gap: "Réfute la caricature d'un Circuit fonctionnant uniquement par création monétaire directe : le financement captif servait aussi à geler la liquidité bancaire pour contenir l'inflation, et son démontage débute dès 1966–1967 — six ans avant 1973.",
    limits: "Combine un rapport officiel CEE (1961) et une audition d'historien/sociologue au Parlement (2015) : à compléter par les circulaires originales du CNC.",
    excerpts: [
      {
        label: "Journal officiel des Communautés européennes (1961) — Planchers ramenés de 25 % à 20 %",
        locator: "JO CEE 1961, P038",
        text: "Les autorités françaises venaient de prendre une décision importante en instituant, le 6 octobre 1960, un « coefficient de trésorerie » applicable au système bancaire. Ce coefficient est entré en vigueur au taux initial de 30 % à partir du 31 janvier 1961. Simultanément, le montant minimum des dépôts que les banques doivent employer en bons du Trésor a été ramené de 25 à 20 %."
      },
      {
        label: "Audition devant la Mission d'évaluation et de contrôle (Assemblée nationale)",
        locator: "CR MEC n° 6, pp. 3–4",
        text: "Un coup d'arrêt important sera porté aux mécanismes administrés entre 1966 et 1968, lors du passage au ministère des finances de Michel Debré, accompagné de son conseiller Jean-Yves Haberer […] En 1968, la phase d'expérimentation initiale est achevée, comme le démontre l'étude du plancher des bons du Trésor."
      }
    ]
  },
  {
    id: "MOD-004",
    title: "Loi n° 73-7 du 3 janvier 1973 sur la Banque de France (art. 6, 17–19, 24–25)",
    cote: "JORF 4 janvier 1973 / Légifrance JORFTEXT000000334815",
    depot: "Journal officiel / Légifrance",
    date: "3 janvier 1973 (en vigueur jusqu'au 1er janv. 1994)",
    period: "1973-1998",
    nature: "Loi statutaire (41 articles)",
    layer: "trace",
    status: "confronte",
    url: "https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000334815/",
    secondaryUrl: "https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000006701303/1973-01-04",
    summary:
      "Refond les statuts de 1808/1936/1945. L'article 25 interdit au Trésor d'être présentateur de ses propres effets à l'escompte, mais l'article 19 maintient explicitement les avances et prêts directs de la Banque à l'État par convention approuvée par le Parlement, et l'article 24 autorise la Banque à escompter ou acquérir des créances sur l'État.",
    gap: "PIÈCE QUI RÉFUTE LE MYTHE VIRAL DE « LA LOI POMPIDOU-GISCARD » : citer l'article 25 en cachant l'article 19 et l'article 24 inverse le sens réel de la loi. La loi de 1973 n'a pas interdit les concours de la Banque de France à l'État.",
    limits: "Ne fixe pas elle-même le plafond chiffré des concours, renvoyé à la convention d'application du 17 septembre 1973 (MOD-005).",
    excerpts: [
      {
        label: "Article 19 — Maintien explicite des avances et prêts à l'État",
        locator: "Loi n° 73-7, art. 19 (en vigueur 4 janv. 1973 – 1er janv. 1994)",
        text: "Les conditions dans lesquelles l'État peut obtenir de la Banque des avances et des prêts sont fixées par des conventions passées entre le ministre de l'économie et des finances et le gouverneur, autorisé par délibération du conseil général. Ces conventions doivent être approuvées par le Parlement."
      },
      {
        label: "Article 24 & Article 25 — Réescompte des titres publics maintenu, présentation directe exclue",
        locator: "Loi n° 73-7, art. 24 et 25",
        text: "ART. 24. La Banque de France peut escompter, acquérir, vendre ou prendre en gage des créances sur l'État, les entreprises et les particuliers dans les conditions qu'elle juge nécessaires pour atteindre les objectifs de la politique monétaire […] ART. 25. Le Trésor public ne peut être présentateur de ses propres effets à l'escompte de la Banque de France."
      }
    ]
  },
  {
    id: "MOD-005",
    title: "Convention du 17 septembre 1973 (loi n° 73-1121 du 21 déc. 1973) — Rapport Sénat n° 90",
    cote: "Sénat, session 1973–1974, Rapport n° 90 (texte intégral de la convention)",
    depot: "Sénat (archives numériques officielles)",
    date: "17 septembre & 21 décembre 1973",
    period: "1973-1998",
    nature: "Convention Trésor / Banque de France + rapport parlementaire",
    layer: "trace",
    status: "confronte",
    url: "https://www.senat.fr/rap/1973-1974/i1973_1974_0090.pdf",
    summary:
      "Signée huit mois après la loi du 3 janvier 1973 par Valéry Giscard d'Estaing et le gouverneur Olivier Wormser, elle fixe un plafond unique de 20,5 milliards de francs de concours de trésorerie de la Banque au Trésor — dont 10,5 milliards non rémunérés (taux 0 %) et 10 milliards rémunérés au taux le plus bas — avec révision automatique selon les pertes/gains du Fonds de stabilisation des changes (art. 5).",
    gap: "Preuve irréfutable que la loi du 3 janvier 1973 n'a pas supprimé les avances gratuites à l'État : ce plafond de 20,5 Mds F (dont 10,5 Mds gratuits) a même grimpé par jeu du FSC jusqu'à ~36 Mds F à apurer en 1993.",
    limits: "L'inflation des années 1970–1980 a toutefois érodé la valeur réelle de ce plafond nominal non indexé sur le PIB.",
    excerpts: [
      {
        label: "Article 2 de la Convention du 17 septembre 1973 (verbatim)",
        locator: "Rapport Sénat n° 90 (1973–1974)",
        text: "ARTICLE 2. — Les concours de trésorerie apportés par la Banque au Trésor public s'élèvent à un montant maximum de 20,5 milliards de francs. Dans la limite de 10,5 milliards de francs, ces concours ne sont pas rémunérés. À concurrence de 10 milliards de francs, ils sont rémunérés au taux le plus bas pratiqué par la Banque à l'occasion de ses interventions les plus récentes, au jour le jour ou à très court terme, sur le marché monétaire. Les montants visés aux alinéas précédents sont éventuellement réduits ou majorés conformément aux dispositions de l'article 5."
      }
    ]
  },
  {
    id: "MOD-006",
    title: "Loi bancaire du 24 janvier 1984 (art. 94) & réforme OAT / MATIF / SVT (1985–1987)",
    cote: "Loi n° 84-46, JORF 25 janv. 1984 / JORFTEXT000000504724 + AEFR Pons",
    depot: "Légifrance / Association Europe Finances Régulations",
    date: "1984–1987",
    period: "1973-1998",
    nature: "Loi bancaire + témoignage direct d'acteur du Trésor",
    layer: "trace",
    status: "lu",
    url: "https://www.legifrance.gouv.fr/codes/section_lc/JORFTEXT000000504724/LEGISCTA000006104069/",
    secondaryUrl: "https://www.aefr.eu/fr/article/3729-la-modernisation-de-la-politique-d-emission-et-de-gestion-de-la-dette-publique-entre-1985-et-1990",
    summary:
      "L'art. 94 de la loi du 24 janvier 1984 abroge l'essentiel de la loi du 2 décembre 1945 (sauf la propriété publique). Entre 1985 et 1987, sous Pierre Bérégovoy puis Édouard Balladur, la Direction du Trésor crée les OAT (1985), le MATIF (fév. 1986), les Spécialistes en Valeurs du Trésor (SVT, 1987) et supprime l'encadrement du crédit (1987) puis le contrôle des changes (1989–1990).",
    gap: "C'est cette séquence 1984–1990 — pilotée par le Trésor français lui-même, et non par 1973 ni par Bruxelles — qui organise véritablement la mise en marché de la dette publique.",
    limits: "Analyse les dispositifs juridiques et techniques ; les arbitrages politiques internes sont documentés par les travaux de Benjamin Lemoine (MOD-018).",
    excerpts: [
      {
        label: "Loi n° 84-46 du 24 janvier 1984, art. 94 — Fin du cadre de 1945",
        locator: "JORFTEXT000000504724, art. 94",
        text: "Sont abrogés […] la loi n° 45-015 du 2 décembre 1945 relative à la nationalisation de la Banque de France et des grandes banques et à l'organisation du crédit, à l'exception de ses articles 1er, 3, 6, 7 et 8."
      }
    ]
  },
  {
    id: "MOD-007",
    title: "Traité de Maastricht (7 févr. 1992) & proclamation du référendum (20 sept. 1992)",
    cote: "Conseil constitutionnel — Tableau officiel des référendums de la Ve République",
    depot: "Conseil constitutionnel / JO",
    date: "7 février & 20 septembre 1992",
    period: "1973-1998",
    nature: "Traité européen & résultat référendaire officiel",
    layer: "trace",
    status: "confronte",
    url: "https://www.conseil-constitutionnel.fr/referendum-sous-la-ve-republique/tableau-recapitulatif-des-referendums-de-la-veme-republique",
    summary:
      "Le Traité sur l'Union européenne fixe l'architecture de l'UEM : interdiction du financement monétaire (art. 104), objectif principal de stabilité des prix (art. 105), indépendance stricte des banques centrales (art. 107). En France, il est ratifié par référendum le 20 septembre 1992 par 51,04 % des suffrages exprimés (48,95 % Non ; 30,30 % abstentions).",
    gap: "Montre l'ambiguïté du mot « dépossession » : le transfert est juridiquement radical, mais il a été consenti par révision constitutionnelle (art. 88-2, 25 juin 1992) et voté à une très courte majorité référendaire (51,04 %).",
    limits: "Un vote référendaire global porte sur l'ensemble du traité (politique étrangère, citoyenneté, UEM) et ne tranche pas isolément chaque article technique.",
    excerpts: [
      {
        label: "Proclamation officielle — Référendum du 20 septembre 1992",
        locator: "Conseil constitutionnel",
        text: "20 septembre 1992 — Ratification du traité de Maastricht sur l'Union européenne : Abstentions 30,30 % des inscrits · Blancs et nuls 2,37 % · Oui 51,04 % des exprimés · Non 48,95 % des exprimés (Président : François Mitterrand ; Premier ministre : Pierre Bérégovoy)."
      }
    ]
  },
  {
    id: "MOD-008",
    title: "Décision n° 93-324 DC du 3 août 1993 — Censure de l'indépendance avant Maastricht",
    cote: "Conseil constitutionnel, Décision n° 93-324 DC (considérants 3, 4, 8, 10)",
    depot: "Conseil constitutionnel",
    date: "3 août 1993",
    period: "1973-1998",
    nature: "Décision de non-conformité partielle",
    layer: "trace",
    status: "confronte",
    url: "https://www.conseil-constitutionnel.fr/decision/1993/93324DC.htm",
    summary:
      "PIÈCE DÉCISIVE DU DOSSIER. Saisi par 60 sénateurs et 60 députés contre la loi Balladur rendant la Banque de France indépendante, le Conseil constitutionnel constate que Maastricht n'est pas encore entré en vigueur (cons. 4), affirme que la politique monétaire est indissociable des prérogatives du Gouvernement (art. 20 et 21, cons. 8) et censure les dispositions créant l'indépendance (cons. 10).",
    gap: "Prouve par un arrêt souverain de l'État français lui-même que rendre la Banque de France indépendante constituait bel et bien une cession de souveraineté constitutionnelle impossible sans Maastricht.",
    limits: "Ne censure pas l'article 3 (interdiction des découverts au Trésor), qui entre donc en vigueur dès la loi du 4 août 1993 (avec effet au 1er janv. 1994).",
    excerpts: [
      {
        label: "Considérant 8 — La monnaie au cœur des articles 20 et 21 de la Constitution",
        locator: "Décision 93-324 DC, cons. 8",
        text: "Considérant que la définition de la politique monétaire est un élément essentiel et indissociable de la politique économique générale dont la détermination et la conduite incombent au Gouvernement, sous la direction du Premier ministre, en vertu des dispositions constitutionnelles précitées ;"
      },
      {
        label: "Considérant 10 — Censure des mots organisant l'indépendance",
        locator: "Décision 93-324 DC, cons. 10",
        text: "Les dispositions de la loi, en tant qu'elles concernent la définition de la politique monétaire et de son but et qu'elles proscrivent toute instruction du Gouvernement, méconnaissent la compétence de celui-ci pour déterminer et conduire la politique de la Nation […] dès lors qu'elles ne peuvent être regardées comme résultant de l'application du Traité visé par l'article 88-2 de la Constitution."
      }
    ]
  },
  {
    id: "MOD-009",
    title: "Loi n° 93-980 du 4 août 1993 (art. 3) & Loi n° 93-1444 du 31 décembre 1993 (art. 1)",
    cote: "JORFTEXT000000180850 (art. 1, 3, 6, 7) & JORFTEXT000000361988 (art. 1)",
    depot: "Journal officiel / Légifrance",
    date: "4 août & 31 décembre 1993 (en vigueur 1er janv. 1994)",
    period: "1973-1998",
    nature: "Lois statutaires de la Banque de France",
    layer: "trace",
    status: "confronte",
    url: "https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000180850/",
    secondaryUrl: "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000000361988/",
    summary:
      "C'est l'article 3 de la loi du 4 août 1993 (et non 1973) qui interdit en droit français tout découvert, crédit ou acquisition directe de titres publics par la Banque de France à compter du 1er janvier 1994, et abroge la loi de 1973 (art. 35). Après l'entrée en vigueur de Maastricht (1er nov. 1993), la loi du 31 décembre 1993 rétablit mot pour mot l'indépendance censurée en août.",
    gap: "Établit la date juridique exacte de la double rupture : 1er janvier 1994 (et non 3 janvier 1973), tout en confirmant à l'art. 6 que « le capital appartient à l'État ».",
    limits: "Complétée par la loi n° 98-357 du 12 mai 1998 intégrant la Banque de France dans le SEBC au 1er janvier 1999.",
    excerpts: [
      {
        label: "Loi n° 93-980 du 4 août 1993, art. 3 — Interdiction formelle du financement direct",
        locator: "JORFTEXT000000180850, art. 3 (en vigueur 1er janv. 1994)",
        text: "Il est interdit à la Banque de France d'autoriser des découverts ou d'accorder tout autre type de crédit au Trésor public ou à tout autre organisme ou entreprise publics. L'acquisition directe par la Banque de France de titres de leur dette est également interdite."
      },
      {
        label: "Loi n° 93-1444 du 31 décembre 1993, art. 1er — Rétablissement de l'indépendance",
        locator: "JORFTEXT000000361988, art. 1",
        text: "Dans l'exercice de ces attributions, la Banque de France, en la personne de son gouverneur, de ses sous-gouverneurs ou d'un membre quelconque du Conseil de la politique monétaire ne peut ni solliciter ni accepter d'instructions du Gouvernement ou de toute personne."
      }
    ]
  },
  {
    id: "MOD-010",
    title: "TFUE — Article 123 (ex-art. 104 Maastricht) & Protocole n° 4 (art. 21)",
    cote: "JOUE C 115, 9 mai 2008 / CELEX:12008E123",
    depot: "EUR-Lex (Union européenne)",
    date: "Maastricht 1992 → Lisbonne 2008",
    period: "1999-2025",
    nature: "Droit primaire de l'Union européenne",
    layer: "trace",
    status: "confronte",
    url: "https://eur-lex.europa.eu/legal-content/FR/TXT/HTML/?from=FR&uri=CELEX%3A12008E123",
    secondaryUrl: "https://eur-lex.europa.eu/legal-content/FR/ALL/?uri=CELEX%3A12016E%2FPRO%2F04",
    summary:
      "Constitutionnalise au niveau européen l'interdiction absolue pour la BCE et les banques centrales nationales d'accorder des découverts ou d'acquérir directement (marché primaire) des titres de dette publique — tout en laissant juridiquement ouverte l'acquisition sur le marché secondaire, base des futurs programmes SMP, OMT, PSPP et PEPP.",
    gap: "Double asymétrie : les États sont coupés du guichet direct de la banque centrale (art. 123 §1), tandis que les banques commerciales — publiques comme privées — gardent l'accès au refinancement de liquidités (art. 123 §2).",
    limits: "Son interprétation concrète dépend entièrement de la jurisprudence européenne sur le contournement via le marché secondaire (MOD-011).",
    excerpts: [
      {
        label: "Article 123 §1 et §2 TFUE (verbatim)",
        locator: "CELEX:12008E123",
        text: "1. Il est interdit à la Banque centrale européenne et aux banques centrales des États membres, ci-après dénommées « banques centrales nationales », d'accorder des découverts ou tout autre type de crédit aux institutions, organes ou organismes de l'Union, aux administrations centrales, aux autorités régionales ou locales, aux autres autorités publiques, aux autres organismes ou entreprises publics des États membres ; l'acquisition directe, auprès d'eux, par la Banque centrale européenne ou les banques centrales nationales, des instruments de leur dette est également interdite.\n2. Le paragraphe 1 ne s'applique pas aux établissements publics de crédit qui, dans le cadre de la mise à disposition de liquidités par les banques centrales, bénéficient, de la part des banques centrales nationales et de la Banque centrale européenne, du même traitement que les établissements privés de crédit."
      }
    ]
  },
  {
    id: "MOD-011",
    title: "Arrêts CJUE Gauweiler (2015), Weiss (2018) & BVerfG Karlsruhe (5 mai 2020)",
    cote: "CJUE C-62/14 & C-493/17 ; Bundesverfassungsgericht 2 BvR 859/15",
    depot: "EUR-Lex / Bundesverfassungsgericht",
    date: "2015–2020",
    period: "1999-2025",
    nature: "Jurisprudence constitutionnelle et européenne sur l'art. 123 TFUE",
    layer: "trace",
    status: "confronte",
    url: "https://www.bundesverfassungsgericht.de/SharedDocs/Entscheidungen/FR/2020/05/rs20200505_2bvr085915fr.html",
    secondaryUrl: "https://eur-lex.europa.eu/legal-content/FR/TXT/HTML/?from=EN&uri=CELEX%3A62017CC0493",
    summary:
      "La CJUE valide les rachats massifs d'obligations souveraines sur le marché secondaire (OMT dans Gauweiler 2015 ; PSPP dans Weiss 2018) à condition de « garanties » évitant un effet équivalent au marché primaire. Le 5 mai 2020, Karlsruhe juge l'arrêt Weiss « incompréhensible » sur la proportionnalité et met la BCE sous ultimatum de 3 mois — tout en évitant in extremis de constater une violation manifeste de l'art. 123.",
    gap: "Démontre que le QE n'est pas un retour à la souveraineté monétaire nationale, mais un équilibre juridico-politique précaire surveillé par les juges européens et allemands.",
    limits: "Ne tranche pas formellement le PEPP (lancé en mars 2020), dont la flexibilité a pourtant dépassé les garde-fous initiaux du PSPP.",
    excerpts: [
      {
        label: "Bundesverfassungsgericht, arrêt du 5 mai 2020 — « Sérieuses objections » sur l'art. 123",
        locator: "2 BvR 859/15 (version française officielle)",
        text: "Dans la mesure où l'arrêt de la Cour de justice du 11 décembre 2018 considère qu'il n'y a pas violation de l'article 123, paragraphe 1, TFUE, cette appréciation suscite de sérieuses objections. Toutefois, si les « garanties » développées par la Cour de justice pour éviter que l'interdiction du financement monétaire des États se trouve contournée sont strictement respectées, une appréciation d'ensemble permet de conclure qu'une violation manifeste de l'article 123, paragraphe 1, TFUE ne peut être constatée à ce stade."
      }
    ]
  },
  {
    id: "MOD-012",
    title: "Séries longues dette publique Maastricht & comptes APU (1978–2026)",
    cote: "INSEE Comptes nationaux (base 2020) — Insee Première 2106 & Série 2830301",
    depot: "INSEE / comptespublics.fr",
    date: "1978–T2 2026",
    period: "transversal",
    nature: "Statistique publique officielle (Maastricht)",
    layer: "trace",
    status: "lu",
    url: "https://www.insee.fr/fr/statistiques/2830301",
    secondaryUrl: "https://www.insee.fr/fr/statistiques/8997691",
    summary:
      "Mesure homogène de la dette des administrations publiques : 21,4 % du PIB en 1978 (74,5 Md€), 21,1 % en 1980, 31,5 % en 1985, 36,5 % en 1990, 57,6 % en 1995, 59,5 % en 2000, 68,2 % en 2008, 97,9 % en 2019, 114,8 % en 2020, 112,6 % en 2024, 115,7 % fin 2025 (3 460,1 Md€) et 119,0 % au T2 2026 (3 595,5 Md€).",
    gap: "Infirme l'idée d'une explosion mécanique dès janvier 1973 : en 1980, sept ans après la loi de 1973, la dette n'est encore qu'à 21,1 % du PIB. Les trois vraies marches d'escalier sont 1981–1996 (+39 pts), 2008–2014 (+28 pts) et 2020–2026 (+21 pts).",
    limits: "Avant 1978, pas de série Maastricht homogène INSEE : les repères 1950–1975 proviennent de la reconstitution France Stratégie / Reinhart-Rogoff (marqués mixte).",
    excerpts: [
      {
        label: "Insee Première n° 2106 (29 mai 2026) & série trimestrielle T2 2026",
        locator: "insee.fr/fr/statistiques/8997691 & 2830301",
        text: "En 2025, le déficit public s'établit à 152,5 Md€ après 169,1 Md€ en 2024, soit 5,1 % du produit intérieur brut, après 5,8 %. […] La dette publique s'établit à 115,7 % du PIB (3 460,1 Md€), après 112,6 % en 2024. À la fin du 2e trimestre 2026, la dette publique de Maastricht représente 119,0 % du PIB (3 595,5 Md€)."
      }
    ]
  },
  {
    id: "MOD-013",
    title: "Charge d'intérêts de la dette publique (1975–2025) & Cour des comptes",
    cote: "Eurostat gov_10a_main / FIPECO (mai 2026) / Cour des comptes RBDE 2025 (avril 2026)",
    depot: "INSEE / Eurostat / Cour des comptes",
    date: "1975–2025",
    period: "transversal",
    nature: "Comptabilité nationale & audit public",
    layer: "trace",
    status: "lu",
    url: "https://www.ccomptes.fr/sites/default/files/2026-04/20260422-synthese-RBDE-2025.pdf",
    secondaryUrl: "https://www.fipeco.fr/fiche/La-charge-dint%C3%A9r%C3%AAts-de-la-dette-publique",
    summary:
      "La charge d'intérêts des APU passe de 0,9 % du PIB en 1975 à un sommet de 3,6–3,8 % en 1996 (taux apparent 6,4 %), puis s'effondre grâce à l'euro et au QE jusqu'à 1,3–1,4 % en 2020 (32,7 Md€, taux apparent 1,25 %), avant de presque doubler entre 2020 et 2025 pour atteindre 64,7 Md€ (2,2 % du PIB, taux d'émission OAT remonté de 1,70 % en 2022 à 3,35 % en 2025).",
    gap: "Casse les deux caricatures : non, l'euro n'a pas fait exploser la charge d'intérêts entre 1999 et 2020 (elle a baissé de moitié en points de PIB) ; mais oui, la sortie du QE et la remontée des taux rendent la charge explosive sur un stock de 3 460 Md€.",
    limits: "La charge d'intérêts consolidée APU (64,7 Md€) diffère de la seule charge budgétaire des titres de l'État (50,88 Md€ en 2025 selon la Cour des comptes).",
    excerpts: [
      {
        label: "Cour des comptes — Synthèse Le budget de l'État en 2025 (avril 2026)",
        locator: "RBDE 2025, avril 2026",
        text: "L'encours de la dette de l'État a atteint un pic inédit de 2 737 Md€ en fin d'année 2025. Le taux moyen d'émission des OAT, en moyenne à 1,70 % en 2022, s'est élevé en moyenne à 3,35 % en 2025. […] En incluant les titres à court terme, les intérêts versés sur les titres augmentent de 46,45 Md€ en 2024 à 50,88 Md€ en 2025."
      }
    ]
  },
  {
    id: "MOD-014",
    title: "Détention de la dette négociable de l'État (non-résidents & résidents, 2022–2025)",
    cote: "AFT Rapport d'activité 2024 + Bulletins mensuels n° 425 (oct. 2025) & n° 428 (janv. 2026)",
    depot: "Agence France Trésor / Banque de France",
    date: "2022–2025",
    period: "1999-2025",
    nature: "Statistiques officielles d'encours et de porteurs",
    layer: "trace",
    status: "lu",
    url: "https://www.aft.gouv.fr/files/medias-aft/7_Publications/7.2_BM/425_Bulletin%20mensuel%20octobre%202025.pdf",
    secondaryUrl: "https://www.aft.gouv.fr/files/medias-aft/7_Publications/7.3_RA/RA%202025/Rapport%20activit%C3%A9%20AFT%202024.pdf",
    summary:
      "Au 31 décembre 2025, l'encours de dette négociable de l'État atteint 2 737 Md€ (2 602 Md€ fin 2024 ; durée de vie moyenne ~8,5 ans). La part détenue par les non-résidents remonte avec le retrait progressif de la BCE : 49,1 % mi-2022 → 50,1 % fin 2022 → 54,6 % fin 2024 → 55,1–55,4 % en 2025 (et 80,8 % sur les bons à court terme BTF).",
    gap: "Démontre l'effet direct du Quantitative Tightening : à mesure que la Banque de France cesse de réinvestir ses OAT arrivant à échéance, la dépendance aux investisseurs non-résidents remonte au-delà de 55 %.",
    limits: "Dans la nomenclature AFT/BdF au T2 2025, les avoirs de l'Eurosystème sont inclus dans la catégorie « Autres (français) » (23,1 %) aux côtés d'autres résidents non bancaires.",
    excerpts: [
      {
        label: "Bulletin mensuel AFT n° 425 (octobre 2025) — Structure de détention T2 2025",
        locator: "BM AFT n° 425 (source Banque de France)",
        text: "Détention des titres de la dette négociable de l'État (2e trimestre 2025, en valeur de marché) : Non-résidents 55,4 % · Autres (français, incluant Eurosystème) 23,1 % · Établissements de crédit français 10,3 % · Compagnies d'assurance françaises 9,8 % · OPCVM français 1,7 %. Sur les BTF (court terme) : 82,5 % non-résidents (80,8 % au T3 2025)."
      }
    ]
  },
  {
    id: "MOD-015",
    title: "Achats cumulés PSPP & PEPP sur le secteur public français (BCE, 2015–2026)",
    cote: "BCE PSPP_breakdown_history.csv & PEPP_public_sector_securities_breakdown_history.csv",
    depot: "Banque centrale européenne",
    date: "Mars 2015 – Octobre 2026",
    period: "1999-2025",
    nature: "Séries mensuelles brutes officielles BCE",
    layer: "trace",
    status: "confronte",
    url: "https://www.ecb.europa.eu/mopo/implement/app/html/index.en.html",
    secondaryUrl: "https://www.ecb.europa.eu/mopo/implement/pepp/html/index.en.html",
    summary:
      "Mesure le retour massif du bilan central sur la dette publique française par le marché secondaire : au printemps 2022, les achats nets cumulés atteignent ~830,4 Md€ (528,1 Md€ au titre du PSPP + 302,3 Md€ au titre du PEPP calculés sur la série mensuelle BCE). Avec l'arrêt des réinvestissements (PSPP juil. 2023, PEPP fin 2024), l'encours reflue à 401,2 Md€ (PSPP fin 2025) et 237,5 Md€ (PEPP oct. 2026).",
    gap: "Révèle le paradoxe majeur de l'euro : alors que l'art. 123 TFUE interdit tout financement direct, la BCE a absorbé en sept ans l'équivalent de près d'un tiers de la dette négociable française via le marché secondaire — sans pour autant rendre la souveraineté à l'État français.",
    limits: "Les séries BCE couvrent l'ensemble des émetteurs publics français éligibles (État central, agences publiques, collectivités) en coût d'acquisition net des remboursements.",
    excerpts: [
      {
        label: "Séries officielles BCE — PSPP & PEPP France (pic 2022 → reflux 2025–2026)",
        locator: "ECB APP/PEPP Breakdown History CSV",
        text: "PEPP secteur public France : achats nets 2020 = 122 840 M€ ; 2021 = 158 313 M€ ; janv.–mars 2022 = 21 133 M€ → pic cumulé mars 2022 = 302 286 M€ (302,3 Md€), ramené à 237 484 M€ fin oct. 2026. PSPP France : 516,0 Md€ fin déc. 2021 (528,1 Md€ avril 2022), ramené à 401 150 M€ fin déc. 2025 et 359 487 M€ fin oct. 2026."
      }
    ]
  },
  {
    id: "MOD-016",
    title: "Bilan long terme de la Banque de France (1949–2025) — Bulletin BdF n° 234 & Rapports",
    cote: "Bulletin de la Banque de France n° 234 (2021) + Situations mensuelles 2020–2025",
    depot: "Banque de France",
    date: "1949–2025",
    period: "transversal",
    nature: "Série statistique officielle & bilans comptables",
    layer: "trace",
    status: "lu",
    url: "https://www.banque-france.fr/system/files/2023-01/bdf_234-2_monnaie_contreparties.pdf",
    secondaryUrl: "https://www.banque-france.fr/fr/statistiques/monnaie/situation-mensuelle-monetaire-de-la-banque-de-france-2024-12",
    summary:
      "Sur les 57 années 1949–2006 (qui incluent tout le Circuit du Trésor), le bilan de la Banque de France ne représente en moyenne que 13,2 % du PIB. Il double à 27,6 % en 2007–2014, bondit à 68,2 % en juin 2020, culmine à 2 042,8 Md€ fin 2021 (situation mensuelle), puis redescend à 1 884 Md€ (2022), 1 597 Md€ (2023), 1 516 Md€ (2024) et 1 521 Md€ (2025).",
    gap: "Renverse le cliché d'un Circuit du Trésor « inflationniste à bilan obèse » face à une BCE « frugale » : en proportion du PIB, le bilan central sous QE européen a été cinq fois plus massif que sous le Circuit du Trésor !",
    limits: "La situation mensuelle monétaire (2 042,8 Md€ fin 2021 ; 1 889,4 Md€ fin 2022) présente un écart technique de ~2–5 Md€ (pièces et écritures d'arrêté) par rapport au bilan comptable annuel certifié.",
    excerpts: [
      {
        label: "Bulletin de la Banque de France n° 234 — Poids du bilan depuis 1949",
        locator: "Graphique G6 & texte, p. 11",
        text: "Apprécié par rapport à la taille de l'économie, l'accroissement du bilan de la Banque de France est intervenu par paliers de plus en plus courts ; le bilan représente aujourd'hui 68,2 % du PIB [juin 2020], contre 13,2 % en moyenne sur une très longue période allant de 1949 à 2006 [et 27,6 % sur 2007–2014]."
      }
    ]
  },
  {
    id: "MOD-017",
    title: "Pertes record 2023–2024 & apurement par l'or en 2025 — Comptes annuels BdF",
    cote: "Rapport annuel 2024 + Comprendre les comptes 2025 (mars 2026) + Key Figures 2025",
    depot: "Banque de France",
    date: "2015–2025 (publié mars–mai 2026)",
    period: "1999-2025",
    nature: "États financiers annuels & présentation officielle",
    layer: "trace",
    status: "confronte",
    url: "https://www.banque-france.fr/system/files/2026-03/Comprendre-les-comptes-2025.pdf",
    secondaryUrl: "https://www.banque-france.fr/system/files/2025-03/Presentation-du-Rapport-annuel-2024.pdf",
    summary:
      "Sur 2015–2025, la Banque de France a reversé 36,8 Md€ à l'État (dividendes, IS, retraites). Mais la hausse des taux BCE plonge ses revenus monétaires à -14,9 Md€ (2023) et -15,3 Md€ (2024) : résultat ordinaire -12,4 Md€ en 2023 (0 net après reprise FRG), puis -17,9 Md€ en 2024 (-7,7 Md€ net après reprise FRG de 10,1 Md€, dividende 0 €). En 2025, malgré un revenu monétaire encore négatif (-5,2 Md€), une reprise de 9,7 Md€ de la RRRODE et la mise aux normes du stock d'or dégagent +8,1 Md€ net. Situation nette fin 2025 = 283 Md€ dont 257 Md€ de plus-values latentes sur l'or.",
    gap: "La communication officielle présente ces pertes comme le « corollaire du succès » anti-inflationniste ; les comptes montrent surtout un transfert massif d'intérêts vers les réserves bancaires, finalement absorbé par les réserves d'or héritées de l'histoire.",
    limits: "Le document « Comprendre les comptes 2025 » rappelle explicitement qu'il relève de l'analyse pédagogique et non de la certification directe des commissaires aux comptes (qui figure dans le Rapport annuel).",
    excerpts: [
      {
        label: "Présentation du Rapport annuel 2024 (mars 2025) — Le choc 2023–2024",
        locator: "Presentation-du-Rapport-annuel-2024.pdf, p. 2",
        text: "Les revenus monétaires nets sont restés fortement déficitaires en 2024 à un montant comparable à celui de 2023 : -15,3 G€ contre -14,9 G€ en 2023. […] Résultat ordinaire : -17,9 G€ après -12,4 G€ en 2023 […] couvert par une reprise du FRG à hauteur de 10,1 G€, soit un résultat net de -7,7 G€."
      },
      {
        label: "Comprendre les comptes 2025 (mars 2026) & Key Figures 2025 (mai 2026)",
        locator: "Comprendre-les-comptes-2025.pdf & Chiffres_cles_RA2025_EN_0.pdf",
        text: "Le résultat net de la Banque de France pour 2025 s'établit à +8,1 milliards d'euros (contre -7,7 milliards en 2024) : revenu monétaire -5,2 Md€, revenu des avoirs en devises +6,9 Md€, reprise RRRODE +9,7 Md€, impôt sur les bénéfices -1,5 Md€. […] Situation nette fin 2025 : 283 Md€, dont 257 Md€ de plus-values latentes sur les réserves d'or."
      }
    ]
  },
  {
    id: "MOD-018",
    title: "Travaux historiographiques & institutionnels de référence (2005–2018)",
    cote: "Blancheton (GREThA 2015-03 & Vingtième Siècle 2018) ; Lemoine (2011/2016) ; Monnet (2018) ; Cour des comptes (2005)",
    depot: "Cairn / Université de Bordeaux / Mines ParisTech / Cour des comptes",
    date: "2005–2018",
    period: "transversal",
    nature: "Historiographie économique, sociologie politique et rapport public",
    layer: "interpretation",
    status: "confronte",
    url: "https://cahiersdugretha.u-bordeaux.fr/2015/2015-03.pdf",
    secondaryUrl: "https://www.ccomptes.fr/sites/default/files/EzPublish/BanqueDeFrance_0.pdf",
    summary:
      "Croise quatre références majeures : Bertrand Blancheton sur le « mythe de la fin des avances » de 1973 ; Benjamin Lemoine (*L'Ordre de la dette*) sur la mise en marché pilotée par le Trésor (1966–1987) ; Éric Monnet (*Controlling Credit*) sur le fonctionnement du crédit dirigé d'après-guerre ; et le rapport thématique de la Cour des comptes (mars 2005) sur l'indemnisation 1945–1965 et la gouvernance.",
    limits: "Sources secondaires (étage « interprétation ») : utiles pour poser les hypothèses, jamais substituées aux textes primaires.",
    excerpts: [
      {
        label: "Bertrand Blancheton — Cahiers du GREThA n° 2015-03",
        locator: "p. 11–12",
        text: "Une convention de Trésorerie du 17 septembre 1973 fixe ainsi le montant des concours de la Banque à 20,5 milliards de francs dont la moitié à titre gratuit […] La loi de 1973 préserve très clairement la possibilité pour l'État de se financer auprès de la Banque de France."
      }
    ]
  }
]

export const getModernSourceById = (id: string): SourcePiece | undefined =>
  MODERN_SOURCES.find((s) => s.id === id)

export const MODERN_TIMELINE: ReadonlyArray<ModernTimelineNode> = [
  {
    year: "1945",
    regime: "circuit",
    regimeLabel: "Circuit du Trésor",
    title: "Nationalisation & CNC",
    metric: "100 % État (1er janv. 1946)",
    summary:
      "La loi du 2 décembre 1945 transfère le capital à l'État (indemnisation en 4 obligations 3 % sur 20 ans) et place le crédit sous la tutelle du Conseil national du crédit.",
    keyShift: "Fin de 145 ans d'actionnariat privé ; naissance du crédit administré.",
    sourceIds: ["MOD-001", "MOD-002"]
  },
  {
    year: "1948",
    regime: "circuit",
    regimeLabel: "Circuit du Trésor",
    title: "Planchers de bons du Trésor",
    metric: "25 % des dépôts bancaires",
    summary:
      "Les banques doivent immobiliser 25 % de leurs dépôts en bons du Trésor en compte courant. Avec la CDC et les CCP, l'État boucle son propre circuit de financement.",
    keyShift: "Financement captif + outil anti-inflationniste — mais déjà 2e dévaluation en 3 ans.",
    sourceIds: ["MOD-003"]
  },
  {
    year: "1958",
    regime: "circuit",
    regimeLabel: "Circuit du Trésor",
    title: "Plan Pinay-Rueff & Nouveau Franc",
    metric: "Dévaluation -15 % · 1 NF = 100 AF",
    summary:
      "Après la crise de devises de 1957–1958, de Gaulle, Pinay et Rueff assainissent le franc, dévaluent et créent le nouveau franc pour entrer dans le Marché commun.",
    keyShift: "Preuve que le Circuit du Trésor n'abolit pas la contrainte extérieure.",
    sourceIds: ["MOD-003", "MOD-018"]
  },
  {
    year: "1967",
    regime: "circuit",
    regimeLabel: "Circuit du Trésor",
    title: "Réformes Debré-Haberer",
    metric: "Fin des planchers de bons",
    summary:
      "Michel Debré et Jean-Yves Haberer suppriment définitivement les planchers de bons du Trésor et les remplacent par des réserves obligatoires.",
    keyShift: "Premier coup d'arrêt au financement administré — 6 ans avant 1973.",
    sourceIds: ["MOD-003", "MOD-018"]
  },
  {
    year: "1973",
    regime: "marche",
    regimeLabel: "Mythe & Marchéisation",
    title: "Loi du 3 janv. & Convention de sept.",
    metric: "20,5 Md F maintenus (10,5 gratuits)",
    summary:
      "L'art. 25 interdit au Trésor l'escompte direct, mais l'art. 19 et la convention du 17 sept. 1973 maintiennent 20,5 Md F de concours directs (dont 10,5 Md F à taux zéro).",
    keyShift: "Le mythe viral de 1973 ne résiste pas à la lecture verbatim des art. 19 et 25.",
    sourceIds: ["MOD-004", "MOD-005"]
  },
  {
    year: "1983",
    regime: "marche",
    regimeLabel: "Mythe & Marchéisation",
    title: "Tournant de la rigueur (21 mars)",
    metric: "3e dévaluation (-8 % vs DM)",
    summary:
      "Après 3 dévaluations en 18 mois (oct. 1981, juin 1982, mars 1983), Mitterrand choisit le maintien dans le SME et la « désinflation compétitive » (franc fort).",
    keyShift: "Abandon politique de la souveraineté monétaire autonome avant même Maastricht.",
    sourceIds: ["MOD-012", "MOD-018"]
  },
  {
    year: "1985–87",
    regime: "marche",
    regimeLabel: "Mythe & Marchéisation",
    title: "Big Bang Bérégovoy (OAT · MATIF · SVT)",
    metric: "Fin encadrement crédit (1987)",
    summary:
      "Après la loi bancaire (1984), le Trésor crée les OAT (1985), le MATIF (1986), les SVT (1987), supprime l'encadrement du crédit (1987) et le contrôle des changes (1990).",
    keyShift: "La vraie bascule vers l'ordre de la dette de marché, voulue par Bercy.",
    sourceIds: ["MOD-006", "MOD-018"]
  },
  {
    year: "1992",
    regime: "marche",
    regimeLabel: "Mythe & Marchéisation",
    title: "Traité de Maastricht & Référendum",
    metric: "51,04 % Oui (20 sept. 1992)",
    summary:
      "Les articles 104, 105 et 107 posent l'interdiction du financement monétaire, la priorité à la stabilité des prix et l'indépendance des banques centrales.",
    keyShift: "Cadre juridique du transfert de souveraineté, ratifié de justesse.",
    sourceIds: ["MOD-007", "MOD-010"]
  },
  {
    year: "1993",
    regime: "marche",
    regimeLabel: "Mythe & Marchéisation",
    title: "Censure 93-324 DC & Lois d'indépendance",
    metric: "Art. 3 en vigueur 1er janv. 1994",
    summary:
      "Le 3 août 1993, le Conseil constitutionnel censure l'indépendance au nom des art. 20–21 ; la loi du 31 déc. 1993 la rétablit après entrée en vigueur de Maastricht. L'art. 3 interdit tout crédit au Trésor.",
    keyShift: "Acte juridique daté et incontestable de la rupture de souveraineté.",
    sourceIds: ["MOD-008", "MOD-009"]
  },
  {
    year: "1999",
    regime: "eurosysteme",
    regimeLabel: "Eurosystème & QE",
    title: "Entrée dans l'Euro (Eurosystème)",
    metric: "1 voix au Conseil BCE · Dette 61,2 %",
    summary:
      "La Banque de France devient une banque centrale nationale de l'Eurosystème ; la politique monétaire et le taux directeur basculent à Francfort.",
    keyShift: "Fin de la dévaluation nationale ; baisse durable du taux apparent de la dette.",
    sourceIds: ["MOD-010", "MOD-012", "MOD-013"]
  },
  {
    year: "2015–22",
    regime: "eurosysteme",
    regimeLabel: "Eurosystème & QE",
    title: "QE (PSPP & PEPP) et fronde de Karlsruhe",
    metric: "~830 Md€ rachetés · Bilan 2 043 Md€",
    summary:
      "L'Eurosystème rachète ~830 Md€ de titres publics français sur le marché secondaire ; la charge d'intérêts tombe à 1,3 % du PIB en 2020 malgré le choc Covid.",
    keyShift: "Retour du bilan central sans souveraineté nationale ; bras de fer CJUE vs Karlsruhe (2020).",
    sourceIds: ["MOD-011", "MOD-015", "MOD-016"]
  },
  {
    year: "2023–25",
    regime: "eurosysteme",
    regimeLabel: "Eurosystème & QE",
    title: "Choc des taux, pertes BdF & dette 115,7 %",
    metric: "-7,7 Md€ (2024) → +8,1 Md€ via l'or (2025)",
    summary:
      "La hausse des taux plonge la BdF dans des pertes ordinaires records (-12,4 Md€ en 2023, -17,9 Md€ en 2024), apurées en 2025 par la réserve or/devises. Fin 2025 : dette à 115,7 % PIB (119,0 % T2 2026) et 64,7 Md€ d'intérêts.",
    keyShift: "Fin du parapluie gratuit : 55 % de la dette négociable aux mains des non-résidents.",
    sourceIds: ["MOD-012", "MOD-013", "MOD-014", "MOD-017"]
  }
]

export const MODERN_DEBT_SERIES: ReadonlyArray<ModernDebtPoint> = [
  {
    year: "1950",
    debtPctGdp: 27.4,
    grade: "mixte",
    regime: "circuit",
    event: "Reconstruction financée par le Circuit du Trésor (planchers 25 %), l'aide Marshall et l'inflation d'après-guerre (France Stratégie / Reinhart-Rogoff).",
    sourceIds: ["MOD-003", "MOD-012"]
  },
  {
    year: "1960",
    debtPctGdp: 22.1,
    grade: "mixte",
    regime: "circuit",
    event: "Après le plan Pinay-Rueff (1958) et la création du Nouveau Franc, la dette reflue grâce à la forte croissance nominale.",
    sourceIds: ["MOD-003", "MOD-012"]
  },
  {
    year: "1970",
    debtPctGdp: 15.2,
    grade: "mixte",
    regime: "circuit",
    event: "Point bas historique de la dette après 25 ans de croissance forte et de taux réels faibles ; les planchers de bons ont déjà été supprimés en 1967.",
    sourceIds: ["MOD-003", "MOD-012"]
  },
  {
    year: "1975",
    debtPctGdp: 22.0,
    interestPctGdp: 0.9,
    grade: "mixte",
    regime: "marche",
    event: "Premier budget exécuté en déficit après le 1er choc pétrolier ; la charge d'intérêts ne représente que 0,9 % du PIB (FIPECO).",
    sourceIds: ["MOD-005", "MOD-013"]
  },
  {
    year: "1978",
    debtPctGdp: 21.4,
    debtBnEur: 74.5,
    interestPctGdp: 1.1,
    grade: "primaire_lu",
    regime: "marche",
    event: "Début de la série homogène INSEE Maastricht : cinq ans après la loi de 1973, la dette stagne encore à 21,4 % du PIB.",
    sourceIds: ["MOD-004", "MOD-012"]
  },
  {
    year: "1980",
    debtPctGdp: 21.1,
    debtBnEur: 95.3,
    interestPctGdp: 1.3,
    grade: "primaire_lu",
    regime: "marche",
    event: "Choc des taux réels Volcker aux États-Unis ; la dette française est encore à 21,1 % du PIB avant la bascule des années 1980.",
    sourceIds: ["MOD-012"]
  },
  {
    year: "1983",
    debtPctGdp: 27.4,
    debtBnEur: 178.3,
    interestPctGdp: 2.3,
    grade: "primaire_lu",
    regime: "marche",
    event: "Tournant de la rigueur (21 mars 1983) après trois dévaluations en 18 mois ; Mitterrand choisit le maintien dans le SME.",
    sourceIds: ["MOD-012"]
  },
  {
    year: "1986",
    debtPctGdp: 32.1,
    debtBnEur: 249.3,
    interestPctGdp: 2.7,
    grade: "primaire_lu",
    regime: "marche",
    event: "Plein essor du Big Bang Bérégovoy : création des OAT (1985), ouverture du MATIF (févr. 1986), préparation des SVT (1987).",
    sourceIds: ["MOD-006", "MOD-012"]
  },
  {
    year: "1990",
    debtPctGdp: 36.5,
    debtBnEur: 363.6,
    interestPctGdp: 2.8,
    grade: "primaire_lu",
    regime: "marche",
    event: "Levée complète du contrôle des changes (1er janv. 1990) ; taux d'intérêt réels très élevés dans le sillage de la réunification allemande.",
    sourceIds: ["MOD-006", "MOD-012"]
  },
  {
    year: "1993",
    debtPctGdp: 47.9,
    debtBnEur: 515.4,
    interestPctGdp: 3.3,
    grade: "primaire_lu",
    regime: "marche",
    event: "Récession sévère, crise du SME, censure DC 93-324 (3 août) et lois d'indépendance + interdiction des avances (art. 3) applicables au 1er janv. 1994.",
    sourceIds: ["MOD-008", "MOD-009", "MOD-012"]
  },
  {
    year: "1996",
    debtPctGdp: 60.3,
    debtBnEur: 712.7,
    interestPctGdp: 3.8,
    grade: "primaire_lu",
    regime: "marche",
    event: "Sommet historique de la charge d'intérêts des APU (3,6–3,8 % du PIB, taux apparent 6,4 %) avant la convergence vers l'euro.",
    sourceIds: ["MOD-012", "MOD-013"]
  },
  {
    year: "2000",
    debtPctGdp: 59.5,
    debtBnEur: 827.3,
    interestPctGdp: 2.9,
    grade: "primaire_lu",
    regime: "eurosysteme",
    event: "An II de l'euro : la baisse des taux fait refluer la charge d'intérêts malgré un ratio de dette proche du plafond de 60 %.",
    sourceIds: ["MOD-012", "MOD-013"]
  },
  {
    year: "2008",
    debtPctGdp: 68.2,
    debtBnEur: 1318.6,
    interestPctGdp: 2.8,
    grade: "primaire_lu",
    regime: "eurosysteme",
    event: "Crise financière mondiale : plans de sauvetage bancaire et stabilisateurs automatiques font sauter la dette de 68 % à 82 % en deux ans.",
    sourceIds: ["MOD-012"]
  },
  {
    year: "2012",
    debtPctGdp: 91.7,
    debtBnEur: 1833.8,
    interestPctGdp: 2.6,
    grade: "primaire_lu",
    regime: "eurosysteme",
    event: "Crise de la zone euro ; « Whatever it takes » de Mario Draghi (26 juil. 2012) et programme OMT. Charge d'intérêts = 57,5 Md€.",
    sourceIds: ["MOD-011", "MOD-012", "MOD-013"]
  },
  {
    year: "2015",
    debtPctGdp: 96.9,
    interestPctGdp: 2.0,
    grade: "primaire_lu",
    regime: "eurosysteme",
    event: "Lancement du QE européen (PSPP, mars 2015) : les rachats massifs sur le marché secondaire compriment les taux d'OAT.",
    sourceIds: ["MOD-015", "MOD-012"]
  },
  {
    year: "2019",
    debtPctGdp: 97.9,
    interestPctGdp: 1.5,
    grade: "primaire_lu",
    regime: "eurosysteme",
    event: "Avant le Covid, la dette frôle 98 % du PIB mais la charge d'intérêts est tombée à 1,5 % du PIB grâce aux taux négatifs.",
    sourceIds: ["MOD-012", "MOD-013"]
  },
  {
    year: "2020",
    debtPctGdp: 114.8,
    interestPctGdp: 1.4,
    grade: "primaire_lu",
    regime: "eurosysteme",
    event: "Choc Covid + « quoi qu'il en coûte » + lancement du PEPP (122,8 Md€ achetés en 2020 sur la France). Point bas historique des intérêts : 1,3–1,4 % du PIB (32,7 Md€).",
    sourceIds: ["MOD-012", "MOD-013", "MOD-015"]
  },
  {
    year: "2023",
    debtPctGdp: 109.5,
    debtBnEur: 3103.2,
    interestPctGdp: 1.8,
    grade: "primaire_lu",
    regime: "eurosysteme",
    event: "Remontée brutale des taux BCE jusqu'à 4 % ; arrêt des réinvestissements PSPP ; 1re perte ordinaire massive de la BdF (-12,4 Md€).",
    sourceIds: ["MOD-012", "MOD-017"]
  },
  {
    year: "2024",
    debtPctGdp: 112.6,
    debtBnEur: 3306.1,
    interestPctGdp: 2.0,
    grade: "primaire_lu",
    regime: "eurosysteme",
    event: "Déficit public à 5,8 % du PIB ; perte nette historique de la Banque de France (-7,7 Md€) ; arrêt complet des réinvestissements PEPP fin 2024.",
    sourceIds: ["MOD-012", "MOD-017"]
  },
  {
    year: "2025",
    debtPctGdp: 115.7,
    debtBnEur: 3460.1,
    interestPctGdp: 2.2,
    grade: "primaire_lu",
    regime: "eurosysteme",
    event: "Dette à 3 460,1 Md€ (115,7 % PIB) ; charge d'intérêts remontée à 64,7 Md€ (2,2 % PIB) ; 55 % de la dette négociable détenue par les non-résidents. (T2 2026 : 119,0 % / 3 595,5 Md€).",
    sourceIds: ["MOD-012", "MOD-013", "MOD-014"]
  }
]

export const DEVALUATIONS_1945_1983: ReadonlyArray<DevaluationRow> = [
  {
    date: "26 déc. 1945",
    name: "Franc Pleven (Bretton Woods)",
    rate: "-58 % à -60 %",
    parityNote: "1 $ = 119,11 F (contre 50 F arbitraire à la Libération)",
    context: "Ratification de Bretton Woods et création du franc CFA pour aligner le franc sur les réalités d'après-guerre.",
    sourceIds: ["MOD-001"]
  },
  {
    date: "26 janv. 1948",
    name: "Franc Mayer",
    rate: "-44,4 %",
    parityNote: "1 $ = 214,39 F",
    context: "Inflation galopante de la reconstruction ; instauration des planchers de bons du Trésor (25 %) quelques mois plus tard.",
    sourceIds: ["MOD-003"]
  },
  {
    date: "20 sept. 1949",
    name: "Franc Queuille",
    rate: "-22,2 %",
    parityNote: "1 $ = 350 F (après ajustement d'avril 1949)",
    context: "Alignement dans le sillage de la dévaluation de la livre sterling (-30,5 %).",
    sourceIds: ["MOD-003"]
  },
  {
    date: "11 août 1957",
    name: "Opération 20 % (Félix Gaillard)",
    rate: "-16,7 %",
    parityNote: "1 $ = 420 F",
    context: "Hémorragie de devises aggravée par la guerre d'Algérie et la surchauffe intérieure.",
    sourceIds: ["MOD-003"]
  },
  {
    date: "27 déc. 1958",
    name: "Plan Pinay-Rueff & Nouveau Franc",
    rate: "-15,0 % / -17,5 %",
    parityNote: "1 $ = 493,70 AF → 4,94 NF (1 NF = 100 AF)",
    context: "Assainissement financier et ouverture au Marché commun ; stabilité nominale tenue 10 ans.",
    sourceIds: ["MOD-003"]
  },
  {
    date: "9 août 1969",
    name: "Dévaluation Pompidou / Giscard",
    rate: "-11,1 %",
    parityNote: "Suivie d'une réévaluation du DM (+8,5 %) en oct. 1969",
    context: "Contrecoup salarial et cambiste de Mai 68 après le départ du général de Gaulle.",
    sourceIds: ["MOD-018"]
  },
  {
    date: "1981–1983 (3 actes)",
    name: "Les 3 dévaluations Mitterrand (SME)",
    rate: "-3 % · -5,75 % · -8 % vs DM",
    parityNote: "4 oct. 1981 · 12 juin 1982 · 21 mars 1983",
    context: "Impasse de la relance en solo ; le 21 mars 1983, choix du maintien dans le SME et du « tournant de la rigueur ».",
    sourceIds: ["MOD-012", "MOD-018"]
  }
]

export const LAW_1973_COMPARISON: ReadonlyArray<Law1973ComparisonRow> = [
  {
    claim: "« L'article 25 de la loi du 3 janvier 1973 a interdit à l'État d'emprunter à la Banque de France. »",
    textQuote: "Art. 19 : « Les conditions dans lesquelles l'État peut obtenir de la Banque des avances et des prêts sont fixées par des conventions […] approuvées par le Parlement. »",
    articleRef: "Loi n° 73-7, art. 19 vs art. 25",
    verdict: "refute",
    gap: "L'article 25 exclut seulement le Trésor comme « présentateur de ses propres effets à l'escompte » (règle déjà pratiquée depuis 1936). Les avances directes restent pleinement légales via l'article 19.",
    sourceIds: ["MOD-004"]
  },
  {
    claim: "« Après 1973, l'État ne dispose plus d'aucune avance gratuite de la Banque de France. »",
    textQuote: "Convention 17 sept. 1973, art. 2 : « Concours maximum de 20,5 milliards de francs. Dans la limite de 10,5 milliards de francs, ces concours ne sont pas rémunérés. »",
    articleRef: "Loi n° 73-1121 / Rapport Sénat n° 90",
    verdict: "refute",
    gap: "Huit mois après la loi de janvier, Giscard et Wormser consolident 20,5 Md F de concours dont 10,5 Md F à taux zéro, ajustés automatiquement sur le FSC (laissant ~36 Md F à apurer en 1993).",
    sourceIds: ["MOD-005"]
  },
  {
    claim: "« La loi de 1973 a interdit à la Banque de France d'acheter des titres de dette de l'État. »",
    textQuote: "Art. 24 : « La Banque de France peut escompter, acquérir, vendre ou prendre en gage des créances sur l'État, les entreprises et les particuliers… »",
    articleRef: "Loi n° 73-7, art. 24",
    verdict: "refute",
    gap: "L'article 24 autorise expressément la Banque à acquérir et escompter des titres publics présentés par les banques pour conduire sa politique monétaire.",
    sourceIds: ["MOD-004"]
  },
  {
    claim: "« L'interdiction légale des avances au Trésor et l'indépendance datent de 1992–1994, pas de 1973. »",
    textQuote: "Loi n° 93-980, art. 3 (en vigueur 1er janv. 1994) : « Il est interdit à la Banque de France d'autoriser des découverts ou d'accorder tout autre type de crédit au Trésor public… »",
    articleRef: "Maastricht art. 104 · DC 93-324 · Loi 4 août & 31 déc. 1993",
    verdict: "confirme",
    gap: "Confirmé sur texte verbatim : la loi du 4 août 1993 abroge celle de 1973 (art. 35) et interdit tout crédit direct au 1er janvier 1994 ; la loi du 31 décembre 1993 rétablit l'indépendance après la censure du 3 août.",
    sourceIds: ["MOD-008", "MOD-009", "MOD-010"]
  }
]

export const BDF_RESULTS_SERIES: ReadonlyArray<BdfResultPoint> = [
  {
    year: "2021",
    balanceSheetBn: 2042.8,
    ordinaryResultBn: 6.4,
    netResultBn: 4.0,
    note: "Pic absolu du bilan de la Banque de France (2 042,8 Md€ en situation mensuelle) au sommet du QE/PEPP et des TLTRO III. Revenus monétaires largement positifs et dividendes versés à l'État (31,8 Md€ d'IS + dividendes cumulés sur 2015–2022).",
    sourceIds: ["MOD-016", "MOD-017"]
  },
  {
    year: "2022",
    balanceSheetBn: 1883.9,
    ordinaryResultBn: 4.5,
    netResultBn: 0.0,
    note: "Fin des achats nets PSPP/PEPP (mars–juin) et début du relèvement des taux BCE. La Banque dote massivement son Fonds pour risques généraux (FRG) en anticipation du choc de taux.",
    sourceIds: ["MOD-016", "MOD-017"]
  },
  {
    year: "2023",
    balanceSheetBn: 1597.0,
    monetaryIncomeBn: -14.9,
    ordinaryResultBn: -12.4,
    netResultBn: 0.0,
    stateTransferBn: 0.0,
    note: "Taux de dépôt BCE porté à 4,00 % : la rémunération des réserves bancaires dépasse largement le rendement des OAT acquises pendant le QE. Perte ordinaire de -12,446 Md€, absorbée intégralement par reprise du FRG → 0 € de dividende à l'État.",
    sourceIds: ["MOD-016", "MOD-017"]
  },
  {
    year: "2024",
    balanceSheetBn: 1515.7,
    monetaryIncomeBn: -15.3,
    ordinaryResultBn: -17.9,
    netResultBn: -7.7,
    stateTransferBn: 0.0,
    note: "Revenu monétaire net de -15,3 Md€ et résultat ordinaire de -17,855 Md€. Après épuisement du FRG disponible (+10,119 Md€), perte nette historique de -7,734 Md€ mise en report à nouveau négatif ; 0 € d'IS et 0 € de dividende.",
    sourceIds: ["MOD-016", "MOD-017"]
  },
  {
    year: "2025",
    balanceSheetBn: 1521.0,
    monetaryIncomeBn: -5.2,
    ordinaryResultBn: 0.0,
    netResultBn: 8.1,
    stateTransferBn: 1.5,
    note: "Le revenu monétaire reste négatif (-5,2 Md€), mais la mise aux normes techniques du stock d'or (+6,9 Md€ de revenus devises/or) et une reprise de +9,7 Md€ sur la RRRODE dégagent +8,1 Md€ net (après 1,5 Md€ d'IS), apurant la perte de 2024. Situation nette fin 2025 = 283 Md€ dont 257 Md€ de plus-values latentes sur l'or.",
    sourceIds: ["MOD-016", "MOD-017"]
  }
]

export const DEBT_HOLDERS_2025: ReadonlyArray<HolderSlice> = [
  {
    id: "non_residents",
    label: "Investisseurs non-résidents",
    pct: 55.4,
    color: "#e55342",
    note: "Banques centrales étrangères, fonds souverains, gestionnaires d'actifs et banques hors France (T2 2025 AFT/BdF ; 55,1 % au T3 2025 ; 80,8 % sur les BTF court terme)."
  },
  {
    id: "autres_fr",
    label: "Autres résidents français (incl. Eurosystème)",
    pct: 23.1,
    color: "#dca84f",
    note: "Inclut les OAT détenues par la Banque de France / Eurosystème au titre du PSPP et du PEPP, en reflux progressif depuis l'arrêt des réinvestissements."
  },
  {
    id: "banques_fr",
    label: "Établissements de crédit français",
    pct: 10.3,
    color: "#5ea0ea",
    note: "Banques commerciales résidentes (notamment SVT intervenant sur les adjudications et la tenue de marché)."
  },
  {
    id: "assurances_fr",
    label: "Compagnies d'assurance françaises",
    pct: 9.8,
    color: "#3dbb82",
    note: "Fonds en euros de l'assurance-vie, socle domestique de détention à long terme."
  },
  {
    id: "opcvm_fr",
    label: "OPCVM français",
    pct: 1.7,
    color: "#8490a3",
    note: "Fonds monétaires et obligataires résidents."
  }
]

export const MODERN_SCHOOLS: ReadonlyArray<ModernSchoolTest> = [
  {
    id: "sc_1973",
    school: "Récit souverainiste populaire (« loi Pompidou-Giscard de 1973 »)",
    authors: "Étienne Chouard, discours militants et politiques récurrents (depuis ~2008)",
    thesis:
      "La loi du 3 janvier 1973 (art. 25) aurait confisqué le droit de l'État à emprunter sans intérêt à la Banque de France pour enrichir les banques privées et provoquer l'explosion de la dette.",
    layer: "interpretation",
    verdict: "refute",
    verdictLabel: "Réfuté sur 1973 · Validé sur 1993–94",
    confirmedPart:
      "L'intuition de fond — l'existence d'une rupture juridique interdisant le financement monétaire direct et transférant la souveraineté monétaire — est réelle, mais déplacée de vingt ans.",
    blindSpot:
      "Omet l'article 19 et l'article 24 de la loi de 1973 ainsi que la convention du 17 septembre 1973 (20,5 Md F dont 10,5 Md F gratuits). Ignore que la dette était encore à 21,1 % du PIB en 1980 et confond la réforme Bérégovoy (1985–87) puis Maastricht/1993 avec 1973.",
    sourceIds: ["MOD-004", "MOD-005", "MOD-008", "MOD-009", "MOD-012"]
  },
  {
    id: "sc_officiel",
    school: "Mémoire institutionnelle & orthodoxie néo-institutionnelle",
    authors: "Banque de France, BCE, Rapport Delors (1989), Kydland & Prescott (1977), Rogoff (1985)",
    thesis:
      "L'indépendance de la banque centrale (1993) et l'art. 123 TFUE protègent la société de l'inflation, ancrent la crédibilité de la monnaie et rendent la politique monétaire techniquement neutre ; les pertes 2023–2024 sont le « corollaire du succès ».",
    layer: "memoire",
    verdict: "tronque",
    verdictLabel: "Confirmé sur les taux 1999–2021 · Tronqué sur le pouvoir",
    confirmedPart:
      "L'ancrage anti-inflationniste et la crédibilité de l'euro ont effectivement fait chuter le taux apparent de la dette française de 6,4 % (1996) à 1,25 % (2020), économisant des centaines de milliards d'intérêts.",
    blindSpot:
      "Efface la portée politique tranchée par le Conseil constitutionnel lui-même (93-324 DC), l'asymétrie entre interdiction faite aux États et rémunération des réserves bancaires (coûtant -30,2 Md€ de revenu monétaire cumulé en 2023–2024), et le caractère discrétionnaire du parapluie BCE en crise (Grèce 2015, OMT).",
    sourceIds: ["MOD-008", "MOD-010", "MOD-011", "MOD-013", "MOD-017"]
  },
  {
    id: "sc_lemoine",
    school: "Socio-histoire de la dette publique",
    authors: "Benjamin Lemoine (L'Ordre de la dette, 2016), Laure Quennouëlle-Corre",
    thesis:
      "Le passage du financement administré à la dette de marché n'a été imposé ni en 1973 ni uniquement de l'extérieur : il a été conçu et exécuté par la Direction du Trésor française (1966–1968 puis 1984–1987) pour rendre la dette liquide et internationale.",
    layer: "interpretation",
    verdict: "confirme",
    verdictLabel: "Confirmé sur pièces",
    confirmedPart:
      "La chronologie législative et réglementaire (suppression des planchers en 1967, loi bancaire 1984, OAT 1985, MATIF 1986, SVT 1987, témoignages directs d'acteurs du Trésor) valide pleinement le rôle moteur de Bercy.",
    blindSpot:
      "Tend parfois à minorer la contrainte extérieure qui pesait déjà sur le Circuit avant 1983 (6 dévaluations 1945–1969, 3 dévaluations 1981–1983) et qui limitait l'autonomie réelle du modèle administré dans une économie ouverte.",
    sourceIds: ["MOD-003", "MOD-006", "MOD-014", "MOD-018"]
  },
  {
    id: "sc_monnet",
    school: "Histoire monétaire archivistique",
    authors: "Éric Monnet (Controlling Credit, 2018), Olivier Feiertag, Bertrand Blancheton, Patrice Baubeau",
    thesis:
      "Entre 1945 et 1973, la Banque de France nationalisée n'était ni une simple planche à billets ni un organe docile : elle pilotait un crédit dirigé anti-inflationniste (CNC) tout en conservant une autonomie de friction face au Trésor.",
    layer: "interpretation",
    verdict: "confirme",
    verdictLabel: "Confirmé sur pièces",
    confirmedPart:
      "Confirmé par la taille modeste du bilan BdF de 1949 à 2006 (13,2 % du PIB en moyenne vs 68 % en 2020), par le mécanisme des planchers (gel de liquidités), et par la démonstration textuelle de Blancheton sur la loi et la convention de 1973.",
    blindSpot:
      "En insistant sur les continuités techniques de long terme, cette approche peut sous-estimer la rupture politique vécue après 1993–1999 (disparition complète de l'arme de change et transfert à une instance supranationale).",
    sourceIds: ["MOD-002", "MOD-003", "MOD-005", "MOD-016", "MOD-018"]
  },
  {
    id: "sc_critique",
    school: "Économie politique critique & institutionnaliste",
    authors: "Michel Aglietta, André Orléan, Frédéric Lordon, Thomas Piketty",
    thesis:
      "L'euro a créé une « monnaie orpheline » séparée de tout souverain budgétaire : le QE a contourné de fait l'art. 123 TFUE pour éviter l'éclatement de la zone, mais en confiant un pouvoir quasi souverain à des banquiers centraux non élus.",
    layer: "interpretation",
    verdict: "confirme",
    verdictLabel: "Confirmé sur la tension structurelle",
    confirmedPart:
      "Parfaitement attesté par le conflit ouvert entre la CJUE (Weiss 2018) et Karlsruhe (5 mai 2020), par l'ampleur des rachats PSPP/PEPP (~830 Md€ sur la France), et par la remontée immédiate de la dépendance non-résidente (55 %) dès que le QT s'enclenche.",
    blindSpot:
      "Sous-estime parfois le coût macroéconomique d'une sortie de l'euro ou d'un retour à la monétisation directe dans un pays en déficit commercial structurel et endetté à 115,7 % du PIB.",
    sourceIds: ["MOD-010", "MOD-011", "MOD-014", "MOD-015", "MOD-017"]
  }
]

export const MODERN_VERDICT_POINTS: ReadonlyArray<VerdictPoint> = [
  {
    id: "mv1",
    title: "1. La loi du 3 janvier 1973 est un mythe juridique",
    statement:
      "L'art. 25 n'interdit pas les avances à l'État : l'art. 19 les maintient explicitement et la convention du 17 septembre 1973 conserve 20,5 Md F de concours directs dont 10,5 Md F gratuits.",
    detail:
      "Cinq à sept ans après la loi de 1973, la dette publique française stagne encore à 21,1–21,4 % du PIB (1978–1980). L'interdiction légale absolue n'arrive que vingt ans plus tard, au 1er janvier 1994 (loi n° 93-980, art. 3).",
    sourceIds: ["MOD-004", "MOD-005", "MOD-009", "MOD-012"]
  },
  {
    id: "mv2",
    title: "2. La vraie bascule financière vient du Trésor lui-même (1967, puis 1984–1987)",
    statement:
      "Le Circuit du Trésor reposait sur la répression financière (planchers 25 %, correspondants captifs) au prix de 6 dévaluations (1945–1969) puis 3 autres (1981–1983). C'est Bercy (Debré 1967, puis Bérégovoy 1984–1986) qui a démonté le circuit pour créer la dette de marché (OAT, MATIF, SVT).",
    detail:
      "La mise en marché visait à financer des déficits croissants en attirant les capitaux mondiaux et en réduisant la prime de risque ; en contrepartie, l'État s'est exposé en permanence aux spreads de marché.",
    sourceIds: ["MOD-003", "MOD-006", "MOD-018"]
  },
  {
    id: "mv3",
    title: "3. La dépossession de souveraineté a une preuve constitutionnelle datée : le 3 août 1993",
    statement:
      "Dans sa décision 93-324 DC, le Conseil constitutionnel censure l'indépendance de la Banque de France en jugeant que la politique monétaire appartient au Gouvernement (art. 20–21) et ne peut lui être retirée qu'en vertu de Maastricht (art. 88-2).",
    detail:
      "Une fois Maastricht entré en vigueur le 1er novembre 1993, la loi du 31 décembre 1993 rétablit l'indépendance au 1er janvier 1994, préparant l'intégration dans l'Eurosystème en 1999. Le transfert est donc juridiquement avéré — mais constitutionnellement et référendairement consenti (51,04 %).",
    sourceIds: ["MOD-007", "MOD-008", "MOD-009", "MOD-010"]
  },
  {
    id: "mv4",
    title: "4. Le paradoxe 2015–2025 : retour du bilan central sans souveraineté, et facture des pertes",
    statement:
      "Via le marché secondaire (PSPP + PEPP), l'Eurosystème a racheté jusqu'à ~830 Md€ de dette publique française (bilan BdF à 2 043 Md€ fin 2021, soit ×5 le poids PIB du Circuit du Trésor) — mais sans redonner la clé à l'État.",
    detail:
      "Quand les taux remontent en 2022–2024, la rémunération des réserves bancaires inflige à la Banque de France des pertes ordinaires de -12,4 Md€ (2023) puis -17,9 Md€ (2024 ; -7,7 Md€ net), apurées en 2025 par +9,7 Md€ de reprise sur les réserves d'or/devises. Pendant ce temps, la dette atteint 115,7 % du PIB fin 2025 (119,0 % T2 2026), la charge d'intérêts 64,7 Md€, et la détention non-résidente 55 %.",
    sourceIds: ["MOD-011", "MOD-012", "MOD-013", "MOD-014", "MOD-015", "MOD-016", "MOD-017"]
  }
]

export const MODERN_DOUBTS: ReadonlyArray<DoubtItem> = [
  {
    id: "md1",
    title: "Série annuelle complète des concours BdF au Trésor (1945–1993)",
    explanation:
      "Les jalons décisifs (1945, 1959, convention de sept. 1973 à 20,5 Md F, apurement de ~36 Md F en 1993) sont établis sur pièces, mais nous n'avons pas encore saisi ligne par ligne les 48 bilans annuels imprimés de la Banque entre 1945 et 1993.",
    nextStep: "Dépouiller les comptes rendus annuels imprimés de la Banque de France (1945–1993) et les séries Webstat historiques.",
    sourceIds: ["MOD-002", "MOD-005"]
  },
  {
    id: "md2",
    title: "Homogénéité de la dette publique avant 1978",
    explanation:
      "La série homogène INSEE au sens de Maastricht débute en 1978 (21,4 % du PIB). Les points antérieurs (1950, 1960, 1970, 1975) proviennent du raccord France Stratégie / Reinhart-Rogoff et restent donc qualifiés en « contrôlé / mixte ».",
    nextStep: "Croiser avec les comptes de la dette de l'État dans l'Annuaire statistique rétrospectif de l'INSEE.",
    sourceIds: ["MOD-012"]
  },
  {
    id: "md3",
    title: "Délibérations internes des années 1983–1993 non encore ouvertes en salle",
    explanation:
      "Les fonds du Conseil national du crédit (1427200301) et du Secrétariat général (1180200501) sont localisés aux Archives de la Banque de France, et les comptes rendus du Conseil des gouverneurs BCE restent clos pendant 30 ans.",
    nextStep: "Compléter par les archives CAEF (Savigny-le-Temple, Direction du Trésor série B) pour les coulisses de 1984–1987 et 1992–1993.",
    sourceIds: ["MOD-002", "MOD-018"]
  },
  {
    id: "md4",
    title: "Périmètre BCE (secteur public élargi) vs AFT (dette négociable de l'État)",
    explanation:
      "Les séries CSV BCE (PSPP/PEPP) agrègent État, agences publiques et collectivités en valeur d'acquisition, tandis que l'AFT mesure la seule dette négociable de l'État en valeur de marché (où l'Eurosystème est inclus dans « Autres résidents français », 23,1 %).",
    nextStep: "Maintenir explicitement la distinction de périmètre à chaque citation chiffrée.",
    sourceIds: ["MOD-014", "MOD-015"]
  }
]

export const MODERN_INQUIRY = {
  slug: "banque-de-france-1945-2025",
  title: "Banque de France (1945–2025) : du Circuit du Trésor à l'Eurosystème",
  subtitle:
    "De la nationalisation du 2 décembre 1945 aux pertes record de 2023–2024 et à la dette à 3 460 Md€ : tester sur textes bruts et bilans officiels le récit de la « dépossession de la souveraineté monétaire ».",
  periodLabel: "1945–2025 (3 régimes monétaires)",
  updatedAt: "3 déc. 2026",
  question:
    "La France a-t-elle été « dépossédée de sa souveraineté monétaire » par la loi du 3 janvier 1973, la fin du Circuit du Trésor et l'euro — ou s'agit-il d'un transfert consenti et contradictoire où le Trésor a d'abord démonté le financement administré avant que la BCE ne recrée un bilan géant hors contrôle national ?",
  indicator:
    "Droit positif des avances (1945, 1973, 1993, TFUE 123) · Dette/PIB & charge d'intérêts (1950–2026) · Dévaluations · Rachats PSPP/PEPP · Bilan et résultat comptable BdF (2015–2025)",
  decidabilityRule:
    "Une « dépossession » n'est établie à une date que si la norme retire effectivement un levier existant et si la pratique confirme ce retrait. Sinon, la date invoquée est un mythe ou un raccourci.",
  commensurabilityNote:
    "1945–1973 (Circuit du Trésor, contrôle des changes, planchers de bons, inflation et 6 dévaluations), 1973–1998 (changes flottants, SME, Big Bang Bérégovoy 1984–87, Maastricht/1993) et 1999–2025 (euro sans État fédéral, interdiction du marché primaire mais QE massif sur le marché secondaire) ne mesurent pas la même souveraineté."
} as const
