import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { LACROIX_RIZ_NOTES } from "../data/lacroixRizNotes.ts"
import { BORDEREAU_ENTRIES } from "../generated/archiveMirrors.ts"
import { LayerBadge, PieceChip, StatusBadge } from "./SourceChips.ts"

export const MethodeMessage = UiSchema.TaggedEnum({
  ClickedSource: { sourceId: Schema.String }
})

export const MethodeEvents = UiSchema.TaggedEnum({
  RequestedOpenSource: { sourceId: Schema.String }
})

const MethodeDef = Html.component({
  name: "MethodeView",
  props: Schema.Struct({}),
  model: Schema.Struct({}),
  message: MethodeMessage,
  events: MethodeEvents
})

interface PalierStep {
  readonly status: "cite" | "localise" | "lu" | "confronte"
  readonly done: string
  readonly allows: string
}

const SAME_COTE_PALIERS: ReadonlyArray<PalierStep> = [
  {
    status: "cite",
    done: "On a relevé la cote dans les notes 41 (p. 5) et 70 (p. 9) d'Annie Lacroix-Riz (2016) sans consulter ni le catalogue ni le document.",
    allows:
      "Autorise seulement à écrire : « L'auteure invoque cette séance pour affirmer que les régents posent des conditions aux avances. » N'autorise rien sur le contenu du registre."
  },
  {
    status: "localise",
    done: "On a vérifié l'existence de la séance dans le catalogue en ligne des Archives historiques de la Banque de France (1069201116 AR 64, Registre 126, permalien Ark), sans ouvrir le PDF.",
    allows:
      "Autorise à écrire : « La séance 25 existe à cette cote et date du 22 mai 1936. » N'autorise rien sur les votes ni sur les paroles prononcées."
  },
  {
    status: "lu",
    done: "On a ouvert le fichier numérisé (PVCG19360522.pdf, pp. 235–246) et transcrit le texte intégral des délibérations.",
    allows:
      "Autorise à écrire : « Le Conseil général vote à l'unanimité +1,5 milliard de réescompte ; le gouverneur Tannery indique qu'il n'a pas encore rencontré Vincent Auriol, absent de Paris. »"
  },
  {
    status: "confronte",
    done: "On a rapproché le procès-verbal lu des phrases construites dessus dans les notes 41 et 70, et vérifié l'absence de mention de conditions dans les pages 235–246.",
    allows:
      "Autorise à écrire : « L'auteure date à tort la séance 25 du 28 mai en note 41, attribue à Auriol une demande portée par Régnier et ajoute hors guillemets des conditions absentes du registre. »"
  }
]

interface GlossaryTerm {
  readonly term: string
  readonly definition: string
  readonly example: string
  readonly sourceId?: string
}

const DOSSIER01_BORDEREAU_COUNT = BORDEREAU_ENTRIES.filter((e) =>
  e.dossier.startsWith("01-")
).length

