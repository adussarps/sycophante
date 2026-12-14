import type { RawExcerpt, SourcePiece } from "../framework/types.ts"

export interface ArtModerneClaim {
  readonly id: string
  readonly author: string
  readonly claim: string
  readonly whatItSays: string
  readonly gap: string
  readonly verdict: "confirme" | "tronque" | "erreur_factuelle" | "refute"
  readonly verdictLabel: string
  readonly status: "a_localiser" | "localise" | "lu" | "confronte"
  readonly sourceIds: ReadonlyArray<string>
}

export interface ArtModerneThesisRow {
  readonly id: string
  readonly title: string
  readonly authors: string
  readonly mechanism: string
  readonly strengths: string
  readonly invalidation: string
  readonly verdict: "confirme" | "tronque" | "erreur_factuelle" | "refute"
  readonly verdictLabel: string
  readonly sourceIds: ReadonlyArray<string>
}

export interface ArtModerneTimelineItem {
  readonly date: string
  readonly title: string
  readonly detail: string
  readonly sourceIds: ReadonlyArray<string>
}

export interface ArtModerneArchiveRow {
  readonly archive: string
  readonly cote: string
  readonly what: string
  readonly status: "a_localiser" | "localise" | "lu" | "confronte"
  readonly sourceIds: ReadonlyArray<string>
}

export interface ArtModerneLeverRow {
  readonly title: string
  readonly period: string
  readonly amount: string
  readonly mechanism: string
  readonly limit: string
  readonly sourceIds: ReadonlyArray<string>
}

