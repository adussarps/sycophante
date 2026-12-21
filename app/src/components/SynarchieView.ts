import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import {
  SYNARCHIE_CLAIMS,
  SYNARCHIE_FOREIGN,
  SYNARCHIE_REAL_VS_MYTH,
  SYNARCHIE_SOURCES,
  SYNARCHIE_TIMELINE,
  SYNARCHIE_USES
} from "../data/synarchieData.ts"
import { ChavinGenealogy } from "./ChavinGenealogy.ts"
import { EpistemicAuditSection } from "./EpistemicAuditSection.ts"
import { SourceChipRow, StatusBadge, VerdictBadge } from "./SourceChips.ts"

export const SynarchieMessage = UiSchema.TaggedEnum({
  SelectedChavinScenario: { without: Schema.Boolean },
  ClickedSource: { sourceId: Schema.String }
})

export const SynarchieEvents = UiSchema.TaggedEnum({
  RequestedOpenSource: { sourceId: Schema.String }
})

const SynarchieDef = Html.component({
  name: "SynarchieView",
  model: Schema.Struct({ withoutChavin: Schema.Boolean }),
  message: SynarchieMessage,
  events: SynarchieEvents
})

const SOURCE_COUNT = SYNARCHIE_SOURCES.length

export const SynarchieView = SynarchieDef.make({
  init: () => ({ withoutChavin: false }),
  update: {
    SelectedChavinScenario: ($, { without }) => $.evolve({ withoutChavin: without }),
    ClickedSource: ($, { sourceId }) =>
      $.emit(SynarchieEvents.RequestedOpenSource({ sourceId }))
  },
  view: (h, model) => {
    const openSource = (sourceId: string) =>
      SynarchieMessage.ClickedSource({ sourceId })

    return h.div.class("page-section").children(
      h.section.class("wrap", "hero").children(
        h.div.class("hero-kicker").children(
          "Dossier 03 · La synarchie · 1880–2025"
        ),
        h.h1.class("hero-title").children(
          "La synarchie, ou le complot introuvable"
        ),
        h.p.class("hero-lead").children(
          "Un mot du XIXe siècle, une utopie théocratique publique, un mythe de 1941, des réseaux d'élites bien réels : le dossier sépare quatre objets que le vocabulaire courant confond. La question n'est pas de savoir si les élites avaient de l'influence — elles en avaient — mais si elles formaient une société secrète unifiée, fondée en 1922, dotée d'un programme, d'une direction et d'une capacité d'exécution. Les pièces manquent."
        ),
        h.div.class("kpi-strip", "mt-16").children(
          h.div.class("kpi").children(
            h.span.class("kpi-label").children("Date alléguée du MSE"),
            h.span.class("kpi-val").children("1922"),
            h.span.class("kpi-sub").children(
              "Aucun acte de fondation, aucun statut, aucun registre retrouvé"
            )
          ),
          h.div.class("kpi").children(
            h.span.class("kpi-label").children("Rapport dit « Chavin »"),
            h.span.class("kpi-val").children("22 p."),
            h.span.class("kpi-sub").children(
              "Rédigé par Raoul Husson, approprié par Chavin, diffusé en juillet 1941"
            )
          ),
          h.div.class("kpi").children(
            h.span.class("kpi-label").children("Liste RG de 1945"),
            h.span.class("kpi-val").children("11 / 12"),
            h.span.class("kpi-sub").children(
              "Le douzième « fondateur » est inconnu ; la note de la PP est « à retrouver »"
            )
          ),
          h.div.class("kpi").children(
            h.span.class("kpi-label").children("Statuts du MSE"),
            h.span.class("kpi-val").children("0"),
            h.span.class("kpi-sub").children(
              "Aucun procès-verbal, aucune correspondance interne, aucune corroboration indépendante"
            )
          )
        )
      ),

      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("1. Le mot avant le mythe"),
          h.h2.children(
            "La synarchie est d'abord une doctrine publique, pas une société secrète"
          ),
          h.p.class("section-sub").children(
            "Le mot vient du grec sunarkhia, « pouvoir commun ; magistrature collective ». Chez Saint-Yves d'Alveydre, il désigne un gouvernement tripartite : trois chambres sociales (Enseignement, Justice, Économie) et trois pouvoirs politiques. Saint-Yves publie, diffuse et expose sa doctrine ; il ne fonde pas une société de financiers. Le glissement vers le complot date de 1941."
          )
        ),
        h.div.class("two-col").children(
          h.article.class("card", "card-state-power").children(
            h.div.class("milestone-date").children("1882–1887 · La doctrine"),
            h.h3.children("Un gouvernement « scientifique » au-dessus des États"),
            h.ul.class("fact-list").children(
              h.li.children(
                "Trois chambres sociales : Enseignement, Justice, Économie. Elles préparent les lois ; les pouvoirs politiques les promulguent et les appliquent."
              ),
              h.li.children(
                "Trois pouvoirs politiques : délibératif, judiciaire, exécutif. Le pouvoir est subordonné à l'autorité morale du corps enseignant."
              ),
              h.li.children(
                "Un « Gouvernement général purement scientifique » au-dessus des nations, dont le nom caractéristique est « SYNARCHIE » (Mission actuelle des souverains, 1882)."
              ),
              h.li.children(
                "La notice biographique (SYN-019) le présente comme un érudit, poète et écrivain ; elle ne mentionne pas l'École polytechnique. L'affirmation contraire, répétée en 2012, n'est pas attestée."
              )
            ),
            SourceChipRow(h, ["SYN-001", "SYN-002"], openSource)
          ),
          h.article.class("card", "card-banque-power").children(
            h.div.class("milestone-date").children("1920–1922 · Le milieu occultiste"),
            h.h3.children("Papus, Victor Blanchard et l'Ordre martiniste et synarchique"),
            h.ul.class("fact-list").children(
              h.li.children(
                "Papus (Gérard Encausse) fonde l'Ordre martiniste en 1891 ; Saint-Yves refuse les diplômes ad honorem qu'il lui envoie."
              ),
              h.li.children(
                "Victor Blanchard fonde l'Union générale des Martinistes et des Synarchistes le 3 novembre 1920 ; l'Ordre martiniste et synarchique (OMS) reprend ses travaux le 3 janvier 1921."
              ),
              h.li.children(
                "L'OMS est un petit groupe occultiste, sans pouvoir financier, qui entre en sommeil dès 1922. Il fournit au mythe une date et un vocabulaire, pas une organisation de financiers."
              ),
              h.li.children(
                "Le groupe des Veilleurs (Schwaller de Lubicz, Vivian Postel du Mas, Jeanne Canudo) est un autre petit cercle ésotérique ; Dard le situe à l'origine du Pacte."
              )
            ),
            SourceChipRow(h, ["SYN-003", "SYN-004", "SYN-013"], openSource)
          )
        )
      ),

      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("2. Chronologie"),
          h.h2.children("De la doctrine publique au mythe de 1941, puis à sa postérité"),
          h.p.class("section-sub").children(
            "La chronologie ne prouve pas le complot : elle montre comment un mot savant, un petit milieu occultiste, un programme technocratique et une guerre de clans se sont noués en un récit unique."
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
              ...SYNARCHIE_TIMELINE.map((item) =>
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
          h.div.class("kicker").children("3. 1941 : la fabrique du mythe"),
          h.h2.children("Le Pacte, la note Martin, le rapport Chavin, la presse"),
          h.p.class("section-sub").children(
            "La note Martin, le rapport Chavin et les articles de presse ne racontent pas tous la même histoire. Pour savoir si deux récits se corroborent, il faut d’abord chercher ce que l’un emprunte à l’autre."
          )
        ),
        h.div.class("rivalry-grid").children(
          h.article.class("rivalry-card").children(
            h.div.class("rivalry-top").children(
              h.span.class("milestone-date").children("Le Pacte · document"),
              h.span.class("rivalry-stat").children("13 principes · 598 propositions")
            ),
            h.h3.children("Un programme corporatif et impérial, pas un acte de fondation"),
            h.p.class("essay-p").children(
              "Le Pacte est un volume photocopié d'une centaine de pages, à couverture dorée, portant les initiales MSE et CSR. Il propose un État fondé sur l'organisation hiérarchisée de l'économie, une « révolution préventive » au cœur de l'État, un droit colonial et une union européenne. Son attribution est contestée : Coutrot (Lacroix-Riz), les Veilleurs (Dard), une secte martiniste (Kuisel)."
            ),
            SourceChipRow(h, ["SYN-004", "SYN-010", "SYN-012"], openSource)
          ),
          h.article.class("rivalry-card").children(
            h.div.class("rivalry-top").children(
              h.span.class("milestone-date").children("Note Martin · mai 1941"),
              h.span.class("rivalry-stat").children("Première formulation officielle")
            ),
            h.h3.children("Une dénonciation politique, pas une enquête"),
            h.p.class("essay-p").children(
              "Le docteur Henri Martin, ancien de la Cagoule, remet à Pétain une note qui prétend exposer une société secrète, le MSE. Elle s'appuie sur le Pacte et sur des rumeurs, et accuse le MSE d'avoir provoqué la chute du premier gouvernement Laval. C'est le premier document officiel qui donne au mythe sa forme narrative."
            ),
            SourceChipRow(h, ["SYN-005", "SYN-006"], openSource)
          ),
          h.article.class("rivalry-card").children(
            h.div.class("rivalry-top").children(
              h.span.class("milestone-date").children("Rapport Chavin · juin-juillet 1941"),
              h.span.class("rivalry-stat").children("22 pages · 46 affiliés")
            ),
            h.h3.children("Un rapport de police signé par un autre que son auteur"),
            h.p.class("essay-p").children(
              "Selon Tompkins, Raoul Husson rédige l’étude à partir de la note Martin et du Pacte, puis Chavin se l’approprie. L’original reste à lire. La circulation du rapport ne suffit pas à établir l’existence du MSE."
            ),
            SourceChipRow(h, ["SYN-006", "SYN-014", "SYN-017"], openSource)
          ),
          h.article.class("rivalry-card").children(
            h.div.class("rivalry-top").children(
              h.span.class("milestone-date").children("Presse · 1941"),
              h.span.class("rivalry-stat").children("« La plus secrète des loges »")
            ),
            h.h3.children("Une arme contre Darlan et les technocrates"),
            h.p.class("essay-p").children(
              "L'Appel, Au Pilori, L'Œuvre, Aujourd'hui et Les Nouveaux Temps dénoncent la synarchie pour discréditer les technocrates du cabinet Darlan. Le mythe est d'abord anti-technocratique ; après 1945, il devient anti-capitaliste. Le même mot sert deux causes opposées."
            ),
            SourceChipRow(h, ["SYN-007", "SYN-018"], openSource)
          )
        )
      ),

      ChavinGenealogy(h, {
        without: model.withoutChavin,
        onSelect: (without) => SynarchieMessage.SelectedChavinScenario({ without }),
        openSource
      }),

      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("4. L'audit Annie Lacroix-Riz"),
          h.h2.children("Ce qu'elle affirme, ce qu'elle cite, ce que les pièces établissent"),
          h.p.class("section-sub").children(
            "Annie Lacroix-Riz a lu des archives considérables et elle a raison sur l'importance des réseaux d'élites. Le désaccord porte sur la nature de l'objet : ces réseaux formaient-ils une organisation secrète unifiée ? Le tableau confronte dix affirmations aux pièces qu'elle invoque. La colonne « écart » est le vrai résultat."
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
              ...SYNARCHIE_CLAIMS.map((c) =>
                h.tr.children(
                  h.td.children(h.strong.children(c.claim)),
                  h.td.children(c.piece),
                  h.td.children(c.whatItSays),
                  h.td.children(c.gap),
                  h.td.children(
                    VerdictBadge(h, c.verdict),
                    h.br,
                    StatusBadge(h, c.status),
                    h.div.class("source-chip-row", "mt-16").children(
                      ...c.sourceIds.map((id) =>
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
            h.h3.children("Les réseaux, la collaboration, la Cagoule"),
            h.ul.class("fact-list").children(
              h.li.children(
                "Les élites économiques ont joué un rôle majeur dans la IIIe République et sous Vichy ; les comités d'organisation, les cartels et la collaboration industrielle sont massivement documentés."
              ),
              h.li.children(
                "La Cagoule est une organisation fasciste réelle ; ses liens avec des milieux patronaux et certains technocrates sont documentés."
              ),
              h.li.children(
                "La continuité des élites après 1945 et la reconstitution des réseaux patronaux (CNPF) sont réelles."
              ),
              h.li.children(
                "Elle a eu raison de critiquer une historiographie qui a longtemps minoré la collaboration économique."
              )
            ),
            SourceChipRow(h, ["SYN-011", "SYN-012", "SYN-013"], openSource)
          ),
          h.article.class("card", "card-banque-power").children(
            h.div.class("milestone-date").children("Ce que les pièces ne permettent pas"),
            h.h3.children("L'organisation secrète, les douze fondateurs, le bras armé"),
            h.ul.class("fact-list").children(
              h.li.children(
                "Aucun acte de fondation de 1922, aucun statut, aucun registre de membres, aucun procès-verbal de réunion, aucune correspondance interne du MSE."
              ),
              h.li.children(
                "La liste des fondateurs est une reconstruction de 1945, fondée sur une note de la Préfecture de police « aurait eu... semble-t-il » et « doit pouvoir être retrouvée »."
              ),
              h.li.children(
                "Le rapport Chavin est un document de police, pas une enquête indépendante ; il prouve la croyance, pas le fait."
              ),
              h.li.children(
                "La Cagoule est réelle, mais aucun ordre émanant d'un MSE n'est produit ; le lien d'armement est une affirmation."
              )
            ),
            SourceChipRow(h, ["SYN-006", "SYN-009", "SYN-014", "SYN-016"], openSource)
          )
        )
      ),

      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("5. Réseaux réels et mythe"),
          h.h2.children("Ce que le mythe recouvre, et ce qu'il fabrique"),
          h.p.class("section-sub").children(
            "Le mythe n'est pas inventé à partir de rien. Il recouvre des réseaux réels, mais il les unifie après coup et leur prête une intention, une direction et une capacité d'exécution qu'aucune pièce ne montre."
          )
        ),
        h.div.class("table-scroll").children(
          h.table.class("data-table").children(
            h.thead.children(
              h.tr.children(
                h.th.children("Réseau réel documenté"),
                h.th.children("Ce que le mythe en fait"),
                h.th.children("Pièces")
              )
            ),
            h.tbody.children(
              ...SYNARCHIE_REAL_VS_MYTH.map((row) =>
                h.tr.children(
                  h.td.children(row.real),
                  h.td.children(row.myth),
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
          h.div.class("kicker").children("5bis. Contre-champ étranger (1941–1946)"),
          h.h2.children("Ce que les archives américaines, italiennes, allemandes, britanniques, suisses et vaticanes disent du mythe"),
          h.p.class("section-sub").children(
            "Le mythe n'est pas resté français : il passe par l'ambassade américaine à Vichy, l'OSS, la Commission italienne d'armistice, les télégrammes allemands, les légations suisses et la nonciature. Les archives étrangères documentent la circulation et la crédibilité du mythe ; elles ne produisent pas l'acte de fondation, le registre ou les procès-verbaux du MSE."
          )
        ),
        h.div.class("table-scroll").children(
          h.table.class("data-table").children(
            h.thead.children(
              h.tr.children(
                h.th.children("Archive"),
                h.th.children("Cote"),
                h.th.children("Ce qu'elle peut montrer"),
                h.th.children("Statut"),
                h.th.children("Pièces")
              )
            ),
            h.tbody.children(
              ...SYNARCHIE_FOREIGN.map((row) =>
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
        ),
        h.p.class("section-sub", "mt-16").children(
          "Les copies américaines du rapport Chavin sont signalées par Tompkins. Le « Résumé n° 6 » est attribué à la note Martin ; la source précise du rapport italien reste à vérifier. Parmi les pièces examinées ici, nous n’avons identifié ni acte de fondation, ni registre, ni procès-verbal du MSE."
        )
      ),

      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("6. Qui gagne, qui perd"),
          h.h2.children("Le mythe comme arme politique et comme marché"),
          h.p.class("section-sub").children(
            "Le mythe n'est pas une erreur innocente. Il a servi des acteurs opposés, il a nommé des personnes à tort, et il a discrédité la critique sérieuse des élites en la confondant avec le complotisme."
          )
        ),
        h.div.class("rivalry-grid").children(
          ...SYNARCHIE_USES.map((row) =>
            h.article.class("rivalry-card").children(
              h.div.class("rivalry-top").children(
                h.span.class("milestone-date").children(row.period),
                h.span.class("rivalry-stat").children(row.actor)
              ),
              h.p.class("essay-p").children(
                h.strong.children("Usage : "),
                row.use
              ),
              h.p.class("essay-p").children(
                h.strong.children("Coût : "),
                row.cost
              ),
              SourceChipRow(h, row.sourceIds, openSource)
            )
          )
        )
      ),

      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("7. Verdict"),
          h.h2.children("Réseaux réels sous un mythe réel"),
          h.p.class("section-sub").children(
            "La formule la plus juste n'est ni « la synarchie existe » ni « la synarchie est une pure invention ». C'est : il y a des réseaux réels sous un mythe réel. Les sources d'Annie Lacroix-Riz sont authentiques, mais elles ne prouvent pas l'organisation qu'elle nomme."
          )
        ),
        h.div.class("two-col").children(
          h.article.class("card", "card-state-power").children(
            h.div.class("milestone-date").children("Ce que le dossier établit"),
            h.h3.children("Un mythe documenté, des réseaux documentés"),
            h.ul.class("fact-list").children(
              h.li.children(
                "Le mot « synarchie » est une doctrine publique de Saint-Yves, pas un complot de financiers."
              ),
              h.li.children(
                "Le MSE est un mythe de 1941, fabriqué dans la guerre entre collaborationnistes et technocrates, puis recyclé après 1945."
              ),
              h.li.children(
                "Les réseaux d'élites (X-Crise, banque Worms, CGPF, Comité des forges, Cagoule) sont réels, mais hétérogènes et rivaux."
              ),
              h.li.children(
                "Les deux pièces maîtresses (le Pacte et le rapport Chavin) sont un programme et un rapport de police, pas des preuves d'organisation."
              )
            ),
            SourceChipRow(h, ["SYN-004", "SYN-006", "SYN-013", "SYN-017"], openSource)
          ),
          h.article.class("card", "card-banque-power").children(
            h.div.class("milestone-date").children("Ce que le dossier ne tranche pas"),
            h.h3.children("La responsabilité des élites, l'œuvre de Lacroix-Riz"),
            h.ul.class("fact-list").children(
              h.li.children(
                "Le dossier ne tranche pas la responsabilité des élites dans la défaite : elle se traite sur les archives de la production, des commandes, des cartels et des choix politiques."
              ),
              h.li.children(
                "Il ne tranche pas la valeur globale de l'œuvre d'Annie Lacroix-Riz : il porte sur son usage de la « synarchie »."
              ),
              h.li.children(
                "Il ne prétend pas que tous les documents du dossier F/7 15343 sont faux : ils documentent une croyance, une enquête et une guerre de clans."
              ),
              h.li.children(
                "Il reste révisable : si un acte de fondation, un registre ou des procès-verbaux du MSE étaient retrouvés, la conclusion devrait être révisée."
              )
            ),
            SourceChipRow(h, ["SYN-011", "SYN-012", "SYN-016"], openSource)
          )
        )
      ),

      EpistemicAuditSection(h, "03-synarchie", "7bis", openSource),

      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("8. Pièces primaires et interprétations"),
          h.h2.children(`${SOURCE_COUNT} pièces (SYN-001 à SYN-028) — cliquables avec miroirs archivés`),
          h.p.class("section-sub").children(
            "Chaque pièce porte sa cote, son dépôt, son statut et ses extraits. Les pièces « trace » documentent le document ; les pièces « interprétation » documentent les lectures ; les pièces « mémoire » documentent la propagande et sa réception."
          )
        ),
        h.div.class("sources-grid").children(
          ...SYNARCHIE_SOURCES.map((s) =>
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
      ),

      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("9. Ce qui reste à vérifier"),
          h.h2.children("Plan de tir pour la salle de lecture"),
          h.p.class("section-sub").children(
            "Le dossier est clos au stade numérique, mais révisable. Les pièces suivantes pourraient nuancer ou infléchir la conclusion — pas l'inverser, sauf découverte d'un acte de fondation ou d'un registre du MSE."
          )
        ),
        h.div.class("two-col").children(
          h.article.class("card", "card-state-power").children(
            h.div.class("milestone-date").children("Archives françaises"),
            h.h3.children("Le dossier F/7 15343 et les dossiers de Haute-Cour"),
            h.ul.class("fact-list").children(
              h.li.children(
                "AN F/7/15343 : lire le rapport Chavin original, la note Martin, la note RG de 1945 (« Fondateurs du MSE », 41 p.), la note A/S du 12 mars 1946, le dossier « Le Dr Martin et la Synarchie »."
              ),
              h.li.children(
                "AN 3W/192, 3W/222, 3W/51, 3W/352, 3W/353 : dossiers Guérard, Lehideux, Barnaud, correspondances allemandes, réception du 7 septembre 1941."
              ),
              h.li.children(
                "APP BA 1903, PJ 40, GA J 4, GA G 5 : Cagoule, Barnaud, Jouhaux, Georges Valois."
              ),
              h.li.children(
                "SPAHI / CAEF : papiers Tannery, avances à l'État, Mouvement général des fonds."
              )
            ),
            SourceChipRow(h, ["SYN-005", "SYN-006", "SYN-009"], openSource)
          ),
          h.article.class("card", "card-banque-power").children(
            h.div.class("milestone-date").children("Archives étrangères et privées"),
            h.h3.children("Les copies américaines, les Veilleurs, le Pacte"),
            h.ul.class("fact-list").children(
              h.li.children(
                "NARA : copies OSS/State Department du rapport Chavin (RG 226, RG 84), « Résumé n° 6 », correspondance Leahy-Hull."
              ),
              h.li.children(
                "Bundesarchiv : archives de l'ambassade et de la commission d'armistice, correspondances Abetz/Schleier/von Papen."
              ),
              h.li.children(
                "Fonds Schwaller de Lubicz, Vivian Postel du Mas, Jeanne Canudo : origine du Pacte et rôle des Veilleurs."
              ),
              h.li.children(
                "CCFr / Assemblée nationale, Pa 7365 : exemplaire de Husson (1946) avec reproduction intégrale du Pacte."
              )
            ),
            SourceChipRow(h, ["SYN-004", "SYN-010", "SYN-017"], openSource)
          )
        )
      )
    )
  }
})
