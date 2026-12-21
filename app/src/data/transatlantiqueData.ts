import type { RawExcerpt, SourcePiece } from "../framework/types.ts"

export type TransatlantiqueVerdict = "confirme" | "tronque" | "erreur_factuelle" | "refute"

export interface TransatlantiqueClaim {
  readonly id: string
  readonly author: string
  readonly claim: string
  readonly whatItSays: string
  readonly gap: string
  readonly verdict: TransatlantiqueVerdict
  readonly verdictLabel: string
  readonly status: "a_localiser" | "localise" | "lu" | "confronte"
  readonly sourceIds: ReadonlyArray<string>
}

export interface TransatlantiqueThesisRow {
  readonly id: string
  readonly title: string
  readonly authors: string
  readonly mechanism: string
  readonly strengths: string
  readonly invalidation: string
  readonly verdict: TransatlantiqueVerdict
  readonly verdictLabel: string
  /** Statut formel dérivé du modèle CUE v2 + Datalog */
  readonly modelStatus: "refuted" | "open_hypothesis" | "consensus"
  readonly sourceIds: ReadonlyArray<string>
}

export interface TransatlantiqueTimelineItem {
  readonly date: string
  readonly tier: "commercial" | "public" | "clandestin" | "europe" | "riposte"
  readonly title: string
  readonly detail: string
  readonly sourceIds: ReadonlyArray<string>
}

export interface TransatlantiqueTierRow {
  readonly id: "commercial" | "public" | "clandestin"
  readonly title: string
  readonly period: string
  readonly audience: string
  readonly instruments: string
  readonly amount: string
  readonly limit: string
  readonly sourceIds: ReadonlyArray<string>
}

