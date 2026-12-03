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

export const CapitalPoliceMessage = UiSchema.TaggedEnum({
  ClickedPortraitFilter: { cat: PortraitFilter },
  ClickedArchiveRegion: { region: ArchiveRegionFilter },
  ClickedSource: { sourceId: Schema.String }
})

export const CapitalPoliceEvents = UiSchema.TaggedEnum({
  RequestedOpenSource: { sourceId: Schema.String }
})

const CapitalPoliceDef = Html.component({
  name: "CapitalPoliceView",
  model: Schema.Struct({
    portraitCat: PortraitFilter,
    archiveRegion: ArchiveRegionFilter
  }),
  message: CapitalPoliceMessage,
  events: CapitalPoliceEvents
})

export const CapitalPoliceView = CapitalPoliceDef.make({
  init: () => ({
    portraitCat: "all" as PortraitFilter,
    archiveRegion: "all" as ArchiveRegionFilter
  }),
  update: {
    ClickedPortraitFilter: ($, { cat }) => $.evolve({ portraitCat: cat }),
    ClickedArchiveRegion: ($, { region }) => $.evolve({ archiveRegion: region }),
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
          h.div.class("kicker").children("3. Archives étrangères du Temps 1 (Amsterdam, Londres, Madrid, Suisse)"),
          h.h2.children("Ce que les fonds hors de France viennent de révéler — et où lire les lettres privées hors-PV"),
          h.p.class("section-sub").children(
            "Quand un banquier brûle ses papiers à Paris (Perregaux avant 1808), ses lettres et montages survivent à Amsterdam, Londres, Madrid, Neuchâtel et Zurich."
          )
        ),
        h.div.class("rivalry-grid", "mt-16").children(
          h.article.class("rivalry-card").children(
            h.div.class("rivalry-top").children(
              h.span.class("milestone-date").children("Amsterdam · 22 oct. 1804"),
              h.span.class("rivalry-stat").children("1er actionnaire élucidé")
            ),
            h.h3.children("Le 1er actionnaire de 1808 était un fonds fiduciaire coté à Amsterdam"),
            h.p.class("essay-p").children(
              "Buys en Kerkhoven, Tideman & Blancke (1 260 actions) n'était pas un magnat individuel mais un administratiekantoor émettant des certificats au porteur sur la Banque de France à la Bourse d'Amsterdam (cotés f 620–630 en 1811, encore payant dividende en 1860). Clary (1 170) et Napoléon (1 000) restent les deux plus gros actionnaires individuels fin 1808."
            ),
            SourceChipRow(h, ["ARC-003", "BF-029"], openSource)
          ),
          h.article.class("rivalry-card").children(
            h.div.class("rivalry-top").children(
              h.span.class("milestone-date").children("Londres · Baring NP/1/B8 & BoE"),
              h.span.class("rivalry-stat").children("Baring Directeur BoE 1805–17")
            ),
            h.h3.children("Les frégates anglaises transportent les piastres de Napoléon"),
            h.p.class("essay-p").children(
              "En pleine guerre totale, Alexander Baring siège comme Directeur de la Bank of England tout en pilotant avec Hope & Co. et Lord Grenville (NP/1/B8 & B19–20) le Plan « SD » : les frégates royales (HMS Resistance…) acheminent l'argent de Veracruz qui alimente à la fois les subsides français via Amsterdam et la refrappe de Bank Dollars à Londres (pic d'encaisse BoE £7,86 M en 1808)."
            ),
            SourceChipRow(h, ["ARC-003", "BF-027"], openSource)
          ),
          h.article.class("rivalry-card").children(
            h.div.class("rivalry-top").children(
              h.span.class("milestone-date").children("Madrid & Suisse · San Carlos & StAZH"),
              h.span.class("rivalry-stat").children("Affaire Le Couteulx tranchée")
            ),
            h.h3.children("6 mémoires du Banco de España & bases arrière suisses"),
            h.p.class("essay-p").children(
              "Les 6 mémoires numérisés du Banco de España prouvent que le procès Le Couteulx (1805–1809) naît d'une spéculation ratée de 1788–1791 (31 M réaux, perte >10 M, tranchée par Cabarrús en 1809) — l'avance royaliste de 1792–1793 via Ocáriz (AHN 3446/1) servant surtout d'habillage politique en nov. 1814. Côté suisse, 327 lettres de Perregaux dorment à Neuchâtel (BPUN MS 1192) et le fonds Hottinguer à Zurich (StAZH Z 1256)."
            ),
            SourceChipRow(h, ["ARC-004", "ARC-001"], openSource)
          )
        ),
        h.div.class("filter-bar", "mt-16").children(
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
        h.figure.class("pull-quote").children(
          h.blockquote.children(
            "« Une banque serait une entreprise hasardeuse si tel régent continuait d'obtenir sur sa signature par acceptation une avance de 4 millions, tel autre une avance de 2 millions 700 000 francs. »"
          ),
          h.figcaption.children("— Nicolas-François Mollien, Troisième note sur la banque, 14 janvier 1803 (AN AF/IV/1070, p. 19)")
        )
      )
    )
  }
})
