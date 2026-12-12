import type { View } from "@effect/ui"
import type { Html } from "@effect/ui/html"
import {
  EPISTEMIC_REPORTS,
  type DossierEpistemicReport
} from "../generated/epistemicReport.ts"
import { StatusBadge } from "./SourceChips.ts"

const STATUS_LABEL_THESIS: Readonly<Record<string, string>> = {
  consensus: "Consensus",
  open_hypothesis: "Hypothèse ouverte",
  unproven: "Non prouvée",
  refuted: "Réfutée"
}

export const EpistemicAuditSection = <M>(
  h: Html.H<M>,
  slug: string,
  sectionNum: string,
  onOpen: (sourceId: string) => M
): View.Content<M, never> => {
  const report: DossierEpistemicReport | undefined = EPISTEMIC_REPORTS[slug]
  if (report === undefined) {
    return h.div.children()
  }

  const totalAlerts =
    report.citationCycles.length +
    report.echoChamberTheses.length +
    report.causalAnachronisms.length +
    report.allianceContradictions.length +
    report.weakClaims.length

  const chip = (id: string) =>
    h.button
      .class("source-chip")
      .attrs({ type: "button", title: `Ouvrir ${id}` })
      .on("click", onOpen(id))
      .children(id)

  return h.section.class("wrap", "section-block").children(
    h.div.class("section-head").children(
      h.div.class("kicker").children(`${sectionNum}. Audit formel · CUE + Datalog stratifié`),
      h.h2.children("Ce que le compilateur épistémique détecte mécaniquement"),
      h.p.class("section-sub").children(
        "Le dossier est validé par CUE (règle des trois étages, cohérence frontmatter, intervalles datés) puis passé au moteur Datalog stratifié (model/schema/rules.dl). Les diagnostics ci-dessous sont calculés automatiquement depuis le graphe des pièces, événements et relations — sans intervention manuelle."
      )
    ),
    h.div.class("kpi-strip", "mt-16").children(
      h.div.class("kpi").children(
        h.span.class("kpi-label").children("Validation CUE"),
        h.span.class("kpi-val").children("OK"),
        h.span.class("kpi-sub").children(
          `${report.counts.pieces} pièces · ${report.counts.readTraces} traces lues · ${report.counts.unopenedPieces} non ouvertes`
        )
      ),
      h.div.class("kpi").children(
        h.span.class("kpi-label").children("Anachronismes causaux"),
        h.span.class("kpi-val").children(`${report.causalAnachronisms.length}`),
        h.span.class("kpi-sub").children(
          "Liens cause → effet où début(cause) > fin(effet)"
        )
      ),
      h.div.class("kpi").children(
        h.span.class("kpi-label").children("Contradictions & échos"),
        h.span.class("kpi-val").children(
          `${report.allianceContradictions.length + report.echoChamberTheses.length}`
        ),
        h.span.class("kpi-sub").children(
          `${report.allianceContradictions.length} alliance(s) contredite(s) · ${report.echoChamberTheses.length} chambre(s) d'écho`
        )
      ),
      h.div.class("kpi").children(
        h.span.class("kpi-label").children("Signaux Datalog"),
        h.span.class("kpi-val").children(`${totalAlerts}`),
        h.span.class("kpi-sub").children(
          `${report.readingRoomPivots.length} pivots salle de lecture · ${report.weakClaims.length} claim(s) sans trace lue`
        )
      )
    ),

    (report.causalAnachronisms.length > 0 || report.allianceContradictions.length > 0) &&
      h.div.class("two-col", "mt-16").children(
        report.causalAnachronisms.length > 0 &&
          h.article.class("card", "card-banque-power").children(
            h.div.class("milestone-date").children("Datalog · causal_anachronism"),
            h.h3.children("Anachronismes causaux détectés"),
            h.ul.class("fact-list").children(
              ...report.causalAnachronisms.map((a) =>
                h.li.children(
                  h.strong.children(`${a.thesisId} `),
                  `(${a.causeStart} > ${a.effectEnd}) : `,
                  `${a.causeLabel} ne peut causer ${a.effectLabel}. `,
                  h.span.class("source-card-cote").children(a.note)
                )
              )
            )
          ),
        report.allianceContradictions.length > 0 &&
          h.article.class("card", "card-banque-power").children(
            h.div.class("milestone-date").children("Datalog · alliance_contradiction"),
            h.h3.children("Alliances alléguées contredites par les archives"),
            h.ul.class("fact-list").children(
              ...report.allianceContradictions.map((c) =>
                h.li.children(
                  h.strong.children(`${c.thesisId} `),
                  `[${c.timing === "overlap" ? "recouvrement" : "hostilité postérieure"}] : `,
                  `${c.actorA} ↔ ${c.actorB} (${c.kind}, ${c.docStart} → ${c.docEnd}) `,
                  chip(c.pieceId)
                )
              )
            )
          )
      ),

    (report.echoChamberTheses.length > 0 || report.weakClaims.length > 0) &&
      h.div.class("two-col", "mt-16").children(
        report.echoChamberTheses.length > 0 &&
          h.article.class("card", "card-state-power").children(
            h.div.class("milestone-date").children("Datalog · thesis_single_root_echo"),
            h.h3.children("Chambres d'écho mono-racine"),
            h.ul.class("fact-list").children(
              ...report.echoChamberTheses.map((e) =>
                h.li.children(
                  h.strong.children(`${e.thesisId}`),
                  ` — ${e.supportCount} appui(s) qui remontent tous à une racine unique : `,
                  chip(e.singleRootId),
                  ` (${e.rootTitle})`
                )
              )
            )
          ),
        report.weakClaims.length > 0 &&
          h.article.class("card", "card-banque-power").children(
            h.div.class("milestone-date").children("Datalog · claim_weak_backing (auto-contrôle)"),
            h.h3.children("Affirmations « confirmées » sans trace primaire lue"),
            h.ul.class("fact-list").children(
              ...report.weakClaims.map((w) =>
                h.li.children(
                  h.strong.children(`${w.claimId}`),
                  ` : « ${w.text} » — appuyée uniquement sur des interprétations ou pièces non encore ouvertes ; le moteur flague le sur-verdict.`
                )
              )
            )
          )
      ),

    h.div.class("table-scroll", "mt-16").children(
      h.table.class("data-table").children(
        h.thead.children(
          h.tr.children(
            h.th.children("Thèse"),
            h.th.children("Statut"),
            h.th.children("Trace lue"),
            h.th.children("Racines indépendantes calculées")
          )
        ),
        h.tbody.children(
          ...report.thesisRoots.map((tr) =>
            h.tr.children(
              h.td.children(h.strong.children(`${tr.thesisId} — ${tr.thesisTitle}`)),
              h.td.children(STATUS_LABEL_THESIS[tr.status] ?? tr.status),
              h.td.children(
                h.span
                  .class(
                    "badge",
                    tr.hasReadTrace ? "badge-verdict-confirme" : "badge-verdict-tronque"
                  )
                  .children(tr.hasReadTrace ? "Oui" : "Non")
              ),
              h.td.children(
                h.span.class("mono").children(`${tr.roots.length} racine(s) : `),
                ...tr.roots.map(chip)
              )
            )
          )
        )
      )
    ),

    report.readingRoomPivots.length > 0 &&
      h.div.class("table-scroll", "mt-16").children(
        h.table.class("data-table").children(
          h.thead.children(
            h.tr.children(
              h.th.children("Score"),
              h.th.children("Pièce pivot non ouverte"),
              h.th.children("Dépôt & cote"),
              h.th.children("Statut"),
              h.th.children("Impact (claims + thèses bloquées)")
            )
          ),
          h.tbody.children(
            ...report.readingRoomPivots.slice(0, 6).map((pv) =>
              h.tr.children(
                h.td.class("mono").children(h.strong.children(`${pv.priorityScore}`)),
                h.td.children(chip(pv.pieceId), " ", pv.title),
                h.td.class("mono").children(`${pv.depot} · ${pv.cote}`),
                h.td.children(
                  StatusBadge(
                    h,
                    pv.status === "a_localiser" ? "a_localiser" : "localise"
                  )
                ),
                h.td.children(
                  `${pv.dependentClaims.length} affirmation(s)` +
                    (pv.blockedTheses.length > 0
                      ? ` · bloque ${pv.blockedTheses.join(", ")}`
                      : "")
                )
              )
            )
          )
        )
      )
  )
}
