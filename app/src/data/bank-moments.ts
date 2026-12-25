import type { Dossier01PageId } from "./dossier01Content.ts"

interface Reference {
  readonly piece: string
  readonly page?: number
  readonly label: string
}

interface Moment {
  readonly year: string
  readonly label: string
  readonly date: string
  readonly title: string
  readonly finding: string
  readonly continuity: string
  readonly limit: string
  readonly check: string
  readonly sources: readonly Reference[]
  readonly analysis?: { readonly from: number; readonly to: number; readonly label: string }
  readonly chapter: Dossier01PageId | "edition/indemnisation"
}

export const bankMoments: readonly Moment[] = [
  {
    year: "1800", label: "Les statuts", date: "13 février 1800",
    title: "Une fortune peut donner plusieurs voix.",
    finding: "Les statuts réservent l’assemblée aux deux cents plus gros porteurs depuis trois mois. Cinq actions donnent une voix, dans la limite de quatre.",
    continuity: "Détenir des actions ne suffit pas pour entrer dans l’assemblée.",
    limit: "Les statuts ne donnent pas le nombre de voix exprimées.",
    check: "Retrouver les présences et les procurations aux premières assemblées.",
    sources: [{ piece: "BF-001", page: 3, label: "Statuts, art. 8 et 9" }], chapter: "d1_s1"
  },
  {
    year: "1803", label: "Le vote", date: "14 avril 1803",
    title: "Une seule voix par membre.",
    finding: "La loi impose le vote en personne. Même le plus riche n’a qu’une voix. Il faut désormais figurer parmi les deux cents plus forts actionnaires depuis six mois et jouir des droits de citoyen français.",
    continuity: "Le nombre de titres détermine toujours l’accès à l’assemblée.",
    limit: "L’égalité des voix dans la salle ne vaut pas pour tous les actionnaires.",
    check: "Comparer le registre des titres à la liste des membres admis.",
    sources: [{ piece: "BF-002", page: 8, label: "Loi, art. 11 et 13 à 15" }], chapter: "d1_s1"
  },
  {
    year: "1806", label: "Le gouverneur", date: "22 avril 1806",
    title: "Napoléon nomme le gouverneur.",
    finding: "Pour avancer de l’argent contre un effet de commerce, il faut désormais une proposition du Conseil général et l’accord formel du gouverneur.",
    continuity: "Les actionnaires réunis en assemblée choisissent encore les régents et les censeurs.",
    limit: "Le droit de bloquer un crédit ne prouve pas que le gouverneur l’a exercé.",
    check: "Chercher une proposition refusée dans les procès-verbaux du Conseil.",
    sources: [
      { piece: "BF-003", page: 14, label: "Loi, art. 7 à 12" },
      { piece: "BF-003", page: 16, label: "Art. 19 : l’escompte" }
    ], chapter: "d1_s4"
  },
  {
    year: "1848", label: "Les billets", date: "Mars à mai 1848",
    title: "Les billets de la Banque gagnent tout le territoire.",
    finding: "En mars, le gouvernement dispense la Banque de rembourser ses billets en espèces. En avril et mai, neuf banques départementales d’émission deviennent ses succursales.",
    continuity: "L’État étend le privilège d’émission sans devenir propriétaire du capital.",
    limit: "Un monopole d’émission ne dit pas quels emprunteurs obtiennent du crédit.",
    check: "Comparer les escomptes des neuf banques avant et après leur absorption.",
    sources: [{ piece: "BF-031", label: "Fiche de synthèse" }],
    analysis: { from: 32, to: 41, label: "Les quatre décrets · analyse 17, § 1.2" }, chapter: "d1_s5"
  },
  {
    year: "1871", label: "La Commune", date: "18 mars – 28 mai 1871",
    title: "Tout ce que Paris reçoit n’est pas un prêt.",
    finding: "Sur les 16,69 millions de francs remis à la Commune selon la reconstitution du dossier, 9,4 millions appartenaient déjà à la Ville. Les avances nouvelles représentent 7,29 millions.",
    continuity: "La Banque continue de servir le gouvernement de Versailles.",
    limit: "Comparer les sommes brutes des deux camps confond dépôts et nouveaux crédits.",
    check: "Reprendre les comptes des deux bénéficiaires sur les mêmes dates.",
    sources: [{ piece: "BF-036", label: "Lissagaray, chap. XVIII" }, { piece: "BF-031", label: "Fiche de synthèse" }],
    analysis: { from: 81, to: 86, label: "Voir le calcul · analyse 17, § 1.4" }, chapter: "d1_s6"
  },
  {
    year: "1914", label: "La guerre", date: "5 août 1914",
    title: "La guerre relève la limite d’émission.",
    finding: "La loi porte provisoirement de 6,8 à 12 milliards de francs le plafond des billets que la Banque peut émettre. Elle la dispense de les rembourser en espèces.",
    continuity: "L’État fixe les règles de l’émission sans posséder la Banque.",
    limit: "Ce plafond ne mesure ni les billets en circulation ni les avances au Trésor.",
    check: "Rapprocher les situations hebdomadaires de la Banque des conventions d’avances.",
    sources: [{ piece: "P2-007", label: "Loi, art. 1 et 3 · transcription" }], chapter: "d1_s7"
  },
  {
    year: "1925", label: "L’Élysée", date: "6 avril 1925",
    title: "Le gouverneur et deux régents se rendent à l’Élysée.",
    finding: "Georges Robineau, Rothschild et Wendel informent le président Doumergue de la situation. Le gouvernement Herriot tombe quatre jours plus tard.",
    continuity: "Le 8 avril, le Conseil maintient les opérations aux guichets et refuse de relever le taux d’escompte.",
    limit: "L’ordre des événements ne prouve pas que cette visite a fait tomber le gouvernement.",
    check: "Confronter le procès-verbal aux correspondances de la présidence et du ministère.",
    sources: [{ piece: "P2-001", label: "Registre 113, feuillets 217 et 222–224" }], chapter: "d1_s7"
  },
  {
    year: "1936", label: "La réforme", date: "24 juillet 1936",
    title: "Plus d’électeurs, moins de sièges.",
    finding: "La loi ouvre l’assemblée à tous les actionnaires français, sous condition d’inscription. Mais cette assemblée n’élit plus que deux des vingt conseillers.",
    continuity: "Les actions restent privées. Chaque membre conserve une voix.",
    limit: "La perte de sièges ne mesure pas la perte d’influence des anciens régents.",
    check: "Comparer les décisions de crédit et leurs bénéficiaires avant et après la réforme.",
    sources: [
      { piece: "P2-003", page: 207, label: "Loi, art. 1 : le vote" },
      { piece: "P2-003", page: 208, label: "Art. 9 : les sièges" },
      { piece: "P2-003", page: 211, label: "Décret du 13 août" }
    ], chapter: "d1_s8"
  },
  {
    year: "1946", label: "Le transfert", date: "1er janvier 1946",
    title: "L’État devient propriétaire de toutes les actions.",
    finding: "La loi du 2 décembre 1945 prend effet le 1er janvier 1946. Les représentants des actionnaires ont quitté leurs fonctions la veille. Les anciens propriétaires reçoivent des obligations négociables.",
    continuity: "La Banque conserve le monopole d’émission des billets en métropole.",
    limit: "La loi ne donne pas les sommes effectivement encaissées par chaque porteur.",
    check: "Suivre les obligations dans les registres de transfert et de remboursement.",
    sources: [
      { piece: "MOD-001", page: 304, label: "Loi du 2 décembre 1945, art. 1 et 2" },
      { piece: "MOD-002", label: "Inventaire des registres" }
    ], chapter: "edition/indemnisation"
  }
]
