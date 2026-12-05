import { Command, Subscription, UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Effect, Schema } from "effect"
import { MODERN_SOURCES } from "../data/banqueDeFranceModern.ts"
import type { Dossier01PageId } from "../data/dossier01Content.ts"
import { Dossier01View } from "./Dossier01View.ts"
import { DossiersView } from "./DossiersView.ts"
import { MethodeView } from "./MethodeView.ts"
import { Modern1973View } from "./Modern1973View.ts"
import { ModernActorsCrisesView } from "./ModernActorsCrisesView.ts"
import { ModernCircuitView } from "./ModernCircuitView.ts"
import { ModernEuroView } from "./ModernEuroView.ts"
import { ModernSourcesView } from "./ModernSourcesView.ts"
import { ModernSyntheseView } from "./ModernSyntheseView.ts"
import { ModernThesesView } from "./ModernThesesView.ts"
import { PrologueView } from "./PrologueView.ts"
import { SourceDrawer } from "./SourceDrawer.ts"
import { SourcesIndexView } from "./SourcesIndexView.ts"

export const TabId = Schema.Literals([
  // Étage site transversal
  "dossiers",
  "methode",
  "sources",
  // Dossier 00 : 1716–1797 (réécriture prévue en PR 3)
  "p_prologue",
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
  // Dossier 02 : Banque de France, 1945–2025 (réécriture prévue en PR 3)
  "m_synthese",
  "m_circuit",
  "m_1973",
  "m_euro",
  "m_acteurs",
  "m_theses",
  "m_sources"
])
export type TabId = typeof TabId.Type

const isDossier01Tab = (tab: TabId): tab is Dossier01PageId =>
  tab.startsWith("d1_")
const isModernTab = (tab: TabId): boolean => tab.startsWith("m_")
const isPrologueTab = (tab: TabId): boolean => tab.startsWith("p_")
const isSiteTab = (tab: TabId): boolean =>
  tab === "dossiers" || tab === "methode" || tab === "sources"

const D1_SLUG_BY_TAB: Readonly<Record<Dossier01PageId, string>> = {
  d1_entree: "",
  d1_s1: "contrat-prive",
  d1_s2: "conteste",
  d1_s3: "caisse-vide",
  d1_s4: "tutelle",
  d1_s5: "monopole-national",
  d1_s6: "commune-redevance",
  d1_s7: "chiffre",
  d1_s8: "reforme",
  d1_a1: "a1",
  d1_a2: "a2",
  d1_a3: "a3"
}

