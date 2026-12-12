import type { RawExcerpt, SourcePiece } from "../framework/types.ts"

export interface MoulinClaim {
  readonly id: string
  readonly claim: string
  readonly piece: string
  readonly whatItSays: string
  readonly gap: string
  readonly verdict: "confirme" | "tronque" | "erreur_factuelle" | "refute"
  readonly verdictLabel?: string
  readonly status: "a_localiser" | "localise" | "lu" | "confronte"
  readonly sourceIds: ReadonlyArray<string>
}

export interface MoulinTimelineItem {
  readonly date: string
  readonly title: string
  readonly detail: string
  readonly sourceIds: ReadonlyArray<string>
}

export interface MoulinArchiveRow {
  readonly archive: string
  readonly cote: string
  readonly what: string
  readonly status: "a_localiser" | "localise" | "lu" | "confronte"
  readonly sourceIds: ReadonlyArray<string>
}

export interface MoulinFactRow {
  readonly question: string
  readonly answer: string
  readonly sourceIds: ReadonlyArray<string>
}

export interface MoulinThesisRow {
  readonly id: string
  readonly title: string
  readonly authors: string
  readonly mechanism: string
  readonly strengths: string
  readonly flaws: string
  readonly verdict: "confirme" | "tronque" | "erreur_factuelle" | "refute"
  readonly verdictLabel: string
  readonly sourceIds: ReadonlyArray<string>
}

export interface MoulinForeignFinding {
  readonly country: string
  readonly period: string
  readonly headline: string
  readonly keyCotes: string
  readonly whatItProves: string
  readonly whatItRefutes: string
  readonly status: "a_localiser" | "localise" | "lu" | "confronte"
  readonly sourceIds: ReadonlyArray<string>
}

export interface MoulinPseudoMysteryEpisode {
  readonly date: string
  readonly media: string
  readonly headline: string
  readonly mechanism: string
  readonly correction: string
  readonly sourceIds: ReadonlyArray<string>
}

const p = (
  id: string,
  title: string,
  cote: string,
  depot: string,
  date: string,
  nature: string,
  layer: SourcePiece["layer"],
  status: SourcePiece["status"],
  url: string,
  summary: string,
  limits: string,
  excerpts: ReadonlyArray<RawExcerpt> = [],
  gap?: string,
  secondaryUrl?: string
): SourcePiece => ({
  id,
  title,
  cote,
  depot,
  date,
  period: "transversal",
  nature,
  layer,
  status,
  url,
  ...(secondaryUrl !== undefined ? { secondaryUrl } : {}),
  summary,
  ...(gap !== undefined ? { gap } : {}),
  limits,
  excerpts
})

