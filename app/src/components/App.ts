import { Command, Subscription, UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Effect, Schema } from "effect"
import { SOURCES } from "../data/banqueDeFrance.ts"
import { MODERN_SOURCES } from "../data/banqueDeFranceModern.ts"
import { CapitalPoliceView } from "./CapitalPoliceView.ts"
import { Century19View } from "./Century19View.ts"
import { DissectionView } from "./DissectionView.ts"
import { DossiersView } from "./DossiersView.ts"
import { Modern1973View } from "./Modern1973View.ts"
import { ModernActorsCrisesView } from "./ModernActorsCrisesView.ts"
import { ModernCircuitView } from "./ModernCircuitView.ts"
import { ModernEuroView } from "./ModernEuroView.ts"
import { ModernSourcesView } from "./ModernSourcesView.ts"
import { ModernSyntheseView } from "./ModernSyntheseView.ts"
import { ModernThesesView } from "./ModernThesesView.ts"
import { MoulinView } from "./MoulinView.ts"
import { Pole2View } from "./Pole2View.ts"
import { PoliceView } from "./PoliceView.ts"
import { PrincipeView } from "./PrincipeView.ts"
import { PrologueView } from "./PrologueView.ts"
import { SemanticExplorerView } from "./SemanticExplorerView.ts"
import { SeriesView } from "./SeriesView.ts"
import { SourceDrawer } from "./SourceDrawer.ts"
import { SourcesView } from "./SourcesView.ts"
import { SynarchieView } from "./SynarchieView.ts"
import { SyntheseView } from "./SyntheseView.ts"

export const TabId = Schema.Literals([
  "dossiers",
  "explorateur",
  // Dossier 00 : Prologue 1716–1797
  "p_prologue",
  // Dossier 01 : Banque de France 1796–1945
  "synthese",
  "principe",
  "chiffres",
  "capital",
  "police",
  "siecle19",
  "pole2",
  "dissection",
  "sources",
  // Dossier 02 : Banque de France 1945–2025
  "m_synthese",
  "m_circuit",
  "m_1973",
  "m_euro",
  "m_acteurs",
  "m_theses",
  "m_sources",
  // Dossier 03 : La synarchie 1880–2025
  "x_synarchie",
  // Dossier 05 : Le mystère Moulin 1942–2026
  "x_moulin"
])
export type TabId = typeof TabId.Type

const isModernTab = (tab: TabId): boolean => tab.startsWith("m_")
const isPrologueTab = (tab: TabId): boolean => tab.startsWith("p_")
const isSynarchieTab = (tab: TabId): boolean => tab === "x_synarchie"
const isMoulinTab = (tab: TabId): boolean => tab === "x_moulin"
const isExplorerTab = (tab: TabId): boolean => tab === "explorateur"

