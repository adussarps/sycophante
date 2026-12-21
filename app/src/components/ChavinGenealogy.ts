import type { Html } from "@effect/ui/html"
import { EPISTEMIC_REPORTS } from "../generated/epistemicReport.ts"
import { PieceChip } from "./SourceChips.ts"

const scenario = EPISTEMIC_REPORTS["03-synarchie"]?.genealogies?.find((g) => g.thesisId === "TH-02")
if (!scenario) throw new Error("Filiation Chavin absente du rapport de la thèse TH-02")
const byId = new Map(scenario.passages.map((p) => [p.key, p]))
const kindLabels = {
  repere: "Rapport de référence",
  origine_inconnue: "Origine à établir",
  copie: "Copie signalée",
  transmission: "Transmission signalée",
  citation: "Citation signalée",
  traduction: "Traduction attribuée"
}

interface ChavinProps<M> {
  readonly without: boolean
  readonly onSelect: (without: boolean) => M
  readonly openSource: (id: string) => M
}

export const ChavinGenealogy = <M>(h: Html.H<M>, { without, onSelect, openSource }: ChavinProps<M>) => {
  const { before, after, passages, citationOnlyRemaining } = scenario
  const current = without ? after : before
  return h.section.class("wrap", "section-block", "chavin").children(
    h.div.class("section-head").children(
      h.div.class("kicker").children("3 bis · Filiation documentaire · TH-02"),
      h.h2.children("Que reste-t-il sans le rapport Chavin ?"),
      h.p.class("section-sub").children(
        "Thèse examinée : ", scenario.title, ". Nous retirons à titre d’essai le rapport et les passages qui en dépendent selon nos fiches. Les objections et le verdict restent inchangés."
      )
    ),
    h.div.class("chavin-ledger").children(
      h.div.class("filter-bar").attrs({ role: "group", "aria-label": "Périmètre des appuis" }).children(
        ...[false, true].map((omit) =>
          h.button.class("pill", omit === without && "is-active")
            .attrs({ type: "button", "aria-pressed": omit === without ? "true" : "false" })
            .on("click", onSelect(omit))
            .children(omit ? "Sans Chavin" : "Tous les appuis")
        )
      ),
      h.div.class("chavin-counts").attrs({ "aria-live": "polite", "aria-atomic": "true" }).children(
        h.div.children(h.strong.children(`${current.observations} / ${before.observations}`), "passages retenus"),
        h.div.children(h.strong.children(`${current.pieces.length} / ${before.pieces.length}`), "fiches représentées"),
        h.div.children(h.strong.children(String(current.readTraces.length)), "traces lues parmi les appuis")
      ),
      h.p.class("essay-p").children(
        without
          ? "Les reprises de la liste des RG restent visibles. Elles ne constituent pas de nouveaux témoignages. Une origine inconnue ne garantit pas l’indépendance."
          : "Une même fiche peut réunir des documents différents. Dans SYN-021, les copies OSS du rapport et le résumé attribué à la note Martin ne suivent pas la même piste."
      ),
      h.div.class("chavin-rows").children(
        ...passages.filter((p) => p.support).map((p) => {
          const parent = p.parent ? byId.get(p.parent) : undefined
          const excluded = without && p.removed
          return h.div.class("chavin-row", excluded && "is-excluded").children(
            PieceChip(h, p.pieceId, openSource, p.status),
            h.details.children(
              h.summary.children(p.label),
              h.p.children(p.locator),
              h.p.class("chavin-marker").children("Repère dans la fiche : « ", p.marker, " »"),
              parent && h.p.children("Source signalée : ", parent.label, " ", PieceChip(h, parent.pieceId, openSource, parent.status)),
              parent && p.unknown && h.p.children("Plus en amont, l’origine reste inconnue."),
              p.retrospective && h.p.children(
                `Récit rétrospectif : ${p.retrospective.written.slice(0, 4)} à propos de ${p.retrospective.end.slice(0, 4)}.`
              )
            ),
            h.span.class("chavin-kind").children(excluded ? "Écarté · " : "", kindLabels[p.kind])
          )
        })
      ),
      h.p.class("essay-p").children(
        `En écartant toute fiche reliée à Chavin par le graphe de citations, il en resterait ${citationOnlyRemaining.length} sur ${before.pieces.length}. En distinguant les passages, il en reste ${after.pieces.length}. Ce sont des pistes de recherche, pas autant de confirmations.`
      ),
      h.p.class("evidence-limit").children(
        "La note des RG et l’article d’Action datent de 1945. Ils rapportent une fondation en 1922 ; ils n’en sont ni la cause ni des pièces contemporaines. Pour trancher, il faudrait retrouver la note de la Préfecture invoquée par les RG, identifier l’étude anonyme et confronter les originaux."
      )
    )
  )
}