export const MOULIN_SOURCES: ReadonlyArray<SourcePiece> = [
  p(
    "MOU-001",
    "CHRD Lyon — Comment Jean Moulin est-il mort ? De l'arrestation de Caluire aux tortures de Klaus Barbie",
    "Fiche thématique du Centre d'histoire de la Résistance et de la Déportation (Lyon)",
    "CHRD Lyon",
    "2026",
    "Synthèse muséographique",
    "interpretation",
    "lu",
    "https://www.chrd.lyon.fr/musee/fiche-thematique/larrestation-de-jean-moulin",
    "Fiche de synthèse sur l'arrestation de Jean Moulin : contexte (Delestraint arrêté le 9 juin 1943), participants, rôle de Bénouville dans la venue de Hardy, rafle, évasion controversée, mort de Moulin.",
    "Synthèse de vulgarisation, sans appareil de notes détaillé ; elle ne tranche ni la responsabilité de Hardy ni la question du complot.",
    [
      {
        label: "Les participants et la présence de Hardy",
        locator: "section « Les participants à la réunion »",
        text: "René Hardy, alias Didot, membre du mouvement Combat, responsable du NAP-Fer, qui coordonnait les sabotages ferroviaires, incité par Pierre Bénouville à participer à la réunion pour défendre les intérêts du mouvement Combat, sans que Jean Moulin ne soit au courant de sa présence."
      },
      {
        label: "La mort de Moulin",
        locator: "section « La mort de Jean Moulin »",
        text: "À partir du 24 juin, Jean Moulin subit à son tour pendant plusieurs jours les coups et les tortures du chef de la Gestapo, Klaus Barbie. Il décède sans doute le 8 juillet, après d'autres interrogatoires subis dans la banlieue parisienne, dans un train qui l'emmène en Allemagne."
      }
    ]
  ),
  p(
    "MOU-002",
    "Jean-Pierre Azéma & Dominique Veillon — Le point sur Caluire (1994)",
    "Bulletins de l'Institut d'histoire du temps présent, n° 27, juin 1994, pp. 127-144",
    "Persée",
    "1994-06",
    "Article historique",
    "interpretation",
    "lu",
    "https://www.persee.fr/doc/ihtp_0769-4504_1994_num_27_1_2287",
    "Mise au point sur Caluire : les auteurs ont consulté les dossiers des deux procès Hardy aux Archives nationales et au Centre des archives du Tribunal militaire permanent du Blanc, ainsi que les archives américaines, britanniques et allemandes. Ils concluent que l'affaire Hardy est une « affaire parasite » et que les archives consultées ne contiennent « rien de ce qui concerne directement René Hardy ».",
    "Article de 1994, antérieur à Gelin (2013) ; il documente l'état des archives et la difficulté de l'enquête, pas la culpabilité de Hardy.",
    [
      {
        label: "L'état des archives",
        locator: "p. 127",
        text: "Si cette quête d'éléments nouveaux n'a pas été aussi fructueuse que nous l'escomptions, du moins savons nous que rien de ce qui concerne directement René Hardy ne se trouve dans ce qui est consultable dans les centres précités."
      },
      {
        label: "Les archives consultées",
        locator: "p. 127",
        text: "Nous avons pu prendre connaissance aux Archives nationales et au centre des Archives du Tribunal militaire permanent, situé au Blanc, des dossiers d'instruction des deux procès Hardy. D'autres recherches ont été menées aux National Archives à Washington, au Public Record Office à Londres et en Allemagne tant aux Bundesarchiv de Coblence, et aux Politisches Archiv des Auswärtigen Amtes de Bonn (notamment dans les « papiers Schleier »)…"
      }
    ]
  ),
  p(
    "MOU-003",
    "Rapport Flora — rapport final de l'enquête du Sipo-SD de Marseille sur l'affaire « Flora »",
    "Archives départementales des Bouches-du-Rhône, 56 W 14",
    "AD Bouches-du-Rhône",
    "1943-07-19",
    "Rapport de police allemand",
    "trace",
    "localise",
    "https://fr.wikipedia.org/wiki/Rapport_Flora",
    "Rapport final du Sipo-SD de Marseille sur l'affaire Flora : 241 noms, 122 arrestations, 78 transferts à Fresnes. Il désigne Hardy comme « contre-agent » du Sipo-SD de Lyon, qui a permis l'arrestation de Moulin et de cinq chefs des MU « lors de la réunion du 25 juin 1943 » — une erreur de date, la réunion ayant eu lieu le 21.",
    "Document allemand, rédigé à usage interne, avec des erreurs de date, de noms et de chronologie. Il désigne Hardy, pas les chefs de Combat ; il ne prouve pas un accord politique. L'original n'a pas été lu dans cette session.",
    [
      {
        label: "Le passage sur Hardy",
        locator: "liste des agents, n° 106",
        text: "n° 106 Didot (pseudonyme). Chef national de la section sabotage de MU, qui permit ensuite en tant que contre-agent du EK de Lyon de faire arrêter à Lyon lors de la réunion du 25 juin 1943 : n° 54 Moulin, Jean (alias Max, alias Régis), délégué personnel de De Gaulle, président du Comité directeur des MU, ainsi que cinq chefs des MU."
      }
    ],
    "Le rapport dit « 25 juin » au lieu du 21 juin ; il ne dit pas qui, des chefs de Combat, aurait donné l'ordre."
  ),
  p(
    "MOU-004",
    "Rapport Kaltenbrunner II — rapport du RSHA sur l'affaire de Caluire (29 juin 1943)",
    "PA AA, Inland II g, Inl. II 26/3 Bd. XI (Inl. II 310 grs, N. 327870–327875) ; AN 72AJ/36/II/pièce 24 b",
    "PA/AA (Berlin) / AN (Pierrefitte) / UQAM (éd. M. Bergès 2024)",
    "1943-06-29",
    "Rapport de renseignement allemand",
    "trace",
    "lu",
    "https://classiques.uqam.ca/contemporains/berges_michel/Le_SD_en_France_vol_3/Le_SD_en_France_Vol_3_KNOCHEN.pdf",
    "Rapport du RSHA destiné à Ribbentrop, retrouvé en octobre 1946 dans les archives de la Wilhelmstrasse à Berlin et lisible dans sa traduction d'archives (AN 72AJ/36/II/24 b). Il retrace l'arrestation de Hardy via des V-Leute, sa « volonté de collaborer » (Willigkeit zur Mitarbeit) et le « jeu d'agents » (Spiel) ayant permis la rafle des chefs des MUR. Il ne mentionne ni Moulin ni aucun accord avec Combat.",
    "Synthèse berlinoise sans les rapports intermédiaires du KdS de Lyon (détruits). Elle désigne Hardy dans une opération policière pure ; elle ne contient aucune trace d'un accord avec Frenay, Bénouville ou Dulles.",
    [
      {
        label: "Traduction d'archives AN 72AJ/36/II/24 b — le « jeu d'agents » (Spiel)",
        locator: "photogrammes N. 327870–327875, éd. M. Bergès / UQAM 2024",
        text: "Comme il a fourni des informations détaillées et qu'il s'est prêté de bonne grâce à collaborer avec nous, nous avons déjà employé HARDY plusieurs fois et avec succès pour fixer des rendez-vous ; en outre, il a reconstitué, à l'intention des services allemands, le projet de sabotage des chemins de fer. Grâce à une mise en scène d'agents à laquelle HARDY s'est prêté […]"
      }
    ]
  ),
  p(
    "MOU-005",
    "Rapport Boissarie — rapport du procureur général de Paris au ministre de la Justice sur l'acquittement de René Hardy",
    "Archives nationales, BB/18/7182, dossier 8 BL 4173",
    "Archives nationales (Pierrefitte-sur-Seine)",
    "1947-03-08",
    "Rapport du parquet",
    "trace",
    "localise",
    "https://www.siv.archives-nationales.culture.gouv.fr/siv/rechercheconsultation/recherche/ir/gotoIRUD.action?eadid=FRAN_IR_057026&udId=root&formCaller=GENERALISTE&details=false&gotoArchivesNums=false",
    "Rapport du procureur général de Paris au ministre de la Justice, daté du 8 mars 1947, sur l'acquittement de Hardy. La cote BB/18/7182, 8 BL 4173 est attestée par l'inventaire des Archives nationales, qui décrit le dossier « René Hardy, impliqué dans l'affaire de Caluire et l'arrestation de Jean Moulin, 1946-1947 ».",
    "Le contenu exact du dossier n'a pas été lu. La description du rapport — et la phrase sur l'accord de Bénouville et de Frenay — est attestée par un commentaire de presse et par les citations de Lacroix-Riz, pas par une lecture directe. Le rapport est un acte du parquet, pas un jugement.",
    [
      {
        label: "La notice du dossier dans l'inventaire",
        locator: "inventaire FRAN_IR_057026, 8 BL 4173",
        text: "René Hardy, impliqué dans l'affaire de Caluire et l'arrestation de Jean Moulin, 1946-1947 (8 BL 4173) ;"
      },
      {
        label: "Le commentaire du Figaro (2023)",
        locator: "commentaire de lecteur, article du 21 juin 2023",
        text: "Dossier Archives Nationales BB18 7182 8BL 4173/R, accessible à tout le monde, même aux journalistes. Quelques dizaines de feuillets. Le procureur général de Paris Boissarie, dans des courriers à son ministre en 1947 explique comment éviter les vagues que provoquerait la découverte de la vérité : la dénonciation par Hardy marchandé avec le SIPO SD (la Gestapo) avec l'accord de Bénouville et Fresnay [Frenay]."
      }
    ],
    "La cote existe ; la « preuve formelle » qu'elle est censée contenir n'est pas produite."
  ),
  p(
    "MOU-006",
    "Archives nationales — inventaire FRAN_IR_057026, Correspondance de la division criminelle du ministère de la Justice",
    "BB/18/7000-BB/18/7243 ; inventaire FRAN_IR_057026",
    "Archives nationales (Pierrefitte-sur-Seine)",
    "1946-1947",
    "Instrument de recherche",
    "trace",
    "lu",
    "https://www.siv.archives-nationales.culture.gouv.fr/siv/rechercheconsultation/recherche/ir/gotoIRUD.action?eadid=FRAN_IR_057026&udId=root&formCaller=GENERALISTE&details=false&gotoArchivesNums=false",
    "Inventaire de la correspondance de la division criminelle du ministère de la Justice (BB/18/7000-BB/18/7243). La notice du dossier 8 BL 4173 décrit « René Hardy, impliqué dans l'affaire de Caluire et l'arrestation de Jean Moulin, 1946-1947 ». Le carton BB/18/7182 contient la plage 8 BL 4146 à 4185.",
    "L'inventaire décrit le dossier, pas son contenu. L'instrument de recherche n'est pas disponible en ligne dans son intégralité ; le dossier doit être commandé à Pierrefitte.",
    [
      {
        label: "La notice du dossier",
        locator: "inventaire FRAN_IR_057026, 8 BL 4173",
        text: "René Hardy, impliqué dans l'affaire de Caluire et l'arrestation de Jean Moulin, 1946-1947 (8 BL 4173) ;"
      },
      {
        label: "Le rattachement au carton",
        locator: "inventaire FRAN_IR_057026, plan de classement 8 BL",
        text: "8 BL 4146 à 4185 — Cotes : BB/18/7182"
      }
    ]
  ),
  p(
    "MOU-007",
    "La Contemporaine — Cour de justice de la Seine, ministère public c/ René Hardy (1947)",
    "F/RES/0334/11 ; F/RES/0335/5 ; F/RES/0335/6",
    "La Contemporaine (Nanterre)",
    "1947-01-20/1947-01-24",
    "Dossier judiciaire",
    "trace",
    "localise",
    "https://calames.abes.fr/pub/ms/Calames-2022315143313861",
    "Dossier de la cour de justice de la Seine, ministère public c/ René Hardy, 20-24 janvier 1947, conservé à La Contemporaine en trois cartons (F/RES/0334/11, F/RES/0335/5, F/RES/0335/6). Les notices Calames indiquent que le dossier est librement consultable ; la reproduction est soumise à l'accord du donateur ou des ayants droit.",
    "Le contenu des cartons n'a pas été lu dans cette session. Les notices ne décrivent que le cadre : juridiction, parties, dates, nombre de cartons.",
    [
      {
        label: "La notice F/RES/0335/6",
        locator: "Calames, notice F/RES/0335/6",
        text: "F/RES/0335/6 Cour de justice de la Seine : Ministère public c/ René Hardy (3). Date : 20 janvier 1947-24 janvier 1947. Description physique : 1 carton."
      }
    ]
  ),
  p(
    "MOU-008",
    "Archives nationales — Fonds Bluet, comptes rendus des procès Hardy (1947 et 1950)",
    "334AP/1-334AP/86",
    "Archives nationales (Pierrefitte-sur-Seine)",
    "1947-1950",
    "Archives d'avocat",
    "trace",
    "localise",
    "https://portal.ehri-project.eu/units/fr-002374-334ap_1_334ap_86-d_3-17",
    "Fonds d'un cabinet d'avocats contenant des comptes rendus des procès Hardy : « Hardy, 20-24 janvier 1947 » et « Hardy, 24 avril-8 mai 1950 (ce compte rendu ne semble pas être complet) ».",
    "Comptes rendus d'audience, pas les pièces officielles ; le compte rendu de 1950 est incomplet. Ils n'ont pas été lus dans cette session.",
    [
      {
        label: "Le compte rendu de 1947",
        locator: "EHRI, notice 334AP",
        text: "Janvier - février 1947. - Seine. Hardy. 20-24 janvier 1947."
      },
      {
        label: "Le compte rendu de 1950",
        locator: "EHRI, notice 334AP",
        text: "Avril 1950 - janvier 1951. - Paris. Hardy. 24 avril-8 mai 1950 (ce compte rendu ne semble pas être complet)."
      }
    ]
  ),
  p(
    "MOU-009",
    "Dépôt central des archives de la justice militaire (Le Blanc) — dossiers du tribunal militaire, procès Hardy de 1950",
    "Non coté dans les instruments publics consultés",
    "DCAJM, 54 rue de la Guignière, 36300 Le Blanc",
    "1950",
    "Archives judiciaires militaires",
    "trace",
    "a_localiser",
    "https://www.senat.fr/questions/base/2021/qSEQ211225726.html",
    "Le DCAJM conserve les dossiers des juridictions militaires françaises de 1919 à 2011, dont ceux du tribunal militaire de Paris qui a jugé Hardy en 1950. Une question écrite du sénateur Pierre Ouzoulias (2021) documente la fermeture du dépôt aux lecteurs et les problèmes d'accessibilité.",
    "Le dossier de 1950 n'est pas coté dans les instruments publics consultés ; il n'est pas numérisé ; il faut s'adresser au DCAJM. La pièce documente l'existence et l'accessibilité des archives, pas leur contenu.",
    [
      {
        label: "La question du Sénat",
        locator: "Sénat, question écrite n° 22572, 9 décembre 2021",
        text: "M. Pierre Ouzoulias attire l'attention de Mme la ministre des armées sur le statut patrimonial et l'accessibilité des archives détenues par le dépôt central des archives de la justice militaire, implanté au Blanc, dans l'Indre."
      }
    ]
  ),
  p(
    "MOU-010",
    "Le Monde — « Si vous n'êtes pas intimement convaincus de la culpabilité de Hardy, acquittez-le » (25 janvier 1947)",
    "Le Monde, 25 janvier 1947",
    "Le Monde (archives)",
    "1947-01-25",
    "Presse quotidienne",
    "trace",
    "localise",
    "https://www.lemonde.fr/archives/article/1947/01/25/si-vous-n-etes-pas-intimement-convaincus-de-la-culpabilite-de-hardy-acquittez-le-declare-le-commissaire-du-gouvernement_1894300_1819218.html",
    "Article du Monde du 25 janvier 1947, au lendemain de l'acquittement de Hardy. Le titre rapporte la déclaration du commissaire du gouvernement : « Si vous n'êtes pas intimement convaincus de la culpabilité de Hardy, acquittez-le. »",
    "L'article est derrière le paywall des archives du Monde ; seul le titre a été vérifié. La phrase est une citation rapportée par la presse, pas le texte du réquisitoire.",
    [
      {
        label: "Le titre de l'article",
        locator: "Le Monde, 25 janvier 1947",
        text: "Si vous n'êtes pas intimement convaincus de la culpabilité de Hardy, acquittez-le, déclare le commissaire du gouvernement"
      }
    ]
  ),
  p(
    "MOU-011",
    "Le Figaro — Arrestation de Jean Moulin : rencontre avec René Hardy, le « traître » désigné (21 juin 2023)",
    "Le Figaro, 21 juin 2023",
    "Le Figaro",
    "2023-06-21",
    "Presse quotidienne (rétrospective)",
    "trace",
    "lu",
    "https://www.lefigaro.fr/histoire/archives/arrestation-de-jean-moulin-rencontre-avec-rene-hardy-le-traitre-designe-20230621",
    "Article rétrospectif du Figaro pour le 80e anniversaire de l'arrestation de Moulin. Il reprend une rencontre de février 1983 avec René Hardy, qui se défend encore des accusations ; il rappelle les deux acquittements de 1947 et 1950. Un commentaire de lecteur y décrit le dossier BB/18/7182, 8 BL 4173.",
    "Article de presse rétrospectif, non une enquête historique. Le commentaire de lecteur sur le dossier Boissarie n'est pas une source : il doit être vérifié par l'ouverture du carton.",
    [
      {
        label: "Le commentaire sur le dossier BB/18/7182",
        locator: "commentaire de lecteur, 21 juin 2023",
        text: "Dossier Archives Nationales BB18 7182 8BL 4173/R, accessible à tout le monde, même aux journalistes. Quelques dizaines de feuillets. Le procureur général de Paris Boissarie, dans des courriers à son ministre en 1947 explique comment éviter les vagues que provoquerait la découverte de la vérité : la dénonciation par Hardy marchandé avec le SIPO SD (la Gestapo) avec l'accord de Bénouville et Fresnay [Frenay]."
      }
    ]
  ),
  p(
    "MOU-012",
    "Annie Lacroix-Riz — La Non-épuration en France de 1943 aux années 1950 (2019), chapitre sur l'affaire Hardy",
    "Armand Colin, 2019, 664 p. ; pp. 351-373 et 432-462",
    "Armand Colin / ScholarVox",
    "2019",
    "Ouvrage historique",
    "interpretation",
    "lu",
    "https://unr-ra.scholarvox.com/catalog/book/88967504",
    "Chapitre « L'affaire René Hardy, un miroir du sabotage de l'épuration : le consensus anticommuniste autour des chefs de Combat, 1943-1950 » (p. 351). Les titres des sections affirment « les preuves formelles de l'accord Barbie-Hardy-Frenay-Bénouville » (p. 367) et « la tactique “juridique” de Boissarie sur “la chose jugée” » (p. 368).",
    "La table des matières est un document de l'éditeur, pas le texte de l'ouvrage. Les notes de bas de page, qui contiendraient les cotes et les citations, n'ont pas été lues. Le titre « preuves formelles » est une affirmation de l'auteure, pas une pièce.",
    [
      {
        label: "Le titre du chapitre",
        locator: "table des matières, p. 351",
        text: "L'affaire René Hardy, un miroir du sabotage de l'épuration : le consensus anticommuniste autour des chefs de Combat, 1943-1950"
      },
      {
        label: "Le titre de la section centrale",
        locator: "table des matières, p. 367",
        text: "La poursuite de la mascarade entre preuves formelles de l'accord Barbie-Hardy-Frenay-Bénouville et second procès Hardy (février 1947-mai 1950)"
      }
    ],
    "Le titre annonce des « preuves formelles » ; aucune pièce d'accord n'est produite dans les sources publiques consultées."
  ),
  p(
    "MOU-013",
    "Annie Lacroix-Riz — compte rendu d'Olivier Wieviorka, Histoire de la Résistance (Le Monde diplomatique, novembre 2013)",
    "Le Monde diplomatique, novembre 2013",
    "Le Monde diplomatique",
    "2013-11",
    "Compte rendu de lecture",
    "interpretation",
    "lu",
    "https://www.monde-diplomatique.fr/2013/11/LACROIX_RIZ/49796",
    "Compte rendu du livre de Wieviorka. Lacroix-Riz y expose sa thèse : « l'élimination franco-allemande de Jean Moulin », gaulliste favorable au PCF, qui entravait le plan AMGOT et s'attirait la vindicte des groupes anticommunistes espérant en Washington.",
    "Compte rendu de lecture, non un article de recherche : les références ne sont pas données, la thèse est affirmée en quelques phrases. Le plan AMGOT est réel ; le lien de causalité avec Caluire est une interprétation.",
    [
      {
        label: "Le passage sur Caluire",
        locator: "Le Monde diplomatique, novembre 2013",
        text: "Le chapitre sur Caluire et ses suites souligne l'impératif du recours aux fonds originaux. Ceux-ci seuls expliqueront l'élimination franco-allemande de Jean Moulin, gaulliste libre de préjugés sociaux, sachant gré au PCF d'entraver par son action multiforme le plan de « Gouvernement militaire américain des territoires occupés » (Amgot)."
      }
    ]
  ),
  p(
    "MOU-014",
    "Annie Lacroix-Riz — « La vérité sur la livraison de Jean Moulin à Barbie » (Café marxiste, 14 novembre 2026)",
    "Initiative communiste, 7 novembre 2026 ; conférence du 14 novembre 2026",
    "Initiative communiste / Café marxiste",
    "2026-11-14",
    "Conférence / texte de vulgarisation",
    "interpretation",
    "lu",
    "https://initiative-communiste.fr/articles/culture-debats/la-verite-sur-la-livraison-de-jean-moulin-a-barbie-par-annie-lacroix-riz-cafe-marxiste-paris-14-nov-26/",
    "Texte de présentation de la conférence de 2026. Lacroix-Riz y affirme « l'accord entre Barbie et les chefs de Combat, sous l'œil vigilant d'Allen Dulles, chef de l'OSS-Europe », et conclut que « les archives judiciaires ont définitivement éclairci le mystère ».",
    "Texte de présentation, non un article à comité de lecture. Les sources ne sont pas données ; certaines affirmations sont factuellement inexactes (Dulles n'était pas chef de l'OSS-Europe ; les enquêtes du BCRA sur Hardy datent de juillet-août 1943, pas de juin).",
    [
      {
        label: "L'accord Barbie-Combat-Dulles",
        locator: "texte de présentation, deuxième paragraphe",
        text: "L'historiographie dominante continue à gloser sur « le mystère Moulin », refusant d'affronter les faits : l'accord entre Barbie et les chefs de « Combat », sous l'œil vigilant d'Allen Dulles, chef de l'OSS-Europe et futur chef de la CIA, bailleur de fonds de la « Résistance » anticommuniste et antigaulliste, pour éliminer, outre le général Delestraint, Jean Moulin, ancien préfet résistant (cas unique), gaulliste et pas anticommuniste."
      }
    ],
    "« Chef de l'OSS-Europe » est une erreur : Dulles dirigeait la station OSS de Berne."
  ),
  p(
    "MOU-015",
    "Jacques Gelin — L'Affaire Jean Moulin : trahison ou complot ? (Gallimard, 2013)",
    "Gallimard, 2013, 22 p. d'extrait (introduction)",
    "Gallimard",
    "2013",
    "Enquête historique",
    "interpretation",
    "lu",
    "https://storage.gra.cloud.ovh.net/v1/AUTH_3877b9485d06455c8b7c11a9fadaeb2d/attachments/original/1/2/8/002589128.pdf",
    "Enquête de Jacques Gelin : Hardy est coupable de la livraison de Caluire ; les deux procès ont été manipulés ; le mobile politique était possible (rapport Groussard, anticommunisme de Bénouville). Gelin ne peut pas trancher entre « simple trahison » et « complot » ; il considère le complot comme « infiniment plus probable ».",
    "Gelin est un journaliste, non un historien universitaire ; son livre est une enquête, pas un jugement. Il ne produit pas le document d'accord Barbie-Combat ; il montre le mobile et la manipulation des procès.",
    [
      {
        label: "Les deux hypothèses",
        locator: "introduction, p. 13",
        text: "Moulin avait-il été victime d'une simple trahison ou avait-il été éliminé dans le cadre d'un complot ? Et, dans cette dernière hypothèse, à quel niveau hiérarchique la décision avait-elle pu être prise ?"
      },
      {
        label: "La culpabilité de Hardy",
        locator: "introduction, p. 15",
        text: "Les éléments nouveaux que j'apporte sont nombreux, dont certains difficilement réfutables. Les ayant recoupés et combinés à une relecture des éléments connus et des documents allemands, je puis affirmer qu'il reste très peu de doutes sur ce point."
      }
    ]
  ),
  p(
    "MOU-016",
    "Pierre de Bénouville — Le Sacrifice du matin (1946), le financement américain de Combat",
    "Robert Laffont, 1946, pp. 384-385",
    "Robert Laffont (cité via Mediapart)",
    "1946",
    "Mémoire",
    "trace",
    "localise",
    "https://blogs.mediapart.fr/michel-j-cuny/blog/131214/du-cote-de-jean-moulin-ou-du-cote-de-pierre-benouville",
    "Bénouville raconte ses voyages en Suisse et l'argent américain qu'il rapportait : « quatre ou cinq millions en billets de cinq mille francs » dans ses poches. C'est une pièce primaire sur le financement de Combat par l'OSS de Dulles.",
    "Mémoire publié par l'acteur lui-même, en 1946, dans un contexte de justification politique. Il prouve le financement et le rôle d'intermédiaire de Bénouville ; il ne prouve ni la réception personnelle par Frenay ni un complot.",
    [
      {
        label: "Le passage sur l'argent américain",
        locator: "Le Sacrifice du matin, pp. 384-385, cité par Mediapart",
        text: "À chaque voyage, je rapportais le plus d'argent possible. Je me souviens d'un jour où je quittai la Suisse, emportant, distribués dans mes différentes poches de veston, quatre ou cinq millions en billets de cinq mille francs."
      }
    ],
    "Le commentaire du Figaro parle de « valises » ; Bénouville parle de ses poches. L'image est plus forte que la pièce."
  ),
  p(
    "MOU-017",
    "Robert Belot & Gilbert Karpman — L'Affaire suisse : la Résistance a-t-elle trahi de Gaulle ? (Dunod, 2009)",
    "Dunod, 2009",
    "Dunod",
    "2009",
    "Ouvrage historique",
    "interpretation",
    "lu",
    "https://www.dunod.com/affaire-suisse-resistance-t-elle-trahi-gaulle",
    "Étude de la délégation générale de la Résistance à Genève, soutenue par Dulles, et de la crise de l'« affaire suisse ». Moulin parle de « trahison » ; les incriminés l'accusent d'un « crime » contre la Résistance. Les auteurs concluent que la délégation a défendu la cause gaulliste, mais la crise est réelle.",
    "Présentation de l'éditeur, non le livre. Source secondaire, fondée sur des archives ; elle documente le financement et le conflit, pas un accord d'élimination. « Le patron des services secrets américains » est une simplification.",
    [
      {
        label: "La présentation de l'affaire suisse",
        locator: "présentation de l'éditeur, Dunod",
        text: "En 1943, les grands mouvements de Résistance de la zone sud […] décident d'implanter une « ambassade » à Genève, en territoire neutre. […] Elle est soutenue par Allen Dulles, le patron des services secrets américains et le représentant personnel de Roosevelt. […] Jean Moulin, chargé d'unifier l'ensemble de la Résistance sous la seule autorité du chef de la France libre, parle de « trahison »."
      }
    ]
  ),
  p(
    "MOU-018",
    "Rapport Groussard (fin 1942) — Moulin présenté comme proche des communistes et possible agent soviétique",
    "Rapport non localisé ; cité par Jacques Gelin, L'Affaire Jean Moulin, 2013, pp. 16-17",
    "Non localisé (archives du BCRA / SHD ?)",
    "1942-12",
    "Rapport de renseignement",
    "interpretation",
    "a_localiser",
    "https://storage.gra.cloud.ovh.net/v1/AUTH_3877b9485d06455c8b7c11a9fadaeb2d/attachments/original/1/2/8/002589128.pdf",
    "Rapport du colonel Groussard (fin 1942) présentant Moulin comme très proche des communistes et possible agent soviétique. De Gaulle déclenche une enquête de contre-espionnage en février 1943, conclue favorablement pour Moulin. Gelin ajoute que Bénouville, ami de Groussard, était au courant.",
    "Le rapport lui-même n'a pas été lu : la cote n'est pas donnée par Gelin, et le document n'est pas localisé. La pièce est une interprétation de seconde main ; elle documente un mobile, pas une décision.",
    [
      {
        label: "Le rapport et l'enquête",
        locator: "Gelin 2013, introduction, pp. 16-17",
        text: "À la fin de 1942, Moulin a fait l'objet d'un rapport envoyé à Londres qui le présentait comme un homme très proche des communistes et un agent possible des services secrets soviétiques. […] Le général avait enclenché une enquête de contre-espionnage à Londres, au début de février 1943, afin de vérifier les accusations de ce colonel qu'il connaissait bien. Elle avait été conclue favorablement pour Moulin, mais…"
      }
    ]
  ),
  p(
    "MOU-019",
    "André Malraux — discours pour le transfert des cendres de Jean Moulin au Panthéon (19 décembre 1964)",
    "Discours prononcé à Paris le 19 décembre 1964",
    "Assemblée nationale",
    "1964-12-19",
    "Discours commémoratif",
    "memoire",
    "lu",
    "https://www.assemblee-nationale.fr/histoire/Andre-Malraux/discours_politique_culture/jean_moulin_pantheon.asp",
    "Discours de Malraux pour l'entrée de Jean Moulin au Panthéon. Il construit une figure nationale : Moulin comme symbole de l'unité de la Résistance et du sacrifice. Il ne parle pas de Caluire, de Hardy, de la trahison ou des procès.",
    "Discours commémoratif, non une enquête historique. Il ne prouve rien sur les circonstances de la mort de Moulin ; il documente la construction de sa mémoire nationale.",
    [
      {
        label: "La légende et l'organisation",
        locator: "discours, début",
        text: "Après vingt ans, la Résistance est devenue un monde de limbes où la légende se mêle à l'organisation."
      }
    ]
  ),
  p(
    "MOU-020",
    "László Nemes — Moulin (2026), dossier de presse et réception",
    "Dossier de presse du film, 2026",
    "Cinéart / Parenthesis Cinema",
    "2026-10-28",
    "Film de fiction / dossier de presse",
    "memoire",
    "lu",
    "https://www.cineast.lu/presse/2026/film_presskits/moulin_presskit.pdf",
    "Film de László Nemes sur les dix derniers jours de Moulin, de son arrestation à sa mort, avec Gilles Lellouche et Lars Eidinger. Le réalisateur assume la fiction : « il y a très peu de matériel disponible » sur l'interrogatoire, « j'ai donc senti que c'était le cadre idéal pour […] faire une œuvre de fiction ».",
    "Film de fiction, non une source historique. Le réalisateur dit lui-même qu'il n'a pas travaillé avec un historien. La pièce documente la mémoire de Moulin en 2026, pas les faits de 1943.",
    [
      {
        label: "Le choix de la fiction",
        locator: "dossier de presse, entretien avec le réalisateur",
        text: "from the moment of Moulin's arrest, there is very little available material — the Germans kept no record of the interrogation, and almost no one ever crossed paths with Jean Moulin afterward — so I felt this was the ideal setting to bring to life this major French figure while making a work of fiction."
      }
    ]
  ),
  p(
    "MOU-021",
    "NARA / CIA — Allen Dulles, chef de la station OSS de Berne (1942-1945)",
    "NARA, RG 84 (American Legation, Bern) ; RG 226 (OSS) ; CIA, dossier Dulles",
    "NARA (College Park) ; CIA (CREST)",
    "1942-11-09",
    "Archives de renseignement / notice historique",
    "trace",
    "lu",
    "https://text-message.blogs.archives.gov/2012/11/09/allen-dulles-and-no-23-herrengasse-bern-switzerland-1942-1945/",
    "Notice du NARA sur l'arrivée de Dulles à Berne, le 9 novembre 1942, pour diriger les opérations de l'OSS en Suisse. Dulles était chef de station, pas chef de l'OSS-Europe ; il finance Combat et rencontre ses émissaires.",
    "Notice secondaire, fondée sur les archives de la légation américaine (RG 84) et de l'OSS (RG 226). Les archives elles-mêmes n'ont pas été dépouillées ; elles sont localisées dans le plan de tir.",
    [
      {
        label: "L'arrivée à Berne",
        locator: "NARA, The Text Message, 9 novembre 2012",
        text: "Seventy-years ago, on November 9, 1942, forty-nine year old Allen W. Dulles arrived in Bern, Switzerland to head up the Office of Strategic Services (OSS) operations in Switzerland."
      }
    ],
    "« Chef de l'OSS-Europe » est un titre anachronique : Dulles dirigeait la station de Berne."
  ),
  p(
    "MOU-022",
    "Archives départementales du Rhône — Cour d'assises du Rhône, le procès de Klaus Barbie (1987)",
    "4544W 1-95 ; 5024W 1-4 ; 5225W 1-9",
    "Archives départementales du Rhône et de la métropole de Lyon",
    "1987-05-11/1987-07-04",
    "Archives judiciaires",
    "trace",
    "localise",
    "https://archives.rhone.fr/media/2090a659-b3df-41f9-b3ad-7050ca412459.pdf",
    "Archives du procès Barbie (Lyon, 11 mai-4 juillet 1987), premier procès pour crime contre l'humanité en France. Le procès ne porte pas sur Caluire ; il juge les rafles de la rue Sainte-Catherine et d'Izieu, le dernier convoi vers Auschwitz et les actes de torture et de déportation.",
    "Les archives documentent les crimes de Barbie et le contexte de la répression à Lyon ; elles ne jugent pas la responsabilité de Hardy dans Caluire. Elles n'ont pas été lues dans cette session.",
    [
      {
        label: "L'objet du procès",
        locator: "CHRD Lyon, notice sur le procès Barbie",
        text: "Klaus Barbie répond de quatre chefs d'accusation : la rafle de la rue Sainte-Catherine ; la rafle des enfants d'Izieu ; le dernier convoi vers Auschwitz ; les actes d'arrestation, torture et déportation de Juifs ou de résistants pris isolément."
      }
    ]
  ),
  p(
    "MOU-023",
    "L'affaire Aubrac (1997) — Gérard Chauvy, Aubrac, Lyon 1943 ; la table ronde de Libération ; le procès en diffamation",
    "Gérard Chauvy, Aubrac, Lyon 1943, Albin Michel, 1997 ; Libération, 1997 ; Larousse, Journal de l'année 1998 ; History Today, 2001",
    "Albin Michel / Libération / Larousse / History Today",
    "1997",
    "Controverse historiographique et mémorielle",
    "memoire",
    "lu",
    "https://www.larousse.fr/archives/journaux_annee/1998/112/les_aubrac_fausse_affaire_mais_vrai_debat",
    "Polémique née du livre de Gérard Chauvy, Aubrac, Lyon 1943 (1997), qui reproduit des documents de l'instruction du second procès Barbie et relève les contradictions des Aubrac. Chauvy conclut qu'aucune pièce ne valide l'accusation de trahison de Barbie contre Raymond Aubrac. La table ronde de Libération (17 mai 1997) et le procès en diffamation (1998) transforment l'affaire en guerre de mémoires.",
    "Controverse de mémoire, non une preuve historique. Chauvy lui-même conclut qu'aucune pièce ne valide l'accusation de Barbie. La pièce documente la violence du débat, pas la vérité de Caluire.",
    [
      {
        label: "La conclusion de Chauvy",
        locator: "Larousse, Journal de l'année 1998",
        text: "Pourtant, la conclusion de Chauvy est sans ambiguïté : aucune pièce d'archives ne permet « de valider l'accusation de trahison proférée par Klaus Barbie à l'encontre de Raymond Aubrac »."
      }
    ]
  ),
  p(
    "MOU-024",
    "Rapports Kaltenbrunner I (27 mai 1943) & II (29 juin 1943) — traductions intégrales AN 72AJ/36/II/24 a-d",
    "PA AA, Inland II g, Inl. II 26/3 Bd. XI (Inl. II 310 grs, N. 327870–327875) ; AN 72AJ/36/II/pièces 24 a-d",
    "PA AA (Berlin) / AN (Pierrefitte) / UQAM (éd. M. Bergès 2024)",
    "1943-05-27/1943-06-29",
    "Rapports RSHA lus sur traductions d'archives",
    "trace",
    "lu",
    "https://classiques.uqam.ca/contemporains/berges_michel/Le_SD_en_France_vol_3/Le_SD_en_France_Vol_3_KNOCHEN.pdf",
    "Les deux rapports du RSHA à Ribbentrop sont lisibles en ligne (AN 72AJ/36/II/24 a-d). Le 27 mai 1943, Berlin s'appuie sur 15 dossiers saisis à Lyon le 13 mars, ignore le nom de Jean Moulin et désigne « le capitaine Fresnay » comme chef principal de l'AS gaulliste (cible prioritaire n° 1). Le 29 juin, il décrit un « jeu d'agents » (Spiel) mené avec Hardy seul.",
    "Les rapports intermédiaires du KdS de Lyon au BdS de Paris ont été détruits. Aucun des deux rapports n'évoque un accord politique avec Combat ou l'OSS.",
    [
      {
        label: "Rapport I (27 mai 1943) — l'inconnu de Londres",
        locator: "AN 72AJ/36/II/24 a / thèse F.-Y. Guillin",
        text: "les 15 dossiers qui avaient été saisis par la police française le 13 Mars 1943 lors d'une perquisition chez des membres de l'Armée Secrète à Lyon […] ainsi qu'un représentant, dont le nom n'est pas connu, du Comité National du Général de GAULLE à Londres."
      }
    ],
    "Frenay est traité en cible prioritaire n° 1 le 27 mai 1943 (et encore sur la liste des recherchés du rapport Flora le 19 juillet) — l'inverse d'un allié du SD."
  ),
  p(
    "MOU-025",
    "Allan A. Ryan Jr. (US Department of Justice) — Klaus Barbie and the United States Government (2 août 1983)",
    "US DOJ, Office of Special Investigations, 2 août 1983 (224 p.) + Exhibits (30 août 1983)",
    "US Department of Justice / Internet Archive",
    "1983-08-02",
    "Rapport gouvernemental officiel sur archives déclassifiées",
    "trace",
    "lu",
    "https://www.justice.gov/sites/default/files/criminal-hrsp/legacy/2011/02/04/08-02-83barbie-rpt.pdf",
    "Rapport officiel américain établi après l'extradition de Barbie. Il prouve que Barbie était traqué par les Alliés jusqu'en février 1947 (CROWCASS, Marburg août 1946, Hambourg nov. 1946, Operation Selection Board 23 fév. 1947), avant d'être recruté par le CIC de l'US Army vers le 18 avril 1947, protégé lors des auditions françaises de 1948–1949, soustrait à l'extradition le 4 mai 1950 puis exfiltré en Bolivie le 23 mars 1951. Dans les 224 pages : Dulles = 0 occurrence, OSS = 1 seule.",
    "Rapport d'enquête du DOJ sur les propres services de l'exécutif ; ses conclusions ont été confirmées en 1985 (GAO) et en 2001 (IWG / Richard Breitman sur le CIA Name File de Barbie).",
    [
      {
        label: "Recrutement par le CIC (~18 avril 1947)",
        locator: "Ryan Report, pp. 38-39 (Tab 14)",
        text: "Taylor met with Barbie in Memmingen on or about April 18, 1947 and the deal was agreed to. […] He is strongly anti-Communist and a Nazi idealist…"
      },
      {
        label: "Refus d'extradition du 66e CIC (4 mai 1950) & exfiltration (3 avril 1951)",
        locator: "Ryan Report, pp. 97 & 156 (Tabs 57 & 105)",
        text: "that Barbie should not be placed in [the] hands of [the] French * * *. […] the final disposal of an extremely sensitive individual"
      }
    ],
    "Démonte le télescopage chronologique entre le financement OSS–Combat (printemps 1943) et le recrutement de Barbie par le CIC de l'US Army (avril 1947)."
  ),
  p(
    "MOU-026",
    "The National Archives (TNA, Kew) — Cotes SOE, MI5, Foreign Office & War Office vérifiées sur API Discovery",
    "HS 6/421 ; HS 6/380 ; HS 7/247 & 249 ; HS 8/897/36 (numérisé) ; HS 9/1070/6 ; HS 9/542/8 ; KV 6/17 ; KV 6/24 ; FO 371/36059 ; WO 208/5246",
    "The National Archives (Kew, Royaume-Uni)",
    "1942-1983",
    "Inventaire officiel vérifié (API TNA Discovery)",
    "trace",
    "localise",
    "https://discovery.nationalarchives.gov.uk/details/r/C5041855",
    "Cotes ouvertes vérifiées sur TNA Discovery : HS 6/421 (Arrests of French resistance leaders; REX), HS 9/1070/6 (Jean Moulin), HS 9/542/8 (Henri Frenay), KV 6/17 (enquête MI5 sur la sécurité de Combat, 1943), KV 6/24 (MI5 : REX / Moulin), HS 8/897/36 (numérisé, 19 juin 1943 : Churchill/Selborne sur les fonds à de Gaulle), WO 208/5246 (Control Commission : Klaus Barbie, 1947). Aucun dossier HS 9 pour Hardy, Bénouville, Delestraint ou Groussard.",
    "Dossiers ouverts à Kew mais non numérisés en ligne (sauf HS 8/897/* et KV 2/*). Les historiens les ayant lus (Azéma & Veillon 1994, Clinton 2002) n'y ont trouvé aucune pièce directe sur Hardy à Caluire.",
    [
      {
        label: "Notice MI5 KV 6/17 — enquête sur Combat (1943)",
        locator: "TNA Discovery, C11135802",
        text: "COMBAT organisation: file contains details of an enquiry into the security of a wartime Free French resistance group COMBAT […] whose head, Henri Frenay, was interrogated in London in 1943."
      }
    ]
  ),
  p(
    "MOU-027",
    "NARA RG 226 (OSS Berne) & CIA CREST / IWG Breitman (2001) — Financement Combat vs CIA Name File de Barbie",
    "NARA RG 226 (Entries 92, 123 Box 9 Folder 95, 134, 190, 190C, 210, 216 Dulles Notebooks) ; RG 84 ; RG 263 (Box 4, Barbie)",
    "NARA (College Park) / CIA CREST / IWG",
    "1942-2001",
    "Inventaires NARA & analyse IWG déclassifiée",
    "trace",
    "lu",
    "https://www.archives.gov/files/iwg/declassified-records/rg-263-cia-records/historical-analysis-by-breitman.pdf",
    "Sépare deux fonds distincts : (1) NARA RG 226 (OSS Berne, accord financier Dulles–Combat du 4 avril 1943, correspondance Fabri/Bénouville–Le Dantec/Dulles, Dulles Notebooks) qui ne comporte aucune trace de contact avec Barbie ; (2) le CIA Name File de Barbie (RG 263, analysé par Richard Breitman en avril 2001 et le GAO en 1985) qui confirme l'absence de lien OSS/1943.",
    "Les cartons papier de RG 226 ne sont pas numérisés ; seules les analyses IWG (Breitman 2001) et GAO (1985) sont lues en ligne.",
    [
      {
        label: "Cotes OSS Berne vérifiées (NARA RG 226)",
        locator: "archives.gov/iwg/declassified-records/rg-226-oss/",
        text: "Entry 92, Boxes 22-24 (Allen Dulles instructions, 1942-1943) ; Entry 123, Box 9, Folder 95 (Fabri/Bénouville à Le Dantec/Dulles) ; Entry 216, Boxes 4-5 (Dulles Notebooks, 1942-1946)."
      }
    ]
  ),
  p(
    "MOU-028",
    "Inventaires français AN 72AJ, BB/18/7215 (Barbie) & SHD GR 28 P 11 (double dossier BCRA René Hardy)",
    "AN 72AJ/234 & 1910 ; AN 334AP/24 & 50 ; AN BB/18/7215 (8 BL 5669) ; SHD GR 28 P 3 180 ; SHD GR 28 P 11/49 (13626) & 61 (4381)",
    "Archives nationales (Pierrefitte) / SHD (Vincennes)",
    "1943-1971",
    "Inventaires XML/PDF officiels (SIV AN & SHD)",
    "trace",
    "lu",
    "https://museedelaresistanceenligne.org/musee/doc/pdf/ressource_source/229.pdf",
    "Cinq repères précis extraits des inventaires officiels : double dossier BCRA de René Hardy au SHD (GR 28 P 11/49 n° 13626 et GR 28 P 11/61 n° 4381 sous l'alias LEGAT, André), dossier allemand sur la pénétration de Combat par l'Abwehr de Dijon (GR 28 P 3 180), rapport Bouchinet-Serreulles du 27 juillet 1943 (AN 72AJ/234), photo des aveux Hardy du 24 mars 1947 (AN 72AJ/1910), et dossier Barbie BB/18/7215 (8 BL 5669) emprunté par la Chancellerie le 20 octobre 1971.",
    "Les inventaires XML/PDF sont lus ; les cartons physiques restent à consulter sur place (sauf 72AJ/35-89 numérisés en salle virtuelle).",
    [
      {
        label: "Double dossier BCRA René Hardy & dossier Barbie emprunté en 1971",
        locator: "SHD GR 28 P 11 (2016) & AN FRAN_IR_057026 (BB/18/7215)",
        text: "GR 28 P 11/49 (d. 13626) HARDY, René ; GR 28 P 11/61 (d. 4381) HARDY, René alias LEGAT, André. — AN BB/18/7215 : Sauf le dossier 8 BL 5669 consacré à Klaus Barbie et emprunté par la chancellerie le 20 octobre 1971."
      }
    ]
  ),
  p(
    "MOU-029",
    "Sources primaires lues en ligne — Ce Soir (28 mars 1947, R. Aubrac), aveu tactique de Hardy (1950) & Bénouville (1948)",
    "Ce Soir, 28 mars 1947 (RetroNews/BnF) ; Cahiers de l'IHTP n° 27, juin 1994, pp. 140-141 & 163-164 (Persée)",
    "RetroNews (BnF) / Persée (IHTP)",
    "1947-1950",
    "Presse d'époque, dépositions d'audience & correspondance",
    "trace",
    "lu",
    "https://www.retronews.fr/conflits-et-relations-internationales/grande-une/2023/07/05/raymond-abrac-rene-hardy-ce-soir",
    "Quatre témoignages directs lus verbatim en ligne : Raymond Aubrac dans Ce Soir (28 mars 1947 : Hardy seul sans menottes à Caluire), la lettre de Charles de Gaulle à Laure Moulin (8 avril 1947), la déposition de Pierre de Bénouville (4 mai 1948 : envoyé Hardy pour contrer Max), et l'aveu tactique de René Hardy devant le tribunal militaire (25 avril 1950 : « j'ai accepté de travailler pour Barbie […] j'ai cru à la chance »).",
    "Paroles d'acteurs engagés dans le combat judiciaire de 1947–1950 ; elles établissent le jeu tactique de Hardy et la rivalité de Combat, pas un accord politique avec Barbie.",
    [
      {
        label: "Raymond Aubrac (Ce Soir, 28 mars 1947)",
        locator: "RetroNews / BnF",
        text: "Hardy fut le seul à qui les menottes ne furent pas passées. […] Trois coups de feu seulement furent tirés sur lui, alors que nos gardiens étaient armés jusqu'aux dents."
      },
      {
        label: "Aveu tactique de René Hardy (25 avril 1950)",
        locator: "Tribunal militaire de Paris, cité par Azéma & Veillon, Cahiers IHTP n° 27, p. 141",
        text: "Je voulais à tout prix sortir de cette impasse, c'est pour cela que j'ai accepté de travailler pour Barbie […]. En allant à cette réunion, j'ai cru à la chance."
      }
    ]
  ),
  p(
    "MOU-030",
    "Gilles Morin — Critique méthodologique de La Non-épuration en France d'Annie Lacroix-Riz (20 & 21, 2020)",
    "20 & 21. Revue d'histoire, n° 145, 2020/1, pp. 151-168",
    "Presses de Sciences Po / PDF public",
    "2020",
    "Recension académique",
    "interpretation",
    "lu",
    "https://www.initiative-communiste.fr/wp-content/uploads/2020/02/p.-159-168-Morin-sur-Non-%C3%A9puration-ALR-VIN_145_0151.pdf",
    "Recension méthodologique sévère de l'ouvrage de 2019 d'Annie Lacroix-Riz : Gilles Morin montre que la correspondance centrale de la Chancellerie (AN BB/18 et BB/30) fonctionne comme un « miroir déformant » lorsqu'elle n'est pas croisée avec les fonds judiciaires et policiers locaux ni avec l'historiographie de l'épuration.",
    "Critique de méthode portant sur l'ensemble du livre, non une lecture feuille par feuille du dossier BB/18/7182 (8 BL 4173), qui reste à ouvrir.",
    [
      {
        label: "Le biais de la correspondance centrale",
        locator: "20 & 21. Revue d'histoire, n° 145, 2020/1, pp. 151-168",
        text: "La correspondance centrale de la Chancellerie constitue un « miroir déformant » lorsqu'elle est exploitée sans croisement avec les fonds policiers et judiciaires locaux."
      }
    ]
  ),
  p(
    "MOU-031",
    "La bataille des thèses (1977–2007) — Frenay, Wolton, Vidal-Naquet, Cordier, Baynac & Péan",
    "Frenay (1977) ; Wolton (1993) ; Vidal-Naquet, Le Trait empoisonné (1993) ; Cordier (1993, 1999) ; Baynac (1998, 2007) ; Péan (1998, 1999)",
    "La Découverte / Gallimard / Persée / L'Histoire",
    "1977-2007",
    "Controverses historiographiques et réfutations",
    "interpretation",
    "lu",
    "https://www.lhistoire.fr/d%C3%A9fense-de-jean-moulin",
    "Synthèse des grandes thèses concurrentes et de leurs réfutations sur archives : Moulin « agent soviétique » (Frenay 1977, Wolton 1993) réfuté par Cordier, Vidal-Naquet (1993) et l'IHTP (1994) ; innocence de Hardy et filature américaine (Baynac 1998, 7 fév. 2007) réfutées par Cordier sur les archives RAF (agent parachuté le 20 juin et non le 19) ; « diabolique de Caluire » (Péan 1999) sans aucune fiche allemande.",
    "Synthèse secondaire des controverses de 1977 à 2007.",
    [
      {
        label: "François Bédarida (Cahiers de l'IHTP n° 27, juin 1994)",
        locator: "p. 162 (Persée)",
        text: "Dans un tel discours, en effet, l'univers du soupçon se substitue à l'univers du raisonnement, l'insinuation remplace la preuve."
      },
      {
        label: "Jean-Marie Guillon sur Pierre Péan (Vingtième Siècle, 1999)",
        locator: "n° 64, pp. 153-154 (Persée)",
        text: "Cet ouvrage ne relève donc pas de la critique historique : un système de notes réduit […] une mise en scène de thriller […] une brassée de complots autour d'une trame « cagoularde »."
      }
    ]
  ),
  p(
    "MOU-032",
    "Le verrou juridique — Jugement famille Hardy c/ Claude Berri (juin 1999), arrêt CEDH Chauvy (2004) & polémique TF1 (2003)",
    "TGI Paris juin 1999 (Lucie Aubrac) ; TGI Paris 2 avr. 1998, CA Paris 10 fév. 1999, Cass. crim. 27 juin 2000, CEDH 29 juin 2004 (64915/01)",
    "HUDOC (CEDH) / Lextenso / AlloCiné-AFP",
    "1998-2004",
    "Jurisprudence et controverses audiovisuelles",
    "memoire",
    "lu",
    "https://hudoc.echr.coe.int/eng?i=001-66418",
    "En juin 1999, Claude Berri et Renn Productions sont condamnés à 40 000 F et à l'obligation d'afficher la mention des deux acquittements de Hardy sur tous les supports du film Lucie Aubrac. En parallèle, Gérard Chauvy et Albin Michel sont définitivement condamnés en diffamation envers les Aubrac (400 000 F, validé par la CEDH le 29 juin 2004). En janvier 2003, face à la polémique sur le téléfilm TF1, Étienne Mougeotte se réfugie dans le slogan « il y a un mystère ».",
    "Décisions judiciaires sur la diffamation et la responsabilité civile : elles documentent le verrouillage légal du discours public, pas les faits de 1943.",
    [
      {
        label: "Condamnation de Claude Berri / Renn Productions (juin 1999)",
        locator: "TGI Paris, juin 1999 (AlloCiné/AFP ; Gazette du Palais)",
        text: "Berri et la société Renn productions sont condamnés à payer solidairement 40 000 francs à la famille Hardy, ainsi qu'à faire apparaître sur les différents supports du film la mention des deux acquittements de René Hardy."
      }
    ]
  ),
  p(
    "MOU-033",
    "L'entretien médiatique du pseudo-mystère (2013–2026) — « JFK », bandes Barbie/Heidemann (mai 2025) & film Nemes (oct. 2026)",
    "Le Point (2013, 2023, 2025) ; France Info (2023) ; Tribune de Lyon (O. Vallade, 2023) ; Ouest-France (mai 2025) ; Midi Libre & Marianne (oct. 2026)",
    "Presse française / Hoover Institution (Stanford)",
    "2013-2026",
    "Couverture médiatique et recadrages historiens",
    "memoire",
    "lu",
    "https://tribunedelyon.fr/societe/arrestation-de-jean-moulin-on-ne-peut-plus-parler-de-mystere/",
    "Documente la réactivation cyclique du « mystère » : « notre assassinat de JFK » (Le Point 2013) ; « le mystère reste entier » (France Info juin 2023), contredit par Olivier Vallade (CNRS : « Non, on ne peut plus parler d'un mystère ») ; exhumation des 14h de bandes Barbie/Heidemann de 1979 (mai 2025), recadrée par Laurent Joly (« Klaus Barbie ment tout le temps ») ; et film Moulin de László Nemes (28 oct. 2026, scénario écrit sans historien), dénoncé par la famille Moulin et Thomas Rabino pour reprendre la version Barbie du suicide en cellule.",
    "Revue de presse contemporaine : montre comment le marché médiatique du « cold case » et de la fiction entretient artificiellement l'énigme.",
    [
      {
        label: "Olivier Vallade (CNRS / Mémorha, 13 juin 2023)",
        locator: "Tribune de Lyon",
        text: "Non, on ne peut plus parler d'un mystère. […] Ce qui est certain, c'est qu'il [Hardy] a été le « poisson-pilote » ! […] S'il avait été reconnu coupable à ce moment-là, il n'y aurait clairement pas eu toutes ces théories et cette machination."
      },
      {
        label: "La famille de Jean Moulin sur le film Moulin (22 octobre 2026)",
        locator: "Midi Libre",
        text: "On retrouve la version que le bourreau Klaus Barbie a voulu imposer."
      }
    ]
  )
]

