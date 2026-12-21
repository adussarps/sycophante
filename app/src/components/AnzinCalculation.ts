import type { Html } from "@effect/ui/html"
import { EPISTEMIC_REPORTS } from "../generated/epistemicReport.ts"
import { SourceChipRow } from "./SourceChips.ts"

const report = EPISTEMIC_REPORTS["00-law-caisse-escompte-assignats-1716-1797"]
const anzin = report?.conversions?.["anzin-1795"]
if (!anzin) throw new Error("Simulation d’Anzin absente de l’export du modèle")

const questionLabels = new Map([
  ["cout", "Coût d’acquisition"],
  ["decote", "Décote sur le marché"],
  ["benefice", "Bénéfice réalisé"]
])
const evidenceLabels = new Map([
  ["acte", "minute du rachat"],
  ["versements", "quittances datées"],
  ["comparable", "prix local comparable"],
  ["cessionNette", "compte net de cession, frais compris"]
])
const number = new Intl.NumberFormat("fr-FR")
const decimal = new Intl.NumberFormat("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 4 })

interface AnzinProps<M> {
  readonly period: string | null
  readonly onSelect: (period: string) => M
  readonly onOpenSource: (id: string) => M
}

export const AnzinCalculation = <M>(h: Html.H<M>, { period, onSelect, onOpenSource }: AnzinProps<M>) => {
  const selected = period ?? anzin.mainPeriod
  const scenario = anzin.periods[selected]!
  const nominal = number.format(anzin.nominalLivres)
  const { acte, bareme } = anzin.inputs
  return h.details.class("anzin").children(
    h.summary.children("Refaire le calcul · Mines d’Anzin, 1795"),
    h.div.class("anzin-sheet").children(
      h.div.class("kicker").children(`Cas ${anzin.rowId} · Nord · Simulation`),
      h.h3.children(`Que valent ${nominal} livres en assignats ?`),
      h.p.children("Supposons que le nominal ait été réglé en une fois. Que change le choix du mois ?"),
      h.div.class("filter-bar").attrs({ role: "group", "aria-label": "Mois du barème de la Seine" }).children(
        ...Object.entries(anzin.periods).map(([key, { label }]) =>
          h.button.class("pill", key === selected && "is-active")
            .attrs({ type: "button", "aria-pressed": key === selected ? "true" : "false" })
            .on("click", onSelect(key))
            .children(label, key === anzin.mainPeriod ? " · cas publié" : " · variante")
        )
      ),
      h.div.attrs({ "aria-live": "polite" }).children(
        h.p.children(selected === anzin.mainPeriod
          ? "Juillet est le mois de la cession signalée, pas une date de paiement établie."
          : "Juin sert à tester l’effet du calendrier. L’avance rapportée en juin n’est pas un versement attesté du nominal."),
        h.div.class("anzin-bounds").children(
          ...scenario.bounds.map(({ bps, metal, rounded, gapBps }) =>
            h.div.children(
              h.span.children(`${nominal} × ${decimal.format(bps / 100)} %`),
              h.strong.children(`${decimal.format(metal)} l. métal`),
              h.span.children(`À la livre près : ${number.format(rounded)} l.`),
              h.span.children(`Écart au nominal : ${decimal.format(gapBps / 100)} %`)
            )
          )
        )
      ),
      h.p.children("Écart = 100 % moins le taux de conversion. Les demi-livres sont arrondies vers le haut."),
      anzin.proxy && h.p.class("evidence-limit").children(anzin.limit),
      h.h4.children("Ce qui manque pour conclure"),
      h.dl.children(
        ...Array.from(questionLabels, ([key, label]) => {
          const missing = anzin.gaps.filter((gap) => gap.question === key)
          return h.div.children(
            h.dt.children(label),
            h.dd.children(missing.length
              ? missing.map((gap) => evidenceLabels.get(gap.missing) ?? gap.missing).join(", ")
              : "Pièces à confronter avant toute conclusion")
          )
        })
      ),
      h.p.children(
        h.a.attrs({ href: "./archives/series/biens-nationaux-1791-1798.csv" })
          .children(`CSV · id ${anzin.rowId} · montant_reference`),
        ` · ${acte.locator}.`
      ),
      h.p.children(`${bareme.locator}, ligne « ${scenario.label} ». La page du tableau original reste à vérifier.`),
      h.p.children(
        "À rapprocher, sans les additionner : les 2 200 000 livres d’avance attribuées à Périer et les 2 418 505 livres rapportées pour les parts confisquées dans ",
        h.a.attrs({ href: "https://fr.wikisource.org/wiki/Page:Jaur%C3%A8s_-_Histoire_socialiste,_V.djvu/262" })
          .children("l’Histoire socialiste, t. V, p. 262"),
        ". Ces montants ne remplacent pas le nominal du cas 14."
      ),
      SourceChipRow(h, [acte.pieceId, bareme.pieceId], onOpenSource)
    )
  )
}
