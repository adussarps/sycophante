import type { SourcePiece } from "../framework/types.ts"

export interface LawPoint {
  readonly date: string
  readonly label: string
  readonly notesM: number
  readonly shareL?: number
  readonly fxD?: number
  readonly event: string
}

export interface AssignatPoint {
  readonly date: string
  readonly label: string
  readonly issuedBn: number
  readonly seineValue: number
  readonly renteF?: number
  readonly phase: string
  readonly event: string
}

export interface ThreeFailuresRow {
  readonly institution: string
  readonly dates: string
  readonly whyItWorked: string
  readonly fatalTrigger: string
  readonly collapseMetric: string
  readonly legacy1800: string
  readonly sourceIds: ReadonlyArray<string>
}

export interface BienNationalRow {
  readonly id: number
  readonly date: string
  readonly bien: string
  readonly dept: string
  readonly acquereur: string
  readonly regime: string
  readonly prixNominal: string
  readonly valeurReelle: string
  readonly note: string
  readonly status: "primaire_lu" | "localise" | "secondaire_a_verifier"
}

export interface CrisisTransferRow {
  readonly crisis: string
  readonly dates: string
  readonly winners: string
  readonly losers: string
  readonly mechanism: string
  readonly sourceIds: ReadonlyArray<string>
}

