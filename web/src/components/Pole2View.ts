import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import {
  INTERNATIONAL_PILLARS,
  POLE2_ACTORS,
  POLE2_CLASHES,
  POLE2_SERIES,
  WWI_MATRIX_SERIES
} from "../data/pole2Data.ts"
import {
  Pole2FxAndRateSvg,
  Pole2GoldAndStateSvg,
  WwiFrancCrashSvg
} from "./Charts.ts"
import { SourceChipRow } from "./SourceChips.ts"

export const Pole2Message = UiSchema.TaggedEnum({
  SelectedYear: { year: Schema.String },
  ClickedSource: { sourceId: Schema.String }
})

export const Pole2Events = UiSchema.TaggedEnum({
  RequestedOpenSource: { sourceId: Schema.String }
})

const Pole2Def = Html.component({
  name: "Pole2View",
  model: Schema.Struct({
    selectedYear: Schema.String
  }),
  message: Pole2Message,
  events: Pole2Events
})

export const Pole2View = Pole2Def.make({
  init: () => ({
    selectedYear: "1935"
  }),
  update: {
    SelectedYear: ($, { year }) => $.evolve({ selectedYear: year }),
    ClickedSource: ($, { sourceId }) =>
      $.emit(Pole2Events.RequestedOpenSource({ sourceId }))
  },
  view: (h, model) => {
    const openSource = (sourceId: string) =>
      Pole2Message.ClickedSource({ sourceId })
    const selectYear = (year: string) => Pole2Message.SelectedYear({ year })
    const selected =
      POLE2_SERIES.find((p) => p.year === model.selectedYear) ?? POLE2_SERIES[11]!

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
            "Ernest Mallet tient encore en 1936 le 3e fauteuil attribué à son arrière-grand-père en 1800 — mais les carnets de Wendel et les PV de juin 1936 montrent une institution beaucoup plus vulnérable qu'on ne le dit."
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
                  h.strong.children("Ce que montrent les archives : "),
                  ac.mythVsFact
                ),
                SourceChipRow(h, ac.sourceIds, openSource)
              )
          )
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
          h.div.class("kicker").children("Bilan historiographique · Quatre grilles de lecture sur 1924–1936"),
          h.h2.children("Ce que valent les grandes thèses face aux pièces"),
          h.p.class("section-sub").children(
            "Les quatre grands courants d'interprétation éclairent chacun un versant réel de 1924–1936 — mais aucun ne suffit seul à expliquer l'ensemble de la séquence."
          )
        ),
        h.div.class("two-col").children(
          h.article.class("card", "card-state-power").children(
            h.div.class("milestone-date").children("Jean-Noël Jeanneney (1976–1977)"),
            h.h3.children("Un pouvoir politique réel mais discontinu"),
            h.p.class("essay-p").children(
              "Démontre sur les carnets de Wendel et les PV que le Conseil de régence pèse lourdement quand le gouvernement est fragile (avril 1925, mai 1935), mais se révèle impuissant dès qu'un gouvernement résolu dispose d'une majorité (juin–juillet 1936). Très largement confirmé par nos PV."
            ),
            SourceChipRow(h, ["P2-001", "P2-002"], openSource)
          ),
          h.article.class("card", "card-interpretation").children(
            h.div.class("milestone-date").children("Bertrand Blancheton (2001) & Kenneth Mouré (1991, 2002)"),
            h.h3.children("Contrainte de l'étalon-or, du Trésor et des marchés internationaux"),
            h.p.class("essay-p").children(
              "Montre que la chute du Cartel (1925–1926), l'hémorragie d'or de 1935–1936 (dont 2/3 avant les élections de mai 1936) et la dévaluation d'octobre 1936 obéissent d'abord aux déséquilibres de change, à la dette flottante (BDN) et aux contraintes de Wall Street et de Londres — pas seulement aux régents."
            ),
            SourceChipRow(h, ["P2-005", "P2-006", "P2-007"], openSource)
          ),
          h.article.class("card", "card-memoire").children(
            h.div.class("milestone-date").children("Michel Margairaz (1991) & Vincent Duchaussoy (2011–2019)"),
            h.h3.children("La mutation vers l'institution publique (1936 → 1945)"),
            h.p.class("essay-p").children(
              "Analyse la loi du 24 juillet 1936 comme le basculement décisif : la banque d'émission privée conçue en 1800 devient un instrument public au service du Trésor (réescompte illimité des bons ≤ 3 mois, art. 13), neuf ans avant la nationalisation du capital en décembre 1945."
            ),
            SourceChipRow(h, ["P2-003", "P2-005"], openSource)
          ),
          h.article.class("card", "card-banque-power").children(
            h.div.class("milestone-date").children("Thèse du « mur d'argent » continu (ex. Annie Lacroix-Riz)"),
            h.h3.children("Oligarchie bancaire permanente & réseaux policiers/internationaux"),
            h.p.class("essay-p").children(
              "Met justement en relief la continuité dynastique (Mallet 1800–1936, Hottinguer, Wendel, Rothschild) et les compromissions de la BRI jusqu'en 1939 — mais surestime l'omnipotence de la Banque en 1800–1815 comme en mai–juin 1936, où les PV prouvent l'absence de veto aux avances."
            ),
            SourceChipRow(h, ["P2-002", "BF-023"], openSource)
          )
        )
      )
    )
  }
})
