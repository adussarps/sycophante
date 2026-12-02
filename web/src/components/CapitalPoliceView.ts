import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { BANQUE_DE_FRANCE_INQUIRY } from "../data/banqueDeFrance.ts"
import {
  FOUNDER_PORTRAITS,
  PRIVATE_ARCHIVE_LEADS,
  WITNESS_SCENES
} from "../data/principeAndFounders.ts"
import { FortunesSvgChart, WealthTrajectorySvg } from "./Charts.ts"
import { SourceChipRow } from "./SourceChips.ts"

const PortraitFilter = Schema.Literals(["all", "equilibriste", "tacticien", "speculateur"])
type PortraitFilter = typeof PortraitFilter.Type

const ArchiveRegionFilter = Schema.Literals([
  "all",
  "etranger",
  "france_banques",
  "france_politique"
])
type ArchiveRegionFilter = typeof ArchiveRegionFilter.Type

const PolicePeriodFilter = Schema.Literals(["all", "1800", "1805", "1806"])
type PolicePeriodFilter = typeof PolicePeriodFilter.Type

export const CapitalPoliceMessage = UiSchema.TaggedEnum({
  ClickedPortraitFilter: { cat: PortraitFilter },
  ClickedArchiveRegion: { region: ArchiveRegionFilter },
  ClickedPolicePeriod: { period: PolicePeriodFilter },
  ClickedSource: { sourceId: Schema.String }
})

export const CapitalPoliceEvents = UiSchema.TaggedEnum({
  RequestedOpenSource: { sourceId: Schema.String }
})

const CapitalPoliceDef = Html.component({
  name: "CapitalPoliceView",
  model: Schema.Struct({
    portraitCat: PortraitFilter,
    archiveRegion: ArchiveRegionFilter,
    policePeriod: PolicePeriodFilter
  }),
  message: CapitalPoliceMessage,
  events: CapitalPoliceEvents
})