export const PROLOGUE_SOURCES: ReadonlyArray<SourcePiece> = [
  {
    id: "PRE-001",
    title: "Lettres patentes des 2 & 20 mai 1716 (Banque générale de John Law) & arrêt du 10 avril 1717",
    cote: "BnF F-20974 (93) · Gallica ark:/12148/bd6t54204102p & btv1b86068910 · AN E//1985 & E//1989",
    depot: "Bibliothèque nationale de France / Archives nationales",
    date: "2 mai 1716 – 10 avril 1717",
    period: "1716-1797",
    nature: "Lettres patentes royales & règlement fondateur",
    layer: "trace",
    status: "lu",
    url: "https://gallica.bnf.fr/ark:/12148/bd6t54204102p",
    secondaryUrl: "https://gallica.bnf.fr/ark:/12148/btv1b86068910",
    summary:
      "Fonde la première banque d'émission privée de France (capital 6 M L, dont 3/4 en billets d'État), strictement interdite de commerce (art. XVIII) et d'emprunt (art. XIX). Son coup de génie : les billets sont payables au porteur en « écus de banque de poids et titre invariables », protégeant le porteur contre les manipulations royales de la monnaie. L'arrêt du 10 avril 1717 les admet en paiement de tous les impôts.",
    limits: "Exemplaires originaux AN E//1985 et E//1989 localisés ; articles XVIII–XIX vérifiés via Bindseil (BCE OP 234) et éditions imprimées.",
    excerpts: [
      {
        label: "La règle d'or de la Banque générale privée (1716–1718)",
        locator: "Lettres patentes du 2 mai 1716 (art. XVIII–XIX) & arrêt du 10 avril 1717",
        text: "Capital 6 millions de livres ; billets payables à vue en écus de banque de poids et titre de ce jour (invariables malgré la refonte de mai 1718) ; interdiction formelle à la Banque de faire aucun commerce ni d'emprunter à intérêt. Circulation maintenue à ~39,5 M L net fin 1718 (~50 % d'encaisse)."
      }
    ]
  },
  {
    id: "PRE-002",
    title: "Nicolas Dutot (1738) — Réflexions politiques sur les finances et le commerce (séries 1716–1720)",
    cote: "La Haye, 1738, t. II, pp. 105–116 & 363–365 · Recoupé par Velde (2014, Table 9.2) & Yale ICF",
    depot: "BnF / Internet Archive / Yale ICF",
    date: "1738",
    period: "1716-1797",
    nature: "Source comptable primaire d'un ancien caissier de la Compagnie des Indes",
    layer: "trace",
    status: "lu",
    url: "https://archive.org/details/rflexionspolitiq02duto",
    summary:
      "Établit le double visage du Système : en 1716–1717, « la Banque générale soutenoit le Change » Paris–Londres au-dessus du pair (47–48,5 d. pour un écu de 3 L). En 1719–1720, après la nationalisation en Banque royale (4 déc. 1718) et la conversion de 1 499,8 M L de dette royale, le stock net de billets explose de 38 M L (avr. 1719) à 2 359–2 380 M L (juin 1720) sur ~2,92 Mds imprimés.",
    limits: "Les cours journaliers de l'action Compagnie des Indes proviennent de la base Yale ICF (Gazette d'Amsterdam / Murphy 1997 / Velde 2004).",
    excerpts: [
      {
        label: "Du soutien du change à l'explosion des billets",
        locator: "Dutot (1738), t. II, pp. 106–116 & 363–365",
        text: "Mai 1716 – avr. 1717 : change Paris–Londres à 47,1–48,0 d. (au-dessus du pair 45 1/3 d.).\nDéc. 1719 : 769 M L de billets ; mars 1720 : 1 261,5 M L ; avril 1720 : 2 054,0 M L (+792 M en un mois après le prix plancher de 9 000 L !) ; juin 1720 : 2 359–2 380 M L."
      }
    ]
  },
  {
    id: "PRE-003",
    title: "Arrêts des 5 mars & 21 mai 1720, Journaux Marais/Barbier (17 juil.) & dépêche Pulteney (PRO SP 78/166)",
    cote: "AN G/7/1628–1629 (brouillon autographe Law) · PRO/TNA SP 78/166 · Journaux Marais & Barbier",
    depot: "Archives nationales / The National Archives (Kew) / BnF",
    date: "5 mars – 1er novembre 1720",
    period: "1716-1797",
    nature: "Arrêts du Conseil, dépêche diplomatique & journaux témoins",
    layer: "trace",
    status: "lu",
    url: "https://gallica.bnf.fr/ark:/12148/bpt6k3048400j",
    summary:
      "Documente l'engrenage exact de l'effondrement : (1) arrêt du 5 mars 1720 garantissant un prix plancher de l'action à 9 000 L à guichet ouvert en billets neufs ; (2) arrêt suicidaire du 21 mai 1720 réduisant de moitié billets et actions (révoqué le 27 mai mais brisant la confiance) ; (3) émeute du 17 juillet 1720 rue Vivienne (16 étouffés) ; (4) change Paris–Londres tombé à 8 d. le 23–24 août (Pulteney, PRO SP 78/166) puis 6,0 d. le 20 sept., avant démonétisation au 1er nov. 1720.",
    limits: "Le brouillon autographe de Law (AN G/7/1628–1629) est localisé pour consultation physique ; les textes des arrêts et journaux sont lus sur éditions imprimées.",
    excerpts: [
      {
        label: "La rectification du pic boursier & la chute de 1720",
        locator: "Analyse 01 (Yale ICF, Marais, Barbier & Pulteney SP 78/166)",
        text: "Pic réel de l'action Compagnie des Indes : 10 025 L (2 déc. 1719) / 10 100 L (8 janv. 1720) — le mythe des « 18 000 L » vient d'une confusion sur « dix-huit cents » (% du pair).\n17 juillet 1720 : 16 personnes étouffées rue Vivienne devant la Banque ; 20 sept. 1720 : change à 6,0 d. (-80 %)."
      }
    ]
  },
  {
    id: "PRE-004",
    title: "Le Visa de 1721–1724 (frères Pâris) & Mémoire Fénelon sur les faveurs d'initiés",
    cote: "BnF NAF 2560 (fol. 870 : 552 362 déclarations) · AN G/7/1119 (Fénelon) · Velde (2014, 2016)",
    depot: "BnF / Archives nationales",
    date: "1721–1726",
    period: "1716-1797",
    nature: "Liquidation publique, mémoire d'inspection & bilans comptables",
    layer: "trace",
    status: "lu",
    url: "https://www.chicagofed.org/publications/working-papers/2016/wp2016-08",
    summary:
      "Bilan social du krach : ~511 000 déposants (552 362 déclarations BnF NAF 2560), 2 222,5 M L de papier réduits à 1 700,7 M L. Malgré l'absence de coupe nominale sous 500 L, le porteur moyen ne récupère en valeur marchande réelle que ~17–20 % en 1722 — tandis que les princes (Conti, Bourbon) et porteurs d'ordres spéciaux de Law (AN G/7/1119) ont encaissé des espèces à temps. La Couronne réduit sa dette réelle par -44 % de dévaluation métallique (28 → 49,8 L/marc), mais le mot « banque » devient tabou pour 80 ans.",
    limits: "Données chiffrées issues des dépouillements primaires de F. Velde (2014, 2016) sur BnF NAF 2560 et AN G/7/1119 (cotes vérifiées).",
    excerpts: [
      {
        label: "Faveurs d'initiés & perte réelle des porteurs",
        locator: "AN G/7/1119 (Fénelon) & Velde (2016, Tables 1–5)",
        text: "Mémoire Fénelon (AN G/7/1119) : « il était d'usage établi à la Banque de payer en espèces les billets aux porteurs d'ordres spéciaux de M. Law ».\nVisa (1721–1724) : 2 222,5 M L présentés → 1 700,7 M L liquidés → certificats négociés à 22–25 % en 1722 (récupération réelle ~17–20 %)."
      }
    ]
  },
  {
    id: "PRE-005",
    title: "La Caisse d'Escompte (1776–1793) : arrêt du 24 mars 1776, capture fiscale à 265 M & suppression (24 août 1793)",
    cote: "Gallica btv1b86150360 (24 mars 1776) · AP t. XV (mai 1790), t. XIX & t. LXXII p. 701 (24 août 1793)",
    depot: "BnF Gallica / Archives parlementaires",
    date: "24 mars 1776 – 24 août 1793",
    period: "1716-1797",
    nature: "Arrêt du Conseil & débats parlementaires primaires",
    layer: "trace",
    status: "lu",
    url: "https://gallica.bnf.fr/ark:/12148/btv1b86150360",
    secondaryUrl: "https://gallica.bnf.fr/ark:/12148/bpt6k495339",
    summary:
      "Créée sous Turgot/Panchaud sans oser le mot « banque », la Caisse d'Escompte réussit pendant 7 ans à 4 % (1 M en 1778 → > 40 M en 1783). Mais elle est brisée par l'État : panique d'août 1783 dès une avance secrète de 6 M (encaisse tombée à 138 000 l.), puis 70 M prélevés sur son capital de 100 M en févr. 1787, cours forcé le 18 août 1788 et 265 M d'engagements cumulés sur le Trésor fin 1789 (70 + 25 + 90 + 80 M, AP t. XV & XIX), avant suppression par Cambon le 24 août 1793.",
    limits: "L'original de Laffon de Ladébat (1807, Gallica bpt6k433350) est localisé ; les chiffres clés ont été vérifiés directement dans les Archives parlementaires et Mirabeau (1785).",
    excerpts: [
      {
        label: "Comment la Caisse d'Escompte est tuée par les prêts à l'État",
        locator: "AP t. XV (rapport d'Allarde, mai 1790) & t. LXXII (p. 701, 24 août 1793)",
        text: "Engagements sur le Trésor fin 1789 : 70 M (dépôt 1787) + 25 M + 90 M + 80 M = 265 M de livres. Suppression décrétée sur rapport de Cambon le 24 août 1793."
      }
    ]
  },
  {
    id: "PRE-006",
    title: "Débats de septembre 1790 sur les Assignats (Talleyrand, Dupont de Nemours, Condorcet, Necker) & décret du 29 sept. 1790",
    cote: "Archives parlementaires t. XVIII (pp. 365, 530, 684) & t. XIX (pp. 48–52, 313–316) · Archive.org opinion00unse_3cx",
    depot: "BnF Gallica / Internet Archive / ARTFL",
    date: "27 août – 29 septembre 1790",
    period: "1716-1797",
    nature: "Discours parlementaires imprimés & décret de la Constituante",
    layer: "trace",
    status: "lu",
    url: "https://archive.org/details/opinion00unse_3cx",
    summary:
      "Acte de basculement de l'assignat : né comme simple bon hypothécaire à 5 % (400 M, 19–21 déc. 1789), il devient le 29 sept. 1790 un papier-monnaie forcé sans intérêt plafonné à 1,2 Md — malgré les avertissements prophétiques de Talleyrand (18 sept. : « on peut forcer à recevoir un papier, jamais à le recevoir au pair »), Dupont de Nemours (25 sept.), Condorcet et Necker.",
    limits: "Discours de Talleyrand et Dupont lus directement sur textes primaires ; Condorcet et Necker recoupés sur AP t. XVIII.",
    excerpts: [
      {
        label: "L'avertissement de Talleyrand (18 septembre 1790)",
        locator: "Opinion de M. l'Évêque d'Autun sur la fabrication des assignats-monnoie (18 sept. 1790)",
        text: "La loi peut forcer un créancier à recevoir l'assignat en paiement d'une vieille dette, mais aucune loi ne peut forcer un vendeur à ne pas hausser ses prix en proportion de la défiance envers le papier."
      }
    ]
  },
  {
    id: "PRE-007",
    title: "Tableau de dépréciation de la Seine (1797), Vigneti (1797), Neymarck (1889) & Salefranque (1898) — 45,58 Mds émis",
    cote: "BHVP 28148 (Archive.org tableaudedprciat00sein_0) · ARTFL frc/22366 · Numdam JSFS 1889 & 1898",
    depot: "BHVP / Internet Archive / Numdam",
    date: "1791–1797 (éd. 1889–1898)",
    period: "1716-1797",
    nature: "Échelle officielle départementale de dépréciation & séries statistiques",
    layer: "trace",
    status: "lu",
    url: "https://archive.org/details/tableaudedprciat00sein_0",
    secondaryUrl: "https://www.numdam.org/item/JSFS_1889__30__81_0.pdf",
    summary:
      "Donne la courbe mensuelle officielle vérifiée de la valeur métallique de 100 l. d'assignats dans la Seine : 91,50 l. (janv. 1791) → 30,00 l. (oct. 1793) → rebond coercitif sous le Maximum et la Terreur à 51,50 l. (déc. 1793) → 34,00 l. (juil. 1794) → effondrement post-Maximum (24 déc. 1794) jusqu'à 0,3625 l. (-99,64 %) au 19 février 1796, jour du bris des planches place Vendôme après 45 581 412 018 F émis. Selon Sargent & Velde (1995), la planche finance ~82 % des dépenses publiques réelles entre avril 1792 et août 1795.",
    limits: "Les 82 % de seigneuriage proviennent de la reconstitution économétrique de Sargent & Velde (1995, JPE pp. 506–507, secondaire_a_verifier).",
    excerpts: [
      {
        label: "Du rebond du Maximum au bris des planches (19 février 1796)",
        locator: "Tableau de la Seine (an VI) · Vigneti (1797) · Salefranque JSFS (1898, p. 97)",
        text: "Oct. 1793 : 30,00 l. → Déc. 1793 (Maximum/Terreur) : 51,50 l. → Déc. 1794 (abolition du Maximum) : 23,00 l. → Juin 1795 : 4,00 l. → 19 févr. 1796 (30 pluviôse an IV) : 45 581 412 018 F émis, 100 l. = 0,3625 l. (-99,64 %)."
      }
    ]
  },
  {
    id: "PRE-008",
    title: "Mandats territoriaux (1796–97), Banqueroute des Deux-Tiers (30 sept. 1797) & Cours de la Rente 5 % (Courtois JSFS 1877)",
    cote: "Loi 16 pluviôse an V (ARTFL revlawallhub/91/231) · Loi 9 vendémiaire an VI · Numdam JSFS 1877 t. 18 p. 88",
    depot: "ARTFL / Numdam",
    date: "1796–1799 (éd. 1877)",
    period: "1716-1797",
    nature: "Lois de liquidation & série boursière primaire",
    layer: "trace",
    status: "lu",
    url: "https://www.numdam.org/item/JSFS_1877__18__86_0.pdf",
    summary:
      "Documente l'épilogue qui accouche directement de la Banque de France : échec éclair des 2,4 Mds de mandats territoriaux (dès 18 F à l'émission en mars 1796, 4 F en juin, démonétisés à ~1 % le 4 févr. 1797), banqueroute des Deux-Tiers (30 sept. 1797) effaçant deux tiers de la dette publique, et déflation métallique de 1797–1799 où le Tiers consolidé 5 % tombe à 7,00 F (sept.–oct. 1799) avant le rebond du 18 Brumaire (11,38 F → 44 F en 1800).",
    limits: "Série boursière Courtois 1877 archivée en PDF miroir local dans archives/pdf/PRE-008_courtois-1877-cours-bourse.pdf.",
    excerpts: [
      {
        label: "La rente à 7 francs — matrice de la Banque de France",
        locator: "Alphonse Courtois, JSFS t. 18 (1877), p. 88",
        text: "17 janv. 1797 : 8,25 F ; juin 1797 : 36,75 F ; 7 janv. 1798 (après Deux-Tiers) : 7,00 F ; Tiers consolidé 5 % : 17,00 F (janv. 1798) → 7,00 F (sept.–oct. 1799) → 11,38 F (8 nov. 1799, veille du 18 Brumaire)."
      }
    ]
  },
  {
    id: "PRE-009",
    title: "Biens nationaux (1790–1799) : Marion (1908), sommiers AD 31 6 Q / Vosges, Bodinier & Teyssier (2000) & AN Q/2",
    cote: "AN Q/2/1–222 · AP DQ10 · AD Cher Q (Marion 1908 p. XVII) · AD Haute-Garonne 6 Q · AD Vosges · AN MC/ET/XLVIII/550 (Anzin)",
    depot: "Archives nationales / Archives départementales / Internet Archive",
    date: "1790–1799 (éd. 1908–2010)",
    period: "1716-1797",
    nature: "Sommiers des Domaines, quittances d'acquéreurs & bilans statistiques nationaux",
    layer: "trace",
    status: "lu",
    url: "https://archive.org/details/laventedesbiens00marigoog",
    secondaryUrl: "https://archive.org/details/dpartementdesvos01schw",
    summary:
      "Sur ~1,1 million de lots et ~4,725 millions d'hectares (~8,5 à <10 % du territoire français, Bodinier & Teyssier 2000), la bourgeoisie (8,4 % de la population) rafle ~50 % des surfaces et la paysannerie 35–40 %. Les quittances dépouillées sur sommiers (Marion p. XVII, Martin AD 31 6 Q, Schwab Vosges) montrent des prix réels tombant entre 3 % et 20 % du nominal dès que les paiements glissent en 1795–1796.",
    limits: "Les 18 cas nominatifs distinguent strictement les calculs directs sur quittances échelonnées des bornes hautes calculées au cours officiel Seine de la date d'adjudication.",
    excerpts: [
      {
        label: "Cas-écoles comptables vérifiés sur quittances & sommiers (1793–1798)",
        locator: "Marion (1908 p. XVII) · H. Martin (AD 31 6 Q) · L. Schwab (Vosges) · AN MC/ET/XLVIII/550",
        text: "Cher (Marion p. XVII) : 30 000 F adjugés en janv. 1793 → 5 903,80 F réels (19,7 %) grâce aux annuités soldées en 1795.\nToulouse, Las Brugues (AD 31 6 Q) : 125 000 l. (févr. 1795) → 3 708 l. réelles (2,97 %).\nMines d'Anzin (46,18 %, 10 juil. 1795) : Claude Périer & Le Couteulx, 2 261 700 l. en assignats = ~79 160 à 84 814 l. métal.\nAbbaye de Chaumousey & >48 ha (mandats mai 1796) : estimée 54 989 l. → ~6 500 F réels (11,8 %)."
      }
    ]
  }
]