export interface TransatlantiqueArchiveRow {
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

export const TRANSATLANTIQUE_SOURCES: ReadonlyArray<SourcePiece> = [
  p(
    "TRN-001",
    "Déclaration d'union franco-britannique du 16 juin 1940 (projet Jean Monnet / Cabinet de guerre Churchill)",
    "House of Commons Official Report, 5th Series, vol. 365, cols. 701–702 ; FRUS 1940, vol. I, doc. 224 (télégramme Kennedy) ; Fondation Jean Monnet pour l'Europe (Lausanne), AME 8/2",
    "Hansard / Office of the Historian (FRUS) / Fondation Jean Monnet",
    "1940-06-16",
    "Acte diplomatique et archive fédéraliste primaire",
    "trace",
    "lu",
    "https://history.state.gov/historicaldocuments/frus1940v01/d224",
    "Le 16 juin 1940, à la veille de la demande d'armistice de Pétain, le cabinet de guerre britannique transmet au gouvernement Paul Reynaud un projet de déclaration d'union indissoluble entre la France et la Grande-Bretagne — élaboré à Londres avec une impulsion directe de Jean Monnet, alors président du Comité de coordination franco-britannique (conservé dans le fonds AME 8/2 de Lausanne). Le texte prévoit des organes communs de défense, de politique étrangère, financière et économique, ainsi qu'une citoyenneté commune. Cette pièce établit de façon irréfutable l'antériorité du fédéralisme supranational de Monnet sept ans avant la création de la CIA (1947) et huit ans avant l'ACUE (1948).",
    "Elle réfute l'anachronisme selon lequel la CIA aurait « inventé » ou « converti » Jean Monnet au supranationalisme après 1947, mais elle ne dit rien des financements américains (ACUE, Fondation Ford) dont bénéficieront les réseaux pro-européens dans les années 1950.",
    [
      {
        label: "British Offer of Anglo-French Union (16 juin 1940 — House of Commons Official Report, vol. 365, cols. 701–702)",
        text: "The two Governments declare that France and Great Britain shall no longer be two nations but one Franco-British Union. The constitution of the Union will provide for joint organs of defence, foreign, financial, and economic policies. Every citizen of France will enjoy immediately citizenship of Great Britain, every British subject will become a citizen of France.",
        locator: "Parliamentary Debates, Fifth Series, vol. 365, cols. 701–702 ; dossier préparatoire Jean Monnet, Fondation Jean Monnet, AME 8/2"
      },
      {
        label: "Télégramme de l'ambassadeur américain Joseph P. Kennedy au secrétaire d'État (16 juin 1940, FRUS 1940 vol. I doc. 224)",
        text: "So the British drew up a declaration of union between France and England. All partners now, what you have is mine and what I have is yours. All damage done to France, England pays her share.",
        locator: "FRUS 1940, vol. I, doc. 224, Londres, 16 juin 1940"
      }
    ],
    "Établit l'antériorité du fédéralisme supranational de Jean Monnet 7 ans avant la CIA (1947) et 8 ans avant l'ACUE (1948). Ne tranche pas les financements américains reçus par les réseaux européens dans les années 1950.",
    "https://archives.jean-monnet.ch/archives/AME-008"
  ),
  p(
    "TRN-002",
    "Accords Blum-Byrnes du 28 mai 1946 — règlement prêt-bail, crédit Eximbank (650 M$) et annexe cinéma",
    "FRUS 1946, vol. V, docs. 307 & 308 ; TIAS No. 1928 / 61 Stat. (pt. 4) 4175 ; Légifrance JORFTEXT000000877806 (Accord Blum-Byrnes concernant le cinéma)",
    "Office of the Historian (FRUS) / Légifrance",
    "1946-05-28",
    "Accord bilatéral financier, commercial et cinématographique",
    "trace",
    "lu",
    "https://history.state.gov/historicaldocuments/frus1946v05/d308",
    "Quatre mois après la démission du général de Gaulle (20 janvier 1946), Léon Blum (assisté de Jean Monnet) signe à Washington le 28 mai 1946 avec le secrétaire d'État James F. Byrnes un ensemble d'accords liant l'effacement de la dette prêt-bail (Lend-Lease), un crédit Eximbank de 650 millions de dollars, la liquidation des surplus américains et des engagements de politique commerciale (clause de liaison explicite exigée par le National Advisory Council américain le 28 mai 1946, FRUS doc. 307). Sur le cinéma, l'annexe abolit le contingentement quantitatif de 1936 sur les films américains doublés et le remplace par un quota d'écran de 4 semaines par trimestre réservées aux films français (laissant 9 semaines sur 13 ouvertes à la concurrence, donc au stock de cinq ans de films hollywoodiens accumulés pendant l'Occupation).",
    "Les minutes FRUS et le télégramme Caffery prouvent le couplage assumé entre soutien financier américain et ralliement français à la politique commerciale ouverte de Washington, mais l'annexe seule ne tranche pas la part respective des pressions de la MPAA et de la sous-estimation par la délégation française des capacités de production des studios parisiens en 1946–1947 (dossier complet à ouvrir dans TRN-022).",
    [
      {
        label: "Télégramme de l'ambassadeur Jefferson Caffery au secrétaire d'État (Paris, 29 mai 1946, FRUS 1946 vol. V doc. 308)",
        text: "On commercial policy we have secured France's articulate support to our views as well as the removal of certain practices adverse to our business interests. The disposal of surplus in bulk has the virtue of drastically shortening the life of a difficult problem. The final settlement of lend-lease accounts is a statesmanlike action.",
        locator: "FRUS 1946, vol. V, doc. 308 ; TIAS No. 1928 / 61 Stat. (pt. 4) 4175"
      },
      {
        label: "Minutes de la 30e séance du National Advisory Council (Washington, 28 mai 1946, FRUS 1946 vol. V doc. 307)",
        text: "The principal change made in the draft was the insertion of a paragraph to make it clear that no one of the various settlements would be valid or in effect if circumstances should make it impossible for any of the other settlements to be finalized. [...] It was the intent of the U.S. group to make sure that the Export-Import Bank credit would not be effective, in the event that this ratification, or any other necessary steps were not taken by the French on other agreements.",
        locator: "FRUS 1946, vol. V, doc. 307, 28 mai 1946"
      }
    ],
    "Prouve la clause de liaison explicite (NAC 28 mai 1946) entre crédit Eximbank et concessions commerciales/cinéma (4 sem./trim.). Ne détaille pas seul les débats internes de la sous-commission cinéma (TRN-022).",
    "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000000877806"
  ),
  p(
    "TRN-003",
    "Loi n° 48-1474 du 23 septembre 1948 instituant une aide temporaire à l'industrie cinématographique (Taxe spéciale additionnelle / CNC)",
    "Loi n° 48-1474 du 23 septembre 1948 (JO) ; Code de l'industrie cinématographique art. 27 ; Cour des comptes / Sénat, Rapport r12-012 annexe (août 2012)",
    "Légifrance / Sénat / Cour des comptes",
    "1948-09-23",
    "Loi fiscale sectorielle et rapport officiel de la Cour des comptes",
    "trace",
    "lu",
    "https://www.senat.fr/rap/r12-012/r12-012-annexe.pdf",
    "Après le choc de 1947 (afflux de plus de 300 films américains déjà amortis) et les manifestations du début 1948, la France renégocie l'annexe cinéma des accords Blum-Byrnes en septembre 1948 (passage du quota d'écran à 5 semaines par trimestre et rétablissement d'un plafond sur les films doublés) et vote la loi n° 48-1474 du 23 septembre 1948 instituant une aide temporaire à l'industrie cinématographique. Elle crée la Taxe spéciale additionnelle (TSA) prélevée sur toutes les entrées en salles en France métropolitaine — y compris celles des films hollywoodiens — pour alimenter le soutien financier à la production et à l'exploitation françaises via le CNC (créé le 25 octobre 1946).",
    "Elle démontre que la France n'est pas restée passive devant l'ouverture de 1946 et a retourné le succès commercial de Hollywood en source de financement de son propre cinéma, mais ne mesure pas à elle seule l'évolution de la part de marché américaine sur les décennies 1950–2020.",
    [
      {
        label: "Cour des comptes — Communication à la commission des finances du Sénat (août 2012, rapport Sénat r12-012 annexe)",
        text: "Créée par la loi du 23 septembre 1948 [Loi n° 48-1474 du 23 septembre 1948 instituant une aide temporaire à l'industrie cinématographique], la taxe spéciale additionnelle (TSA) est la plus ancienne des taxes affectées au CNC. Acquittée par les exploitants d'établissements de spectacle cinématographique situés en France métropolitaine, la taxe est assise sur les recettes générées par les entrées en salles.",
        locator: "Sénat, Rapport r12-012 annexe (Cour des comptes, août 2012), miroir PDF local disponible"
      }
    ],
    "Prouve la riposte institutionnelle française deux ans après Blum-Byrnes : taxation de toutes les entrées en salles (y compris des films américains) pour financer la production française via le CNC.",
    "https://www.legifrance.gouv.fr/codes/id/LEGISCTA000006136279/"
  ),
  p(
    "TRN-004",
    "Smith-Mundt Act (Public Law 80-402, 27 janvier 1948) — diplomatie publique officielle américaine",
    "United States Information and Educational Exchange Act of 1948, P.L. 80-402, ch. 36, 62 Stat. 6 (27 janvier 1948)",
    "U.S. Government Publishing Office (GovInfo)",
    "1948-01-27",
    "Loi fédérale américaine de diplomatie publique",
    "trace",
    "lu",
    "https://www.govinfo.gov/content/pkg/STATUTE-62/pdf/STATUTE-62-Pg6.pdf",
    "Signé par le président Harry Truman le 27 janvier 1948, le United States Information and Educational Exchange Act (dit Smith-Mundt Act) donne pour la première fois en temps de paix une base légale permanente à la diplomatie publique officielle des États-Unis à l'étranger : diffusion d'information sur la politique américaine (Voice of America, bibliothèques, publications) et échanges éducatifs, scientifiques et artistiques (complétant le Fulbright Act de 1946). Il forme le premier étage — public et voté par le Congrès — de l'architecture d'influence américaine d'après-guerre.",
    "Cette loi encadre la diplomatie officielle contrôlée par le Congrès ; précisément parce qu'elle reste soumise aux crédits et aux enquêtes parlementaires conservatrices (affaire Advancing American Art, ART-005), elle ne couvre ni les opérations clandestines (NSC 10/2, TRN-006) ni le soutien à la gauche non communiste européenne.",
    [
      {
        label: "Public Law 80-402, Section 2 — Objectives (27 janvier 1948, 62 Stat. 6)",
        text: "The Congress hereby declares that the objectives of this Act are to enable the Government of the United States to promote a better understanding of the United States in other countries, and to increase mutual understanding between the people of the United States and the people of other countries. Among the means to be used in achieving these objectives are— (1) an information service to disseminate abroad information about the United States, its people, and policies [...] (2) an educational exchange service to cooperate with other nations in— [...] (c) the interchange of developments in the field of education, the arts, and sciences.",
        locator: "U.S. Statutes at Large, vol. 62, p. 6 (27 janvier 1948), miroir PDF local disponible"
      }
    ],
    "Fonde l'étage public officiel du soft power américain en temps de paix (information et échanges artistiques/éducatifs), mais reste soumis au contrôle du Congrès conservateur.",
    "https://www.usagm.gov/who-we-are/oversight/legislation/smith-mundt/"
  ),
  p(
    "TRN-005",
    "Economic Cooperation Act of 1948 (Plan Marshall, P.L. 80-472, 3 avril 1948) et Informational Media Guaranty (Section 111(b)(3))",
    "Foreign Assistance Act of 1948, Title I (Economic Cooperation Act), P.L. 80-472, ch. 169, 62 Stat. 137 & 145 (3 avril 1948)",
    "U.S. Government Publishing Office (GovInfo) / FRASER St. Louis Fed",
    "1948-04-03",
    "Loi fédérale américaine (Plan Marshall et garantie de convertibilité culturelle)",
    "trace",
    "lu",
    "https://www.govinfo.gov/content/pkg/STATUTE-62/pdf/STATUTE-62-Pg137.pdf",
    "La loi instituant le Plan Marshall (Economic Cooperation Act of 1948, P.L. 80-472, qui débloquera environ 13 milliards de dollars jusqu'en 1951) comporte, à sa Section 111(b)(3), un mécanisme financier méconnu : l'Informational Media Guaranty (IMG). Doté d'un plafond initial de 15 millions de dollars dès la première année (garanties jusqu'à 14 ans, soit avril 1962), ce dispositif garantit aux entreprises américaines produisant ou distribuant des « médias d'information » (livres, presse, films) la conversion en dollars par le Trésor américain de leurs recettes bloquées en devises européennes non convertibles — le gouvernement américain récupérant en contrepartie les monnaies locales.",
    "Le texte législatif établit le mécanisme juridique et le plafond initial de 15 millions de dollars la première année, mais la ventilation exacte pays par pays et par studio ou éditeur entre 1948 et 1962 relève des archives opérationnelles ECA / USIA (TRN-022).",
    [
      {
        label: "Economic Cooperation Act of 1948, Section 111(b)(3) — Informational Media Guaranty (3 avril 1948, 62 Stat. 145)",
        text: "by making, under rules and regulations to be prescribed by the Administrator, guaranties to any person of investments in connection with projects approved by the Administrator and the participating country concerned as furthering the purposes of this title (including guaranties of investments in enterprises producing or distributing informational media: Provided, That the amount of such guaranties in the first year after the date of the enactment of this Act does not exceed $15,000,000), which guaranties shall terminate not later than fourteen years from the date of enactment of this Act [...] limited to the transfer into United States dollars of other currencies, or credits in such currencies, received by such person as income from the approved investment.",
        locator: "U.S. Statutes at Large, vol. 62, pp. 137 & 145 (3 avril 1948), miroir PDF local disponible"
      }
    ],
    "Prouve la subvention de convertibilité en dollars accordée par le Trésor US aux entreprises de médias américaines (15 M$ dès la 1re année). La ventilation par pays et studio reste dans NARA RG 469 (TRN-022).",
    "https://fraser.stlouisfed.org/title/foreign-assistance-act-1948-economic-cooperation-act-1948-1298/fulltext"
  ),
  p(
    "TRN-006",
    "Directive secrète NSC 10/2 (18 juin 1948) et note historique CIA sur NSC 4-A (19 décembre 1947)",
    "NARA RG 273, NSC 10/2 (18 juin 1948) — FRUS 1945–1950 Intelligence, doc. 292 ; CIA Historical Paper (23 février 1967), FRUS 1964–1968, vol. XXXIII, doc. 263",
    "Office of the Historian (FRUS) / NARA",
    "1948-06-18",
    "Directive secrète du Conseil de sécurité nationale (déclassifiée)",
    "trace",
    "lu",
    "https://history.state.gov/historicaldocuments/frus1945-50Intel/d292",
    "Approuvée le 17 juin et diffusée le 18 juin 1948 pour remplacer NSC 4-A (19 décembre 1947), la directive Top Secret NSC 10/2 pose l'acte de naissance institutionnel de la guerre politique et culturelle clandestine américaine en temps de paix. Constatant que les activités publiques du gouvernement américain doivent être complétées par des opérations couvertes (covert operations), le Conseil de sécurité nationale crée au sein de la CIA un Office of Special Projects (qui deviendra l'Office of Policy Coordination, OPC, dirigé par Frank Wisner) placé sous la responsabilité conjointe du DCI et des représentants des Départements d'État et de la Défense. C'est le cadre juridique secret qui rendra possibles l'ACUE (TRN-012) et le Congrès pour la liberté de la culture (ART-008).",
    "NSC 10/2 fonde l'autorité juridique générale des opérations couvertes de la CIA, mais ne nomme ni l'ACUE, ni Jean Monnet, ni le MoMA, ni aucun budget précis par organisation bénéficiaire.",
    [
      {
        label: "National Security Council Directive NSC 10/2 (Washington, 18 juin 1948 — FRUS 1945–1950 Intelligence, doc. 292)",
        text: "The National Security Council, taking cognizance of the vicious covert activities of the USSR, its satellite countries and Communist groups to discredit and defeat the aims and activities of the United States and other Western powers, has determined that, in the interests of world peace and US national security, the overt foreign activities of the US Government must be supplemented by covert operations. [...] A new Office of Special Projects shall be created within the Central Intelligence Agency to plan and conduct covert operations.",
        locator: "NARA RG 273, NSC 10/2 ; FRUS 1945–1950, Emergence of the Intelligence Establishment, doc. 292"
      },
      {
        label: "Note historique préparée par la CIA (23 février 1967 — FRUS 1964–1968, vol. XXXIII, doc. 263)",
        text: "The first formal authority for what is now called \"covert action\" in the post-World War II era was the National Security Council (NSC) directive NSC 4-A, which was approved on 19 December 1947. [...] NSC 4-A was refined and superseded by the issuance on 18 June 1948 of a new NSC directive, NSC 10/2.",
        locator: "FRUS 1964–1968, vol. XXXIII, Organization and Management of Foreign Policy, doc. 263"
      }
    ],
    "Établit le mandat juridique Top Secret des opérations politiques et culturelles clandestines de la CIA en temps de paix (Office of Special Projects / OPC). Ne nomme pas les organisations bénéficiaires.",
    "https://history.state.gov/historicaldocuments/frus1964-68v33/d263"
  ),
  p(
    "TRN-007",
    "Dérogation agricole américaine au GATT (US Waiver, 5 mars 1955, Section 22 de l'Agricultural Adjustment Act)",
    "GATT Contracting Parties, Ninth Session, Report of Working Party 6 (3 mars 1955, L/339) & Decision of 5 March 1955 (BISD 3S/32) ; Spec(84)9",
    "Organisation mondiale du commerce (GATT Digital Library)",
    "1955-03-05",
    "Décision juridique multilatérale du GATT",
    "trace",
    "lu",
    "https://www.wto.org/gatt_docs/English/SULPDF/90690020.pdf",
    "Alors que les États-Unis promeuvent depuis 1946–1947 l'ouverture commerciale multilatérale et la suppression des quotas industriels en Europe, un amendement du Congrès de 1951 à la Section 22 de l'Agricultural Adjustment Act (1933) interdit au président d'appliquer tout accord commercial international qui contredirait les quotas et restrictions agricoles américains. Le 5 mars 1955, les Parties contractantes du GATT accordent aux États-Unis une dérogation sans limitation de durée (waiver, BISD 3S/32) aux articles II et XI, tout en déplorant officiellement qu'elle porte atteinte aux concessions accordées par Washington. Cette dérogation durera quarante ans, jusqu'au cycle d'Uruguay (1994).",
    "Elle prouve sans ambiguïté la sélectivité du libre-échange américain (ouverture industrielle et culturelle à l'exportation, protection agricole à l'importation), sans impliquer que le GATT n'ait apporté aucun gain commercial aux exportateurs industriels européens ou allemands.",
    [
      {
        label: "GATT — Report of Working Party 6 on the United States Waiver (3 mars 1955, p. 1)",
        text: "By the draft Decision, a waiver would be granted to the United States of its obligations under the provisions of Articles II and XI of the Agreement to the extent necessary to prevent a conflict between such provisions and action required by Section 22 [of the United States Agricultural Adjustment Act of 1933, as amended].",
        locator: "GATT Ninth Session, 3 mars 1955, WTO Digital Library (90690020.pdf), miroir PDF local disponible"
      },
      {
        label: "GATT — Synthèse officielle Spec(84)9 sur la décision du 5 mars 1955 (BISD 3S/32)",
        text: "By Decision of 5 March 1955, the CONTRACTING PARTIES, pursuant to Article XXV:5(a), waived the obligations of the United States under the provisions of Articles II and XI [...] they regretted that circumstances make it necessary for the United States to continue to apply import restrictions which, in certain cases, adversely affected the trade of a number of contracting parties, impaired concessions granted by the United States and thus impeded the attainment of the objectives of the General Agreement (BISD 3S/32).",
        locator: "GATT Document Spec(84)9, §§ 7–8 (WTO Digital Library)"
      }
    ],
    "Preuve primaire du libre-échange asymétrique : Washington obtient une dérogation sans limite de durée pour ses quotas agricoles (1955-1994) tout en poussant l'ouverture industrielle ailleurs.",
    "https://www.wto.org/gatt_docs/English/SULPDF/92240022.pdf"
  ),
  p(
    "TRN-008",
    "Traité instituant la Communauté économique européenne (Rome, 25 mars 1957)",
    "Traité CEE signé à Rome le 25 mars 1957 (entré en vigueur le 1er janvier 1958) ; EUR-Lex & CVCE Luxembourg",
    "EUR-Lex / Centre virtuel de la connaissance sur l'Europe (CVCE)",
    "1957-03-25",
    "Traité international fondateur",
    "trace",
    "lu",
    "https://eur-lex.europa.eu/FR/legal-content/summary/treaty-of-rome-eec.html",
    "Signé le 25 mars 1957 par six États européens (RFA, Belgique, France, Italie, Luxembourg, Pays-Bas), le Traité de Rome institue un marché commun fondé sur l'élimination progressive des droits de douane internes et la loyauté dans la concurrence, mais couplé à un tarif douanier commun externe (annexe I) et à une Politique agricole commune (PAC) (articles 38 et suivants). Loin d'être une zone de libre-échange mondial sans frontières dès 1957, la CEE initiale est un compromis franco-allemand : ouverture industrielle interne (souhaitée par Bonn) contre protection agricole et tarif extérieur commun (exigés par Paris).",
    "Le texte de 1957 fixe le compromis fondateur d'union douanière protégée ; le basculement vers la libre circulation totale des capitaux et l'ouverture globale interviendra trente ans plus tard avec l'Acte unique (1986), Maastricht (1992) et l'OMC (1994).",
    [
      {
        label: "Traité instituant la Communauté économique européenne (Rome, 25 mars 1957 — Articles 1 et 2, CVCE)",
        text: "Par le présent Traité, les HAUTES PARTIES CONTRACTANTES instituent entre Elles une COMMUNAUTÉ ÉCONOMIQUE EUROPÉENNE. [...] La Communauté a pour mission, par l'établissement d'un marché commun et par le rapprochement progressif des politiques économiques des États membres, de promouvoir un développement harmonieux des activités économiques dans l'ensemble de la Communauté, une expansion continue et équilibrée.",
        locator: "Traité CEE (Rome, 25 mars 1957), Office des publications officielles des Communautés européennes / CVCE"
      }
    ],
    "Établit que la CEE de 1957 est une union douanière hybride (marché commun interne + tarif extérieur commun et PAC), non un libre-échange mondial sans frontières dès l'origine.",
    "https://www.cvce.eu/content/publication/2004/2/6/074d5033-3737-45ec-9887-b455e44cc990/publishable_fr.pdf"
  ),
  p(
    "TRN-009",
    "Loi sur la Deutsche Bundesbank (26 juillet 1957) — ancrage de l'ordolibéralisme allemand",
    "Gesetz über die Deutsche Bundesbank vom 26. Juli 1957, BGBl. I 1957 S. 745 (révisé 1992/2013)",
    "Bundesgesetzblatt / Deutsche Bundesbank / Gesetze im Internet",
    "1957-07-26",
    "Loi fédérale allemande fondatrice",
    "trace",
    "lu",
    "https://www.gesetze-im-internet.de/bbankg/BJNR007450957.html",
    "Adoptée quatre mois après le Traité de Rome, la loi du 26 juillet 1957 institue la Deutsche Bundesbank comme personne morale de droit public fédérale indépendante du gouvernement, centrée sur la stabilité monétaire et la discipline de concurrence (modèle porté par Ludwig Erhard et l'école ordolibérale de Fribourg — Walter Eucken, Wilhelm Röpke). Cette pièce documente que l'orientation vers la concurrence et la discipline monétaire de la construction européenne ne procède pas uniquement d'une pression américaine : elle possède une racine constitutionnelle et économique allemande propre, qui inspirera trente-cinq ans plus tard le statut de la BCE dans le traité de Maastricht (voir Dossier 02).",
    "Elle réfute une lecture qui attribuerait l'architecture concurrentielle européenne au seul lobbying de Washington, sans effacer le fait que les États-Unis avaient déjà encouragé en 1948 la création de la Bank deutscher Länder (ancêtre de la Bundesbank) dans le cadre de la réforme monétaire ouest-allemande.",
    [
      {
        label: "Gesetz über die Deutsche Bundesbank (26 juillet 1957, BGBl. I S. 745, § 2 & § 3)",
        text: "Die Deutsche Bundesbank ist eine bundesunmittelbare juristische Person des öffentlichen Rechts. [...] Sie wirkt an der Erfüllung seiner Aufgaben mit dem vorrangigen Ziel mit, die Preisstabilität zu gewährleisten.",
        locator: "Bundesgesetzblatt Jahrgang 1957 Teil I Nr. 33, S. 745 ; texte consolidé sur Gesetze im Internet / Deutsche Bundesbank"
      }
    ],
    "Prouve l'existence d'une racine allemande propre (ordolibéralisme, indépendance monétaire, concurrence) dans l'architecture européenne, distincte de la seule pression américaine.",
    "https://www.bundesbank.de/de/startseite/gesetz-ueber-die-deutsche-bundesbank-598136"
  ),
  p(
    "TRN-010",
    "Proclamation 3564 du président Lyndon B. Johnson (4 décembre 1963) — la « guerre du poulet » (Chicken War) contre la CEE",
    "Presidential Proclamation 3564, 4 décembre 1963, 77 Stat. 1035 (Trade Expansion Act of 1962, sec. 252(c))",
    "U.S. Government Publishing Office (GovInfo) / UCSB American Presidency Project",
    "1963-12-04",
    "Proclamation présidentielle de représailles douanières",
    "trace",
    "lu",
    "https://www.govinfo.gov/content/pkg/STATUTE-77/pdf/STATUTE-77-Pg1035.pdf",
    "En 1962, la CEE applique le règlement n° 22 de la Politique agricole commune, qui triple les droits de douane sur les importations de volailles américaines en Allemagne de l'Ouest (passant de 4,5 à 13,5 cents/livre). Après dix-huit mois de négociations infructueuses, le président Lyndon B. Johnson signe le 4 décembre 1963 la Proclamation 3564 (77 Stat. 1035) : les États-Unis suspendent leurs concessions tarifaires du GATT et frappent d'une surtaxe de 25 % les camions utilitaires légers, le cognac/brandy, la fécule de pomme de terre et la dextrine (produits ciblant à 94 % la RFA et la France). Cette archive officielle prouve frontalement qu'à peine cinq ans après le Traité de Rome, la CEE défendait des intérêts commerciaux autonomes qui entraient en conflit douanier ouvert avec Washington.",
    "Elle invalide la thèse maximaliste d'une CEE entièrement soumise aux intérêts commerciaux américains, mais ne concerne que le différend agricole et industriel de 1962–1964 (et la surtaxe américaine de 25 % sur les pick-up importés est restée en vigueur pendant des décennies).",
    [
      {
        label: "Presidential Proclamation 3564 (Washington, 4 décembre 1963, 77 Stat. 1035)",
        text: "WHEREAS the European Economic Community maintains unreasonable import restrictions upon imports of poultry from the United States; WHEREAS such unreasonable import restrictions directly and substantially burden United States commerce; [...] NOW, THEREFORE, I, LYNDON B. JOHNSON, President of the United States of America, [...] do hereby proclaim [...] the suspension of the application of the benefits of certain trade agreement concessions.",
        locator: "U.S. Statutes at Large, vol. 77, p. 1035 (4 décembre 1963), miroir PDF local disponible"
      }
    ],
    "Prouve un conflit douanier frontal entre Washington et la CEE (surtaxe US de 25 % contre la PAC), réfutant la thèse d'une Communauté européenne simple marionnette commerciale américaine.",
    "https://www.presidency.ucsb.edu/documents/proclamation-3564-proclamation-increasing-rates-duty-specified-articles"
  ),
  p(
    "TRN-011",
    "Rapport du Comité Katzenbach (24 mars 1967) et directive Lyndon B. Johnson (29 mars 1967) — fin des financements secrets CIA",
    "FRUS 1917–1972, vol. VII, Public Diplomacy, doc. 144 ; Weekly Compilation of Presidential Documents, vol. 3, p. 556 (29 mars 1967)",
    "Office of the Historian (FRUS) / The American Presidency Project (UCSB)",
    "1967-03-29",
    "Rapport gouvernemental officiel et directive présidentielle",
    "trace",
    "lu",
    "https://www.presidency.ucsb.edu/documents/statement-the-president-concerning-the-report-the-relationship-between-the-cia-and-private",
    "Pièce charnière commune au Dossier 07 et au Dossier 06 (ART-011). À la suite des révélations de presse de 1966–1967 (New York Times, Ramparts) sur les financements clandestins de la CIA vers des organisations étudiantes, syndicales et culturelles privées (NSA, CCF, réseaux européens), la commission présidée par Nicholas Katzenbach confirme au président Johnson l'ampleur des liens CIA-organisations privées après examen de milliers de pages de rapports. Le 29 mars 1967, Johnson interdit formellement à toute agence fédérale toute assistance financière secrète, directe ou indirecte, à une organisation éducative ou privée américaine, y compris pour ses activités à l'étranger.",
    "La directive confirme au plus haut niveau de l'État l'existence systémique des financements clandestins de guerre froide (1948–1967), mais son texte public ne publie pas le tableau chiffré détaillé de chaque organisation (ACUE, CCF, syndicats) ni les annexes classifiées.",
    [
      {
        label: "Déclaration du président Lyndon B. Johnson (29 mars 1967 — Weekly Compilation of Presidential Documents, vol. 3, p. 556)",
        text: "No federal agency shall provide any covert financial assistance or support, direct or indirect, to any of the nation's educational or private voluntary organizations. This policy specifically applies to all foreign activities of such organizations and it reaffirms present policy with respect to their domestic activities.",
        locator: "Weekly Compilation of Presidential Documents, vol. 3, p. 556, 29 mars 1967 ; pièce croisée avec ART-011 (Dossier 06)"
      }
    ],
    "Confirme officiellement au niveau présidentiel l'existence des financements secrets CIA d'organisations privées à l'étranger et y met fin ; pièce charnière reliant Dossier 07 et Dossier 06 (ART-011).",
    "https://history.state.gov/historicaldocuments/frus1917-72PubDipv07/d144"
  ),
  p(
    "TRN-012",
    "Richard J. Aldrich (1997), « OSS, CIA and European Unity: The American Committee on United Europe, 1948–60 »",
    "Diplomacy & Statecraft, vol. 8, n° 1, mars 1997, pp. 184–227 (DOI 10.1080/09592299708406035)",
    "University of Warwick / Frank Cass (Taylor & Francis)",
    "1997-03",
    "Article universitaire sur archives déclassifiées CIA / NARA / ACUE",
    "interpretation",
    "lu",
    "https://warwick.ac.uk/fac/soc/pais/people/aldrich/publications/oss_cia_united_europe_eec_eu.pdf",
    "Aldrich décrit plus de 3 millions de dollars d’aide clandestine via l’ACUE en 1949–1960. Les fonds sont principalement gouvernementaux, mais aussi privés. Pour le Mouvement européen, il estime la part américaine proche de la moitié de fin 1948 à début 1953. Les deux tiers avancés pour 1953–1960 restent une hypothèse.",
    "Aldrich démontre un financement clandestin massif de la campagne fédéraliste européenne, mais souligne lui-même que Donovan et Dulles répondaient à des demandes d'aide de dirigeants européens déjà engagés (Coudenhove-Kalergi, Churchill, fédéralistes) : l'ACUE amplifie et oriente un mouvement européen existant, elle ne le fabrique pas ex nihilo et ne suffit pas à faire adopter la CED (rejetée par l'Assemblée nationale française en août 1954).",
    [
      {
        label: "Richard J. Aldrich, Diplomacy & Statecraft, vol. 8, n° 1 (mars 1997), p. 184–185",
        text: "It will be argued here that the discreet injection of over three million dollars between 1949 and 1960, mostly from US government sources, was central to efforts to drum up mass support for the Schuman Plan, the European Defence Community and a European Assembly with sovereign powers. This covert contribution never formed less than half the European Movement's budget and, after 1952, probably two-thirds. [...] The conduit for American assistance was the American Committee on United Europe (ACUE), directed by senior figures from the American intelligence community. This body was organized in the early Summer of 1948 by Allen Welsh Dulles [...] and also by William J. Donovan, former head of the wartime Office of Strategic Services (OSS).",
        locator: "Diplomacy & Statecraft, vol. 8, n° 1 (mars 1997), pp. 184–227, miroir PDF local disponible"
      }
    ],
    "Aide américaine via l’ACUE ; distinguer le cumul en dollars, les estimations de Rebattet et la part de la CIA (p. 185, 207, 212 et 214).",
    "https://doi.org/10.1080/09592299708406035"
  ),
  p(
    "TRN-013",
    "Geir Lundestad (1986), « Empire by Invitation? The United States and Western Europe, 1945–1952 »",
    "Journal of Peace Research, vol. 23, n° 3, septembre 1986, pp. 263–277 (DOI 10.1177/002234338602300305)",
    "PRIO / SAGE / Oxford Academic",
    "1986-09",
    "Article historiographique de référence sur les relations transatlantiques",
    "interpretation",
    "lu",
    "https://journals.sagepub.com/doi/10.1177/002234338602300305",
    "L'historien norvégien Geir Lundestad propose une grille de lecture qui évite les deux caricatures symétriques (impérialisme unilatéral imposé par la force vs partenariat purement égalitaire). Entre 1945 et 1952, l'expansion américaine en Europe occidentale est plus étendue que l'expansion soviétique, mais elle repose sur un arsenal diversifié (crédits, Marshall, sécurité, intégration européenne) et surtout sur une demande active (« invitation ») de la majorité des gouvernements ouest-européens face à la pénurie de dollars et à la crainte soviétique — invitation qui devient ensuite plus ambiguë dès les années 1960 (gaullisme, conflits commerciaux).",
    "C'est un cadre d'interprétation macro-historique (étage interprétation) : il éclaire la convergence d'intérêts des gouvernements européens de 1945–1952, mais ne mesure pas le coût sectoriel de l'asymétrie commerciale (cinéma 1946, waiver agricole 1955) ni les opérations clandestines menées à l'insu des parlements.",
    [
      {
        label: "Geir Lundestad, Journal of Peace Research, vol. 23, n° 3 (septembre 1986), résumé",
        text: "Second, if this American expansion created what we could call an American empire, this was to a large extent an empire by invitation. Unlike the Soviet Union, which frequently had to rely on force to further its interests, the United States possessed an arsenal of diverse instruments. In fact, the United States was often invited to play a more active role.",
        locator: "Journal of Peace Research, vol. 23, n° 3 (1986), pp. 263–277"
      }
    ],
    "Cadre historiographique montrant que l'expansion américaine en Europe occidentale repose largement sur une demande active des gouvernements européens de 1945-1952 face à la pénurie et à l'URSS.",
    "https://www.prio.org/publications/1357"
  ),
  p(
    "TRN-014",
    "Pascaline Winand (2001), 20 ans d'action du Comité Jean Monnet (1955–1975)",
    "Problématiques Européennes n° 8, Notre Europe / Institut Jacques Delors, mai 2001 (avec la Fondation Jean Monnet, Lausanne)",
    "Institut Jacques Delors / Fondation Jean Monnet pour l'Europe",
    "2001-05",
    "Étude historique sur les archives du Comité d'action (fonds AMK)",
    "interpretation",
    "lu",
    "https://institutdelors.eu/content/uploads/2025/04/probl8-fr-2.pdf",
    "Étude fondée sur les archives de la Fondation Jean Monnet à Lausanne (AMK et AMKC, plus de 100 000 pièces). Après son départ de la Haute Autorité de la CECA en 1955, Jean Monnet crée le Comité d'action pour les États-Unis d'Europe (siège juridique à Lausanne), qui réunit les dirigeants des partis non communistes et des syndicats des Six pour pousser les gouvernements vers Euratom, le Marché commun puis l'adhésion britannique. L'étude documente le mode d'action de Monnet (réseaux transnationaux d'élites, liens constants avec les décideurs américains de Washington) tout en montrant son autonomie tactique d'entrepreneur politique européen.",
    "Cette synthèse publiée avec le concours de la Fondation Jean Monnet reste centrée sur l'action politique du Comité et ne publie pas la comptabilité intégrale des subventions privées ou américaines (Fondation Ford, donateurs US), qui relève du dépouillement direct des sous-fonds AMW et AMKC 23 (TRN-021).",
    [
      {
        label: "Pascaline Winand, 20 ans d'action du Comité Jean Monnet (1955–1975), Notre Europe, mai 2001",
        text: "Fondation Jean Monnet pour l'Europe. Créée en 1978 par Jean Monnet qui lui a transféré l'ensemble de ses archives. [...] Son siège a été choisi par Jean Monnet à Lausanne, ville qui avait abrité le siège juridique de son Comité d'action et des outils scientifiques qui l'accompagnaient.",
        locator: "Notre Europe / Institut Jacques Delors, Problématiques Européennes n° 8, mai 2001, miroir PDF local disponible"
      }
    ],
    "Documente le fonctionnement du Comité d'action de Monnet (Lausanne) et ses liens transatlantiques, mais ne publie pas la ventilation comptable des subventions américaines (TRN-021).",
    "https://archives.jean-monnet.ch/archives/JeanMonnetAMK"
  ),
  p(
    "TRN-015",
    "Philippe Mioche (2007), « Jean Monnet, homme d'affaires à la lumière de nouvelles archives »",
    "Parlement[s], Revue d'histoire politique, 2007/3, n° HS 3, pp. 55–72 (DOI 10.3917/parl.hs03.0055)",
    "Cairn.info / Fondation Jean Monnet pour l'Europe",
    "2007",
    "Article historique sur les archives privées de Jean Monnet (1924–1945)",
    "interpretation",
    "lu",
    "https://shs.cairn.info/revue-parlements1-2007-3-page-55?lang=fr",
    "À partir des archives de Lausanne sur les années 1935–1945, l'historien Philippe Mioche éclaire ce que les Mémoires de Monnet passent vite sous silence : avant son engagement européen tardif (vers la cinquantaine finissante), Jean Monnet a mené une longue carrière de banquier d'affaires international entre 1924 et la Seconde Guerre mondiale (notamment à New York et en Chine). Cette sociologie d'affaires explique matériellement sa proximité organique avec les banquiers, avocats et hauts fonctionnaires américains (Dulles, McCloy, Ball, Bruce) dès avant 1945 — sans avoir besoin de postuler un recrutement secret par la CIA.",
    "Elle documente le terreau professionnel et culturel transatlantique de Monnet avant 1945, mais ne couvre pas les flux financiers de l'ACUE ni du Comité d'action après 1955.",
    [
      {
        label: "Philippe Mioche, Parlement[s], Revue d'histoire politique, 2007/3, n° HS 3, p. 55",
        text: "On sait que son engagement européen est tardif : c'est vers la cinquantaine finissante qu'il quitte les affaires pour se consacrer au projet européen. Or nous connaissons peu de choses précises sur la longue pratique des affaires de Jean Monnet. Celle-ci comporte deux périodes : de 1904 à 1914 et de 1924 à la Seconde Guerre mondiale. Les mémoires de Jean Monnet sont peu disertes.",
        locator: "Parlement[s], n° HS 3, 2007, pp. 55–72 (Cairn.info)"
      }
    ],
    "Éclaire la carrière de banquier international de Jean Monnet (1924-1940), expliquant son réseau américain avant la guerre sans supposer un recrutement par les services secrets."
  ),
  p(
    "TRN-016",
    "Frédéric Gimello-Mesplomb (2014), « La 'qualité' comme clef de voûte de la politique française du cinéma (1953–1959) »",
    "In Dimitri Vezyroglou (dir.), Le cinéma : une affaire d'État 1945–1970, Paris, La Documentation française, 2014, pp. 57–75 (HAL halshs-00997949)",
    "HAL-SHS (CNRS / EHESS / Comité d'histoire du ministère de la Culture)",
    "2014",
    "Chapitre universitaire sur la genèse du soutien public au cinéma français",
    "interpretation",
    "lu",
    "https://shs.hal.science/halshs-00997949/document",
    "Cet article universitaire retrace la transformation institutionnelle du cinéma français après le choc des accords Blum-Byrnes : la loi d'aide temporaire du 23 septembre 1948, initialement votée dans l'urgence de la crise franco-américaine, est pérennisée en 1953 sous forme d'un Fonds de développement (loi n° 53-684 du 6 août 1953), puis complétée en 1959 par le Compte de soutien et l'avance sur recettes (décret du 16 juin 1959, rattachant le CNC au ministère des Affaires culturelles d'André Malraux). L'État français répond à la puissance industrielle américaine non par l'autarcie, mais par une redistribution interne assise sur le box-office global.",
    "Elle analyse la réponse réglementaire française de 1948–1959, mais n'examine pas les archives américaines de la MPAA ni le volet diplomatique global des négociations de Washington de mai 1946 (TRN-022).",
    [
      {
        label: "Frédéric Gimello-Mesplomb, Le cinéma : une affaire d'État 1945–1970 (2014, HAL halshs-00997949, p. 1)",
        text: "Cet infléchissement s'effectue à l'occasion de la transformation, en 1953, de la loi d'Aide temporaire de 1948, initialement votée dans l'urgence des accords franco-américains Blum-Byrnes, en un Fonds de développement chargé d'offrir aux professionnels les moyens de produire des films dont la qualité pourrait offrir un gage de succès sur le marché français comme à l'exportation.",
        locator: "HAL-SHS halshs-00997949 / La Documentation française, 2014, pp. 57–75"
      }
    ],
    "Relie directement la loi d'urgence de 1948 (post Blum-Byrnes) au Fonds de développement (1953) et à l'avance sur recettes (1959), matrice durable du cinéma français."
  ),
  p(
    "TRN-017",
    "Ivan Bernier (1993), « Commerce international et cultures nationales : le débat sur la clause d'exception culturelle dans l'Uruguay Round »",
    "Chaire UNESCO sur la diversité des expressions culturelles, Université Laval, 1993 ; complété par Courrier hebdomadaire du CRISP, 1994/24",
    "Université Laval (Chaire UNESCO) / Cairn.info (CRISP)",
    "1993-12",
    "Étude juridique internationale sur le GATT/GATS et l'audiovisuel",
    "interpretation",
    "lu",
    "https://www.unescodec.chaire.ulaval.ca/sites/unescodec.chaire.ulaval.ca/files/uploads/ibernier_cceint_uruguay_round_hec_1993.pdf",
    "Quarante-sept ans après les accords Blum-Byrnes (1946), le même affrontement juridique resurgit à la clôture du cycle d'Uruguay (1993) créant l'OMC : l'audiovisuel est devenu le deuxième poste d'exportation des États-Unis après l'aéronautique (CRISP 1994), et Washington exige son inclusion dans le droit commun libéral du GATS (clause de la nation la plus favorisée, fin des quotas et des aides nationales). Le 29 septembre 1993, auteurs, réalisateurs et producteurs européens publient une déclaration commune dans cinq grands journaux ; soutenue par la France et le Canada, l'Union européenne refuse finalement tout engagement de libéralisation dans l'audiovisuel en décembre 1993 — préservant le système CNC né en 1948.",
    "Elle documente le bras de fer juridique de 1990–1993 sur le GATS, qui montre à la fois la constance de la pression commerciale américaine sur la culture et la capacité persistante de l'Europe/France à imposer une enclave protégée — mais ne couvre pas l'ère ultérieure des plateformes de streaming.",
    [
      {
        label: "Ivan Bernier, Université Laval (1993), p. 1 & p. 6",
        text: "Les dénonciations de ce type par la suite se multiplièrent, en France et en Europe, pour aboutir, le 29 septembre 1993, à la publication simultanée, dans cinq grands journaux européens, d'une déclaration des auteurs, artistes interprètes et producteurs européens en faveur d'une exception culturelle dans le GATT.",
        locator: "Chaire UNESCO, Université Laval, 1993, miroir PDF local disponible"
      }
    ],
    "Documente le prolongement de 1946 en 1993 : l'audiovisuel (2e poste d'exportation US) reste exclu des engagements de libéralisation du GATS sous la pression franco-européenne.",
    "https://shs.cairn.info/revue-courrier-hebdomadaire-du-crisp-1994-24-page-1?lang=fr"
  ),
  p(
    "TRN-018",
    "Cato Institute (2003), « Ending the 'Chicken War' » — chiffrage du conflit douanier États-Unis / CEE (1962–1974)",
    "Cato Institute Trade Briefing Paper No. 17 (2003) — données douanières sur le Règlement 22 PAC et la Proclamation 3564",
    "Cato Institute",
    "2003",
    "Étude économique sur les tarifs et flux commerciaux États-Unis / CEE",
    "interpretation",
    "lu",
    "https://www.cato.org/sites/cato.org/files/pubs/pdf/tbp-017.pdf",
    "Cette note de politique commerciale reconstitue les ordres de grandeur chiffrés de la « guerre du poulet » déclenchée par le Règlement 22 de la Politique agricole commune européenne en 1962 : la part américaine dans les importations ouest-allemandes de volaille avait bondi de 1,1 % (1956) à près de 25 % (1962). Le tarif commun CEE triple le droit de douane (de 4,5 à 13,5 cents/livre), faisant chuter les exportations américaines de poulet vers la RFA/CEE de 30,7 millions de dollars en 1962 à 572 000 dollars en 1974 (soit -98 %). La riposte américaine de décembre 1963 (TRN-010) cible des produits provenant à 94 % de la CEE (utilitaires légers taxés à 25 %, cognac, fécule).",
    "Étude issue d'un think tank libre-échangiste américain (étage interprétation) : les chiffres douaniers sont croisés avec la Proclamation 3564 (TRN-010), mais le plaidoyer final contre le tarif américain sur les pick-up reflète la ligne éditoriale de l'institut.",
    [
      {
        label: "Cato Trade Briefing Paper No. 17 (2003)",
        text: "In that same year [1962], the EEC introduced Regulation 22 of the CAP, which tripled the West German tariff on poultry from 4.5 cents per pound to an EEC tariff of approximately 13.5 cents per pound. What had been $30.7 million in U.S. \"broiler\" chicken exports to West Germany in 1962 dwindled to a paltry $572,000 to the entire EEC by 1974. [...] In 1962 about 94 percent of the U.S. import value of the products on the final retaliation list originated in EEC countries.",
        locator: "Cato Institute, Trade Briefing Paper No. 17 (2003)"
      }
    ],
    "Chiffre l'effondrement de 98 % des exportations américaines de volaille vers la RFA/CEE (30,7 M$ en 1962 à 572 000 $ en 1974) après le Règlement 22 PAC."
  ),
  p(
    "TRN-019",
    "Thomas W. Braden (20 mai 1967), « I'm Glad the CIA Is 'Immoral' » — passerelle entre ACUE, syndicats européens et guerre froide culturelle",
    "The Saturday Evening Post, 20 mai 1967, pp. 10–14 (pièce croisée avec ART-010, Dossier 06)",
    "The Saturday Evening Post (reprints)",
    "1967-05-20",
    "Témoignage public et plaidoyer d'un ancien chef de division CIA",
    "memoire",
    "lu",
    "https://www.saturdayeveningpost.com/reprints/im-glad-the-cia-is-immoral/",
    "La trajectoire même de Thomas W. Braden incarne l'unité de l'architecture transatlantique instruite entre le Dossier 07 et le Dossier 06 : secrétaire exécutif du MoMA (1948–1949), directeur exécutif de l'ACUE (1949–1950, aux côtés de William Donovan et Allen Dulles pour financer le Mouvement européen), puis chef de l'International Organizations Division (IOD) de la CIA (1951–1954), où il supervise les fonds secrets destinés aux syndicats européens non communistes, au Congrès pour la liberté de la culture et aux tournées culturelles. Dans son plaidoyer de mai 1967, il justifie l'ensemble de ce dispositif clandestin par une raison politique unique : le Congrès américain n'aurait jamais voté publiquement des crédits pour la gauche non communiste européenne ni pour des artistes marqués à gauche.",
    "Pièce d'étage mémoire : c'est un plaidoyer rétrospectif écrit après le scandale Ramparts pour défendre son bilan personnel. Elle ne remplace ni les comptes de l'ACUE (TRN-020) ni ceux du CCF (ART-023).",
    [
      {
        label: "Thomas W. Braden, The Saturday Evening Post (20 mai 1967)",
        text: "Does anyone think that congressmen would foster a foreign tour by an artist who has or had had left-wing connections? [...] the idea that Congress would have approved of many of our projects was about as likely as the John Birch society's approving medicare.",
        locator: "The Saturday Evening Post, 20 mai 1967 ; pièce miroir d'ART-010 (Dossier 06)"
      }
    ],
    "Étage mémoire : plaidoyer rétrospectif d'un acteur passé par le MoMA, l'ACUE puis la CIA (IOD), démontrant l'unité humaine entre soutien au Mouvement européen et guerre froide culturelle."
  ),
  p(
    "TRN-020",
    "Georgetown University Library — American Committee on United Europe (ACUE) Collection (1948–1960)",
    "Georgetown University Library, Booth Family Center for Special Collections, American Committee on United Europe Collection (1948–1960), Boxes 1–2 (3 linear feet, don J. Allan Hovey Jr.)",
    "Georgetown University Library (Washington, D.C.)",
    "1948 / 1960",
    "Fonds d'archives primaires localisé (non ouvert en salle de lecture)",
    "trace",
    "localise",
    "https://findingaids.library.georgetown.edu/repositories/15/resources/10524",
    "Fonds d'archives primaires de l'American Committee on United Europe (don de son ancien directeur exécutif J. Allan Hovey Jr.), conservé à Georgetown University (Washington, D.C.) : correspondance et écrits du président William J. Donovan, dossiers sur le Collège d'Europe de Bruges, comptes rendus de réunions, Report from Strasbourg, dossiers sur l'Atlantic Political Youth Conference et l'assistance financière de l'ACUE.",
    "Statut localisé (instrument de recherche consulté en ligne, cartons non ouverts sur place). Conformément aux règles du corpus, aucune citation verbatim du contenu des cartons n'est avancée à ce stade.",
    [],
    "Fonds localisé non ouvert sur place : indispensable pour auditer pièce par pièce la comptabilité ACUE et les conditions politiques attachées aux subventions au Mouvement européen.",
    "https://hdl.handle.net/10822/558788"
  ),
  p(
    "TRN-021",
    "Fondation Jean Monnet pour l'Europe (Lausanne) — Fonds AMK, AMKC 23 (États-Unis : Gouvernement) et AMW (Comptes)",
    "Fondation Jean Monnet pour l'Europe (Ferme de Dorigny, Lausanne), Fonds Jean Monnet : AMK (53 571 pièces), AMKC 23 (États-Unis : Gouvernement, 1941–1968, 3 168 pièces) et AMW (Comptes)",
    "Fondation Jean Monnet pour l'Europe (Lausanne)",
    "1941 / 1975",
    "Fonds d'archives privées localisé (non ouvert en salle de lecture)",
    "trace",
    "localise",
    "https://archives.jean-monnet.ch/archives/JeanMonnetAMKC",
    "Les inventaires publics de la Fondation Jean Monnet pour l'Europe recensent plus de 106 000 pièces sur le seul Comité d'action pour les États-Unis d'Europe (AMK : 53 571 pièces ; AMKC : 52 942 pièces, dont la sous-série AMKC 23 : États-Unis : Gouvernement, 1941–1968, 3 168 pièces) ainsi qu'une sous-série comptable dédiée (AMW : Comptes).",
    "Statut localisé (inventaires EAD consultés en ligne, cartons non ouverts sur place). Aucune citation verbatim des pièces comptables ou de la correspondance n'est reproduite avant consultation directe à Lausanne.",
    [],
    "Fonds localisé non ouvert sur place : permettrait de chiffrer la part exacte des subventions américaines (Fondation Ford, donateurs US) dans le budget du Comité d'action de Monnet.",
    "https://archives.jean-monnet.ch/archives/JeanMonnetAMK"
  ),
  p(
    "TRN-022",
    "Archives diplomatiques & NARA RG 59 / RG 469 — Négociations Blum-Byrnes (sous-commission cinéma 1946) et bilans de l'Informational Media Guaranty (1948–1962)",
    "NARA College Park RG 59 (French Financial Negotiations 1946) & RG 469 (ECA/MSA Informational Media Guaranty records 1948–1962) ; Archives diplomatiques (La Courneuve), série Amérique 1944–1952",
    "NARA (College Park) / Archives diplomatiques françaises (La Courneuve)",
    "1946 / 1962",
    "Fonds diplomatiques et budgétaires localisés (non ouverts en salle de lecture)",
    "trace",
    "localise",
    "https://history.state.gov/historicaldocuments/frus1946v05/d307",
    "Fonds d'archives diplomatiques et financières couvrant les procès-verbaux détaillés de la sous-commission cinéma lors des négociations Blum-Byrnes (mars–mai 1946, échanges avec la MPAA d'Eric Johnston) et les états comptables annuels de l'Informational Media Guaranty (Section 111(b)(3) du Plan Marshall, TRN-005) ventilés par pays européens, studios et maisons d'édition entre 1948 et 1962.",
    "Statut localisé (référencé via FRUS et instruments de recherche, cartons non ouverts sur place). Aucune citation verbatim de ces minutes internes n'est présentée dans le dossier.",
    [],
    "Fonds localisé non ouvert sur place : nécessaire pour chiffrer les conversions en dollars versées aux studios hollywoodiens par pays européen via l'IMG et les minutes exactes de mai 1946."
  ),
  p(
    "TRN-023",
    "Christophe Réveillard (1995 / 2001 / 2002), Les premières tentatives de construction d'une Europe fédérale (1940–1954) & « Le modèle institutionnel américain et les projets de fédération européenne (1952–1954) »",
    "Thèse Paris IV (1995PA040059) ; F.-X. de Guibert 2001 (421 p.) ; IRHiS / Lille III 2002 pp. 179–197 (DOI 10.4000/books.irhis.1900)",
    "Theses.fr / Sudoc / Publications de l'IRHiS (OpenEdition) / PUPS",
    "2002-01",
    "Thèse de doctorat publiée et chapitre universitaire sur le fédéralisme européen et l'influence du modèle institutionnel américain",
    "interpretation",
    "lu",
    "https://theses.fr/1995PA040059",
    "Historien au Centre Roland Mousnier (CNRS / Sorbonne Université), Christophe Réveillard distingue dans ses travaux de 1995–2002 les fonctionnalistes (CECA, héritiers de traditions européennes du XIXe siècle) des fédéralistes promoteurs de la CED (1952) et de la Communauté politique européenne (CPE, 1953), sur lesquels l'influence du modèle constitutionnel américain (idéaux hamiltoniens et jeffersoniens) fut la plus marquée, avant le coup d'arrêt du rejet français d'août 1954.",
    "Étage interprétation : corpus universitaire sur archives (1995–2002) à distinguer des essais et interventions souverainistes ultérieurs de l'auteur dans le débat contemporain ; ne remplace pas les comptes primaires de l'ACUE (TRN-020).",
    [
      {
        label: "Résumé officiel de la thèse (Paris IV-Sorbonne, 1995, theses.fr/1995PA040059)",
        locator: "Notice Theses.fr 1995PA040059",
        text: "Le problème des premières communautés européennes a toujours résidé dans l'opposition entre la constitution d'une communauté supranationale, puis fédérale et le maintien de politiques nationales souveraines. Pendant la guerre avec la résistance, puis dans les années d'immédiat après-guerre, c'est essentiellement doctrinalement que se constituera une pesée fédéraliste européenne. Le concept de supranationalité transférant dans un mécanisme commun des pouvoirs ressortant de la souveraineté nationale fut développé. Ce fut l'addition des traites de CECA en 1951, de CED en 1952 et de la CPE en 1953 qui devait permettre la création d'une authentique fédération. Mais l'échec de la CED en août 1954 provoqua également la fin du processus communautaire supranational à vocation fédérale."
      },
      {
        label: "Résumé éditeur du chapitre sur le modèle institutionnel américain (IRHiS, 2002)",
        locator: "Publications de l'IRHiS, 2002, pp. 179–197 (DOI 10.4000/books.irhis.1900)",
        text: "American influence on post-war France extended beyond the economic sphere to institutional settings. The fathers of European integration were divided between “functionalists” and “federalists”. The former took their inspiration from 19th Century thinkers ranging from St Simon to Proudhon. Their ideas presided over the creation of the European Community for Coal and Steel. But American influence was greatest amongst the federalists who promoted the project of common European Defence. Their brand of federalism was closest to Jeffersonian and Hamiltonian ideals, although “total federalism” was advocated by a few."
      }
    ],
    "Distingue fonctionnalistes (CECA, XIXe siècle) et fédéralistes (CED/CPE 1952–1954, influencés par le modèle constitutionnel américain) ; corpus universitaire à distinguer des essais souverainistes ultérieurs de l'auteur.",
    "https://doi.org/10.4000/books.irhis.1900"
  ),
  p(
    "TRN-024",
    "Christophe Réveillard (1997), « Une source de conflits : la supranationalité et le rôle des nations en Europe »",
    "Les Champs de Mars, 1997/1, n° 2 ; HAL hal-04417008",
    "HAL (Centre Roland Mousnier, CNRS / Sorbonne Université) / Cairn.info",
    "1997",
    "Article d'histoire politique et de droit international sur le principe de supranationalité",
    "interpretation",
    "lu",
    "https://hal.science/hal-04417008",
    "Versant théorique des travaux de Christophe Réveillard : la supranationalité (organes indépendants, vote majoritaire, logique fonctionnelle, technicienne et technocratique neutralisant les références nationales) peut, selon lui, susciter des ferments de conflit internes au fur et à mesure des approfondissements et des élargissements.",
    "Étage interprétation : thèse doctrinale et normative critique de la supranationalité, à confronter au compromis hybride du Traité de Rome (1957, TRN-008) et au rôle persistant du Conseil des ministres.",
    [
      {
        label: "Résumé français officiel déposé sur HAL (hal-04417008)",
        locator: "Archive ouverte HAL, hal-04417008 (Les Champs de Mars, 1997/1, n° 2)",
        text: "La supranationalité s'est imposée avec l'objectif de limiter concurrence ou conflit interétatique par l'intégration. Ses critères impliquent notamment une certaine indépendance des organes supranationaux, la multiplication de la procédure de vote à la majorité liée à l'égalité des membres participant à l'Institution communautaire et l'application d'une logique fonctionnelle, technicienne et technocratique neutralisant l'opposition d'éventuelles références nationales distinctes dans le processus décisionnel. Mais appliqué à l'Europe et renforcé par les approfondissements et les élargissements, le principe de supranationalité peut susciter des ferments belligènes au sein même des communautés sur lesquelles il est censé s'appliquer."
      }
    ],
    "Formule la thèse critique de la supranationalité comme logique technicienne et technocratique susceptible d'engendrer des ferments de conflit internes ; thèse doctrinale à confronter au compromis hybride de Rome (1957).",
    "https://droit.cairn.info/publications-de-christophe-reveillard--677477?lang=fr"
  ),
  p(
    "TRN-025",
    "Antonin Cohen (2005), « La Constitution européenne. Ordre politique, utopie juridique et guerre froide »",
    "Critique internationale, 2005/1, n° 26, pp. 119–131 (DOI 10.3917/crii.026.0119)",
    "Cairn.info / Presses de Sciences Po",
    "2005-01",
    "Article de sociologie politique historique sur l'ACUE et le projet de Constitution européenne (1952–1954)",
    "interpretation",
    "lu",
    "https://shs.cairn.info/revue-critique-internationale-2005-1-page-119?lang=fr",
    "Citant directement Christophe Réveillard (2001), Antonin Cohen documente la composition sociale de l'American Committee on United Europe (William Donovan, Allen Dulles, Herbert Lehman, George Franklin, Thomas Braden) et l'investissement de juristes comparatistes dans la greffe du modèle constitutionnel américain lors du premier projet de Constitution européenne (CPE, 1952–1953).",
    "Étage interprétation : sociologie politique historique établissant la convergence entre réseaux ACUE et juristes fédéralistes en 1952–1954 ; constate aussi l'échec final du projet en 1954 et ne remplace pas les cartons primaires de Georgetown (TRN-020).",
    [
      {
        label: "Composition du comité exécutif de l'ACUE (Critique internationale, n° 26, 2005, § 4)",
        locator: "Critique internationale, 2005/1, n° 26, pp. 119–131, § 4",
        text: "L'ACUE est en effet présidé par le général William Donovan, ancien directeur de l'Office of Strategic Services, tandis qu'Allen Dulles, lui-même ancien de l'OSS, Deputy Director of Operations de la CIA (1950) puis Director of Central Intelligence (1953), en assure la vice-présidence avec le milliardaire Herbert Lehman, gouverneur puis sénateur de l'État de New York. Le comité exécutif se compose de George Franklin (secrétaire général), l'un des principaux animateurs du Council on Foreign Relations, Francis Truslow (trésorier), Thomas Braden (directeur exécutif), qui prend rapidement la tête de l'International Organizations Division au sein de la CIA, et, plus généralement, d'industriels, comme Charles Hook, de syndicalistes, comme David Dubinsky (ou Jay Lovestone), d'intellectuels, comme Arnold Zurcher, ou d'avocats, comme Walter Maguire, George Nebolsine, Charles Spofford et Robert Patterson."
      }
    ],
    "Cite Réveillard (2001) et relie la greffe du modèle constitutionnel américain (CPE 1952–1953) à la sociologie précise de l'ACUE (Donovan, Allen Dulles, Herbert Lehman, George Franklin, Thomas Braden).",
    "https://doi.org/10.3917/crii.026.0119"
  )
]

export const getTransatlantiqueSourceById = (id: string): SourcePiece | undefined =>
  TRANSATLANTIQUE_SOURCES.find((source) => source.id === id)

export const TRANSATLANTIQUE_TIERS: ReadonlyArray<TransatlantiqueTierRow> = [
  {
    id: "commercial",
    title: "Étage commercial et financier ouvert",
    period: "1946–1955",
    audience: "Grand public, gouvernements et industries",
    instruments:
      "Accords Blum-Byrnes (28 mai 1946), Plan Marshall et Informational Media Guaranty (3 avril 1948), dérogation agricole américaine au GATT (5 mars 1955).",
    amount: "Crédit Eximbank de 650 millions de dollars ; IMG plafonnée à 15 millions de dollars la première année",
    limit:
      "Négocié à découvert avec les gouvernements européens, cet étage provoque des ripostes immédiates : loi cinéma française du 23 septembre 1948 et taxe sur chaque billet.",
    sourceIds: ["TRN-002", "TRN-003", "TRN-005", "TRN-007"]
  },
  {
    id: "public",
    title: "Étage diplomatique officiel voté par le Congrès",
    period: "1948–1953",
    audience: "Opinions publiques, étudiants et relais culturels",
    instruments:
      "Smith-Mundt Act (27 janvier 1948), bourses Fulbright, Voice of America, puis création de l'USIA (1953).",
    amount: "Crédits annuels votés par le Congrès (ventilation non reprise dans le corpus)",
    limit:
      "Soumis au veto d'un Congrès conservateur hostile aux avant-gardes : l'exposition Advancing American Art est rappelée en 1947 (Dossier 06, ART-005).",
    sourceIds: ["TRN-004", "ART-005", "ART-006"]
  },
  {
    id: "clandestin",
    title: "Étage clandestin hors du regard du Congrès",
    period: "1947–1967",
    audience: "Élites politiques, syndicales, intellectuelles et artistiques",
    instruments:
      "Directives NSC 4-A (décembre 1947) et NSC 10/2 (18 juin 1948), ACUE de Donovan et Dulles (1948–1960), Congrès pour la liberté de la culture (1950–1967).",
    amount: "Plus de 3 millions de dollars ACUE (1949–1960) ; environ 1 million de dollars par an pour le CCF",
    limit:
      "Amplifie des mouvements européens déjà existants sans dicter les votes : l'Assemblée nationale rejette la CED le 30 août 1954 ; la directive Johnson ferme le robinet le 29 mars 1967.",
    sourceIds: ["TRN-006", "TRN-011", "TRN-012", "TRN-019", "ART-008"]
  }
]

export const TRANSATLANTIQUE_TIMELINE: ReadonlyArray<TransatlantiqueTimelineItem> = [
  {
    date: "16 juin 1940",
    tier: "europe",
    title: "Déclaration d'union franco-britannique",
    detail:
      "Jean Monnet co-élabore à Londres un projet d'union indissoluble (défense, économie, citoyenneté communes), sept ans avant la CIA et huit ans avant l'ACUE.",
    sourceIds: ["TRN-001"]
  },
  {
    date: "28 mai 1946",
    tier: "commercial",
    title: "Accords Blum-Byrnes",
    detail:
      "Effacement du prêt-bail, crédit Eximbank de 650 millions de dollars et quota d'écran de 4 semaines sur 13, sous clause de liaison globale exigée par le National Advisory Council.",
    sourceIds: ["TRN-002"]
  },
  {
    date: "19 décembre 1947",
    tier: "clandestin",
    title: "Directive secrète NSC 4-A",
    detail: "Premier mandat formel d'opérations psychologiques couvertes confié au directeur de la CIA.",
    sourceIds: ["TRN-006"]
  },
  {
    date: "27 janvier 1948",
    tier: "public",
    title: "Smith-Mundt Act (P.L. 80-402)",
    detail: "Base légale permanente de la diplomatie publique américaine en temps de paix.",
    sourceIds: ["TRN-004"]
  },
  {
    date: "3 avril 1948",
    tier: "commercial",
    title: "Plan Marshall et Informational Media Guaranty",
    detail:
      "La section 111(b)(3) garantit la conversion en dollars des recettes européennes des médias américains (15 millions de dollars la première année).",
    sourceIds: ["TRN-005"]
  },
  {
    date: "18 juin 1948",
    tier: "clandestin",
    title: "Directive Top Secret NSC 10/2",
    detail: "Création de l'Office of Special Projects (futur OPC) pour les opérations politiques et culturelles clandestines.",
    sourceIds: ["TRN-006"]
  },
  {
    date: "Été 1948",
    tier: "clandestin",
    title: "Fondation de l'ACUE (Donovan, Dulles, Braden)",
    detail: "Aldrich estime à plus de 3 millions de dollars l’aide clandestine relayée par l’ACUE en 1949–1960.",
    sourceIds: ["TRN-012"]
  },
  {
    date: "23 septembre 1948",
    tier: "riposte",
    title: "Loi n° 48-1474 et taxe sur chaque billet",
    detail:
      "Paris renégocie le quota à 5 semaines sur 13 et taxe toutes les entrées, y compris celles des films américains, pour financer son cinéma via le CNC.",
    sourceIds: ["TRN-003", "TRN-016"]
  },
  {
    date: "26 juin 1950",
    tier: "clandestin",
    title: "Congrès pour la liberté de la culture (Berlin-Ouest)",
    detail: "Volet intellectuel et artistique de la même architecture, instruit en gros plan dans le Dossier 06.",
    sourceIds: ["TRN-019", "ART-008"]
  },
  {
    date: "30 août 1954",
    tier: "riposte",
    title: "Rejet de la CED par l'Assemblée nationale",
    detail:
      "Malgré les fonds ACUE mobilisés en faveur de la CED et du projet constitutionnel de CPE (1953), l'Assemblée nationale rejette la CED à Paris, stoppant le processus fédéral direct.",
    sourceIds: ["TRN-012", "TRN-023", "TRN-025"]
  },
  {
    date: "5 mars 1955",
    tier: "commercial",
    title: "Dérogation agricole américaine au GATT",
    detail: "Washington conserve ses quotas agricoles (section 22) sans limite de durée tout en exigeant l'ouverture industrielle de ses partenaires.",
    sourceIds: ["TRN-007"]
  },
  {
    date: "Octobre 1955",
    tier: "europe",
    title: "Comité d'action pour les États-Unis d'Europe",
    detail: "Réseau transnational de Jean Monnet, en liaison constante avec Washington depuis Lausanne.",
    sourceIds: ["TRN-014", "TRN-021"]
  },
  {
    date: "25 mars 1957",
    tier: "europe",
    title: "Traité de Rome",
    detail: "Union douanière hybride : marché commun interne, tarif extérieur commun et politique agricole commune.",
    sourceIds: ["TRN-008"]
  },
  {
    date: "26 juillet 1957",
    tier: "europe",
    title: "Loi sur la Deutsche Bundesbank",
    detail: "Ancrage juridique de la matrice ordolibérale allemande (indépendance monétaire, stabilité des prix).",
    sourceIds: ["TRN-009"]
  },
  {
    date: "4 décembre 1963",
    tier: "riposte",
    title: "Proclamation 3564 et guerre du poulet",
    detail:
      "Surtaxe américaine de 25 % en représailles au Règlement 22 de la PAC, qui fait chuter de 98 % les exportations américaines de volaille.",
    sourceIds: ["TRN-010", "TRN-018"]
  },
  {
    date: "29 mars 1967",
    tier: "clandestin",
    title: "Rapport Katzenbach et directive Johnson",
    detail: "Interdiction de tout financement secret d'organisations privées, après les révélations de Ramparts.",
    sourceIds: ["TRN-011"]
  },
  {
    date: "Décembre 1993",
    tier: "riposte",
    title: "Exception culturelle au GATT et au GATS",
    detail: "L'audiovisuel, deuxième poste d'exportation américain, reste exclu des engagements de libéralisation.",
    sourceIds: ["TRN-017"]
  }
]

export const TRANSATLANTIQUE_CLAIMS: ReadonlyArray<TransatlantiqueClaim> = [
  {
    id: "CL-01",
    author: "Vulgate souverainiste maximaliste",
    claim: "La CIA a recruté Jean Monnet et fabriqué de toutes pièces le projet d'intégration européenne en 1948.",
    whatItSays:
      "Monnet rédige avec Londres la déclaration d'union franco-britannique le 16 juin 1940 (7 ans avant la CIA) et fréquente l'establishment américain dès 1924 comme banquier ; Aldrich montre que l'ACUE (1948) répond à des demandes européennes existantes.",
    gap: "Confond un financement d'amplification documenté (ACUE) avec une création ex nihilo anachronique.",
    verdict: "refute",
    verdictLabel: "Réfuté",
    status: "lu",
    sourceIds: ["TRN-001", "TRN-012", "TRN-015"]
  },
  {
    id: "CL-02",
    author: "Récit européen officiel et irénique",
    claim:
      "La construction européenne et l'ouverture culturelle d'après-guerre ont été purement spontanées, sans ingérence financière ni fonds secrets américains.",
    whatItSays:
      "NSC 10/2 autorise les opérations politiques couvertes. Aldrich décrit plus de 3 millions de dollars d’aide via l’ACUE. La directive Johnson de 1967 ne chiffre pas ces versements.",
    gap: "Omission documentée de l'étage clandestin (ACUE et CCF) établi par des archives déclassifiées.",
    verdict: "refute",
    verdictLabel: "Réfuté",
    status: "lu",
    sourceIds: ["TRN-006", "TRN-011", "TRN-012", "TRN-019"]
  },
  {
    id: "CL-03",
    author: "Critique de l'asymétrie commerciale",
    claim:
      "Les États-Unis ont imposé l'ouverture commerciale et culturelle en Europe tout en protégeant leurs propres secteurs sensibles.",
    whatItSays:
      "Clause de liaison explicite sur le crédit Blum-Byrnes (FRUS doc. 307), subvention de change IMG (15 millions de dollars la première année, section 111(b)(3) de la P.L. 80-472) et dérogation agricole américaine sans limite au GATT (5 mars 1955, section 22).",
    gap: "Asymétrie juridique établie sur traces primaires ; Washington a toutefois toléré le tarif extérieur commun de la CEE (1957).",
    verdict: "confirme",
    verdictLabel: "Confirmé",
    status: "lu",
    sourceIds: ["TRN-002", "TRN-005", "TRN-007"]
  },
  {
    id: "CL-04",
    author: "Polémique Blum-Byrnes (1947–1948)",
    claim:
      "Léon Blum a vendu le cinéma français en mai 1946 en échange de l'annulation de la dette, laissant la France désarmée face à Hollywood.",
    whatItSays:
      "Les accords du 28 mai 1946 remplacent le plafond de 1936 par un quota de 4 semaines par trimestre (sous clause de liaison globale), provoquant un choc en 1947 ; mais dès septembre 1948 la France renégocie (5 semaines) et vote la loi 48-1474 qui taxe tous les billets, y compris américains.",
    gap: "Le choc de 1947 est établi, mais le récit de capitulation définitive omet la contre-attaque fiscale de septembre 1948 (TSA, CNC).",
    verdict: "tronque",
    verdictLabel: "Tronqué",
    status: "lu",
    sourceIds: ["TRN-002", "TRN-003", "TRN-016", "TRN-022"]
  },
  {
    id: "CL-05",
    author: "Historiographie du renseignement (Aldrich 1997)",
    claim:
      "Entre 1949 et 1960, la CIA a financé plus de la moitié du budget du Mouvement européen via l'American Committee on United Europe (Donovan, Allen Dulles).",
    whatItSays:
      "Aldrich estime la part américaine proche de la moitié pour fin 1948–début 1953. Les deux tiers ultérieurs sont conjecturaux ; l’ACUE reçoit aussi des dons privés.",
    gap: "La majorité imputée à la seule CIA n’est pas reconstituée. Rapprocher versements, origine des fonds et budgets du bénéficiaire.",
    verdict: "confirme",
    verdictLabel: "Confirmation à réexaminer",
    status: "lu",
    sourceIds: ["TRN-012", "TRN-019", "TRN-020"]
  },
  {
    id: "CL-06",
    author: "Critique unilatérale de l'Union européenne",
    claim:
      "La CEE issue du Traité de Rome (1957) a fonctionné comme une simple annexe libre-échangiste soumise aux intérêts commerciaux américains.",
    whatItSays:
      "Le Traité de Rome instaure un tarif extérieur commun et la PAC ; dès 1962, le Règlement 22 fait chuter de 98 % les exportations américaines de volaille (30,7 millions à 572 000 dollars), provoquant la surtaxe américaine de 25 % (Proclamation 3564 du 4 décembre 1963).",
    gap: "Invalide la thèse de soumission commerciale totale dès 1957–1963.",
    verdict: "refute",
    verdictLabel: "Réfuté",
    status: "lu",
    sourceIds: ["TRN-008", "TRN-010", "TRN-018"]
  },
  {
    id: "CL-07",
    author: "Histoire économique allemande",
    claim:
      "La doctrine européenne de concurrence et de stabilité monétaire possède une matrice ordolibérale allemande autonome de Washington.",
    whatItSays:
      "La loi du 26 juillet 1957 sur la Deutsche Bundesbank consacre l'indépendance monétaire et la priorité de la stabilité des prix (école de Fribourg, Erhard), matrice reprise trente-cinq ans plus tard à Maastricht.",
    gap: "Établi juridiquement ; coexiste avec l'impulsion américaine de 1948 (Bank deutscher Länder).",
    verdict: "confirme",
    verdictLabel: "Confirmé",
    status: "lu",
    sourceIds: ["TRN-008", "TRN-009"]
  },
  {
    id: "CL-08",
    author: "Historiographie transatlantique (Lundestad 1986)",
    claim:
      "L'hégémonie américaine en Europe occidentale (1945–1952) a reposé autant sur une sollicitation active des gouvernements européens que sur une contrainte unilatérale.",
    whatItSays:
      "Les demandes françaises de crédits (Blum 1946) et les sollicitations fédéralistes (Churchill, Coudenhove-Kalergi) auprès de Donovan et Dulles (1948) illustrent le concept d'Empire by Invitation face à la pénurie et à l'URSS.",
    gap: "Explique la convergence des élites de 1945–1952, sans gommer l'asymétrie de négociation ni la clandestinité vis-à-vis des parlements.",
    verdict: "confirme",
    verdictLabel: "Confirmé",
    status: "lu",
    sourceIds: ["TRN-002", "TRN-012", "TRN-013"]
  },
  {
    id: "CL-09",
    author: "Histoire comparée de la guerre froide culturelle",
    claim:
      "La promotion de l'art moderne par le CCF et le MoMA (Dossier 06) est un volet spécialisé d'un continuum transatlantique à trois étages : commercial, public et clandestin.",
    whatItSays:
      "Le même cadre légal (Smith-Mundt, Plan Marshall et IMG, NSC 10/2), les mêmes hommes (Thomas Braden : MoMA, puis ACUE, puis CIA IOD) et la même directive d'arrêt (Johnson, 29 mars 1967) relient cinéma, Mouvement européen et art moderne.",
    gap: "Articulation institutionnelle et biographique établie ; la ventilation budgétaire entre arts plastiques, revues et politique reste en salle de lecture (ART-023, TRN-020).",
    verdict: "confirme",
    verdictLabel: "Confirmé",
    status: "lu",
    sourceIds: ["TRN-004", "TRN-005", "TRN-006", "TRN-011", "TRN-019"]
  },
  {
    id: "CL-10",
    author: "Droit international commercial (1946–1993)",
    claim:
      "Le conflit franco-américain sur le cinéma ouvert en 1946 se prolonge jusqu'au cycle d'Uruguay (1993) et débouche sur l'exception culturelle.",
    whatItSays:
      "En 1993, l'audiovisuel représente le deuxième poste d'exportation américain ; face à la demande d'intégration au GATS, la mobilisation européenne du 29 septembre 1993 permet d'exclure l'audiovisuel des engagements de libéralisation en décembre 1993.",
    gap: "Continuité juridique établie sur 47 ans ; l'émergence des plateformes numériques ouvre un autre cycle hors période.",
    verdict: "confirme",
    verdictLabel: "Confirmé",
    status: "lu",
    sourceIds: ["TRN-002", "TRN-003", "TRN-017"]
  },
  {
    id: "CL-11",
    author: "Christophe Réveillard (2001–2002) et Antonin Cohen (2005)",
    claim:
      "L'influence américaine dans les débuts de la construction européenne a aussi porté sur le modèle institutionnel fédéral (CED 1952, CPE 1953), distinct du fonctionnalisme de la CECA, avant d'être stoppée par le rejet français d'août 1954.",
    whatItSays:
      "Réveillard distingue les fonctionnalistes (CECA, traditions européennes du XIXe siècle) des fédéralistes (CED et CPE 1952–1954, influencés par le modèle constitutionnel américain) ; Cohen documente l'investissement des réseaux ACUE (Donovan, Dulles, Braden) et des juristes comparatistes autour de la CPE.",
    gap: "Ni la modification d’un projet à la demande de Washington ni la fin de toute influence en 1954 ne sont établies par ces trois interprétations.",
    verdict: "confirme",
    verdictLabel: "Confirmation à réexaminer",
    status: "lu",
    sourceIds: ["TRN-012", "TRN-023", "TRN-025"]
  },
  {
    id: "CL-12",
    author: "Christophe Réveillard (1997–2001)",
    claim:
      "Le principe de supranationalité (organes indépendants, vote majoritaire, logique fonctionnaliste et technocratique) entre par nature en contradiction avec la souveraineté nationale et génère des ferments de conflit internes.",
    whatItSays:
      "Réveillard montre que la trilogie CECA–CED–CPE opposait supranationalité fédérale et souveraineté nationale (d'où la rupture d'août 1954) ; mais le Traité de Rome (1957) réintroduit un compromis intergouvernemental et une matrice ordolibérale propre.",
    gap: "Tension institutionnelle établie sur 1951–1954, mais la généralisation doctrinale en source mécanique de conflits reste une interprétation normative débattue.",
    verdict: "tronque",
    verdictLabel: "Tronqué",
    status: "lu",
    sourceIds: ["TRN-008", "TRN-009", "TRN-023", "TRN-024"]
  }
]

export const TRANSATLANTIQUE_THESES: ReadonlyArray<TransatlantiqueThesisRow> = [
  {
    id: "TH-01",
    title: "Complot maximaliste : l'Europe et sa culture d'après-guerre, marionnettes de la CIA",
    authors: "Vulgate souverainiste virale et lectures unilatérales des archives ACUE",
    mechanism:
      "Washington aurait recruté Jean Monnet, acheté la capitulation de Léon Blum sur le cinéma et piloté la CEE comme une filiale commerciale.",
    strengths:
      "S'appuie sur un noyau factuel documenté : les plus de 3 millions de dollars de l'ACUE et le plaidoyer rétrospectif de Thomas Braden (1967).",
    invalidation:
      "Invalidation formelle en Datalog : deux anachronismes causaux (NSC 10/2 et ACUE en 1948 postérieurs de huit ans au projet d'union de Monnet du 16 juin 1940) et des contradictions d'alliance sur traces primaires (loi cinéma du 23 septembre 1948, Proclamation 3564 de 1963, exception culturelle de 1993).",
    verdict: "refute",
    verdictLabel: "Réfutée (Datalog)",
    modelStatus: "refuted",
    sourceIds: ["TRN-001", "TRN-003", "TRN-008", "TRN-009", "TRN-010", "TRN-015", "TRN-017"]
  },
  {
    id: "TH-02",
    title: "Thèse contrarienne irénique : une Europe spontanée sans ingérence américaine",
    authors: "Récit institutionnel européen classique et historiographie sans archives du renseignement",
    mechanism:
      "La réconciliation européenne et l'ouverture commerciale procéderaient d'un libre-échange neutre et d'une volonté purement européenne.",
    strengths:
      "Restitue l'antériorité du fédéralisme de Monnet (1940) et l'autonomie juridique du Traité de Rome (1957).",
    invalidation:
      "Réfutée par cinq traces primaires lues : clause de liaison Blum-Byrnes (TRN-002), garantie de change IMG (TRN-005), dérogation agricole américaine au GATT (TRN-007), directives NSC 10/2 et Johnson (TRN-006, TRN-011) et fonds ACUE (TRN-012).",
    verdict: "refute",
    verdictLabel: "Réfutée sur pièces",
    modelStatus: "refuted",
    sourceIds: ["TRN-002", "TRN-005", "TRN-006", "TRN-007", "TRN-011", "TRN-012"]
  },
  {
    id: "TH-03",
    title: "Hégémonie sollicitée et asymétrique (Empire by Invitation)",
    authors: "Geir Lundestad (1986), Richard J. Aldrich (1997), Pascaline Winand (2001)",
    mechanism:
      "Des gouvernements et des élites européennes en pénurie sollicitent l'aide américaine, que Washington accorde en orientant les choix commerciaux et fédéralistes.",
    strengths:
      "Explique de manière robuste la convergence de 1945–1960 sans anachronisme ni contradiction d'alliance.",
    invalidation:
      "Hypothèse ouverte bloquée en salle de lecture : les cartons ACUE de Georgetown (TRN-020), les comptes AMW et la correspondance AMKC 23 de Lausanne (TRN-021) et les bilans IMG de NARA (TRN-022) doivent mesurer la frontière entre soutien sollicité et dépendance politique.",
    verdict: "tronque",
    verdictLabel: "Hypothèse ouverte",
    modelStatus: "open_hypothesis",
    sourceIds: ["TRN-002", "TRN-012", "TRN-013", "TRN-014", "TRN-015", "TRN-020", "TRN-021", "TRN-022"]
  },
  {
    id: "TH-04",
    title: "Thèse contrarienne du seul déterminisme américain sur le libre-échange",
    authors: "Lectures attribuant intégralement la concurrence européenne à Washington",
    mechanism:
      "Toute la doctrine européenne de concurrence et d'ouverture serait importée de Washington via le Plan Marshall.",
    strengths:
      "Saisit l'impulsion américaine de 1946–1948 (Blum-Byrnes, IMG, Bank deutscher Länder).",
    invalidation:
      "Réfutée par deux forces européennes internes établies sur textes normatifs : la loi Bundesbank du 26 juillet 1957 (TRN-009, ordolibéralisme) et l'union douanière protégée du Traité de Rome (TRN-008), confirmée par la guerre du poulet (TRN-010).",
    verdict: "refute",
    verdictLabel: "Réfutée sur pièces",
    modelStatus: "refuted",
    sourceIds: ["TRN-002", "TRN-005", "TRN-008", "TRN-009", "TRN-010"]
  },
  {
    id: "TH-05",
    title: "Continuum transatlantique à trois étages englobant le Dossier 06",
    authors: "Hypothèse structurale du dossier",
    mechanism:
      "Une même architecture articule un étage commercial (Blum-Byrnes, IMG, GATT), un étage public (Smith-Mundt) et un étage clandestin (NSC 10/2, ACUE, CCF), dont l'art moderne du Dossier 06 constitue le segment des élites artistiques.",
    strengths:
      "Intègre toutes les pièces primaires lues, y compris les ripostes européennes de 1948, 1963 et 1993, sans anachronisme.",
    invalidation:
      "Condition de révision : montrer dans TRN-020 à TRN-022 que les flux clandestins dictaient les décisions européennes, ou que les trois étages n'avaient aucun lien humain ni budgétaire.",
    verdict: "confirme",
    verdictLabel: "Consensus provisoire",
    modelStatus: "consensus",
    sourceIds: ["TRN-002", "TRN-003", "TRN-004", "TRN-005", "TRN-006", "TRN-007", "TRN-011", "TRN-012", "TRN-017", "TRN-019"]
  },
  {
    id: "TH-06",
    title: "Américanisation institutionnelle et critique de la supranationalité",
    authors: "Christophe Réveillard (1995–2002) ; croisement sociologique d'Antonin Cohen (2005)",
    mechanism:
      "Au-delà des flux financiers, le modèle constitutionnel américain (idéaux hamiltoniens et jeffersoniens) inspire les projets fédéraux CED et CPE (1952–1954) soutenus par les réseaux ACUE ; la logique supranationale technicienne entre ensuite en tension structurelle avec les souverainetés nationales.",
    strengths:
      "Éclaire le clivage entre fonctionnalistes (CECA) et fédéralistes (CED et CPE), le rôle des juristes comparatistes et la rupture française du 30 août 1954 sans verser dans le complotisme policier.",
    invalidation:
      "Hypothèse ouverte et nuancée : le Traité de Rome (1957, TRN-008) réintroduit un compromis intergouvernemental hybride, l'ordolibéralisme allemand (TRN-009) relève d'une matrice propre, les essais souverainistes ultérieurs de l'auteur doivent être distingués de son corpus académique de 1995–2002, et les cartons TRN-020 / TRN-021 restent à ouvrir.",
    verdict: "tronque",
    verdictLabel: "Hypothèse ouverte",
    modelStatus: "open_hypothesis",
    sourceIds: ["TRN-008", "TRN-009", "TRN-012", "TRN-020", "TRN-021", "TRN-023", "TRN-024", "TRN-025"]
  }
]

export const TRANSATLANTIQUE_ARCHIVES: ReadonlyArray<TransatlantiqueArchiveRow> = [
  {
    archive: "Georgetown University Library (Washington)",
    cote: "ACUE Collection, Boxes 1–2 (3 linear feet, don J. Allan Hovey Jr.)",
    what: "Ventilation annuelle entre fonds gouvernementaux clandestins et dons privés, et consignes politiques attachées aux subventions au Mouvement européen.",
    status: "localise",
    sourceIds: ["TRN-020"]
  },
  {
    archive: "Fondation Jean Monnet pour l'Europe (Lausanne)",
    cote: "AMK (53 571 p.), AMKC 23 (3 168 p.) et AMW (comptes)",
    what: "Part exacte des subventions américaines (Fondation Ford, donateurs) dans le budget du Comité d'action pour les États-Unis d'Europe.",
    status: "localise",
    sourceIds: ["TRN-021"]
  },
  {
    archive: "NARA (College Park) et Archives diplomatiques (La Courneuve)",
    cote: "NARA RG 59 (French Negotiations 1946) et RG 469 (ECA / IMG 1948–1962)",
    what: "Minutes de la sous-commission cinéma de mai 1946 et conversions en dollars versées aux studios par pays européen via l'IMG.",
    status: "localise",
    sourceIds: ["TRN-022"]
  }
]