export const CapitalPoliceView = CapitalPoliceDef.make({
  init: () => ({
    portraitCat: "all" as PortraitFilter,
    archiveRegion: "all" as ArchiveRegionFilter,
    policePeriod: "all" as PolicePeriodFilter
  }),
  update: {
    ClickedPortraitFilter: ($, { cat }) => $.evolve({ portraitCat: cat }),
    ClickedArchiveRegion: ($, { region }) => $.evolve({ archiveRegion: region }),
    ClickedPolicePeriod: ($, { period }) => $.evolve({ policePeriod: period }),
    ClickedSource: ($, { sourceId }) =>
      $.emit(CapitalPoliceEvents.RequestedOpenSource({ sourceId }))
  },
  view: (h, model) => {
    const inq = BANQUE_DE_FRANCE_INQUIRY
    const openSource = (sourceId: string) =>
      CapitalPoliceMessage.ClickedSource({ sourceId })

    const filteredPortraits = FOUNDER_PORTRAITS.filter(
      (p) => model.portraitCat === "all" || p.category === model.portraitCat
    )
    const filteredArchives = PRIVATE_ARCHIVE_LEADS.filter(
      (a) => model.archiveRegion === "all" || a.region === model.archiveRegion
    )
    const filteredPolice = inq.policeBulletins.filter(
      (p) => model.policePeriod === "all" || p.period === model.policePeriod
    )

    return h.div.class("view-capital").children(
      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("0. Scènes & Témoins · Cinq moments vécus face aux archives froides"),
          h.h2.children("Les passes d'armes et faillites racontées par ceux qui y étaient — puis vérifiées sur pièces"),
          h.p.class("section-sub").children(
            "Un procès-verbal ne rend ni les larmes, ni la panique, ni les menaces de démission. Voici cinq scènes réelles tirées de mémoires et rapports contemporains, systématiquement confrontées au registre froid et au biais du témoin."
          )
        ),
        h.div.class("portrait-stack").children(
          ...WITNESS_SCENES.map((sc) =>
            h.article.class("scene-card").children(
              h.div.class("portrait-head").children(
                h.div.children(
                  h.span.class("milestone-date").children(sc.date),
                  h.h3.class("portrait-name").children(sc.title)
                ),
                h.span.class("portrait-tagline").children(`${sc.witnessName} · ${sc.witnessSource}`)
              ),
              h.blockquote.class("claim-quote").children(sc.witnessQuote),
              h.p.class("essay-p", "mt-16").children(sc.witnessNarrative),
              h.div.class("tri-grid").children(
                h.div.class("tri-col", "tri-ok").children(
                  h.div.class("tri-head").children("Ce que dit l'archive froide en face"),
                  h.p.children(sc.coldArchive)
                ),
                h.div.class("tri-col", "tri-warn").children(
                  h.div.class("tri-head").children("Critique du témoin"),
                  h.p.children(sc.witnessBias)
                )
              ),
              SourceChipRow(h, sc.sourceIds, openSource)
            )
          )
        )
      ),
      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("1. Galerie des fondateurs & leurs intrigues (1796–1815)"),
          h.h2.children("Sept figures incarnées : réseaux, coups d'éclat, krachs et tri entre faits et légendes"),
          h.p.class("section-sub").children(
            "Derrière l'étiquette abstraite des « 200 familles » se cachent des hommes très différents — protestants suisses prudents, dynastes d'Ancien Régime, industriels du Blocus et aventuriers-munitionnaires qui se livrent une guerre sans merci."
          )
        ),
        h.aside.class("callout-rothschild").children(
          h.div.class("callout-head").children(
            h.span.class("badge", "badge-verdict-erreur_factuelle").children("Mise au point chronologique"),
            h.strong.children("Pas de Rothschild parmi les fondateurs (1796–1815)")
          ),
          h.p.children(
            "Dans l'inventaire Perregaux de 1808 (MC/ET/X/882), la maison Rothschild de Francfort n'est qu'un débiteur ordinaire pour 58 121 F. James de Rothschild n'arrive à Paris qu'en 1811–1812, fonde de Rothschild Frères en 1817, et Alphonse n'entre au Conseil de régence qu'en janvier 1855."
          ),
          SourceChipRow(h, ["CAP-001"], openSource)
        ),
        h.aside.class("callout-rothschild", "mt-16").children(
          h.div.class("callout-head").children(
            h.span.class("badge", "badge-layer-trace").children("Enquête coloniale · Hôtel Massiac & Ports vs Continent"),
            h.strong.children("Le lien colonial et négrier passe par les hommes — puis la Royal Navy impose le basculement continental")
          ),
          h.p.children(
            "De 1800 à 1811, la Banque occupe l'Hôtel Massiac (9, place des Victoires), ancien siège du Club Massiac esclavagiste (1789–1791) repris en 1796 par la Caisse des comptes courants : simple reprise immobilière côté pierres, mais filiation humaine réelle côté fondateurs — Journu-Auber (censeur fondateur, armateur négrier bordelais et membre du Club Massiac), Le Couteulx (1er président, 6,8 % de la traite havraise 1785–1791, ~2 500 captifs), Barrillon (planteur à Saint-Domingue), Hottinguer (dot d'Antigua), Delessert (sucre de canne). En 1801–1802, Napoléon ne sacrifie pas les colonies : il rétablit l'esclavage et la traite (loi du 20 mai 1802). Ce sont l'échec de Saint-Domingue (1803) et Trafalgar (1805) qui imposent le Blocus continental (théorisé le 2 mai 1806 par le régent-armateur Perrée dans Le Moniteur), ruinant Bordeaux et Nantes et enrichissant par substitution les industriels continentaux."
          ),
          SourceChipRow(h, ["BF-026", "CAP-001"], openSource)
        ),
        h.div.class("filter-bar", "mt-16").children(
          h.div.class("filter-group").children(
            h.span.class("filter-label").children("Profil :"),
            ...([
              ["all", "Tous les fondateurs (7 fiches)"],
              ["equilibriste", "Équilibristes politiques (Perregaux, Le Couteulx)"],
              ["tacticien", "Tacticiens & dynasties longues (Périer, Delessert, Mallet/Hottinguer)"],
              ["speculateur", "Spéculateurs & liquidés (Récamier, Desprez/Ouvrard)"]
            ] as const).map(([id, label]) =>
              h.button
                .class("filter-pill", model.portraitCat === id && "is-active")
                .attrs({ type: "button" })
                .on("click", CapitalPoliceMessage.ClickedPortraitFilter({ cat: id }))
                .children(label)
            )
          )
        ),
        h.div.class("portrait-stack").children(
          ...filteredPortraits.map((fp) =>
            h.article.class("portrait-card", `portrait-${fp.category}`).children(
              h.div.class("portrait-head").children(
                h.div.children(
                  h.h3.class("portrait-name").children(fp.name),
                  h.div.class("portrait-seat").children(`${fp.dates} · ${fp.seat}`)
                ),
                h.span.class("portrait-tagline").children(fp.tagline)
              ),
              h.div.class("portrait-body").children(
                ...fp.narrative.map((para) => h.p.class("essay-p").children(para))
              ),
              h.div.class("intrigue-box").children(
                h.div.class("intrigue-label").children(`Intrigue documentée · ${fp.intrigueTitle}`),
                h.p.children(fp.intrigueText)
              ),
              h.div.class("tri-grid").children(
                h.div.class("tri-col", "tri-ok").children(
                  h.div.class("tri-head").children("Établi sur pièces"),
                  h.ul.class("tri-list").children(
                    ...fp.sourcedFacts.map((f) => h.li.children(f))
                  )
                ),
                h.div.class("tri-col", "tri-warn").children(
                  h.div.class("tri-head").children("Tri légende / point à contrôler"),
                  h.p.children(fp.legendCheck)
                )
              ),
              SourceChipRow(h, fp.sourceIds, openSource)
            )
          )
        )
      ),
      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("2. Fortunes notariales vs Krachs & Trois guerres fratricides"),
          h.h2.children("Ce qu'ils gagnent, ce qu'ils perdent — et comment ils s'entre-dévorent")
        ),
        h.div.class("chart-card").children(
          h.div.class("chart-legend").children(
            h.span.class("chart-leg-item").children(
              h.span.class("swatch", "swatch-green").children(),
              "Actifs réels en France (foncier, mines, industrie)"
            ),
            h.span.class("chart-leg-item").children(
              h.span.class("swatch", "swatch-gold").children(),
              "Capitaux / flux hors de France (Antigua, Londres, Amsterdam)"
            ),
            h.span.class("chart-leg-item").children(
              h.span.class("swatch", "swatch-treasury").children(),
              "Krachs de crédit & confiscations (passif / saisies)"
            )
          ),
          WealthTrajectorySvg(h, openSource),
          SourceChipRow(h, ["CAP-001", "BF-019", "POL-002"], openSource)
        ),
        h.div.class("chart-card").children(
          FortunesSvgChart(h, inq.capitalists, openSource)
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
          h.div.class("kicker").children("3. Où trouver leurs lettres privées hors-PV ? (24 fonds vérifiés)"),
          h.h2.children("La règle du miroir épistolaire : ANMT, Pierrefitte, Londres, Amsterdam, Neuchâtel"),
          h.p.class("section-sub").children(
            "Quand un banquier brûle ses papiers à Paris (Perregaux avant 1808), ses lettres envoyées survivent chez ses correspondants à l'étranger (327 lettres à Neuchâtel, British Library, Baring Archive numérisé, 185 m.l. de Hope & Co. à Amsterdam). Chaque cote ci-dessous a été vérifiée sur inventaire officiel."
          )
        ),
        h.div.class("filter-bar").children(
          h.div.class("filter-group").children(
            h.span.class("filter-label").children("Zone :"),
            ...([
              ["all", `Tous les gisements (${PRIVATE_ARCHIVE_LEADS.length})`],
              ["etranger", "Archives étrangères (Londres, Amsterdam, Suisse)"],
              ["france_banques", "Fonds bancaires & familiaux en France (AQ / Isère)"],
              ["france_politique", "Papiers politiques d'État (AN AP / AE)"]
            ] as const).map(([id, label]) =>
              h.button
                .class("filter-pill", model.archiveRegion === id && "is-active")
                .attrs({ type: "button" })
                .on("click", CapitalPoliceMessage.ClickedArchiveRegion({ region: id }))
                .children(label)
            )
          )
        ),
        h.div.class("archive-lead-grid").children(
          ...filteredArchives.map((a) =>
            h.article.class("archive-lead-card").children(
              h.div.class("source-card-top").children(
                h.span.class("badge", "badge-layer-trace").children(a.depot),
                h.span.class("mono", "police-ref").children(a.dates)
              ),
              h.h3.class("source-card-title").children(a.fonds),
              h.div.class("lr-cote").children(a.cote),
              h.p.class("source-card-summary").children(a.whyItMatters),
              h.div.class("source-card-actions").children(
                h.span.class("access-tag").children(a.access),
                h.a
                  .class("btn-link-sm")
                  .attrs({
                    href: a.url,
                    target: "_blank",
                    rel: "noopener noreferrer"
                  })
                  .children("Inventaire officiel ↗")
              )
            )
          )
        )
      ),
      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("4. L'envers du décor · Bulletins secrets de Fouché (AN F/7 & AF/IV)"),
          h.h2.children("Ce que les procès-verbaux taisent et que la police rapporte chaque matin à Napoléon"),
          h.p.class("section-sub").children(
            "276 occurrences de « banque » dans le tome 2 des bulletins de Fouché (1805–1806) : les doubles jeux privés des régents, la menace sur le pain de Paris et la sanction boursière de la loi de 1806."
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