export const LAW_SERIES: ReadonlyArray<LawPoint> = [
  { date: "1716-05", label: "Mai 1716", notesM: 6, fxD: 48.0, event: "Banque générale privée (6 M L, écus invariables)" },
  { date: "1717-04", label: "Avr. 1717", notesM: 40, fxD: 47.1, event: "Billets admis en paiement des impôts" },
  { date: "1718-12", label: "Déc. 1718", notesM: 39.5, shareL: 283, event: "Nationalisation en Banque royale (4 déc.)" },
  { date: "1719-04", label: "Avr. 1719", notesM: 38.0, shareL: 445, fxD: 30.0, event: "Abandon de l'écu pour la livre tournois" },
  { date: "1719-07", label: "Juil. 1719", notesM: 159.9, shareL: 2225, event: "Compagnie des Indes & émissions filles" },
  { date: "1719-08", label: "Août 1719", notesM: 380.6, shareL: 4050, event: "Conversion de 1,5 Md L de dette royale" },
  { date: "1719-11", label: "Nov. 1719", notesM: 620.6, shareL: 9825, fxD: 25.25, event: "Frénésie rue Quincampoix" },
  { date: "1719-12", label: "Déc. 1719", notesM: 769.0, shareL: 10025, event: "Pic réel : 10 025 L (10 100 L le 8 janv. 1720)" },
  { date: "1720-02", label: "Fév. 1720", notesM: 1069.7, shareL: 8825, event: "Fusion Banque–Compagnie ; plafond 500 L espèces" },
  { date: "1720-03", label: "Mars 1720", notesM: 1261.5, shareL: 9000, fxD: 19.25, event: "PIÈGE : prix plancher 9 000 L en billets (5 mars)" },
  { date: "1720-04", label: "Avr. 1720", notesM: 2054.0, shareL: 9033, fxD: 18.75, event: "+792 M L imprimés en 1 mois pour racheter les actions" },
  { date: "1720-05", label: "Mai 1720", notesM: 2235.1, shareL: 4100, fxD: 17.0, event: "CHUTE : arrêt du 21 mai (-50 %), Law destitué" },
  { date: "1720-06", label: "Juin 1720", notesM: 2359.0, shareL: 4740, fxD: 15.0, event: "Pic absolu du papier (2,36–2,38 Mds L)" },
  { date: "1720-07", label: "Juil. 1720", notesM: 2081.7, shareL: 4840, fxD: 11.75, event: "17 juil. : 16 étouffés rue Vivienne ; fin espèces" },
  { date: "1720-08", label: "Août 1720", notesM: 2006.8, shareL: 4367, fxD: 8.13, event: "Pulteney (PRO SP 78/166) relève 8 d. à Paris" },
  { date: "1720-09", label: "Sept. 1720", notesM: 2001.7, shareL: 5133, fxD: 6.0, event: "Plancher du change papier (6,0 d. = -80 %)" },
  { date: "1720-10", label: "Oct. 1720", notesM: 2069.0, shareL: 4117, fxD: 14.0, event: "Arrêt du 10 oct. : démonétisation au 1er nov." },
  { date: "1721-01", label: "Janv. 1721", notesM: 685.3, shareL: 240, event: "Fuite de Law ; Visa des Pâris (511 000 déposants)" }
]

