export interface Century19Point {
  readonly year: string
  readonly sharePriceF: number
  readonly dividendNetF: number
  readonly holders?: string
  readonly goldBn?: number
  readonly event: string
  readonly sourceIds: ReadonlyArray<string>
}

export interface Century19TurningPoint {
  readonly year: string
  readonly title: string
  readonly stat: string
  readonly body: string
  readonly whoGains: string
  readonly sourceIds: ReadonlyArray<string>
}

export interface Century19WealthRow {
  readonly holder: string
  readonly role: string
  readonly wealth: string
  readonly status: "primaire_lu" | "secondaire_a_verifier"
  readonly detail: string
}

export interface Crash1805Step {
  readonly step: string
  readonly date: string
  readonly title: string
  readonly body: string
  readonly sourceIds: ReadonlyArray<string>
}

export const CENTURY19_SERIES: ReadonlyArray<Century19Point> = [
  { year: "1815", sharePriceF: 1228, dividendNetF: 64, event: "Fin de l'Empire · Franc germinal intact (définition 1803)", sourceIds: ["BF-020", "BF-031"] },
  { year: "1825", sharePriceF: 2225, dividendNetF: 98, event: "Restauration · Rente en monnaie-or sans inflation", sourceIds: ["BF-031"] },
  { year: "1840", sharePriceF: 3350, dividendNetF: 139, event: "Loi du 30 juin 1840 : privilège prolongé jusqu'en 1867", sourceIds: ["BF-031"] },
  { year: "1845", sharePriceF: 3890, dividendNetF: 133, event: "Monarchie de Juillet · Cours multiplié par 3,2 depuis 1815", sourceIds: ["BF-031"] },
  { year: "1848", sharePriceF: 2150, dividendNetF: 75, event: "Crise 1848 : cours forcé (48–50), billet 100 F et absorption des 9 banques départementales (monopole national !)", sourceIds: ["BF-031"] },
  { year: "1856", sharePriceF: 4300, dividendNetF: 272, event: "Essor du Second Empire · Sommet des dividendes avant doublement du capital", sourceIds: ["BF-031"] },
  { year: "1857", sharePriceF: 4600, dividendNetF: 247, holders: "10 611", event: "Loi du 9 juin 1857 : privilège jusqu'en 1897, capital doublé à 182,5 M F, 100 M en rentes 3 %, avance 60 M", sourceIds: ["BF-031"] },
  { year: "1871", sharePriceF: 3800, dividendNetF: 270, holders: "16 062", event: "Commune (16,69 M vs 257–315 M Versailles) & début des avances Thiers à 1 % pour les 5 Mds", sourceIds: ["BF-031"] },
  { year: "1873", sharePriceF: 4450, dividendNetF: 350, event: "Record historique absolu : 360,81 F brut / 350 F net (227,1 M distribués sur 1871–1874 !)", sourceIds: ["BF-031"] },
  { year: "1881", sharePriceF: 6880, dividendNetF: 250, holders: "22 370", goldBn: 0.65, event: "Pic historique du cours de l'action : 6 880 F en octobre 1881 (en franc-or !)", sourceIds: ["BF-031"] },
  { year: "1895", sharePriceF: 3650, dividendNetF: 103, event: "Creux conjoncturel ; les 200 actionnaires votants ne pèsent plus que ~16,4 % du capital", sourceIds: ["BF-031"] },
  { year: "1897", sharePriceF: 3720, dividendNetF: 109, event: "Loi du 17 nov. 1897 : privilège jusqu'en 1920 contre redevance annuelle à l'État & 180 M gratuits", sourceIds: ["BF-031"] },
  { year: "1913", sharePriceF: 4655, dividendNetF: 200, holders: "32 251", goldBn: 3.52, event: "Veille de 1914 : encaisse-or record (3,52 Mds), 200 F net/action et 18,13 M prélevés par l'État", sourceIds: ["BF-031", "P2-007"] }
]