export const MOULIN_TIMELINE: ReadonlyArray<MoulinTimelineItem> = [
  {
    date: "1942-11-09",
    title: "Dulles arrive à Berne",
    detail: "Il dirige la station OSS suisse ; il finance Combat et rencontre ses émissaires.",
    sourceIds: ["MOU-021"]
  },
  {
    date: "1942-12",
    title: "Rapport Groussard",
    detail: "Moulin est présenté comme proche des communistes et possible agent soviétique.",
    sourceIds: ["MOU-018"]
  },
  {
    date: "1943-02",
    title: "L'« affaire suisse »",
    detail: "Dulles propose un financement à Combat ; Moulin parle de « trahison ».",
    sourceIds: ["MOU-017"]
  },
  {
    date: "1943-02",
    title: "Enquête de contre-espionnage",
    detail: "De Gaulle fait vérifier les accusations de Groussard ; l'enquête disculpe Moulin.",
    sourceIds: ["MOU-015"]
  },
  {
    date: "1943-06-07/08",
    title: "Hardy arrêté à Chalon",
    detail: "Il est arrêté dans le train Lyon-Paris, dans la nuit du 7 au 8 juin.",
    sourceIds: ["MOU-003"]
  },
  {
    date: "1943-06-09",
    title: "Delestraint arrêté",
    detail: "Le chef de l'Armée secrète est arrêté au métro La Muette.",
    sourceIds: ["MOU-001"]
  },
  {
    date: "1943-06-10",
    title: "Hardy ramené à Lyon",
    detail: "Barbie le ramène à Lyon, puis le relâche ; Hardy n'informe pas ses chefs.",
    sourceIds: ["MOU-015"]
  },
  {
    date: "1943-06-21",
    title: "Rafle de Caluire",
    detail: "Moulin et sept autres responsables sont arrêtés chez le docteur Dugoujon.",
    sourceIds: ["MOU-001"]
  },
  {
    date: "1943-06-23/25",
    title: "Moulin identifié et torturé",
    detail: "Il est confondu grâce à la dénonciation d'Henri Aubry sous la torture.",
    sourceIds: ["MOU-001"]
  },
  {
    date: "1943-06-29",
    title: "Rapport Kaltenbrunner",
    detail: "Le RSHA indique que Hardy, retourné, a livré le plan SNCF et contribué aux arrestations.",
    sourceIds: ["MOU-004"]
  },
  {
    date: "1943-07-08",
    title: "Mort de Jean Moulin",
    detail: "Il meurt dans un train vers l'Allemagne, entre Metz et Francfort.",
    sourceIds: ["MOU-001"]
  },
  {
    date: "1943-07-19",
    title: "Rapport Flora",
    detail: "Le Sipo-SD de Marseille désigne Hardy comme « contre-agent » du SD de Lyon.",
    sourceIds: ["MOU-003"]
  },
  {
    date: "1944-09",
    title: "Le rapport Flora est retrouvé",
    detail: "Il est découvert dans les locaux du Sipo-SD de Marseille.",
    sourceIds: ["MOU-003"]
  },
  {
    date: "1944-12-11/12",
    title: "Hardy arrêté",
    detail: "Il est arrêté au ministère des Prisonniers sur ordre de Soustelle.",
    sourceIds: ["MOU-015"]
  },
  {
    date: "1946-10",
    title: "Le rapport Kaltenbrunner est retrouvé",
    detail: "Il est découvert dans les archives des Affaires étrangères de Berlin.",
    sourceIds: ["MOU-004"]
  },
  {
    date: "1947-01-20/24",
    title: "Premier procès Hardy",
    detail: "Acquittement au bénéfice du doute par la cour de justice de la Seine.",
    sourceIds: ["MOU-007", "MOU-010"]
  },
  {
    date: "1947-03-08",
    title: "Rapport Boissarie",
    detail: "Le procureur général de Paris écrit au ministre de la Justice sur l'acquittement.",
    sourceIds: ["MOU-005"]
  },
  {
    date: "1947-03",
    title: "La fiche de wagons-lits",
    detail: "Elle prouve que Hardy a bien été arrêté à Chalon ; il admet le mensonge.",
    sourceIds: ["MOU-015"]
  },
  {
    date: "1950-04-24/05-08",
    title: "Second procès Hardy",
    detail: "Acquittement par « minorité de faveur » : quatre juges sur sept le croyaient coupable.",
    sourceIds: ["MOU-008"]
  },
  {
    date: "1964-12-19",
    title: "Panthéon",
    detail: "Les cendres de Moulin entrent au Panthéon ; Malraux prononce le discours.",
    sourceIds: ["MOU-019"]
  },
  {
    date: "1987-05-11/07-04",
    title: "Procès Barbie",
    detail: "Premier procès pour crime contre l'humanité en France ; Barbie est condamné à perpétuité.",
    sourceIds: ["MOU-022"]
  },
  {
    date: "1997",
    title: "L'affaire Aubrac",
    detail: "Le livre de Chauvy, la table ronde de Libération et le procès en diffamation relancent la polémique.",
    sourceIds: ["MOU-023"]
  },
  {
    date: "2013",
    title: "Le livre de Gelin",
    detail: "Jacques Gelin publie L'Affaire Jean Moulin : trahison ou complot ?",
    sourceIds: ["MOU-015"]
  },
  {
    date: "2019",
    title: "Le livre de Lacroix-Riz",
    detail: "La Non-épuration en France consacre un chapitre à l'affaire Hardy.",
    sourceIds: ["MOU-012"]
  },
  {
    date: "2026-10-28",
    title: "Le film Moulin",
    detail: "László Nemes sort un film sur les dix derniers jours de Moulin.",
    sourceIds: ["MOU-020"]
  },
  {
    date: "2026-11-14",
    title: "La conférence de Lacroix-Riz",
    detail: "« La vérité sur la livraison de Jean Moulin à Barbie », Café marxiste.",
    sourceIds: ["MOU-014"]
  }
]

