import { Command, Subscription, UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Effect, Schema } from "effect"
import type { Dossier00PageId } from "../data/dossier00Content.ts"
import type { Dossier01PageId } from "../data/dossier01Content.ts"
import type { Dossier02PageId } from "../data/dossier02Content.ts"
import type { Dossier06PageId } from "../data/dossier06Content.ts"
import type { Dossier07PageId } from "../data/dossier07Content.ts"
import { resolveSourceById } from "../framework/sourceResolver.ts"
import { buildPieceHash } from "../framework/supportBadge.ts"
import { PieceReaderView } from "../views/PieceReaderView.ts"
import { ArtModerneView } from "./ArtModerneView.ts"
import { BankAtlas } from "./bank-atlas.ts"
import { BankOpening } from "./bank-opening.ts"
import { BankPlate } from "./bank-plate.ts"
import { Chronology } from "./chronology.ts"
import { Dossier00View } from "./Dossier00View.ts"
import { Dossier01View } from "./Dossier01View.ts"
import { Dossier02View } from "./Dossier02View.ts"
import { DossiersView } from "./DossiersView.ts"
import { Edition, editionPages } from "./edition.ts"
import { FusillesInquiry } from "./fusilles-inquiry.ts"
import { MethodeView } from "./MethodeView.ts"
import { MoulinView } from "./MoulinView.ts"
import { PriceInquiry } from "./price-inquiry.ts"
import { ProofTimeline } from "./proof-timeline.ts"
import { ReadingPath } from "./reading-path.ts"
import { RelationMap } from "./relation-map.ts"
import { SemanticExplorerView } from "./SemanticExplorerView.ts"
import { SourceDrawer } from "./SourceDrawer.ts"
import { SourcesIndexView } from "./SourcesIndexView.ts"
import { SynarchieView } from "./SynarchieView.ts"
import { TransatlantiqueView } from "./TransatlantiqueView.ts"

export const ThemeMode = Schema.Literals(["paper", "night"])
export type ThemeMode = typeof ThemeMode.Type

export const readInitialTheme = (): ThemeMode => {
  if (typeof window === "undefined") return "paper"
  try {
    return window.localStorage.getItem("sycophante-theme") === "night"
      ? "night"
      : "paper"
  } catch {
    return "paper"
  }
}

export const TabId = Schema.Literals([
  ...editionPages,
  // Étage site transversal
  "dossiers",
  "methode",
  "sources",
  "explorateur",
  "atlas",
  "prix",
  "parti-des-fusilles",
  // Dossier 03 : La synarchie, 1880–2025
  "x_synarchie",
  // Dossier 05 : Le mystère Moulin, 1942–2026
  "x_moulin",
  // Dossier 06 : Art moderne, 1870–2025 (4 actes + 1 transversal + 3 annexes)
  "d6_entree",
  "d6_s1",
  "d6_s2",
  "d6_s3",
  "d6_s4",
  "d6_s5",
  "d6_a1",
  "d6_a2",
  "d6_a3",
  // Dossier 07 : Architecture transatlantique, 1945–1995 (4 actes + 1 transversal + 3 annexes)
  "d7_entree",
  "d7_s1",
  "d7_s2",
  "d7_s3",
  "d7_s4",
  "d7_s5",
  "d7_a1",
  "d7_a2",
  "d7_a3",
  // Dossier 00 : Law, Escompte et Assignats, 1716–1797 (4 actes + 1 transversal + 3 annexes)
  "d0_entree",
  "d0_s1",
  "d0_s2",
  "d0_s4",
  "d0_s5",
  "d0_s6",
  "d0_a1",
  "d0_a2",
  "d0_a3",
  // Dossier 01 : Banque de France, 1796–1945 (8 sections + 3 annexes)
  "d1_entree",
  "d1_s1",
  "d1_s2",
  "d1_s3",
  "d1_s4",
  "d1_s5",
  "d1_s6",
  "d1_s7",
  "d1_s8",
  "d1_a1",
  "d1_a2",
  "d1_a3",
  // Dossier 02 : Banque de France, 1945–2025 (7 sections + 3 annexes)
  "d2_entree",
  "d2_s1",
  "d2_s2",
  "d2_s3",
  "d2_s4",
  "d2_s5",
  "d2_s6",
  "d2_s7",
  "d2_a1",
  "d2_a2",
  "d2_a3"
])
export type TabId = typeof TabId.Type

const isDossier00Tab = (tab: TabId): tab is Dossier00PageId =>
  tab.startsWith("d0_")
const isDossier01Tab = (tab: TabId): tab is Dossier01PageId =>
  tab.startsWith("d1_")
const isDossier02Tab = (tab: TabId): tab is Dossier02PageId =>
  tab.startsWith("d2_")
const isDossier06Tab = (tab: TabId): tab is Dossier06PageId =>
  tab.startsWith("d6_")
const isDossier07Tab = (tab: TabId): tab is Dossier07PageId =>
  tab.startsWith("d7_")
const isSiteTab = (tab: TabId): boolean =>
  tab === "dossiers" || tab === "methode" || tab === "sources" || tab === "explorateur" || tab === "atlas"

const D0_SLUG_BY_TAB: Readonly<Record<Dossier00PageId, string>> = {
  d0_entree: "",
  d0_s1: "episode/john-law",
  d0_s2: "transversal/conteste",
  d0_s4: "episode/caisse-escompte",
  d0_s5: "episode/assignats",
  d0_s6: "episode/londres",
  d0_a1: "a1",
  d0_a2: "a2",
  d0_a3: "a3"
}

