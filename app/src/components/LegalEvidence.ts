import type { Html } from "@effect/ui/html"
import { buildPieceHash } from "../framework/supportBadge.ts"
import type { LEGAL_PROOFS } from "../generated/legalProofs.ts"
import { PieceChip, VerdictBadge } from "./SourceChips.ts"

const directions = {
  contexte: "Contexte juridique",
  contredit: "Contredit l’affirmation",
  appuie: "Appuie l’affirmation",
  nuance: "Nuance l’affirmation"
}

interface EvidenceProps<M> {
  readonly proof: (typeof LEGAL_PROOFS)[keyof typeof LEGAL_PROOFS]
  readonly onOpenSource: (id: string) => M
}

export const LegalEvidence = <M>(h: Html.H<M>, { proof, onOpenSource }: EvidenceProps<M>) =>
  h.section.class("legal-proof").children(
    h.div.class("legal-proof-head").children(
      h.span.class("kicker").children("Affirmation à vérifier"),
      VerdictBadge(h, proof.verdict, proof.verdict === "refute" ? "Réfutée sur les textes" : "Confirmée sur les textes")
    ),
    h.h2.children(proof.text),
    h.details.children(
      h.summary.children("Examiner cette affirmation"),
      h.p.class("legal-proof-scope").children(`${proof.scope} · ${proof.author}`),
      ...Object.values(proof.links).map((link) => {
        const [before, after] = link.quote.split(link.focus)
        return h.article.class("legal-proof-link").children(
          h.div.class("legal-proof-head").children(
            h.span.class("kicker").children(directions[link.direction]),
            PieceChip(h, link.pieceId, onOpenSource, undefined, link.page)
          ),
          h.h3.children(link.locator),
          h.blockquote.children("« ", before, h.mark.children(link.focus), after, " »"),
          h.p.children(link.reason),
          h.div.class("legal-proof-foot").children(
            h.a.class("archive-quote-action")
              .attrs({ href: buildPieceHash(link.pieceId, link.page) })
              .children(`Lire la page ${link.printedPage} · vue PDF ${link.page} →`),
            h.details.children(
              h.summary.children("Copie consultée"),
              h.p.children(link.depot, " · ", link.cote),
              h.a.attrs({ href: `./archives/pdf/${link.file}#page=${link.page}`, target: "_blank", rel: "noopener" })
                .children(`${link.edition} ↗`),
              h.code.children(`SHA-256 : ${link.sha256}`)
            )
          )
        )
      }),
      h.div.class("evidence-limit").children(
        h.span.class("evidence-tag-limit").children("Limite et condition de révision"),
        h.p.children(proof.limit, " ", proof.reopenIf),
        h.p.class("mono").children(`${proof.id} · Relecture indépendante à faire`)
      )
    )
  )