const GLOSSARY_TERMS: ReadonlyArray<GlossaryTerm> = [
  {
    term: "Cote",
    definition:
      "Adresse matérielle d'un document dans un dépôt d'archives (fonds, carton ou registre, folio ou page). Elle permet à n'importe quel lecteur de retrouver la pièce exacte sans passer par l'auteur qui la mentionne.",
    example:
      "1069201116 AR 2, Registre 3, f° 276–279 désigne le procès-verbal du Conseil général de la Banque de France du 24 septembre 1805.",
    sourceId: "BF-017"
  },
  {
    term: "Bordereau",
    definition:
      "Inventaire tabulaire qui recense toutes les pièces d'un dossier, leur cote, leur dépôt, leur palier de lecture et l'écart constaté avec les récits. C'est l'unique source de vérité du corpus.",
    example:
      `Le bordereau du Dossier 01 recense ${DOSSIER01_BORDEREAU_COUNT} pièces principales et un bordereau complémentaire de ${LACROIX_RIZ_NOTES.length} notes pour le contrôle d'Annie Lacroix-Riz.`
  },
  {
    term: "Écart",
    definition:
      "Différence vérifiée entre ce qu'un récit courant (mémoire institutionnelle ou essai historique) affirme et ce que dit la pièce originale une fois ouverte. Chaque fiche de source nomme cet écart explicitement.",
    example:
      "Henri Guillemin attribue à la loi du 22 avril 1806 un gouverneur sans pouvoir ; le texte de l'article 19 donne au gouverneur un veto absolu sur toute délibération.",
    sourceId: "BF-003"
  },
  {
    term: "Palier",
    definition:
      "Degré effectif d'examen d'une pièce, de cité (lu chez un autre auteur) à confronté (lu sur l'original et comparé aux récits). Un fait n'acquiert valeur de preuve qu'à partir du palier lu.",
    example:
      "Les 27 notes de police citées par Annie Lacroix-Riz restent au palier cité tant que les cartons F/7 des Archives nationales ne sont pas ouverts."
  },
  {
    term: "Commensurabilité",
    definition:
      "Vérification des conditions qui autorisent, ou limitent, la comparaison entre deux périodes éloignées (régime monétaire, profondeur du marché financier, doctrine de l'institution).",
    example:
      "Comparer septembre 1805 et avril 1925 exige de rappeler que 1805 obéit à une contrainte physique d'encaisse métallique tandis que 1925 se joue sous cours forcé autour d'un plafond légal.",
    sourceId: "P2-001"
  },
  {
    term: "Seigneuriage",
    definition:
      "Revenu net dégagé par l'émission de monnaie lorsque le coût de fabrication et de garantie est inférieur au rendement des créances acquises en contrepartie. L'enjeu politique porte sur son partage entre actionnaires privés et Trésor.",
    example:
      "À partir de la loi du 17 novembre 1897, la République prélève une redevance sur la circulation productive ; en 1913, impôts et redevance atteignent 18,13 millions contre 36,50 millions de dividendes nets.",
    sourceId: "BF-031"
  },
  {
    term: "Répression financière",
    definition:
      "Ensemble de règles administratives (planchers de bons du Trésor imposés aux banques, encadrement du crédit, contrôle des changes) qui orientent l'épargne domestique vers la dette publique à taux administré.",
    example:
      "De 1945 à 1967, le circuit du Trésor contraint les banques commerciales à détenir un plancher de bons du Trésor, ce qui finance l'État sans recourir à la création monétaire illimitée.",
    sourceId: "MOD-001"
  },
  {
    term: "Verbatim",
    definition:
      "Transcription littérale d'un passage lu directement sur la pièce originale ou son fac-similé, avec renvoi exact à l'article, au folio ou à la page. Une notice de catalogue ou un résumé d'historien n'est jamais un verbatim.",
    example:
      "« Nulle délibération ne pourra être exécutée, si elle n'est revêtue de la signature du gouverneur » (loi du 22 avril 1806, art. 19).",
    sourceId: "BF-003"
  }
]