export const CENTURY19_TURNINGS: ReadonlyArray<Century19TurningPoint> = [
  {
    year: "1848",
    title: "La crise qui donne le monopole national (absorption des 9 banques départementales)",
    stat: "9 banques absorbées · billet 100 F",
    body:
      "La révolution de février 1848 provoque une ruée bancaire. Par les décrets des 15 mars, 27 avril et 2 mai 1848, la IIe République accorde le cours forcé temporaire (1848–1850), abaisse la coupure minimale à 100 F et fusionne de force les 9 banques départementales (Lyon, Rouen, Bordeaux, Nantes, Lille, Marseille, Le Havre, Toulouse, Orléans : +23 350 actions, capital porté à 91,25 M). La « Banque de Paris » devient enfin la Banque de France.",
    whoGains: "La Banque gagne d'un coup le monopole sur tout le territoire français — ce que la monarchie lui avait refusé en 1840.",
    sourceIds: ["BF-031"]
  },
  {
    year: "1857",
    title: "Le grand troc du Second Empire : 40 ans de privilège contre 100 M de rentes & 60 M d'avances",
    stat: "Capital doublé à 182,5 M F",
    body:
      "Dix ans avant l'échéance, Napoléon III prolonge le privilège jusqu'en 1897 (loi du 9 juin 1857) et autorise la Banque à lever le plafond légal de son taux d'escompte au-dessus de 6 %. En échange, le capital est doublé à 182 500 actions, 100 M sont immobilisés en rentes 3 % d'État et l'avance permanente passe à 60 M.",
    whoGains: "Compromis typique : l'État obtient du financement bon marché ; la Banque sécurise 40 ans de rente monopolistique.",
    sourceIds: ["BF-031"]
  },
  {
    year: "1870–1874",
    title: "La Commune (Plœuc vs Beslay), les 5 milliards à Bismarck et le jackpot de 350 F/action",
    stat: "16,69 M Commune vs 257–315 M Versailles",
    body:
      "Cours forcé dès le 12 août 1870 (jusqu'en 1878). Pendant la Commune (mars–mai 1871), ~2,98 Mds dorment dans les caves de l'Hôtel de Toulouse : le délégué Charles Beslay protège la Banque, qui ne verse que 16,69 M à la Commune (dont 9,4 M appartenant déjà à la Ville de Paris) tout en finançant en secret Versailles à hauteur de 257 à 315 M ! Ensuite, la Banque avance 1 470 à 1 530 M à Thiers à 1 % pour solder l'indemnité de guerre de 5 milliards — mais les volumes sont si colossaux que les dividendes explosent : 270 F (1871), 320 F (1872), 350 F net (1873) et 285 F net (1874), soit 227,1 M distribués en quatre ans.",
    whoGains: "Même à 1 % d'intérêt, le volume d'avances à l'État déclenche le plus grand jackpot actionnarial de l'histoire de la Banque.",
    sourceIds: ["BF-031"]
  },
  {
    year: "1878–1914",
    title: "Retour à l'or et reprise fiscale républicaine (loi du 17 novembre 1897)",
    stat: "18,13 M F prélevés par l'État en 1913",
    body:
      "Revenue à la convertibilité en 1878, la Banque bâtit une encaisse-or colossale (de 568 M en 1880 à 3,52 Mds fin 1913). Mais la IIIe République fait payer cher le renouvellement de 1897 : avance permanente gratuite portée à 180 M (puis 200 M en 1911), dotation du Crédit agricole, et surtout redevance annuelle sur la circulation productive (1/8e puis 1/7e–1/6e du taux d'escompte). Sur 1897–1907, la seule redevance rapporte 50,13 M ; en 1913, l'État capte 18,13 M F — près de 50 % des 36,50 M de dividendes nets versés aux actionnaires !",
    whoGains: "L'inversion républicaine : sans nationaliser la Banque, l'État commence à capter un tiers du surplus partagé et impose 10,13 Mds d'opérations gratuites pour le Trésor.",
    sourceIds: ["BF-031", "P2-007"]
  }
]