export const MOULIN_CLAIMS: ReadonlyArray<MoulinClaim> = [
  {
    id: "LR-MOU-001",
    claim: "Les archives judiciaires ont définitivement éclairci le mystère.",
    piece: "Conférence Café marxiste, 2026",
    whatItSays: "Les dossiers des procès Hardy et le rapport Boissarie existent ; les archives allemandes désignent Hardy.",
    gap: "Les dossiers sont dispersés (La Contemporaine, Fonds Bluet, DCAJM Le Blanc, AN BB/18/7182) et le rapport Boissarie n'a pas été lu. Les historiens divergent encore. « Définitivement » est faux.",
    verdict: "tronque",
    verdictLabel: "Tronqué",
    status: "localise",
    sourceIds: ["MOU-014", "MOU-006"]
  },
  {
    id: "LR-MOU-002",
    claim: "L'accord entre Barbie et les chefs de Combat est prouvé.",
    piece: "Conférence Café marxiste, 2026",
    whatItSays: "Les rapports allemands désignent Hardy ; le rapport Boissarie, selon un commentaire, évoque un accord avec Bénouville et Frenay.",
    gap: "Aucun document d'accord n'est produit. Les rapports allemands désignent Hardy, pas Frenay ni Bénouville. Le rapport Boissarie est un acte du parquet, pas un acte des parties.",
    verdict: "tronque",
    verdictLabel: "Non établi",
    status: "localise",
    sourceIds: ["MOU-005", "MOU-003", "MOU-004"]
  },
  {
    id: "LR-MOU-003",
    claim: "Dulles, chef de l'OSS-Europe, a supervisé l'élimination.",
    piece: "Conférence Café marxiste, 2026",
    whatItSays: "Dulles dirige la station OSS de Berne ; il finance Combat.",
    gap: "Dulles n'était pas chef de l'OSS-Europe : il dirigeait la station de Berne. Le financement de Combat est documenté ; la supervision de l'opération ne l'est pas.",
    verdict: "erreur_factuelle",
    verdictLabel: "Erreur factuelle",
    status: "lu",
    sourceIds: ["MOU-021", "MOU-016"]
  },
  {
    id: "LR-MOU-004",
    claim: "Barbie et Combat ont éliminé Delestraint et Moulin.",
    piece: "Conférence Café marxiste, 2026",
    whatItSays: "Delestraint est arrêté le 9 juin, Moulin le 21 juin ; le mobile anticommuniste est documenté.",
    gap: "La coïncidence et le mobile sont réels ; aucune décision d'élimination n'est produite. Le mobile ne prouve pas la décision.",
    verdict: "tronque",
    verdictLabel: "Hypothèse",
    status: "localise",
    sourceIds: ["MOU-013", "MOU-018"]
  },
  {
    id: "LR-MOU-005",
    claim: "Boissarie, dans son rapport du 8 mars 1947, avoue qu'il fallait étouffer la vérité.",
    piece: "AN, BB/18/7182, 8 BL 4173",
    whatItSays: "L'inventaire décrit le dossier « René Hardy, impliqué dans l'affaire de Caluire et l'arrestation de Jean Moulin, 1946-1947 ».",
    gap: "La cote est réelle et vérifiée. Le contenu n'est pas numérisé et n'a pas été lu. Le rapport est un acte du parquet, pas un aveu judiciaire.",
    verdict: "tronque",
    verdictLabel: "À vérifier",
    status: "localise",
    sourceIds: ["MOU-005", "MOU-006", "MOU-011"]
  },
  {
    id: "LR-MOU-006",
    claim: "René Hardy est un traître avéré.",
    piece: "Conférence Café marxiste, 2026",
    whatItSays: "Les rapports allemands le désignent ; la fiche de wagons-lits prouve son mensonge ; deux juridictions l'ont acquitté.",
    gap: "« Avéré » est plus fort que « fortement probable » : les deux acquittements de 1947 et 1950 ne sont pas effacés. La culpabilité historique est probable ; la culpabilité pénale n'a pas été établie.",
    verdict: "tronque",
    verdictLabel: "Tronqué",
    status: "lu",
    sourceIds: ["MOU-003", "MOU-004", "MOU-007"]
  },
  {
    id: "LR-MOU-007",
    claim: "Le BCRA connaissait la trahison dès juin 1943.",
    piece: "Conférence Café marxiste, 2026",
    whatItSays: "Les enquêtes du BCRA sur Hardy (rapports Porte et Bouchinet-Serreulles) datent de juillet-août 1943.",
    gap: "La chronologie est décalée d'un mois. Les rapports du BCRA ne sont pas lus ; ils sont localisés au SHD (GR 28 P) et aux AN (AG/3(2)).",
    verdict: "erreur_factuelle",
    verdictLabel: "Erreur de date",
    status: "a_localiser",
    sourceIds: ["MOU-014", "MOU-002"]
  },
  {
    id: "LR-MOU-008",
    claim: "Les chefs de Combat ont pactisé avec la Gestapo.",
    piece: "Lacroix-Riz 2019, chapitre p. 367",
    whatItSays: "Le rapport Groussard, le financement OSS de Combat, la politique des procès.",
    gap: "Le mobile est documenté ; le pacte n'est pas produit. Le titre du chapitre parle de « preuves formelles », mais aucun document d'accord n'est cité dans les sources publiques consultées.",
    verdict: "tronque",
    verdictLabel: "Non établi",
    status: "localise",
    sourceIds: ["MOU-012", "MOU-018", "MOU-016"]
  },
  {
    id: "LR-MOU-009",
    claim: "Frenay recevait des valises de billets d'Allen Dulles.",
    piece: "Le Figaro 2023 / Bénouville 1946",
    whatItSays: "Bénouville écrit : « quatre ou cinq millions en billets de cinq mille francs » dans ses poches, à chaque voyage ; le financement OSS de Combat est documenté.",
    gap: "Le financement de Combat est réel. Les « valises » sont une image ; Bénouville parle de ses poches. La réception personnelle par Frenay n'est pas établie.",
    verdict: "confirme",
    verdictLabel: "Financement confirmé, valises non",
    status: "lu",
    sourceIds: ["MOU-016", "MOU-017"]
  },
  {
    id: "LR-MOU-010",
    claim: "Moulin a été éliminé parce qu'il s'appuyait sur les communistes.",
    piece: "Le Monde diplomatique, 2013",
    whatItSays: "Le rapport Groussard (fin 1942) présente Moulin comme proche des communistes ; de Gaulle ordonne une enquête en février 1943, qui le disculpe ; le plan AMGOT est réel.",
    gap: "Le motif est documenté ; la causalité ne l'est pas. Aucune pièce ne lie l'AMGOT, le PCF et Caluire dans une décision.",
    verdict: "tronque",
    verdictLabel: "Hypothèse",
    status: "localise",
    sourceIds: ["MOU-013", "MOU-018"]
  },
  {
    id: "LR-MOU-011",
    claim: "Les procès Hardy ont été truqués.",
    piece: "Lacroix-Riz 2019, pp. 361-373",
    whatItSays: "Gelin documente la manipulation des deux procès : faux alibi, témoignages orientés, « minorité de faveur » en 1950.",
    gap: "La manipulation est documentée par Gelin ; « truqués » généralise. Les archives des procès (La Contemporaine, Fonds Bluet, DCAJM) n'ont pas été lues.",
    verdict: "confirme",
    verdictLabel: "Manipulation documentée",
    status: "lu",
    sourceIds: ["MOU-015", "MOU-007", "MOU-008"]
  },
  {
    id: "LR-MOU-012",
    claim: "La justice a couvert Hardy pour protéger Frenay et Bénouville.",
    piece: "AN BB/18/7182 / contexte politique",
    whatItSays: "Le rapport Boissarie, la tactique de la chose jugée, le soutien de Combat à Hardy.",
    gap: "Les effets de la couverture sont documentés (acquittements, peur du scandale, soutien de Combat). La décision de couvrir n'est pas prouvée ; le dossier Boissarie reste à lire.",
    verdict: "tronque",
    verdictLabel: "Effets documentés, décision non prouvée",
    status: "localise",
    sourceIds: ["MOU-005", "MOU-012"]
  }
]