export const parseHashToTab = (rawHash: string): TabId => {
  const clean = rawHash.replace(/^#/, "").toLowerCase().trim()
  if (clean === "" || clean === "dossiers" || clean === "index" || clean === "bibliotheque") {
    return "dossiers"
  }
  if (clean === "explorateur" || clean === "recherche" || clean === "semantique" || clean === "graphe") {
    return "explorateur"
  }
  if (clean.startsWith("prologue") || clean === "p_prologue" || clean === "assignats") {
    return "p_prologue"
  }
  if (clean === "synarchie" || clean === "x_synarchie" || clean === "la-synarchie" || clean.startsWith("synarchie/")) {
    return "x_synarchie"
  }
  if (clean === "mystere-moulin" || clean === "moulin" || clean === "x_moulin" || clean.startsWith("mystere-moulin/")) {
    return "x_moulin"
  }
  if (clean.startsWith("banque-de-france-1945-2025") || clean.startsWith("m_")) {
    const sub = clean.replace(/^banque-de-france-1945-2025\/?/, "").replace(/^m_/, "")
    if (sub === "circuit" || sub === "1945" || sub === "tresor") return "m_circuit"
    if (sub === "1973" || sub === "beregovoy" || sub === "dette") return "m_1973"
    if (sub === "euro" || sub === "maastricht" || sub === "qe" || sub === "pertes" || sub === "1993") {
      return "m_euro"
    }
    if (sub === "acteurs" || sub === "hommes" || sub === "crises" || sub === "grece" || sub === "boe" || sub === "fed") {
      return "m_acteurs"
    }
    if (sub === "theses" || sub === "ecoles" || sub === "dissection") return "m_theses"
    if (sub === "sources" || sub === "bordereau") return "m_sources"
    return "m_synthese"
  }

  const h = clean.replace(/^banque-de-france-1796-1945\/?/, "")
  if (h === "principe" || h === "law" || h === "monopole" || h === "levier") return "principe"
  if (h === "chiffres" || h === "series" || h === "actionnaires") return "chiffres"
  if (h === "capital" || h === "fondateurs" || h === "intrigues") return "capital"
  if (h === "police" || h === "fouche" || h === "coulisses") return "police"
  if (h === "siecle19" || h === "1815" || h === "1848" || h === "commune" || h === "1871") return "siecle19"
  if (h === "pole2" || h === "1924" || h === "1936" || h === "lacroix-riz") return "pole2"
  if (h === "dissection" || h === "confrontation") return "dissection"
  if (h === "sources" || h === "bordereau" || h === "archives") return "sources"
  return "synthese"
}

const SyncHash = Command.make(
  "SyncHash",
  { args: { tab: TabId, scrollTop: Schema.Boolean } },
  ({ tab, scrollTop }) =>
    Effect.sync(() => {
      if (typeof window === "undefined") return
      const target =
        tab === "dossiers"
          ? "#dossiers"
          : isExplorerTab(tab)
            ? "#explorateur"
            : isPrologueTab(tab)
            ? "#prologue-1716-1797"
            : isMoulinTab(tab)
              ? "#mystere-moulin"
              : isSynarchieTab(tab)
                ? "#synarchie"
                : isModernTab(tab)
                ? `#banque-de-france-1945-2025/${tab.replace(/^m_/, "")}`
                : `#banque-de-france-1796-1945/${tab}`
      if (window.location.hash !== target) {
        window.history.replaceState(null, "", target)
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

export const AppMessage = UiSchema.TaggedEnum({
  ClickedTab: { tab: TabId },
  ChangedHash: { tab: TabId },
  OpenedSource: { sourceId: Schema.String },
  ClosedSource: {}
})

const AppDef = Html.component({
  name: "App",
  props: Schema.Struct({
    initialTab: TabId
  }),
  model: Schema.Struct({
    tab: TabId,
    activeSourceId: Schema.NullOr(Schema.String)
  }),
  message: AppMessage
})

interface TabItem {
  readonly id: TabId
  readonly label: string
  readonly shortLabel: string
}

const TABS_BDF1: ReadonlyArray<TabItem> = [
  { id: "synthese", label: "L'affaire", shortLabel: "Affaire" },
  { id: "principe", label: "Le mécanisme", shortLabel: "Mécanisme" },
  { id: "chiffres", label: "1800–1815", shortLabel: "1800–15" },
  { id: "capital", label: "Les hommes", shortLabel: "Hommes" },
  { id: "police", label: "La police", shortLabel: "Police" },
  { id: "siecle19", label: "1815–1914", shortLabel: "1815–14" },
  { id: "pole2", label: "1911–1936", shortLabel: "1911–36" },
  { id: "dissection", label: "Les thèses", shortLabel: "Thèses" },
  { id: "sources", label: `Sources (${SOURCES.length})`, shortLabel: "Sources" }
]

const TABS_BDF2: ReadonlyArray<TabItem> = [
  { id: "m_synthese", label: "L'affaire", shortLabel: "Affaire" },
  { id: "m_circuit", label: "Circuit 1945–73", shortLabel: "Circuit" },
  { id: "m_1973", label: "1973 & Bérégovoy", shortLabel: "1973–90" },
  { id: "m_euro", label: "Euro, QE & Pertes", shortLabel: "Euro/QE" },
  { id: "m_acteurs", label: "Hommes & Crises", shortLabel: "Crises" },
  { id: "m_theses", label: "Les thèses", shortLabel: "Thèses" },
  { id: "m_sources", label: `Sources (${MODERN_SOURCES.length})`, shortLabel: "Sources" }
]

const TABS_SYNARCHIE: ReadonlyArray<TabItem> = [
  { id: "x_synarchie", label: "La synarchie (1880–2025)", shortLabel: "Synarchie" }
]

const TABS_MOULIN: ReadonlyArray<TabItem> = [
  { id: "x_moulin", label: "Le mystère Moulin (1942–2026)", shortLabel: "Moulin" }
]

export const App = AppDef.make({
  init: ($) => ({
    tab: $.props.initialTab,
    activeSourceId: null
  }),
  update: {
    ClickedTab: ($, { tab }) =>
      $.evolve({ tab }).run(
        SyncHash.make({ tab, scrollTop: true }).pipe(Command.asNoop)
      ),
    ChangedHash: ($, { tab }) =>
      tab === $.model.tab ? $.model : $.evolve({ tab }),
    OpenedSource: ($, { sourceId }) =>
      $.evolve({ activeSourceId: sourceId }).run(
        LockBodyScroll.make({ locked: true }).pipe(Command.asNoop)
      ),
    ClosedSource: ($) =>
      $.evolve({ activeSourceId: null }).run(
        LockBodyScroll.make({ locked: false }).pipe(Command.asNoop)
      )
  },
  subscriptions: () => [
    Subscription.direct<undefined, typeof AppMessage.Type>(
      "HashAndEsc",
      undefined,
      undefined,
      (_ctx, controls) => {
        if (typeof window === "undefined") return () => {}
        const onHash = () => {
          controls.emit(
            AppMessage.ChangedHash({ tab: parseHashToTab(window.location.hash) })
          )
        }
        const onKey = (ev: KeyboardEvent) => {
          if (ev.key === "Escape") {
            controls.emit(AppMessage.ClosedSource())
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
    const inModern = isModernTab(model.tab)
    const inPrologue = isPrologueTab(model.tab)
    const inSynarchie = isSynarchieTab(model.tab)
    const inMoulin = isMoulinTab(model.tab)
    const inExplorer = isExplorerTab(model.tab)
    const resolveDossierTab = (dossierId: string): TabId => {
      if (dossierId === "explorateur") return "explorateur"
      if (dossierId === "prologue-1716-1797" || dossierId === "00-law-caisse-escompte-assignats-1716-1797") {
        return "p_prologue"
      }
      if (dossierId === "banque-de-france-1945-2025" || dossierId === "02-banque-de-france-1945-2025") {
        return "m_synthese"
      }
      if (dossierId === "synarchie" || dossierId === "03-synarchie") return "x_synarchie"
      if (dossierId === "mystere-moulin" || dossierId === "05-mystere-moulin") return "x_moulin"
      return "synthese"
    }
    const activeTabs: ReadonlyArray<TabItem> = inExplorer
      ? [{ id: "explorateur", label: "Explorateur sémantique (CUE + Datalog)", shortLabel: "Explorateur" }]
      : inPrologue
        ? [{ id: "p_prologue", label: "Law, Caisse & Assignats (1716–1797)", shortLabel: "1716–97" }]
        : inModern
          ? TABS_BDF2
          : inMoulin
            ? TABS_MOULIN
            : inSynarchie
              ? TABS_SYNARCHIE
              : TABS_BDF1
    const activeDossierTitle = inExplorer
      ? "Explorateur sémantique"
      : inPrologue
        ? "Law & Assignats 1716–1797"
        : inModern
          ? "Banque de France 1945–2025"
          : inMoulin
            ? "Le mystère Moulin (1942–2026)"
            : inSynarchie
              ? "La synarchie (1880–2025)"
              : "Banque de France 1796–1945"
    const activeDossierHome: TabId = inExplorer
      ? "explorateur"
      : inPrologue
        ? "p_prologue"
        : inModern
          ? "m_synthese"
          : inMoulin
            ? "x_moulin"
            : inSynarchie
              ? "x_synarchie"
              : "synthese"
    const activeDossierCode = inExplorer
      ? "Graphe sémantique"
      : inPrologue
        ? "Dossier 00"
        : inModern
          ? "Dossier 02"
          : inMoulin
            ? "Dossier 05"
            : inSynarchie
              ? "Dossier 03"
              : "Dossier 01"

    return h.div.class("app-shell").children(
      h.nav
        .class("topbar")
        .attrs({ "aria-label": "Navigation principale" })
        .children(
          h.div.class("topbar-inner").children(
            h.div.class("brand-group").children(
              h.button
                .class("brand")
                .attrs({ type: "button", title: "Tous les dossiers de sycophante" })
                .on("click", AppMessage.ClickedTab({ tab: "dossiers" }))
                .children(
                  h.span.class("brand-greek").children("συκοφάντης"),
                  h.span.class("brand-name").children("sycophante")
                ),
              model.tab !== "dossiers" && h.span.class("brand-sep").children("/"),
              model.tab !== "dossiers" &&
                h.button
                  .class("dossier-crumb", "is-active")
                  .attrs({ type: "button" })
                  .on("click", AppMessage.ClickedTab({ tab: activeDossierHome }))
                  .children(activeDossierTitle)
            ),
            h.div
              .class("nav-tabs")
              .attrs({ role: "tablist" })
              .children(
                ...(model.tab !== "dossiers"
                  ? activeTabs.map((t) => {
                      const active = model.tab === t.id
                      return h.button
                        .class("nav-tab", active && "is-active")
                        .attrs({
                          type: "button",
                          role: "tab",
                          "aria-selected": active ? "true" : "false"
                        })
                        .on("click", AppMessage.ClickedTab({ tab: t.id }))
                        .children(
                          h.span.class("nav-tab-full").children(t.label),
                          h.span.class("nav-tab-short").children(t.shortLabel)
                        )
                    })
                  : []),
                !inExplorer &&
                  h.button
                    .class("nav-tab")
                    .attrs({
                      type: "button",
                      title: "Recherche sémantique par personnage, date, relation et rectification #Sourced"
                    })
                    .on("click", AppMessage.ClickedTab({ tab: "explorateur" }))
                    .children(
                      h.span.class("nav-tab-full").children("Explorateur sémantique"),
                      h.span.class("nav-tab-short").children("Explorateur")
                    )
              )
          )
        ),
      h.main.attrs({ id: "contenu" }).children(
        model.tab === "dossiers" &&
          DossiersView(h, {
            onEmit: {
              RequestedOpenDossier: ({ dossierId }) =>
                AppMessage.ClickedTab({ tab: resolveDossierTab(dossierId) })
            }
          }),

        model.tab === "explorateur" &&
          SemanticExplorerView(h, {
            onEmit: {
              RequestedOpenSource: ({ sourceId }) =>
                AppMessage.OpenedSource({ sourceId }),
              RequestedOpenDossier: ({ dossierId }) =>
                AppMessage.ClickedTab({ tab: resolveDossierTab(dossierId) })
            }
          }),

        // Vue Dossier 00 (Prologue 1716–1797)
        model.tab === "p_prologue" &&
          PrologueView(h, {
            onEmit: {
              RequestedOpenSource: ({ sourceId }) =>
                AppMessage.OpenedSource({ sourceId })
            }
          }),

        // Vue Dossier 03 (La synarchie 1880–2025)
        model.tab === "x_synarchie" &&
          SynarchieView(h, {
            onEmit: {
              RequestedOpenSource: ({ sourceId }) =>
                AppMessage.OpenedSource({ sourceId })
            }
          }),

        // Vue Dossier 05 (Le mystère Moulin 1942–2026)
        model.tab === "x_moulin" &&
          MoulinView(h, {
            onEmit: {
              RequestedOpenSource: ({ sourceId }) =>
                AppMessage.OpenedSource({ sourceId })
            }
          }),

        // Vues Dossier 01 (1796–1945)
        model.tab === "synthese" &&
          SyntheseView(h, {
            onEmit: {
              RequestedOpenSource: ({ sourceId }) =>
                AppMessage.OpenedSource({ sourceId }),
              RequestedJumpTab: ({ tab }) =>
                AppMessage.ClickedTab({ tab: parseHashToTab(tab) })
            }
          }),
        model.tab === "principe" &&
          PrincipeView(h, {
            onEmit: {
              RequestedOpenSource: ({ sourceId }) =>
                AppMessage.OpenedSource({ sourceId })
            }
          }),
        model.tab === "chiffres" &&
          SeriesView(h, {
            onEmit: {
              RequestedOpenSource: ({ sourceId }) =>
                AppMessage.OpenedSource({ sourceId })
            }
          }),
        model.tab === "capital" &&
          CapitalPoliceView(h, {
            onEmit: {
              RequestedOpenSource: ({ sourceId }) =>
                AppMessage.OpenedSource({ sourceId })
            }
          }),
        model.tab === "police" &&
          PoliceView(h, {
            onEmit: {
              RequestedOpenSource: ({ sourceId }) =>
                AppMessage.OpenedSource({ sourceId })
            }
          }),
        model.tab === "siecle19" &&
          Century19View(h, {
            onEmit: {
              RequestedOpenSource: ({ sourceId }) =>
                AppMessage.OpenedSource({ sourceId })
            }
          }),
        model.tab === "pole2" &&
          Pole2View(h, {
            onEmit: {
              RequestedOpenSource: ({ sourceId }) =>
                AppMessage.OpenedSource({ sourceId })
            }
          }),
        model.tab === "dissection" &&
          DissectionView(h, {
            onEmit: {
              RequestedOpenSource: ({ sourceId }) =>
                AppMessage.OpenedSource({ sourceId })
            }
          }),
        model.tab === "sources" &&
          SourcesView(h, {
            onEmit: {
              RequestedOpenSource: ({ sourceId }) =>
                AppMessage.OpenedSource({ sourceId })
            }
          }),

        // Vues Dossier 02 (1945–2025)
        model.tab === "m_synthese" &&
          ModernSyntheseView(h, {
            onEmit: {
              RequestedOpenSource: ({ sourceId }) =>
                AppMessage.OpenedSource({ sourceId }),
              RequestedJumpTab: ({ tab }) =>
                AppMessage.ClickedTab({ tab: parseHashToTab(tab) })
            }
          }),
        model.tab === "m_circuit" &&
          ModernCircuitView(h, {
            onEmit: {
              RequestedOpenSource: ({ sourceId }) =>
                AppMessage.OpenedSource({ sourceId })
            }
          }),
        model.tab === "m_1973" &&
          Modern1973View(h, {
            onEmit: {
              RequestedOpenSource: ({ sourceId }) =>
                AppMessage.OpenedSource({ sourceId })
            }
          }),
        model.tab === "m_euro" &&
          ModernEuroView(h, {
            onEmit: {
              RequestedOpenSource: ({ sourceId }) =>
                AppMessage.OpenedSource({ sourceId })
            }
          }),
        model.tab === "m_acteurs" &&
          ModernActorsCrisesView(h, {
            onEmit: {
              RequestedOpenSource: ({ sourceId }) =>
                AppMessage.OpenedSource({ sourceId })
            }
          }),
        model.tab === "m_theses" &&
          ModernThesesView(h, {
            onEmit: {
              RequestedOpenSource: ({ sourceId }) =>
                AppMessage.OpenedSource({ sourceId })
            }
          }),
        model.tab === "m_sources" &&
          ModernSourcesView(h, {
            onEmit: {
              RequestedOpenSource: ({ sourceId }) =>
                AppMessage.OpenedSource({ sourceId })
            }
          }),

        model.tab !== "dossiers" &&
          (() => {
            const idx = activeTabs.findIndex((t) => t.id === model.tab)
            const prev = idx > 0 ? activeTabs[idx - 1] : undefined
            const next =
              idx >= 0 && idx < activeTabs.length - 1
                ? activeTabs[idx + 1]
                : undefined
            return h.nav
              .class("wrap", "chapter-pager")
              .attrs({ "aria-label": "Continuer la lecture" })
              .children(
                prev !== undefined
                  ? h.button
                      .class("pager-btn", "pager-prev")
                      .attrs({ type: "button" })
                      .on("click", AppMessage.ClickedTab({ tab: prev.id }))
                      .children(
                        h.span.class("pager-dir").children("← Chapitre précédent"),
                        h.span.class("pager-title").children(prev.label)
                      )
                  : h.button
                      .class("pager-btn", "pager-prev")
                      .attrs({ type: "button" })
                      .on("click", AppMessage.ClickedTab({ tab: "dossiers" }))
                      .children(
                        h.span.class("pager-dir").children("← Bibliothèque"),
                        h.span.class("pager-title").children("Tous les dossiers")
                      ),
                next !== undefined
                  ? h.button
                      .class("pager-btn", "pager-next")
                      .attrs({ type: "button" })
                      .on("click", AppMessage.ClickedTab({ tab: next.id }))
                      .children(
                        h.span.class("pager-dir").children("Chapitre suivant →"),
                        h.span.class("pager-title").children(next.label)
                      )
                  : h.button
                      .class("pager-btn", "pager-next")
                      .attrs({ type: "button" })
                      .on("click", AppMessage.ClickedTab({ tab: "dossiers" }))
                      .children(
                        h.span.class("pager-dir").children(`Fin du ${activeDossierCode.toLowerCase()} →`),
                        h.span.class("pager-title").children("Retour aux dossiers")
                      )
              )
          })()
      ),
      h.footer.class("site-footer").children(
        h.div.class("wrap", "footer-inner").children(
          h.span.children(
            model.tab === "dossiers"
              ? "sycophante (συκοφάντης) · Bibliothèque d'enquêtes sur pièces · Aucune cote sans source qui l'atteste."
              : `sycophante (συκοφάντης) · ${activeDossierCode} : ${activeDossierTitle} · Aucune cote sans source qui l'atteste.`
          ),
          h.button
            .class("footer-link-btn")
            .attrs({ type: "button" })
            .on("click", AppMessage.ClickedTab({ tab: "dossiers" }))
            .children("Bibliothèque des dossiers")
        )
      ),
      model.activeSourceId !== null &&
        SourceDrawer(h, {
          props: { sourceId: model.activeSourceId },
          onEmit: {
            RequestedClose: () => AppMessage.ClosedSource(),
            RequestedSelect: ({ sourceId }) =>
              AppMessage.OpenedSource({ sourceId })
          }
        })
    )
  }
})
