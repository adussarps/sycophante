import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { BANQUE_DE_FRANCE_INQUIRY } from "../data/banqueDeFrance.ts"
import {
  LACROIX_RIZ_NOTES,
  type LrCategory,
  type LrStatus
} from "../data/lacroixRizNotes.ts"
import {
  INTERNATIONAL_PILLARS,
  POLE2_ACTORS,
  POLE2_CLASHES,
  POLE2_SERIES,
  WWI_MATRIX_SERIES
} from "../data/pole2Data.ts"
import {
  LrAuditDonutSvg,
  Pole2FxAndRateSvg,
  Pole2GoldAndStateSvg,
  WwiFrancCrashSvg
} from "./Charts.ts"
import { SourceChipRow } from "./SourceChips.ts"

const LrCatFilter = Schema.Literals(["all", "police", "abf", "seconde_main", "autre"])
type LrCatFilter = typeof LrCatFilter.Type

const LrStatusFilter = Schema.Literals(["all", "confronte", "localise", "cite"])
type LrStatusFilter = typeof LrStatusFilter.Type

export const Pole2Message = UiSchema.TaggedEnum({
  SelectedYear: { year: Schema.String },
  ClickedCat: { cat: LrCatFilter },
  ClickedStatus: { status: LrStatusFilter },
  UpdatedQuery: { query: Schema.String },
  ClickedSource: { sourceId: Schema.String }
})

export const Pole2Events = UiSchema.TaggedEnum({
  RequestedOpenSource: { sourceId: Schema.String }
})

const Pole2Def = Html.component({
  name: "Pole2View",
  model: Schema.Struct({
    selectedYear: Schema.String,
    cat: LrCatFilter,
    status: LrStatusFilter,
    query: Schema.String
  }),
  message: Pole2Message,
  events: Pole2Events
})

const catMatches = (noteCat: LrCategory, filter: LrCatFilter): boolean => {
  if (filter === "all") return true
  if (filter === "autre") return noteCat === "autre" || noteCat === "autre_an"
  return noteCat === filter
}

const lrStatusLabel = (s: LrStatus): string =>
  s === "confronte" ? "Confronté PV" : s === "localise" ? "Localisé" : "Cité"

