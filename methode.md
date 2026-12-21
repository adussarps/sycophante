# Méthode

[Plan de travail V3 — De l’affirmation à la pièce](plan-preuves-v3.md) : évolution proposée de la méthode et critères de vérification des quatre cas pilotes.

[Premier audit documentaire](audit-preuves.md) : priorités de relecture, rapprochements et mode d’emploi de `bun run audit:evidence`.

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

## Modélisation formelle (CUE v2 + Datalog stratifié)

`sycophante` double ses récits d'une couche de vérification formelle dans `model/` :

1. **Invariants locaux en CUE (`model/schema/epistemic.cue`)** : dans le modèle initial, `confirme`/`refute` exige une pièce lue et une pièce hors `memoire`, pas nécessairement la même. Un extrait déclaré ou un miroir suffit au contrôle de forme de `lu`/`confronte`. S’y ajoutent les intervalles datés ISO ordonnés, la provenance atomique `#Sourced` (`#source` / `#locator` / `#prev` sur scalaires embarqués), les trajectoires temporelles d’acteurs `#ActorPhase` (`since` / `expired`) et le contrôle croisé avec `archives/pieces/*.md`.
2. **Raisonnement sur graphes en Datalog stratifié (`model/schema/rules.dl`)** : fermeture transitive des citations, détection de chambres d'écho mono-racine, anachronismes causaux, contradictions relationnelles documentées, calcul des points de coupure du plan de tir, et génération de l'index sémantique inter-dossiers (`Explorateur`).

Un langage formel ne prouve jamais la vérité historique : il sert de garde-fou vérifiable contre les sur-verdicts, les circularités et les anachronismes.

## Premier parcours juridique : 1973

