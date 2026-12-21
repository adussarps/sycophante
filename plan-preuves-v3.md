# Sycophante V3 — De l’affirmation à la pièce

## Vue d’ensemble

**Projet de mise en œuvre, 20 décembre 2026.** Le lecteur doit pouvoir choisir une phrase du récit, retrouver ce qui la justifie et comprendre ce qui pourrait la faire réviser. Une fiche bien remplie ne suffit pas : la même pièce peut établir un paiement, suggérer une dépendance et ne rien dire d’un ordre politique.

La première livraison portera sur quatre cas, sans attendre la reprise de tout le fonds. Le pilote sera réussi si un lecteur extérieur peut retrouver chaque passage, refaire chaque calcul et distinguer, sans explication orale, le constat, l’interprétation et la question ouverte.

## Point de départ

Sur la copie de travail examinée, Dossier 07 inclus : 8 dossiers, 214 fiches, 28 séries, 55 PDF et 27 fac-similés. Six dossiers ont un modèle CUE, soit 65 affirmations structurées. Ce dernier chiffre ne compte pas toutes les affirmations publiées. Le rapport signale quatre affirmations « confirmées » sans trace lue au sens de ses règles. Ce sont des demandes de relecture, pas quatre réfutations.

- [Méthode actuelle](methode.md) : préserver la distinction entre trace, interprétation et mémoire. Ajouter la question « probant pour quoi ? » à chaque usage d’une pièce.
- [Biens nationaux](archives/series/biens-nationaux-1791-1798.csv) : la correction du Dossier 00 distingue désormais nominal, estimation, rapport et écart. Elle ne vérifie pas les quittances et ne reconstitue pas encore les versements.
- [Schéma](model/schema/epistemic.cue) et [règles](model/schema/rules.dl) : les contrôles portent surtout sur les fiches. Un fichier peut tenir lieu de lecture, et deux fiches sans ascendance renseignée peuvent passer pour deux sources indépendantes.

## Objectifs et limites

| Résultat recherché | Critère de sortie | Où le vérifier |
| --- | --- | --- |
| Retrouver la preuve | Chaque proposition pilote a au moins une observation localisée ou une lacune explicite. Aucune conclusion ferme ne repose uniquement sur une lacune. | Export du modèle et lecture de la page citée |
| Refaire les calculs | Chaque chiffre dérivé du pilote se reproduit à l’arrondi annoncé, ou reste marqué « rapporté, non reproduit ». | Registre des calculs, CSV et tableau du site |
| Exposer le désaccord | Chaque hypothèse causale pilote a une explication concurrente, un test discriminant et une condition de révision. | Lecture croisée des quatre cas |
| Migrer sans perte | Toutes les anciennes références restent résolubles. Le rapport compte séparément les fiches reprises, les anciennes fiches et les exclusions motivées. | Comparaison de deux inventaires de la même révision |

Hors périmètre : noter la « vérité » sur 100, automatiser le jugement historique, imposer une deuxième source pour tout fait, remplacer le site statique ou ouvrir un neuvième dossier. Une pièce indisponible reste visible. Un résultat négatif ne signifie pas que le document n’a jamais existé.

## Exigences, hypothèses et règles de contrôle

- `R-1` Identifier la proposition exacte, son auteur, sa portée géographique et temporelle, son type et la phrase effectivement publiée. Distinguer « X écrit que P » de « P a eu lieu ».
- `R-2` Pour chaque lien, montrer le passage ou la cellule, la version consultée, le contexte, le sens du lien (appui, objection, nuance, contexte), le raisonnement et sa limite. Distinguer transcription, traduction, paraphrase et calcul.
- `R-3` Séparer accès, étendue de la lecture, authenticité, transmission, proximité des faits, intégrité, indépendance et relecture humaine. Admettre « inconnu » pour chaque dimension. Consigner auteur de la vérification, date, motif et état antérieur.
- `R-4` Pour toute quantité dérivée, enregistrer les entrées, unités, dates, lieu, population, dénominateur, hypothèses, formule, intervalle et arrondi. Ne pas substituer zéro à une valeur absente.
- `R-5` Distinguer contact, convergence, financement, coordination, dépendance, instruction et contrôle effectif. Aucun lien n’entraîne automatiquement le suivant. Examiner aussi les contraintes structurelles et les alternatives disponibles.
- `R-6` Montrer dans le récit et dans le détail la même réserve décisive. Un changement de pièce, d’entrée numérique ou d’interprétation rouvre les conclusions qui en dépendent pour relecture.

| Hypothèse | Vérification |
| --- | --- |
| `A-1` Le format statique et les identifiants actuels suffisent au pilote. | Produire les quatre parcours avec Bun, CUE, Datalog et Vite ; mesurer le poids chargé à l’ouverture. |
| `A-2` Les dossiers mélangent parfois plusieurs œuvres sous une cote de travail. | Décomposer PRE-009 avant de choisir la granularité définitive. |

