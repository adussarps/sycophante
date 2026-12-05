import { Command, Subscription, UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Effect, Schema } from "effect"
import type { Dossier00PageId } from "../data/dossier00Content.ts"
import type { Dossier01PageId } from "../data/dossier01Content.ts"
import type { Dossier02PageId } from "../data/dossier02Content.ts"
import { Dossier00View } from "./Dossier00View.ts"
import { Dossier01View } from "./Dossier01View.ts"
import { Dossier02View } from "./Dossier02View.ts"
import { DossiersView } from "./DossiersView.ts"
import { MethodeView } from "./MethodeView.ts"
import { SourceDrawer } from "./SourceDrawer.ts"
import { SourcesIndexView } from "./SourcesIndexView.ts"
import { buildPieceHash } from "../framework/supportBadge.ts"
import { PieceReaderView } from "../views/PieceReaderView.ts"

export const TabId = Schema.Literals([
  // Étage site transversal
  "dossiers",
  "methode",
  "sources",
  // Dossier 00 : Law, Escompte et Assignats, 1716–1797 (6 sections + 3 annexes)
  "d0_entree",
  "d0_s1",
  "d0_s2",
  "d0_s3",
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
const isSiteTab = (tab: TabId): boolean =>
  tab === "dossiers" || tab === "methode" || tab === "sources"

const D0_SLUG_BY_TAB: Readonly<Record<Dossier00PageId, string>> = {
  d0_entree: "",
  d0_s1: "deux-banques",
  d0_s2: "conteste",
  d0_s3: "plancher",
  d0_s4: "saignee",
  d0_s5: "assignats",
  d0_s6: "londres",
  d0_a1: "a1",
  d0_a2: "a2",
  d0_a3: "a3"
}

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

const D2_SLUG_BY_TAB: Readonly<Record<Dossier02PageId, string>> = {
  d2_entree: "",
  d2_s1: "circuit",
  d2_s2: "conteste",
  d2_s3: "contrainte-exterieure",
  d2_s4: "mythe-1973",
  d2_s5: "mise-en-marche",
  d2_s6: "censure",
  d2_s7: "bilan-central",
  d2_a1: "a1",
  d2_a2: "a2",
  d2_a3: "a3"
}

export interface PieceRoute {
  readonly pieceId: string
  readonly page: number | null
}

export const parseHashToPieceRoute = (rawHash: string): PieceRoute | null => {
  const clean = rawHash.replace(/^#/, "").trim()
  const match = clean.match(/^piece\/([A-Za-z0-9_-]+)(?:\/p\/(\d+))?$/i)
  if (!match) return null
  const pieceId = match[1]!.toUpperCase()
  const page = match[2] ? Number.parseInt(match[2], 10) : null
  return {
    pieceId,
    page: page !== null && Number.isFinite(page) && page > 0 ? page : null
  }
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

  // Identifiants internes directs Dossier 00
  if (clean === "d0_entree") return "d0_entree"
  if (clean === "d0_s1") return "d0_s1"
  if (clean === "d0_s2") return "d0_s2"
  if (clean === "d0_s3") return "d0_s3"
  if (clean === "d0_s4") return "d0_s4"
  if (clean === "d0_s5") return "d0_s5"
  if (clean === "d0_s6") return "d0_s6"
  if (clean === "d0_a1") return "d0_a1"
  if (clean === "d0_a2") return "d0_a2"
  if (clean === "d0_a3") return "d0_a3"

  // Routes propres et redirections d'anciens liens pour le Dossier 00
  if (
    clean.startsWith("law-escompte-assignats-1716-1797") ||
    clean.startsWith("prologue") ||
    clean === "p_prologue" ||
    clean === "assignats"
  ) {
    const sub = clean
      .replace(/^law-escompte-assignats-1716-1797\/?/, "")
      .replace(/^prologue-1716-1797\/?/, "")
      .replace(/^prologue\/?/, "")
    if (sub === "" || sub === "entree" || sub === "p_prologue") return "d0_entree"
    if (sub === "deux-banques" || sub === "banques") return "d0_s1"
    if (sub === "conteste") return "d0_s2"
    if (sub === "plancher" || sub === "law") return "d0_s3"
    if (sub === "saignee" || sub === "escompte") return "d0_s4"
    if (sub === "assignats") return "d0_s5"
    if (sub === "londres" || sub === "boe") return "d0_s6"
    if (sub === "a1") return "d0_a1"
    if (sub === "a2") return "d0_a2"
    if (sub === "a3" || sub === "biens-nationaux") return "d0_a3"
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

  // Routes propres et compatibilité des anciens hashes Dossier 02
  if (
    clean.startsWith("banque-de-france-1945-2025") ||
    clean.startsWith("m_")
  ) {
    const sub = clean
      .replace(/^banque-de-france-1945-2025\/?/, "")
      .replace(/^m_/, "")
    if (sub === "" || sub === "entree" || sub === "synthese") return "d2_entree"
    if (sub === "circuit" || sub === "1945" || sub === "tresor") return "d2_s1"
    if (sub === "conteste") return "d2_s2"
    if (sub === "contrainte-exterieure" || sub === "devaluations" || sub === "1983") {
      return "d2_s3"
    }
    if (sub === "mythe-1973" || sub === "1973") return "d2_s4"
    if (sub === "mise-en-marche" || sub === "beregovoy" || sub === "dette") {
      return "d2_s5"
    }
    if (sub === "censure" || sub === "1993" || sub === "maastricht") {
      return "d2_s6"
    }
    if (sub === "bilan-central" || sub === "euro" || sub === "qe" || sub === "pertes") {
      return "d2_s7"
    }
    if (sub === "a1" || sub === "theses" || sub === "ecoles" || sub === "dissection") {
      return "d2_a1"
    }
    if (sub === "a2" || sub === "sources" || sub === "bordereau") return "d2_a2"
    if (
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

export const AppMessage = UiSchema.TaggedEnum({
  ClickedTab: { tab: TabId },
  ChangedHash: {
    tab: TabId,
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
  PressedEscape: {}
})

const AppDef = Html.component({
  name: "App",
  props: Schema.Struct({
    initialTab: TabId,
    initialPieceId: Schema.NullOr(Schema.String),
    initialPiecePage: Schema.NullOr(Schema.Number)
  }),
  model: Schema.Struct({
    tab: TabId,
    activeSourceId: Schema.NullOr(Schema.String),
    pieceId: Schema.NullOr(Schema.String),
    piecePage: Schema.NullOr(Schema.Number)
  }),
  message: AppMessage
})

export const App = AppDef.make({
  init: ($) => ({
    tab: $.props.initialTab,
    activeSourceId: null,
    pieceId: $.props.initialPieceId,
    piecePage: $.props.initialPiecePage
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
        tab,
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
          const pieceRoute = parseHashToPieceRoute(window.location.hash)
          if (pieceRoute !== null) {
            controls.emit(
              AppMessage.ChangedHash({
                tab: "dossiers",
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
    const inAnyDossier = !isSiteTab(model.tab)

    const activeDossierTitle = inD0
      ? "Law, Escompte et Assignats, 1716–1797"
      : inD2
        ? "Banque de France, 1945–2025"
        : "Banque de France, 1796–1945"

    const activeDossierHome: TabId = inD0
      ? "d0_entree"
      : inD2
        ? "d2_entree"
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
                model.tab === "sources"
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
                AppMessage.ClickedTab({
                  tab:
                    dossierId === "law-escompte-assignats-1716-1797"
                      ? "d0_entree"
                      : dossierId === "banque-de-france-1945-2025"
                        ? "d2_entree"
                        : "d1_entree"
                })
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

        // Dossier 00 (gabarit commun Annales, 6 sections + 3 annexes)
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

        // Dossier 01 (gabarit commun Annales, 8 sections + 3 annexes)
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

        // Dossier 02 (gabarit commun Annales, 7 sections + 3 annexes)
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
          props: { sourceId: model.activeSourceId },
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