const D1_SLUG_BY_TAB: Readonly<Record<Dossier01PageId, string>> = {
  d1_entree: "",
  d1_s1: "episode/contrat-prive",
  d1_s2: "transversal/conteste",
  d1_s3: "episode/caisse-vide",
  d1_s4: "episode/tutelle",
  d1_s5: "episode/monopole-national",
  d1_s6: "episode/commune-redevance",
  d1_s7: "episode/chiffre",
  d1_s8: "episode/reforme",
  d1_a1: "a1",
  d1_a2: "a2",
  d1_a3: "a3"
}

const D2_SLUG_BY_TAB: Readonly<Record<Dossier02PageId, string>> = {
  d2_entree: "",
  d2_s1: "episode/circuit",
  d2_s2: "transversal/conteste",
  d2_s3: "episode/contrainte-exterieure",
  d2_s4: "episode/mythe-1973",
  d2_s5: "episode/mise-en-marche",
  d2_s6: "episode/censure",
  d2_s7: "episode/bilan-central",
  d2_a1: "a1",
  d2_a2: "a2",
  d2_a3: "a3"
}

const D6_SLUG_BY_TAB: Readonly<Record<Dossier06PageId, string>> = {
  d6_entree: "",
  d6_s1: "episode/paris-new-deal",
  d6_s2: "transversal/conteste",
  d6_s3: "episode/congres-cia-moma",
  d6_s4: "episode/levier-fiscal-170",
  d6_s5: "episode/vente-scull-prix-signal",
  d6_a1: "a1",
  d6_a2: "a2",
  d6_a3: "a3"
}

const D7_SLUG_BY_TAB: Readonly<Record<Dossier07PageId, string>> = {
  d7_entree: "",
  d7_s1: "episode/blum-byrnes",
  d7_s2: "transversal/conteste",
  d7_s3: "episode/clandestin",
  d7_s4: "episode/acue-monnet",
  d7_s5: "episode/ordoliberalisme-exception-culturelle",
  d7_a1: "a1",
  d7_a2: "a2",
  d7_a3: "a3"
}

export interface PieceRoute {
  readonly pieceId: string
  readonly page: number | null
}