export const MOULIN_ARCHIVES: ReadonlyArray<MoulinArchiveRow> = [
  {
    archive: "Archives nationales (Pierrefitte)",
    cote: "BB/18/7182 (8 BL 4173) & BB/18/7215 (8 BL 5669)",
    what: "Dossier Hardy-Caluire (1946–1947, non indexé nominativement en SIV) ; rapport Boissarie du 8 mars 1947. Dossier Barbie 8 BL 5669 emprunté par la Chancellerie le 20 oct. 1971.",
    status: "localise",
    sourceIds: ["MOU-005", "MOU-006", "MOU-028"]
  },
  {
    archive: "La Contemporaine (Nanterre)",
    cote: "F/RES/0334/11 ; F/RES/0335/5 ; F/RES/0335/6",
    what: "Dossiers de la cour de justice de la Seine, ministère public c/ René Hardy, 20–24 janvier 1947 (3 cartons librement consultables).",
    status: "localise",
    sourceIds: ["MOU-007"]
  },
  {
    archive: "Archives nationales (Pierrefitte)",
    cote: "334AP/24 & 334AP/50 (Bluet) ; 72AJ/36, 47, 48, 233, 234, 524, 1910",
    what: "Sténographies des deux procès Hardy ; rapport Bouchinet-Serreulles sur Caluire (27 juil. 1943, 72AJ/234) ; photo des aveux Hardy du 24 mars 1947 (72AJ/1910).",
    status: "localise",
    sourceIds: ["MOU-008", "MOU-028"]
  },
  {
    archive: "DCAJM (Le Blanc)",
    cote: "7 cartons du 2e procès (ex. carton VI A)",
    what: "Dossiers du tribunal militaire permanent, procès de 1950 (fermé fin 2019–oct. 2024 pour amiante ; reprise progressive annoncée en oct. 2024).",
    status: "a_localiser",
    sourceIds: ["MOU-009"]
  },
  {
    archive: "SHD (Vincennes)",
    cote: "GR 28 P 3 180 (Combat) ; GR 28 P 11/49 (13626) & 61 (4381) ; GR 28 P 11/75 (311)",
    what: "Double dossier BCRA de René Hardy (sous son nom et sous l'alias LEGAT, André) ; dossier allemand sur la pénétration de Combat par l'Abwehr de Dijon ; câbles Rex/Bip (GR 28 P 5).",
    status: "localise",
    sourceIds: ["MOU-028"]
  },
  {
    archive: "PA/AA (Berlin) & Bundesarchiv",
    cote: "Inland II g, Inl. II 26/3 Bd. XI (N. 327870–327875) ; BArch N 1586, B 162/3399 & 30162",
    what: "Rapports Kaltenbrunner I & II (lus via AN 72AJ/36/II/24 a-d) ; Papiers Schleier ; fonds judiciaires allemands d'après-guerre (aucun dossier SS de 1943 sur Caluire).",
    status: "lu",
    sourceIds: ["MOU-004", "MOU-024"]
  },
  {
    archive: "The National Archives (Kew, UK)",
    cote: "HS 6/421 ; HS 9/1070/6 ; HS 9/542/8 ; KV 6/17 & 24 ; HS 8/897/36 ; WO 208/5246",
    what: "Arrestation de REX (HS 6/421), dossiers Moulin et Frenay, enquêtes MI5 sur Combat (KV 6/17) et REX (KV 6/24), lettres Churchill/Selborne (numérisées), suivi britannique de Barbie en 1947.",
    status: "localise",
    sourceIds: ["MOU-026"]
  },
  {
    archive: "US DOJ / NARA (College Park) / CIA CREST",
    cote: "Rapport Allan Ryan (2 août 1983, lu) ; RG 226 (Entries 92, 123, 134, 190, 210, 216) ; RG 263 (Barbie)",
    what: "Rapport Ryan (recrutement CIC ~18 avril 1947, 0 mention Dulles) ; station OSS Berne / Dulles Notebooks (accord Combat 4 avril 1943) ; CIA Name File Barbie (Breitman 2001).",
    status: "lu",
    sourceIds: ["MOU-025", "MOU-027", "MOU-021"]
  },
  {
    archive: "Archives départementales du Rhône & Bouches-du-Rhône",
    cote: "AD BdR 56 W 14 (Flora) ; AD Rhône 4544W2 & 42, III/234 (Stengritt 1949), 182W269, 5225W1-9",
    what: "Rapport Flora (19 juil. 1943) ; procès Barbie 1987 ; copie du procès Hardy 1950 (4544W42) ; lettre du préfet régional à Laval (23 juin 1943).",
    status: "localise",
    sourceIds: ["MOU-003", "MOU-022"]
  }
]

