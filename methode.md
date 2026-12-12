# Méthode

## Trois étages, à ne jamais confondre

1. **La trace** — le document produit par une institution à une date. C'est la seule chose qui prouve.
2. **L'interprétation** — ce qu'un historien en tire. Utile, testable, jamais probante par elle-même.
3. **La mémoire** — ce que l'institution raconte d'elle-même. À traiter comme un objet d'étude, pas comme une source.

Le passage de 1 à 2 est le travail de l'historien. Le passage de 3 à 1 est l'illusion ordinaire.

## Ce qu'on peut extraire d'un livre d'historien

On en extrait des **références**, pas des archives. Une référence mène au document ; une citation le remplace. Le bordereau note donc, pour chaque document cité :

- la cote et le dépôt tels que l'auteur les donne ;
- la page où il l'invoque ;
- ce qu'il en dit ;
- ce qu'il en tire ;
- le statut de vérification ;
- l'écart constaté entre le document et la phrase construite dessus.

Le contre-argumentaire sérieux ne consiste presque jamais à accuser un historien d'avoir inventé une pièce. Il consiste à montrer que la pièce dit moins, ou autre chose, que ce qu'on lui fait porter. La colonne « écart » est donc le vrai produit de l'exercice.

## Ce que la police documente

Une archive de police ne documente pas le pouvoir : elle documente **ce que la police croyait du pouvoir**, et ce qu'elle était chargée de surveiller. Elle est probante sur la représentation, la peur, la surveillance, la fabrication administrative d'un ennemi. Elle ne l'est pas sur les faits qu'elle prétend rapporter, sauf corroboration indépendante.

## Règle de corpus

Pour chaque bloc, écrire d'avance : pourquoi ces sources et pas d'autres, ce qu'elles ne peuvent pas contenir, et ce qui manque. Une lacune consignée est un résultat ; une lacune passée sous silence est une erreur qui reviendra.

## Histoire totale assistée par l'IA et la data science — ambitions et garde-fous

`sycophante` explore une manière contemporaine de pratiquer l'**histoire totale** : utiliser des agents IA et la donnée structurée pour relier des silos qui ne se parlent presque jamais dans la recherche cloisonnée — droit positif, procès-verbaux manuscrits, bulletins de police, séries comptables longues, prosopographie notariale, archives étrangères déclassifiées et confrontation des écoles historiographiques — tout en exposant chaque preuve et chaque fac-similé au clic du lecteur.

Cette accélération n'a de valeur que sous **deux garde-fous permanents** :
1. **Contre l'hallucination polie et le sur-verdict :** sans contrôle humain serré, un modèle tend à lisser les lacunes, extrapoler à partir d'un extrait ou durcir un verdict au-delà des pièces lues. L'IA accélère le dépouillement et la mise en série ; l'humain reste le garant de la question falsifiable, de la clause de commensurabilité et du rasoir critique.
2. **Contre le biais du réverbère numérique :** un agent ne lit directement que ce qui est numérisé (`e-rara`, `FRASER`, `FRUS`, `CIA CREST`, `Persée`, `HAL`, `Internet Archive`). Tout ce qui dort en cartons papier (SPAHI, ANMT, Minutier central, CAEF, archives étrangères non scannées) reste hors de portée directe — d'où l'obligation absolue des paliers `localisé` et `secondaire_a_verifier`.

## Quand clore une enquête ? Saturation de la preuve et révisabilité ouverte

En histoire, on n'épuise jamais matériellement toutes les sources (un seul fonds privé comme *Hope & Co.* à Amsterdam pèse 185 mètres linéaires ; la série `F/7` des kilomètres). Une enquête ne s'arrête donc pas à l'épuisement absolu des cartons, mais à la **saturation de la preuve sur la question posée** : le point où de nouvelles pièces n'inversent plus le mécanisme établi mais l'affinent.

Clore un dossier signifie donc deux choses indissociables :
- **Acter un état stabilisé** qui répond à la question falsifiable sur pièces ;
- **Laisser le dossier ouvert et révisable**, assorti d'un **plan de tir chirurgical** (les quelques cotes françaises ou étrangères exactes dont l'ouverture en salle de lecture pourrait encore infléchir ou nuancer le verdict).

## Modélisation formelle (CUE + Datalog) : le « type-checker » de la méthode

Pour éviter que les règles ci-dessus restent des vœux pieux — surtout lorsqu'un humain et des agents IA travaillent vite sur des dizaines de pièces — `sycophante` double ses récits d'une **couche de vérification formelle** en deux étages dans `model/` :

1. **Invariants locaux en CUE (`model/schema/epistemic.cue`)** — unifie données et contraintes de méthode avant tout build (`cue vet`) :
   - **Règle des trois étages** : aucune affirmation ne peut porter un verdict `confirme` ou `refute` si elle ne s'appuie pas sur au moins une pièce de `layer: "trace"` au palier `lu` ou `confronte` ; une pièce `memoire` seule ne prouve jamais un fait matériel.
   - **Règle de lecture effective** : le statut `lu` ou `confronte` exige au moins un extrait verbatim attesté ou un miroir local vérifié (`pdf` / `facsimile`).
   - **Règle de datation bornée** : chaque événement porte un intervalle `[start, end]` ISO (`YYYY-MM-DD`) explicitant la marge d'incertitude chronologique.
   - **Provenance atomique (`#Sourced`) & trajectoires temporelles (`#ActorPhase`)** : les scalaires critiques (dates, rôles) embarquent leurs champs de définition `#source`, `#locator` et `#prev` (invisibles à l'export JSON mais validés entre packages par `cue vet` et projetés vers l'index sémantique), tandis que les acteurs portent des phases datées `[since, expired]` évitant les étiquettes anachroniques.
   - **Règle d'intégrité** : chaque référence (`pieceId`, `eventId`, `actorId`) est résolue et cohérente entre le modèle déclaratif et le corpus `archives/pieces/`.

2. **Raisonnement sur graphes en Datalog stratifié (`model/schema/rules.dl`)** — détecte les structures invisibles à la lecture linéaire :
   - **Circularité et chambres d'écho** : fermeture transitive du graphe `cites(A, B)` pour calculer le nombre de **racines indépendantes** derrière chaque affirmation ou thèse (`independent_root`, `echo_chamber`). Douze articles recopiant un même rapport de police ne valent qu'une seule source.
   - **Anachronismes causaux** : détection automatique de tout lien causal allégué `alleges_causes(T, E1, E2)` où `start(E1) > end(E2)` (une cause ne peut être postérieure à son effet).
   - **Contradictions relationnelles documentées** : confrontation des alliances alléguées par une thèse (`alleges_alliance`) aux relations hostiles documentées sur pièces primaires (`documented_relation` de type `targets_for_arrest`, `hunts`, `opposes`) sur la même fenêtre temporelle.
   - **Points de coupure du plan de tir** : identification automatique des pièces `localise` ou `a_localiser` dont dépendent le plus grand nombre d'affirmations ou de thèses non tranchées (`reading_room_pivot`), afin d'ordonner mathématiquement les cartons à ouvrir en salle de lecture.

### Garde-fou épistémique de la couche formelle

Un langage formel **ne prouve jamais la vérité historique** : il ne lit ni l'ironie, ni la mauvaise foi d'un témoin, ni le poids qualitatif d'un indice. Son rôle est négatif et hygiénique : **détecter les sur-verdicts, les corroborations circulaires, les anachronismes et les angles morts archivistiques** avant publication. Toute formalisation simplificatrice doit rester transparente, inspectable et subordonnée aux pièces brutes.
