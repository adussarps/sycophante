import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import {
  FALLEN_FATES,
  GLOSSARY_ITEMS,
  HISTORICAL_PRECEDENTS,
  MONOPOLY_FORCE_STEPS,
  MONOPOLY_LOSERS,
  RATE_TABLE_1796_1800
} from "../data/principeAndFounders.ts"
import {
  AssignatsCrashSvg,
  BoeVsBdfSvg,
  LeveragePrincipleSvg
} from "./Charts.ts"
import { GradeBadge, SourceChipRow } from "./SourceChips.ts"

export const PrincipeMessage = UiSchema.TaggedEnum({
  ClickedSource: { sourceId: Schema.String }
})

export const PrincipeEvents = UiSchema.TaggedEnum({
  RequestedOpenSource: { sourceId: Schema.String }
})

const PrincipeDef = Html.component({
  name: "PrincipeView",
  model: Schema.Struct({}),
  message: PrincipeMessage,
  events: PrincipeEvents
})

export const PrincipeView = PrincipeDef.make({
  init: () => ({}),
  update: {
    ClickedSource: ($, { sourceId }) =>
      $.emit(PrincipeEvents.RequestedOpenSource({ sourceId }))
  },
  view: (h) => {
    const openSource = (sourceId: string) =>
      PrincipeMessage.ClickedSource({ sourceId })

    return h.div.class("view-principe").children(
      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("Chapitre 0 · Définitions & mécanique de base"),
          h.h2.children("Pourquoi crée-t-on une banque d'émission ? Faire de l'argent avec du temps — et de la confiance"),
          h.p.class("section-sub").children(
            "Avant de juger le pouvoir de la Banque de France, il faut comprendre ce qu'elle fait concrètement. Six définitions sans jargon, chacune reliée à ses textes d'origine."
          )
        ),
        h.div.class("glossary-grid").children(
          ...GLOSSARY_ITEMS.map((g) =>
            h.article.class("glossary-card").children(
              h.h3.class("glossary-term").children(g.term),
              h.p.class("essay-p").children(g.plainDefinition),
              h.p.class("glossary-why").children(
                h.strong.children("Pourquoi c'est décisif : "),
                g.whyItMatters
              ),
              SourceChipRow(h, g.sourceIds, openSource)
            )
          )
        ),
        h.div.class("callout-plain", "mt-16").children(
          h.strong.children("Comment marche une lettre de change — et pourquoi échanger des écus d'argent contre des billets ? "),
          "Exemple concret : un drapier de Lyon vend 10 000 F de tissu à un marchand de Paris payable dans 90 jours. Le marchand lui signe une lettre de change (« à 90 jours, je paierai 10 000 F »). Ce papier circule par endossement, mais il a un montant bizarre, une échéance lointaine et un risque d'impayé. Le billet de la Banque de France (500 F ou 1 000 F) est au contraire rond, anonyme et payable à vue. Pourquoi un négociant échange-t-il des pièces d'argent contre du papier ? Par le poids physique : avec le franc germinal (5 g d'argent = 1 F), payer 10 000 F en écus pèse 50 kg ; payer 100 000 F pèse 500 kg (une demi-tonne de sacs à compter et escorter), contre 100 feuilles de 1 000 F dans une poche ! En temps calme, le papier gagne haut la main — jusqu'au jour de panique où tout le monde préfère soudain le poids rassurant du métal. ",
          h.br,
          h.strong.children("Une monnaie de gros capital, pas la monnaie du peuple (1800–1848) : "),
          "l'art. 4 de la loi du 14 avril 1803 fixe la plus petite coupure légale à 500 F — soit 6 à 10 mois de salaire d'un ouvrier parisien (2 à 3 F/jour). Artisans, paysans et salariés vivent à 100 % en sols de cuivre et en écus d'argent : le billet est d'abord un outil de règlement pour les banquiers, grands négociants, notaires et le Trésor à Paris (100 F en 1848, 50 F en 1864, petites coupures en 1914).",
          SourceChipRow(h, ["BF-002", "BF-004", "POL-002"], openSource)
        ),
        h.div.class("section-head", "sub-chart-head").children(
          h.div.class("kicker").children("Vérification sur les taux (1796–1800) · Déflation, pas inflation !"),
          h.h3.children("Pourquoi empruntait-on à 1,5–3 % par mois (18–36 %/an) à la fin du Directoire ?"),
          h.p.class("section-sub").children(
            "Après la destruction des assignats (1796), la France ne souffre plus d'inflation papier mais d'une violente déflation et pénurie de pièces d'argent. Ce taux écrasant mesure la rareté du métal + le risque de faillite — et explique la rente d'arbitrage des banquiers ayant accès au réescompte de la Banque à 0,5 %/mois (6 %/an)."
          )
        ),
        h.div.class("table-scroll").children(
          h.table.class("data-table").children(
            h.thead.children(
              h.tr.children(
                h.th.children("Marché / acteur (1796–1800)"),
                h.th.children("Taux mensuel"),
                h.th.children("Équivalent annuel"),
                h.th.children("Statut"),
                h.th.children("Source & explication")
              )
            ),
            h.tbody.children(
              ...RATE_TABLE_1796_1800.map((r) =>
                h.tr.on("click", openSource(r.sourceId)).children(
                  h.td.children(h.strong.children(r.market)),
                  h.td.class("mono", "cell-accent").children(r.monthlyRate),
                  h.td.class("mono").children(r.annualizedRate),
                  h.td.children(GradeBadge(h, r.status)),
                  h.td.children(
                    h.strong.children(`${r.source} : `),
                    r.note
                  )
                )
              )
            )
          )
        )
      ),
      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("Chapitre I · De John Law aux assignats (1716–1800)"),
          h.h2.children("Pas seulement une rente : un siècle d'expérimentation capitaliste sur le levier sur l'or"),
          h.p.class("section-sub").children(
            "Comme le rappelle Gabriel Ramon dès l'ouverture de son Histoire de la Banque de France (1929, f36), 1800 n'arrive pas dans le vide : c'est la quatrième tentative française en 84 ans pour multiplier le crédit à partir d'un stock limité de métal précieux — après deux banqueroutes traumatiques."
          )
        ),
        h.div.class("essay-intro").children(
          h.p.children(
            "Réduire la Banque de France à un simple « hold-up » de banquiers manque la moitié de son histoire. Sous le Directoire, l'argent coûte 24 à 36 % par an : aucune industrie, aucun grand négoce ne peut financer son cycle d'exploitation à ce prix. L'invention capitaliste qu'on importe d'Amsterdam et de Londres consiste à créer un effet de levier fractionnaire sur l'or et l'argent : émettre 3 à 5 francs de billets contre 1 franc en cave, afin de ramener l'escompte à 4–6 %. Le problème français tient en une ligne : chaque fois que l'État se sert dans le portefeuille pour financer ses déficits (1720, 1783–1793, 1796, puis 1805 et 1814), la mécanique bascule de la création de crédit à la ruée aux guichets."
          ),
          SourceChipRow(h, ["BF-024", "BF-001", "POL-001"], openSource)
        ),
        h.div.class("precedent-grid").children(
          ...HISTORICAL_PRECEDENTS.map((st) =>
            h.article.class("precedent-card").children(
              h.div.class("milestone-head").children(
                h.span.class("milestone-date").children(st.period),
                h.span.class("milestone-tag").children(st.actors)
              ),
              h.h3.children(st.name),
              h.dl.class("milestone-dl").children(
                h.dt.children("L'innovation financière"),
                h.dd.children(st.innovation),
                h.dt.children("Comment la machine casse"),
                h.dd.children(st.failureMechanism),
                h.dt.children("Trace laissée dans l'histoire"),
                h.dd.children(st.legacy)
              ),
              SourceChipRow(h, st.sourceIds, openSource)
            )
          )
        ),
        h.div.class("section-head", "sub-chart-head").children(
          h.div.class("kicker").children("Zoom · La faillite des assignats (1789–1796) & la contrainte extérieure"),
          h.h3.children("Première grande hyperinflation moderne : 45,6 milliards émis, -99,5 % de valeur — et aucun étranger n'en veut"),
          h.p.class("section-sub").children(
            "Un État n'est jamais infiniment riche : il arbitre entre le court terme (imprimer pour gagner la guerre aujourd'hui) et le long terme (détruire sa monnaie). Surtout, pour importer du blé ou des armes de l'étranger, personne n'accepte un papier-monnaie déprécié — d'où le recours forcé du Comité de salut public à Perregaux (50 M en lettres de change étrangères, févr. 1794). Barres rouges : milliards d'assignats émis (Ramel / JSSP 1898) ; courbe or : valeur en métal de 100 livres d'assignats."
          )
        ),
        h.div.class("chart-card").children(
          AssignatsCrashSvg(h, openSource),
          SourceChipRow(h, ["BF-025", "POL-001", "ARC-001"], openSource)
        )
      ),
      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("Chapitre II · Anatomie du levier fractionnaire"),
          h.h2.children("Les deux boucles : comment le billet abaisse le prix de l'argent — et comment il explose"),
          h.p.class("section-sub").children(
            "Cliquez sur n'importe quel bloc du schéma pour ouvrir la pièce primaire correspondante (statuts de 1800, Ramon sur 1783, PV du 24 sept. 1805, bulletins de Fouché)."
          )
        ),
        h.div.class("chart-card").children(
          LeveragePrincipleSvg(h, openSource)
        )
      ),
      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("Chapitre III · Le troc du monopole (1803) & la force publique"),
          h.h2.children("Contre quoi Bonaparte cède le monopole — et comment la troupe détruit les concurrents"),
          h.p.class("section-sub").children(
            "Le 15 mars 1803, Bonaparte écrit à Mollien : « Je ne veux pas de trois banques en concurrence ; ces machines sont toujours inquiétantes. » Le monopole n'est pas un cadeau gratuit : c'est un échange (baisse du taux à 4–6 %, profits excédentaires bloqués en rentes d'État art. 8–9, escompte des obligations fiscales, et un seul interlocuteur disciplinable) imposé par la troupe et la loi."
          )
        ),
        h.div.class("force-timeline").children(
          ...MONOPOLY_FORCE_STEPS.map((st) =>
            h.article.class("force-step-card").children(
              h.div.class("force-step-head").children(
                h.span.class("force-step-num").children(st.step),
                h.span.class("milestone-date").children(st.date)
              ),
              h.h3.children(st.title),
              h.p.class("essay-p").children(st.narrative),
              SourceChipRow(h, st.sourceIds, openSource)
            )
          )
        )
      ),
      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("Chapitre IV · Perdants, faillis & que deviennent leurs fortunes ?"),
          h.h2.children("Les trois catégories de perdants — et où va l'argent des banques fermées ou liquidées"),
          h.p.class("section-sub").children(
            "À mesure que la guerre reprend (1805–1814), la « bonne affaire » devient dangereuse : le pouvoir bascule vers Napoléon (qui entrerait lui-même au capital avec sa famille : 1 000 actions + 1 170 pour Clary selon Bergeron/Plessis, registre 1808 à vérifier en salle), et certains régents tombent."
          )
        ),
        h.div.class("losers-grid").children(
          ...MONOPOLY_LOSERS.map((l) =>
            h.article.class("loser-card").children(
              h.div.class("rivalry-top").children(
                h.h3.children(l.group),
                h.span.class("rivalry-stat").children(l.scale)
              ),
              h.p.class("essay-p").children(l.mechanism),
              h.blockquote.class("claim-quote").children(l.archiveVoice),
              SourceChipRow(h, l.sourceIds, openSource)
            )
          )
        ),
        h.aside.class("callout-rothschild", "mt-16").children(
          h.div.class("callout-head").children(
            h.span.class("badge", "badge-layer-interpretation").children("Ce que les régents s'accordaient à eux-mêmes (Gobin, HAL 2025 · AN AF/IV/1070)"),
            h.strong.children("79 % d'effets rejetés en l'an X — et jusqu'à 4 millions d'avance sur la seule signature d'un régent")
          ),
          h.p.children(
            "Le dépouillement du Comité d'escompte par Vincent Gobin (2025) montre trois filtres cumulatifs entre 1800 et 1803 : (1) le taux de refus grimpe de 42 % (An VIII) à 61 % (An IX) puis 79 % en l'An X (plus d'1,5 milliard rejeté pour 443 M admis) ; (2) en 1801, le Conseil présidé par Perregaux réserve le crédit aux actionnaires (plafond de 5 000 F par action détenue), ce qui force Bonaparte à voter l'article 7 de 1803 (« la qualité d'actionnaire ne donnera aucun droit particulier ») ; (3) le 14 janvier 1803 (AN AF/IV/1070, p. 19), Mollien dénonce noir sur blanc l'auto-escompte « de collègue à collègue » : « tel régent continuait d'obtenir sur sa signature par acceptation une avance de 4M, tel autre une avance de 2M 700 000 fr »."
          ),
          SourceChipRow(h, ["BF-028", "BF-002"], openSource)
        ),
        h.div.class("section-head", "sub-chart-head").children(
          h.div.class("kicker").children("Suivi patrimonial des liquidés"),
          h.h3.children("Que deviennent concrètement leurs biens et leurs banques ?")
        ),
        h.div.class("two-col").children(
          ...FALLEN_FATES.map((ff) =>
            h.article.class("card", "card-banque-power").children(
              h.div.class("milestone-date").children(ff.event),
              h.h3.children(ff.actor),
              h.p.class("essay-p").children(
                h.strong.children("Sort de la fortune : "),
                ff.whatHappenedToWealth
              ),
              h.p.class("essay-p").children(
                h.strong.children("Qui récupère l'actif : "),
                ff.whoGotIt
              ),
              SourceChipRow(h, ff.sourceIds, openSource)
            )
          )
        )
      ),
      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("Chapitre V · Mythe vs réalité des « 200 familles » (1800 → 1936)"),
          h.h2.children("Est-ce vrai dès le début ? Oui en droit, non comme dynastie figée"),
          h.p.class("section-sub").children(
            "La règle des « 200 plus forts actionnaires » naît mot pour mot le 13 février 1800 — mais l'expression politique « les 200 familles » n'apparaît que 134 ans plus tard, le 28 octobre 1934."
          )
        ),
        h.div.class("two-col").children(
          h.article.class("card", "card-state-power").children(
            h.div.class("milestone-date").children("1800–1815 · Ce qui est vrai dès le début"),
            h.h3.children("Un cens actionnarial inscrit dès l'article 7 des Statuts du 13 févr. 1800"),
            h.p.class("essay-p").children(
              "Dès l'origine, seuls les 200 plus forts propriétaires d'actions de nationalité française composent l'Assemblée générale (art. 7–8 de 1800 ; art. 10–14 de 1803) et élisent les 15 régents. D'après le registre d'émargements du 2e sem. 1808 cité par Bergeron et Plessis (secondaire_a_verifier), ces 200 ne sont pas une caste fermée de banquiers : y figurent la famille impériale (Napoléon 3e actionnaire avec 1 000 actions, Clary 2e avec 1 170), des sénateurs, des notaires et des rentiers — tandis que le 1er actionnaire (un fonds hollandais, 1 260 actions) est privé de vote car étranger, et que les dirigeants réunis ne détiennent que ~6,7 % du capital."
            ),
            SourceChipRow(h, ["BF-001", "BF-002", "BF-029"], openSource)
          ),
          h.article.class("card", "card-memoire").children(
            h.div.class("milestone-date").children("1934–1936 · Ce qui change un siècle plus tard"),
            h.h3.children("Du slogan de Daladier (28 oct. 1934) au noyau réel des dynasties survivantes"),
            h.p.class("essay-p").children(
              "En 1936, la Banque compte ~40 000 actionnaires mais seuls les 200 plus gros votent encore : le 28 octobre 1934 au congrès radical de Nantes, Édouard Daladier lance la formule « deux cents familles sont maîtresses de l'économie et de la politique française ». En réalité, les 200 de 1936 mêlent personnes morales (compagnies d'assurances, banques), rentiers provinciaux et un noyau dur très réel de dynasties — dont certaines tiennent leur fauteuil depuis Napoléon (Mallet 1800–1936, Hottinguer 1803–1936, Davillier), rejointes par Rothschild (1855) et Wendel (1913). La loi du 24 juillet 1936 y met fin (1 actionnaire = 1 voix, sans procuration)."
            ),
            SourceChipRow(h, ["P2-001", "P2-002", "P2-003", "CAP-001"], openSource)
          )
        ),
        h.figure.class("arch-fig", "arch-fig-wide", "mt-16").children(
          h.a.attrs({ href: "./images/ag-banque-1852.jpg", target: "_blank", rel: "noopener noreferrer" }).children(
            h.img
              .class("arch-img", "arch-img-tall")
              .attrs({
                src: "./images/ag-banque-1852.jpg",
                alt: "Gravure de l'Assemblée générale des 200 actionnaires de la Banque de France dans la Galerie dorée, 29 janvier 1852",
                loading: "lazy"
              })
          ),
          h.figcaption.class("arch-cap").children(
            h.strong.children("Assemblée générale des 200 plus forts actionnaires (29 janvier 1852, Galerie dorée) ↗"),
            " — Gravure d'époque (Domaine public, Wikimedia Commons). Le dispositif statutaire de l'art. 7 du 13 février 1800 reste identique jusqu'à la loi du 24 juillet 1936."
          )
        )
      ),
      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("Chapitre VI · Contre-champ international (1797–1821)"),
          h.h2.children("Londres suspend l'or pendant 24 ans — et finance la victoire sans hyperinflation"),
          h.p.class("section-sub").children(
            "Comparer la Banque de France à son ennemie jurée, la Banque d'Angleterre (fondée en 1694, 100 % élue sans gouverneur nommé par le Roi), renverse le cliché sur l'or : l'orthodoxie métallique de Napoléon ne prouve pas sa force financière, mais la faiblesse de crédibilité souveraine d'un pouvoir personnel face au triangle Parlement + Income Tax (1799) + Consols 3 %."
          )
        ),
        h.div.class("chart-card").children(
          BoeVsBdfSvg(h, openSource),
          SourceChipRow(h, ["BF-027", "BF-025", "BF-020"], openSource)
        ),
        h.div.class("two-col").children(
          h.article.class("card", "card-interpretation").children(
            h.div.class("milestone-date").children("Londres · Bank Restriction Act (26 févr. 1797 – 1er mai 1821)"),
            h.h3.children("24 ans de cours forcé, +1,61 %/an d'inflation et 22,4 milliards F de dette"),
            h.p.class("essay-p").children(
              "Après la panique de février 1797 (encaisse tombée à £1,11 M, débarquement français de Fishguard), Londres suspend la convertibilité or jusqu'en 1821. Pourtant les prix n'augmentent que de +33,3 % sur 1797–1815 (+1,61 %/an) et la décote maximale du billet face à l'or reste contenue à -29,2 % (août 1813). Grâce à l'Income Tax (1799, 18,5 % des recettes) et aux Consols 3 % (rendement 4,2–5,25 %), l'Angleterre finance toutes les coalitions (~£66 M de subsides) et invente le central banking moderne (Thornton 1802, Ricardo & Bullion Report 1810)."
            ),
            SourceChipRow(h, ["BF-027"], openSource)
          ),
          h.article.class("card", "card-memoire").children(
            h.div.class("milestone-date").children("Paris · Franc germinal & dogme métallique (1800–1815)"),
            h.h3.children("Un État privé de crédit long, contraint aux tributs de guerre puis aux avances forcées"),
            h.p.class("essay-p").children(
              "Traumatisé par les assignats (Note du Havre du 29 mai 1810), Napoléon refuse le papier inconvertible. Mais sans Parlement crédible pour garantir la dette longue (dette perpétuelle minuscule de ~1,26 Md F en 1814, 18× inférieure à Londres), il dépend des contributions prélevées sur l'Europe conquise (>26 % des recettes) — et dès que les conquêtes refluent en 1812–1814, il se retrouve plus étranglé financièrement que Londres et saigne la Banque de France (343,3 M F d'avances en 1813)."
            ),
            SourceChipRow(h, ["BF-027", "BF-020", "BF-026"], openSource)
          )
        )
      )
    )
  }
})