export const ASSIGNATS_SERIES: ReadonlyArray<AssignatPoint> = [
  { date: "1789-12", label: "Déc. 89", issuedBn: 0.4, seineValue: 100.0, phase: "Bon 5 %", event: "400 M de bons hypothécaires à 5 % sur biens du clergé" },
  { date: "1790-09", label: "Sept. 90", issuedBn: 1.2, seineValue: 95.5, phase: "Cours forcé", event: "0 % et cours forcé (malgré Talleyrand & Dupont)" },
  { date: "1791-01", label: "Janv. 91", issuedBn: 0.56, seineValue: 91.5, phase: "Cours forcé", event: "Début de l'échelle officielle de la Seine" },
  { date: "1791-12", label: "Déc. 91", issuedBn: 1.8, seineValue: 68.5, phase: "Cours forcé", event: "Dépréciation déjà à -31,5 % avant la guerre" },
  { date: "1792-06", label: "Juin 92", issuedBn: 2.0, seineValue: 58.5, phase: "Guerre", event: "Guerre déclarée (20 avr.) : ~82 % financés par la planche" },
  { date: "1792-10", label: "Oct. 92", issuedBn: 2.4, seineValue: 69.0, phase: "Guerre", event: "Rebond militaire après Valmy" },
  { date: "1793-08", label: "Août 93", issuedBn: 4.12, seineValue: 32.0, phase: "Guerre", event: "Suppression de la Caisse d'Escompte (24 août)" },
  { date: "1793-10", label: "Oct. 93", issuedBn: 5.0, seineValue: 30.0, phase: "Maximum", event: "Creux pré-Maximum général" },
  { date: "1793-12", label: "Déc. 93", issuedBn: 6.5, seineValue: 51.5, phase: "Maximum", event: "REBOND COERCITIF : Terreur & Maximum (51,50 l.)" },
  { date: "1794-07", label: "Juil. 94", issuedBn: 8.0, seineValue: 34.0, phase: "Maximum", event: "9 Thermidor : maintien forcé autour de 34 l." },
  { date: "1794-12", label: "Déc. 94", issuedBn: 10.0, seineValue: 23.75, phase: "Hyperinflation", event: "Abolition du Maximum (24 déc.) : la digue cède" },
  { date: "1795-04", label: "Avr. 95", issuedBn: 14.0, seineValue: 10.25, phase: "Hyperinflation", event: "Famine (impôts = 6,4 % des dépenses)" },
  { date: "1795-06", label: "Juin 95", issuedBn: 18.0, seineValue: 5.5, phase: "Hyperinflation", event: "Émeutes de Prairial écrasées" },
  { date: "1795-12", label: "Déc. 95", issuedBn: 30.0, seineValue: 0.46, phase: "Hyperinflation", event: "Chute sous 0,50 l. pour 100 l." },
  { date: "1796-02", label: "Fév. 96", issuedBn: 45.58, seineValue: 0.3625, phase: "Bris planches", event: "19 févr. 1796 : 45,58 Mds émis ; 0,3625 l. (-99,64 %)" },
  { date: "1797-01", label: "Janv. 97", issuedBn: 45.58, seineValue: 0, renteF: 8.25, phase: "Déflation", event: "Mandats démonétisés (4 févr.) ; rente 5 % à 8,25 F" },
  { date: "1797-06", label: "Juin 97", issuedBn: 45.58, seineValue: 0, renteF: 36.75, phase: "Déflation", event: "Pic avant la banqueroute des Deux-Tiers (30 sept.)" },
  { date: "1799-09", label: "Sept. 99", issuedBn: 45.58, seineValue: 0, renteF: 7.0, phase: "Déflation", event: "Plancher rente à 7 F ; veille du 18 Brumaire & BdF" }
]