export const parseHashToTab = (rawHash: string): TabId => {
  const clean = rawHash.replace(/^#/, "").toLowerCase().trim()
  if (
    clean === "" ||
    clean === "dossiers" ||
    clean === "index" ||
    clean === "bibliotheque"
  ) {
    return "dossiers"
  }
  if (clean === "methode" || clean === "méthode") return "methode"
  if (clean === "sources" || clean === "index-des-sources" || clean === "bordereau") {
    return "sources"
  }

  if (
    clean.startsWith("prologue") ||
    clean === "p_prologue" ||
    clean === "assignats"
  ) {
    return "p_prologue"
  }

  if (
    clean.startsWith("banque-de-france-1945-2025") ||
    clean.startsWith("m_")
  ) {
    const sub = clean
      .replace(/^banque-de-france-1945-2025\/?/, "")
      .replace(/^m_/, "")
    if (sub === "circuit" || sub === "1945" || sub === "tresor") return "m_circuit"
    if (sub === "1973" || sub === "beregovoy" || sub === "dette") return "m_1973"
    if (
      sub === "euro" ||
      sub === "maastricht" ||
      sub === "qe" ||
      sub === "pertes" ||
      sub === "1993"
    ) {
      return "m_euro"
    }
    if (
      sub === "acteurs" ||
      sub === "hommes" ||
      sub === "crises" ||
      sub === "grece" ||
      sub === "boe" ||
      sub === "fed"
    ) {
      return "m_acteurs"
    }
    if (sub === "theses" || sub === "ecoles" || sub === "dissection") return "m_theses"
    if (sub === "sources" || sub === "bordereau") return "m_sources"
    return "m_synthese"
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

  // Routes propres et compatibilité des anciens hashes Dossier 01
  const h = clean.replace(/^banque-de-france-1796-1945\/?/, "")
  if (h === "" || h === "entree" || h === "synthese") return "d1_entree"
  if (h === "contrat-prive" || h === "principe" || h === "1800") return "d1_s1"
  if (h === "conteste" || h === "dissection") return "d1_s2"
  if (h === "caisse-vide" || h === "1805" || h === "police") return "d1_s3"
  if (h === "tutelle" || h === "1806" || h === "chiffres") return "d1_s4"
  if (h === "monopole-national" || h === "1848" || h === "siecle19") return "d1_s5"
  if (h === "commune-redevance" || h === "commune" || h === "1871") return "d1_s6"
  if (h === "chiffre" || h === "1925") return "d1_s7"
  if (h === "reforme" || h === "1936" || h === "pole2") return "d1_s8"
  if (h === "a1" || h === "recits" || h === "confrontation") return "d1_a1"
  if (h === "a2" || h === "inventaire" || h === "sources") return "d1_a2"
  if (h === "a3" || h === "archives" || h === "capital") return "d1_a3"
  return "d1_entree"
}

const tabToHash = (tab: TabId): string => {
  if (tab === "dossiers") return "#dossiers"
  if (tab === "methode") return "#methode"
  if (tab === "sources") return "#sources"
  if (isPrologueTab(tab)) return "#prologue-1716-1797"
  if (isModernTab(tab)) {
    return `#banque-de-france-1945-2025/${tab.replace(/^m_/, "")}`
  }
  if (isDossier01Tab(tab)) {
    const sub = D1_SLUG_BY_TAB[tab]
    return sub === ""
      ? "#banque-de-france-1796-1945"
      : `#banque-de-france-1796-1945/${sub}`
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

interface LegacyTabItem {
  readonly id: TabId
  readonly label: string
  readonly shortLabel: string
}

const TABS_BDF2: ReadonlyArray<LegacyTabItem> = [
  { id: "m_synthese", label: "Synthèse", shortLabel: "Synthèse" },
  { id: "m_circuit", label: "Circuit 1945–73", shortLabel: "Circuit" },
  { id: "m_1973", label: "1973 et Bérégovoy", shortLabel: "1973–90" },
  { id: "m_euro", label: "Euro, QE et pertes", shortLabel: "Euro/QE" },
  { id: "m_acteurs", label: "Hommes et crises", shortLabel: "Crises" },
  { id: "m_theses", label: "Les thèses", shortLabel: "Thèses" },
  { id: "m_sources", label: `Sources (${MODERN_SOURCES.length})`, shortLabel: "Sources" }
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
    const inD1 = isDossier01Tab(model.tab)
    const inModern = isModernTab(model.tab)
    const inPrologue = isPrologueTab(model.tab)
    const inAnyDossier = !isSiteTab(model.tab)

    const activeDossierTitle = inPrologue
      ? "Law, Escompte et Assignats, 1716–1797"
      : inModern
        ? "Banque de France, 1945–2025"
        : "Banque de France, 1796–1945"

    const activeDossierHome: TabId = inPrologue
      ? "p_prologue"
      : inModern
        ? "m_synthese"
        : "d1_entree"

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
                  .class("site-nav-link", model.tab === "methode" && "is-active")
                  .attrs({ type: "button" })
                  .on("click", AppMessage.ClickedTab({ tab: "methode" }))
                  .children("Méthode"),
                h.button
                  .class("site-nav-link", model.tab === "sources" && "is-active")
                  .attrs({ type: "button" })
                  .on("click", AppMessage.ClickedTab({ tab: "sources" }))
                  .children("Index des sources")
              )
          ),
          // Sous-barre provisoire pour le Dossier 02 (en attendant sa refonte en PR 3)
          inModern &&
            h.div.class("legacy-subbar").children(
              h.div
                .class("wrap", "nav-tabs")
                .attrs({ role: "tablist" })
                .children(
                  ...TABS_BDF2.map((t) => {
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
                )
            )
        ),

      h.main.attrs({ id: "contenu" }).children(
        // Accueil
        model.tab === "dossiers" &&
          DossiersView(h, {
            onEmit: {
              RequestedOpenDossier: ({ dossierId }) =>
                AppMessage.ClickedTab({
                  tab:
                    dossierId === "prologue-1716-1797"
                      ? "p_prologue"
                      : dossierId === "banque-de-france-1945-2025"
                        ? "m_synthese"
                        : "d1_entree"
                })
            }
          }),

        // Page transversale Méthode
        model.tab === "methode" &&
          MethodeView(h, {
            onEmit: {
              RequestedOpenSource: ({ sourceId }) =>
                AppMessage.OpenedSource({ sourceId })
            }
          }),

        // Page transversale Index des sources
        model.tab === "sources" &&
          SourcesIndexView(h, {
            onEmit: {
              RequestedOpenSource: ({ sourceId }) =>
                AppMessage.OpenedSource({ sourceId })
            }
          }),

        // Dossier 01 (gabarit commun Annales, 8 sections + 3 annexes)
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

        // Dossier 00 (conservé fonctionnel avant PR 3)
        model.tab === "p_prologue" &&
          PrologueView(h, {
            onEmit: {
              RequestedOpenSource: ({ sourceId }) =>
                AppMessage.OpenedSource({ sourceId })
            }
          }),

        // Dossier 02 (conservé fonctionnel avant PR 3)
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

        // Pagination provisoire uniquement pour Dossier 00 et Dossier 02
        (inPrologue || inModern) &&
          (() => {
            const legacyTabs: ReadonlyArray<LegacyTabItem> = inPrologue
              ? [{ id: "p_prologue", label: "Law, Escompte et Assignats", shortLabel: "1716–97" }]
              : TABS_BDF2
            const idx = legacyTabs.findIndex((t) => t.id === model.tab)
            const prev = idx > 0 ? legacyTabs[idx - 1] : undefined
            const next =
              idx >= 0 && idx < legacyTabs.length - 1
                ? legacyTabs[idx + 1]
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
                        h.span.class("pager-dir").children("Précédent"),
                        h.span.class("pager-title").children(prev.label)
                      )
                  : h.button
                      .class("pager-btn", "pager-prev")
                      .attrs({ type: "button" })
                      .on("click", AppMessage.ClickedTab({ tab: "dossiers" }))
                      .children(
                        h.span.class("pager-dir").children("Accueil"),
                        h.span.class("pager-title").children("Tous les dossiers")
                      ),
                next !== undefined
                  ? h.button
                      .class("pager-btn", "pager-next")
                      .attrs({ type: "button" })
                      .on("click", AppMessage.ClickedTab({ tab: next.id }))
                      .children(
                        h.span.class("pager-dir").children("Suivant"),
                        h.span.class("pager-title").children(next.label)
                      )
                  : h.button
                      .class("pager-btn", "pager-next")
                      .attrs({ type: "button" })
                      .on("click", AppMessage.ClickedTab({ tab: "dossiers" }))
                      .children(
                        h.span.class("pager-dir").children("Retour"),
                        h.span.class("pager-title").children("Tous les dossiers")
                      )
              )
          })()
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
