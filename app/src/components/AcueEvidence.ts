import type { View } from "@effect/ui"
import type { Html } from "@effect/ui/html"
import { buildPieceHash } from "../framework/supportBadge.ts"
import { EPISTEMIC_REPORTS } from "../generated/epistemicReport.ts"
import { PieceChip } from "./SourceChips.ts"
import "../styles/acue.css"

const items = EPISTEMIC_REPORTS["07-architecture-transatlantique"]?.influence ?? []
type AcueInfluenceItem = (typeof items)[number]
type AcueObservation = AcueInfluenceItem["observations"][number]

const KIND_LABELS: Readonly<Record<AcueInfluenceItem["kind"], string>> = {
  part_budget: "Hypothèse A · Part du budget",
  influence: "Hypothèse B · Influence politique"
}

const KIND_CAVEATS: Readonly<Record<AcueInfluenceItem["kind"], string>> = {
  part_budget:
    "Le calcul reproduit l’estimation d’Aldrich à partir des montants de Rebattet. Les comptes du Mouvement et de l’ACUE restent à rapprocher.",
  influence:
    "Financer une campagne ne suffit pas à démontrer qu’on en a dicté le programme. L’absence d’instruction retrouvée ne suffit pas non plus à exclure une influence."
}

const ROLE_LABELS: Readonly<Record<string, string>> = {
  versement: "Versement",
  budget: "Budget",
  attribution: "Attribution",
  demande: "Demande",
  decision: "Décision",
  effet: "Effet",
  contact: "Contact",
  convergence: "Convergence",
  financement: "Financement",
  dependance: "Dépendance",
  coordination: "Coordination",
  instruction: "Instruction",
  controle: "Contrôle",
  objection: "Objection"
}

const roleLabel = (role: string): string => ROLE_LABELS[role] ?? role

const ObservationRow = <M>(
  h: Html.H<M>,
  obs: AcueObservation,
  onOpenSource: (id: string) => M
): View.Content<M, never> =>
  h.article.class("acue-obs").children(
    h.div.class("acue-obs-head").children(
      h.span.class("acue-role").children(roleLabel(obs.role)),
      h.span
        .class("acue-status", obs.primary ? "acue-status-primary" : "acue-status-reported")
        .children(obs.primary ? "Trace lue" : "Sans trace primaire lue")
    ),
    h.p.class("acue-obs-reading").children(
      obs.reading
    ),
    h.p.class("acue-obs-locator").children(`« ${obs.marker} » · ${obs.locator}`),
    PieceChip(h, obs.pieceId, onOpenSource),
    obs.page !== undefined && h.a.class("archive-quote-action")
      .attrs({ href: buildPieceHash(obs.pieceId, obs.page) })
      .children(`Lire la vue PDF ${obs.page} →`)
  )

const InfluenceItemView = <M>(
  h: Html.H<M>,
  item: AcueInfluenceItem,
  onOpenSource: (id: string) => M
): View.Content<M, never> =>
  h.details.class("acue-item").children(
    h.summary.children(
      h.span.class("acue-kind", `acue-kind-${item.kind}`).children(KIND_LABELS[item.kind]),
      h.span.class("acue-question").children(item.question)
    ),
    h.div.class("acue-item-body").children(
      h.p.class("acue-claim").children(
        h.span.class("kicker").children(`${item.claimId} · affirmation à réexaminer`),
        item.text
      ),
      h.p.class("acue-caveat").children(KIND_CAVEATS[item.kind]),
      item.observations.length > 0 &&
        h.div.class("acue-obs-list").children(
          ...item.observations.map((obs) => ObservationRow(h, obs, onOpenSource))
        ),
      item.gaps.length > 0 &&
        h.div.class("acue-gaps").children(
          h.span.class("acue-gaps-title").children(
            "Ce qui reste à documenter sur pièces"
          ),
          h.ul.children(
            ...item.gaps.map((gap) =>
              h.li.children(roleLabel(gap))
            )
          )
        ),
      h.dl.class("acue-epistemic").children(
        h.div.children(
          h.dt.children("Hypothèse alternative"),
          h.dd.children(item.alternative)
        ),
        h.div.children(
          h.dt.children("Comment vérifier"),
          h.dd.children(item.test)
        ),
        h.div.children(
          h.dt.children("Limite"),
          h.dd.children(item.limit)
        )
      )
    )
  )

interface AcueEvidenceProps<M> {
  readonly onOpenSource: (id: string) => M
}

export const AcueEvidence = <M>(
  h: Html.H<M>,
  { onOpenSource }: AcueEvidenceProps<M>
): View.Content<M, never> =>
  h.section.class("acue-evidence").children(
    h.div.class("acue-evidence-head").children(
      h.span.class("kicker").children("ACUE · Mouvement européen"),
      h.h2.class("annales-h2").children(
        "Qui finance ? Qui décide ?"
      ),
      h.p.class("annales-prose").children(
        "Deux affirmations du dossier portent le verdict initial « confirmé ». Dans les deux cas, les sources citées ne suffisent pas à vérifier toute la proposition. Ouvrez chaque question pour examiner les passages et les pièces à rechercher."
      )
    ),
    h.div.class("acue-items").children(
      ...items.map((item) => InfluenceItemView(h, item, onOpenSource))
    )
  )