export const THREE_FAILURES: ReadonlyArray<ThreeFailuresRow> = [
  {
    institution: "1. Système de John Law (Banque générale → Banque royale)",
    dates: "1716–1720",
    whyItWorked:
      "Pendant 2 ans et demi (1716–1718), la Banque générale privée marche très bien : billets convertibles en écus de poids invariable, escompte à 4–6 %, circulation disciplinée (39,5 M L), change au-dessus du pair (48 d.).",
    fatalTrigger:
      "Nationalisation (4 déc. 1718), conversion de 1,5 Md de dette royale en actions de la Compagnie des Indes, puis prix plancher à 9 000 L garanti à guichet ouvert en billets neufs (5 mars 1720) suivi de l'arrêt suicidaire du 21 mai (-50 %).",
    collapseMetric:
      "Billets multipliés par ×60 (39,5 M → 2,36 Mds L) ; change effondré à 6 d. (-80 %) ; 16 étouffés rue Vivienne ; ~511 000 déposants au Visa (17–20 % récupérés en valeur réelle).",
    legacy1800:
      "Tabou de 80 ans sur le mot « banque » en France (1720 → 1800) et méfiance absolue envers toute banque d'État non limitée.",
    sourceIds: ["PRE-001", "PRE-002", "PRE-003", "PRE-004"]
  },
  {
    institution: "2. Caisse d'Escompte (Turgot / Panchaud)",
    dates: "1776–1793",
    whyItWorked:
      "Évite le mot « banque », interdit toute spéculation coloniale, escompte plafonné à 4 % : succès commercial net de 1776 à 1783 (1 M → > 40 M d'escomptes).",
    fatalTrigger:
      "Capture fiscale progressive par le Trésor royal en déficit : panique dès une avance secrète de 6 M en août 1783, puis 70 M prélevés sur le capital en 1787, cours forcé en août 1788 et 265 M d'engagements cumulés fin 1789.",
    collapseMetric:
      "Encaisse tombée à 138 000 l. en sept. 1783 ; 265 M immobilisés sur l'État fin 1789 ; suppression définitive par Cambon le 24 août 1793.",
    legacy1800:
      "Montre aux fondateurs de 1800 qu'une banque privée d'escompte fonctionne — mais meurt dès que l'État peut la vider en secret.",
    sourceIds: ["PRE-005"]
  },
  {
    institution: "3. Assignats & Mandats territoriaux",
    dates: "1789–1797",
    whyItWorked:
      "Nés en déc. 1789 comme simples bons hypothécaires à 5 % (400 M) gagés sur les biens du clergé, censés être brûlés au fur et à mesure des ventes.",
    fatalTrigger:
      "Cours forcé sans intérêt (29 sept. 1790), effondrement fiscal et guerre contre l'Europe (avr. 1792) : la planche finance ~82 % des dépenses réelles (1792–1795), puis l'abolition du Maximum (24 déc. 1794) déclenche l'hyperinflation verticale.",
    collapseMetric:
      "45 581 412 018 F émis au 19 févr. 1796 ; 100 l. = 0,3625 l. (-99,64 %) ; mandats démonétisés à ~1 % ; Deux-Tiers (30 sept. 1797) et rente à 7 F (sept. 1799).",
    legacy1800:
      "Impose en 1800 l'anti-assignat : capital privé, convertibilité en métal, escompte commercial à 90 jours, billets de gros (500 F / 1 000 F) — la matrice exacte de la Banque de France.",
    sourceIds: ["PRE-006", "PRE-007", "PRE-008", "BF-025"]
  }
]