export const MOULIN_FOREIGN_FINDINGS: ReadonlyArray<MoulinForeignFinding> = [
  {
    country: "Archives allemandes",
    period: "1943–1991 · PA AA, BArch, AD BdR, AN 72AJ",
    headline: "Une opération policière en chaîne — et Frenay traité en cible n° 1",
    keyCotes: "Inland II g, Inl. II 26/3 Bd. XI (AN 72AJ/36/II/24 a-d) ; AD BdR 56 W 14 ; BArch N 1586 & B 162",
    whatItProves:
      "Deux services distincts convergent : Kaltenbrunner II (29 juin 1943, lu) décrit le « jeu d'agents » (Spiel) et la « volonté de collaborer » (Willigkeit zur Mitarbeit) de Hardy ; Flora (19 juil. 1943) le qualifie de Gegenagent (contre-agent). Le point de départ est la saisie de 15 dossiers de l'AS à Lyon le 13 mars 1943 puis le retournement de Multon et le rôle de Moog (K 30 / Abwehr Dijon).",
    whatItRefutes:
      "Contredit l'idée d'un pacte Barbie–Combat : Kaltenbrunner I (27 mai 1943) désigne « le capitaine Fresnay » comme chef principal de l'AS gaulliste et cible prioritaire ; Flora inscrit Frenay sur sa liste de dirigeants recherchés. Aucune archive allemande ne mentionne un accord avec Combat ou Dulles, ni de fiche Abwehr IIIF sur Lydie Bastien.",
    status: "lu",
    sourceIds: ["MOU-003", "MOU-004", "MOU-024"]
  },
  {
    country: "Archives britanniques",
    period: "1942–1983 · The National Archives (Kew)",
    headline: "Tensions financières et enquêtes MI5 en 1943, aucune pièce sur un complot",
    keyCotes: "HS 6/421 (REX) ; HS 9/1070/6 (Moulin) ; HS 9/542/8 (Frenay) ; KV 6/17 (Combat) ; KV 6/24 (REX) ; HS 8/897/36 ; WO 208/5246",
    whatItProves:
      "La quasi-totalité des cotes sont ouvertes à Kew (vérifiées sur API Discovery). Elles attestent la crise aiguë des financements (correspondance Churchill–Selborne du 19 juin 1943, numérisée en HS 8/897/36), l'enquête du MI5 sur la sécurité interne de Combat en 1943 (KV 6/17) et le suivi britannique de Barbie en 1947 (WO 208/5246).",
    whatItRefutes:
      "Vérifié absent de HS 9 : aucun dossier personnel pour Hardy, Bénouville, Delestraint ou Groussard. Les historiens ayant dépouillé Kew (Azéma & Veillon 1994, Clinton 2002) confirment l'absence de toute pièce directe sur Hardy à Caluire ou de complicité alliée.",
    status: "localise",
    sourceIds: ["MOU-026", "MOU-002"]
  },
  {
    country: "Archives américaines",
    period: "1942–2001 · US DOJ (Rapport Ryan 1983), NARA RG 226/263, CIA CREST",
    headline: "Le télescopage chronologique 1943 / 1947 démonté sur archives",
    keyCotes: "Rapport Allan Ryan (DOJ, 2 août 1983, lu) ; NARA RG 226 (Entries 92, 123, 134, 216) ; RG 263 (Breitman 2001)",
    whatItProves:
      "L'accord financier OSS–Combat du 4 avril 1943 à Berne est réel (RG 226), tout comme le scandale d'État de la protection de Barbie par le CIC de l'US Army d'avril 1947 à mars 1951 (recruté ~18 avril 1947, refus d'extradition 4 mai 1950, mensonges à HICOG, exfiltration par la rat line le 23 mars 1951).",
    whatItRefutes:
      "De juillet 1945 à février 1947, Américains et Britanniques traquaient Barbie (CROWCASS, Marburg août 1946, Hambourg nov. 1946, Operation Selection Board 23 fév. 1947). Dans les 224 pages du Rapport Ryan et dans le CIA Name File de Barbie : Dulles = 0 occurrence, OSS = 1 seule. Il n'y a aucune trace d'un lien OSS/Dulles–Barbie en 1943.",
    status: "lu",
    sourceIds: ["MOU-025", "MOU-027", "MOU-021"]
  }
]