| Règle | Test qui doit la protéger |
| --- | --- |
| `I-1` Conserver n’est pas lire. | Un PDF seul ne fait pas passer une pièce à « lu ». Un relevé numérique peut attester une consultation, sans être compté comme citation. |
| `I-2` Les conditions de preuve s’appliquent au même lien. | Une mémoire lue plus une archive non ouverte ne suffisent pas à confirmer un acte administratif. La mémoire peut établir les propos tenus par son auteur. |
| `I-3` Deux copies ne font pas deux témoignages. | ART-010 et TRN-019 conservent leurs identifiants, mais renvoient au même article de Braden. Une ascendance inconnue reste inconnue. |
| `I-4` La date du témoignage n’est pas celle de l’événement. | Un rapport de 1945 sur 1922 est rétrospectif. Seule une cause prétendument postérieure à son effet déclenche l’alerte causale. |
| `I-5` Un contrôle de forme ne prononce pas un verdict. | Des preuves recevables mais contradictoires ouvrent une revue motivée ; aucune promotion automatique après un build réussi. |

## Conception proposée

Conserver les identifiants des dossiers et fiches comme points d’entrée. Ajouter des identifiants stables pour les documents, leurs versions et les observations. Une cote peut contenir plusieurs documents ; une édition peut reproduire plusieurs originaux. Les liens vers les pièces ne doivent pas dépendre de leur ordre dans un tableau.

```mermaid
flowchart LR
  P[Proposition] --> L[Lien argumenté]
  L --> O[Observation localisée]
  O --> V[Version consultée]
  V --> D[Document]
  D --> F[Fonds et cote]
  V --> A[Copie numérique si disponible]
  O --> C[Calcul éventuel]
  C --> E[Observations utilisées]
  P --> M[Pièce manquante ou objection]
```

**Répartition du travail.** Les fiches et les CSV conservent les relevés et leurs références. CUE vérifie les champs et les liens ; le générateur calcule les nombres d’extraits et inventorie les fichiers au lieu de demander de les déclarer. Datalog signale dépendances, contradictions et effets d’une correction. L’éditeur justifie le verdict, notamment pour distinguer absence de preuve, contradiction, preuve partielle et réfutation. Le site lit cet export commun.

**Inventaire de conservation.** Garder séparément le relevé d’acquisition et l’inventaire recalculé : empreinte SHA-256 complète, taille, provenance, date, édition, droits, OCR et transformations. Un changement de contenu exige une nouvelle version reliée à l’ancienne. Ne pas inventer une date de collecte manquante. Un pointeur Git LFS ne compte pas comme fac-similé accessible.

### Quatre essais avant généralisation