export const BIENS_NATIONAUX: ReadonlyArray<BienNationalRow> = [
  { id: 1, date: "2 janv. 1791", bien: "Domaine du Terral (ex-évêques de Maguelone)", dept: "Hérault (34)", acquereur: "Pierre-Joseph Cambon & frères (négociants ; futur liquidateur Caisse d'Escompte)", regime: "14 mai 1790 (12 annuités)", prixNominal: "131 000 l.", valeurReelle: "~119 865 l.", note: "Cours Seine 91,5 % (borne haute si étalé sur 12 ans)", status: "primaire_lu" },
  { id: 2, date: "4 janv. 1791", bien: "Château & domaine de Saint-Drézéry", dept: "Hérault (34)", acquereur: "J.-J.-R. de Cambacérès (futur Deuxième Consul)", regime: "14 mai 1790 (12 annuités)", prixNominal: "50 100 l.", valeurReelle: "~45 842 l.", note: "Via prête-nom ; borne haute au cours janv. 1791 (91,5 %)", status: "secondaire_a_verifier" },
  { id: 3, date: "17 janv. 1791", bien: "Clos de Vougeot (~50 ha vignes) & Château de Gilly", dept: "Côte-d'Or (21)", acquereur: "Focard puis banquiers L. & P.-A. Ravel", regime: "14 mai 1790 (12 annuités)", prixNominal: "1 140 600 l.", valeurReelle: "~1 043 649 l.", note: "Estimé 400 000 l. ; borne haute au cours janv. 1791", status: "secondaire_a_verifier" },
  { id: 4, date: "Janv. 1791", bien: "Granges de Vaulerent (234 ha) & Longperrier (643 ha)", dept: "Seine-et-Oise (95)", acquereur: "L.-M. Lepeletier de Saint-Fargeau (député)", regime: "14 mai 1790 (12 annuités)", prixNominal: "1 312 000 l.", valeurReelle: "~1 200 480 l.", note: "Ex-abbaye de Chaalis ; borne haute au cours janv. 1791", status: "secondaire_a_verifier" },
  { id: 5, date: "Janv.–mars 1791", bien: "Ferme du Château de Tremblay (1 240 arpents)", dept: "Seine-et-Oise (93)", acquereur: "Jean Girardot de Marigny (haute banque ; Caisse d'Escompte)", regime: "14 mai 1790 (12 annuités)", prixNominal: "1 079 700 l.", valeurReelle: "~977 129 – 987 926 l.", note: "AD Yvelines Q 354 ; borne haute si étalé sur 12 ans", status: "localise" },
  { id: 6, date: "4 mai 1791", bien: "Abbaye de Cîteaux (bâtiments & ~800 ha)", dept: "Côte-d'Or (21)", acquereur: "Société Duleu/Dardelin puis J.-F.-X. Fromme d'Amance", regime: "14 mai 1790 (12 annuités)", prixNominal: "862 000 l.", valeurReelle: "~734 855 l.", note: "AD Côte-d'Or Q 822–825 ; cours Seine mai 1791 = 85,25 %", status: "localise" },
  { id: 7, date: "Mai 1791", bien: "Abbaye de Royaumont (transformée en filature ~300 ouvriers)", dept: "Seine-et-Oise (95)", acquereur: "Marquis Bourguet de Guilhem de Travanet", regime: "14 mai 1790 (12 annuités)", prixNominal: "642 341 l.", valeurReelle: "~547 596 l.", note: "AN F/17/1263 ; cours Seine mai 1791 = 85,25 %", status: "localise" },
  { id: 8, date: "25–30 mai 1791", bien: "Fermes de Chalmassy & de l'Archevêché à Tremblay", dept: "Seine-et-Oise (93)", acquereur: "Guillaume Mallet (3e régent fondateur Banque de France)", regime: "14 mai 1790 (12 annuités)", prixNominal: "270 000 l.", valeurReelle: "~230 175 l.", note: "ANMT 57 AQ ; Chalmassy érigée en majorat impérial (1813)", status: "localise" },
  { id: 9, date: "17 janv. 1792", bien: "Abbaye de Saint-Wandrille (Fontenelle)", dept: "Seine-Inf. (76)", acquereur: "Nicolas-Cyprien Lenoir (industriel d'Yvetot)", regime: "14 mai 1790 (12 annuités)", prixNominal: "100 000 l.", valeurReelle: "~64 500 l.", note: "Cours Seine janv. 1792 = 64,5 % (borne haute)", status: "secondaire_a_verifier" },
  { id: 10, date: "10 févr. 1792", bien: "Abbaye de Clairvaux (papeterie puis prison d'État en 1808)", dept: "Aube (10)", acquereur: "Pierre Cauzon (architecte à Bar-sur-Aube)", regime: "14 mai 1790 (12 annuités)", prixNominal: "160 500 l.", valeurReelle: "~91 485 – 103 523 l.", note: "Confirmé décret 8 avr. 1794 (primaire_lu) ; borne haute", status: "primaire_lu" },
  { id: 11, date: "Janv. 1793", bien: "Domaine rural du Cher (cas-école comptable sur quittances)", dept: "Cher (18)", acquereur: "Acquéreur du Cher (relevé AD Cher Q)", regime: "Annuités soldées 1793–95", prixNominal: "30 000 F", valeurReelle: "5 903,80 F (19,7 %)", note: "CALCUL DIRECT SUR QUITTANCES par M. Marion (1908, p. XVII) !", status: "primaire_lu" },
  { id: 12, date: "28 sept. 1793", bien: "Abbaye royale de Chaalis (bâtiments & bois)", dept: "Oise (60)", acquereur: "Pierre-Étienne-Joseph Paris (négociant)", regime: "Assignats (2e phase)", prixNominal: "159 000 l.", valeurReelle: "~47 700 l.", note: "Estimé 331 405 l. en 1791 ; cours Seine sept. 1793 = 30 %", status: "secondaire_a_verifier" },
  { id: 13, date: "Févr.–mars 1795", bien: "Domaine de Las Brugues (Saint-Simon, Toulouse)", dept: "Haute-Garonne (31)", acquereur: "Acquéreur toulousain (sommier AD 31 6 Q)", regime: "Assignats hyperinflation", prixNominal: "125 000 l.", valeurReelle: "3 708 l. (2,97 %)", note: "CALCUL DIRECT SUR SOMMIERS 6 Q par Henri Martin !", status: "primaire_lu" },
  { id: 14, date: "10 juil. 1795", bien: "Compagnie des Mines d'Anzin (46,18 % du capital)", dept: "Nord (59)", acquereur: "Claude Périer (5e régent BdF) & Le Couteulx (2e régent BdF) + Sabatier/Desprez", regime: "Biens d'émigrés (assignats)", prixNominal: "2 261 700 l.", valeurReelle: "~79 160 – 84 814 l.", note: "AN MC/ET/XLVIII/550 ; cours Seine juil. 1795 = 3,50–3,75 % !", status: "localise" },
  { id: 15, date: "Mai–juin 1796", bien: "Abbaye de Chaumousey & >48 ha de terres", dept: "Vosges (88)", acquereur: "Soumissionnaire sans enchères (Vosges)", regime: "Mandats (28 ventôse IV)", prixNominal: "54 989 l. (estim.)", valeurReelle: "~6 500 F (11,8 %)", note: "CALCUL DIRECT sur dossiers Vosges par Léon Schwab !", status: "primaire_lu" },
  { id: 16, date: "12 juin 1796", bien: "Château & domaine de Vilgénis (455,5 ha ex-Condé)", dept: "Seine-et-Oise (91)", acquereur: "Dettmar Basse (diplomate de Francfort / fournisseur)", regime: "Mandats (28 ventôse IV)", prixNominal: "727 588 l.", valeurReelle: "~29 104 – 58 207 l.", note: "Soumission sans enchères ; cours mandats prairial IV = 4–8 %", status: "secondaire_a_verifier" },
  { id: 17, date: "Juil.–août 1796", bien: "Maison rue Tolosane (Toulouse)", dept: "Haute-Garonne (31)", acquereur: "Soumissionnaire toulousain (sommier AD 31 6 Q)", regime: "Mandats (28 ventôse IV)", prixNominal: "36 000 l. (estim.)", valeurReelle: "6 048 l. (16,8 %)", note: "Soldée par 151 200 l. de mandats à 4 % — calcul direct H. Martin", status: "primaire_lu" },
  { id: 18, date: "21 avr. 1798", bien: "Abbaye de Cluny (Cluny III — démolie à 92 % en carrière)", dept: "Saône-et-Loire (71)", acquereur: "Bâtonnard (marchand Mâcon) + Vachier & Génillon", regime: "Bons des Deux-Tiers (an VI)", prixNominal: "2 014 000 F", valeurReelle: "~38 266 – 50 000 F", note: "Payé en bons des Deux-Tiers (1,90 %) + fraction numéraire (pas en assignats !)", status: "secondaire_a_verifier" }
]