export const MOULIN_THESES: ReadonlyArray<MoulinThesisRow> = [
  {
    id: "TH-01",
    title: "1. Infiltration mécanique & imprudences (sans trahison délibérée de Hardy)",
    authors: "Me Maurice Garçon (1950), Albert Camus (Combat, 30 déc. 1944), Henri Frenay (1973), anciens de Combat en 1947",
    mechanism: "Infiltration massive des MUR (Multon, Moog) et entorses sécuritaires ; rapports allemands récusés comme intoxications ennemies.",
    strengths: "Infiltration réelle (affaire Flora) et fautes graves de cloisonnement à Caluire.",
    flaws: "Alibi de 1947 détruit en mars 1947 (fiche Wagons-Lits + témoin Cressol ; Garçon reconnaît le mensonge) ; aveu tactique de Hardy le 25 avril 1950 ; convergence Flora + Kaltenbrunner II.",
    verdict: "refute",
    verdictLabel: "Réfutée sur l'alibi",
    sourceIds: ["MOU-007", "MOU-029", "MOU-015"]
  },
  {
    id: "TH-02",
    title: "2. Trahison individuelle (ou responsabilité objective) de Hardy retourné après Chalon",
    authors: "J.-P. Azéma & D. Veillon (1994), D. Cordier (1989–99), L. Douzou (2005, 2023), O. Wieviorka (2013), Levisse-Touzé (2023), F. Grenard (2025), B. Vergez-Chaignon (2025), O. Vallade (2023)",
    mechanism: "Arrêté les 7–8 juin, remis à Barbie le 10, Hardy accepte un marché ou croit « finasser », tait son arrestation, sert de « poisson-pilote » à Caluire et s'évade sans menottes.",
    strengths: "Seule thèse rendant compte de Kaltenbrunner II (Spiel), Flora (Gegenagent), du mensonge de Chalon, de la venue non prévue et de l'évasion singulière sans postuler un pacte introuvable.",
    flaws: "Les historiens reconnaissent l'absence de preuve formelle absolue sur le degré exact d'intentionnalité entre le 10 et le 21 juin (Azéma & Veillon 1994, p. 141).",
    verdict: "confirme",
    verdictLabel: "Consensus universitaire",
    sourceIds: ["MOU-002", "MOU-024", "MOU-029", "MOU-033"]
  },
  {
    id: "TH-03",
    title: "3. Manipulation par Lydie Bastien (« la diabolique de Caluire »)",
    authors: "Pierre Péan (La Diabolique de Caluire, juin 1999) ; partiellement Jacques Gelin (2013)",
    mechanism: "Lydie Bastien, maîtresse de Hardy dès janv. 1943, aurait été agent de l'Abwehr IIIF puis liée à Harry Stengritt, piégeant Hardy et verrouillant sa défense fin 1944.",
    strengths: "Emprise psychologique réelle sur Hardy ; activisme documenté auprès des témoins fin 1944 et choix de Me Garçon.",
    flaws: "Aucune fiche ni dossier allemand (BArch, BA-MA, PA AA, SHD) ne prouve son appartenance à l'Abwehr IIIF ou au SD ; repose sur des confidences posthumes recueillies par son exécuteur testamentaire (L. Douzou, Le Monde, 1999).",
    verdict: "tronque",
    verdictLabel: "Non prouvée sur archives",
    sourceIds: ["MOU-015", "MOU-031"]
  },
  {
    id: "TH-04",
    title: "4. Complot interne anticommuniste (Combat + Barbie + OSS/Dulles)",
    authors: "Annie Lacroix-Riz (2019, 2026) · Jacques Gelin (2013, hypothèse ouverte non tranchée) · Jean-Pierre Delvigne (L'Harmattan, oct. 2025)",
    mechanism: "Pacte anticommuniste entre Barbie, Hardy, Frenay et Bénouville sous l'œil d'Allen Dulles pour éliminer Moulin et Delestraint, étouffé après-guerre par Boissarie (AN BB/18/7182).",
    strengths: "Financement OSS–Combat réel (4 avril 1943), rapport Groussard (fin 1942), trucage documenté des deux procès (Gelin) et couverture politique.",
    flaws: "Aucune trace d'accord dans les archives DE, UK ou US ; Frenay est cible n° 1 dans Kaltenbrunner I et Flora ; télescopage chronologique entre OSS–Combat (1943) et CIC–Barbie (avril 1947, Rapport Ryan) ; biais de source relevé par Gilles Morin (2020).",
    verdict: "tronque",
    verdictLabel: "Accord non établi",
    sourceIds: ["MOU-012", "MOU-014", "MOU-025", "MOU-030", "MOU-005"]
  },
  {
    id: "TH-05",
    title: "5. « Lâchage », rivalités internes (BCRA / Passy / Brossolette) & contre-enquêtes atypiques",
    authors: "Jacques Baynac (1998 ; 7 fév. 2007, qui disculpe Hardy) ; Pierre Péan (Vies et morts de Jean Moulin, nov. 1998, qui incrimine Hardy)",
    mechanism: "Baynac imagine une filature de Moulin après un contact américain en Avignon le 19 juin 1943 ; Péan (1998) inscrit la trahison de Hardy dans une guerre avec Passy et Brossolette à Londres.",
    strengths: "Documente la violence réelle des conflits politiques entre Moulin, Combat et le tandem Passy–Brossolette au printemps 1943.",
    flaws: "Baynac réfuté sur archives RAF par Cordier (1999) : l'agent américain supposé rencontré le 19 juin n'a été parachuté que le 20 juin, et une filature aurait livré l'identité de Moulin dès le 21. Péan 1998 critiqué pour sa méthode de « thriller » (J.-M. Guillon, 1999).",
    verdict: "refute",
    verdictLabel: "Réfutée (Baynac) / contestée",
    sourceIds: ["MOU-031", "MOU-015"]
  },
  {
    id: "TH-06",
    title: "6. Jean Moulin « cryptocommuniste » ou « agent soviétique »",
    authors: "Henri Frenay (L'Énigme Jean Moulin, 1977) ; Thierry Wolton (Le Grand Recrutement, 1993)",
    mechanism: "Moulin aurait servi les intérêts du PCF voire du renseignement soviétique via Henri Robinson (« Harry ») depuis le cabinet Pierre Cot.",
    strengths: "Rappelle involontairement l'ancrage antifasciste de Moulin et son pragmatisme pour intégrer le PCF au CNR.",
    flaws: "Réfutée définitivement (1993–1994) par Daniel Cordier, Pierre Vidal-Naquet (Le Trait empoisonné : « investigation frauduleuse ») et le colloque IHTP (Bédarida : « l'insinuation remplace la preuve »). Contact avec Robinson mené sur ordre de Londres.",
    verdict: "refute",
    verdictLabel: "Réfutée sur pièces",
    sourceIds: ["MOU-031", "MOU-018"]
  },
  {
    id: "TH-07",
    title: "7. La piste Raymond et Lucie Aubrac (« Testament de Barbie »)",
    authors: "Klaus Barbie & Me Jacques Vergès (mémoire de 63 p., 4 juil. 1990) ; Gérard Chauvy (Aubrac, Lyon 1943, mars 1997)",
    mechanism: "Raymond Aubrac aurait été retourné dès mars 1943 et Lucie Aubrac aurait livré Caluire par téléphone.",
    strengths: "A conduit les historiens à distinguer chronologie archivistique et reconstructions mémorielles dans les récits des Aubrac.",
    flaws: "Réfutée unanimement par la table ronde de Libération (17 mai 1997) et par Barbie lui-même (en 1948, 1972 et 1979 il accusait Hardy) ; condamnation définitive pour diffamation (400 000 F ; Cassation 2000 ; CEDH 29 juin 2004).",
    verdict: "refute",
    verdictLabel: "Calomnie réfutée (CEDH 2004)",
    sourceIds: ["MOU-023", "MOU-032"]
  }
]

