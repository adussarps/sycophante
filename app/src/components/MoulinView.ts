import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import {
  MOULIN_ARCHIVES,
  MOULIN_CLAIMS,
  MOULIN_FACTS,
  MOULIN_FOREIGN_FINDINGS,
  MOULIN_PSEUDO_MYSTERY,
  MOULIN_SOURCES,
  MOULIN_THESES,
  MOULIN_TIMELINE
} from "../data/moulinData.ts"
import { EpistemicAuditSection } from "./EpistemicAuditSection.ts"
import { SourceChipRow, StatusBadge, VerdictBadge } from "./SourceChips.ts"

export const MoulinMessage = UiSchema.TaggedEnum({
  ClickedSource: { sourceId: Schema.String }
})

export const MoulinEvents = UiSchema.TaggedEnum({
  RequestedOpenSource: { sourceId: Schema.String }
})

const MoulinDef = Html.component({
  name: "MoulinView",
  model: Schema.Struct({}),
  message: MoulinMessage,
  events: MoulinEvents
})

const SOURCE_COUNT = MOULIN_SOURCES.length

export const MoulinView = MoulinDef.make({
  init: () => ({}),
  update: {
    ClickedSource: ($, { sourceId }) =>
      $.emit(MoulinEvents.RequestedOpenSource({ sourceId }))
  },
  view: (h) => {
    const openSource = (sourceId: string) =>
      MoulinMessage.ClickedSource({ sourceId })

    return h.div.class("page-section").children(
      h.section.class("wrap", "hero").children(
        h.div.class("hero-kicker").children(
          "Dossier 05 · Le mystère Moulin · 1942–2026"
        ),
        h.h1.class("hero-title").children("Le mystère Moulin"),
        h.p.class("hero-lead").children(
          "Le 21 juin 1943, Jean Moulin est arrêté à Caluire. Qui a livré la réunion ? René Hardy, probablement. A-t-il agi seul, ou avec l'accord des chefs de Combat et sous la supervision d'Allen Dulles, comme l'affirme Annie Lacroix-Riz ? Le dossier sépare l'arrestation, la trahison et le complot — et il localise l'archive qui pourrait trancher : BB/18/7182, dossier 8 BL 4173."
        ),
        h.div.class("kpi-strip", "mt-16").children(
          h.div.class("kpi").children(
            h.span.class("kpi-label").children("Date de la rafle"),
            h.span.class("kpi-val").children("21 juin 1943"),
            h.span.class("kpi-sub").children(
              "Caluire-et-Cuire, chez le docteur Dugoujon"
            )
          ),
          h.div.class("kpi").children(
            h.span.class("kpi-label").children("Acquittements de Hardy"),
            h.span.class("kpi-val").children("2"),
            h.span.class("kpi-sub").children(
              "1947, au bénéfice du doute ; 1950, par « minorité de faveur »"
            )
          ),
          h.div.class("kpi").children(
            h.span.class("kpi-label").children("Pièces du dossier"),
            h.span.class("kpi-val").children(`${SOURCE_COUNT}`),
            h.span.class("kpi-sub").children(
              "MOU-001 à MOU-033 : archives DE/UK/US/FR, 7 thèses, presse & justice"
            )
          ),
          h.div.class("kpi").children(
            h.span.class("kpi-label").children("Cote à ouvrir"),
            h.span.class("kpi-val").children("8 BL 4173"),
            h.span.class("kpi-sub").children(
              "AN BB/18/7182 : dossier Hardy-Caluire, 1946-1947"
            )
          )
        )
      ),

      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("1. Trois objets, un seul mystère"),
          h.h2.children("L'arrestation, la trahison, le complot"),
          h.p.class("section-sub").children(
            "Une arrestation réelle ne prouve pas un complot ; une trahison probable ne prouve pas une décision collective ; un financement américain ne prouve pas un ordre d'élimination. Le dossier refuse de confondre les trois."
          )
        ),
        h.div.class("rivalry-grid").children(
          h.article.class("rivalry-card").children(
            h.div.class("rivalry-top").children(
              h.span.class("milestone-date").children("L'arrestation"),
              h.span.class("rivalry-stat").children("Établie")
            ),
            h.h3.children("Caluire, 21 juin 1943"),
            h.p.class("essay-p").children(
              "Le Sipo-SD arrête Moulin, Lassagne, Larat, Lacaze, Aubry, Schwarzfeld et Aubrac chez le docteur Dugoujon. Moulin est torturé et meurt le 8 juillet 1943. Le lieu, la date, les participants et le déroulement sont établis."
            ),
            SourceChipRow(h, ["MOU-001", "MOU-002"], openSource)
          ),
          h.article.class("rivalry-card").children(
            h.div.class("rivalry-top").children(
              h.span.class("milestone-date").children("La trahison de Hardy"),
              h.span.class("rivalry-stat").children("Fortement probable")
            ),
            h.h3.children("Un homme arrêté, relâché, et présent"),
            h.p.class("essay-p").children(
              "Hardy est arrêté dans le train Lyon-Paris à Chalon dans la nuit du 7 au 8 juin, ramené à Lyon par Barbie le 10, relâché. Il n'informe pas ses chefs. Il est présent à Caluire alors qu'il n'était pas convoqué. Les rapports Flora et Kaltenbrunner le désignent. Il ment sur son arrestation ; une fiche de wagons-lits le prouve."
            ),
            SourceChipRow(h, ["MOU-003", "MOU-004", "MOU-015"], openSource)
          ),
          h.article.class("rivalry-card").children(
            h.div.class("rivalry-top").children(
              h.span.class("milestone-date").children("Le complot"),
              h.span.class("rivalry-stat").children("Non établi")
            ),
            h.h3.children("Barbie, Combat, Dulles"),
            h.p.class("essay-p").children(
              "Le mobile anticommuniste est documenté ; le financement OSS de Combat est réel ; le conflit entre Moulin et les chefs de Combat est réel. Aucun document ne montre une réunion, un ordre ou un accord où Frenay et Bénouville auraient décidé la perte de Moulin avec Barbie et Dulles."
            ),
            SourceChipRow(h, ["MOU-012", "MOU-016", "MOU-017", "MOU-018"], openSource)
          )
        )
      ),

      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("2. Ce que les archives établissent"),
          h.h2.children("Six questions, six réponses documentées"),
          h.p.class("section-sub").children(
            "Chaque réponse renvoie aux pièces. La distinction est stricte : ce qui est établi, ce qui est probable, ce qui est seulement possible."
          )
        ),
        h.div.class("table-scroll").children(
          h.table.class("data-table").children(
            h.thead.children(
              h.tr.children(
                h.th.children("Question"),
                h.th.children("Réponse"),
                h.th.children("Pièces")
              )
            ),
            h.tbody.children(
              ...MOULIN_FACTS.map((fact) =>
                h.tr.children(
                  h.td.children(h.strong.children(fact.question)),
                  h.td.children(fact.answer),
                  h.td.children(
                    ...fact.sourceIds.map((id) =>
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
          h.div.class("kicker").children("3. Chronologie"),
          h.h2.children("De l'affaire suisse au film de 2026"),
          h.p.class("section-sub").children(
            "La chronologie ne prouve pas le complot : elle montre comment une arrestation, deux procès, une archive dispersée et une guerre de mémoires ont fabriqué le « mystère »."
          )
        ),
        h.div.class("table-scroll").children(
          h.table.class("data-table").children(
            h.thead.children(
              h.tr.children(
                h.th.children("Date"),
                h.th.children("Événement"),
                h.th.children("Ce qui se joue"),
                h.th.children("Pièces")
              )
            ),
            h.tbody.children(
              ...MOULIN_TIMELINE.map((item) =>
                h.tr.children(
                  h.td.class("mono").children(item.date),
                  h.td.children(h.strong.children(item.title)),
                  h.td.children(item.detail),
                  h.td.children(
                    ...item.sourceIds.map((id) =>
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
          h.div.class("kicker").children("4. L'audit Lacroix-Riz"),
          h.h2.children("Ce qu'elle affirme, ce qu'elle cite, ce que les pièces établissent"),
          h.p.class("section-sub").children(
            "Annie Lacroix-Riz a lu des archives considérables et elle a raison sur le financement américain, le conflit Moulin-Combat et la politique des procès. Le désaccord porte sur la qualification : ces motifs forment-ils un accord d'élimination ? Le tableau confronte douze affirmations aux pièces qu'elle invoque."
          )
        ),
        h.div.class("table-scroll").children(
          h.table.class("data-table").children(
            h.thead.children(
              h.tr.children(
                h.th.children("Affirmation"),
                h.th.children("Pièce invoquée"),
                h.th.children("Ce que la pièce dit"),
                h.th.children("Écart"),
                h.th.children("Verdict")
              )
            ),
            h.tbody.children(
              ...MOULIN_CLAIMS.map((claim) =>
                h.tr.children(
                  h.td.children(h.strong.children(claim.claim)),
                  h.td.children(claim.piece),
                  h.td.children(claim.whatItSays),
                  h.td.children(claim.gap),
                  h.td.children(
                    VerdictBadge(h, claim.verdict, claim.verdictLabel),
                    h.br,
                    StatusBadge(h, claim.status),
                    h.div.class("source-chip-row", "mt-16").children(
                      ...claim.sourceIds.map((id) =>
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
        h.div.class("two-col", "mt-16").children(
          h.article.class("card", "card-state-power").children(
            h.div.class("milestone-date").children("Ce qu'elle a raison de dire"),
            h.h3.children("Le mobile, l'argent, la justice politique"),
            h.ul.class("fact-list").children(
              h.li.children(
                "Le financement de Combat par l'OSS de Dulles est documenté : Bénouville raconte les millions rapportés de Suisse, Belot et Karpman ont étudié l'« affaire suisse »."
              ),
              h.li.children(
                "Le conflit entre Moulin et Combat est réel : Moulin parle de « trahison » à propos de la délégation de Genève."
              ),
              h.li.children(
                "Le rapport Groussard documente la suspicion anticommuniste contre Moulin ; de Gaulle fait enquêter, l'enquête le disculpe."
              ),
              h.li.children(
                "Les acquittements de Hardy sont fragiles ; Gelin documente la manipulation des deux procès."
              )
            ),
            SourceChipRow(h, ["MOU-016", "MOU-017", "MOU-018", "MOU-015"], openSource)
          ),
          h.article.class("card", "card-banque-power").children(
            h.div.class("milestone-date").children("Ce que les pièces ne permettent pas"),
            h.h3.children("L'accord, la décision, la supervision"),
            h.ul.class("fact-list").children(
              h.li.children(
                "Aucun document d'accord entre Barbie, Hardy, Frenay et Bénouville n'est produit ; le rapport Boissarie est un acte du parquet, pas un acte des parties."
              ),
              h.li.children(
                "Dulles était chef de la station OSS de Berne, pas « chef de l'OSS-Europe » ; le financement n'est pas un ordre d'élimination."
              ),
              h.li.children(
                "Les enquêtes du BCRA sur Hardy datent de juillet-août 1943, pas de juin ; la chronologie de Lacroix-Riz est décalée."
              ),
              h.li.children(
                "Les deux juridictions ont acquitté Hardy ; « traître avéré » est plus fort que ce que le dossier judiciaire établit."
              )
            ),
            SourceChipRow(h, ["MOU-005", "MOU-012", "MOU-014", "MOU-021"], openSource)
          )
        )
      ),

      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("5. Le dossier BB/18/7182"),
          h.h2.children("La cote existe. La preuve reste à lire."),
          h.p.class("section-sub").children(
            "Le cœur de la thèse de Lacroix-Riz est le rapport Boissarie du 8 mars 1947. La cote est attestée par l'inventaire des Archives nationales : BB/18/7182, dossier 8 BL 4173, « René Hardy, impliqué dans l'affaire de Caluire et l'arrestation de Jean Moulin, 1946-1947 ». Le dossier n'est pas numérisé."
          )
        ),
        h.div.class("two-col").children(
          h.article.class("card", "card-state-power").children(
            h.div.class("milestone-date").children("Ce que l'inventaire atteste"),
            h.h3.children("Un dossier Hardy-Caluire au ministère de la Justice"),
            h.ul.class("fact-list").children(
              h.li.children(
                "La cote BB/18/7182, dossier 8 BL 4173, est décrite dans l'inventaire FRAN_IR_057026 de la division criminelle du ministère de la Justice."
              ),
              h.li.children(
                "Le dossier est daté 1946-1947 : il est contemporain du premier procès et de l'acquittement du 24 janvier 1947."
              ),
              h.li.children(
                "Il est le lieu archivistique le plus probable du rapport Boissarie du 8 mars 1947."
              ),
              h.li.children(
                "Il est accessible sur demande à Pierrefitte ; il n'est pas dans Gallica."
              )
            ),
            SourceChipRow(h, ["MOU-005", "MOU-006"], openSource)
          ),
          h.article.class("card", "card-banque-power").children(
            h.div.class("milestone-date").children("Ce que le dossier ne dit pas encore"),
            h.h3.children("Le contenu, la phrase, la preuve"),
            h.ul.class("fact-list").children(
              h.li.children(
                "Le contenu exact du dossier n'a pas été lu : la phrase sur l'accord de Bénouville et de Frenay est attestée par un commentaire de presse et par Lacroix-Riz, pas par une lecture directe."
              ),
              h.li.children(
                "Même si le rapport contient la phrase, il établit ce que le procureur croyait ou voulait faire croire, pas la vérité de l'accord."
              ),
              h.li.children(
                "La « preuve formelle » annoncée par Lacroix-Riz reste une promesse : elle n'est pas produite dans les sources publiques consultées."
              ),
              h.li.children(
                "C'est la priorité absolue du plan de tir : ouvrir le carton, photographier les feuillets, les confronter aux autres pièces."
              )
            ),
            SourceChipRow(h, ["MOU-011", "MOU-012"], openSource)
          )
        )
      ),

      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("6. Le mobile et l'OSS"),
          h.h2.children("Ce qui est documenté, ce qui est inféré"),
          h.p.class("section-sub").children(
            "Le mobile est documenté ; la décision ne l'est pas. Un financement n'est pas un ordre ; un mobile n'est pas un complot."
          )
        ),
        h.div.class("rivalry-grid").children(
          h.article.class("rivalry-card").children(
            h.div.class("rivalry-top").children(
              h.span.class("milestone-date").children("L'« affaire suisse »"),
              h.span.class("rivalry-stat").children("Documentée")
            ),
            h.h3.children("Dulles finance Combat, Moulin parle de trahison"),
            h.p.class("essay-p").children(
              "En 1943, les mouvements de zone sud implantent une « ambassade » à Genève, soutenue par Dulles. Moulin dénonce une trahison ; les incriminés l'accusent d'un crime contre la Résistance. La crise est réelle ; elle documente le conflit, pas un accord d'élimination."
            ),
            SourceChipRow(h, ["MOU-017"], openSource)
          ),
          h.article.class("rivalry-card").children(
            h.div.class("rivalry-top").children(
              h.span.class("milestone-date").children("Bénouville"),
              h.span.class("rivalry-stat").children("4-5 millions")
            ),
            h.h3.children("L'argent dans les poches, pas dans les valises"),
            h.p.class("essay-p").children(
              "Bénouville raconte qu'il rapportait de Suisse « quatre ou cinq millions en billets de cinq mille francs » dans ses poches. Le financement de Combat est réel ; les « valises » sont une image ; la réception personnelle par Frenay n'est pas établie."
            ),
            SourceChipRow(h, ["MOU-016"], openSource)
          ),
          h.article.class("rivalry-card").children(
            h.div.class("rivalry-top").children(
              h.span.class("milestone-date").children("Rapport Groussard"),
              h.span.class("rivalry-stat").children("Mobile")
            ),
            h.h3.children("Moulin suspecté d'être trop à gauche"),
            h.p.class("essay-p").children(
              "À la fin de 1942, Groussard présente Moulin comme proche des communistes et possible agent soviétique. De Gaulle fait enquêter en février 1943 ; l'enquête le disculpe. Bénouville, ami de Groussard, était au courant. Le mobile existe ; la décision n'est pas documentée."
            ),
            SourceChipRow(h, ["MOU-018", "MOU-015"], openSource)
          ),
          h.article.class("rivalry-card").children(
            h.div.class("rivalry-top").children(
              h.span.class("milestone-date").children("Dulles"),
              h.span.class("rivalry-stat").children("Chef de station")
            ),
            h.h3.children("Berne, pas « l'OSS-Europe »"),
            h.p.class("essay-p").children(
              "Dulles arrive à Berne le 9 novembre 1942 pour diriger les opérations de l'OSS en Suisse. Il n'est pas le chef de l'OSS pour l'Europe. La correction est factuelle ; elle ne diminue pas son rôle de bailleur de fonds."
            ),
            SourceChipRow(h, ["MOU-021"], openSource)
          )
        )
      ),

      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("7. Contre-champ étranger : Allemagne, Royaume-Uni, États-Unis"),
          h.h2.children("Ce que les archives étrangères établissent — et ce qu'elles détruisent"),
          h.p.class("section-sub").children(
            "Le dossier ne s'arrête pas aux frontières françaises. La lecture directe des traductions des rapports Kaltenbrunner I & II (AN 72AJ/36/II/24 a-d), la vérification par API des cotes britanniques à Kew (TNA Discovery) et la lecture intégrale du Rapport Allan Ryan (US Department of Justice, août 1983) produisent deux résultats majeurs : Frenay était cible n° 1 des Allemands, et le lien US–Barbie commence en avril 1947 (CIC), pas en 1943 (OSS)."
          )
        ),
        h.div.class("rivalry-grid").children(
          ...MOULIN_FOREIGN_FINDINGS.map((item) =>
            h.article.class("rivalry-card").children(
              h.div.class("rivalry-top").children(
                h.span.class("milestone-date").children(item.period),
                StatusBadge(h, item.status)
              ),
              h.h3.children(`${item.country} — ${item.headline}`),
              h.p.class("mono", "source-card-cote").children(item.keyCotes),
              h.p.class("essay-p").children(
                h.strong.children("Ce qu'elles prouvent : "),
                item.whatItProves
              ),
              h.p.class("essay-p").children(
                h.strong.children("Ce qu'elles réfutent : "),
                item.whatItRefutes
              ),
              SourceChipRow(h, item.sourceIds, openSource)
            )
          )
        )
      ),

      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("8. Cartographie des thèses (1944–2026)"),
          h.h2.children("Les sept thèses sur Caluire et Jean Moulin, passées au crible des pièces"),
          h.p.class("section-sub").children(
            "Loin d'un duel binaire entre « version officielle » et « vérité cachée », l'affaire a généré sept familles d'interprétations qui se contredisent entre elles. Le tableau sépare ce qui fait consensus chez les historiens, ce qui reste non prouvé, et ce qui a déjà été réfuté sur archives ou devant la justice."
          )
        ),
        h.div.class("table-scroll").children(
          h.table.class("data-table").children(
            h.thead.children(
              h.tr.children(
                h.th.children("Thèse & porteurs"),
                h.th.children("Mécanisme allégué"),
                h.th.children("Points forts vérifiés"),
                h.th.children("Failles & réfutations"),
                h.th.children("Statut")
              )
            ),
            h.tbody.children(
              ...MOULIN_THESES.map((th) =>
                h.tr.children(
                  h.td.children(
                    h.strong.children(th.title),
                    h.br,
                    h.span.class("source-card-cote").children(th.authors)
                  ),
                  h.td.children(th.mechanism),
                  h.td.children(th.strengths),
                  h.td.children(th.flaws),
                  h.td.children(
                    VerdictBadge(h, th.verdict, th.verdictLabel),
                    h.div.class("source-chip-row", "mt-16").children(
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
        )
      ),

      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("9. L'entretien du « pseudo-mystère » (1999–2026)"),
          h.h2.children("Comment droit, médias et fiction fabriquent un mystère qui n'en est plus un"),
          h.p.class("section-sub").children(
            "Pourquoi la presse titre-t-elle encore en 2023 « le mystère reste entier » ou compare-t-elle Caluire à l'assassinat de JFK alors que les historiens convergent depuis trente ans sur la responsabilité objective de Hardy ? Cinq moteurs se cumulent : verrou juridique (jugement Berri de juin 1999), parole empoisonnée de Barbie (1972, 1979, 1990), opacité d'archives (DCAJM fermé de fin 2019 à oct. 2024 ; BB/18/7182 non numérisé), usages partisans et économie médiatique du cold case."
          )
        ),
        h.div.class("rivalry-grid").children(
          ...MOULIN_PSEUDO_MYSTERY.map((ep) =>
            h.article.class("rivalry-card").children(
              h.div.class("rivalry-top").children(
                h.span.class("milestone-date").children(ep.date),
                h.span.class("rivalry-stat").children(ep.media)
              ),
              h.h3.children(ep.headline),
              h.p.class("essay-p").children(
                h.strong.children("Procédé : "),
                ep.mechanism
              ),
              h.p.class("essay-p").children(
                h.strong.children("Recadrage sur pièces : "),
                ep.correction
              ),
              SourceChipRow(h, ep.sourceIds, openSource)
            )
          )
        )
      ),

      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("10. La mémoire longue"),
          h.h2.children("Du Panthéon au film de 2026"),
          h.p.class("section-sub").children(
            "La mémoire est un objet d'étude, pas une source. Le Panthéon, le procès Barbie, l'affaire Aubrac et le film de 2026 disent beaucoup sur la France ; ils ne prouvent rien sur la décision de Caluire."
          )
        ),
        h.div.class("rivalry-grid").children(
          h.article.class("rivalry-card").children(
            h.div.class("rivalry-top").children(
              h.span.class("milestone-date").children("1964"),
              h.span.class("rivalry-stat").children("Panthéon")
            ),
            h.h3.children("Malraux et la légende"),
            h.p.class("essay-p").children(
              "Le 19 décembre 1964, Malraux prononce le discours du Panthéon : « Après vingt ans, la Résistance est devenue un monde de limbes où la légende se mêle à l'organisation. » Moulin devient le héros martyr de la Résistance unifiée ; Caluire, Hardy et les procès restent dans l'ombre."
            ),
            SourceChipRow(h, ["MOU-019"], openSource)
          ),
          h.article.class("rivalry-card").children(
            h.div.class("rivalry-top").children(
              h.span.class("milestone-date").children("1987"),
              h.span.class("rivalry-stat").children("Procès Barbie")
            ),
            h.h3.children("La mémoire contre l'histoire"),
            h.p.class("essay-p").children(
              "Le procès Barbie est le premier procès pour crime contre l'humanité en France. Il ne porte pas sur Caluire ; il juge les rafles et les crimes de Barbie. Il devient un lieu de mémoire, et les accusations de Barbie contre la Résistance relancent la polémique."
            ),
            SourceChipRow(h, ["MOU-022"], openSource)
          ),
          h.article.class("rivalry-card").children(
            h.div.class("rivalry-top").children(
              h.span.class("milestone-date").children("1997"),
              h.span.class("rivalry-stat").children("Affaire Aubrac")
            ),
            h.h3.children("Le mystère comme guerre de mémoires"),
            h.p.class("essay-p").children(
              "Le livre de Chauvy sur les Aubrac, la table ronde de Libération et le procès en diffamation transforment la question de Caluire en affrontement public. Chauvy lui-même conclut qu'aucune pièce ne valide l'accusation de Barbie contre Raymond Aubrac."
            ),
            SourceChipRow(h, ["MOU-023"], openSource)
          ),
          h.article.class("rivalry-card").children(
            h.div.class("rivalry-top").children(
              h.span.class("milestone-date").children("2026"),
              h.span.class("rivalry-stat").children("Film")
            ),
            h.h3.children("La fiction remplit le vide"),
            h.p.class("essay-p").children(
              "Le film de László Nemes se concentre sur les dix derniers jours de Moulin et sur la torture. Le réalisateur assume la fiction : il n'y a « presque aucun matériel » sur l'interrogatoire. Le film ne traite pas Caluire ; il construit une image de martyr."
            ),
            SourceChipRow(h, ["MOU-020", "MOU-014"], openSource)
          )
        )
      ),

      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("11. Les archives à ouvrir"),
          h.h2.children("Plan de tir pour la salle de lecture"),
          h.p.class("section-sub").children(
            "Le dossier est ouvert et révisable. Les cotes suivantes sont classées par priorité : la première peut, ou non, contenir la « preuve formelle » ; les autres permettent de reconstituer la chaîne judiciaire et le contexte."
          )
        ),
        h.div.class("table-scroll").children(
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
              ...MOULIN_ARCHIVES.map((row) =>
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
          h.div.class("kicker").children("12. Verdict"),
          h.h2.children("Trahison probable, complot non établi, couverture documentée"),
          h.p.class("section-sub").children(
            "La formule la plus juste n'est ni « Hardy est innocent » ni « le complot est prouvé ». C'est : Hardy a probablement livré la réunion ; la justice a couvert ; le complot politique reste une hypothèse — et une archive reste à ouvrir."
          )
        ),
        h.div.class("two-col").children(
          h.article.class("card", "card-state-power").children(
            h.div.class("milestone-date").children("Ce que le dossier établit"),
            h.h3.children("Une trahison, un mensonge, une couverture"),
            h.ul.class("fact-list").children(
              h.li.children(
                "Hardy est arrêté, relâché, présent à Caluire sans être convoqué, et il ment sur son arrestation ; la fiche de wagons-lits le prouve."
              ),
              h.li.children(
                "Les rapports Flora et Kaltenbrunner le désignent comme la source de la fuite ; leurs erreurs ne les annulent pas."
              ),
              h.li.children(
                "Les deux procès l'acquittent dans des conditions fragiles ; Gelin documente la manipulation ; la justice a préféré éviter un procès politique."
              ),
              h.li.children(
                "Le dossier Boissarie existe : AN BB/18/7182, 8 BL 4173 ; il est décrit par l'inventaire et reste à lire."
              )
            ),
            SourceChipRow(h, ["MOU-003", "MOU-004", "MOU-007", "MOU-005"], openSource)
          ),
          h.article.class("card", "card-banque-power").children(
            h.div.class("milestone-date").children("Ce que le dossier ne tranche pas"),
            h.h3.children("L'accord, la décision, la responsabilité collective"),
            h.ul.class("fact-list").children(
              h.li.children(
                "Aucun document ne prouve un accord Barbie-Frenay-Bénouville-Dulles pour éliminer Moulin."
              ),
              h.li.children(
                "Le mobile anticommuniste et le financement américain sont réels, mais ils ne constituent pas une décision."
              ),
              h.li.children(
                "La responsabilité exacte de Bénouville et d'Aubry reste débattue : imprudents, complices passifs, ou acteurs d'un accord ?"
              ),
              h.li.children(
                "Le dossier est révisable : l'ouverture du carton Boissarie, des dossiers de La Contemporaine et des archives américaines peut nuancer ou infléchir la conclusion."
              )
            ),
            SourceChipRow(h, ["MOU-012", "MOU-014", "MOU-015", "MOU-021"], openSource)
          )
        )
      ),

      EpistemicAuditSection(h, "05-mystere-moulin", "12bis", openSource),

      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("13. Pièces primaires et interprétations"),
          h.h2.children(`${SOURCE_COUNT} pièces (MOU-001 à MOU-033) — cliquables avec miroirs archivés`),
          h.p.class("section-sub").children(
            "Chaque pièce porte sa cote, son dépôt, son statut et ses extraits. Les pièces « trace » documentent le document ; les pièces « interprétation » documentent les lectures ; les pièces « mémoire » documentent les usages publics du passé."
          )
        ),
        h.div.class("sources-grid").children(
          ...MOULIN_SOURCES.map((s) =>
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
