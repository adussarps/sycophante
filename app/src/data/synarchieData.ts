import type { RawExcerpt, SourcePiece } from "../framework/types.ts"

export interface SynarchieClaim {
  readonly id: string
  readonly claim: string
  readonly piece: string
  readonly whatItSays: string
  readonly gap: string
  readonly verdict: "confirme" | "tronque" | "erreur_factuelle" | "refute"
  readonly status: "a_localiser" | "localise" | "lu" | "confronte"
  readonly sourceIds: ReadonlyArray<string>
}

export interface SynarchieTimelineItem {
  readonly date: string
  readonly title: string
  readonly detail: string
  readonly sourceIds: ReadonlyArray<string>
}

export interface SynarchieRealMythRow {
  readonly real: string
  readonly myth: string
  readonly sourceIds: ReadonlyArray<string>
}

export interface SynarchieUseRow {
  readonly actor: string
  readonly period: string
  readonly use: string
  readonly cost: string
  readonly sourceIds: ReadonlyArray<string>
}

export interface SynarchieForeignRow {
  readonly archive: string
  readonly cote: string
  readonly what: string
  readonly status: "a_localiser" | "localise" | "lu" | "confronte"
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

export const SYNARCHIE_SOURCES: ReadonlyArray<SourcePiece> = [
  p(
    "SYN-001",
    "Académie française, « Synarchie » & Saint-Yves d'Alveydre, Mission actuelle des souverains (1882)",
    "Dictionnaire de l'Académie française, 9e éd., notice « Synarchie » ; Saint-Yves d'Alveydre, Mission actuelle des souverains, 1882, p. 419-420",
    "Académie française / Internet Archive",
    "1882 / notice 2026",
    "Notice lexicographique + traité politique",
    "trace",
    "lu",
    "https://www.dictionnaire-academie.fr/article/A9S3870",
    "Le mot vient du grec sunarkhia, « pouvoir commun ; magistrature collective ». Chez Saint-Yves d'Alveydre, il désigne une utopie tripartite publique : trois chambres sociales (Enseignement, Justice, Économie) et un « Gouvernement général purement scientifique ». Rien de secret, rien de financier.",
    "La notice de l'Académie est une source secondaire de référence ; le texte de 1882 est lu via l'OCR de l'Internet Archive. La doctrine ne prouve pas l'existence d'une société secrète de financiers.",
    [
      {
        label: "Académie française — étymologie et définition",
        locator: "notice A9S3870",
        text: "Emprunté du grec sunarkhia, « pouvoir commun ; magistrature collective », dérivé de sunarkhein, « diriger conjointement ; participer au pouvoir ». […] Forme de régime théorisée à la fin du XIXe siècle par Alexandre Saint-Yves d'Alveydre, dans laquelle le pouvoir législatif est détenu par trois chambres élues formées de représentants de l'enseignement, de la justice et de l'économie."
      },
      {
        label: "Saint-Yves — la Synarchie comme gouvernement général",
        locator: "Mission actuelle des souverains, 1882, p. 419-420",
        text: "Cette Théocratie, appuyée sur les trois Conseils européens, […] formera au-dessus de nos nations, de nos États, de nos gouvernements, quelle que soit leur forme, un Gouvernement général purement scientifique, dont le nom caractéristique est : SYNARCHIE."
      }
    ],
    "L'extension péjorative du mot (« groupe d'influence occulte ») est postérieure et date de Vichy.",
    "https://archive.org/details/missionactuelle00dalgoog"
  ),
  p(
    "SYN-002",
    "Saint-Yves d'Alveydre, La France vraie (1887)",
    "BnF, La France vraie, C. Lévy, 1887, 2 t. en 1 vol. ; HathiTrust uc1.a0001054410",
    "BnF / HathiTrust",
    "1887",
    "Traité politique",
    "trace",
    "localise",
    "https://catalogue.bnf.fr/ark:/12148/cb31285775j",
    "Synthèse de la doctrine synarchique : trois chambres sociales, trois pouvoirs politiques, subordination du pouvoir à l'autorité, gouvernement théocratique. L'ouvrage est public et diffusé ; il n'a rien d'une conspiration. La notice BnF présente Saint-Yves comme un écrivain, poète et érudit ; elle ne mentionne pas l'École polytechnique.",
    "Édition de 1887 localisée mais non lue intégralement ; la citation sur la « loi de l'organisation normale des Sociétés » est reproduite par la littérature secondaire.",
    [
      {
        label: "La Synarchie comme loi de l'histoire",
        locator: "t. 1, ch. 5, p. 113 (citation reproduite)",
        text: "La loi qui, étant celle de l'organisation normale des Sociétés, est du même coup la loi de l'Histoire."
      }
    ],
    undefined,
    "https://hdl.handle.net/2027/uc1.a0001054410"
  ),
  p(
    "SYN-003",
    "Ordre martiniste et synarchique (Victor Blanchard, 1920-1922)",
    "Journal officiel, 11 novembre 1920, p. 18103 ; L'Avenir, 11 mars 1921, p. 1 ; notices martinistes",
    "Gallica / site de Jean-Louis Boutin / Freemasonry Wiki",
    "1920-1922",
    "Déclaration d'association + presse + notices",
    "trace",
    "lu",
    "https://www.boutin-jl.fr/lcsm/calendrier/1920-1929/518-1921-lavenir-petites-chapelles",
    "Le 3 novembre 1920, Victor Blanchard déclare l'Union générale des Martinistes et des Synarchistes, qui devient l'Ordre martiniste et synarchique (OMS). C'est un petit groupe occultiste, sans pouvoir financier, qui entre en sommeil dès 1922. Il fournit au mythe une date et un vocabulaire, pas une organisation de financiers.",
    "Les notices martinistes sont des sources internes au milieu ; la date exacte de la fondation varie selon les auteurs. L'OMS n'est pas le MSE.",
    [
      {
        label: "L'Avenir, 11 mars 1921 — « Petites chapelles »",
        locator: "p. 1",
        text: "L'Ordre Martiniste et Synarchique a repris officiellement ses travaux… Sa première tenue a été consacrée à l'inauguration solennelle et rituélique du Suprême Collège de Synarchie initiatique d'Occident… Pour le Directoire Suprême, Victor Blanchard, Souverain Grand Maître de l'Ordre Martiniste et Synarchique."
      }
    ],
    "Le mythe de 1941 a besoin d'une date ancienne : l'OMS lui fournit 1922, mais ce n'est pas le MSE.",
    "https://gallica.bnf.fr/ark:/12148/bpt6k6387845n/f79.image"
  ),
  p(
    "SYN-004",
    "Pacte synarchique révolutionnaire pour l'Empire français (document, années 1930)",
    "AN F/7/15343 ; reproduction intégrale dans Raoul Husson (Geoffroy de Charnay), Synarchie, panorama de 25 années d'activité occulte, Paris, Médicis, 1946",
    "Archives nationales / CCFr / Le Canard républicain",
    "années 1930 (attribution contestée) ; éd. 1946",
    "Programme politique (13 principes, 598 propositions)",
    "trace",
    "localise",
    "https://ccfr.bnf.fr/portailccfr/ark:/16871/00110789615",
    "Document réel : un volume photocopié d'une centaine de pages, à couverture dorée, portant les initiales MSE et CSR, avec 13 principes et 598 propositions. Programme corporatif, technocratique et impérial. Son attribution est contestée : Coutrot (Lacroix-Riz), les Veilleurs (Dard), une secte martiniste (Kuisel). Un programme n'est pas une organisation.",
    "L'original n'a pas été consulté ; le dossier s'appuie sur la reproduction de Husson (1946), sur les extraits publiés par Le Canard républicain et sur les descriptions de Dard, Kuisel et Tompkins.",
    [
      {
        label: "Proposition 255 — la « révolution préventive »",
        locator: "Pacte, proposition 255",
        text: "La révolution préventive doit donc être installée au cœur de l'État et servie par une élite synarchiste dans un plein esprit de sacrifice."
      },
      {
        label: "Proposition 344 — la profession organisée",
        locator: "Pacte, proposition 344",
        text: "La profession organisée et hiérarchisée est l'instrument capital de la révolution synarchiste effective : son meilleur moyen technique."
      }
    ],
    "Le Pacte est le programme du MSE pour Lacroix-Riz, mais aucun acte de fondation ni registre d'adhésions ne l'accompagne.",
    "https://www.xn--lecanardrpublicain-jwb.net/spip.php?article546="
  ),
  p(
    "SYN-005",
    "Note du docteur Henri Martin pour Pétain (mai 1941)",
    "AN F/7/15343 ; dossier « Le Dr Martin et la Synarchie » ; description Kuisel 1970 et Tompkins 2018",
    "Archives nationales",
    "mai 1941",
    "Note de renseignement",
    "trace",
    "localise",
    "https://portal.ehri-project.eu/units/fr-002374-3w_217_3w_250-d_2-6-1",
    "Le docteur Henri Martin, ancien dirigeant de la Cagoule, remet à Pétain une note qui prétend exposer « l'existence et l'activité d'une société secrète intitulée Mouvement Synarchique d'Empire ». Elle s'appuie sur le Pacte et sur des rumeurs. C'est la première formulation officielle du mythe.",
    "Le texte original n'a pas été lu ; description d'après Kuisel et Tompkins. La note est une dénonciation politique, pas une enquête.",
    [
      {
        label: "La note Martin — l'objet de l'accusation",
        locator: "cité par Tompkins 2018, p. 113",
        text: "L'existence et l'activité d'une société secrète intitulée Mouvement Synarchique d'Empire (MSE)."
      }
    ]
  ),
  p(
    "SYN-006",
    "Rapport dit « Chavin » (25 juin / juillet 1941)",
    "AN F/7/15343 ; EHRI, annexe E ; copies OSS/State Department (RG 226, RG 84), NARA",
    "Archives nationales / EHRI / NARA",
    "25 juin / juillet 1941",
    "Rapport de police (22 p.)",
    "trace",
    "localise",
    "https://portal.ehri-project.eu/units/fr-002374-3w_217_3w_250-d_2-6-1",
    "Rapport de 22 pages sur la « société secrète polytechnicienne » MSE. Il circule sous le manteau à partir de juillet 1941. Rédigé par Raoul Husson, puis approprié par Henri Chavin. Il repose sur la note Martin et sur le Pacte, et contient des erreurs, des citations tronquées et des amalgames. Il prouve la croyance policière, pas l'organisation.",
    "Le texte original n'a pas été lu ; description d'après Kuisel, Dard et Tompkins. Les copies américaines (NARA) permettraient une confrontation directe.",
    [
      {
        label: "La « mafia » polytechnicienne",
        locator: "cité par Tompkins 2018, p. 115 (Résumé n° 6)",
        text: "Pour résumer, une véritable mafia d'anciens polytechniciens et d'inspecteurs des Finances, groupée au sein d'une société secrète à ramifications internationales, a mis la main sur la quasi-totalité des leviers de commande de l'État au profit de la défaite militaire de mai-juin 1940."
      },
      {
        label: "Une erreur factuelle documentée — Benoist-Méchin",
        locator: "Tompkins 2018, p. 127",
        text: "Benoist-Méchin, bien qu'étiqueté « autorité de la banque Worms » par le rapport Chavin, ne s'intéressait en réalité guère au monde de l'industrie ou de la finance. Il avait un parcours de journaliste."
      }
    ]
  ),
  p(
    "SYN-007",
    "La campagne de presse collaborationniste de 1941",
    "L'Appel, Au Pilori, L'Œuvre, Aujourd'hui, Les Nouveaux Temps (juin-juillet 1941) ; Le Monde, 14 janvier 1980",
    "BnF / Le Monde",
    "1941",
    "Presse politique",
    "memoire",
    "localise",
    "https://www.lemonde.fr/archives/article/1980/01/14/les-mysteres-de-la-synarchie_2798759_1819218.html",
    "En juin-juillet 1941, L'Appel et Au Pilori dénoncent la synarchie comme « la plus secrète des loges maçonniques ». L'Œuvre, Aujourd'hui et Les Nouveaux Temps reprennent le thème pour attaquer Darlan et les technocrates. La campagne transforme une rumeur policière en mythe public.",
    "Les articles originaux n'ont pas été lus ; description d'après Jeanneney, Dard et Tompkins. La presse de 1941 est une source de la croyance, pas une preuve de l'organisation.",
    [
      {
        label: "La formule qui résume la campagne",
        locator: "citée par Jeanneney 1980 et Dard 2012",
        text: "La plus secrète des loges maçonniques."
      }
    ]
  ),
  p(
    "SYN-008",
    "Pierre Hervé, « Ceux qui dirigent la synarchie », Action, 16 novembre 1945",
    "Action, 16 novembre 1945 ; reproduction Worms & Cie",
    "Worms & Cie (archives)",
    "1945-11-16",
    "Article de presse",
    "memoire",
    "lu",
    "https://www.wormsetcie.com/fr/archives/1945/19451116de-pierre-herve-actionarticle",
    "Article du quotidien communiste Action. Il publie une « étude » anonyme qui affirme que le MSE a été fondé en 1922 et nomme les fondateurs : baron Léon de Nervo, Maxime Renaudin, Robert Lemaignen, Marcel Marceron, Robert Fossonier, etc. C'est la source de la vulgate qui fixe la date de 1922 et la liste des fondateurs.",
    "Article de presse, non une pièce d'organisation ; l'auteur de l'étude anonyme n'est pas identifié. La date de 1922 y est affirmée, pas démontrée.",
    [
      {
        label: "La fondation de 1922",
        locator: "Action, 16 novembre 1945, p. 1",
        text: "Le Mouvement synarchique d'Empire, qui a été fondé en 1922, avait alors à sa tête des hommes toujours existants… Le baron Léon de Nervo a été un des fondateurs du Mouvement synarchique d'Empire en 1922."
      }
    ]
  ),
  p(
    "SYN-009",
    "Notes des Renseignements généraux sur les « fondateurs du MSE » (1945-1946)",
    "AN F/7/15343 : note « Fondateurs du MSE » (1945, 41 p.) ; note A/S du MSE (12 mars 1946, 7 p.) ; W3 192, W3 222",
    "Archives nationales",
    "1945-1946",
    "Notes de police",
    "trace",
    "localise",
    "https://droit.cairn.info/revue-droits-2018-2-page-43",
    "Après la Libération, les RG reconstituent une liste de « fondateurs du MSE » : onze noms sur douze, le douzième étant inconnu. La note de 1945 s'appuie sur une note de la Préfecture de police qu'un informateur des RG dit avoir eue « entre les mains » et qui « doit pouvoir être retrouvée ». La note du 12 mars 1946 propose un historique du MSE. Reconstructions a posteriori, pas actes de fondation.",
    "Les notes originales n'ont pas été lues ; citations d'après Lacroix-Riz 2018, notes 11, 14 et 24. La chaîne de provenance est une chaîne de ouï-dire policier.",
    [
      {
        label: "La note RG de 1945 — la source « aurait eu... semble-t-il »",
        locator: "Lacroix-Riz 2018, note 11",
        text: "La Préfecture de police aurait eu, durant l'Occupation semble-t-il, une courte note sur la Synarchie, d'où il découlerait que le baron de Nervo, Lemaignen et cinq autres financiers sont considérés comme les pivots de la Synarchie. […] Elle doit pouvoir être retrouvée."
      }
    ]
  ),
  p(
    "SYN-010",
    "D.-A. Vernier, « Le complot de la synarchie française », Europe Amérique, 28 mars 1946",
    "Europe Amérique, 28 mars 1946 ; reproduction Worms & Cie",
    "Worms & Cie (archives)",
    "1946-03-28",
    "Article de presse",
    "interpretation",
    "lu",
    "https://www.wormsetcie.com/fr/archives/1946/19460328da-vernier-revue-europe-ameriquearticle",
    "Article qui défend l'existence du MSE, décrit son organisation et son programme, et cite des propositions du Pacte. Mais il doute de la date de 1922 et rejette la généalogie martiniste du rapport Chavin : le rapprochement avec le Martinisme est « pure similitude de méthode d'initiation » et n'a « pas plus de fondement réel que la thèse qui fait remonter la Franc-Maçonnerie à Hiram ou aux Templiers ».",
    "Article de presse, non une pièce d'organisation ; il reprend le récit du MSE tout en le critiquant.",
    [
      {
        label: "Le doute sur 1922",
        locator: "Europe Amérique, 28 mars 1946",
        text: "Le MSE a-t-il été fondé en 1922 — comme on l'a dit afin de pouvoir ajouter « l'année de la Marche sur Rome » ? Nous l'ignorons et la chose est de peu d'importance puisqu'il ne sortit de son ésotérisme qu'en 1930…"
      },
      {
        label: "Le rejet de la généalogie martiniste",
        locator: "Europe Amérique, 28 mars 1946",
        text: "Quant au rapprochement avec le Martinisme, il est pure similitude de méthode d'initiation et n'a pas plus de fondement réel que la thèse qui fait remonter la Franc-Maçonnerie à Hiram ou aux Templiers."
      }
    ]
  ),
  p(
    "SYN-011",
    "Annie Lacroix-Riz, entretien avec Le Canard républicain (7 avril 2012)",
    "Le Canard républicain, 7 avril 2012 ; PDF historiographie.info, 18 p.",
    "historiographie.info",
    "2012-04-07",
    "Entretien",
    "interpretation",
    "lu",
    "https://www.historiographie.info/synarchie.pdf",
    "Entretien de vulgarisation où Annie Lacroix-Riz expose sa thèse : en 1922, une poignée de financiers « redonna vie » à une société secrète fondée par Saint-Yves d'Alveydre, le MSE. Elle cite une liste de 1945 des RG (11 fondateurs sur 12), le rapport Chavin, la liste des 46 affiliés, le Pacte, la Cagoule comme bras armé, et l'infiltration de la Résistance et de l'État d'après-guerre.",
    "Entretien de vulgarisation, non un article à comité de lecture ; les références sont dans les notes. L'affirmation « Saint-Yves, polytechnicien » n'est pas attestée par la notice BnF.",
    [
      {
        label: "La thèse de 1922",
        locator: "p. 2",
        text: "En 1922, une poignée de financiers français, souvent issus des grands « corps » de la haute fonction publique (inspection des Finances, Conseil d'État, Polytechnique), redonna vie à une société secrète fondée dans les années 1880 par le polytechnicien Saint Yves d'Alveydre, le « Mouvement synarchique d'empire » ou « synarchie »."
      },
      {
        label: "La liste de 1945",
        locator: "p. 2",
        text: "Une liste de 1945 des Renseignements généraux de la Sûreté nationale recense onze des douze « fondateurs de la synarchie »."
      }
    ]
  ),
  p(
    "SYN-012",
    "Annie Lacroix-Riz, « L'oligarchie française et le fascisme dans l'entre-deux-guerres : la synarchie contre la République, 1922-1940 » (2018)",
    "Droits, 2018/2, n° 68, pp. 43-85, DOI 10.3917/droit.068.0043",
    "Cairn",
    "2018",
    "Article universitaire",
    "interpretation",
    "localise",
    "https://droit.cairn.info/revue-droits-2018-2-page-43",
    "Article de 42 pages qui présente la thèse de l'oligarchie synarchique sur 1922-1940. Les notes 11, 14, 23, 24 et 27 documentent la liste des fondateurs de 1945, le Pacte, la note A/S de 1946 et le rapport Chavin. La note 10 reconnaît que les références à Saint-Yves sont « sans intérêt » et que son martinisme « n'ayant fourni en 1922 qu'une coquille vide » : l'occultisme n'est pas le cœur de sa démonstration.",
    "Le texte intégral n'a pas été lu (accès Cairn) ; les notes citées sont celles qui apparaissent dans les résultats de recherche. L'article est une synthèse engagée, pas une édition de documents.",
    [
      {
        label: "Note 10 — l'occultisme comme « coquille vide »",
        locator: "note 10",
        text: "Dans cet énorme fonds, nombreuses références à d'Alveydre, sans intérêt, son « martinisme » n'ayant fourni en 1922 qu'une coquille vide."
      },
      {
        label: "Note 23 — le Pacte",
        locator: "note 23",
        text: "« Proposition n° 80 » du « pacte synarchique d'empire » (rédigé par Jean Coutrot en 1936) constitué de « 13 principes et 598 propositions », exemplaire complet, F7 15343, AN."
      }
    ]
  ),
  p(
    "SYN-013",
    "Olivier Dard, La Synarchie ou le mythe du complot permanent (1998/2012)",
    "Perrin, 1998, 294 p. ; rééd. Tempus, 2012, 384 p.",
    "BnF / Perrin",
    "1998/2012",
    "Monographie",
    "interpretation",
    "localise",
    "https://catalogue.bnf.fr/ark:/12148/cb36700204b",
    "Enquête de référence sur le mythe. Dard, historien de Jean Coutrot, montre que les deux piliers du récit sont le Pacte et le rapport Chavin, que le rapport est truffé d'erreurs et d'amalgames, et que le Pacte semble provenir d'un petit cercle ésotérique, les Veilleurs. Il retrace la généalogie du mythe, de Saint-Yves aux Bilderberg et à la Trilatérale.",
    "L'ouvrage n'a pas été lu intégralement ; synthèse d'après les recensions de Reichstadt, Tompkins et les notices.",
    [
      {
        label: "Dard sur l'absence de matérialité",
        locator: "cité par Reichstadt 2012",
        text: "La synarchie n'a aucune matérialité, sauf dans l'imagination de ses pourfendeurs passés ou présents qui ont lu… ou entendu parler de ce prétendu complot."
      },
      {
        label: "Dard sur les deux piliers",
        locator: "cité par Reichstadt 2012",
        text: "À aucun moment en effet, les pourfendeurs de la synarchie ne parviennent à étayer sérieusement leur argumentation et à démontrer preuves à l'appui l'existence de la société secrète, se contentant de se retrancher derrière le Pacte synarchique et le « rapport Chavin » qui sont les deux piliers de leur discours."
      }
    ],
    undefined,
    "https://catalogue.bnf.fr/ark:/12148/cb43781231t.public"
  ),
  p(
    "SYN-014",
    "Richard Kuisel, « The Legend of the Vichy Synarchy » (1970)",
    "French Historical Studies, vol. 6, n° 3, printemps 1970, pp. 365-398, JSTOR 286065",
    "Duke University Press / JSTOR",
    "1970",
    "Article universitaire",
    "interpretation",
    "localise",
    "https://www.jstor.org/stable/286065",
    "Article fondateur de la critique du mythe. Kuisel montre que la note Martin et le rapport Chavin sont les produits d'une « fabrique à propagande » et que le MSE, s'il existe, est un « paper plot » d'une petite secte martiniste. Le complot est un complot de papier, pas un gouvernement occulte.",
    "Article non lu intégralement ; synthèse d'après Tompkins et les citations de Lacroix-Riz.",
    [
      {
        label: "Kuisel — le « paper plot »",
        locator: "cité par Tompkins 2018, p. 112",
        text: "Though the M.S.E. existed, its conspiracy was only a paper plot."
      }
    ]
  ),
  p(
    "SYN-015",
    "Jean-Noël Jeanneney, « Les mystères de la synarchie » (1980) et L'Argent caché (1984)",
    "Le Monde, 14 janvier 1980 ; L'Argent caché, Seuil, 1984, pp. 231-241",
    "Le Monde / Seuil",
    "1980/1984",
    "Article de presse + monographie",
    "interpretation",
    "localise",
    "https://www.lemonde.fr/archives/article/1980/01/14/les-mysteres-de-la-synarchie_2798759_1819218.html",
    "Jeanneney distingue la synarchie occultiste du mythe financier. Pour lui, la synarchie « a existé mais tout autrement » : elle appartient à la longue histoire de l'occultisme et des sectes, pas à celle d'un complot de la haute banque. Il montre aussi comment le mythe a été retourné, après 1945, en discours anticapitaliste.",
    "Article et livre non lus intégralement ; citation d'après la notice et les recensions.",
    [
      {
        label: "Jeanneney — la synarchie comme histoire de l'occultisme",
        locator: "Le Monde, 14 janvier 1980",
        text: "Elle prend sa place dans la longue histoire, extrêmement complexe et un peu dérisoire, de l'occultisme et de ses sectes qui réunissent, d'âge en âge, de gentils toqués, de petits habiles et des philosophes autodidactes aux aspirations planétaires."
      }
    ]
  ),
  p(
    "SYN-016",
    "Jean-Louis Panné, « L'organisation de la défaite ou le délire en histoire » (2008)",
    "Commentaire, 2008/4, n° 124, pp. 1220-1223, DOI 10.3917/comm.124.1220",
    "Cairn",
    "2008",
    "Recension critique",
    "interpretation",
    "localise",
    "https://www.cairn.info/revue-commentaire-2008-4-page-1220.htm",
    "Recension critique du Choix de la défaite. Panné reproche à Annie Lacroix-Riz son « culte de l'archive policière » (le rapport Chavin « prise pour valide à 100 % »), ses citations sans contexte et sa téléologie. Il ne conteste pas l'existence de réseaux d'élites ; il conteste la méthode qui transforme une accumulation de documents en récit de complot.",
    "Recension non lue intégralement ; citations d'après la notice. Texte polémique, mais dont la critique méthodologique est précise.",
    [
      {
        label: "Panné — le culte de l'archive policière",
        locator: "cité par la notice",
        text: "Culte de l'archive policière — tel le fameux rapport Chavin sur la Synarchie — prise pour valide à 100 %."
      }
    ]
  ),
  p(
    "SYN-017",
    "Andrew J. Tompkins, Chasing Vichy's Phantasmagoria (2018)",
    "PhD dissertation, Drew University, 2018, 286 p.",
    "Drew University",
    "2018",
    "Thèse de doctorat",
    "interpretation",
    "lu",
    "https://digitalcollections.drew.edu/UniversityArchives/ThesesAndDissertations/CSGS/PhD/2018/Tompkins/openaccess/ATompkins.pdf",
    "Étude de la réception américaine du mythe (State Department, OSS, ambassade de Vichy) entre 1941 et 1946. Tompkins distingue les « révisionnistes » (Kuisel, Dard) des « postrévisionnistes » (Lacroix-Riz, Sitbon). Il montre que le rapport Chavin a été rédigé par Raoul Husson, puis approprié par Chavin, et que le « groupe Worms » n'était pas une faction unifiée.",
    "Thèse non publiée ; elle porte sur la réception américaine, pas sur l'ensemble des archives françaises.",
    [
      {
        label: "L'auteur réel du rapport Chavin",
        locator: "p. 115-116",
        text: "L'auteur original de l'essai n'était pas Henri Chavin… mais Raoul Husson… Chavin s'appropria l'étude de Husson, y apposa son nom et la diffusa."
      },
      {
        label: "Le « groupe Worms » n'est pas une faction unifiée",
        locator: "p. 127",
        text: "Malgré des points communs, le groupe, au sens strict, ne constitua jamais véritablement une faction organisée."
      }
    ]
  ),
  p(
    "SYN-018",
    "Rudy Reichstadt, recension de Dard, « La synarchie. Le mythe du complot permanent » (2012)",
    "Conspiracy Watch, 17 octobre 2012",
    "Conspiracy Watch",
    "2012-10-17",
    "Recension critique",
    "interpretation",
    "lu",
    "https://www.conspiracywatch.info/la-synarchie-le-mythe-du-complot-permanent-d-olivier-dard_a945.html",
    "Recension de la réédition de Dard. Reichstadt résume la thèse de Dard, rappelle la généalogie du mythe (presse collaborationniste, presse communiste, extrême droite, LaRouche, altermondialisme) et critique Annie Lacroix-Riz : « faible diversité des sources », archives policières « regorgeant de rumeurs », rapport Chavin « truffé d'erreurs factuelles ».",
    "Texte polémique, engagé contre le complotisme ; à lire comme une source de critique, pas comme une synthèse neutre.",
    [
      {
        label: "Reichstadt — la faible diversité des sources",
        locator: "Conspiracy Watch, 17 octobre 2012",
        text: "La faible diversité des sources utilisées par Annie Lacroix-Riz est la principale critique qui a été formulée à l'endroit de ses ouvrages. […] Archives dont il est pourtant notoire qu'elles regorgent de rumeurs et d'informations non vérifiées."
      }
    ]
  ),
  p(
    "SYN-019",
    "Notice biographique d'Alexandre Saint-Yves d'Alveydre (1842–1909)",
    "Notice Wikipédia « Alexandre Saint-Yves d'Alveydre » ; BnF catalogue général, notice cb31285775j",
    "Wikipédia / BnF",
    "notice 2026",
    "Notice biographique",
    "interpretation",
    "localise",
    "https://fr.wikipedia.org/wiki/Alexandre_Saint-Yves_d%27Alveydre",
    "Notice biographique utilisée pour un point limité : Saint-Yves est présenté comme un érudit, poète et écrivain ; il étudie la médecine navale à Brest, séjourne à Jersey, puis travaille au ministère de l'Intérieur après 1870. La notice ne le présente pas comme polytechnicien : l'affirmation contraire n'est pas attestée.",
    "Notice encyclopédique, non une source primaire ; elle est utilisée pour la biographie, pas pour la doctrine. L'absence de mention de l'École polytechnique est un indice négatif, pas une preuve.",
    [
      {
        label: "Notice biographique — activité et parcours",
        locator: "Wikipédia, section « Biographie »",
        text: "Joseph Alexandre Saint-Yves, né le 26 mars 1842 à Paris et mort le 5 février 1909 à Pau, est un érudit, poète et écrivain français. […] Étudiant à l'école de médecine navale de Brest, il contracte la variole noire en remplaçant volontairement un interne atteint de la maladie. […] Après la guerre, il travaille au ministère de l'Intérieur à Paris, jusqu'en 1878."
      }
    ],
    "L'affirmation « Saint-Yves, polytechnicien » n'est pas attestée par la notice.",
    "https://catalogue.bnf.fr/ark:/12148/cb31285775j"
  ),

  p(
    "SYN-020",
    "Leahy à Hull, « Banque Worms and Affiliated Organization, Synarchie » (1er décembre 1941)",
    "NARA, RG 84, Entry UD 2490, Box 2, Folder 7, 350:56-18-6, p. 1",
    "National Archives and Records Administration (College Park, MD)",
    "1941-12-01",
    "Télégramme diplomatique",
    "trace",
    "localise",
    "https://catalog.archives.gov/search?q=%22Banque%20Worms%22",
    "L'ambassadeur américain à Vichy, William Leahy, transmet au secrétaire d'État Cordell Hull le rapport confidentiel de la Sûreté française sur le « Banque Worms group » et son organisation affiliée, la « Synarchie ». C'est la première citation vérifiable du rapport Chavin dans la correspondance américaine (Tompkins 2018, p. 117).",
    "Cote et citation d'après Tompkins 2018 ; l'original n'a pas été lu. Le télégramme prouve que les Américains ont reçu le rapport Chavin, pas que le MSE existait.",
    [
      {
        label: "Leahy à Hull — l'objet du télégramme",
        locator: "NARA RG 84, Entry UD 2490, Box 2, Folder 7, 350:56-18-6, p. 1",
        text: "I have the honor to refer to the Embassy's Strictly Confidential despatches […] with reference to the rôle played in the current French political situation by the so-called Banque Worms group and its affiliated organization, 'Synarchie,' and to enclose what is purported to be the confidential report of the French Sûreté concerning the membership, aims and objectives of this powerful group."
      }
    ],
    "Le télégramme transmet le rapport Chavin ; il ne le vérifie pas."
  ),
  p(
    "SYN-021",
    "« Résumé No. 6 » (27 octobre 1941) et copies OSS du rapport Chavin",
    "NARA, RG 84, Entry UD 2490, Box 2, 350:56-18-6 (« Résumé No. 6 », 27 oct. 1941 ; « Synarchie and the Banque Worms », 14 juil. 1941) ; RG 226, Entry 16, Boxes 672, 934, 1008",
    "NARA",
    "1941-07-14 / 1941-10-27",
    "Résumé de renseignement + copies OSS",
    "trace",
    "localise",
    "https://catalog.archives.gov/search?q=%22Mouvement%20Synarchique%22",
    "Les Américains ont reçu plusieurs copies du rapport Chavin et un « Résumé No. 6 » (27 octobre 1941) qui traduit la note Martin. Les copies OSS sont dispersées dans trois boîtes du RG 226. Le « Résumé » reprend la formule de la « mafia » polytechnicienne.",
    "Cotes d'après Tompkins 2018 ; les originaux n'ont pas été lus. Le Résumé est une traduction d'un texte policier français, pas une enquête indépendante.",
    [
      {
        label: "Le « Résumé No. 6 » — la formule de la « mafia »",
        locator: "NARA RG 84, Entry UD 2490, Box 2, 350:56-18-6, p. 5",
        text: "To summarize, a veritable mafia of former Polytechnicians and inspectors of finance, gathered in the heart of a secret society with international ramifications, has seized the quasi-totality of levers of command of the State in favor of the military defeat of May-June 1940."
      },
      {
        label: "Le titre du document de juillet 1941",
        locator: "NARA RG 84, Entry UD 2490, Box 2",
        text: "Synarchie and the Banque Worms."
      }
    ],
    "Le Résumé traduit la note Martin ; il n'ajoute aucune vérification indépendante."
  ),
  p(
    "SYN-022",
    "Lilian Mowrer, « Concerning France » (1944) et papiers Mowrer/Leahy",
    "Library of Congress, Manuscript Division : Lilian Mowrer Papers, Box 138, Folder 4 (« Concerning France », 1944) ; William D. Leahy Papers, Box 13, Folder 1 ; Edgar Mowrer Papers",
    "Library of Congress",
    "1944",
    "Brochure + papiers privés",
    "interpretation",
    "localise",
    "https://www.loc.gov/search/?q=Lilian+Mowrer+papers",
    "Lilian Mowrer publie en 1944 la brochure « Concerning France » (Union for Democratic Action), qui reprend le récit de la synarchie. Les papiers Mowrer et Leahy documentent la réception américaine. Le mémoire de Leahy, I Was There (1950), p. 51, évoque l'affaire.",
    "Cotes d'après Tompkins 2018 ; la brochure et les papiers n'ont pas été lus. La brochure est une source de la réception, pas une preuve de l'organisation.",
    [
      {
        label: "Lilian Mowrer — la peur d'une revanche synarchiste",
        locator: "Concerning France, 1944, p. 28, cité par Tompkins 2018, p. 21",
        text: "If the Nazis and fascists are to be allowed to save themselves as Synarchists, are to be granted shelter in the Americas and from there are permitted to burrow their way underground once more back into European society, then indeed the next war is just around the corner."
      }
    ],
    "La brochure est un pamphlet engagé, non une enquête."
  ),
  p(
    "SYN-023",
    "Rapport italien sur le « Movimento sinarchico in Francia » (13 mai 1942)",
    "U.S.S.M.E. (Ufficio Storico dello Stato Maggiore dell'Esercito), D-7, b. 4, doc. 40, Torino, 13 maggio 1942, « Movimento sinarchico in Francia » ; publié dans Carlo Piola Caselli, La Commissione Italiana d'Armistizio con la Francia, pp. 155 et 280",
    "U.S.S.M.E. / étude publiée",
    "1942-05-13",
    "Rapport de renseignement militaire",
    "trace",
    "localise",
    "https://www.societaitalianastoriamilitare.org/Pubblicazioni%20dei%20soci/Carlo%20Piola%20Caselli%20commissione%20italiana%20armistizio%20francia.pdf",
    "Le général Vacca Maggiolini, de la Commission italienne d'armistice avec la France, consacre un rapport au « Movimento sinarchico in Francia » : l'influence occulte de la haute finance, la banque Worms, la « Convenzione sinarchica rivoluzionaria », et son influence sur le gouvernement de Vichy. Un rapport italien ultérieur (1943-1944) relie une vague d'arrestations allemandes au « Complotto dei Sinarchi » de 1940.",
    "L'original n'a pas été lu ; la cote et les citations viennent de l'étude publiée de Piola Caselli. Le rapport italien reprend le mythe ; il ne le vérifie pas.",
    [
      {
        label: "Vacca Maggiolini — le « mouvement sinarchique »",
        locator: "Piola Caselli, p. 155, citant U.S.S.M.E., D-7, b. 4, doc. 40",
        text: "In un altro foglio indirizzato al Comando Supremo, Vacca Maggiolini tratta la questione del «Movimento sinarchico» in Francia, ovvero sull'influenza occulta dell'alta finanza sul recente rivolgimento politico, promosso dalla banca «Worms» di Parigi, promosso dalla Convenzione sinarchica rivoluzionaria, con grande influenza sul Governo di Vichy."
      },
      {
        label: "Le « Complotto dei Sinarchi » de 1940",
        locator: "Piola Caselli, p. 371",
        text: "Questa rete di intrighi fa capo ai circoli finanziari ed industriali che ha fatto ricordare il «Complotto dei Sinarchi», che nel 1940 si proponeva, superando i conflitti politici, uno sbocco alla crisi francese in un accordo fra l'alta finanza franco-anglo-americana e quella germanica."
      }
    ],
    "Le renseignement italien reprend la vulgate française ; il ne produit ni acte de fondation ni registre."
  ),
  p(
    "SYN-024",
    "Archives allemandes : ambassade de Paris et Commission d'armistice",
    "Politisches Archiv des Auswärtigen Amts (PA AA), Botschaft Paris / Gesandtschaft Vichy, 1940-1944 ; Bundesarchiv-Militärarchiv (BA-MA), RW 34 (Deutsche Waffenstillstandskommission), 1940-1944",
    "PA AA / BA-MA",
    "1940-1944",
    "Archives diplomatiques et militaires",
    "trace",
    "a_localiser",
    "https://archiv.diplo.de/arc-de/im-archiv-forschen/rechercheleitfaeden/reich-orientierung-1433562",
    "L'ambassade d'Allemagne à Paris (Abetz) et la Commission allemande d'armistice à Wiesbaden suivaient les affaires économiques et politiques françaises. La réception du 7 septembre 1941 à l'ambassade d'Allemagne, citée par Lacroix-Riz d'après AN 3W/352-353, est une source allemande. Les Documents on German Foreign Policy, série D, vol. XIII (1941) ne mentionnent ni « Synarchie » ni « Worms ».",
    "Aucun dossier « Synarchie » n'a été localisé ; les séries sont des pistes. Les copies françaises 3W/352-353 restent les meilleurs documents allemands accessibles.",
    [],
    "Les archives allemandes n'ont pas encore été ouvertes sur ce point."
  ),
  p(
    "SYN-025",
    "Archives britanniques : Foreign Office et ambassade de Vichy",
    "The National Archives (Kew), FO 371 (Foreign Office, political correspondence, France 1941-1944) ; FO 892 (British Embassy, Vichy)",
    "The National Archives (Kew)",
    "1941-1944",
    "Archives diplomatiques",
    "trace",
    "a_localiser",
    "https://discovery.nationalarchives.gov.uk/search/results?q=synarchie",
    "L'ambassade britannique à Vichy (FO 892) et le Foreign Office (FO 371) suivaient la politique française. Le catalogue Discovery n'indexe ni « synarchie » ni « synarchist » ; aucune cote au niveau de la pièce n'a été trouvée. Les Britanniques ont pu recevoir le rapport Chavin par l'intermédiaire des Américains (Anthony Biddle, ambassadeur américain à Londres).",
    "Aucun dossier précis n'a été localisé ; une visite à Kew est nécessaire. L'absence d'indexation ne prouve pas un désintérêt britannique.",
    [],
    "La piste britannique passe par Biddle et les archives de Kew, non par un dossier indexé."
  ),
  p(
    "SYN-026",
    "Archives suisses : légations de Paris et de Vichy",
    "Schweizerisches Bundesarchiv (BAR), E 2200.41 (Légation de Suisse à Paris) et E 2200.42 (Légation de Suisse à Vichy), 1940-1944 ; Dodis",
    "BAR / Dodis",
    "1940-1944",
    "Archives diplomatiques",
    "trace",
    "a_localiser",
    "https://www.recherche.bar.admin.ch/recherche/#/search?q=Synarchie",
    "La légation suisse à Vichy (Stucki) renseignait Berne sur la politique française ; les milieux financiers suisses étaient proches de la banque Worms et de la BRI. Les recherches accessibles (Dodis, web) ne renvoient pas de document sur la synarchie ; les dossiers BAR E 2200.41/42 restent à ouvrir.",
    "Aucun document précis n'a été trouvé ; la piste suisse est une piste financière et diplomatique, pas une source vérifiée.",
    [],
    "La Suisse est un canal financier et diplomatique, pas une source directe sur le MSE."
  ),
  p(
    "SYN-027",
    "Archives vaticanes : nonciature de Vichy et Secrétairerie d'État",
    "Archivio Apostolico Vaticano (AAV), Segreteria di Stato, Sezione per i Rapporti con gli Stati, Francia 1941-1944 ; Actes et documents du Saint-Siège relatifs à la Seconde Guerre mondiale (ADSS)",
    "AAV / ADSS",
    "1941-1944",
    "Archives diplomatiques pontificales",
    "trace",
    "a_localiser",
    "https://www.archivioapostolicovaticano.va/",
    "Les archives vaticanes de Pie XII, ouvertes depuis 2020, contiennent la nonciature de Valeri à Vichy et les dossiers français de la Secrétairerie d'État. Le mythe accusait la synarchie d'être liée au Vatican et aux jésuites ; ces dossiers pourraient documenter la réception de cette accusation à Rome.",
    "Aucun document précis n'a été localisé ; les fonds ne sont pas numérisés. Les archives vaticanes ne contiendront probablement pas l'acte de fondation du MSE, mais elles peuvent documenter la rumeur.",
    [],
    "La piste vaticane documente la rumeur « synarchie vaticane », pas l'organisation."
  ),
  p(
    "SYN-028",
    "FRUS 1941-1943 : la correspondance diplomatique publiée",
    "Foreign Relations of the United States, 1941, vol. II (Europe) ; 1941-1943 (Europe) ; 1943, vol. II",
    "Office of the Historian, U.S. Department of State",
    "1941-1943",
    "Édition diplomatique",
    "trace",
    "localise",
    "https://history.state.gov/historicaldocuments/frus1941v02",
    "Les volumes FRUS documentent la correspondance diplomatique américaine avec Vichy, mais le télégramme Leahy-Hull du 1er décembre 1941 qui transmet le rapport Chavin est cité par Tompkins dans RG 84, non dans FRUS. La série publiée est une sélection ; elle ne remplace pas les archives de l'ambassade.",
    "Le texte intégral n'a pas été dépouillé exhaustivement ; l'absence du rapport Chavin dans la sélection publiée est fondée sur les citations de Tompkins et la recherche FRUS.",
    [],
    "La série publiée est une sélection : l'archive de l'ambassade (RG 84) reste la source."
  )
]

export const getSynarchieSourceById = (id: string): SourcePiece | undefined =>
  SYNARCHIE_SOURCES.find((source) => source.id === id)

export const SYNARCHIE_CLAIMS: ReadonlyArray<SynarchieClaim> = [
  {
    id: "claim-1922",
    claim: "La synarchie a été créée en 1922 par une douzaine de financiers issus des grands corps.",
    piece: "Note RG de 1945, « Fondateurs du MSE » ; article Action, 16 novembre 1945.",
    whatItSays:
      "La note RG de 1945 liste 11 noms sur 12 ; la note de la Préfecture de police qu'elle cite « aurait eu... semble-t-il » et « doit pouvoir être retrouvée ». L'article d'Action est une « étude » anonyme de presse.",
    gap: "Aucun acte de fondation de 1922 ; la date est reprise d'une chaîne de récits, pas d'une pièce contemporaine.",
    verdict: "tronque",
    status: "localise",
    sourceIds: ["SYN-008", "SYN-009"]
  },
  {
    id: "claim-saint-yves",
    claim: "Saint-Yves d'Alveydre était un polytechnicien.",
    piece: "Entretien de 2012, p. 2.",
    whatItSays:
      "La notice biographique (SYN-019) le présente comme un érudit, poète et écrivain ; elle ne mentionne pas l'École polytechnique.",
    gap: "L'affirmation n'est pas attestée ; erreur menue, mais elle agrège Saint-Yves au milieu des grands corps.",
    verdict: "erreur_factuelle",
    status: "lu",
    sourceIds: ["SYN-001", "SYN-011", "SYN-019"]
  },
  {
    id: "claim-pacte",
    claim: "Le Pacte synarchique est le programme du MSE, rédigé par Coutrot en 1936.",
    piece: "Pacte, AN F/7/15343 ; note 23 de l'article de 2018.",
    whatItSays:
      "Le Pacte existe (13 principes, 598 propositions), mais son attribution est contestée : Veilleurs (Dard), secte martiniste (Kuisel), Coutrot (Lacroix-Riz). C'est un programme, pas un acte d'organisation.",
    gap: "Le document prouve un projet, pas une organisation ni son exécution.",
    verdict: "tronque",
    status: "localise",
    sourceIds: ["SYN-004", "SYN-012", "SYN-013", "SYN-014"]
  },
  {
    id: "claim-chavin",
    claim: "Le rapport Chavin prouve l'existence du MSE.",
    piece: "Rapport Chavin, 25 juin 1941, AN F/7/15343.",
    whatItSays:
      "Le rapport a été rédigé par Raoul Husson, puis approprié par Chavin ; il repose sur la note Martin et sur le Pacte ; il est truffé d'erreurs, de citations tronquées et d'amalgames.",
    gap: "Le rapport prouve la croyance policière et la guerre de clans, pas l'organisation.",
    verdict: "refute",
    status: "localise",
    sourceIds: ["SYN-006", "SYN-014", "SYN-017"]
  },
  {
    id: "claim-liste-46",
    claim: "La liste Chavin des 46 affiliés est une liste de membres.",
    piece: "Rapport Chavin, liste des 46.",
    whatItSays:
      "La liste mélange banquiers, industriels, hauts fonctionnaires, technocrates, socialistes et syndicalistes (Jules Moch, Louis Vallon, André Loizillon, etc.).",
    gap: "C'est un amalgame politique, pas un registre d'adhésions.",
    verdict: "tronque",
    status: "lu",
    sourceIds: ["SYN-006", "SYN-011"]
  },
  {
    id: "claim-cagoule",
    claim: "La Cagoule était le bras armé de la synarchie.",
    piece: "Rapport Chavin ; notes RG ; dossier Cagoule.",
    whatItSays:
      "La Cagoule est une organisation fasciste réelle ; ses liens avec des milieux patronaux et certains technocrates sont documentés ; aucun ordre émanant d'un MSE n'est produit.",
    gap: "Le lien d'armement est une affirmation, pas une pièce.",
    verdict: "tronque",
    status: "a_localiser",
    sourceIds: ["SYN-006", "SYN-009"]
  },
  {
    id: "claim-resistance",
    claim: "La synarchie a infiltré la Résistance et l'État d'après-guerre.",
    piece: "Entretien de 2012 ; article de 2018 ; dossiers 3W.",
    whatItSays:
      "Des réseaux d'anciens collaborateurs ou de patrons se reconstituent après 1945 (CNPF, etc.) ; des socialistes et des syndicalistes sont présents dans ces réseaux.",
    gap: "Le label « synarchie » ajoute une intention et une organisation que les pièces ne montrent pas.",
    verdict: "tronque",
    status: "localise",
    sourceIds: ["SYN-011", "SYN-012"]
  },
  {
    id: "claim-allemagne",
    claim: "Les archives allemandes prouvent la synarchie.",
    piece: "Télégrammes Abetz, Schleier, von Papen ; Industriels et banquiers.",
    whatItSays:
      "Les archives allemandes documentent la collaboration économique, les cartels, les comités d'organisation, la réception du 7 septembre 1941.",
    gap: "Elles ne mentionnent pas le MSE comme organisation ; elles documentent des rapports d'affaires et de collaboration.",
    verdict: "tronque",
    status: "localise",
    sourceIds: ["SYN-009", "SYN-012"]
  },
  {
    id: "claim-200-familles",
    claim: "Les 200 familles de la Banque de France formaient le noyau de la synarchie.",
    piece: "Entretien de 2012 ; série des actionnaires.",
    whatItSays:
      "Les 200 familles sont réelles ; la réforme de 1936 les écarte du Conseil général ; leur influence reste grande.",
    gap: "Le lien avec le MSE est un label, pas une preuve d'organisation.",
    verdict: "tronque",
    status: "lu",
    sourceIds: ["SYN-011"]
  }
]

export const SYNARCHIE_TIMELINE: ReadonlyArray<SynarchieTimelineItem> = [
  {
    date: "1882",
    title: "Mission actuelle des souverains",
    detail: "Saint-Yves expose publiquement la Synarchie : un gouvernement tripartite et théocratique, au-dessus des États.",
    sourceIds: ["SYN-001"]
  },
  {
    date: "1887",
    title: "La France vraie",
    detail: "Synthèse de la doctrine : trois chambres sociales, trois pouvoirs politiques, subordination du pouvoir à l'autorité.",
    sourceIds: ["SYN-002"]
  },
  {
    date: "1891",
    title: "Ordre martiniste",
    detail: "Papus fonde l'Ordre martiniste, qui se réclame de Saint-Martin ; Saint-Yves n'y adhère pas.",
    sourceIds: ["SYN-003"]
  },
  {
    date: "1920-1921",
    title: "Ordre martiniste et synarchique",
    detail: "Victor Blanchard fonde l'OMS, petit groupe occultiste qui reprend le mot « synarchie ». Il entre en sommeil dès 1922.",
    sourceIds: ["SYN-003"]
  },
  {
    date: "1931",
    title: "X-Crise",
    detail: "Jean Coutrot anime un groupe de polytechniciens qui discutent planification et réforme de l'État.",
    sourceIds: ["SYN-013"]
  },
  {
    date: "1936",
    title: "Le Pacte (date alléguée)",
    detail: "Selon Lacroix-Riz, Coutrot rédige le Pacte synarchique : 13 principes, 598 propositions.",
    sourceIds: ["SYN-004", "SYN-012"]
  },
  {
    date: "19 mai 1941",
    title: "Mort de Jean Coutrot",
    detail: "Coutrot se défenestre ; sa mort déclenche la campagne sur la synarchie.",
    sourceIds: ["SYN-004"]
  },
  {
    date: "Mai 1941",
    title: "Note Martin",
    detail: "Le docteur Henri Martin remet à Pétain une note sur une société secrète, le MSE.",
    sourceIds: ["SYN-005"]
  },
  {
    date: "Juin-juillet 1941",
    title: "Rapport Chavin",
    detail: "Raoul Husson rédige le rapport, que Chavin s'approprie et diffuse. Il circule dans les ambassades.",
    sourceIds: ["SYN-006"]
  },
  {
    date: "Juin-juillet 1941",
    title: "Campagne de presse",
    detail: "L'Appel, Au Pilori, L'Œuvre, Aujourd'hui, Les Nouveaux Temps dénoncent la synarchie.",
    sourceIds: ["SYN-007"]
  },
  {
    date: "16 novembre 1945",
    title: "Action",
    detail: "Pierre Hervé publie « Ceux qui dirigent la synarchie » : la date de 1922 et la liste des fondateurs se fixent.",
    sourceIds: ["SYN-008"]
  },
  {
    date: "1945-1946",
    title: "Notes des RG",
    detail: "Les RG reconstituent une liste de 11 fondateurs sur 12 et un historique du MSE.",
    sourceIds: ["SYN-009"]
  },
  {
    date: "28 mars 1946",
    title: "Europe Amérique",
    detail: "Un article défend le MSE, mais doute de la date de 1922 et rejette la généalogie martiniste.",
    sourceIds: ["SYN-010"]
  },
  {
    date: "1970-2018",
    title: "Le débat historiographique",
    detail: "Kuisel, Jeanneney, Dard, Panné, Tompkins déconstruisent le mythe ; Lacroix-Riz le réactive.",
    sourceIds: ["SYN-013", "SYN-014", "SYN-015", "SYN-016", "SYN-017", "SYN-018"]
  }
]

export const SYNARCHIE_REAL_VS_MYTH: ReadonlyArray<SynarchieRealMythRow> = [
  {
    real: "X-Crise (1931-1939) : un groupe de polytechniciens qui discutent de planification et de réforme de l'État.",
    myth: "Un état-major secret qui prépare la prise du pouvoir.",
    sourceIds: ["SYN-013", "SYN-014"]
  },
  {
    real: "La banque Worms : une banque d'affaires protestante, liée à des industriels et à des technocrates.",
    myth: "La « pieuvre » d'un complot mondial, centre du MSE.",
    sourceIds: ["SYN-006", "SYN-017"]
  },
  {
    real: "La CGPF et le Comité des forges : des organisations patronales qui défendent l'industrie lourde.",
    myth: "Des rouages d'une organisation clandestine unifiée.",
    sourceIds: ["SYN-011", "SYN-013"]
  },
  {
    real: "Les comités d'organisation (1940) : des structures corporatives confiées à des industriels, qui organisent l'économie dirigée et la collaboration.",
    myth: "La preuve d'un « gouvernement synarchique » secret.",
    sourceIds: ["SYN-009", "SYN-012"]
  },
  {
    real: "La Cagoule (CSAR) : une organisation fasciste clandestine, réelle, liée à des milieux patronaux et militaires.",
    myth: "Le « bras armé » d'un MSE dont l'existence n'est pas établie.",
    sourceIds: ["SYN-006", "SYN-009"]
  }
]

export const SYNARCHIE_USES: ReadonlyArray<SynarchieUseRow> = [
  {
    actor: "Presse collaborationniste",
    period: "1941",
    use: "Attaquer Darlan et les technocrates ; expliquer l'échec de la Révolution nationale par un complot intérieur.",
    cost: "Le mythe change de camp et devient, après 1945, une arme anticapitaliste.",
    sourceIds: ["SYN-007"]
  },
  {
    actor: "Presse communiste",
    period: "1945",
    use: "Expliquer la défaite par le « grand capital » ; nommer les fondateurs supposés.",
    cost: "La simplification ne résiste pas à l'archive.",
    sourceIds: ["SYN-008"]
  },
  {
    actor: "Renseignements généraux",
    period: "1945-1948",
    use: "Constituer un dossier, des listes, une surveillance ; prolonger une institution.",
    cost: "La confusion entre croyance et fait.",
    sourceIds: ["SYN-009"]
  },
  {
    actor: "Extrême droite",
    period: "1960-1980",
    use: "Recycler le thème du complot judéo-maçonnique.",
    cost: "La marginalité et la réputation.",
    sourceIds: ["SYN-013", "SYN-018"]
  },
  {
    actor: "Mouvance LaRouche / Cheminade",
    period: "1970-2025",
    use: "Structurer un récit global (Empire britannique, martinistes, banquiers).",
    cost: "La crédibilité scientifique.",
    sourceIds: ["SYN-013", "SYN-018"]
  },
  {
    actor: "Altermondialisme anti-élites",
    period: "1990-2025",
    use: "Donner un label simple aux « puissants ».",
    cost: "La confusion entre critique légitime et complotisme.",
    sourceIds: ["SYN-011", "SYN-018"]
  }
]

export const SYNARCHIE_FOREIGN: ReadonlyArray<SynarchieForeignRow> = [
  {
    archive: "NARA (RG 84)",
    cote: "Entry UD 2490, Box 2, Folder 7, 350:56-18-6",
    what: "Leahy-Hull, 1er décembre 1941 : transmission du rapport Chavin.",
    status: "localise",
    sourceIds: ["SYN-020"]
  },
  {
    archive: "NARA (RG 84)",
    cote: "Entry UD 2490, Box 2",
    what: "« Résumé No. 6 » (27 oct. 1941) ; « Synarchie and the Banque Worms » (14 juil. 1941).",
    status: "localise",
    sourceIds: ["SYN-021"]
  },
  {
    archive: "NARA (RG 226)",
    cote: "Entry 16, Boxes 672, 934, 1008",
    what: "Copies OSS du rapport Chavin ; rapports sur la banque Worms.",
    status: "localise",
    sourceIds: ["SYN-021"]
  },
  {
    archive: "Library of Congress",
    cote: "Mowrer Papers, Box 138, Folder 4 ; Leahy Papers, Box 13, Folder 1",
    what: "« Concerning France » (1944) ; réception américaine.",
    status: "localise",
    sourceIds: ["SYN-022"]
  },
  {
    archive: "U.S.S.M.E.",
    cote: "D-7, b. 4, doc. 40 (13 mai 1942)",
    what: "Rapport Vacca Maggiolini sur le « Movimento sinarchico in Francia ».",
    status: "localise",
    sourceIds: ["SYN-023"]
  },
  {
    archive: "PA AA / BA-MA",
    cote: "Botschaft Paris ; RW 34",
    what: "Ambassade Abetz ; Commission d'armistice ; réception du 7 sept. 1941.",
    status: "a_localiser",
    sourceIds: ["SYN-024"]
  },
  {
    archive: "TNA (Kew)",
    cote: "FO 371 ; FO 892",
    what: "Foreign Office ; ambassade britannique à Vichy.",
    status: "a_localiser",
    sourceIds: ["SYN-025"]
  },
  {
    archive: "BAR (Berne)",
    cote: "E 2200.41 ; E 2200.42",
    what: "Légations suisses à Paris et Vichy ; canal financier.",
    status: "a_localiser",
    sourceIds: ["SYN-026"]
  },
  {
    archive: "AAV (Vatican)",
    cote: "Segreteria di Stato, Francia 1941-1944",
    what: "Nonciature Valeri ; accusation de « synarchie vaticane ».",
    status: "a_localiser",
    sourceIds: ["SYN-027"]
  },
  {
    archive: "FRUS",
    cote: "1941, vol. II ; 1941-1943",
    what: "Correspondance diplomatique publiée ; le rapport Chavin est dans RG 84.",
    status: "localise",
    sourceIds: ["SYN-028"]
  }
]
