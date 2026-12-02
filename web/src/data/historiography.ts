export interface HistoriographicalSchool {
  readonly id: string
  readonly name: string
  readonly shortTag: string
  readonly authors: string
  readonly coreThesis: string
  readonly confirmedBySources: string
  readonly challengedBySources: string
  readonly verdictTone: "strong" | "mixed" | "challenged"
  readonly sourceIds: ReadonlyArray<string>
}

export const HISTORIOGRAPHICAL_SCHOOLS: ReadonlyArray<HistoriographicalSchool> = [
  {
    id: "institutionnelle",
    name: "1. L'école institutionnelle & régalienne",
    shortTag: "Mémoire officielle",
    authors: "Emmanuel Crétet (1806), Gabriel Ramon (1929), discours officiels de la Banque (2025)",
    coreThesis:
      "La Banque de France est présentée comme une grande institution nationale créée par Bonaparte en 1800 pour restaurer le crédit public, qui traverse deux siècles dans la continuité au service de la stabilité monétaire.",
    confirmedBySources:
      "L'État a bien amorcé la pompe en 1800 (65,9 % des actions libérées en An VIII via la Caisse d'amortissement), le franc germinal a offert 111 ans de stabilité métallique (1803–1914) et le coût de l'escompte a chuté de 18–36 % à 4–6 %.",
    challengedBySources:
      "Lisse les ruptures violentes et les intérêts privés : l'arrêté du 18 janv. 1800 ne crée pas la Banque (société strictement privée le 13 févr.), le monopole de 1803 passe par la fermeture militaire d'un concurrent (27 déc. 1802), et la loi du 22 avril 1806 confisque la direction. Surtout, elle oublie le poids des actionnaires privés et le fait que ce monopole a produit, passé 1815, des rentes privées gigantesques en franc-or sans inflation (action triplant de 1 228 F à 3 890 F en 1845, puis ~6 800 F, avec 64 à 133 F/an de dividendes).",
    verdictTone: "challenged",
    sourceIds: ["BF-001", "BF-002", "BF-003", "BF-015", "BF-020", "BF-024"]
  },
  {
    id: "liberale",
    name: "2. L'école libérale & du « Free Banking » (capture monopolistique)",
    shortTag: "Concurrence vs monopole",
    authors: "J.-G. Courcelle-Seneuil (1864), A. Courtois (1881), Gilles Jacoud (1996), Louis Rouanet (2019), Vincent Gobin (2025)",
    coreThesis:
      "Entre 1796 et 1802, Paris vivait sous un régime concurrentiel efficace (Caisse d'escompte du commerce : 596 actionnaires, 153 M F d'escomptes). La Banque de France obtient son monopole par capture réglementaire et par la troupe, afin de réserver le réescompte bon marché à un club fermé de grands banquiers.",
    confirmedBySources:
      "Très fortement étayée sur 1797–1803 : taux de refus grimpant à 79 % en l'an X, crédit réservé aux actionnaires en 1801 (5 000 F/action), auto-escompte massif dénoncé par Mollien (4 M F pour un seul régent, AN AF/IV/1070), descente militaire du 27 déc. 1802 et art. 30 de 1803 (102 → ~40 banques à Paris).",
    challengedBySources:
      "Sous-estime le revers de la médaille pour les actionnaires après 1803 : leur dividende baisse (9–11,4 % avant le monopole → 6–8,2 % après), ils perdent la direction exécutive en 1806 et sont contraints de financer les déficits militaires impériaux (1805, 1811–1814).",
    verdictTone: "strong",
    sourceIds: ["BF-002", "BF-020", "BF-028", "ARC-002"]
  },
  {
    id: "sociale",
    name: "3. L'histoire sociale du capitalisme (oligarchie hybride en négociation)",
    shortTag: "Compromis asymétrique",
    authors: "Romuald Szramkiewicz (1974), Louis Bergeron (1978), Alain Plessis (1982, 1985, 2000), Mark Stokle (2020)",
    coreThesis:
      "Les fondateurs ne forment ni une clique unie ni des victimes de l'État : haute banque protestante (Perregaux, Mallet, Delessert, Hottinguer), dynasties catholiques (Le Couteulx), industriels (Périer) et munitionnaires (Desprez, Récamier) s'affrontent violemment et négocient un compromis asymétrique avec le pouvoir politique.",
    confirmedBySources:
      "Explique le mieux l'ensemble de 1800–1815 : les guerres fratricides (purge Delessert contre Desprez/Récamier en oct.–nov. 1805), le basculement forcé des ports vers le continent, la perte du pouvoir exécutif en 1806 compensée par un monopole de 40 ans, un plancher à 6 % et la rente séculaire en franc-or après 1815.",
    challengedBySources:
      "Reste parfois prudente sur la violence politique du rapport de force (fermeture militaire de 1802, pression d'avril 1925 et mai 1935) et doit être complétée par les archives policières et les flux internationaux.",
    verdictTone: "strong",
    sourceIds: ["CAP-001", "POL-002", "BF-019", "ARC-001"]
  },
  {
    id: "marxiste-structurelle",
    name: "4. L'analyse marxiste structurelle (la monnaie comme ordre social)",
    shortTag: "Zone frontière État/capital",
    authors: "Karl Marx (Le Capital L. III ; 1850, 1881), Friedrich Engels (1891), Jean Bouvier (1961–1988), Suzanne de Brunhoff (1967, 1976)",
    coreThesis:
      "Bien plus fine qu'un récit de complot : pour Marx, la banque centrale centralise le crédit pour l'ensemble du capital tout en butant sur le métal en crise. Jean Bouvier la situe à « la zone frontière des affaires des particuliers et de celles de la collectivité publique » : la défense technique de la monnaie-or « coïncide avec les intérêts des propriétaires » sans avoir besoin d'un chef d'orchestre caché.",
    confirmedBySources:
      "Remarquablement éclairante sur nos deux pôles : en sept. 1805, le papier fictif se brise sur la base métallique (exactement l'analyse du Capital L. III) ; après 1815, la discipline du franc-or protège la rente propriétaire sur un siècle ; et en 1925–1936, les régents n'ont pas besoin de « comploter » pour freiner l'inflation — leur orthodoxie technique coïncide avec leur classe sociale.",
    challengedBySources:
      "L'analyse structurelle ne remplace pas l'événement politique : elle explique le terrain (pourquoi l'étalon-or favorise les créanciers), mais ne dit pas seule pourquoi l'État l'emporte en 1806 et en juillet 1936 alors qu'il plie en avril 1925 et en mai 1935.",
    verdictTone: "strong",
    sourceIds: ["BF-017", "BF-020", "P2-001", "P2-003", "P2-005"]
  },
  {
    id: "mur-argent",
    name: "5. La thèse du « mur d'argent » & de l'oligarchie conspirative",
    shortTag: "Pouvoir oligarchique",
    authors: "Édouard Daladier (1934), Francis Delaisi (1936), Henri Guillemin (1969 sur 1800), Annie Lacroix-Riz (sur 1924–1945)",
    coreThesis:
      "Met l'accent non sur les structures impersonnelles, mais sur l'action délibérée et continue d'une oligarchie privée (« les 200 familles ») qui tiendrait la monnaie nationale depuis 1800 et ferait chuter les gouvernements hostiles par ses réseaux.",
    confirmedBySources:
      "Exacte sur le caractère privé des débuts (févr. 1800), sur la longévité stupéfiante de certaines dynasties (Mallet 1800–1936, Hottinguer 1803–1936), sur l'offensive politique d'avril 1925 contre Herriot, sur le veto par les taux en mai 1935 (Flandin) et sur les compromissions de la BRI jusqu'en 1939.",
    challengedBySources:
      "Contredite par les pièces sur le Premier Empire (l'Empereur capture la Banque en 1806 et la saigne en 1811–1814 jusqu'à 317 % des escomptes commerciaux) et démentie sur un refus d'avances au Front populaire en mai–juin 1936 (vote de +24 Mds à 2 ‰ le 18 juin).",
    verdictTone: "mixed",
    sourceIds: ["BF-003", "BF-017", "P2-001", "P2-002", "P2-006"]
  },
  {
    id: "jeanneney",
    name: "6. La thèse du pouvoir politique discontinu (primauté finale de l'exécutif résolu)",
    shortTag: "Rapport de force variable",
    authors: "Jean-Noël Jeanneney (François de Wendel en République, 1976 ; La Faillite du Cartel, 1977)",
    coreThesis:
      "La Banque de France exerce un vrai pouvoir politique de blocage lorsque l'exécutif est faible ou divisé (avril 1925, mai 1935), mais ne peut pas résister à un pouvoir déterminé disposant d'une majorité claire (1806, juin–juillet 1936).",
    confirmedBySources:
      "Confirmée directement par nos deux pôles : trois gouverneurs révoqués en dix ans (Robineau 1926, Moret 1935, Tannery 1936), impuissance des régents dans les carnets de Wendel en mai–juin 1936, et réforme statutaire du 24 juillet 1936 votée sans coup de force bancaire.",
    challengedBySources:
      "Doit être articulée avec les contraintes économiques anonymes : même quand le gouvernement fait plier la Banque (juin–juillet 1936), les marchés des changes et l'étalon-or finissent par lui imposer la dévaluation (1er oct. 1936).",
    verdictTone: "strong",
    sourceIds: ["P2-001", "P2-002", "P2-003", "BF-011"]
  },
  {
    id: "macro-internationale",
    name: "7. L'école macro-monétaire & internationale (étalon-or, Trésor et marchés)",
    shortTag: "Contrainte extérieure",
    authors: "Barry Eichengreen (1992), Kenneth Mouré (1991, 2002), Bertrand Blancheton (2001, 2014), Douglas Irwin (2012), Vincent Duchaussoy & Éric Monnet (2019)",
    coreThesis:
      "Le destin du franc et les crises gouvernementales s'expliquent moins par un complot de régents que par les contraintes structurelles : régime de change (étalon-or), crédibilité budgétaire de l'État, dette flottante (BDN) et rapports de force entre places financières (Wall Street, Londres, Paris).",
    confirmedBySources:
      "Éclaire des faits décisifs invisibles à Paris seul : la supériorité financière de Londres en 1797–1815 (Parlement + Income Tax + Consols), les conditions de J.P. Morgan en mars 1924, la pompe à or française (7 % → 27 % de l'or mondial), et le fait que les deux tiers des fuites d'or de 1935–1936 surviennent AVANT la victoire du Front populaire.",
    challengedBySources:
      "Risque parfois de dépolitiser des choix très concrets : en avril 1925 (démarche à l'Élysée) ou en mai 1935 (taux porté à 6 % en 5 jours pour obtenir les pleins pouvoirs), les dirigeants de la Banque choisissent délibérément le moment et la forme de l'épreuve de force.",
    verdictTone: "strong",
    sourceIds: ["BF-027", "P2-005", "P2-006", "P2-007"]
  }
]