export const MethodeView = MethodeDef.make({
  init: () => ({}),
  update: {
    ClickedSource: ($, { sourceId }) =>
      $.emit(MethodeEvents.RequestedOpenSource({ sourceId }))
  },
  view: (h) =>
    h.article.class("methode-page").children(
      h.div.class("wrap", "reading-wrap").children(
        h.header.class("section-q-header").children(
          h.div.class("section-q-kicker").children("Discipline d'enquête"),
          h.h1.class("section-q-title").children("Méthode"),
          h.p.class("section-q-question").children(
            "Comment distingue-t-on ce qui est prouvé sur pièce de ce qui est interprété ou raconté ?"
          ),
          h.div.class("section-q-answer").children(
            h.p.children(
              "Tout énoncé du site est rattaché à un étage épistémique, à une cote précise et à un palier de lecture. Ce qui n'a pas été ouvert n'est jamais cité comme un fait établi."
            )
          )
        ),

        // 1. Les trois étages
        h.section.class("methode-section").children(
          h.h2.class("methode-h2").children("Les trois étages"),
          h.div.class("etages-list").children(
            h.div.class("etage-row").children(
              h.div.class("etage-row-head").children(
                LayerBadge(h, "trace"),
                h.h3.children("Trace")
              ),
              h.p.children(
                h.strong.children("Ce que c'est : "),
                "le document daté produit par une institution, une juridiction ou un acteur au moment des faits (loi, décret, procès-verbal, bilan comptable, lettre, bulletin de police). C'est la seule chose qui prouve."
              ),
              h.p.class("etage-not").children(
                h.strong.children("Ce que ce n'est pas : "),
                "une synthèse rétrospective, un discours commémoratif ou un résumé de seconde main. Même une trace primaire a un périmètre strict : un bulletin de police prouve ce que la police surveillait, non la comptabilité d'une banque."
              )
            ),
            h.div.class("etage-row").children(
              h.div.class("etage-row-head").children(
                LayerBadge(h, "interpretation"),
                h.h3.children("Interprétation")
              ),
              h.p.children(
                h.strong.children("Ce que c'est : "),
                "l'énoncé qu'un historien, un économiste ou le rédacteur d'un dossier construit à partir d'un ensemble de pièces. Elle sert à formuler une question, à relier des dates et à orienter le repérage de cotes."
              ),
              h.p.class("etage-not").children(
                h.strong.children("Ce que ce n'est pas : "),
                "une preuve autonome. Une interprétation tient exactement autant que les pièces qu'elle cite et cède dès qu'un document lu la dément."
              )
            ),
            h.div.class("etage-row").children(
              h.div.class("etage-row-head").children(
                LayerBadge(h, "memoire"),
                h.h3.children("Mémoire")
              ),
              h.p.children(
                h.strong.children("Ce que c'est : "),
                "le récit qu'une institution, un dirigeant ou une lignée compose après coup sur son propre passé (discours d'anniversaire, notice de site officiel, mémoires personnels)."
              ),
              h.p.class("etage-not").children(
                h.strong.children("Ce que ce n'est pas : "),
                "une source sur les événements racontés. La mémoire est un objet d'étude : elle renseigne sur ce que l'institution souhaite montrer, lisser ou taire."
              )
            )
          )
        ),

        // 2. Les quatre paliers sur une même cote
        h.section.class("methode-section").children(
          h.h2.class("methode-h2").children("Les quatre paliers sur une même cote"),
          h.div.class("palier-cote-banner").children(
            h.div.class("palier-cote-info").children(
              h.span.class("palier-cote-label").children("Cote témoin"),
              h.span
                .class("mono")
                .children(
                  "Archives historiques de la Banque de France, 1069201116 AR 64, Registre 126, séance 25 du 22 mai 1936, pp. 235–246"
                )
            ),
            PieceChip(
              h,
              "P2-002",
              (id) => MethodeMessage.ClickedSource({ sourceId: id })
            )
          ),
          h.div.class("table-scroll").children(
            h.table.class("data-table", "palier-table").children(
              h.thead.children(
                h.tr.children(
                  h.th.children("Palier"),
                  h.th.children("Ce qui a été fait"),
                  h.th.children("Ce que la ligne autorise à écrire")
                )
              ),
              h.tbody.children(
                ...SAME_COTE_PALIERS.map((step) =>
                  h.tr.children(
                    h.td.children(StatusBadge(h, step.status)),
                    h.td.children(step.done),
                    h.td.children(step.allows)
                  )
                )
              )
            )
          ),
          h.blockquote.class("methode-key-rule").children(
            "Une cote citée prouve qu'un auteur l'a lue ; elle ne prouve rien du document."
          )
        ),

        // 3. Glossaire des 8 mots manquants
        h.section.class("methode-section").children(
          h.h2.class("methode-h2").children("Glossaire méthodologique"),
          h.dl.class("glossary-list").children(
            ...GLOSSARY_TERMS.map((item) =>
              h.div.class("glossary-entry").children(
                h.dt.class("glossary-term").children(item.term),
                h.dd.class("glossary-def").children(
                  h.p.children(item.definition),
                  h.p.class("glossary-example").children(
                    h.strong.children("Exemple du corpus : "),
                    item.example,
                    item.sourceId !== undefined && " ",
                    item.sourceId !== undefined &&
                      PieceChip(
                        h,
                        item.sourceId,
                        (id) => MethodeMessage.ClickedSource({ sourceId: id })
                      )
                  )
                )
              )
            )
          )
        )
      )
    )
})