Dans le dossier 02, épisode « Le mythe de 1973 », ouvrir **Examiner cette affirmation**. [MOD-CL-011](model/dossiers/02-banque-de-france-1945-2025.cue) isole la question des concours sans intérêt, sans remplacer la proposition plus large MOD-CL-002. L’[article 19 de la loi](archives/pieces/MOD-004.md) fixe la procédure. L’[article 2 de la convention](archives/pieces/MOD-005.md) précise la tranche non rémunérée. La [vue 11, page imprimée 13](archives/pdf/MOD-005_i1973_1974_0090.pdf#page=11) reproduit le texte ; la [vue 3](archives/pdf/MOD-005_i1973_1974_0090.pdf#page=3) le commente. Ce plafond ne mesure pas les tirages.

Pour ce pilote, `legalProof` relie chaque argument à une transcription identifiée par `observation` dans une fiche. La même pièce doit être une trace juridique lue ou confrontée, avec une cote, un passage, une page imprimée et une vue PDF. Une mention de contexte ne suffit pas à réfuter une proposition. L’empreinte SHA-256 fixe la copie consultée ; ni une date de collecte ni une relecture indépendante ne sont déduites du fichier.

Depuis `app/`, `bun run verify:model` recoupe les fiches et les PDF avec le modèle et produit les données du site. `bun run test:model` compare les transcriptions aux couches texte des deux vues, en normalisant les espaces, les apostrophes, la casse et le « A » initial de « A concurrence ». `bun run audit:evidence --json` expose les liens dans `models[].legalProofs`. La comparaison automatique ne remplace pas la relecture du fac-similé ni le contrôle de la version approuvée.

Dans [les règles Datalog](model/schema/rules.dl), `decisive_link` retient l’observation du même texte juridique lu, cité par la proposition et orienté dans le sens du verdict. Pour MOD-CL-011, seul l’article 2 contredit la proposition. L’article 19 donne le contexte. `claim_weak_backing` examine désormais aussi les réfutations. Pour les propositions non migrées, la vérification s’arrête à la présence d’une trace lue directement citée ; elle ne démontre pas que le passage est pertinent.

## Premier calcul : Anzin

Dans le dossier 00, annexe A3, ouvrir **Refaire le calcul**. Le [modèle partiel du dossier](model/dossiers/00-law-caisse-escompte-assignats-1716-1797.cue) ne reprend que PRE-007 et PRE-009. La fiche de synthèse est lue ; la minute AN MC/ET/XLVIII/550 est seulement localisée. Le statut de la fiche ne vaut pas lecture de la minute.

1. Retrouver le nominal dans le [CSV, cas 14](archives/series/biens-nationaux-1791-1798.csv), et les taux dans la [colonne métal du tableau 4.1](enquetes/00-law-caisse-escompte-assignats-1716-1797/analyses/02-caisse-escompte-et-assignats-1776-1797.md), lignes « Juil. 1795 » et « Juin 1795 ». Il s’agit des bornes relevées dans l’analyse, et non d’une nouvelle lecture du tableau original ou de la valeur mensuelle unique de juin.
2. [CUE](model/schema/conversion.cue) multiplie le nominal par chaque taux en points de base et divise par 10 000. Les demi-livres sont arrondies vers le haut. Le complément inverse les bornes. `verify:model` confronte les deux mois à l’analyse et juillet au CSV. `build:series` vérifie les unités, les intervalles et la compatibilité des 18 rapports à la précision publiée, sans prétendre reproduire les 17 autres acquisitions.
3. Datalog signale l’emprunt d’un barème à un autre département (`conversion_proxy`). Les lacunes du coût d’acquisition se répercutent sur la décote et le bénéfice (`conversion_gap`). L’absence d’un lien signifie « non documenté dans ce modèle », non « inexistant ». Même sans lacune formelle, le jugement reste à instruire.

Pour rejouer le calcul seul depuis `model/` : `cue export dossiers/00-law-caisse-escompte-assignats-1716-1797.cue -e 'dossier.conversions["anzin-1795"].periods'`. L’audit JSON conserve les bornes et les lacunes dans `models[].conversions`. Pour les montants concurrents et leurs provenances, voir [l’analyse 03, cas 14](enquetes/00-law-caisse-escompte-assignats-1716-1797/analyses/03-biens-nationaux-et-qui-gagne-qui-perd-1720-1799.md).

## Filiation documentaire : sans Chavin

Dans le dossier 03, section 3 bis, comparer les appuis de [TH-02](model/dossiers/03-synarchie.cue) avec et sans le rapport Chavin. La simulation porte sur les passages sélectionnés dans les neuf fiches d’appui, pas sur toutes les publications ni sur les objections. Elle ne modifie aucun verdict. Les décomptes ne sont ni des probabilités ni des nombres de témoignages indépendants.

- [CUE](model/schema/genealogy.cue) distingue le passage, son origine proposée et sa fiche. Chaque appui doit être représenté. Un fragment doit être retrouvable une seule fois dans la fiche locale. Cette vérification ne vaut ni lecture de l’original ni validation de la filiation.
- [Datalog](model/schema/rules.dl) suit les emprunts déclarés de passage en passage, dans le périmètre de la thèse. Les circuits sont signalés et bloquent la simulation. Une citation générale dans `cites` ne suffit pas. En écartant les fiches entières, on perdrait les neuf ; en retirant le rapport et ses reprises recensées, il reste sept passages sur douze dans sept fiches. Six remontent à une origine inconnue ; le septième renvoie à la note Martin, elle-même non consultée.
- La [fiche SYN-021](archives/pieces/SYN-021.md) regroupe copies OSS et « Résumé n° 6 ». La [fiche SYN-006](archives/pieces/SYN-006.md) associe la formule de la « mafia » au rapport tout en renvoyant au Résumé. Le classement du Résumé suit provisoirement l’attribution à Martin de [l’analyse 05](enquetes/03-synarchie/analyses/05-contre-champ-etranger-1941-1946.md). Comparer les versions françaises et américaines avant de trancher.
- `retrospective` compare la date du récit à celle du fait allégué. Ni [Action](archives/pieces/SYN-008.md) ni la [note des RG](archives/pieces/SYN-009.md) de 1945 ne causent la fondation alléguée de 1922. Leur retard n’invalide pas en soi leur contenu. Pour départager l’hypothèse d’une organisation constituée et celle d’une reconstruction tardive, rechercher des pièces contemporaines identifiables et établir leur transmission.

Depuis `app/`, `bun run audit:evidence --json` donne les passages, les dates et les deux périmètres dans `models[].genealogies`. `bun run verify:model` régénère le rapport public ; `bun run test:model` vérifie notamment le retrait transitif et les références invalides.

## ACUE : distinguer une part de budget d’un effet politique

Dans le dossier 07, acte III, ouvrir **Qui finance ? Qui décide ?**. Le [modèle](model/dossiers/07-architecture-transatlantique.cue) conserve les deux verdicts initiaux pour les soumettre à l’examen. Chaque passage appartient à une seule fiche citée par l’affirmation. Le vérificateur cherche le fragment dans la transcription pour une pièce lue, dans la notice pour une piste d’archives. Le [test du PDF](app/acue.test.ts) contrôle les cinq extraits d’Aldrich, omissions signalées comprises.

Pour `CL-05`, [CUE](model/schema/influence.cue) refait deux calculs à partir des estimations en livres rapportées [page 214](archives/pdf/TRN-012_aldrich-1997-oss-cia-acue.pdf#page=32). Le numérateur est américain, pas exclusivement CIA. Les deux bases couvrent des périodes emboîtées. La part de la seule CIA et les budgets annuels de 1953–1960 restent inconnus ; aucun zéro n’est imputé. Voir [l’analyse et les cotes à demander](enquetes/07-architecture-transatlantique/analyses/03-acue-cia-et-jean-monnet-construction-europeenne.md).

Pour `CL-11`, une demande, une décision et la trace de son effet permettraient d’examiner une intervention sur un choix précis. Ce test ciblé n’épuise pas les formes d’influence intellectuelle. Ni la circulation des idées ni le rejet de la CED ne suffisent à trancher la question du contrôle.

`influence_gap` exige une trace lue pour chaque rôle, sur le même lien et dans la même affirmation. L’absence de lacune ne prouverait ni la concordance des exercices comptables ni le sens de la causalité. Le rapport `bun run audit:evidence --json` expose ces contrôles dans `models[].influence` ; aucun verdict n’est produit par la règle.

## Banque de France : du titre de propriété à la décision

L’ouverture du dossier 01 se lit à trois niveaux. **En bref**, une question et une réponse bornée dans le temps. **Pour vérifier**, ouvrir une ligne : chaque observation donne sa date, son apport, sa source et, si possible, la vue du document. **Pour poursuivre**, le dernier paragraphe nomme ce qui manque. Les séries, les hypothèses concurrentes et l’audit complet restent accessibles dans le dossier.

Le [modèle](model/dossiers/01-banque-de-france-1796-1945.cue) sépare cinq questions. `power_gap` cherche les rôles manquants dans chacune, sans transférer le vote du 15 juin 1936 à une autre décision de crédit. Un registre d’émargement ne révèle pas nécessairement les bénéficiaires finaux. Une mention de [Delaisi](archives/pieces/BF-033.md) ne prouve ni parenté ni concertation. Deux rapports calculés sur le [relevé de Neymarck](archives/pieces/BF-032.md) comparent des personnes à des personnes et des titres à des titres. Aucun ne mesure la participation effective.

Pour reproduire : `bun run test:model` contrôle les repères et les vues locales. `bun run audit:evidence --json` expose `models[].power` (estimation, passages et lacunes). Les chiffres de Neymarck proviennent du texte indexé du § VII, sans miroir local ; un contrôle du tableau sur le scan reste souhaitable.