export const Pole2View = Pole2Def.make({
  init: () => ({
    selectedYear: "1935",
    cat: "all" as LrCatFilter,
    status: "all" as LrStatusFilter,
    query: ""
  }),
  update: {
    SelectedYear: ($, { year }) => $.evolve({ selectedYear: year }),
    ClickedCat: ($, { cat }) => $.evolve({ cat }),
    ClickedStatus: ($, { status }) => $.evolve({ status }),
    UpdatedQuery: ($, { query }) => $.evolve({ query }),
    ClickedSource: ($, { sourceId }) =>
      $.emit(Pole2Events.RequestedOpenSource({ sourceId }))
  },
  view: (h, model) => {
    const inq = BANQUE_DE_FRANCE_INQUIRY
    const openSource = (sourceId: string) =>
      Pole2Message.ClickedSource({ sourceId })
    const selectYear = (year: string) => Pole2Message.SelectedYear({ year })
    const selected =
      POLE2_SERIES.find((p) => p.year === model.selectedYear) ?? POLE2_SERIES[11]!

    const q = model.query.trim().toLowerCase()
    const filteredNotes = LACROIX_RIZ_NOTES.filter((n) => {
      if (!catMatches(n.category, model.cat)) return false
      if (model.status !== "all" && n.status !== model.status) return false
      if (q.length > 0) {
        const hay = `${n.id} ${n.cote} ${n.depot} ${n.claim} ${n.verif} n.${n.noteNum}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })

    return h.div.class("view-pole2").children(
      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("Prologue indispensable · La matrice 1911–1924 (primaire lu)"),
          h.h2.children("Avant l'incendie de 1925 : comment la guerre de 1914 a tué les 111 ans du franc germinal"),
          h.p.class("section-sub").children(
            "Le Pôle 2 ne commence pas en 1924 par hasard : dès le 11 novembre 1911, des conventions secrètes (Pallain–Klotz) préparent 2,9 Mds d'avances à 1 %. Le 5 août 1914, le cours forcé enterre le franc germinal ; les petites coupures (5/10/20 F) passent de 2 M à 4,62 Mds (le billet entre dans la poche de tous) ; les Français donnent ~2,5 Mds d'or aussitôt engagés à Londres ; 4,87 Mds de « bons russes » s'enkystent au bilan ; et la Convention François-Marsal (29 déc. 1920) bloque le plafond à 41 Mds — déclenchant les faux bilans dès le 13 mars 1924 sous Poincaré."
          )
        ),
        h.div.class("chart-card").children(
          h.div.class("chart-legend").children(
            h.span.class("chart-leg-item").children(
              h.span.class("swatch", "swatch-commercial").children(),
              "Billets en circulation (5,7 → 40,6 Mds F)"
            ),
            h.span.class("chart-leg-item").children(
              h.span.class("swatch", "swatch-treasury").children(),
              "Avances temporaires État (0 → 26,6 Mds F)"
            ),
            h.span.class("chart-leg-item").children(
              h.span.class("swatch", "swatch-gold").children(),
              "Prix de gros SGF (base 100 = juil. 1914 → ×5,2 en 1920)"
            )
          ),
          WwiFrancCrashSvg(h, WWI_MATRIX_SERIES, openSource),
          SourceChipRow(h, ["P2-007", "P2-001", "P2-006"], openSource)
        )
      ),
      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("Pôle 2 · Série chiffrée primaire (1924–1936 · Webstat BdF & FRASER)"),
          h.h2.children("Change F/£, chocs de taux d'escompte, encaisse-or et avances à l'État"),
          h.p.class("section-sub").children(
            "Cliquez sur une année dans les deux graphiques SVG pour inspecter ses bilans. Deux ruptures de parité-or à garder en tête : 25 juin 1928 (franc Poincaré = 1/5e du franc germinal) et 1er octobre 1936 (franc Auriol)."
          )
        ),
        h.div.class("chart-card").children(
          h.div.class("chart-legend").children(
            h.span.class("chart-leg-item").children(
              h.span.class("swatch", "swatch-commercial").children(),
              "Cours moyen F / £ (axe gauche · pic 243 F juil. 1926)"
            ),
            h.span.class("chart-leg-item").children(
              h.span.class("swatch", "swatch-treasury").children(),
              "Taux d'escompte BdF max (axe droit · 7,5 % 1926 ; 6 % mai 1935 & mai 1936)"
            )
          ),
          Pole2FxAndRateSvg(h, POLE2_SERIES, selected.year, selectYear)
        ),
        h.div.class("chart-card").children(
          h.div.class("chart-legend").children(
            h.span.class("chart-leg-item").children(
              h.span.class("swatch", "swatch-gold").children(),
              "Encaisse-or fin déc. (Mds F · pic 83 Mds 1932, creux 50,1 Mds sept. 1936)"
            ),
            h.span.class("chart-leg-item").children(
              h.span.class("swatch", "swatch-treasury").children(),
              "Avances directes à l'État (Mds F · hors 12,2 Mds de bons cachés en juin 1936)"
            )
          ),
          Pole2GoldAndStateSvg(h, POLE2_SERIES, selected.year, selectYear)
        ),
        h.div.class("inspector-card").children(
          h.div.class("inspector-head").children(
            h.div.children(
              h.span.class("inspector-kicker").children(`Année inspectée · ${selected.regime}`),
              h.h3.class("inspector-title").children(`Exercice ${selected.year}`)
            ),
            h.span.class("badge", "badge-grade-primaire_lu").children("Primaire lu (Webstat / FRASER)")
          ),
          h.div.class("kpi-grid").children(
            h.div.class("kpi").children(
              h.span.class("kpi-label").children("Livre sterling (moy.)"),
              h.span.class("kpi-val").children(
                `${selected.fxGbpAvg.toFixed(1)} F${selected.fxGbpPeak !== undefined ? ` (pic ${selected.fxGbpPeak} F)` : ""}`
              )
            ),
            h.div.class("kpi").children(
              h.span.class("kpi-label").children("Taux d'escompte max / fin"),
              h.span.class("kpi-val", "kpi-accent").children(
                `${selected.discountRateMax.toFixed(1)} % / ${selected.discountRateEnd.toFixed(1)} %`
              )
            ),
            h.div.class("kpi").children(
              h.span.class("kpi-label").children("Encaisse-or (fin déc.)"),
              h.span.class("kpi-val").children(`${selected.goldBn.toFixed(2)} Mds F`)
            ),
            h.div.class("kpi").children(
              h.span.class("kpi-label").children("Billets en circulation"),
              h.span.class("kpi-val").children(`${selected.notesBn.toFixed(2)} Mds F`)
            ),
            h.div.class("kpi").children(
              h.span.class("kpi-label").children("Avances directes État"),
              h.span.class("kpi-val", "kpi-accent").children(`${selected.stateAdvancesBn.toFixed(2)} Mds F`)
            )
          ),
          h.p.class("inspector-note").children(selected.highlight),
          SourceChipRow(h, selected.sourceIds, openSource)
        )
      ),
      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("Quatre passes d'armes (1925 · 1926–28 · Mai 1935 · Mai–oct. 1936)"),
          h.h2.children("Du dévoilement comptable (1925) au veto par les taux (mai 1935) puis à la capitulation (1936)"),
          h.p.class("section-sub").children(
            "Le rapport de force ne va jamais dans un seul sens : la Banque renverse Herriot (1925) et étrangle Flandin par le taux à 6 % (mai 1935), mais trois gouverneurs sont révoqués en dix ans et la Régence capitule sans veto en juin 1936."
          )
        ),
        h.div.class("two-col").children(
          ...POLE2_CLASHES.map((cl) =>
            h.article
              .class(
                "card",
                cl.direction === "banque_vers_etat"
                  ? "card-banque-power"
                  : cl.direction === "etat_vers_banque"
                    ? "card-state-power"
                    : "card-memoire"
              )
              .children(
                h.div.class("milestone-head").children(
                  h.span.class("milestone-date").children(cl.period),
                  h.span.class("badge", "badge-status-confronte").children(cl.directionTag)
                ),
                h.h3.children(cl.title),
                h.p.children(cl.summary),
                h.ul.class("fact-list").children(
                  ...cl.facts.map((f) => h.li.children(f))
                ),
                SourceChipRow(h, cl.sourceIds, openSource)
              )
          )
        )
      ),
      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("Acteurs de 1924–1936 · Régents & Gouverneurs"),
          h.h2.children("Wendel, Rothschild, Ernest Mallet (4e génération), Duchemin et le bal des gouverneurs"),
          h.p.class("section-sub").children(
            "Ernest Mallet tient encore en 1936 le 3e fauteuil attribué à son arrière-grand-père en 1800 — mais les carnets de Wendel et les PV de juin 1936 nuancent nettement le mythe d'une citadelle invincible."
          )
        ),
        h.div.class("two-col").children(
          ...POLE2_ACTORS.map((ac) =>
            h.article
              .class(
                "card",
                ac.camp === "regent" ? "card-memoire" : "card-interpretation"
              )
              .children(
                h.div.class("milestone-head").children(
                  h.span.class("milestone-date").children(ac.camp === "regent" ? "Régent" : "Gouverneur"),
                  h.span.class("milestone-tag").children(ac.role)
                ),
                h.h3.children(ac.name),
                h.p.class("essay-p").children(ac.portrait),
                h.p.class("doubt-next").children(
                  h.strong.children("Tri archive / mythe : "),
                  ac.mythVsFact
                ),
                SourceChipRow(h, ac.sourceIds, openSource)
              )
          )
        ),
        h.aside.class("callout-rothschild", "mt-16").children(
          h.div.class("callout-head").children(
            h.span.class("badge", "badge-verdict-tronque").children("Police & fabrique de la « Synarchie » (AN F/7/14668, 13308, 15343)"),
            h.strong.children("De Stavisky et du 6 février 1934 au rapport Chavin de juillet 1941")
          ),
          h.p.children(
            "Les fonds de police de l'entre-deux-guerres (Stavisky F/7/14668 ; émeutes du 6 février 1934 F/7/13308, suivies 48 h plus tard d'une hausse du taux d'escompte à 3 %) montrent la surveillance constante des milieux financiers. Le thème d'une société secrète « synarchique » naît en juin–juillet 1941 (polémistes collaborationnistes puis rapport du chef de la police Chavin sous Vichy) et alimente les dossiers de la Libération (F/7/15343) : pour Olivier Dard et Jean-Noël Jeanneney, c'est un mythe policier instrumentalisé ; pour Annie Lacroix-Riz, une preuve directe de complot du capital financier."
          ),
          SourceChipRow(h, ["BF-023", "P2-005"], openSource)
        )
      ),
      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("Dimension internationale (1924–1936) · Wall Street, City, Reichsbank & BRI"),
          h.h2.children("Sortir du franco-français : Morgan (1924), pompe à or mondiale (7 % → 27 %), BRI (1930) et accord tripartite (1936)"),
          h.p.class("section-sub").children(
            "Le destin du franc ne se joue pas seulement entre Matignon et la rue de La Vrillière : après 1918, Wall Street devient le créancier du monde, Paris aspire 27 % de l'or mondial et étrangle Londres, puis les Trésors prennent la main en septembre 1936."
          )
        ),
        h.div.class("rivalry-grid").children(
          ...INTERNATIONAL_PILLARS.map((ip) =>
            h.article.class("rivalry-card").children(
              h.div.class("rivalry-top").children(
                h.span.class("milestone-date").children(ip.date),
                h.span.class("rivalry-stat").children(ip.stat)
              ),
              h.h3.children(ip.title),
              h.p.class("essay-p").children(ip.body),
              h.p.class("doubt-next").children(
                h.strong.children("Portée pour l'enquête : "),
                ip.nuance
              ),
              SourceChipRow(h, ip.sourceIds, openSource)
            )
          )
        )
      ),
      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("Audit quantitatif · Appareil critique d'Annie Lacroix-Riz"),
          h.h2.children("Radiographie des 69 notes Banque de France de « Léon Blum haïssait-il la finance ? »"),
          h.p.class("section-sub").children(
            "Mesure objective sur les 235 notes de partie2finance.pdf (39 p.) : 69 notes portent sur la Banque de France. 71 % renvoient à une archive à cote complète — mais avec 39,1 % de police, 0 % de CAEF (Finances) et des écarts vérifiés sur 9 PV de 1936."
          )
        ),
        h.div.class("audit-layout").children(
          h.div.class("chart-card", "audit-donut-card").children(
            LrAuditDonutSvg(h, inq.lrAuditSlices),
            h.div.class("audit-zeros").children(
              h.div.class("zero-box").children(
                h.span.class("zero-num").children("0"),
                h.span.class("zero-label").children("cote CAEF (Finances)")
              ),
              h.div.class("zero-box").children(
                h.span.class("zero-num").children("0"),
                h.span.class("zero-label").children("carton 1069198802 / 9612")
              ),
              h.div.class("zero-box").children(
                h.span.class("zero-num", "zero-num-green").children("9"),
                h.span.class("zero-label").children("PV 1936 confrontés")
              )
            )
          ),
          h.div.class("chart-card", "audit-bars-card").children(
            h.div.class("audit-slice-list").children(
              ...inq.lrAuditSlices.map((sl) =>
                h.div.class("audit-slice-row").children(
                  h.div.class("audit-slice-top").children(
                    h.span.class("audit-slice-name").children(
                      h.span
                        .class("swatch")
                        .attrs({ style: `background: ${sl.color}` })
                        .children(),
                      sl.label
                    ),
                    h.span.class("mono").children(`${sl.count} (${sl.pct.toFixed(1)} %)`)
                  ),
                  h.div.class("audit-bar-track").children(
                    h.div
                      .class("audit-bar-fill")
                      .attrs({ style: `width: ${sl.pct}%; background: ${sl.color}` })
                      .children()
                  ),
                  h.div.class("audit-slice-note").children(sl.note)
                )
              )
            ),
            SourceChipRow(h, ["BF-023", "P2-002", "P2-003"], openSource)
          )
        )
      ),
      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("Bordereau complet · 69 notes extraites (LR-001 à LR-069)"),
          h.h2.children("Explorer et filtrer chaque note de bas de page")
        ),
        h.div.class("filter-bar").children(
          h.div.class("filter-group").children(
            h.span.class("filter-label").children("Fonds :"),
            ...([
              ["all", "Tous (69)"],
              ["police", "Police AN F/7 & APP (27)"],
              ["abf", "Archives BdF (30)"],
              ["seconde_main", "Seconde main / presse (10)"],
              ["autre", "Autres (2)"]
            ] as const).map(([id, label]) =>
              h.button
                .class("filter-pill", model.cat === id && "is-active")
                .attrs({ type: "button" })
                .on("click", Pole2Message.ClickedCat({ cat: id }))
                .children(label)
            )
          ),
          h.div.class("filter-group").children(
            h.span.class("filter-label").children("Palier :"),
            ...([
              ["all", "Tous statuts"],
              ["confronte", "Confronté PV (9)"],
              ["localise", "Localisé (14)"],
              ["cite", "Cité seulement (46)"]
            ] as const).map(([id, label]) =>
              h.button
                .class("filter-pill", model.status === id && "is-active")
                .attrs({ type: "button" })
                .on("click", Pole2Message.ClickedStatus({ status: id }))
                .children(label)
            )
          ),
          h.div.class("filter-search").children(
            h.input
              .class("search-input")
              .attrs({
                type: "search",
                placeholder: "Filtrer les 69 notes (ex. 22 mai, Rothschild, PV 127, F7, 1926…)",
                value: model.query,
                "aria-label": "Filtrer le bordereau Lacroix-Riz"
              })
              .on("input", ({ value }) =>
                Pole2Message.UpdatedQuery({ query: value })
              )
          )
        ),
        h.div.class("result-count").children(
          `${filteredNotes.length} note${filteredNotes.length > 1 ? "s" : ""} affichée${filteredNotes.length > 1 ? "s" : ""} sur 69`
        ),
        h.div.class("table-scroll").children(
          h.table.class("data-table", "lr-table").children(
            h.thead.children(
              h.tr.children(
                h.th.children("ID / Note"),
                h.th.children("Dépôt & Cote citée"),
                h.th.children("Ce qu'elle en tire"),
                h.th.children("Statut"),
                h.th.children("Vérification / écart constaté")
              )
            ),
            h.tbody.children(
              ...filteredNotes.map((n) =>
                h.tr.class(n.status === "confronte" && "is-row-confronte").children(
                  h.td.class("mono").children(
                    h.strong.children(n.id),
                    h.div.class("lr-note-loc").children(`n. ${n.noteNum} · p. ${n.pagePdf}`)
                  ),
                  h.td.children(
                    h.span
                      .class(
                        "badge",
                        n.category === "police"
                          ? "badge-verdict-refute"
                          : n.category === "abf"
                            ? "badge-layer-trace"
                            : "badge-layer-interpretation"
                      )
                      .children(n.depot),
                    h.div.class("lr-cote").children(n.cote)
                  ),
                  h.td.children(n.inference),
                  h.td.children(
                    h.span
                      .class("badge", `badge-status-${n.status === "cite" ? "localise" : n.status}`)
                      .children(lrStatusLabel(n.status))
                  ),
                  h.td.class(n.status === "confronte" && "lr-verif-strong").children(n.verif)
                )
              )
            )
          )
        )
      )
    )
  }
})
