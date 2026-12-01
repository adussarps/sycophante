import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { BANQUE_DE_FRANCE_INQUIRY } from "../data/banqueDeFrance.ts"
import { SourceChipRow } from "./SourceChips.ts"

export const SyntheseMessage = UiSchema.TaggedEnum({
  ClickedSource: { sourceId: Schema.String },
  ClickedJumpTab: { tab: Schema.String }
})

export const SyntheseEvents = UiSchema.TaggedEnum({
  RequestedOpenSource: { sourceId: Schema.String },
  RequestedJumpTab: { tab: Schema.String }
})

const SyntheseDef = Html.component({
  name: "SyntheseView",
  model: Schema.Struct({}),
  message: SyntheseMessage,
  events: SyntheseEvents
})

export const SyntheseView = SyntheseDef.make({
  init: () => ({}),
  update: {
    ClickedSource: ($, { sourceId }) =>
      $.emit(SyntheseEvents.RequestedOpenSource({ sourceId })),
    ClickedJumpTab: ($, { tab }) =>
      $.emit(SyntheseEvents.RequestedJumpTab({ tab }))
  },
  view: (h) => {
    const inq = BANQUE_DE_FRANCE_INQUIRY
    const openSource = (sourceId: string) =>
      SyntheseMessage.ClickedSource({ sourceId })

    return h.div.class("view-synthese").children(
      h.header.class("hero").children(
        h.div.class("wrap").children(
          h.div.class("kicker").children(
            `Fiche d'enquête comparative · ${inq.periodLabel} · Mise à jour ${inq.updatedAt}`
          ),
          h.h1.class("hero-title").children(inq.title),
          h.p.class("hero-sub").children(inq.subtitle),
          h.div.class("question-box").children(
            h.div.class("question-box-label").children("Question falsifiable"),
            h.p.class("question-box-text").children(inq.question),
            h.div.class("question-meta-row").children(
              h.div.class("question-meta").children(
                h.span.class("meta-k").children("Indicateurs mesurés"),
                h.span.class("meta-v").children(inq.indicator)
              ),
              h.div.class("question-meta").children(
                h.span.class("meta-k").children("Critère de décidabilité"),
                h.span.class("meta-v").children(inq.decidabilityRule)
              )
            )
          ),
          h.div.class("epistemic-legend").children(
            h.span.class("legend-title").children("Règle du sycophante :"),
            h.span.class("badge", "badge-layer-trace").children("Trace primaire = preuve"),
            h.span.class("badge", "badge-layer-interpretation").children("Interprétation = testable"),
            h.span.class("badge", "badge-layer-memoire").children("Mémoire = objet d'étude"),
            h.span.class("legend-hint").children(
              "Chaque puce [BF-xxx] / [POL-xxx] / [P2-xxx] ouvre la source brute verbatim."
            )
          )
        )
      ),
      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("1. L'arc de la contrainte · Trois moments comparés sur pièces"),
          h.h2.children("Le pouvoir de la Banque change de signe selon les époques")
        ),
        h.div.class("arc-grid").children(
          ...inq.arc.map((item) =>
            h.article.class("arc-card", `arc-${item.direction}`).children(
              h.div.class("arc-top").children(
                h.span.class("milestone-date").children(item.period),
                h.span
                  .class(
                    "badge",
                    item.direction === "banque_vers_etat"
                      ? "badge-verdict-refute"
                      : "badge-layer-trace"
                  )
                  .children(item.directionLabel)
              ),
              h.h3.children(item.headline),
              h.p.children(item.proof),
              SourceChipRow(h, item.sourceIds, openSource)
            )
          )
        ),
        h.div.class("cta-strip").children(
          h.button
            .class("btn-primary")
            .attrs({ type: "button" })
            .on("click", SyntheseMessage.ClickedJumpTab({ tab: "principe" }))
            .children("Le principe : Law, levier sur l'or & monopole par la force →"),
          h.button
            .class("btn-secondary")
            .attrs({ type: "button" })
            .on("click", SyntheseMessage.ClickedJumpTab({ tab: "chiffres" }))
            .children("Graphiques Pôle 1 (1800–1815) →"),
          h.button
            .class("btn-secondary")
            .attrs({ type: "button" })
            .on("click", SyntheseMessage.ClickedJumpTab({ tab: "capital" }))
            .children("Fondateurs, intrigues & archives privées →"),
          h.button
            .class("btn-secondary")
            .attrs({ type: "button" })
            .on("click", SyntheseMessage.ClickedJumpTab({ tab: "pole2" }))
            .children("Pôle 2 (1924–1936) & 69 notes Lacroix-Riz →")
        )
      ),
      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("2. Architecture juridique lue sur pièces (1796–1936)"),
          h.h2.children("De la Caisse des comptes courants à la fin des « 200 familles »"),
          h.p.class("section-sub").children(
            "Sept étapes lues directement sur les textes normatifs et actes constitutifs. Cliquez sur « Lire le texte brut » pour ouvrir les articles verbatim."
          )
        ),
        h.div.class("milestone-grid").children(
          ...inq.milestones.map((m) =>
            h.article.class("milestone-card").children(
              h.div.class("milestone-head").children(
                h.span.class("milestone-date").children(m.date),
                h.span.class("milestone-tag").children(m.verdictTag)
              ),
              h.h3.class("milestone-title").children(m.title),
              h.div.class("milestone-nature").children(m.legalNature),
              h.dl.class("milestone-dl").children(
                h.dt.children("Portée"),
                h.dd.children(m.createsBank),
                h.dt.children("Gouvernance"),
                h.dd.children(m.governance),
                h.dt.children("Lien avec l'État"),
                h.dd.children(m.stateLink)
              ),
              h.div.class("milestone-foot").children(
                h.button
                  .class("btn-inline-source")
                  .attrs({ type: "button" })
                  .on("click", openSource(m.sourceId))
                  .children(`Lire la pièce brute (${m.sourceId}) →`)
              )
            )
          )
        )
      ),
      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("3. Verdict de l'enquête (état actuel du dossier)"),
          h.h2.children("Cinq conclusions étayées sur pièces")
        ),
        h.div.class("verdict-list").children(
          ...inq.verdictPoints.map((v) =>
            h.article.class("verdict-card").children(
              h.h3.children(v.title),
              h.p.class("verdict-statement").children(v.statement),
              h.p.class("verdict-detail").children(v.detail),
              SourceChipRow(h, v.sourceIds, openSource)
            )
          )
        )
      ),
      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("4. Doute, lacunes et salle de lecture"),
          h.h2.children("Ce que le dossier ne prouve pas encore"),
          h.p.class("section-sub").children(
            "Une lacune consignée est un résultat méthodologique ; une lacune cachée contamine toute l'enquête."
          )
        ),
        h.div.class("doubt-grid").children(
          ...inq.doubts.map((d) =>
            h.article.class("doubt-card").children(
              h.h3.children(d.title),
              h.p.children(d.explanation),
              h.p.class("doubt-next").children(
                h.strong.children("Vérification prévue : "),
                d.nextStep
              ),
              SourceChipRow(h, d.sourceIds, openSource)
            )
          )
        )
      )
    )
  }
})