| Cas | Ce que le lecteur doit pouvoir contrôler | Ce qui rouvrirait la conclusion |
| --- | --- | --- |
| **1973 — MOD-005** | [Convention, art. 2, page imprimée 13](https://www.senat.fr/rap/1973-1974/i1973_1974_0090.pdf#page=11) : plafond de 20,5 Md F, dont 10,5 non rémunérés. Séparer autorisation légale et tirage effectif. | Une autre version applicable ou des comptes montrant le montant effectivement utilisé, pour la seconde question. |
| **Anzin — PRE-009** | Séparer évaluation des parts, rachat, avance et cession. Conserver 2 418 505 et 2 261 700 livres comme montants à rapprocher, sans les moyenner. Refaire la simulation de juillet et expliciter pourquoi elle ne mesure pas un bénéfice. | Minute AN MC/ET/XLVIII/550, comptes ANMT 49 AQ, quittances, cours locaux et ventes comparables. |
| **Synarchie — SYN-009** | Distinguer ce que rapporte la police en 1945, la source qu’elle invoque et la fondation alléguée en 1922. Construire deux scénarios : organisation constituée ou reconstruction tardive d’un réseau. | Document contemporain indépendant, statut, liste de membres ou procès-verbal dont l’origine est établie. |
| **ACUE — TRN-012** | [Aldrich, p. 185 et 214](https://warwick.ac.uk/fac/soc/pais/people/aldrich/publications/oss_cia_united_europe_eec_eu.pdf) : rapprocher le résumé de ses réserves. Distinguer bailleur, intermédiaire, part budgétaire estimée et pouvoir de décision. | Comptes annuels des deux parties ; instructions et traces de leur exécution pour la question du contrôle. |

Pour l’enquête économique, établir les positions avant et après la décision : créances, dettes, actifs, revenus et charges. Distinguer coût converti, décote par rapport au marché contemporain et résultat après revente. Pour l’enquête causale, décrire le mécanisme, ses conditions, un cas contraire et l’observation qui départage les lectures rivales. Une chronologie compatible ne suffit pas.

## Alternatives

Enrichir uniquement la fiche serait plus rapide, mais laisserait le même statut couvrir un relevé publié et une minute non lue. Migrer tout le corpus d’un coup obligerait à figer le modèle avant d’avoir rencontré les quatre difficultés. Le pilote progressif conserve la lecture actuelle et rend les cas non repris reconnaissables.

## Étapes et déploiement

| Étape | Pourquoi maintenant | Livraison et critère de passage |
| --- | --- | --- |
| 1. Inventaire contradictoire | Mesurer les lacunes avant toute migration. | Produire un rapport sans modifier les fiches. Comparer les 214 notices aux supports, extraits et relevés. Examiner en premier Hardy, les galeries et les deux assertions transatlantiques signalées. Documenter les divergences Seine, décembre 1794 et juin 1795, sans trancher par défaut. |
| 2. Premier parcours : 1973 | Un texte précisément localisé permet de tester le chemin complet. | Relier une proposition et sa réserve à l’article 2, montrer le passage dans le tiroir et tester les faux positifs des règles I-1 et I-2. |
| 3. Calculs : Anzin | Le lien à la pièce doit exister avant de calculer. | Rejouer une simulation depuis les entrées et retrouver les deux bornes. Vérifier les 18 références. Pour toute quittance absente, montrer la lacune, jamais un versement fictif. |
| 4. Dépendances : Synarchie et ACUE | Les cas précédents ne testent pas les sources communes ni l’influence. | Séparer témoignage, cause et décision ; fusionner les témoins communs sans effacer les notices. Vérifier I-3 à I-5 et faire relire les quatre cas. |
| 5. Consultation publique | Attendre des exemples relus avant de généraliser les verdicts. | Ajouter le parcours « Examiner cette affirmation », les contradictions, les filiations et la liste des consultations prioritaires. Tester au clavier et sur mobile, y compris hors ligne pour les miroirs. |
| 6. Reprise par dossier | Les erreurs héritées restent visibles sans bloquer toutes les recherches. | Traiter d’abord les conclusions fermes, puis les autres propositions. Couvrir explicitement 00 et 04, absents du modèle initial. Comparer inventaires et routes avant de rendre chaque lot obligatoire. |

**Premier travail concret :** établir l’inventaire sans écriture et produire une fiche de comparaison pour MOD-005. Critère de revue : une autre personne retrouve l’article sans aide et explique pourquoi il ne donne pas le tirage du Trésor.

Pendant la transition, signaler « ancien modèle, non réévalué » et ne pas supprimer les données existantes. Les erreurs de structure bloquent les nouveaux lots ; les lacunes déclarées restent publiables. En cas de régression, revenir à la dernière vue relue pour le lot concerné, en conservant les observations, les réserves et l’historique des corrections.

## Vérification et suivi

Pour chaque lot, publier les totaux par statut, les liens manquants, les documents partagés, les calculs reproductibles et les conclusions à revoir. Tester des exemples valides **et** invalides : PDF non lu, cote manquante, citation de seconde main, dénominateur absent, intervalle inversé, projection rétrospective et contradiction non résolue. Comparer le texte affiché, le détail, les données téléchargées et leurs sources. Vérifier les liens relatifs sous le préfixe GitHub Pages.

**Relecture humaine :** vérifier le passage et les pages voisines, les omissions, la traduction, l’intérêt du producteur et les objections. Noter ce qui ferait changer d’avis. Classer les visites en salle d’abord par capacité à départager deux hypothèses, puis par faisabilité ; le nombre de citations seul ne décide pas.

## Droits et confidentialité

Vérifier les droits de reproduction et les restrictions de consultation avant de diffuser un nouveau fichier. En cas de doute, publier la référence et la limite d’accès, pas le fichier. Ne pas confondre l’accès à un document nominatif et l’autorisation d’en republier le contenu.

## Dépendances

| ID | Besoin | En cas d’absence |
| --- | --- | --- |
| `D-1` | Accès aux pièces et aux instruments de recherche | Garder la cote et l’échec documenté ; ne pas clore la question concernée. |
| `D-2` | Relecture indépendante pour les quatre parcours | Conserver l’état provisoire ; ne pas présenter l’extraction automatique comme une vérification humaine. |

## Questions et risques

| ID | Question à trancher par le pilote | Position par défaut |
| --- | --- | --- |
| `Q-1` | Deux chiffres divergents décrivent-ils vraiment la même opération, période et unité ? | Conserver les deux observations séparées jusqu’à rapprochement documenté. |
| `Q-2` | Deux récits sans référence commune visible sont-ils indépendants ? | Indépendance inconnue ; rechercher la source amont. |
| `Q-3` | Quand figer le format public des observations ? | Après examen des quatre parcours et avant migration générale. Documenter alors les garanties durables et la compatibilité des anciens liens. |