export interface ArtModerneMechanismRow {
  readonly step: string
  readonly concept: string
  readonly authors: string
  readonly detail: string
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

export const ART_MODERNE_SOURCES: ReadonlyArray<SourcePiece> = [
  p(
    "ART-001",
    "Marcel Duchamp (anonyme), « The Richard Mutt Case », The Blind Man n° 2 (mai 1917)",
    "The Blind Man, n° 2, New York, mai 1917, p. 5",
    "Monoskop / Bowdoin College Museum of Art",
    "1917-05",
    "Revue d'avant-garde — manifeste sur le readymade",
    "trace",
    "lu",
    "https://monoskop.org/images/6/6f/The_Blind_Man_2_May_1917.pdf",
    "Publié après le refus de Fountain, ce texte acte la rupture conceptuelle fondatrice : le choix et le point de vue remplacent la fabrication manuelle, trente ans avant la CIA.",
    "Atteste l'antériorité de 1917 sur la rupture conceptuelle mais ne mesure pas la diffusion commerciale ultérieure des readymades.",
    [
      {
        label: "The Blind Man, n° 2 (mai 1917) — le choix remplace la main",
        text:
          "Whether Mr. Mutt with his own hands made the fountain or not has no importance. He CHOSE it. He took an ordinary article of life, placed it so that its useful significance disappeared under the new title and point of view—created a new thought for that object.",
        locator: "p. 5"
      }
    ],
    "Établit l'antériorité de 1917 (30 ans avant la CIA) sur l'abandon du critère artisanal.",
    "https://www.bowdoin.edu/art-museum/news/2020/blind-man-duchamp.html"
  ),
  p(
    "ART-002",
    "Harrison & Cynthia White, Canvases and Careers (1965) et réexamen économétrique de Léa Saint-Raymond (2019)",
    "H. & C. White, Wiley 1965 ; L. Saint-Raymond, Arts, 2019, 8(3), 96",
    "University of Chicago Press / MDPI Arts (ENS Paris)",
    "1965 / 2019",
    "Sociologie historique et économétrie du marché parisien (1831–1925)",
    "interpretation",
    "lu",
    "https://www.mdpi.com/2076-0752/8/3/96",
    "Montre la naissance à Paris du système marchand-critique (Paul Durand-Ruel), tout en corrigeant la chronologie : l'économétrie de Saint-Raymond prouve que le système académique résiste jusqu'après 1918.",
    "Porte sur le marché parisien 1831–1925 ; prouve l'antériorité du modèle marchand européen sans expliquer à lui seul le basculement vers New York après 1945.",
    [
      {
        label: "Léa Saint-Raymond (2019) — enchères parisiennes 1831–1925",
        text:
          "Based on a corpus of Parisian auction sales, from 1831 through 1925, this paper uses econometrics to call into question the antagonism between the academic and the dealer-critic system, and comes to another conclusion: the academic system was crucial to determine the value of artworks and its efficiency did not collapse in the 1870s, nor in the 1880s, but rather after the Great War.",
        locator: "Abstract"
      }
    ],
    "Confirme que le système marchand-critique naît à Paris avant New York, tout en nuançant sa date de triomphe.",
    "https://press.uchicago.edu/ucp/books/book/chicago/C/bo3639454.html"
  ),
  p(
    "ART-003",
    "Federal Art Project (WPA, 1935–1943) — dossier Jackson Pollock (MoMA / O'Connor 1967) et bilan McKinzie (1975)",
    "Emergency Relief Appropriation Act 1935 ; O'Connor 1967 ; McKinzie 1975, p. 126",
    "MoMA Archives / National Archives (WPA-FAP)",
    "1935-08-01 / 1943-06-30",
    "Programme public fédéral d'emploi artistique et relevé de salaires",
    "trace",
    "lu",
    "https://www.moma.org/documents/moma_catalogue_1724_300299011.pdf",
    "Entre 1935 et 1943, la WPA-FAP dépense environ 35 M$ et salarie jusqu'à 5 300 artistes (~23,60 $/semaine). Pollock y touche environ 7 800 $ sur huit ans ; Rothko, de Kooning et Gorky passent par le même programme.",
    "Programme social privilégiant l'art figuratif : finance l'incubation matérielle de la future École de New York, pas la commande du style abstrait.",
    [
      {
        label: "Francis V. O'Connor (MoMA, 1967) — salaires WPA de Jackson Pollock",
        text:
          "On August 1 Pollock signed up with the newly created Federal Art Project of the Works Progress Administration (WPA). He joined the easel division at an initial salary of $103.40 per month, which was changed to $95.44 per four-week fiscal period. [...] his total wages for the eight-year period amounted to about $7,800.",
        locator: "année 1935"
      }
    ],
    "Réfute la thèse d'un pur marché libre sans État tout en montrant un financement civil antérieur à la CIA.",
    "https://artsandlabor.org/wp-content/uploads/2011/12/FEDERAL-ART-PROGRAMS-INFO-1933-43.pdf"
  ),
  p(
    "ART-004",
    "Peggy Guggenheim, Art of This Century — contrat et première exposition personnelle de Jackson Pollock (novembre 1943)",
    "MoMA Jackson Pollock Chronology 1998 ; NGA Mural (1943), Gift of Peggy Guggenheim, University of Iowa 1959.6",
    "MoMA / National Gallery of Art (Washington)",
    "1943-07 / 1943-11",
    "Chronologie de galerie, contrat de mécénat privé et commande d'œuvre",
    "trace",
    "lu",
    "https://www.moma.org/interactives/exhibitions/1998/pollock/website100/chronology.html",
    "Sur recommandation de Piet Mondrian et Marcel Duchamp (printemps 1943), Peggy Guggenheim verse 150 $/mois à Pollock dès juillet 1943, commande Mural et organise sa première exposition personnelle en novembre 1943.",
    "Documente la percée privée de 1943–1945 (quatre ans avant la CIA), sans invalider le rôle ultérieur des réseaux institutionnels des années 1950.",
    [
      {
        label: "National Gallery of Art (2017) — jury Mondrian–Duchamp et contrat Guggenheim",
        text:
          "After seeing the work, jurors Piet Mondrian and Marcel Duchamp urged Guggenheim to take note of the promising young painter. Guggenheim offered Pollock a contract with her gallery, including a solo exhibition in November of that year and a commission to execute a site-specific painting for the entry hall of her townhouse.",
        locator: "Communiqué du 2 novembre 2017"
      }
    ],
    "Date le lancement de Pollock à juillet–novembre 1943, sept ans avant le Congrès pour la liberté de la culture.",
    "https://www.nga.gov/press/jackson-pollocks-largest-painting-makes-dc-debut-national-gallery-art-washington"
  ),
  p(
    "ART-005",
    "Affaire Advancing American Art — rappel du Département d'État et liquidation comme surplus de guerre (1946–1948)",
    "U.S. Dept. of State OICA 1946–1947 ; War Assets Administration 1948 ; lettre John Taber à George C. Marshall",
    "American Foreign Service Association / Emory University / The New Yorker",
    "1946 / 1948",
    "Archive de diplomatie culturelle, correspondance parlementaire et vente de surplus",
    "trace",
    "lu",
    "https://afsa.org/diplomat-who-started-culture-war",
    "Attaquée par le Congrès et par Truman (« art œufs-au-bacon »), la tournée officielle du Département d'État est rappelée par George Marshall en juin 1947 et ses 117 œuvres sont liquidées comme surplus en 1948 pour 5 544 $ au total.",
    "Réfute l'idée d'un État officiel pro-moderniste en 1947, mais explique pourquoi le camp internationaliste a cherché des relais privés et clandestins.",
    [
      {
        label: "Emory University / Southern Changes — rappel et vente de surplus (1947–1948)",
        text:
          "President Truman called the paintings \"merely the vaporings of halfbaked lazy people\"; [...] Secretary of State George Marshall recalled all the paintings in June 1947 [...] The 79, plus 38 watercolors separately purchased, were auctioned to tax-supported institutions. [...] The total purchase price, for oils and watercolors, was $5,544.",
        locator: "vol. 12, n° 5"
      }
    ],
    "Prouve l'hostilité frontale de l'exécutif et du Congrès américains envers l'art moderne en 1947–1948.",
    "https://southernchanges.digitalscholarship.emory.edu/sc12-5_001/sc12-5_009/"
  ),
  p(
    "ART-006",
    "George A. Dondero, « Modern Art Shackled to Communism », Congressional Record (16 août 1949)",
    "Congressional Record, 81st Congress, 1st Session, 16 août 1949 ; Getty Research Institute",
    "U.S. Government Printing Office / Getty Research Institute",
    "1949-08-16",
    "Discours parlementaire officiel",
    "trace",
    "lu",
    "https://www.getty.edu/research/collections/component/10XWGX",
    "Devant la Chambre des représentants, le député républicain George Dondero assimile les mouvements modernistes à des « termites » subversifs et à une arme communiste contre le gouvernement américain.",
    "Documente l'hostilité parlementaire d'une aile influente du Congrès ; prouve la fracture interne de l'État américain.",
    [
      {
        label: "Congressional Record (16 août 1949) — réquisitoire de George Dondero",
        text:
          "The human art, termites, disciples of multiple \"isms\" that compose so-called modern art, boring industriously to destroy the high standards and priceless traditions of academic art [...] As I have previously stated, art is considered a weapon of communism, and the Communist doctrinaire names the artist as a soldier of the revolution.",
        locator: "81e Congrès, 1re session"
      }
    ],
    "Fonde dans Datalog la contradiction relationnelle contre toute alliance État officiel–modernistes en 1946–1950.",
    "https://greg.org/archive/2017/04/17/better-read-013-modern-art-shackled-to-communism-by-congressman-george-dondero.html"
  ),
  p(
    "ART-007",
    "National Security Act (26 juillet 1947) et directives NSC 4-A (17 décembre 1947) & NSC 10/2 (18 juin 1948)",
    "Public Law 80-253 (26 juil. 1947) ; FRUS 1945–1950 Intel, docs. 257 & 292",
    "Office of the Historian, U.S. Department of State (FRUS)",
    "1947-07-26 / 1948-06-18",
    "Loi organique et directives secrètes déclassifiées du National Security Council",
    "trace",
    "lu",
    "https://history.state.gov/historicaldocuments/frus1945-50Intel/d257",
    "Crée juridiquement la CIA (entrée en vigueur le 18 septembre 1947) et lui confie les opérations psychologiques et couvertes à l'étranger par les directives NSC 4-A (décembre 1947) et NSC 10/2 (juin 1948).",
    "Fixe le cadre général des opérations couvertes sans mentionner les arts plastiques ; borne chronologiquement toute action possible de la CIA.",
    [
      {
        label: "FRUS doc. 257 — Directive NSC 4-A (17 décembre 1947)",
        text:
          "under authority of Section 102(d)(5) of the National Security Act of 1947, the National Security Council directs the Director of Central Intelligence to initiate and conduct, within the limit of available funds, covert psychological operations designed to counteract Soviet and Soviet-inspired activities.",
        locator: "doc. 257"
      }
    ],
    "Établit l'état civil administratif de la CIA (sept. 1947) et fonde les anachronismes causaux de TH-01.",
    "https://history.state.gov/historicaldocuments/frus1945-50Intel/d292"
  ),
  p(
    "ART-008",
    "Congrès pour la liberté de la culture (CCF, Berlin, 26–30 juin 1950) — fondation et financement Farfield Foundation",
    "ICU.SPCL.IACF ; conférence Titania-Palast, Berlin-Ouest, 26–30 juin 1950",
    "University of Chicago Library (Special Collections) / FRAME",
    "1950-06-26 / 1967-05",
    "Instrument de recherche archivistique et synthèse documentée",
    "trace",
    "lu",
    "https://www.lib.uchicago.edu/e/scrc/findingaids/view.php?eadid=ICU.SPCL.IACF",
    "Fondé à Berlin en juin 1950, basé à Paris sous la direction de Michael Josselson (officier CIA), le CCF déploie des bureaux dans 35 pays et reçoit environ 1 M$/an de fonds CIA via des fondations-écrans comme la Farfield Foundation.",
    "La notice atteste le financement CIA global mais ne ventile pas la part consacrée aux arts visuels par rapport aux revues et colloques (voir ART-023).",
    [
      {
        label: "University of Chicago Library — notice historique IACF/CCF",
        text:
          "The Congress for Cultural Freedom was founded in 1950 as an anti-communist advocacy organization whose primary intention was to influence left leaning intellectuals and cultural leaders. [...] In the 1960s, it became publicly known that the Congress for Cultural Freedom received funds from the CIA and that some members were CIA operatives.",
        locator: "ICU.SPCL.IACF"
      }
    ],
    "Confirme le canal clandestin CCF–Farfield (~1 M$/an tous programmes confondus), sans prouver une invention de l'abstraction.",
    "https://propagandaarchive.org/case-studies/congress-for-cultural-freedom/"
  ),
  p(
    "ART-009",
    "MoMA International Program (1952) et The New American Painting as Shown in Eight European Countries (1958–1959)",
    "MoMA Press Release 326152 (26 mai 1959) ; MoMA Catalogue 1990 (1959) ; RBF 625 000 $ (1952)",
    "Museum of Modern Art (New York) / Tate Research",
    "1952 / 1959-05-26",
    "Communiqué officiel et catalogue d'exposition itinérante du MoMA",
    "trace",
    "lu",
    "https://www.moma.org/documents/moma_press-release_326152.pdf",
    "Lancé en 1952 avec 625 000 $ du Rockefeller Brothers Fund sous la direction de Porter McCray, le Programme international envoie 60 expositions dans 51 pays, dont The New American Painting (81 œuvres de 17 artistes dans 8 pays européens en 1958–1959).",
    "Documente l'ampleur des tournées et l'invitation d'institutions européennes (Tate), mais ne détaille pas les bilans financiers internes (voir ART-022).",
    [
      {
        label: "MoMA Press Release 326152 (26 mai 1959)",
        text:
          "\"The New American Painting\" consists of 81 works by 17 artists selected and installed by Dorothy C. Miller, Curator of the Museum Collections. Organized in response to repeated requests from European institutions for an exhibition devoted entirely to abstract expressionism in America, the exhibition was shown in 8 countries during 1958-59.",
        locator: "Communiqué du 26 mai 1959"
      }
    ],
    "Établit l'appareil d'exportation européenne du MoMA et les demandes des musées européens.",
    "https://www.moma.org/documents/moma_catalogue_1990_300190211.pdf"
  ),
  p(
    "ART-010",
    "Thomas W. Braden, « I'm Glad the CIA Is 'Immoral' », The Saturday Evening Post (20 mai 1967)",
    "The Saturday Evening Post, 20 mai 1967, pp. 10–14",
    "The Saturday Evening Post / Artforum",
    "1967-05-20",
    "Témoignage public et plaidoyer d'un ancien chef de division de la CIA",
    "memoire",
    "lu",
    "https://www.saturdayeveningpost.com/reprints/im-glad-the-cia-is-immoral/",
    "Ancien secrétaire exécutif du MoMA (1948–1949) puis chef de l'IOD de la CIA (1951–1954), Thomas Braden justifie publiquement les financements culturels secrets par l'impossibilité d'obtenir l'aval du Congrès américain.",
    "Pièce d'étage mémoire (plaidoyer a posteriori après le scandale Ramparts) : cite Boston Symphony et Encounter, pas d'achats de toiles ni d'ordres aux peintres.",
    [
      {
        label: "Thomas W. Braden (20 mai 1967) — contournement du Congrès",
        text:
          "Does anyone think that congressmen would foster a foreign tour by an artist who has or had had left-wing connections? [...] the idea that Congress would have approved of many of our projects was about as likely as the John Birch society's approving medicare.",
        locator: "Saturday Evening Post, 20 mai 1967"
      }
    ],
    "Confirme la logique de contournement parlementaire, mais ne peut fonder seul un verdict sur l'histoire de l'art (étage mémoire).",
    "https://www.artforum.com/features/abstract-expressionism-weapon-of-the-cold-war-214234/"
  ),
  p(
    "ART-011",
    "Rapport du Comité Katzenbach (24 mars 1967) et déclaration du président Lyndon B. Johnson (29 mars 1967)",
    "FRUS 1917–1972, vol. VII, docs. 144 & 186 ; Weekly Compilation of Presidential Documents, vol. 3, p. 556",
    "Office of the Historian (FRUS) / The American Presidency Project (UCSB)",
    "1967-03-24 / 1967-03-29",
    "Rapport gouvernemental officiel et directive présidentielle",
    "trace",
    "lu",
    "https://www.presidency.ucsb.edu/documents/statement-the-president-concerning-the-report-the-relationship-between-the-cia-and-private",
    "Suite aux révélations du New York Times (1966) et de Ramparts (mars 1967), Lyndon B. Johnson adopte les recommandations du comité Katzenbach et interdit toute aide financière secrète d'une agence fédérale aux organisations privées américaines.",
    "Confirme officiellement le dispositif clandestin et fixe sa fin au 31 décembre 1967 ; les annexes chiffrées par bénéficiaire restent classifiées.",
    [
      {
        label: "Déclaration de Lyndon B. Johnson (29 mars 1967)",
        text:
          "No federal agency shall provide any covert financial assistance or support, direct or indirect, to any of the nation's educational or private voluntary organizations. This policy specifically applies to all foreign activities of such organizations and it reaffirms present policy with respect to their domestic activities.",
        locator: "Weekly Compilation, vol. 3, p. 556"
      }
    ],
    "Trace officielle incontestable confirmant les financements secrets et bornant leur arrêt à fin 1967.",
    "https://history.state.gov/historicaldocuments/frus1917-72PubDipv07/d144"
  ),
  p(
    "ART-012",
    "Eva Cockcroft, « Abstract Expressionism, Weapon of the Cold War », Artforum (juin 1974)",
    "Artforum, vol. XII, n° 10, juin 1974, pp. 39–41",
    "Artforum / OpenBibArt",
    "1974-06",
    "Article d'histoire critique de l'art",
    "interpretation",
    "lu",
    "https://www.artforum.com/features/abstract-expressionism-weapon-of-the-cold-war-214234/",
    "Premier article croisant les révélations Braden (1967) avec le programme international du MoMA (Rockefeller Brothers Fund 625 000 $, Porter McCray issu du Plan Marshall à Paris).",
    "Interprétation fondée sur les trajectoires des dirigeants ; n'apporte pas de comptabilité interne prouvant un pilotage des choix curatoriaux par la CIA.",
    [
      {
        label: "Eva Cockcroft, Artforum (juin 1974)",
        text:
          "Links between cultural cold war politics and the success of Abstract Expressionism are by no means coincidental, or unnoticeable. They were consciously forged at the time by some of the most influential figures controlling museum policies and advocating enlightened cold war tactics designed to woo European intellectuals.",
        locator: "p. 39"
      }
    ],
    "Établit les passerelles humaines MoMA–guerre froide ; laisse ouverte la part budgétaire CIA dans les arts visuels."
  ),
  p(
    "ART-013",
    "Serge Guilbaut, How New York Stole the Idea of Modern Art (1983)",
    "University of Chicago Press, 1983 (trad. fr. 1988)",
    "University of Chicago Press / J-STAGE",
    "1983",
    "Monographie d'histoire sociale de l'art",
    "interpretation",
    "lu",
    "https://www.jstage.jst.go.jp/article/americanreview1967/2003/37/2003_37_83/_article",
    "Analyse la convergence idéologique entre la « dépolitisation » de l'avant-garde antistalinienne new-yorkaise (1945–1951) et le libéralisme de guerre froide, qui rend l'abstraction exportable comme emblème de liberté individuelle.",
    "Interprétation historienne qui explique l'alignement idéologique sans supposer de pilotage policier des ateliers.",
    [
      {
        label: "Synthèse historiographique sur l'agentivité des peintres (Writesides)",
        text:
          "Its reputation as an emblem of freedom was available to anyone who wanted it: the work is not reducible to a message, which is precisely what made it useful to people arguing that their society did not issue messages.",
        locator: "Revue historiographique"
      }
    ],
    "Montre que la convergence politique ne suppose pas un complot d'État dans les ateliers."
  ),
  p(
    "ART-014",
    "Frances Stonor Saunders, « Modern art was CIA 'weapon' » (The Independent, 22 octobre 1995) et entretien Donald Jameson",
    "The Independent, 22 octobre 1995 ; Who Paid the Piper?, Granta Books, 1999",
    "The Independent / Granta Books",
    "1995-10-22 / 1999",
    "Enquête journalistique et historique avec témoignage d'un ancien officier CIA",
    "interpretation",
    "lu",
    "https://www.independent.co.uk/news/world/modern-art-was-cia-weapon-1578808.html",
    "Révèle le témoignage de l'ex-officier CIA Donald Jameson sur l'exploitation de l'expressionnisme abstrait contre le réalisme socialiste soviétique — tout en enregistrant son démenti explicite sur toute « invention » par la CIA.",
    "Témoignage oral tardif (40 ans après) souvent tronqué par la vulgate virale qui oublie le démenti de Jameson.",
    [
      {
        label: "Donald Jameson (The Independent, 22 octobre 1995)",
        text:
          "\"Regarding Abstract Expressionism, I'd love to be able to say that the CIA invented it just to see what happens in New York and downtown SoHo tomorrow!\" he joked. \"But I think that what we did really was to recognise the difference. It was recognised that Abstract Expressionism was the kind of art that made Socialist Realism look even more stylised and more rigid and confined than it was. And that relationship was exploited in some of the exhibitions.\"",
        locator: "22 octobre 1995"
      }
    ],
    "Écart majeur avec sa réception virale : Jameson confirme l'exploitation opportuniste mais réfute l'invention."
  ),
  p(
    "ART-015",
    "Contre-argumentation historiographique : Michael Kimmelman (1994) et réponse du MoMA (Jay Levenson, 2010)",
    "M. Kimmelman, Studies in Modern Art n° 4, MoMA, 1994, pp. 38–55 ; J. Levenson, MoMA Inside/Out, 30 août 2010",
    "Museum of Modern Art (New York)",
    "1994 / 2010-08-30",
    "Contre-critique historiographique et défense institutionnelle",
    "interpretation",
    "lu",
    "https://www.moma.org/explore/inside_out/2010/08/30/what-is-momas-international-program/",
    "Rappelle l'absence de ministère américain de la Culture, la paralysie maccarthyste de l'État fédéral et l'autonomie esthétique des conservateurs du MoMA qui exposaient déjà ces artistes à New York.",
    "La parole d'un directeur du MoMA relève partiellement de la défense institutionnelle et n'annule ni les fonds Rockefeller ni les passerelles Braden–McCray.",
    [
      {
        label: "Jay Levenson, MoMA Inside/Out (30 août 2010)",
        text:
          "The United States has never had a ministry of culture, and in the early years of the program the Federal government was hamstrung by McCarthyism. [...] I'm certain that the Museum's curators chose to exhibit AbEx artists internationally for the same reason they showed them in New York: because they believed in their importance as artists.",
        locator: "Entretien du 30 août 2010"
      }
    ],
    "Contrepoids indispensable aux thèses maximalistes ; appelle la vérification comptable sur ART-022 et ART-023."
  ),
  p(
    "ART-016",
    "Droit fiscal américain — Revenue Act of 1917 (P.L. 65-50), IRC § 170 (Fair Market Value) et Tax Reform Act of 1969",
    "P.L. 65-50 (1917) ; CRS Report R46178 ; Fordham Law Review vol. 28 ; George Mason Law Review (§ 170(e)(1)(A))",
    "Library of Congress (CRS) / Fordham / George Mason Law Review",
    "1917 / 1969",
    "Législation fiscale fédérale américaine et analyse juridique",
    "trace",
    "lu",
    "https://www.congress.gov/crs-product/R46178",
    "Dès 1917 (confirmé par le Sénat en 1938), les dons d'œuvres aux musées américains sont déductibles à la Fair Market Value sans taxe sur la plus-value (sous taux marginal 70–91 % dans les années 1950). En 1969, l'artiste est ramené au coût des matériaux, mais pas le collectionneur.",
    "Établit le levier juridique et l'asymétrie fiscale permanente ; la série budgétaire agrégée par mouvement reste à ouvrir dans ART-024.",
    [
      {
        label: "George Mason Law Review — asymétrie collectionneur contre artiste (1969)",
        text:
          "If the work is valued at $100,000, the collector may take a deduction of $100,000 on her tax return. In contrast, artists may take a deduction only for the cost of the material they used to create the artwork. [...] Prior to the Tax Reform Act of 1969 (\"the 1969 Act\"), artists could deduct the fair market value of their work.",
        locator: "IRC § 170(e)(1)(A)"
      }
    ],
    "Documente la subvention fiscale fédérale permanente qui aligne collectionneurs, marchands et musées sur la hausse des cotes.",
    "https://lawreview.gmu.edu/print__issues/in-lieu-of-an-equitable-charitable-deduction-artists-tax-law-and-the-donation-of-art/"
  ),
  p(
    "ART-017",
    "Vente Robert & Ethel Scull chez Sotheby Parke Bernet (New York, 18 octobre 1973)",
    "Sotheby Parke Bernet, 18 oct. 1973 (50 lots, 2,2 M$) ; Village Voice 25 oct. 1973 ; NYT 10 avril 2010",
    "The Village Voice / The New York Times",
    "1973-10-18",
    "Résultats d'enchères publiques et reportage contemporain",
    "trace",
    "lu",
    "https://www.villagevoice.com/money-and-art-marry-scull-sale-at-sothebys/",
    "Cinquante œuvres contemporaines vendues 2,2 M$ : Thaw de Rauschenberg passe de 900 $ à 85 000 $ (x94), Flowers de Warhol de 3 500 $ à 135 000 $, Double White Map de Johns de 10 000 $ à 240 000 $. Acte de naissance de la spéculation sur les artistes vivants.",
    "Ne couvre que les artistes déjà validés par les grandes galeries et musées ; montre que la financiarisation explose six ans après l'arrêt de la CIA.",
    [
      {
        label: "The New York Times (10 avril 2010) — multiples de la vente Scull",
        text:
          "\"Thaw,\" a Rauschenberg combine-painting that Mr. Scull had bought for $900, sold at the auction for $85,000. Warhol's large-canvas \"Flowers,\" which he had bought for $3,500, sold for $135,000. Mr. Johns's \"Double White Map,\" bought for $10,000, fetched $240,000.",
        locator: "10 avril 2010"
      }
    ],
    "Date le basculement spéculatif de l'art contemporain vivant au 18 octobre 1973.",
    "https://www.nytimes.com/2010/04/10/arts/design/10scull.html"
  ),
  p(
    "ART-018",
    "William N. Goetzmann, Luc Renneboog & Christophe Spaenjers, « Art and Money », American Economic Review (mai 2011)",
    "American Economic Review, vol. 101, n° 3, mai 2011, pp. 222–226 ; NBER w15502",
    "American Economic Association / NBER",
    "2009-11 / 2011-05",
    "Étude économétrique de longue durée (1908–2005)",
    "interpretation",
    "lu",
    "https://www.aeaweb.org/articles?id=10.1257%2Faer.101.3.222",
    "Sur un siècle de données (1908–2005), une hausse d'un point de pourcentage de la part du revenu national captée par le top 0,1 % entraîne une hausse d'environ 15 % des prix de l'art.",
    "Mesure l'élasticité macroéconomique des prix au sommet face à la concentration des patrimoines, non le choix individuel de tel artiste.",
    [
      {
        label: "NBER w15502 / AER (2011) — élasticité des prix de l'art au top 0,1 %",
        text:
          "The coefficient in model (4) suggests that a one percentage point increase in the share of total income held by the top 0.1% leads to a increase in art prices of about 15 percent.",
        locator: "NBER Working Paper 15502"
      }
    ],
    "Relie quantitativement l'envolée des records aux inégalités patrimoniales au sommet.",
    "https://www.nber.org/papers/w15502"
  ),
  p(
    "ART-019",
    "Pierre Bourdieu, « La production de la croyance », Actes de la recherche en sciences sociales (février 1977)",
    "ARSS, vol. 13, n° 1, février 1977, pp. 3–43 ; repris dans Les Règles de l'art, Seuil, 1992",
    "Persée / Sign@l (Sciences Po Lyon)",
    "1977-02",
    "Article fondateur de sociologie du champ artistique",
    "interpretation",
    "lu",
    "https://www.persee.fr/doc/arss_0335-5322_1977_num_13_1_3493",
    "Montre que la valeur de l'œuvre comme fétiche est produite collectivement par le champ (capital symbolique, critiques, galeries, musées) et fonctionne comme double barrière sociale (capital économique et capital culturel).",
    "Cadre théorique français des années 1970 ; doit être articulé avec le droit fiscal américain (ART-016) et l'ethnographie des prix (ART-021).",
    [
      {
        label: "Actes de la recherche en sciences sociales (février 1977) — résumé analytique",
        text:
          "Les champs de production, comme systèmes d'agents et d'institutions concourant par leurs luttes à la production et à la distribution de ce capital, peuvent être considérés comme le système de production de la valeur des œuvres.",
        locator: "vol. 13, n° 1, pp. 3–43"
      }
    ],
    "Renvoie dos à dos l'illusion charismatique du pur génie et l'économisme cynique du pur bluff.",
    "https://signal.sciencespo-lyon.fr/article/105250/La-production-de-la-croyance"
  ),
  p(
    "ART-020",
    "Raymonde Moulin, L'Artiste, l'institution et le marché (1992) — couplage marché/musée",
    "Flammarion, 1992 ; Alain Quemin, Questions de communication, 2020 ; Nathalie Heinich, HAL-04856174",
    "OpenEdition / HAL Science",
    "1992 / 2020",
    "Sociologie empirique du marché de l'art et des musées",
    "interpretation",
    "lu",
    "https://doi.org/10.4000/questionsdecommunication.23412",
    "Établit que la valeur artistique internationale se construit à l'articulation du marché et du musée : la rareté marchande a besoin de la consécration institutionnelle pour durer.",
    "Enquête centrée sur les années 1980 ; invalide la thèse du pur bluff aléatoire sans filtrage muséal.",
    [
      {
        label: "Alain Quemin (2020) — lecture de Raymonde Moulin (1992)",
        text:
          "L'Artiste, l'institution et le marché constitue l'ouvrage le plus abouti de la sociologue de l'art française Raymonde Moulin. Paru au début des années 1990, il s'intéresse à la constitution de la valeur de l'art, qui se construit à l'articulation du marché et du musée.",
        locator: "Questions de communication, 2020"
      }
    ],
    "Montre pourquoi un prix isolé sans validation muséale ne tient pas dans la durée.",
    "https://hal.science/hal-04856174"
  ),
  p(
    "ART-021",
    "Olav Velthuis, « Symbolic meanings of prices » / Talking Prices (2005) — tabou sur la baisse des prix",
    "Theory and Society 2003 ; Princeton University Press 2005 ; Lucien Karpik, Gallimard 2007",
    "Université d'Amsterdam / Princeton University Press",
    "2003 / 2005",
    "Enquête ethnographique dans les galeries de New York et Amsterdam",
    "interpretation",
    "lu",
    "http://www.velthuis.dds.nl/velthuis_theory%20%20society.pdf",
    "Documente le tabou quasi absolu sur la baisse des prix sur le marché primaire : en incertitude radicale sur la qualité, le prix est un système sémiotique qui signale la valeur. Baisser un prix détruit la croyance.",
    "Porte sur le marché primaire en galerie ; les ventes aux enchères secondaires restent sujettes à des chutes brutales.",
    [
      {
        label: "Olav Velthuis — le tabou sur la baisse des prix",
        text:
          "When I questioned them about price decreases, I received answers like: \"a work of art is never decreased in price, never\" (US14) or \"I have a moral responsibility to maintain the price, a responsibility towards the community I am involved in\" (US11).",
        locator: "Theory and Society / Talking Prices"
      }
    ],
    "Explique micro-économiquement pourquoi la cherté sert de raccourci cognitif de qualité.",
    "https://www.artforum.com/features/accounting-for-taste-the-economics-of-art-187858/"
  ),
  p(
    "ART-022",
    "MoMA Archives — International Council and International Program Records (Subseries I.A ICE-F & Series VI, 1952–1967)",
    "MoMA Archives, New York, ICIP Series I.A (336,4 pieds linéaires, 786 boîtes) & Series VI",
    "The Museum of Modern Art Archives (New York)",
    "1952 / 1967",
    "Fonds d'archives institutionnelles (instrument de recherche localisé)",
    "trace",
    "localise",
    "https://www.moma.org/research/archives/finding-aids/ICIP_SeriesIAb.html",
    "Inventaire complet des dossiers d'expositions itinérantes du MoMA (786 boîtes) permettant de ventiler précisément financements Rockefeller, contributions européennes et relais CCF.",
    "Seul l'instrument de recherche de 2014 a été consulté ; les boîtes matérielles à New York restent à ouvrir en salle de lecture.",
    [],
    "Pivot de salle de lecture (score 7) pour trancher l'ampleur financière exacte de TH-03.",
    "https://www.moma.org/research/archives/finding-aids/ICIP_SeriesIB_VIb.html"
  ),
  p(
    "ART-023",
    "Archives du Congress for Cultural Freedom / IACF — dossiers financiers Farfield Foundation (University of Chicago, 1950–1967)",
    "University of Chicago Library, Special Collections, ICU.SPCL.IACF (349 pieds linéaires, 674 boîtes)",
    "University of Chicago Library (Special Collections)",
    "1950 / 1967",
    "Fonds d'archives financières et administratives (localisé)",
    "trace",
    "localise",
    "https://www.lib.uchicago.edu/e/scrc/findingaids/view.php?eadid=ICU.SPCL.IACF",
    "Fonds complet du CCF/IACF (674 boîtes, ouvert à la recherche à Chicago) contenant les comptes de la Farfield Foundation permettant de mesurer la fraction exacte des fonds CIA allée aux arts plastiques.",
    "Seule la notice EAD a été consultée ; les boîtes comptables matérielles à Chicago n'ont pas été dépouillées.",
    [],
    "Pivot de salle de lecture (score 7) indispensable pour chiffrer la part réelle des arts visuels dans le budget du CCF.",
    "https://snaccooperative.org/vocab_administrator/resources/7759692"
  ),
  p(
    "ART-024",
    "IRS Art Advisory Panel (1968) et statistiques fiscales fédérales sur les dons d'œuvres d'art (IRC § 170, NARA RG 56)",
    "IRS Art Appraisal Services / Art Advisory Panel (IRM 4.48.2.1–4.48.2.4) ; NARA RG 56 Office of Tax Analysis",
    "Internal Revenue Service / NARA (College Park) / Center for Art Law",
    "1968 / 2019",
    "Procédures d'évaluation fiscale fédérale et archives du Trésor (localisé)",
    "trace",
    "localise",
    "https://itsartlaw.org/spotlight/spotlight-irs-art-advisory-panel/",
    "Créé en 1968 au sein de l'IRS pour contrôler les estimations fiscales déclarées sur les dons et successions d'œuvres d'art (réunions à huis clos de marchands, conservateurs et experts).",
    "Réunions fermées pour secret fiscal ; les séries agrégées NARA RG 56 restent à consulter pour chiffrer la dépense fiscale par mouvement artistique.",
    [],
    "Pivot de salle de lecture pour quantifier la dépense fiscale fédérale IRC § 170 (1950–1986).",
    "https://www.nber.org/system/files/chapters/c11643/c11643.pdf"
  )
]

export const ART_MODERNE_LEVERS: ReadonlyArray<ArtModerneLeverRow> = [
  {
    title: "1. L'incubation civile du New Deal (WPA-FAP)",
    period: "1935–1943",
    amount: "~35 M$ (jusqu'à 5 300 artistes ; 7 800 $ pour Pollock)",
    mechanism:
      "L'État fédéral salarie toute la génération qui fondera l'École de New York (Pollock, Rothko, de Kooning, Gorky, Krasner) à environ 23,60 $/semaine pendant la Grande Dépression.",
    limit:
      "Programme social privilégiant l'art figuratif : il finance le temps d'atelier et le réseau professionnel, non le style abstrait.",
    sourceIds: ["ART-003"]
  },
  {
    title: "2. Le contournement privé et clandestin (MoMA / CCF / CIA)",
    period: "1950–1967",
    amount: "625 000 $ (Rockefeller/MoMA, 1952) ; ~1 M$/an (CCF/CIA tous programmes)",
    mechanism:
      "Face à un Congrès et un président hostiles à l'art moderne (1947–1949), la CIA finance le CCF via la Farfield Foundation tandis que le Programme international du MoMA (Porter McCray) exporte l'abstraction en Europe contre le réalisme socialiste.",
    limit:
      "Arrêté officiellement par Lyndon Johnson le 29 mars 1967. Aucune pièce lue ne prouve d'ordres esthétiques aux artistes ni d'achats CIA sur le marché.",
    sourceIds: ["ART-005", "ART-006", "ART-008", "ART-009", "ART-010", "ART-011", "ART-014"]
  },
  {
    title: "3. La subvention fiscale permanente (IRC § 170)",
    period: "1917–2025",
    amount: "Déduction à 100 % de la Fair Market Value sous taux marginal 70–91 % (années 1950)",
    mechanism:
      "Donner une toile réévaluée à un musée américain permet au collectionneur de déduire sa pleine valeur de marché sans payer d'impôt sur la plus-value latente. En 1969, l'artiste est ramené au coût des matériaux, mais pas le collectionneur.",
    limit:
      "Coût budgétaire cumulé par mouvement artistique encore à extraire de NARA RG 56 (ART-024).",
    sourceIds: ["ART-016", "ART-024"]
  }
]

export const ART_MODERNE_PRICE_MECHANISMS: ReadonlyArray<ArtModerneMechanismRow> = [
  {
    step: "Rouage 1",
    concept: "Incertitude radicale et prix-signal",
    authors: "Marcel Duchamp (1917), Lucien Karpik (2007), Olav Velthuis (2005)",
    detail:
      "Lorsque le savoir-faire manuel cesse d'être le critère de l'œuvre (Fountain, 1917), la qualité devient impossible à mesurer objectivement. Le prix affiché cesse d'être la simple conséquence de la valeur : il en devient le principal signal cognitif.",
    sourceIds: ["ART-001", "ART-021"]
  },
  {
    step: "Rouage 2",
    concept: "Tabou sur la baisse des prix et effet Veblen",
    authors: "Thorstein Veblen (1899), Olav Velthuis (2005)",
    detail:
      "Sur le marché primaire, les galeries ne baissent jamais publiquement un prix face à une demande molle : baisser un prix détruit la croyance dans l'artiste. Elles préfèrent retirer l'œuvre, rationner et sélectionner des acheteurs prestigieux.",
    sourceIds: ["ART-021"]
  },
  {
    step: "Rouage 3",
    concept: "Double barrière sociale et couplage marché/musée",
    authors: "Pierre Bourdieu (1977), Raymonde Moulin (1992), Nathalie Heinich",
    detail:
      "L'art moderne exige à la fois du capital économique (le prix) et du capital culturel (les codes critiques). Surtout, la cote durable naît du couplage entre rareté marchande et consécration muséale : un prix isolé sans musée ne tient pas.",
    sourceIds: ["ART-019", "ART-020"]
  },
  {
    step: "Rouage 4",
    concept: "Financiarisation (1973) et élasticité au top 0,1 %",
    authors: "Vente Scull (1973), Goetzmann, Renneboog & Spaenjers (AER 2011)",
    detail:
      "Depuis la vente Scull du 18 octobre 1973 (Thaw de Rauschenberg multiplié par 94), les prix records suivent la concentration des patrimoines : sur un siècle, +1 point de part de revenu du top 0,1 % correspond à environ +15 % sur les prix de l'art.",
    sourceIds: ["ART-017", "ART-018"]
  }
]

export const ART_MODERNE_TIMELINE: ReadonlyArray<ArtModerneTimelineItem> = [
  {
    date: "1870–1925",
    title: "Système marchand-critique à Paris (Paul Durand-Ruel)",
    detail:
      "Le modèle moderne de spéculation sur la rareté et d'expositions monographiques naît à Paris ; le système académique résiste toutefois jusqu'après 1918 (Saint-Raymond 2019).",
    sourceIds: ["ART-002"]
  },
  {
    date: "Mai 1917",
    title: "Fountain et « The Richard Mutt Case » (The Blind Man n° 2)",
    detail:
      "Marcel Duchamp formule la rupture conceptuelle : le choix, le titre et l'institution remplacent la fabrication manuelle, trente ans avant la CIA.",
    sourceIds: ["ART-001"]
  },
  {
    date: "Octobre 1917",
    title: "Revenue Act (P.L. 65-50) — déduction à la Fair Market Value",
    detail:
      "L'IRC § 170 autorise la déduction fiscale des dons d'œuvres aux musées à leur valeur de marché estimée, règle réaffirmée par le Sénat en 1938.",
    sourceIds: ["ART-016"]
  },
  {
    date: "1935–1943",
    title: "Federal Art Project (WPA) : 35 M$ et jusqu'à 5 300 artistes salariés",
    detail:
      "L'État fédéral du New Deal salarie Pollock (~7 800 $ sur huit ans), Rothko, de Kooning et Gorky, assurant l'incubation matérielle de la future École de New York.",
    sourceIds: ["ART-003"]
  },
  {
    date: "Juillet–novembre 1943",
    title: "Peggy Guggenheim lance Jackson Pollock à Art of This Century",
    detail:
      "Sur avis de Mondrian et Duchamp, Guggenheim verse 150 $/mois à Pollock, commande Mural et organise sa première exposition personnelle, quatre ans avant la CIA.",
    sourceIds: ["ART-004"]
  },
  {
    date: "1947–1949",
    title: "Hostilité ouverte de l'État officiel américain (Truman, Marshall, Dondero)",
    detail:
      "Rappel d'Advancing American Art en juin 1947, liquidation des 117 toiles en surplus de guerre pour 5 544 $ (1948), et discours Dondero au Congrès le 16 août 1949.",
    sourceIds: ["ART-005", "ART-006"]
  },
  {
    date: "1947–1950",
    title: "Création de la CIA (sept. 1947), NSC 4-A/10/2 et fondation du CCF (juin 1950)",
    detail:
      "La CIA reçoit le mandat d'opérations psychologiques couvertes et finance le Congrès pour la liberté de la culture à Berlin puis Paris via la Farfield Foundation.",
    sourceIds: ["ART-007", "ART-008"]
  },
  {
    date: "1952–1959",
    title: "Programme international du MoMA et tournée The New American Painting",
    detail:
      "Doté de 625 000 $ par le Rockefeller Brothers Fund et dirigé par Porter McCray, le programme fait tourner 81 œuvres de 17 expressionnistes abstraits dans 8 pays européens.",
    sourceIds: ["ART-009", "ART-012"]
  },
  {
    date: "Mars–mai 1967",
    title: "Rapport Katzenbach, interdiction Johnson et aveu de Thomas Braden",
    detail:
      "Lyndon B. Johnson interdit tout financement secret fédéral d'organisations privées (29 mars 1967) ; Tom Braden assume le contournement du Congrès dans le Saturday Evening Post.",
    sourceIds: ["ART-010", "ART-011"]
  },
  {
    date: "1968–1969",
    title: "IRS Art Advisory Panel (1968) et Tax Reform Act (1969)",
    detail:
      "L'IRS crée un panel de contrôle à huis clos ; la réforme de 1969 ramène les artistes au coût des matériaux tout en laissant aux collectionneurs la déduction à la valeur de marché.",
    sourceIds: ["ART-016", "ART-024"]
  },
  {
    date: "18 octobre 1973",
    title: "Vente Robert & Ethel Scull chez Sotheby Parke Bernet (2,2 M$)",
    detail:
      "Thaw de Rauschenberg passe de 900 $ à 85 000 $ (x94) : l'art contemporain vivant devient un actif financier spéculatif, six ans après la fin des fonds CIA.",
    sourceIds: ["ART-017"]
  },
  {
    date: "1977–2011",
    title: "Sociologie de la croyance et économétrie du top 0,1 %",
    detail:
      "Bourdieu (1977), Moulin (1992), Velthuis (2005) et Goetzmann–Renneboog–Spaenjers (2011) démontent l'articulation entre incertitude, musées et concentration des patrimoines.",
    sourceIds: ["ART-018", "ART-019", "ART-020", "ART-021"]
  }
]

export const ART_MODERNE_CLAIMS: ReadonlyArray<ArtModerneClaim> = [
  {
    id: "CL-01",
    author: "Vulgate complotiste virale",
    claim: "La CIA a inventé l'art moderne et l'expressionnisme abstrait comme arme psychologique.",
    whatItSays:
      "La CIA naît en sept. 1947 (NSC 4-A en déc. 1947) ; Duchamp publie The Blind Man en 1917, Pollock expose chez Guggenheim en nov. 1943 ; l'ex-officier CIA Donald Jameson dément lui-même toute invention.",
    gap: "Double anachronisme causal (30 ans sur l'art moderne, 4 ans sur Pollock) et contresens direct sur la source CIA citée.",
    verdict: "refute",
    verdictLabel: "Réfuté",
    status: "lu",
    sourceIds: ["ART-001", "ART-004", "ART-007", "ART-014"]
  },
  {
    id: "CL-02",
    author: "Vulgate complotiste virale",
    claim: "L'État américain a soutenu de façon unifiée l'art moderne dès 1946–1949.",
    whatItSays:
      "Le Département d'État rappelle Advancing American Art en juin 1947 sous la pression du Congrès et de Truman (surplus liquidé à 5 544 $ en 1948) ; Dondero attaque l'art moderne au Congrès en août 1949.",
    gap: "Confond l'État officiel (hostile) avec la fraction clandestine/philanthropique qui l'a contourné.",
    verdict: "refute",
    verdictLabel: "Réfuté",
    status: "lu",
    sourceIds: ["ART-005", "ART-006"]
  },
  {
    id: "CL-03",
    author: "Thèse contrarienne formaliste",
    claim: "L'essor de l'École de New York relève du seul génie artistique et du libre marché, sans État.",
    whatItSays:
      "La WPA-FAP a salarisé jusqu'à 5 300 artistes (35 M$, 1935–1943), dont Pollock (~7 800 $) ; le rapport Katzenbach confirme les fonds secrets (1967) ; l'IRC § 170 subventionne fiscalement les dons depuis 1917.",
    gap: "Efface le socle civil du New Deal, les relais de guerre froide et la dépense fiscale permanente.",
    verdict: "refute",
    verdictLabel: "Réfuté",
    status: "lu",
    sourceIds: ["ART-003", "ART-011", "ART-016"]
  },
  {
    id: "CL-04",
    author: "Eva Cockcroft (1974) & Frances Stonor Saunders (1999)",
    claim: "La CIA a financé secrètement le CCF et des passerelles personnelles liaient CIA et MoMA.",
    whatItSays:
      "Confirmé par le rapport Katzenbach (mars 1967), les aveux de Braden et Josselson (~1 M$/an via Farfield) et les parcours de Braden (MoMA puis CIA) et McCray (Plan Marshall puis MoMA).",
    gap: "Établi sur le réseau et le flux global CCF ; la part exacte consacrée aux arts visuels reste à dépouiller dans ART-022 et ART-023.",
    verdict: "confirme",
    verdictLabel: "Confirmé",
    status: "lu",
    sourceIds: ["ART-008", "ART-009", "ART-010", "ART-011", "ART-012"]
  },
  {
    id: "CL-05",
    author: "Lectures maximalistes de Cockcroft & Saunders",
    claim: "La CIA dictait les sélections esthétiques du MoMA et achetait secrètement les toiles aux enchères.",
    whatItSays:
      "Les catalogues MoMA (1959) et la réponse Kimmelman/Levenson documentent la sélection par Dorothy Miller et l'invitation des musées européens ; aucune trace lue d'achats CIA sur le marché.",
    gap: "Glissement du cofinancement de tournées vers un pilotage esthétique et boursier non démontré (plan de tir ART-022 et ART-023).",
    verdict: "tronque",
    verdictLabel: "Tronqué",
    status: "lu",
    sourceIds: ["ART-009", "ART-014", "ART-015", "ART-022", "ART-023"]
  },
  {
    id: "CL-06",
    author: "Droit fiscal américain (CRS / Law Reviews)",
    claim: "L'IRC § 170 a subventionné l'inflation des cotes et favorisé les collectionneurs face aux artistes.",
    whatItSays:
      "Déduction à la Fair Market Value maintenue en 1938 sous taux marginal de 70–91 % dans les années 1950 ; en 1969, l'artiste est ramené au coût des matériaux mais pas le collectionneur.",
    gap: "Mécanisme juridique établi ; dépense fiscale cumulée par mouvement à chiffrer dans NARA RG 56 (ART-024).",
    verdict: "confirme",
    verdictLabel: "Confirmé",
    status: "lu",
    sourceIds: ["ART-016", "ART-024"]
  },
  {
    id: "CL-07",
    author: "Vulgate cynique (pur bluff)",
    claim: "Il suffit qu'un objet soit vendu cher pour acquérir durablement de la valeur artistique.",
    whatItSays:
      "Velthuis confirme la fonction de signal du prix en incertitude radicale, mais Bourdieu et Moulin montrent qu'une cote durable exige le couplage entre marché et validation muséale.",
    gap: "Confond l'amplification par le prix (réelle) avec un arbitraire sans contrainte institutionnelle.",
    verdict: "tronque",
    verdictLabel: "Tronqué",
    status: "lu",
    sourceIds: ["ART-019", "ART-020", "ART-021"]
  },
  {
    id: "CL-08",
    author: "Olav Velthuis (2005) & Lucien Karpik (2007)",
    claim: "Les galeries primaires refusent de baisser les prix car une baisse détruit la croyance sur la qualité.",
    whatItSays:
      "Enquête de terrain à New York et Amsterdam : les galeristes appliquent un tabou sur la baisse et préfèrent retirer l'œuvre ou rationner l'offre.",
    gap: "Établi sur le marché primaire ; le marché secondaire des enchères connaît des corrections brutales.",
    verdict: "confirme",
    verdictLabel: "Confirmé",
    status: "lu",
    sourceIds: ["ART-021"]
  },
  {
    id: "CL-09",
    author: "Histoire financière de l'art (vente Scull)",
    claim: "La vente Scull du 18 octobre 1973 inaugure la spéculation financière sur l'art contemporain vivant.",
    whatItSays:
      "50 œuvres vendues 2,2 M$ chez Sotheby Parke Bernet (Thaw de Rauschenberg multiplié par 94), six ans après l'arrêt officiel des fonds CIA (1967).",
    gap: "Montre que l'emballement spéculatif décolle après la fin des opérations couvertes de la CIA.",
    verdict: "confirme",
    verdictLabel: "Confirmé",
    status: "lu",
    sourceIds: ["ART-011", "ART-017"]
  },
  {
    id: "CL-10",
    author: "Goetzmann, Renneboog & Spaenjers (AER 2011)",
    claim: "L'envolée des prix au sommet est statistiquement tirée par la concentration des revenus du top 0,1 %.",
    whatItSays:
      "Sur un siècle (1908–2005), +1 point de part de revenu du top 0,1 % correspond à une hausse d'environ 15 % des prix de l'art.",
    gap: "Explique le niveau macroéconomique des records, non la sélection esthétique individuelle.",
    verdict: "confirme",
    verdictLabel: "Confirmé",
    status: "lu",
    sourceIds: ["ART-017", "ART-018"]
  }
]

export const ART_MODERNE_THESES: ReadonlyArray<ArtModerneThesisRow> = [
  {
    id: "TH-01",
    title: "Complot CIA maximaliste : l'État américain a créé l'art moderne et Pollock",
    authors: "Vulgate virale, lectures tronquées de Braden (1967) et Saunders (1995/1999)",
    mechanism:
      "Attribue à la CIA la création de l'abstraction et du modernisme pour manipuler le goût occidental et les prix.",
    strengths:
      "S'appuie sur un noyau factuel réel (le financement clandestin du CCF par la CIA entre 1950 et 1967).",
    invalidation:
      "Triple invalidation formelle en Datalog : (1) anachronisme causal (CIA 1947 / CCF 1950 postérieurs à Duchamp 1917 et Guggenheim-Pollock 1943) ; (2) contradiction relationnelle (Congrès et Truman hostiles en 1947–1949) ; (3) démenti direct de l'ex-officier CIA Donald Jameson (ART-014).",
    verdict: "refute",
    verdictLabel: "Réfutée (Datalog)",
    sourceIds: ["ART-001", "ART-004", "ART-005", "ART-006", "ART-007", "ART-014"]
  },
  {
    id: "TH-02",
    title: "Thèse contrarienne formaliste : pur génie artistique et libre marché sans État",
    authors: "Critique formaliste classique et défense institutionnelle minimaliste",
    mechanism:
      "Explique le basculement Paris–New York par la seule supériorité plastique des peintres américains et la vitalité du marché privé.",
    strengths:
      "Restitue l'autonomie esthétique des ateliers, l'apport de l'exil européen et l'initiative privée de Peggy Guggenheim.",
    invalidation:
      "Invalidée sur trois traces primaires : salariat fédéral WPA de 5 300 artistes (35 M$, 1935–1943, ART-003), financements secrets officiellement confirmés par Katzenbach (1967, ART-011) et subvention fiscale permanente IRC § 170 (1917–1969, ART-016).",
    verdict: "refute",
    verdictLabel: "Réfutée sur pièces",
    sourceIds: ["ART-003", "ART-004", "ART-011", "ART-015", "ART-016"]
  },
  {
    id: "TH-03",
    title: "Instrumentalisme de guerre froide : la CIA et Rockefeller ont piloté le MoMA en Europe",
    authors: "Eva Cockcroft (1974), Serge Guilbaut (1983), Frances Stonor Saunders (1999)",
    mechanism:
      "Une élite internationaliste (Rockefeller, Braden, McCray) utilise le MoMA et le CCF pour imposer l'abstraction comme arme idéologique contre le réalisme socialiste.",
    strengths:
      "Documente les passerelles biographiques, les 625 000 $ du Rockefeller Brothers Fund (1952) et l'usage géopolitique assumé contre Moscou.",
    invalidation:
      "Condition d'invalidation ou de confirmation en salle de lecture : ouvrir MoMA ICIP (ART-022) et IACF/CCF Chicago (ART-023) pour mesurer si la part CIA dans les arts visuels était décisive ou marginale face au mécénat privé et à la demande des musées européens.",
    verdict: "tronque",
    verdictLabel: "Hypothèse ouverte",
    sourceIds: ["ART-008", "ART-009", "ART-010", "ART-012", "ART-014", "ART-015", "ART-022", "ART-023"]
  },
  {
    id: "TH-04",
    title: "Thèse contrarienne du pur bluff social : seul le prix arbitraire fabrique la valeur",
    authors: "Vulgate cynique anti-art contemporain",
    mechanism:
      "Affirme que n'importe quel objet vendu assez cher acquiert durablement une valeur artistique par pure suggestion sociale.",
    strengths:
      "Saisit correctement la fonction sémiotique du prix en incertitude radicale (Velthuis 2005, ART-021).",
    invalidation:
      "Réfutée dans sa version absolue par Bourdieu (ART-019) et Moulin (ART-020) : sans validation croisée des musées et des critiques, une cote purement spéculative s'effondre. Falsifiable si des cotes purement marchandes sans consécration muséale tenaient 20 ans.",
    verdict: "tronque",
    verdictLabel: "Non prouvée (mono-racine)",
    sourceIds: ["ART-019", "ART-020", "ART-021"]
  },
  {
    id: "TH-05",
    title: "Capture américaine par triple levier (WPA + diplomatie privée/CIA + IRC § 170)",
    authors: "Hypothèse structurale du dossier",
    mechanism:
      "Une avant-garde née en Europe est captée par New York via trois étages cumulés : incubation WPA (1935–1943), contournement MoMA/CCF (1950–1967) et niche fiscale IRC § 170 (1917–2025).",
    strengths:
      "Intègre toutes les pièces primaires sans anachronisme ni contradiction relationnelle ; explique pourquoi les prix explosent après l'arrêt de la CIA en 1967.",
    invalidation:
      "Condition de révision : montrer via NARA RG 56 (ART-024) que les dons d'art moderne représentaient une fraction négligeable de § 170 avant 1970, ou découvrir dans ART-022/ART-023 des achats directs de marché par la CIA.",
    verdict: "confirme",
    verdictLabel: "Consensus provisoire",
    sourceIds: ["ART-001", "ART-003", "ART-004", "ART-005", "ART-008", "ART-009", "ART-011", "ART-016"]
  },
  {
    id: "TH-06",
    title: "Économie des singularités et concentration patrimoniale (prix-signal, tabou, top 0,1 %)",
    authors: "Veblen, Bourdieu, Moulin, Heinich, Velthuis, Karpik, Goetzmann–Renneboog–Spaenjers",
    mechanism:
      "L'absence de critère artisanal transforme le prix en signal de qualité ; le tabou sur la baisse protège la croyance ; les musées co-valident la rareté ; le top 0,1 % tire les records (+15 % par point de part de revenu).",
    strengths:
      "Converge sur des méthodes indépendantes : ethnographie des galeries, sociologie des champs, archives d'enchères (1973) et économétrie sur un siècle (1908–2005).",
    invalidation:
      "Condition d'invalidation : observer une chute durable des prix records pendant une hausse de la part de revenu du top 0,1 %, ou des rabais affichés en galerie primaire sans destruction de cote.",
    verdict: "confirme",
    verdictLabel: "Consensus établi",
    sourceIds: ["ART-001", "ART-017", "ART-018", "ART-019", "ART-020", "ART-021"]
  }
]

export const ART_MODERNE_ARCHIVES: ReadonlyArray<ArtModerneArchiveRow> = [
  {
    archive: "MoMA Archives (New York)",
    cote: "ICIP Series I.A (ICE-F, 786 boîtes) & Series VI",
    what: "Bilans financiers par exposition (1952–1967) : ventiler fonds Rockefeller, participations européennes et relais CCF.",
    status: "localise",
    sourceIds: ["ART-022"]
  },
  {
    archive: "University of Chicago Library",
    cote: "ICU.SPCL.IACF (674 boîtes, 349 pieds linéaires)",
    what: "Comptabilité Farfield Foundation et CCF : isoler la part réelle des arts plastiques dans le budget annuel (~1 M$/an).",
    status: "localise",
    sourceIds: ["ART-023"]
  },
  {
    archive: "IRS / NARA (College Park)",
    cote: "NARA RG 56 (Office of Tax Analysis) & IRM 4.48.2",
    what: "Séries fiscales agrégées IRC § 170 (1950–1986) et évaluations de l'Art Advisory Panel pour quantifier la dépense fiscale par mouvement.",
    status: "localise",
    sourceIds: ["ART-024"]
  }
]

export const getArtModerneSourceById = (id: string): SourcePiece | undefined =>
  ART_MODERNE_SOURCES.find((source) => source.id === id)
