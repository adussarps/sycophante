import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { BANQUE_DE_FRANCE_INQUIRY } from "../data/banqueDeFrance.ts"
import { FortunesSvgChart } from "./Charts.ts"
import { SourceChipRow } from "./SourceChips.ts"

const CampFilter = Schema.Literals(["all", "survivant", "krach", "hors_regence"])
type CampFilter = typeof CampFilter.Type

const PolicePeriodFilter = Schema.Literals(["all", "1800", "1805", "1806"])
type PolicePeriodFilter = typeof PolicePeriodFilter.Type

export const CapitalPoliceMessage = UiSchema.TaggedEnum({
  ClickedCamp: { camp: CampFilter },
  ClickedPolicePeriod: { period: PolicePeriodFilter },
  ClickedSource: { sourceId: Schema.String }
})

export const CapitalPoliceEvents = UiSchema.TaggedEnum({
  RequestedOpenSource: { sourceId: Schema.String }
})

const CapitalPoliceDef = Html.component({
  name: "CapitalPoliceView",
  model: Schema.Struct({
    camp: CampFilter,
    policePeriod: PolicePeriodFilter
  }),
  message: CapitalPoliceMessage,
  events: CapitalPoliceEvents
})

export const CapitalPoliceView = CapitalPoliceDef.make({
  init: () => ({
    camp: "all" as CampFilter,
    policePeriod: "all" as PolicePeriodFilter
  }),
  update: {
    ClickedCamp: ($, { camp }) => $.evolve({ camp }),
    ClickedPolicePeriod: ($, { period }) => $.evolve({ policePeriod: period }),
    ClickedSource: ($, { sourceId }) =>
      $.emit(CapitalPoliceEvents.RequestedOpenSource({ sourceId }))
  },
  view: (h, model) => {
    const inq = BANQUE_DE_FRANCE_INQUIRY
    const openSource = (sourceId: string) =>
      CapitalPoliceMessage.ClickedSource({ sourceId })

    const filteredCap = inq.capitalists.filter(
      (c) => model.camp === "all" || c.camp === model.camp
    )
    const filteredPolice = inq.policeBulletins.filter(
      (p) => model.policePeriod === "all" || p.period === model.policePeriod
    )

    return h.div.class("view-capital").children(
      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("1. Genèse avant Napoléon (1776–1799) & le 18 Brumaire"),
          h.h2.children("La Banque naît en 1796 — pas d'un pacte secret avant le coup d'État"),
          h.p.class("section-sub").children(
            "Ni l'idée, ni les locaux, ni les régents ne naissent en 1800. Quant au 18 Brumaire, les pièces distinguent la transaction réelle (post-Brumaire) de la légende du financement secret."
          )
        ),
        h.div.class("genesis-grid").children(
          ...inq.genesisSteps.map((g) =>
            h.article.class("genesis-card").children(
              h.span.class("milestone-date").children(g.date),
              h.h3.children(g.title),
              h.p.children(g.detail),
              SourceChipRow(h, g.sourceIds, openSource)
            )
          )
        ),
        h.aside.class("callout-rothschild").children(
          h.div.class("callout-head").children(
            h.span.class("badge", "badge-verdict-erreur_factuelle").children("Mise au point chronologique"),
            h.strong.children("Pas de Rothschild en 1796–1815")
          ),
          h.p.children(
            "Dans l'inventaire Perregaux de 1808 (MC/ET/X/882), la maison Rothschild de Francfort n'est qu'un débiteur ordinaire pour 58 121 F. James de Rothschild n'arrive à Paris qu'en 1811–1812, fonde de Rothschild Frères en 1817, et Alphonse n'entre au Conseil de régence qu'en janvier 1855. Les fondateurs de 1796–1800 sont la haute banque protestante franco-suisse (Perregaux, Mallet, Delessert, Hottinguer) et de vieilles maisons françaises (Le Couteulx, Périer)."
          ),
          SourceChipRow(h, ["CAP-001"], openSource)
        )
      ),
      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("2. Fortunes notariales & krachs (1796–1847)"),
          h.h2.children("Qui s'enrichit, qui sombre, et d'où vient l'argent"),
          h.p.class("section-sub").children(
            "Cinq moteurs d'enrichissement : fournitures de guerre, arbitrage piastres/rente, biens nationaux, industrie continentale protégée par le Blocus, et rente du réescompte à 4–5 %. Cliquez sur une barre du graphique pour ouvrir sa source."
          )
        ),
        h.div.class("chart-card").children(
          FortunesSvgChart(h, inq.capitalists, openSource)
        ),
        h.div.class("filter-bar").children(
          h.div.class("filter-group").children(
            h.span.class("filter-label").children("Trajectoire :"),
            ...([
              ["all", "Tous (9)"],
              ["survivant", "Dynasties survivantes (6)"],
              ["krach", "Régents liquidés 1805–1807 (2)"],
              ["hors_regence", "Contre-exemple hors Régence (Ouvrard)"]
            ] as const).map(([id, label]) =>
              h.button
                .class("filter-pill", model.camp === id && "is-active")
                .attrs({ type: "button" })
                .on("click", CapitalPoliceMessage.ClickedCamp({ camp: id }))
                .children(label)
            )
          )
        ),
        h.div.class("capitalist-grid").children(
          ...filteredCap.map((c) =>
            h.article.class("capitalist-card", `camp-${c.camp}`).children(
              h.div.class("cap-head").children(
                h.div.children(
                  h.h3.class("cap-name").children(c.name),
                  h.span.class("cap-dates").children(`${c.dates} · ${c.role}`)
                ),
                h.span
                  .class(
                    "badge",
                    c.amountKind === "passif"
                      ? "badge-verdict-refute"
                      : "badge-verdict-confirme"
                  )
                  .children(c.amountLabel)
              ),
              h.p.class("cap-line").children(
                h.strong.children("Actifs & enrichissement : "),
                c.originAndAssets
              ),
              h.p.class("cap-line").children(
                h.strong.children("État & honneurs : "),
                c.stateHonors
              ),
              h.p.class("cap-archive").children(
                h.strong.children("Note d'archive : "),
                c.archiveNote
              ),
              SourceChipRow(h, c.sourceIds, openSource)
            )
          )
        )
      ),
      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("3. Pas un cartel uni : trois guerres fratricides"),
          h.h2.children("Comment les capitalistes de 1796–1814 s'entre-dévorent"),
          h.p.class("section-sub").children(
            "La coopération (haute banque protestante, mariages croisés, Caisse des comptes courants) coexiste avec des luttes à mort arbitrées par l'État."
          )
        ),
        h.div.class("rivalry-grid").children(
          ...inq.rivalries.map((r) =>
            h.article.class("rivalry-card").children(
              h.div.class("rivalry-top").children(
                h.span.class("milestone-date").children(r.period),
                h.span.class("rivalry-stat").children(r.keyStat)
              ),
              h.h3.children(r.title),
              h.dl.class("milestone-dl").children(
                h.dt.children("Vainqueurs"),
                h.dd.children(r.winners),
                h.dt.children("Vaincus"),
                h.dd.children(r.losers),
                h.dt.children("Mécanisme documenté"),
                h.dd.children(r.mechanism)
              ),
              SourceChipRow(h, r.sourceIds, openSource)
            )
          )
        )
      ),
      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("4. L'envers du décor · Archives de police (AN F/7 & AF/IV)"),
          h.h2.children("Ce que les procès-verbaux cachent et que Fouché écrit chaque matin à Napoléon"),
          h.p.class("section-sub").children(
            "Un PV du Conseil général est secret, mais officiel et filtré. Les bulletins quotidiens de la Police générale (Aulard 1800 ; Fouché/Hauterive 1805–1806 : 276 occurrences de « banque ») livrent les doubles jeux, les paniques et les sanctions boursières — à lire avec critique policière."
          )
        ),
        h.div.class("filter-bar").children(
          h.div.class("filter-group").children(
            h.span.class("filter-label").children("Séquence policière :"),
            ...([
              ["all", `Tous (${inq.policeBulletins.length})`],
              ["1800", "Janvier 1800 (naissance)"],
              ["1805", "Automne 1805 (panique & Perregaux)"],
              ["1806", "Mai 1806 (chute en Bourse)"]
            ] as const).map(([id, label]) =>
              h.button
                .class("filter-pill", model.policePeriod === id && "is-active")
                .attrs({ type: "button" })
                .on("click", CapitalPoliceMessage.ClickedPolicePeriod({ period: id }))
                .children(label)
            )
          )
        ),
        h.div.class("police-stack").children(
          ...filteredPolice.map((pb) =>
            h.article.class("police-card").children(
              h.div.class("police-head").children(
                h.span.class("milestone-date").children(pb.date),
                h.span.class("mono", "police-ref").children(pb.ref)
              ),
              h.h3.children(pb.title),
              h.blockquote.class("claim-quote").children(pb.quote),
              h.p.class("police-truth").children(
                h.strong.children("Ce que cela révèle hors des PV : "),
                pb.hiddenTruth
              ),
              h.p.class("police-caution").children(
                h.strong.children("Critique de source policière : "),
                pb.caution
              ),
              SourceChipRow(h, [pb.sourceId], openSource)
            )
          )
        )
      )
    )
  }
})