export const CRISIS_WINNERS_LOSERS: ReadonlyArray<CrisisTransferRow> = [
  {
    crisis: "Effondrement du Système de John Law",
    dates: "1720",
    winners: "Princes initiés & spéculateurs précoces (Conti, Bourbon, Cantillon) ; débiteurs aristocratiques ; Couronne (-44 % métal sur la livre entre 1715 et 1726) ; petits porteurs ≤ 500 L protégés au nominal au Visa.",
    losers: "Rentiers de l'Hôtel de Ville reconvertis à 2–2,5 % ; porteurs tardifs de billets/actions (bourgeoisie provinciale, marchands, domestiques) ne récupérant que 17–20 % réels ; salariés frappés par la flambée des prix.",
    mechanism: "Les initiés sortent en fourgons d'espèces et achètent des duchés (Mercœur) ou rénovent Chantilly ; les 511 000 foyers restés en papier encaissent la décote du Visa pendant que 16 personnes meurent étouffées rue Vivienne.",
    sourceIds: ["PRE-003", "PRE-004"]
  },
  {
    crisis: "Assignats, Mandats territoriaux & Deux-Tiers",
    dates: "1789–1797",
    winners: "Bourgeoisie urbaine et haute banque (~50 % des 4,725 M ha de biens nationaux : Mallet, Périer, Le Couteulx, Delessert, fournisseurs) ; paysannerie aisée (35–40 % des terres, libérée de la dîme) ; débiteurs privés jusqu'en 1795.",
    losers: "Salariés urbains et journaliers (pain ×9 en 1795, famine de Germinal–Prairial) ; rentiers ruinés deux fois (assignats -99,64 % puis Deux-Tiers le 30 sept. 1797) ; Clergé exproprié ; État sans crédit (rente à 7 F en 1799).",
    mechanism: "L'ouvrier fait la queue la nuit pour quelques onces de pain pendant que les acquéreurs soldent leurs annuités en papier fondu (19,7 % réel dans le Cher, 3 % à Toulouse) ou soumissionnent en mandats (5–17 % réel) : la taxe inflationniste paie la guerre (~82 %) et la terre passe aux détenteurs de liquidités.",
    sourceIds: ["PRE-007", "PRE-008", "PRE-009"]
  },
  {
    crisis: "Crise des Négociants réunis (crise de liquidité SANS inflation)",
    dates: "1805–1806",
    winners: "Haute banque prudente (Mallet, Delessert, Hottinguer, Perregaux) qui survit au rationnement et sauve le franc germinal ; État impérial qui reprend la tutelle de la Banque (gouverneur nommé, loi du 22 avril 1806).",
    losers: "Banquiers et munitionnaires surendettés (Ouvrard emprisonné, Desprez faillite 13,1 M, Récamier passif ~21 M) ; artisans et négociants parisiens étranglés par la coupure de l'escompte et les queues aux guichets rationnés.",
    mechanism: "Aucun effacement de dette par l'inflation : la Banque sacrifie le crédit commercial pour défendre la parité-argent du billet. Ce sont les spéculateurs endettés qui sautent, pas les créanciers.",
    sourceIds: ["BF-017", "BF-018", "POL-002"]
  },
  {
    crisis: "Guerre de 1870, Commune & indemnité des 5 milliards",
    dates: "1870–1875",
    winners: "Actionnaires de la Banque de France (227,1 M F de dividendes en 4 ans = 124 % du capital figé, pic à 350 F net en 1873 !) ; syndicats bancaires (Rothschild et 55 banquiers) ; rentiers payés à 5–6 % en franc-or intact.",
    losers: "Contribuables frappés par la hausse durable des impôts indirects pour rembourser les 5 Mds et les avances BdF ; classes populaires parisiennes et Commune asphyxiées (16,7 M vs 257–315 M pour Versailles).",
    mechanism: "Cours forcé maîtrisé sans inflation : le transfert ne passe plus par la fonte du billet mais par l'impôt indirect qui rémunère les emprunts Thiers et le dividende record de la Banque privée.",
    sourceIds: ["BF-031"]
  },
  {
    crisis: "Grande Guerre, mort du franc germinal & Franc Poincaré",
    dates: "1914–1928",
    winners: "Débiteurs privés (paysans désendettés, industriels reconstituant à crédit) ; propriétaires d'actifs réels (terres, usines, or/devises) ; exportateurs de 1926–1928 ; État allégeant sa dette intérieure colossale.",
    losers: "Rentiers de la Belle Époque et épargnants amputés définitivement des 4/5e de leur capital-or (loi du 25 juin 1928 : 65,5 mg d'or au lieu de 322,58 mg) ; porteurs d'emprunts russes (-100 %) ; retraités et fonctionnaires.",
    mechanism: "Quatorze ans de cours forcé (1914–1928) mettent le billet dans toutes les poches pendant que la livre passe de 25,22 F à 243 F (juil. 1926) puis 124,21 F : la rente bourgeoise du XIXe siècle ne paie plus que le loyer et le pain.",
    sourceIds: ["P2-001", "P2-006"]
  }
]

export const getPrologueSourceById = (id: string): SourcePiece | undefined =>
  PROLOGUE_SOURCES.find((s) => s.id === id)
