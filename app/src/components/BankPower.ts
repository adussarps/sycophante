import type { Html } from "@effect/ui/html"
import { DOSSIER01_ENTRY } from "../data/dossier01Content.ts"
import { buildPieceHash } from "../framework/supportBadge.ts"
import { EPISTEMIC_REPORTS } from "../generated/epistemicReport.ts"
import { PieceChip } from "./SourceChips.ts"
import "../styles/bank-power.css"

const inquiry = EPISTEMIC_REPORTS["01-banque-de-france-1796-1945"]?.power
const _number = (n: number) => n.toLocaleString("fr-FR")
const gaps = new Map([
  ["registre", "registre nominatif"], ["presence", "feuille de présence"],
  ["vote", "délibération sur un crédit précis"], ["paiement", "écritures de paiement"],
  ["concertation", "action concertée"], ["parente", "liens de parenté"],
  ["regle", "règle applicable"], ["compte", "compte de distribution"]
])

export const BankPower = <M>(h: Html.H<M>, onOpen: (id: string) => M) => {
  if (!inquiry) throw new Error("Rapport sur le pouvoir à la Banque absent")
  const { members, holders, represented, shares, memberTenths, shareTenths, pieceId } = inquiry.estimate
  return h.section.class("bank-power").children(
    h.div.class("bank-folio").children(
        h.span.children(`Dossier ${DOSSIER01_ENTRY.code} / ${DOSSIER01_ENTRY.title}`),
      h.span.children("Enquête en cours")
    ),
    h.div.class("bank-lead").children(
      h.header.children(
        h.h1.children(DOSSIER01_ENTRY.question),
        h.p.children(DOSSIER01_ENTRY.answer),
        h.div.class("bank-locator").children("Le poids des deux cents · 1895–1896"),
        h.div.class("bank-measures").children(
          ...([
            [memberTenths, "des actionnaires", `${_number(members)} places pour ${_number(holders)} actionnaires`],
            [shareTenths, "du capital", `Environ ${_number(represented)} actions sur ${_number(shares)}`]
          ] as const).map(([tenths, label, basis]) => h.div.children(
            h.strong.children(`≈ ${_number(tenths / 10)} %`),
            h.span.children(label),
            h.small.children(basis)
          ))
        ),
        h.details.class("bank-method").children(
          h.summary.children("Vérifier les chiffres · Neymarck, 1896"),
          h.p.children(
            `En 1895, Neymarck recense ${_number(holders)} actionnaires. Il estime en 1896 que le collège représente environ ${_number(represented)} titres, sans préciser la date du décompte. Les deux rapports sont arrondis au dixième de point.`
          ),
          h.p.children("Ces proportions ne mesurent ni la présence aux réunions, ni les votes exprimés, ni la fortune de familles identifiées."),
          PieceChip(h, pieceId, onOpen),
          h.a.attrs({ href: buildPieceHash(pieceId) }).children("Lire le relevé du § VII →")
        )
      ),
      h.figure.children(
        h.img.attrs({
          src: "./archives/facsimiles/ag-banque-1852.webp",
          alt: "Les actionnaires réunis autour d’une longue table sous la voûte de la galerie.",
          width: "946", height: "1081"
        }),
        h.figcaption.children("Assemblée générale, 1852 · Gravure ", PieceChip(h, "BF-031", onOpen))
      )
    ),
    h.h2.children("Du titre de propriété à la décision",
      h.a.attrs({ href: "#edition/frise" }).children("Frise des preuves →"),
      h.a.attrs({ href: "#atlas" }).children("Atlas des acteurs →")
    ),
    ...inquiry.cases.map(({ id, question, answer, links, next, gaps: missing }, i) =>
      h.details.class("bank-question").attrs({ "data-question": id }).children(
        h.summary.children(
          h.span.class("bank-index").children(`0${i + 1}`),
          h.strong.children(question),
          h.span.class("bank-answer").children(answer)
        ),
        h.div.class("bank-records").children(
          ...links.map(({ role, pieceId: source, locator, marker, reading, page }) =>
            h.article.children(
              h.div.class("bank-locator").children(locator),
              h.p.children(reading),
              page !== undefined && h.blockquote.children(`« ${marker} »`),
              PieceChip(h, source, onOpen, undefined, page),
              h.a.attrs({ href: buildPieceHash(source, page) })
                .children(page !== undefined ? `Lire la page ${page} →` : role === "piste" ? "Voir la notice →" : "Lire le relevé →")
            )
          ),
          missing.length > 0 && h.aside.children(
            h.strong.children(`À vérifier : ${missing.map((gap) => gaps.get(gap) ?? gap).join(" et ")}.`),
            " ", next
          )
        )
      )
    )
  )
}