export const CENTURY19_WEALTH: ReadonlyArray<Century19WealthRow> = [
  {
    holder: "James de Rothschild († 1868)",
    role: "Fondateur de la branche de Paris (1817) · Son fils Alphonse entre à la Régence en janv. 1855",
    wealth: "~193 M F (Ferguson ; variantes 110–150 M)",
    status: "secondaire_a_verifier",
    detail: "Très au-dessus de tous les fondateurs de 1800, mais loin de la rumeur du « milliard » (succession Alphonse 1905 : à relever sur DQ7)."
  },
  {
    holder: "Héritiers Greffulhe (1867)",
    role: "Haute banque franco-genevoise (fonds 61 AQ à Pierrefitte)",
    wealth: "71 M F (dont 1 468 actions BdF)",
    status: "secondaire_a_verifier",
    detail: "Relevé par Alain Plessis : comprend 1 468 actions de la Banque de France et 19,5 M en compte courant."
  },
  {
    holder: "Benjamin Delessert († 1847)",
    role: "12e régent pendant 45 ans (1802–1847) · Sucre de betterave & Caisse d'épargne",
    wealth: "> 11 M F",
    status: "secondaire_a_verifier",
    detail: "Plus grosse fortune connue parmi la génération directe des fondateurs impériaux."
  },
  {
    holder: "Salomon Halphen & Jean-Conrad Hottinguer († 1841)",
    role: "Grand négoce & haute banque (Hottinguer : 4 générations de régents 1803–1936)",
    wealth: "10,3 M F (Halphen) · 4,0 M F (Hottinguer, AP DQ7/5616)",
    status: "secondaire_a_verifier",
    detail: "Cotes DQ7 localisées ; l'Assemblée des 200 sous le Second Empire compte >20 % de nobles et une majorité de rentiers face aux 15 régents cooptés (Plessis 1982/1988)."
  },
  {
    holder: "Les 32 251 actionnaires ordinaires (fin 1913)",
    role: "Démocratisation apparente (10 611 en 1857 → 32 251 en 1913)",
    wealth: "78,8 % détiennent 1 à 5 actions (1910)",
    status: "primaire_lu",
    detail: "Une mise de 2 328 F (1 action 1815 + souscription 1857) vaut 9 310 F (×4 en franc-or) en 1913 hors dividendes — mais les 200 plus gros votants décident seuls avec ~16,4 % du capital (1895)."
  },
  {
    holder: "L'État français (Trésor public, 1897–1913)",
    role: "Concédant du monopole national & créancier de la redevance",
    wealth: "18,13 M F prélevés en 1913 (≈ 50 % des 36,5 M de dividendes)",
    status: "primaire_lu",
    detail: "50,13 M de redevance seule sur 1897–1907 + 200 M d'avances gratuites + 10,13 Mds de mouvements gratuits pour le Trésor (1908)."
  }
]

export const CRASH_1805_STEPS: ReadonlyArray<Crash1805Step> = [
  {
    step: "Temps 1",
    date: "1804–1805",
    title: "Le trou de trésorerie de Napoléon et les Négociants réunis",
    body:
      "L'État dépense tout de suite pour la guerre (camp de Boulogne), alors que les impôts ne rentrent que 12 à 18 mois plus tard. Le ministre Barbé-Marbois confie les obligations des receveurs généraux (promesses d'impôts futurs) au syndicat privé des Négociants réunis : Ouvrard, Vanlerberghe et Médard Desprez — qui est en même temps régent et 1er actionnaire de la Banque de France (17,6 % du capital).",
    sourceIds: ["BF-008", "CAP-001"]
  },
  {
    step: "Temps 2",
    date: "Printemps–été 1805",
    title: "Le pari des piastres mexicaines qui arrive trop tard",
    body:
      "Pour payer à Napoléon le subside espagnol (72 M/an) bloqué au Mexique par la Royal Navy, Ouvrard monte un circuit triangulaire Madrid–Amsterdam (Hope & Co.)–Londres (Baring) sur navires américains. Mais les convois prennent des mois de retard : sur 7 millions de piastres promises par Desprez à la Banque, il n'en arrive que 1,6 million en 1805.",
    sourceIds: ["ARC-001", "CAP-001"]
  },
  {
    step: "Temps 3",
    date: "Sept.–8 nov. 1805",
    title: "Les caves vidées (1,2 M F) et la purge interne votée par Delessert",
    body:
      "Pour tenir entre-temps, Desprez (105 M d'engagements) remplit le portefeuille de la Banque de papier public (80 M sur 97 M). Les billets sortent, l'argent métal ne rentre plus : le 23 septembre, la caisse tombe à ~1,2 M F face à 79 M de billets (66×). Le 8 novembre, Benjamin Delessert (chef des banquiers « sages ») refuse le « too big to fail » et fait couper tout escompte extraordinaire.",
    sourceIds: ["BF-017", "POL-002"]
  },
  {
    step: "Temps 4",
    date: "12 nov. 1805 – 22 avr. 1806",
    title: "L'effet domino des faillites et la foudre impériale",
    body:
      "Le robinet du crédit se ferme : Récamier tombe le 12 novembre 1805 (hôtel vendu en 1808 à Mosselmann), entraînant une vingtaine de maisons parisiennes et asphyxiant Desprez (qui l'avoue le 16 nov.). Rentré d'Austerlitz le 27 janvier 1806, Napoléon renvoie Barbé-Marbois, arrête le débet à 141–142 M F, confisque tous les biens de Desprez le 6 avril (faillite 13,13 M en 1807, prison), envoie Ouvrard à Sainte-Pélagie puis Vincennes — et capture la Banque par la loi du 22 avril 1806.",
    sourceIds: ["BF-003", "BF-018", "POL-002", "CAP-001"]
  }
]