export const parseHashToPieceRoute = (rawHash: string): PieceRoute | null => {
  const clean = rawHash.replace(/^#\/?/, "").trim()
  const match = clean.match(/^piece\/([A-Za-z0-9_-]+)(?:\/p\/(\d+))?$/i)
  if (!match) return null
  const rawId = match[1]!.toUpperCase()
  const pieceId =
    resolveSourceById(rawId)?.id ??
    resolveSourceById(match[1]!)?.id ??
    rawId
  const page = match[2] ? Number.parseInt(match[2], 10) : null
  return {
    pieceId,
    page: page !== null && Number.isFinite(page) && page > 0 ? page : null
  }
}

const stripSubPrefix = (sub: string): string =>
  sub.replace(/^(episode|transversal)\//, "")

export const parseHashToTab = (rawHash: string): TabId => {
  const clean = rawHash
    .replace(/^#\/?/, "")
    .replace(/\/piece\/[^/]+(\/p\/\d+)?$/i, "")
    .toLowerCase()
    .trim()

  if (
    clean === "" ||
    clean === "dossiers" ||
    clean === "index" ||
    clean === "bibliotheque"
  ) {
    return "dossiers"
  }
  if (clean === "methode" || clean === "méthode") return "methode"
  const edition = editionPages.find((page) => clean === page)
  if (edition) return edition
  if (clean === "atlas") return "atlas"
  if (clean === "parti-des-fusilles" || clean === "08-parti-des-fusilles") return "parti-des-fusilles"
  if (clean === "prix-de-la-monnaie" || clean === "04-prix-de-la-monnaie") return "prix"
  if (clean === "sources" || clean === "index-des-sources" || clean === "bordereau") {
    return "sources"
  }
  if (clean === "explorateur" || clean === "recherche" || clean === "semantique" || clean === "graphe") {
    return "explorateur"
  }
  if (clean === "synarchie" || clean === "x_synarchie" || clean === "03-synarchie" || clean.startsWith("synarchie/")) {
    return "x_synarchie"
  }
  if (clean === "mystere-moulin" || clean === "moulin" || clean === "x_moulin" || clean === "05-mystere-moulin" || clean.startsWith("mystere-moulin/")) {
    return "x_moulin"
  }
  // Identifiants internes directs et routes propres Dossier 06 (Art moderne)
  if (clean === "d6_entree") return "d6_entree"
  if (clean === "d6_s1") return "d6_s1"
  if (clean === "d6_s2") return "d6_s2"
  if (clean === "d6_s3") return "d6_s3"
  if (clean === "d6_s4") return "d6_s4"
  if (clean === "d6_s5") return "d6_s5"
  if (clean === "d6_a1") return "d6_a1"
  if (clean === "d6_a2") return "d6_a2"
  if (clean === "d6_a3") return "d6_a3"
  if (
    clean === "art-moderne" ||
    clean === "x_art_moderne" ||
    clean === "06-art-moderne" ||
    clean.startsWith("art-moderne/") ||
    clean.startsWith("dossier/06")
  ) {
    const sub = stripSubPrefix(
      clean
        .replace(/^art-moderne\/?/, "")
        .replace(/^dossier\/06\/?/, "")
        .replace(/^06-art-moderne\/?/, "")
    )
    if (sub === "" || sub === "entree" || sub === "d6_entree" || sub === "x_art_moderne") return "d6_entree"
    if (sub === "d6_s1" || sub === "paris-new-deal" || sub === "new-deal" || sub === "wpa") return "d6_s1"
    if (sub === "d6_s2" || sub === "conteste") return "d6_s2"
    if (sub === "d6_s3" || sub === "congres-cia-moma" || sub === "cia" || sub === "moma") return "d6_s3"
    if (sub === "d6_s4" || sub === "levier-fiscal-170" || sub === "fiscal" || sub === "170") return "d6_s4"
    if (sub === "d6_s5" || sub === "vente-scull-prix-signal" || sub === "scull" || sub === "prix") return "d6_s5"
    if (sub === "d6_a1" || sub === "a1" || sub === "theses" || sub === "datalog") return "d6_a1"
    if (sub === "d6_a2" || sub === "a2" || sub === "bordereau") return "d6_a2"
    if (sub === "d6_a3" || sub === "a3" || sub === "archives") return "d6_a3"
    return "d6_entree"
  }

  // Identifiants internes directs et routes propres Dossier 07 (Architecture transatlantique)
  if (clean === "d7_entree") return "d7_entree"
  if (clean === "d7_s1") return "d7_s1"
  if (clean === "d7_s2") return "d7_s2"
  if (clean === "d7_s3") return "d7_s3"
  if (clean === "d7_s4") return "d7_s4"
  if (clean === "d7_s5") return "d7_s5"
  if (clean === "d7_a1") return "d7_a1"
  if (clean === "d7_a2") return "d7_a2"
  if (clean === "d7_a3") return "d7_a3"
  if (
    clean === "transatlantique" ||
    clean === "architecture-transatlantique" ||
    clean === "07-architecture-transatlantique" ||
    clean.startsWith("transatlantique/") ||
    clean.startsWith("architecture-transatlantique/") ||
    clean.startsWith("07-architecture-transatlantique/") ||
    clean.startsWith("dossier/07")
  ) {
    const sub = stripSubPrefix(
      clean
        .replace(/^07-architecture-transatlantique\/?/, "")
        .replace(/^architecture-transatlantique\/?/, "")
        .replace(/^transatlantique\/?/, "")
        .replace(/^dossier\/07\/?/, "")
    )
    if (sub === "" || sub === "entree" || sub === "d7_entree") return "d7_entree"
    if (sub === "d7_s1" || sub === "blum-byrnes" || sub === "cinema" || sub === "libre-echange") return "d7_s1"
    if (sub === "d7_s2" || sub === "conteste" || sub === "confrontation") return "d7_s2"
    if (sub === "d7_s3" || sub === "clandestin" || sub === "trois-etages" || sub === "soft-power") return "d7_s3"
    if (sub === "d7_s4" || sub === "acue-monnet" || sub === "acue" || sub === "monnet") return "d7_s4"
    if (
      sub === "d7_s5" ||
      sub === "ordoliberalisme-exception-culturelle" ||
      sub === "guerre-du-poulet" ||
      sub === "exception-culturelle"
    ) {
      return "d7_s5"
    }
    if (sub === "d7_a1" || sub === "a1" || sub === "chronologie" || sub === "affirmations") return "d7_a1"
    if (sub === "d7_a2" || sub === "a2" || sub === "bordereau" || sub === "salle") return "d7_a2"
    if (sub === "d7_a3" || sub === "a3" || sub === "audit" || sub === "datalog") return "d7_a3"
    return "d7_entree"
  }

  // Identifiants internes directs Dossier 00
  if (clean === "d0_entree") return "d0_entree"
  if (clean === "d0_s1" || clean === "d0_s3") return "d0_s1"
  if (clean === "d0_s2") return "d0_s2"
  if (clean === "d0_s4") return "d0_s4"
  if (clean === "d0_s5") return "d0_s5"
  if (clean === "d0_s6") return "d0_s6"
  if (clean === "d0_a1") return "d0_a1"
  if (clean === "d0_a2") return "d0_a2"
  if (clean === "d0_a3") return "d0_a3"

  // Routes propres, deep links #dossier/00/... et redirections Dossier 00
  if (
    clean.startsWith("law-escompte-assignats-1716-1797") ||
    clean.startsWith("dossier/00") ||
    clean.startsWith("prologue") ||
    clean === "p_prologue" ||
    clean === "assignats"
  ) {
    const sub = stripSubPrefix(
      clean
        .replace(/^law-escompte-assignats-1716-1797\/?/, "")
        .replace(/^dossier\/00\/?/, "")
        .replace(/^prologue-1716-1797\/?/, "")
        .replace(/^prologue\/?/, "")
    )
    if (sub === "" || sub === "entree" || sub === "d0_entree" || sub === "p_prologue") return "d0_entree"
    if (
      sub === "d0_s1" ||
      sub === "d0_s3" ||
      sub === "john-law" ||
      sub === "deux-banques" ||
      sub === "banques" ||
      sub === "plancher" ||
      sub === "law" ||
      sub === "law-1716-1720"
    ) {
      return "d0_s1"
    }
    if (sub === "d0_s2" || sub === "conteste") return "d0_s2"
    if (sub === "d0_s4" || sub === "caisse-escompte" || sub === "saignee" || sub === "escompte") return "d0_s4"
    if (sub === "d0_s5" || sub === "assignats") return "d0_s5"
    if (sub === "d0_s6" || sub === "londres" || sub === "londres-1797" || sub === "boe") return "d0_s6"
    if (sub === "d0_a1" || sub === "a1") return "d0_a1"
    if (sub === "d0_a2" || sub === "a2") return "d0_a2"
    if (sub === "d0_a3" || sub === "a3" || sub === "biens-nationaux") return "d0_a3"
    return "d0_entree"
  }

  // Identifiants internes directs Dossier 02
  if (clean === "d2_entree") return "d2_entree"
  if (clean === "d2_s1") return "d2_s1"
  if (clean === "d2_s2") return "d2_s2"
  if (clean === "d2_s3") return "d2_s3"
  if (clean === "d2_s4") return "d2_s4"
  if (clean === "d2_s5") return "d2_s5"
  if (clean === "d2_s6") return "d2_s6"
  if (clean === "d2_s7") return "d2_s7"
  if (clean === "d2_a1") return "d2_a1"
  if (clean === "d2_a2") return "d2_a2"
  if (clean === "d2_a3") return "d2_a3"

  // Routes propres, deep links #dossier/02/... et anciens hashes Dossier 02
  if (
    clean.startsWith("banque-de-france-1945-2025") ||
    clean.startsWith("dossier/02") ||
    clean.startsWith("m_")
  ) {
    const sub = stripSubPrefix(
      clean
        .replace(/^banque-de-france-1945-2025\/?/, "")
        .replace(/^dossier\/02\/?/, "")
        .replace(/^m_/, "")
    )
    if (sub === "" || sub === "entree" || sub === "d2_entree" || sub === "synthese") return "d2_entree"
    if (sub === "d2_s1" || sub === "circuit" || sub === "1945" || sub === "tresor") return "d2_s1"
    if (sub === "d2_s2" || sub === "conteste") return "d2_s2"
    if (sub === "d2_s3" || sub === "contrainte-exterieure" || sub === "devaluations" || sub === "1983") {
      return "d2_s3"
    }
    if (sub === "d2_s4" || sub === "mythe-1973" || sub === "1973") return "d2_s4"
    if (sub === "d2_s5" || sub === "mise-en-marche" || sub === "beregovoy" || sub === "dette") {
      return "d2_s5"
    }
    if (sub === "d2_s6" || sub === "censure" || sub === "1993" || sub === "maastricht") {
      return "d2_s6"
    }
    if (sub === "d2_s7" || sub === "bilan-central" || sub === "euro" || sub === "qe" || sub === "pertes") {
      return "d2_s7"
    }
    if (sub === "d2_a1" || sub === "a1" || sub === "theses" || sub === "ecoles" || sub === "dissection") {
      return "d2_a1"
    }
    if (sub === "d2_a2" || sub === "a2" || sub === "sources" || sub === "bordereau") return "d2_a2"
    if (
      sub === "d2_a3" ||
      sub === "a3" ||
      sub === "acteurs" ||
      sub === "hommes" ||
      sub === "crises" ||
      sub === "grece" ||
      sub === "boe" ||
      sub === "fed"
    ) {
      return "d2_a3"
    }
    return "d2_entree"
  }

  // Identifiants internes directs Dossier 01
  if (clean === "d1_entree") return "d1_entree"
  if (clean === "d1_s1") return "d1_s1"
  if (clean === "d1_s2") return "d1_s2"
  if (clean === "d1_s3") return "d1_s3"
  if (clean === "d1_s4") return "d1_s4"
  if (clean === "d1_s5") return "d1_s5"
  if (clean === "d1_s6") return "d1_s6"
  if (clean === "d1_s7") return "d1_s7"
  if (clean === "d1_s8") return "d1_s8"
  if (clean === "d1_a1") return "d1_a1"
  if (clean === "d1_a2") return "d1_a2"
  if (clean === "d1_a3") return "d1_a3"

  // Routes propres, deep links #dossier/01/... et anciens hashes Dossier 01
  const h = stripSubPrefix(
    clean
      .replace(/^banque-de-france-1796-1945\/?/, "")
      .replace(/^dossier\/01\/?/, "")
  )
  if (h === "" || h === "entree" || h === "d1_entree" || h === "synthese") return "d1_entree"
  if (h === "d1_s1" || h === "contrat-prive" || h === "principe" || h === "1800") return "d1_s1"
  if (h === "d1_s2" || h === "conteste" || h === "dissection") return "d1_s2"
  if (h === "d1_s3" || h === "caisse-vide" || h === "1805" || h === "police") return "d1_s3"
  if (h === "d1_s4" || h === "tutelle" || h === "1806" || h === "chiffres") return "d1_s4"
  if (h === "d1_s5" || h === "monopole-national" || h === "1848" || h === "siecle19") return "d1_s5"
  if (h === "d1_s6" || h === "commune-redevance" || h === "commune" || h === "1871") return "d1_s6"
  if (h === "d1_s7" || h === "chiffre" || h === "1925") return "d1_s7"
  if (h === "d1_s8" || h === "reforme" || h === "1936" || h === "pole2") return "d1_s8"
  if (h === "d1_a1" || h === "a1" || h === "recits" || h === "confrontation") return "d1_a1"
  if (h === "d1_a2" || h === "a2" || h === "inventaire" || h === "sources") return "d1_a2"
  if (h === "d1_a3" || h === "a3" || h === "archives" || h === "capital") return "d1_a3"
  return "d1_entree"
}

const tabToHash = (tab: TabId): string => {
  if (editionPages.some((page) => tab === page)) return `#${tab}`
  if (tab === "dossiers") return "#dossiers"
  if (tab === "methode") return "#methode"
  if (tab === "sources") return "#sources"
  if (tab === "explorateur") return "#explorateur"
  if (tab === "atlas") return "#atlas"
  if (tab === "parti-des-fusilles") return "#parti-des-fusilles"
  if (tab === "prix") return "#prix-de-la-monnaie"
  if (tab === "x_synarchie") return "#synarchie"
  if (tab === "x_moulin") return "#mystere-moulin"
  if (isDossier06Tab(tab)) {
    const slug = D6_SLUG_BY_TAB[tab]
    return slug.length > 0 ? `#art-moderne/${slug}` : "#art-moderne"
  }
  if (isDossier07Tab(tab)) {
    const slug = D7_SLUG_BY_TAB[tab]
    return slug.length > 0 ? `#transatlantique/${slug}` : "#transatlantique"
  }
  if (isDossier00Tab(tab)) {
    const sub = D0_SLUG_BY_TAB[tab]
    return sub === ""
      ? "#law-escompte-assignats-1716-1797"
      : `#law-escompte-assignats-1716-1797/${sub}`
  }
  if (isDossier01Tab(tab)) {
    const sub = D1_SLUG_BY_TAB[tab]
    return sub === ""
      ? "#banque-de-france-1796-1945"
      : `#banque-de-france-1796-1945/${sub}`
  }
  if (isDossier02Tab(tab)) {
    const sub = D2_SLUG_BY_TAB[tab]
    return sub === ""
      ? "#banque-de-france-1945-2025"
      : `#banque-de-france-1945-2025/${sub}`
  }
  return "#dossiers"
}

const SyncHash = Command.make(
  "SyncHash",
  { args: { tab: TabId, scrollTop: Schema.Boolean } },
  ({ tab, scrollTop }) =>
    Effect.sync(() => {
      if (typeof window === "undefined") return
      const target = tabToHash(tab)
      if (window.location.hash !== target) {
        window.history.replaceState(null, "", target)
      }
      if (scrollTop) {
        window.scrollTo({ top: 0, behavior: "instant" })
      }
    })
)

const SyncPieceHash = Command.make(
  "SyncPieceHash",
  {
    args: {
      pieceId: Schema.String,
      page: Schema.NullOr(Schema.Number),
      scrollTop: Schema.Boolean
    }
  },
  ({ pieceId, page, scrollTop }) =>
    Effect.sync(() => {
      if (typeof window === "undefined") return
      const target = buildPieceHash(pieceId, page)
      if (window.location.hash !== target) {
        window.history.pushState(null, "", target)
      }
      if (scrollTop) {
        window.scrollTo({ top: 0, behavior: "instant" })
      }
    })
)

const LockBodyScroll = Command.make(
  "LockBodyScroll",
  { args: { locked: Schema.Boolean } },
  ({ locked }) =>
    Effect.sync(() => {
      if (typeof document === "undefined") return
      document.body.style.overflow = locked ? "hidden" : ""
    })
)

const SyncTheme = Command.make(
  "SyncTheme",
  { args: { theme: ThemeMode } },
  ({ theme }) =>
    Effect.sync(() => {
      if (typeof document !== "undefined") {
        document.documentElement.dataset.theme = theme
      }
      if (typeof window !== "undefined") {
        try {
          window.localStorage.setItem("sycophante-theme", theme)
        } catch {
          // stockage indisponible en mode navigation privée
        }
      }
    })
)

export const AppMessage = UiSchema.TaggedEnum({
  ClickedTab: { tab: TabId },
  ChangedHash: {
    tab: Schema.NullOr(TabId),
    pieceId: Schema.NullOr(Schema.String),
    piecePage: Schema.NullOr(Schema.Number)
  },
  OpenedSource: { sourceId: Schema.String },
  ClosedSource: {},
  OpenedReader: {
    pieceId: Schema.String,
    page: Schema.NullOr(Schema.Number)
  },
  ClosedReader: {},
  PressedEscape: {},
  ToggledTheme: {}
})

const AppDef = Html.component({
  name: "App",
  props: Schema.Struct({
    initialTab: TabId,
    initialPieceId: Schema.NullOr(Schema.String),
    initialPiecePage: Schema.NullOr(Schema.Number),
    initialTheme: ThemeMode
  }),
  model: Schema.Struct({
    tab: TabId,
    activeSourceId: Schema.NullOr(Schema.String),
    pieceId: Schema.NullOr(Schema.String),
    piecePage: Schema.NullOr(Schema.Number),
    theme: ThemeMode
  }),
  message: AppMessage
})

export const App = AppDef.make({
  init: ($) => ({
    tab: $.props.initialTab,
    activeSourceId: null,
    pieceId: $.props.initialPieceId,
    piecePage: $.props.initialPiecePage,
    theme: $.props.initialTheme
  }),
  update: {
    ClickedTab: ($, { tab }) =>
      $.evolve({
        tab,
        pieceId: null,
        piecePage: null,
        activeSourceId: null
      }).run(
        SyncHash.make({ tab, scrollTop: true }).pipe(Command.asNoop),
        LockBodyScroll.make({ locked: false }).pipe(Command.asNoop)
      ),
    ChangedHash: ($, { tab, pieceId, piecePage }) => {
      if (pieceId !== null) {
        return $.evolve({
          pieceId,
          piecePage,
          activeSourceId: null
        }).run(LockBodyScroll.make({ locked: false }).pipe(Command.asNoop))
      }
      return $.evolve({
        tab: tab ?? $.model.tab,
        pieceId: null,
        piecePage: null
      })
    },
    OpenedSource: ($, { sourceId }) =>
      $.evolve({ activeSourceId: sourceId }).run(
        LockBodyScroll.make({ locked: true }).pipe(Command.asNoop)
      ),
    ClosedSource: ($) =>
      $.evolve({ activeSourceId: null }).run(
        LockBodyScroll.make({ locked: false }).pipe(Command.asNoop)
      ),
    OpenedReader: ($, { pieceId, page }) =>
      $.evolve({
        pieceId,
        piecePage: page,
        activeSourceId: null
      }).run(
        LockBodyScroll.make({ locked: false }).pipe(Command.asNoop),
        SyncPieceHash.make({ pieceId, page, scrollTop: true }).pipe(
          Command.asNoop
        )
      ),
    ClosedReader: ($) =>
      $.evolve({
        pieceId: null,
        piecePage: null
      }).run(
        SyncHash.make({ tab: $.model.tab, scrollTop: true }).pipe(
          Command.asNoop
        )
      ),
    PressedEscape: ($) => {
      if ($.model.activeSourceId !== null) {
        return $.evolve({ activeSourceId: null }).run(
          LockBodyScroll.make({ locked: false }).pipe(Command.asNoop)
        )
      }
      if ($.model.pieceId !== null) {
        return $.evolve({ pieceId: null, piecePage: null }).run(
          SyncHash.make({ tab: $.model.tab, scrollTop: true }).pipe(
            Command.asNoop
          )
        )
      }
      return $.model
    },
    ToggledTheme: ($) => {
      const nextTheme: ThemeMode = $.model.theme === "paper" ? "night" : "paper"
      return $.evolve({ theme: nextTheme }).run(
        SyncTheme.make({ theme: nextTheme }).pipe(Command.asNoop)
      )
    }
  },
  subscriptions: () => [
    Subscription.direct<undefined, typeof AppMessage.Type>(
      "HashAndEsc",
      undefined,
      undefined,
      (_ctx, controls) => {
        if (typeof window === "undefined") return () => {}
        const onHash = () => {
          window.scrollTo({ top: 0, behavior: "instant" })
          const pieceRoute = parseHashToPieceRoute(window.location.hash)
          if (pieceRoute !== null) {
            controls.emit(
              AppMessage.ChangedHash({
                tab: null,
                pieceId: pieceRoute.pieceId,
                piecePage: pieceRoute.page
              })
            )
            return
          }
          controls.emit(
            AppMessage.ChangedHash({
              tab: parseHashToTab(window.location.hash),
              pieceId: null,
              piecePage: null
            })
          )
        }
        const onKey = (ev: KeyboardEvent) => {
          if (ev.key === "Escape") {
            controls.emit(AppMessage.PressedEscape())
          }
        }
        window.addEventListener("hashchange", onHash)
        window.addEventListener("keydown", onKey)
        return () => {
          window.removeEventListener("hashchange", onHash)
          window.removeEventListener("keydown", onKey)
        }
      }
    )
  ],
  view: (h, model) => {
    const inD0 = isDossier00Tab(model.tab)
    const inD1 = isDossier01Tab(model.tab)
    const inD2 = isDossier02Tab(model.tab)
    const inD3 = model.tab === "x_synarchie"
    const inD5 = model.tab === "x_moulin"
    const inD6 = isDossier06Tab(model.tab)
    const inD7 = isDossier07Tab(model.tab)
    const edition = editionPages.find((page) => model.tab === page)
    if (edition && model.pieceId === null) return Edition(h, {
      page: edition,
      feature: edition === "edition/lecture" ? h.keepAlive((s) => BankOpening(s, {}))
        : edition.startsWith("edition/planche/") ? h.keepAlive((s) => BankPlate(s, { key: edition, props: { route: edition } }))
        : edition === "edition/chronologie" ? h.keepAlive((s) => Chronology(s, {}))
        : edition === "edition/carte" ? h.keepAlive((s) => RelationMap(s, {}))
        : edition === "edition/parcours" ? h.keepAlive((s) => ReadingPath(s, { key: "people", props: { path: "people" } }))
        : edition === "edition/indemnisation" ? h.keepAlive((s) => ReadingPath(s, { key: "bank", props: { path: "bank" } }))
        : edition === "edition/frise" && h.keepAlive((s) => ProofTimeline(s, {}))
    })
    const inAnyDossier = !isSiteTab(model.tab) && model.pieceId === null

    const resolveDossierTab = (dossierId: string): TabId => {
      if (dossierId === "parti-des-fusilles" || dossierId === "08-parti-des-fusilles") return "parti-des-fusilles"
      if (dossierId === "prix-de-la-monnaie" || dossierId === "04-prix-de-la-monnaie") return "prix"
      if (dossierId === "explorateur") return "explorateur"
      if (dossierId === "law-escompte-assignats-1716-1797" || dossierId === "00-law-caisse-escompte-assignats-1716-1797") {
        return "d0_entree"
      }
      if (dossierId === "banque-de-france-1945-2025" || dossierId === "02-banque-de-france-1945-2025") {
        return "d2_entree"
      }
      if (dossierId === "synarchie" || dossierId === "03-synarchie") return "x_synarchie"
      if (dossierId === "mystere-moulin" || dossierId === "05-mystere-moulin") return "x_moulin"
      if (dossierId === "art-moderne" || dossierId === "06-art-moderne") return "d6_entree"
      if (
        dossierId === "transatlantique" ||
        dossierId === "architecture-transatlantique" ||
        dossierId === "07-architecture-transatlantique"
      ) {
        return "d7_entree"
      }
      return "d1_entree"
    }

    const inFusilles = model.tab === "parti-des-fusilles"
    const activeDossierTitle = inFusilles ? "Le parti des fusillés" : model.tab === "prix" ? "Le prix de la monnaie" : inD0
      ? "Law, Escompte et Assignats, 1716–1797"
      : inD2
        ? "Banque de France, 1945–2025"
        : inD3
          ? "La synarchie, 1880–2025"
          : inD5
            ? "Le mystère Moulin, 1942–2026"
            : inD6
              ? "Art moderne, 1870–2025"
              : inD7
                ? "Architecture transatlantique, 1945–1995"
                : "Banque de France, 1796–1945"

    const activeDossierHome: TabId = inFusilles ? "parti-des-fusilles" : model.tab === "prix" ? "prix" : inD0
      ? "d0_entree"
      : inD2
        ? "d2_entree"
        : inD3
          ? "x_synarchie"
          : inD5
            ? "x_moulin"
            : inD6
              ? "d6_entree"
              : inD7
                ? "d7_entree"
                : "d1_entree"

    const drawerContextLabel = inFusilles ? "Dossier 08" : model.tab === "prix" ? "Dossier 04" : model.tab === "atlas" ? "Atlas des acteurs" : inD0
      ? "Dossier 00"
      : inD1
        ? "Dossier 01"
        : inD2
          ? "Dossier 02"
          : inD3
            ? "Dossier 03"
            : inD5
              ? "Dossier 05"
              : inD6
                ? "Dossier 06"
                : inD7
                  ? "Dossier 07"
                  : "Retour"

    return h.div.class("app-shell").children(
      h.nav
        .class("topbar")
        .attrs({ "aria-label": "Navigation principale" })
        .children(
          h.div.class("topbar-inner").children(
            h.div.class("brand-group").children(
              h.button
                .class("brand")
                .attrs({
                  type: "button",
                  title: "Accueil de sycophante"
                })
                .on("click", AppMessage.ClickedTab({ tab: "dossiers" }))
                .children(
                  h.span.class("brand-name").children("sycophante")
                ),
              inAnyDossier && h.span.class("brand-sep").children("/"),
              inAnyDossier &&
                h.button
                  .class("dossier-crumb", "is-active")
                  .attrs({ type: "button" })
                  .on("click", AppMessage.ClickedTab({ tab: activeDossierHome }))
                  .children(activeDossierTitle)
            ),
            h.div
              .class("site-nav-links")
              .attrs({ role: "navigation", "aria-label": "Pages transversales" })
              .children(
                h.button
                  .class(
                    "site-nav-link",
                    model.pieceId === null && model.tab === "methode" && "is-active"
                  )
                  .attrs({ type: "button" })
                  .on("click", AppMessage.ClickedTab({ tab: "methode" }))
                  .children("Méthode"),
                h.button
                  .class(
                    "site-nav-link",
                    model.pieceId === null && model.tab === "sources" && "is-active"
                  )
                  .attrs({ type: "button" })
                  .on("click", AppMessage.ClickedTab({ tab: "sources" }))
                  .children("Index des sources"),
                h.button
                  .class(
                    "site-nav-link",
                    model.pieceId === null && model.tab === "explorateur" && "is-active"
                  )
                  .attrs({
                    type: "button",
                    title: "Recherche sémantique inter-dossiers (CUE + Datalog)"
                  })
                  .on("click", AppMessage.ClickedTab({ tab: "explorateur" }))
                  .children("Explorateur"),
                h.button
                  .class("theme-toggle-btn")
                  .attrs({
                    type: "button",
                    "aria-pressed": model.theme === "night" ? "true" : "false",
                    title:
                      model.theme === "paper"
                        ? "Passer en cabinet de lecture nocturne"
                        : "Revenir au cahier d'archives clair"
                  })
                  .on("click", AppMessage.ToggledTheme())
                  .children(
                    h.span
                      .class("theme-toggle-glyph")
                      .attrs({ "aria-hidden": "true" })
                      .children(model.theme === "paper" ? "◐" : "○"),
                    h.span.children(model.theme === "paper" ? "Nuit" : "Papier")
                  )
              )
          )
        ),

      h.main.attrs({ id: "contenu" }).children(
        // Vue Liseuse plein écran (#piece/<id> et #piece/<id>/p/<page>)
        model.pieceId !== null &&
          PieceReaderView(h, {
            props: {
              pieceId: model.pieceId,
              initialPage: model.piecePage,
              returnLabel:
                edition ? "Retour à l’édition illustrée" : model.tab === "sources"
                  ? "Retour à l'index"
                  : model.tab === "dossiers"
                    ? "Retour aux dossiers"
                    : model.tab === "methode"
                      ? "Retour à la méthode"
                      : "Retour au dossier"
            },
            onEmit: {
              RequestedBack: () => AppMessage.ClosedReader(),
              RequestedNavigateSection: ({ sectionId }) =>
                AppMessage.ClickedTab({ tab: parseHashToTab(sectionId) })
            }
          }),

        // Accueil
        model.pieceId === null &&
          model.tab === "dossiers" &&
          DossiersView(h, {
            onEmit: {
              RequestedOpenDossier: ({ dossierId }) =>
                AppMessage.ClickedTab({ tab: resolveDossierTab(dossierId) })
            }
          }),

        model.pieceId === null && inFusilles && FusillesInquiry(h),

        model.pieceId === null && model.tab === "prix" && PriceInquiry(h, {
          onEmit: { RequestedOpenSource: ({ sourceId }) => AppMessage.OpenedSource({ sourceId }) }
        }),

        model.pieceId === null && model.tab === "atlas" && BankAtlas(h, {
          onEmit: { RequestedOpenSource: ({ sourceId }) => AppMessage.OpenedSource({ sourceId }) }
        }),

        // Page transversale Explorateur sémantique (CUE + Datalog)
        model.pieceId === null &&
          model.tab === "explorateur" &&
          SemanticExplorerView(h, {
            onEmit: {
              RequestedOpenSource: ({ sourceId }) =>
                AppMessage.OpenedSource({ sourceId }),
              RequestedOpenDossier: ({ dossierId }) =>
                AppMessage.ClickedTab({ tab: resolveDossierTab(dossierId) })
            }
          }),

        // Dossier 03 (La synarchie, 1880–2025)
        model.pieceId === null &&
          inD3 &&
          SynarchieView(h, {
            onEmit: {
              RequestedOpenSource: ({ sourceId }) =>
                AppMessage.OpenedSource({ sourceId })
            }
          }),

        // Dossier 05 (Le mystère Moulin, 1942–2026)
        model.pieceId === null &&
          inD5 &&
          MoulinView(h, {
            onEmit: {
              RequestedOpenSource: ({ sourceId }) =>
                AppMessage.OpenedSource({ sourceId })
            }
          }),

        // Dossier 06 (Art moderne, 1870–2025 — Grande frise + 4 actes + T1 + A1–A3)
        model.pieceId === null &&
          inD6 &&
          ArtModerneView(h, {
            props: { page: model.tab },
            onEmit: {
              RequestedNavigate: ({ page }) =>
                AppMessage.ClickedTab({ tab: parseHashToTab(page) }),
              RequestedBackHome: () =>
                AppMessage.ClickedTab({ tab: "dossiers" }),
              RequestedOpenSource: ({ sourceId }) =>
                AppMessage.OpenedSource({ sourceId })
            }
          }),

        // Dossier 07 (Architecture transatlantique, 1945–1995 — Grande frise + 4 actes + T1 + A1–A3)
        model.pieceId === null &&
          inD7 &&
          TransatlantiqueView(h, {
            props: { page: model.tab },
            onEmit: {
              RequestedNavigate: ({ page }) =>
                AppMessage.ClickedTab({ tab: parseHashToTab(page) }),
              RequestedBackHome: () =>
                AppMessage.ClickedTab({ tab: "dossiers" }),
              RequestedOpenSource: ({ sourceId }) =>
                AppMessage.OpenedSource({ sourceId })
            }
          }),

        // Page transversale Méthode
        model.pieceId === null &&
          model.tab === "methode" &&
          MethodeView(h, {
            onEmit: {
              RequestedOpenSource: ({ sourceId }) =>
                AppMessage.OpenedSource({ sourceId })
            }
          }),

        // Page transversale Index des sources
        model.pieceId === null &&
          model.tab === "sources" &&
          SourcesIndexView(h, {
            onEmit: {
              RequestedOpenSource: ({ sourceId }) =>
                AppMessage.OpenedSource({ sourceId }),
              RequestedOpenReader: ({ pieceId, page }) =>
                AppMessage.OpenedReader({ pieceId, page })
            }
          }),

        // Dossier 00 (Grande frise + 3 niveaux, 6 sections + 3 annexes)
        model.pieceId === null &&
          inD0 &&
          Dossier00View(h, {
            props: { page: model.tab },
            onEmit: {
              RequestedNavigate: ({ page }) =>
                AppMessage.ClickedTab({ tab: parseHashToTab(page) }),
              RequestedBackHome: () =>
                AppMessage.ClickedTab({ tab: "dossiers" }),
              RequestedOpenSource: ({ sourceId }) =>
                AppMessage.OpenedSource({ sourceId })
            }
          }),

        // Dossier 01 (Grande frise + 3 niveaux, 8 sections + 3 annexes)
        model.pieceId === null &&
          inD1 &&
          Dossier01View(h, {
            props: { page: model.tab },
            onEmit: {
              RequestedNavigate: ({ page }) =>
                AppMessage.ClickedTab({ tab: parseHashToTab(page) }),
              RequestedBackHome: () =>
                AppMessage.ClickedTab({ tab: "dossiers" }),
              RequestedOpenSource: ({ sourceId }) =>
                AppMessage.OpenedSource({ sourceId })
            }
          }),

        // Dossier 02 (Grande frise + 3 niveaux, 7 sections + 3 annexes)
        model.pieceId === null &&
          inD2 &&
          Dossier02View(h, {
            props: { page: model.tab },
            onEmit: {
              RequestedNavigate: ({ page }) =>
                AppMessage.ClickedTab({ tab: parseHashToTab(page) }),
              RequestedBackHome: () =>
                AppMessage.ClickedTab({ tab: "dossiers" }),
              RequestedOpenSource: ({ sourceId }) =>
                AppMessage.OpenedSource({ sourceId })
            }
          })
      ),

      h.footer.class("site-footer").children(
        h.div.class("wrap", "footer-inner").children(
          h.span.children("sycophante · Enquêtes sur pièces"),
          h.div.class("footer-links").children(
            h.button
              .class("footer-link-btn")
              .attrs({ type: "button" })
              .on("click", AppMessage.ClickedTab({ tab: "dossiers" }))
              .children("Accueil"),
            h.button
              .class("footer-link-btn")
              .attrs({ type: "button" })
              .on("click", AppMessage.ClickedTab({ tab: "methode" }))
              .children("Méthode"),
            h.button
              .class("footer-link-btn")
              .attrs({ type: "button" })
              .on("click", AppMessage.ClickedTab({ tab: "sources" }))
              .children("Index des sources")
          )
        )
      ),

      model.activeSourceId !== null &&
        SourceDrawer(h, {
          props: {
            sourceId: model.activeSourceId,
            contextLabel: drawerContextLabel
          },
          onEmit: {
            RequestedClose: () => AppMessage.ClosedSource(),
            RequestedSelect: ({ sourceId }) =>
              AppMessage.OpenedSource({ sourceId }),
            RequestedOpenReader: ({ pieceId, page }) =>
              AppMessage.OpenedReader({ pieceId, page }),
            RequestedNavigateSection: ({ sectionId }) =>
              AppMessage.ClickedTab({ tab: parseHashToTab(sectionId) })
          }
        })
    )
  }
})
