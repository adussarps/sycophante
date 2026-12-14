import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import {
  ART_MODERNE_ARCHIVES,
  ART_MODERNE_CLAIMS,
  ART_MODERNE_LEVERS,
  ART_MODERNE_PRICE_MECHANISMS,
  ART_MODERNE_SOURCES,
  ART_MODERNE_THESES,
  ART_MODERNE_TIMELINE
} from "../data/artModerneData.ts"
import { EpistemicAuditSection } from "./EpistemicAuditSection.ts"
import { SourceChipRow, StatusBadge, VerdictBadge } from "./SourceChips.ts"

export const ArtModerneMessage = UiSchema.TaggedEnum({
  ClickedSource: { sourceId: Schema.String }
})

export const ArtModerneEvents = UiSchema.TaggedEnum({
  RequestedOpenSource: { sourceId: Schema.String }
})

const ArtModerneDef = Html.component({
  name: "ArtModerneView",
  model: Schema.Struct({}),
  message: ArtModerneMessage,
  events: ArtModerneEvents
})

const SOURCE_COUNT = ART_MODERNE_SOURCES.length

export const ArtModerneView = ArtModerneDef.make({
  init: () => ({}),
  update: {
    ClickedSource: ($, { sourceId }) =>
      $.emit(ArtModerneEvents.RequestedOpenSource({ sourceId }))
  },
  view: (h) => {
    const openSource = (sourceId: string) =>
      ArtModerneMessage.ClickedSource({ sourceId })

    return h.div.class("page-section").children(
      h.section.class("wrap", "hero").children(
        h.div.class("hero-kicker").children(
          "Dossier 06 · Art moderne et État américain · 1870–2025"
        ),
        h.h1.class("hero-title").children("Art moderne, État américain et fabrique de la valeur"),
        h.p.class("hero-lead").children(
          "L'art moderne est-il une création de l'État américain et de la CIA, et par quels mécanismes un prix élevé en vient-il à produire de la valeur ? Le dossier sépare trois étages souvent confondus : l'antériorité européenne (1870–1943), les trois leviers américains (WPA, contournement MoMA/CIA, niche fiscale IRC § 170), et l'économie des singularités qui lie cherté, croyance institutionnelle et concentration des patrimoines."
        ),
        h.div.class("kpi-strip", "mt-16").children(
          h.div.class("kpi").children(
            h.span.class("kpi-label").children("New Deal (WPA-FAP)"),
            h.span.class("kpi-val").children("35 M$"),
            h.span.class("kpi-sub").children(
              "1935–1943 : jusqu'à 5 300 artistes salariés, dont Pollock (7 800 $ sur 8 ans)"
            )
          ),
          h.div.class("kpi").children(
            h.span.class("kpi-label").children("Surplus Advancing Art"),
            h.span.class("kpi-val").children("5 544 $"),
            h.span.class("kpi-sub").children(
              "117 œuvres modernistes rappelées en 1947 et liquidées par l'État en 1948"
            )
          ),
          h.div.class("kpi").children(
            h.span.class("kpi-label").children("Élasticité top 0,1 %"),
            h.span.class("kpi-val").children("+15 %"),
            h.span.class("kpi-sub").children(
              "Hausse moyenne des prix de l'art par point de part de revenu du top 0,1 % (AER 2011)"
            )
          ),
          h.div.class("kpi").children(
            h.span.class("kpi-label").children("Pièces du dossier"),
            h.span.class("kpi-val").children(`${SOURCE_COUNT}`),
            h.span.class("kpi-sub").children(
              "ART-001 à ART-024 : 21 pièces lues, 3 fonds localisés, 6 thèses testées en Datalog"
            )
          )
        )
      ),

      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("1. Trois objets à ne pas confondre"),
          h.h2.children("Invention esthétique, capture américaine et fabrique du prix"),
          h.p.class("section-sub").children(
            "Une rupture esthétique née en Europe en 1917 ne peut pas avoir été inventée par une agence créée en septembre 1947 ; inversement, le financement public du New Deal, les relais de guerre froide et la dépense fiscale réfutent le mythe d'un libre marché sans État."
          )
        ),
        h.div.class("rivalry-grid").children(
          h.article.class("rivalry-card").children(
            h.div.class("rivalry-top").children(
              h.span.class("milestone-date").children("1870–1943"),
              h.span.class("rivalry-stat").children("Antérieur à la CIA")
            ),
            h.h3.children("L'invention européenne et le socle privé"),
            h.p.class("essay-p").children(
              "Le système marchand-critique naît à Paris (Paul Durand-Ruel), Marcel Duchamp théorise le readymade dans The Blind Man en mai 1917, et Peggy Guggenheim met Jackson Pollock sous contrat (150 $/mois) en juillet 1943 sur recommandation de Mondrian et Duchamp."
            ),
            SourceChipRow(h, ["ART-001", "ART-002", "ART-004"], openSource)
          ),
          h.article.class("rivalry-card").children(
            h.div.class("rivalry-top").children(
              h.span.class("milestone-date").children("1935–1969"),
              h.span.class("rivalry-stat").children("État fracturé")
            ),
            h.h3.children("Les trois leviers américains"),
            h.p.class("essay-p").children(
              "L'État américain n'agit pas d'un bloc : le New Deal salarie les peintres (1935–1943), le Congrès et Truman rejettent violemment l'art moderne (1947–1949), la CIA et le MoMA contournent le Congrès à l'étranger (1950–1967), et le fisc subventionne durablement les cotes (IRC § 170)."
            ),
            SourceChipRow(h, ["ART-003", "ART-005", "ART-008", "ART-016"], openSource)
          ),
          h.article.class("rivalry-card").children(
            h.div.class("rivalry-top").children(
              h.span.class("milestone-date").children("1899–2025"),
              h.span.class("rivalry-stat").children("Économie des singularités")
            ),
            h.h3.children("Pourquoi la cherté fabrique la valeur"),
            h.p.class("essay-p").children(
              "Sans critère technique objectif, le prix devient signal de qualité ; les galeries refusent toute baisse pour préserver la croyance ; les musées co-valident la rareté ; et la concentration du top 0,1 % tire mécaniquement les records."
            ),
            SourceChipRow(h, ["ART-017", "ART-018", "ART-019", "ART-020", "ART-021"], openSource)
          )
        )
      ),

      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("2. L'État américain sur trois étages"),
          h.h2.children("New Deal, guerre froide culturelle et niche fiscale IRC § 170"),
          h.p.class("section-sub").children(
            "La focalisation médiatique sur la CIA masque deux interventions fédérales beaucoup plus structurantes : le salariat civil de la WPA avant 1943 et la déduction fiscale à la Fair Market Value maintenue depuis 1917."
          )
        ),
        h.div.class("rivalry-grid").children(
          ...ART_MODERNE_LEVERS.map((lever) =>
            h.article.class("rivalry-card").children(
              h.div.class("rivalry-top").children(
                h.span.class("milestone-date").children(lever.period),
                h.span.class("rivalry-stat").children(lever.amount)
              ),
              h.h3.children(lever.title),
              h.p.class("essay-p").children(lever.mechanism),
              h.p.class("essay-p").children(
                h.strong.children("Limite documentée : "),
                lever.limit
              ),
              SourceChipRow(h, lever.sourceIds, openSource)
            )
          )
        )
      ),

      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("3. Le côté social et économique"),
          h.h2.children("Quatre rouages qui transforment le prix élevé en preuve de valeur"),
          h.p.class("section-sub").children(
            "La formule « ce qui est cher a de la valeur » ne relève pas d'une simple illusion psychologique : elle s'appuie sur des mécanismes vérifiés en ethnographie des galeries, en sociologie des musées et en économétrie longue."
          )
        ),
        h.div.class("two-col").children(
          ...ART_MODERNE_PRICE_MECHANISMS.map((m) =>
            h.article.class("card").children(
              h.div.class("milestone-date").children(`${m.step} · ${m.authors}`),
              h.h3.children(m.concept),
              h.p.class("essay-p").children(m.detail),
              SourceChipRow(h, m.sourceIds, openSource)
            )
          )
        )
      ),

      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("4. Chronologie établie sur pièces"),
          h.h2.children("Douze jalons de Paris 1870 à l'économétrie de 2011"),
          h.p.class("section-sub").children(
            "La remise en ordre chronologique fait apparaître immédiatement les anachronismes des thèses complotistes et la continuité des mécanismes fiscaux et marchands après l'arrêt de la CIA en 1967."
          )
        ),
        h.div.class("timeline").children(
          ...ART_MODERNE_TIMELINE.map((item) =>
            h.article.class("milestone").children(
              h.div.class("milestone-date").children(item.date),
              h.h3.class("milestone-title").children(item.title),
              h.p.class("milestone-detail").children(item.detail),
              SourceChipRow(h, item.sourceIds, openSource)
            )
          )
        )
      ),

      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("5. Audit de dix affirmations"),
          h.h2.children("Ce que les pièces disent face aux récits complotistes et contrariens"),
          h.p.class("section-sub").children(
            "Chaque affirmation majeure du débat public est confrontée aux textes primaires, à son écart documentaire et à son verdict."
          )
        ),
        h.div.class("table-wrap").children(
          h.table.class("data-table").children(
            h.thead.children(
              h.tr.children(
                h.th.children("ID"),
                h.th.children("Affirmation"),
                h.th.children("Ce que disent les pièces"),
                h.th.children("Écart constaté"),
                h.th.children("Verdict"),
                h.th.children("Pièces")
              )
            ),
            h.tbody.children(
              ...ART_MODERNE_CLAIMS.map((row) =>
                h.tr.children(
                  h.td.class("mono").children(row.id),
                  h.td.children(
                    h.strong.children(row.claim),
                    h.div.class("kpi-sub").children(row.author)
                  ),
                  h.td.children(row.whatItSays),
                  h.td.children(row.gap),
                  h.td.children(VerdictBadge(h, row.verdict, row.verdictLabel)),
                  h.td.children(
                    ...row.sourceIds.map((id) =>
                      h.button
                        .class("source-chip")
                        .attrs({ type: "button", title: `Ouvrir ${id}` })
                        .on("click", openSource(id))
                        .children(id)
                    )
                  )
                )
              )
            )
          )
        )
      ),

      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("6. Thèses, thèses contrariennes et invalidations"),
          h.h2.children("Six thèses mises à l'épreuve de la falsification"),
          h.p.class("section-sub").children(
            "Le dossier confronte simultanément les thèses accusatrices (CIA, instrumentalisme) et les thèses contrariennes (pur génie sans État, pur bluff sans musée), en explicitant pour chacune ce qui l'invalide déjà ou ce qui pourrait l'invalider."
          )
        ),
        h.div.class("table-wrap").children(
          h.table.class("data-table").children(
            h.thead.children(
              h.tr.children(
                h.th.children("Thèse"),
                h.th.children("Auteurs / courant"),
                h.th.children("Forces"),
                h.th.children("Invalidation établie ou condition de falsification"),
                h.th.children("Verdict"),
                h.th.children("Pièces")
              )
            ),
            h.tbody.children(
              ...ART_MODERNE_THESES.map((th) =>
                h.tr.children(
                  h.td.children(
                    h.span.class("mono").children(th.id),
                    " ",
                    h.strong.children(th.title)
                  ),
                  h.td.children(th.authors),
                  h.td.children(th.strengths),
                  h.td.children(th.invalidation),
                  h.td.children(VerdictBadge(h, th.verdict, th.verdictLabel)),
                  h.td.children(
                    ...th.sourceIds.map((id) =>
                      h.button
                        .class("source-chip")
                        .attrs({ type: "button", title: `Ouvrir ${id}` })
                        .on("click", openSource(id))
                        .children(id)
                    )
                  )
                )
              )
            )
          )
        )
      ),

      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("7. Plan de tir en salle de lecture"),
          h.h2.children("Trois fonds localisés pour saturer les zones comptables ouvertes"),
          h.p.class("section-sub").children(
            "Trois fonds institutionnels américains localisés mais non ouverts sur place déterminent les deux questions quantitatives encore ouvertes : la fraction exacte des fonds CIA allée aux arts plastiques et le coût fiscal cumulé de l'IRC § 170 par mouvement."
          )
        ),
        h.div.class("table-wrap").children(
          h.table.class("data-table").children(
            h.thead.children(
              h.tr.children(
                h.th.children("Dépôt"),
                h.th.children("Cote"),
                h.th.children("Objet"),
                h.th.children("Statut"),
                h.th.children("Pièces")
              )
            ),
            h.tbody.children(
              ...ART_MODERNE_ARCHIVES.map((row) =>
                h.tr.children(
                  h.td.children(h.strong.children(row.archive)),
                  h.td.class("mono").children(row.cote),
                  h.td.children(row.what),
                  h.td.children(StatusBadge(h, row.status)),
                  h.td.children(
                    ...row.sourceIds.map((id) =>
                      h.button
                        .class("source-chip")
                        .attrs({ type: "button", title: `Ouvrir ${id}` })
                        .on("click", openSource(id))
                        .children(id)
                    )
                  )
                )
              )
            )
          )
        )
      ),

      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("8. Verdict provisoire"),
          h.h2.children("Pas de création par la CIA, mais une capture américaine par triple levier"),
          h.p.class("section-sub").children(
            "Ni complot créateur de la CIA, ni miracle du libre marché sans État : l'art moderne né en Europe a été incubé à New York par le New Deal, exporté malgré le Congrès par le MoMA et le CCF, puis financiarisé durablement par la niche fiscale IRC § 170 et la concentration des patrimoines."
          )
        ),
        h.div.class("two-col").children(
          h.article.class("card", "card-state-power").children(
            h.div.class("milestone-date").children("Ce que le dossier établit"),
            h.h3.children("Antériorité européenne, fracture fédérale et rente fiscale"),
            h.ul.class("fact-list").children(
              h.li.children(
                "Le modèle marchand-critique (Paris 1870–1925), Duchamp (1917) et le lancement de Pollock chez Peggy Guggenheim (1943) précèdent la création de la CIA (sept. 1947)."
              ),
              h.li.children(
                "Le New Deal (WPA-FAP, 35 M$, 1935–1943) a salarisé la future École de New York ; le Congrès et Truman ont ensuite rejeté l'art moderne (1947–1949)."
              ),
              h.li.children(
                "La CIA a financé le CCF (~1 M$/an) et le MoMA a exporté l'abstraction en Europe jusqu'à l'interdiction Johnson du 29 mars 1967, tandis que l'IRC § 170 (1917–1969) subventionne durablement l'inflation des cotes."
              ),
              h.li.children(
                "En incertitude radicale, le prix devient signal de qualité, les galeries proscrivent sa baisse, les musées co-valident la rareté, et +1 point du top 0,1 % tire les prix de +15 %."
              )
            ),
            SourceChipRow(h, ["ART-001", "ART-003", "ART-005", "ART-011", "ART-016", "ART-018"], openSource)
          ),
          h.article.class("card", "card-banque-power").children(
            h.div.class("milestone-date").children("Ce que le dossier ne tranche pas"),
            h.h3.children("Comptabilité interne des tournées et dépense fiscale par mouvement"),
            h.ul.class("fact-list").children(
              h.li.children(
                "La part exacte consacrée aux arts plastiques américains dans les flux Farfield Foundation / CCF (~1 M$/an) reste à extraire des 674 boîtes de l'Université de Chicago (ART-023)."
              ),
              h.li.children(
                "La ventilation exacte entre fonds Rockefeller, contributions européennes et relais CCF dans les expositions du MoMA attend l'ouverture des 786 boîtes MoMA ICIP (ART-022)."
              ),
              h.li.children(
                "Le coût fiscal cumulé des déductions IRC § 170 spécifiquement attribuable à l'art moderne (1950–1986) reste à chiffrer dans NARA RG 56 (ART-024)."
              ),
              h.li.children(
                "Le dossier reste ouvert à révision dès l'ouverture de l'un de ces trois fonds."
              )
            ),
            SourceChipRow(h, ["ART-022", "ART-023", "ART-024"], openSource)
          )
        )
      ),

      EpistemicAuditSection(h, "06-art-moderne", "8bis", openSource),

      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("9. Pièces primaires et interprétations"),
          h.h2.children(`${SOURCE_COUNT} pièces (ART-001 à ART-024) cliquables avec extraits archivés`),
          h.p.class("section-sub").children(
            "Chaque pièce porte sa cote, son dépôt, son étage épistémique, son statut et ses extraits vérifiés."
          )
        ),
        h.div.class("sources-grid").children(
          ...ART_MODERNE_SOURCES.map((s) =>
            h.article
              .class("source-card")
              .on("click", openSource(s.id))
              .children(
                h.div.class("source-card-head").children(
                  h.span.class("source-id").children(s.id),
                  StatusBadge(h, s.status)
                ),
                h.h3.class("source-card-title").children(s.title),
                h.p.class("source-card-cote").children(`${s.date} · ${s.cote}`),
                h.p.class("source-card-summary").children(s.summary)
              )
          )
        )
      )
    )
  }
})
