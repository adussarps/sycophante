import { Command, Subscription, UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Effect, Schema } from "effect"
import { SOURCES } from "../data/banqueDeFrance.ts"
import { CapitalPoliceView } from "./CapitalPoliceView.ts"
import { Century19View } from "./Century19View.ts"
import { DissectionView } from "./DissectionView.ts"
import { DossiersView } from "./DossiersView.ts"
import { Pole2View } from "./Pole2View.ts"
import { PoliceView } from "./PoliceView.ts"
import { PrincipeView } from "./PrincipeView.ts"
import { SeriesView } from "./SeriesView.ts"
import { SourceDrawer } from "./SourceDrawer.ts"
import { SourcesView } from "./SourcesView.ts"
import { SyntheseView } from "./SyntheseView.ts"

export const TabId = Schema.Literals([
  "dossiers",
  "synthese",
  "principe",
  "chiffres",
  "capital",
  "police",
  "siecle19",
  "pole2",
  "dissection",
  "sources"
])
export type TabId = typeof TabId.Type

export const parseHashToTab = (rawHash: string): TabId => {
  const h = rawHash.replace(/^#/, "").replace(/^banque-de-france-1796-1945\/?/, "").toLowerCase().trim()
  if (h === "dossiers" || h === "index" || h === "bibliotheque") return "dossiers"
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

const TABS: ReadonlyArray<{
  readonly id: TabId
  readonly label: string
  readonly shortLabel: string
}> = [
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
  view: (h, model) =>
    h.div.class("app-shell").children(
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
              h.span.class("brand-sep").children("/"),
              h.button
                .class("dossier-crumb", model.tab !== "dossiers" && "is-active")
                .attrs({ type: "button" })
                .on("click", AppMessage.ClickedTab({ tab: "synthese" }))
                .children("Banque de France 1796–1945")
            ),
            model.tab !== "dossiers" &&
              h.div
                .class("nav-tabs")
                .attrs({ role: "tablist" })
                .children(
                  ...TABS.map((t) => {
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
        model.tab === "dossiers" &&
          DossiersView(h, {
            onEmit: {
              RequestedOpenDossier: () =>
                AppMessage.ClickedTab({ tab: "synthese" })
            }
          }),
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
        model.tab !== "dossiers" &&
          (() => {
            const idx = TABS.findIndex((t) => t.id === model.tab)
            const prev = idx > 0 ? TABS[idx - 1] : undefined
            const next = idx >= 0 && idx < TABS.length - 1 ? TABS[idx + 1] : undefined
            return h.nav.class("wrap", "chapter-pager").attrs({ "aria-label": "Continuer la lecture" }).children(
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
                      h.span.class("pager-dir").children("Fin du dossier 01 →"),
                      h.span.class("pager-title").children("Retour aux dossiers")
                    )
            )
          })()
      ),
      h.footer.class("site-footer").children(
        h.div.class("wrap", "footer-inner").children(
          h.span.children(
            "sycophante (συκοφάντης) · Dossier 01 : Banque de France (1796–1945) · Aucune cote sans source qui l'atteste."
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
})
