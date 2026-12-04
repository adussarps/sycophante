import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { BANQUE_DE_FRANCE_INQUIRY } from "../data/banqueDeFrance.ts"
import { LACROIX_RIZ_NOTES } from "../data/lacroixRizNotes.ts"
import { SourceChipRow } from "./SourceChips.ts"

const PoliceEraFilter = Schema.Literals(["all", "1800", "1805", "1806"])
type PoliceEraFilter = typeof PoliceEraFilter.Type

export const PoliceViewMessage = UiSchema.TaggedEnum({
  ClickedEra: { period: PoliceEraFilter },
  UpdatedQuery: { query: Schema.String },
  ClickedSource: { sourceId: Schema.String }
})

export const PoliceViewEvents = UiSchema.TaggedEnum({
  RequestedOpenSource: { sourceId: Schema.String }
})

const PoliceViewDef = Html.component({
  name: "PoliceView",
  model: Schema.Struct({
    period: PoliceEraFilter,
    query: Schema.String
  }),
  message: PoliceViewMessage,
  events: PoliceViewEvents
})

export const PoliceView = PoliceViewDef.make({
  init: () => ({
    period: "all" as PoliceEraFilter,
    query: ""
  }),
  update: {
    ClickedEra: ($, { period }) => $.evolve({ period }),
    UpdatedQuery: ($, { query }) => $.evolve({ query }),
    ClickedSource: ($, { sourceId }) =>
      $.emit(PoliceViewEvents.RequestedOpenSource({ sourceId }))
  },
  view: (h, model) => {
    const inq = BANQUE_DE_FRANCE_INQUIRY
    const openSource = (sourceId: string) =>
      PoliceViewMessage.ClickedSource({ sourceId })

    const filteredEmpire = inq.policeBulletins.filter(
      (p) => model.period === "all" || p.period === model.period
    )

    const policeNotesP2 = LACROIX_RIZ_NOTES.filter((n) => n.category === "police")
    const q = model.query.trim().toLowerCase()
    const filteredP2 = policeNotesP2.filter((n) => {
      if (q.length === 0) return true
      return `${n.id} ${n.cote} ${n.depot} ${n.claim} ${n.verif} ${n.dateDoc}`
        .toLowerCase()
        .includes(q)
    })

    return h.div.class("view-police").children(
      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("Archives de police · AN F/7, AF/IV & Préfecture de police"),
          h.h2.children("L'envers du décor : la rue, la Bourse et les rapports quotidiens des mouchards"),
          h.p.class("section-sub").children(
            "Le procès-verbal du Conseil général consigne la décision votée. Les bulletins de police consignent les files d'attente, les bruits de couloir, les cours de Bourse et les doubles jeux — à croiser avec les comptes et les lois."
          )
        ),
        h.div.class("two-col").children(
          h.article.class("card", "card-state-power").children(
            h.div.class("milestone-date").children("Ce que la police prouve vraiment"),
            h.h3.children("Faits matériels, paniques, cours de Bourse & doubles jeux hors-PV"),
            h.ul.class("fact-list").children(
              h.li.children("Les queues aux guichets (400 personnes dès 9 h), la décote des billets (-7 à -8 %) et la menace sur les farines de Paris (sept.–nov. 1805)."),
              h.li.children("L'arrestation de deux commissionnaires du président Perregaux dans la queue devant la Banque le 28 sept. 1805 — introuvable dans aucun PV."),
              h.li.children("La défiance anti-État des négociants en janv. 1800 et la chute de l'action à 1 077,50 F le 8 mai 1806, cinq jours avant le discours apaisant de Crétet.")
            ),
            SourceChipRow(h, ["POL-001", "POL-002"], openSource)
          ),
          h.article.class("card", "card-banque-power").children(
            h.div.class("milestone-date").children("Pièges & limites critiques"),
            h.h3.children("Incendie de 1871, rumeurs RG et dossiers tardifs (1941–1952)"),
            h.ul.class("fact-list").children(
              h.li.children("La Préfecture de police ne documente PAS 1800–1815 : ses archives antérieures à 1871 ont brûlé pendant la Commune. Pour l'Empire, tout est aux AN (série F/7 et AF/IV)."),
              h.li.children("Sur la planche originale de Fouché p. 103, Fouché lui-même corrige son préfet en marge : « Il y a exagération de plus des 11/12 »."),
              h.li.children("Entre les deux guerres, les fonds AN F/7 et Préfecture de police mêlent surveillance réelle des milieux financiers (Stavisky, 6 février 1934), rumeurs de place en mai 1936 et dossiers tardifs de la Libération (1941–1952).")
            ),
            SourceChipRow(h, ["POL-002", "BF-023"], openSource)
          )
        )
      ),
      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("1. Pôle 1 (1800–1806) · Bulletins secrets de Fouché à Napoléon & rapports Aulard"),
          h.h2.children("276 mentions de la Banque dans Fouché (1805–1806) : les sept pièces majeures"),
          h.p.class("section-sub").children(
            "Dépouillement direct des éditions d'Aulard (Paris sous le Consulat, t. 1, AN F/7) et d'Ernest d'Hauterive (La Police secrète du Premier Empire, t. 2, AN AF/IV)."
          )
        ),
        h.div.class("two-col").children(
          h.figure.class("arch-fig").children(
            h.a
              .attrs({
                href: "./images/facsimiles/fouche-bulletin-309-1805.jpg",
                target: "_blank",
                rel: "noopener noreferrer"
              })
              .children(
                h.img
                  .class("arch-img", "arch-img-tall")
                  .attrs({
                    src: "./images/facsimiles/fouche-bulletin-309-1805.jpg",
                    alt: "Fac-similé original du bulletin secret de Fouché n° 309 (28 sept. 1805, p. 103)",
                    loading: "lazy"
                  })
              ),
            h.figcaption.class("arch-cap").children(
              h.strong.children("Fac-similé original — Bulletin de Fouché n° 309 (p. 103) : "),
              "en haut, l'arrestation des deux commissionnaires de Perregaux et la justification de Laffitte ; en bas (note 1), Fouché corrige lui-même à la plume l'exagération de son préfet de police."
            )
          ),
          h.div.class("police-stack").children(
            h.div.class("filter-bar").children(
              h.div.class("filter-group").children(
                h.span.class("filter-label").children("Séquence :"),
                ...([
                  ["all", `Tous (${inq.policeBulletins.length})`],
                  ["1800", "Janvier 1800"],
                  ["1805", "Automne 1805"],
                  ["1806", "Mai 1806"]
                ] as const).map(([id, label]) =>
                  h.button
                    .class("filter-pill", model.period === id && "is-active")
                    .attrs({ type: "button" })
                    .on("click", PoliceViewMessage.ClickedEra({ period: id }))
                    .children(label)
                )
              )
            ),
            ...filteredEmpire.map((pb) =>
              h.article.class("police-card").children(
                h.div.class("police-head").children(
                  h.span.class("milestone-date").children(pb.date),
                  h.span.class("mono", "police-ref").children(pb.ref)
                ),
                h.h3.children(pb.title),
                h.blockquote.class("claim-quote").children(pb.quote),
                h.p.class("police-truth").children(
                  h.strong.children("Hors-PV : "),
                  pb.hiddenTruth
                ),
                h.p.class("police-caution").children(
                  h.strong.children("Critique : "),
                  pb.caution
                ),
                SourceChipRow(h, [pb.sourceId], openSource)
              )
            )
          )
        )
      ),
      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("2. Entre-deux-guerres & Libération (1925–1952) · Fonds AN F/7 & Préfecture de police"),
          h.h2.children("Surveillance des banques, Stavisky, 6 février 1934, rumeurs de mai 1936 et dossiers « Synarchie »"),
          h.p.class("section-sub").children(
            "Inventaire de 27 cotes de police repérées sur la période (AN F/7 et Préfecture de police) : précieux pour saisir le climat politique et les bruits de couloir (Stavisky F/7/14668, 6 février F/7/13308, rapport Chavin 1941 et dossiers de la Libération F/7/15343), mais insuffisants seuls pour établir une décision monétaire."
          )
        ),
        h.div.class("filter-bar").children(
          h.div.class("filter-search").children(
            h.input
              .class("search-input")
              .attrs({
                type: "search",
                placeholder: "Filtrer les 27 cotes de police (ex. F7 13983, Synarchie, 1952, Lazard, Bâle…)",
                value: model.query,
                "aria-label": "Filtrer les 27 notes policières"
              })
              .on("input", ({ value }) =>
                PoliceViewMessage.UpdatedQuery({ query: value })
              )
          )
        ),
        h.div.class("result-count").children(
          `${filteredP2.length} cote${filteredP2.length > 1 ? "s" : ""} policière${filteredP2.length > 1 ? "s" : ""} affichée${filteredP2.length > 1 ? "s" : ""} sur ${policeNotesP2.length}`
        ),
        h.div.class("table-scroll").children(
          h.table.class("data-table", "lr-table").children(
            h.thead.children(
              h.tr.children(
                h.th.children("ID / Date"),
                h.th.children("Dépôt & Cote"),
                h.th.children("Contenu invoqué"),
                h.th.children("Critique & statut")
              )
            ),
            h.tbody.children(
              ...filteredP2.map((n) =>
                h.tr.children(
                  h.td.class("mono").children(
                    h.strong.children(n.id),
                    h.div.class("lr-note-loc").children(n.dateDoc)
                  ),
                  h.td.children(
                    h.span.class("badge", "badge-verdict-refute").children(n.depot),
                    h.div.class("lr-cote").children(n.cote)
                  ),
                  h.td.children(n.claim),
                  h.td.children(n.verif)
                )
              )
            )
          )
        )
      )
    )
  }
})
