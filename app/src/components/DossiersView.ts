import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { SOURCES } from "../data/banqueDeFrance.ts"
import { MODERN_SOURCES } from "../data/banqueDeFranceModern.ts"
import { PROLOGUE_SOURCES } from "../data/prologueData.ts"
import { SEMANTIC_INDEX } from "../generated/semanticIndex.ts"

export const DossiersMessage = UiSchema.TaggedEnum({
  SelectedDossier: { dossierId: Schema.String }
})

export const DossiersEvents = UiSchema.TaggedEnum({
  RequestedOpenDossier: { dossierId: Schema.String }
})

const DossiersDef = Html.component({
  name: "DossiersView",
  model: Schema.Struct({}),
  message: DossiersMessage,
  events: DossiersEvents
})

export const DossiersView = DossiersDef.make({
  init: () => ({}),
  update: {
    SelectedDossier: ($, { dossierId }) =>
      $.emit(DossiersEvents.RequestedOpenDossier({ dossierId }))
  },
  view: (h) =>
    h.div.class("view-dossiers").children(
      h.header.class("hero").children(
        h.div.class("wrap").children(
          h.div.class("kicker").children("συκοφάντης · Bibliothèque d'enquêtes sur pièces"),
          h.h1.class("hero-title").children("Les dossiers de sycophante"),
          h.p.class("hero-sub").children(
            "Chaque dossier suit la même discipline : une question falsifiable, des séries primaires, des fac-similés consultables, une séparation stricte entre traces primaires, interprétations et mémoire institutionnelle."
          )
        )
      ),
      h.section.class("wrap", "section-block").children(
        h.div.class("dossier-grid").children(
          h.article.class("dossier-card", "dossier-card-active").children(
            h.div.class("milestone-head").children(
              h.span.class("milestone-date").children("Dossier 00 · Prologue"),
              h.span.class("badge", "badge-verdict-confirme").children("1716–1797")
            ),
            h.h2.class("dossier-title").children("Law, Caisse d'Escompte & Assignats (1716–1797)"),
            h.p.class("essay-p").children(
              "Pourquoi les trois premières expériences françaises de papier-monnaie ont toutes failli — du succès initial de la Banque générale (1716–18) au piège du plancher à 9 000 L, à la capture fiscale de la Caisse d'Escompte (265 M) et à l'hyperinflation des assignats (45,58 Mds, -99,64 %)."
            ),
            h.div.class("kpi-grid").children(
              h.div.class("kpi").children(
                h.span.class("kpi-label").children("Analyses primaires"),
                h.span.class("kpi-val").children("3")
              ),
              h.div.class("kpi").children(
                h.span.class("kpi-label").children("Pièces & séries CSV"),
                h.span.class("kpi-val").children(`${PROLOGUE_SOURCES.length} (3 CSV)`)
              ),
              h.div.class("kpi").children(
                h.span.class("kpi-label").children("Graphiques SVG"),
                h.span.class("kpi-val").children("2")
              ),
              h.div.class("kpi").children(
                h.span.class("kpi-label").children("Épilogue"),
                h.span.class("kpi-val").children("Matrice 1800")
              )
            ),
            h.div.class("cta-strip").children(
              h.button
                .class("btn-primary")
                .attrs({ type: "button" })
                .on("click", DossiersMessage.SelectedDossier({ dossierId: "prologue-1716-1797" }))
                .children("Ouvrir le prologue « Law & Assignats 1716–1797 » →")
            )
          ),
          h.article.class("dossier-card", "dossier-card-active").children(
            h.div.class("milestone-head").children(
              h.span.class("milestone-date").children("Dossier 01 · Clôturé"),
              h.span.class("badge", "badge-verdict-confirme").children("1796–1945")
            ),
            h.h2.class("dossier-title").children("Banque de France (1796–1945)"),
            h.p.class("essay-p").children(
              "Du comptoir privé de la Caisse des comptes courants à la nationalisation du 2 décembre 1945 : le balancier du pouvoir entre État, régents et contraintes de marché sur trois pôles (1800–1815, 1815–1914, 1911–1936)."
            ),
            h.div.class("kpi-grid").children(
              h.div.class("kpi").children(
                h.span.class("kpi-label").children("Dossiers d'analyse"),
                h.span.class("kpi-val").children("19")
              ),
              h.div.class("kpi").children(
                h.span.class("kpi-label").children("Pièces & fac-similés"),
                h.span.class("kpi-val").children(`${SOURCES.length} (7 scans)`)
              ),
              h.div.class("kpi").children(
                h.span.class("kpi-label").children("Graphiques SVG"),
                h.span.class("kpi-val").children("16")
              ),
              h.div.class("kpi").children(
                h.span.class("kpi-label").children("Écoles confrontées"),
                h.span.class("kpi-val").children("7")
              )
            ),
            h.div.class("cta-strip").children(
              h.button
                .class("btn-primary")
                .attrs({ type: "button" })
                .on("click", DossiersMessage.SelectedDossier({ dossierId: "banque-de-france-1796-1945" }))
                .children("Ouvrir le dossier « Banque de France 1796–1945 » →")
            )
          ),
          h.article.class("dossier-card", "dossier-card-active").children(
            h.div.class("milestone-head").children(
              h.span.class("milestone-date").children("Dossier 02 · Instruit"),
              h.span.class("badge", "badge-verdict-confirme").children("1945–2025")
            ),
            h.h2.class("dossier-title").children("Banque de France (1945–2025)"),
            h.p.class("essay-p").children(
              "Du Circuit du Trésor (planchers 1948, crédit dirigé) au procès verbatim de la « loi de 1973 », au Big Bang Bérégovoy (1984–87), à la censure constitutionnelle du 3 août 1993 et au paradoxe de l'Eurosystème (QE ~830 Md€ et pertes 2023–2025)."
            ),
            h.div.class("kpi-grid").children(
              h.div.class("kpi").children(
                h.span.class("kpi-label").children("Analyses sourcées"),
                h.span.class("kpi-val").children("7")
              ),
              h.div.class("kpi").children(
                h.span.class("kpi-label").children("Pièces primaires"),
                h.span.class("kpi-val").children(`${MODERN_SOURCES.length} (lois, DC, BCE, BoE, Fed)`)
              ),
              h.div.class("kpi").children(
                h.span.class("kpi-label").children("Graphiques SVG"),
                h.span.class("kpi-val").children("7")
              ),
              h.div.class("kpi").children(
                h.span.class("kpi-label").children("Écoles confrontées"),
                h.span.class("kpi-val").children("5")
              )
            ),
            h.div.class("cta-strip").children(
              h.button
                .class("btn-primary")
                .attrs({ type: "button" })
                .on("click", DossiersMessage.SelectedDossier({ dossierId: "banque-de-france-1945-2025" }))
                .children("Ouvrir le dossier « Banque de France 1945–2025 » →")
            )
          ),
          h.article.class("dossier-card", "dossier-card-active").children(
            h.div.class("milestone-head").children(
              h.span.class("milestone-date").children("Dossier 03 · Clôturé"),
              h.span.class("badge", "badge-verdict-confirme").children("1880–2025")
            ),
            h.h2.class("dossier-title").children("La synarchie, ou le complot introuvable"),
            h.p.class("essay-p").children(
              "Un mot du XIXe siècle, une utopie théocratique publique, un mythe de 1941, des réseaux d'élites bien réels : le dossier sépare quatre objets que le vocabulaire courant confond, et confronte les sources d'Annie Lacroix-Riz aux pièces qu'elle invoque."
            ),
            h.div.class("kpi-grid").children(
              h.div.class("kpi").children(
                h.span.class("kpi-label").children("Analyses"),
                h.span.class("kpi-val").children("5")
              ),
              h.div.class("kpi").children(
                h.span.class("kpi-label").children("Pièces & bordereau"),
                h.span.class("kpi-val").children("28 + 18 lignes")
              ),
              h.div.class("kpi").children(
                h.span.class("kpi-label").children("Verdict"),
                h.span.class("kpi-val").children("Réseaux réels, mythe réel")
              ),
              h.div.class("kpi").children(
                h.span.class("kpi-label").children("Statuts du MSE"),
                h.span.class("kpi-val").children("0")
              )
            ),
            h.div.class("cta-strip").children(
              h.button
                .class("btn-primary")
                .attrs({ type: "button" })
                .on("click", DossiersMessage.SelectedDossier({ dossierId: "synarchie" }))
                .children("Ouvrir le dossier « La synarchie » →")
            )
          ),
          h.article.class("dossier-card", "dossier-card-active").children(
            h.div.class("milestone-head").children(
              h.span.class("milestone-date").children("Dossier 05 · Ouvert"),
              h.span.class("badge", "badge-verdict-confirme").children("1942–2026")
            ),
            h.h2.class("dossier-title").children("Le mystère Moulin"),
            h.p.class("essay-p").children(
              "Le 21 juin 1943, Jean Moulin est arrêté à Caluire. Qui a livré la réunion ? Hardy, probablement. A-t-il agi seul, ou avec l'accord des chefs de Combat et de Dulles ? Le dossier sépare l'arrestation, la trahison et le complot, et localise l'archive qui pourrait trancher : AN BB/18/7182, dossier 8 BL 4173."
            ),
            h.div.class("kpi-grid").children(
              h.div.class("kpi").children(
                h.span.class("kpi-label").children("Analyses"),
                h.span.class("kpi-val").children("7")
              ),
              h.div.class("kpi").children(
                h.span.class("kpi-label").children("Pièces & bordereau"),
                h.span.class("kpi-val").children("33 + 12 lignes")
              ),
              h.div.class("kpi").children(
                h.span.class("kpi-label").children("Verdict"),
                h.span.class("kpi-val").children("Complot non établi")
              ),
              h.div.class("kpi").children(
                h.span.class("kpi-label").children("Cote à ouvrir"),
                h.span.class("kpi-val").children("8 BL 4173")
              )
            ),
            h.div.class("cta-strip").children(
              h.button
                .class("btn-primary")
                .attrs({ type: "button" })
                .on("click", DossiersMessage.SelectedDossier({ dossierId: "mystere-moulin" }))
                .children("Ouvrir le dossier « Le mystère Moulin » →")
            )
          ),
          h.article.class("dossier-card", "dossier-card-active").children(
            h.div.class("milestone-head").children(
              h.span.class("milestone-date").children("Transversal · CUE + Datalog"),
              h.span.class("badge", "badge-verdict-confirme").children("Recherche sémantique")
            ),
            h.h2.class("dossier-title").children("Explorateur sémantique inter-dossiers"),
            h.p.class("essay-p").children(
              "Interrogez l'ensemble du graphe CUE + Datalog par personnage ou institution (avec trajectoires temporelles #Sourced), par date précise (qui faisait quoi en 1800, 1943 ou 1947 ?), par type de relation documentée ou par rectifications #prev."
            ),
            h.div.class("kpi-grid").children(
              h.div.class("kpi").children(
                h.span.class("kpi-label").children("Acteurs unifiés"),
                h.span.class("kpi-val").children(`${SEMANTIC_INDEX.actors.length}`)
              ),
              h.div.class("kpi").children(
                h.span.class("kpi-label").children("Événements datés"),
                h.span.class("kpi-val").children(`${SEMANTIC_INDEX.events.length}`)
              ),
              h.div.class("kpi").children(
                h.span.class("kpi-label").children("Relations"),
                h.span.class("kpi-val").children(`${SEMANTIC_INDEX.relations.length}`)
              ),
              h.div.class("kpi").children(
                h.span.class("kpi-label").children("Rectifications #prev"),
                h.span.class("kpi-val").children(`${SEMANTIC_INDEX.revisions.length}`)
              )
            ),
            h.div.class("cta-strip").children(
              h.button
                .class("btn-primary")
                .attrs({ type: "button" })
                .on("click", DossiersMessage.SelectedDossier({ dossierId: "explorateur" }))
                .children("Ouvrir l'explorateur sémantique →")
            )
          )
        )
      ),
      h.section.class("wrap", "section-block").children(
        h.div.class("section-head").children(
          h.div.class("kicker").children("Méthodologie · sycophante"),
          h.h2.children("Une histoire totale assistée par l'IA et la data science — promesses et garde-fous"),
          h.p.class("section-sub").children(
            "Ce site expérimente une manière de faire de l'histoire à l'ère des agents IA et de la donnée structurée : croiser en quelques heures des silos d'archives qui ne se parlaient presque jamais, sans jamais confondre vitesse d'exécution et certitude historique."
          )
        ),
        h.div.class("two-col").children(
          h.article.class("card", "card-state-power").children(
            h.div.class("milestone-date").children("Ce que l'IA + la data science rendent possible"),
            h.h3.children("Croiser les mondes et ouvrir chaque preuve"),
            h.ul.class("fact-list").children(
              h.li.children("Histoire totale multi-sources : croiser sur un même sujet textes de loi, PV manuscrits, bulletins de police (AN F/7), séries comptables longues (FRASER, Webstat, DFIH, INSEE) et archives étrangères déclassifiées (FRUS, CIA CREST, FOMC, Bundesbank)."),
              h.li.children("Reproductibilité et transparence : au lieu d'un livre fermé où personne ne vérifie les notes, chaque chiffre et chaque citation renvoie vers sa cote, son statut de preuve et son fac-similé."),
              h.li.children("Pont vers la salle de lecture : préparer un plan de tir chirurgical avec les cotes exactes à commander (SPAHI, ANMT 57 AQ, Minutier central, CAEF) au lieu d'y errer des mois.")
            )
          ),
          h.article.class("card", "card-banque-power").children(
            h.div.class("milestone-date").children("Les deux pièges à verrouiller en permanence"),
            h.h3.children("L'hallucination polie & le biais du réverbère numérique"),
            h.ul.class("fact-list").children(
              h.li.children("Le sur-verdict : sans discipline humaine impitoyable, un modèle lisse les trous, invente une cote ou généralise trop vite à partir d'un extrait. C'est l'humain qui tient le rasoir critique, la question falsifiable et le doute."),
              h.li.children("Le biais du réverbère : l'IA ne lit que ce qui est numérisé (e-rara, FRASER, FRUS, Persée, HAL). Les cartons papier non scannés restent invisibles — d'où l'obligation stricte des statuts « localisé » et « secondaire à vérifier »."),
              h.li.children("Règle d'or : l'IA accélère le dépouillement, structure les séries et expose les contradictions ; elle ne remplace jamais l'ouverture physique de la pièce originale.")
            )
          )
        )
      )
    )
})
