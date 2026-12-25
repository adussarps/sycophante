import { buildWorkfileUrl } from "../framework/dossierTemplate.ts"
import {
  DISTRIBUTIONS_DFIH, REDEMPTION_PRICES, SERIES_BDF_1800_1815, SERIES_CAPITAL_BDF_1800_1808
} from "../generated/series.generated.ts"
import { bankInquiry } from "./proof-timeline.ts"
import { exchangeTerms, pathways } from "./reading-paths.ts"

export const bankPlates = [
  { route: "edition/planche/5", number: "V", period: "1800–1802", title: "Qui finance les débuts de la Banque ?" },
  { route: "edition/planche/6", number: "VI", period: "1808", title: "Napoléon est-il le premier actionnaire ?" },
  { route: "edition/planche/7", number: "VII", period: "1800–1945", title: "Combien rapporte une action ?" },
  { route: "edition/planche/8", number: "VIII", period: "1871", title: "Que prête la Banque à la Commune ?" },
  { route: "edition/planche/9", number: "IX", period: "1800–1936", title: "Un siège se transmet-il en famille ?" },
  { route: "edition/planche/10", number: "X", period: "1946–1965", title: "Que vaut une obligation remboursée en 1965 ?" }
] as const

const analyses = "enquetes/01-banque-de-france-1796-1945/analyses"
export const analysis16 = buildWorkfileUrl(`${analyses}/16-controle-primaire-comptes-rendus-1800-1815.md`)
export const analysis17 = buildWorkfileUrl(`${analyses}/17-pole-central-1815-1914-autonomie-relative-et-richesse.md`)

const _capital = (year: number) => {
  const row = SERIES_CAPITAL_BDF_1800_1808.find((entry) => entry.year === year)
  if (!row) throw new Error(`Capital absent pour ${year}`)
  return row
}
export const founding = [_capital(1800), _capital(1801), _capital(1802)] as const
export const paid1808 = _capital(1808).paidSharesS2
const register = bankInquiry.atlas.find(({ eventId }) => eventId === "ev_porteurs_1808")
if (!register) throw new Error("BF-029 : inscriptions de 1808 absentes")
export const holders1808 = register.participants.map(({ name, role }) => {
  const match = role.match(/^([\d ]+) actions rapportées$/)
  if (!match?.[1]) throw new Error(`BF-029 : vérifier le nombre d’actions de ${name}`)
  return { name, count: Number(match[1].replaceAll(" ", "")) }
})

// In 1906 and 1907 two yearbooks report the same payment. Keep both references.
export const dividends = Array.from({ length: 1945 - 1800 + 1 }, (_, i) => {
  const year = 1800 + i
  const entries = DISTRIBUTIONS_DFIH.filter((row) => row.year === year)
  const first = entries[0]
  if (!first || entries.some((row) => row.amount !== first.amount)) {
    throw new Error(`BF-035 : année absente ou montants divergents en ${year}`)
  }
  const account = SERIES_BDF_1800_1815.find((row) => row.year === year)
  return { year, amount: first.amount, entries, account: account?.dividendF }
})

export const paris = { deposit: 9_400_000, advance: 7_290_000 }

// Mandates from analysis 17, § 3.2, not parent-child links.
export const seats = [
  { family: "Mallet", seat: 3, terms: [
    { name: "Guillaume", start: 1800, end: 1826 }, { name: "James", start: 1827, end: 1860 },
    { name: "Alphonse", start: 1860, end: 1905 }, { name: "Ernest", start: 1905, end: 1936 }
  ] },
  { family: "Hottinguer", seat: 10, terms: [
    { name: "Jean-Conrad", start: 1803, end: 1833 }, { name: "Jean-Henri", start: 1833, end: 1848 }
  ] },
  { family: "Hottinguer", seat: 4, terms: [{ name: "Rodolphe", start: 1869, end: 1920 }] },
  { family: "Rothschild", seat: 9, terms: [
    { name: "Alphonse", start: 1855, end: 1905 }, { name: "Édouard", start: 1906, end: 1936 }
  ] }
]

const quote = pathways.bank.stops.find(({ event }) => event.id === "ev_indemnisation_juillet")?.reading.passages["MOD-029"]
if (!quote) throw new Error("MOD-029 : citation du compte rendu de 1946 absente")
export const exchange = exchangeTerms(quote)
export const redemptions = REDEMPTION_PRICES.map(({ year, index }) => ({
  year, index,
  nominal: year < 1960 ? exchange.face : exchange.face / 100,
  purchasingPower: exchange.face * REDEMPTION_PRICES[0].index / index
}))