export const MOULIN_PSEUDO_MYSTERY: ReadonlyArray<MoulinPseudoMysteryEpisode> = [
  {
    date: "Juin 1999",
    media: "TGI Paris — Affaire Claude Berri / Lucie Aubrac",
    headline: "Le verrou juridique : mention obligatoire des deux acquittements",
    mechanism:
      "Condamné à 40 000 F sur plainte de la famille Hardy, le film Lucie Aubrac doit afficher les deux acquittements de Hardy sur tout support. Conséquence mécanique : les médias accole désormais « deux fois acquitté → donc mystère entier ».",
    correction:
      "L'acquittement de 1947 reposait sur un alibi mensonger (démenti en mars 1947) et celui de 1950 fut acquis à la minorité de faveur (4 juges pour la culpabilité contre 3).",
    sourceIds: ["MOU-032", "MOU-007"]
  },
  {
    date: "Janvier 2003",
    media: "TF1 — Téléfilm Jean Moulin, une affaire française",
    headline: "8,85 millions de téléspectateurs et le repli sur « il y a un mystère »",
    mechanism:
      "Le téléfilm de Pierre Aknine suggère une responsabilité de Bénouville. Attaqué par Jacques Baumel, Étienne Mougeotte (TF1) se réfugie dans la formule : « sur l'arrestation, il y a un mystère ».",
    correction:
      "Le débat télévisé confond incertitude sur la chaîne politique (Bénouville/Frenay) et doute sur le rôle opérationnel de Hardy.",
    sourceIds: ["MOU-032"]
  },
  {
    date: "Mai 2013",
    media: "Le Point, Le Nouvel Obs, Le Progrès (70e anniversaire)",
    headline: "« C'est notre assassinat de JFK à nous »",
    mechanism:
      "À l'occasion du livre de Jacques Gelin et du 70e anniversaire, la presse hebdomadaire dramatise Caluire en « point aveugle » et en polar insoluble.",
    correction:
      "Jean-Pierre Azéma dénonce une « affaire parasite » qui réduit la mission politique de Jean Moulin à un fait divers policier.",
    sourceIds: ["MOU-033", "MOU-015"]
  },
  {
    date: "Juin 2023",
    media: "France Info, Le Figaro, Le Point, Toute l'Histoire (80e anniversaire)",
    headline: "« Aujourd'hui encore, le mystère reste entier »",
    mechanism:
      "Reprise en boucle du cliché du « mystère entier » et documentaires promettant « la vérité retrouvée » sans apporter d'archive neuve (épinglé par Télérama le 7 juin 2023).",
    correction:
      "Olivier Vallade (CNRS / Mémorha, Tribune de Lyon, 13 juin 2023) tranche : « Non, on ne peut plus parler d'un mystère. […] Ce qui est certain, c'est qu'il [Hardy] a été le \"poisson-pilote\" ! »",
    sourceIds: ["MOU-033", "MOU-011"]
  },
  {
    date: "Mai 2025",
    media: "La Tribune Dimanche, TF1 Info, Le Point — Bandes Barbie / Heidemann",
    headline: "14 heures d'enregistrements de 1979 exhumées à Stanford",
    mechanism:
      "Une partie de la couverture relaye avec peu de recul les dénégations du bourreau (« Il n'a pas été torturé », thèse du suicide en cellule), tout en confirmant que Barbie incriminait alors Hardy.",
    correction:
      "Stéphane Nivet et Laurent Joly (CNRS, Ouest-France, mai 2025) recadrent aussitôt : « Klaus Barbie ment tout le temps, il se justifie, il minore. »",
    sourceIds: ["MOU-033"]
  },
  {
    date: "Octobre 2026",
    media: "Film Moulin de László Nemes (sortie 28 oct. 2026) & presse culturelle",
    headline: "Un scénario sans historien qui recycle la version de Barbie",
    mechanism:
      "Écrit par Olivier Demangel sans historien (Nemes n'évoquant un conseiller que sur le plateau), le film réduit Moulin à un huis clos de torture, invente une comtesse de Forez et reprend la tentative de suicide en cellule issue de la version Barbie.",
    correction:
      "Colère de la famille Moulin (Midi Libre, 22 oct. 2026 : « On retrouve la version que le bourreau Klaus Barbie a voulu imposer ») et de l'historien Thomas Rabino (Marianne, 27 oct. 2026).",
    sourceIds: ["MOU-020", "MOU-033"]
  }
]

export const MOULIN_FACTS: ReadonlyArray<MoulinFactRow> = [
  {
    question: "La réunion de Caluire a-t-elle eu lieu ?",
    answer: "Oui : le 21 juin 1943, chez le docteur Dugoujon, à Caluire-et-Cuire, avec Moulin, Lassagne, Larat, Lacaze, Aubry, Schwarzfeld, Aubrac et Hardy.",
    sourceIds: ["MOU-001", "MOU-002"]
  },
  {
    question: "Hardy était-il présent alors qu'il n'était pas convoqué ?",
    answer: "Oui : il a été incité à venir par Bénouville, appuyé par Bourdet et Baumel, pour défendre les intérêts de Combat ; Moulin n'était pas au courant.",
    sourceIds: ["MOU-001", "MOU-015"]
  },
  {
    question: "Hardy a-t-il été arrêté puis relâché avant Caluire ?",
    answer: "Oui : arrêté dans le train Lyon-Paris à Chalon dans la nuit du 7 au 8 juin, ramené à Lyon par Barbie le 10 juin, relâché. Il n'en a pas informé ses chefs.",
    sourceIds: ["MOU-003", "MOU-015"]
  },
  {
    question: "Les rapports allemands désignent-ils Hardy ?",
    answer: "Oui : le rapport Flora le présente comme « contre-agent » du SD de Lyon ; le rapport Kaltenbrunner dit qu'il a livré le plan SNCF et contribué aux arrestations.",
    sourceIds: ["MOU-003", "MOU-004"]
  },
  {
    question: "Hardy a-t-il été acquitté ?",
    answer: "Oui, deux fois : en 1947, au bénéfice du doute ; en 1950, par « minorité de faveur » (quatre juges sur sept le croyaient coupable).",
    sourceIds: ["MOU-007", "MOU-008"]
  },
  {
    question: "Un accord Barbie-Combat-Dulles est-il documenté ?",
    answer: "Non : le financement OSS de Combat et le conflit avec Moulin sont documentés ; aucun document ne montre un accord d'élimination.",
    sourceIds: ["MOU-016", "MOU-017", "MOU-005"]
  }
]

export const getMoulinSourceById = (id: string): SourcePiece | undefined =>
  MOULIN_SOURCES.find((source) => source.id === id)
