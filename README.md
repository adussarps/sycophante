# sycophante

*συκοφάντης* (*sykophántēs*) — à Athènes, littéralement « celui qui montre les figues » : l'accusateur civique qui dénonçait devant les tribunaux les trafiquants de figues et les fraudeurs fiscaux.

Ici, le nom est pris par autodérision : on ouvre les notes de bas de page des historiens et les récits officiels des institutions, on commande la cote, on lit la pièce brute, et on note l'écart.

Ce dépôt regroupe nos enquêtes historiques fondées sur archives.

## Ambition

`sycophante` expérimente une **histoire totale assistée par l'IA et la data science** : croiser à grande vitesse droit, bilans comptables longs, police, prosopographie, archives étrangères déclassifiées et écoles historiographiques, puis publier un dossier vivant où chaque affirmation renvoie en un clic à sa cote, son statut et son fac-similé — tout en assumant explicitement les limites du numérisé et le plan de tir pour la salle de lecture.

## Règle commune

- **Trois étages, jamais confondus** : la *trace* (le document), l'*interprétation* (l'historien), la *mémoire* (ce que l'institution raconte d'elle-même). Voir `methode.md`.
- **Aucune cote sans source qui l'atteste.** Chaque entrée porte une URL vérifiée, une référence d'instrument de recherche, ou la mention explicite `NON VÉRIFIÉ`.
- **Quatre paliers de statut** : `cité` → `localisé` → `lu` → `confronté`. Une ligne ne monte que sur pièce.
- **Clôture par saturation, jamais par oubli** : on clôt un cycle quand la preuve est saturée sur la question posée, tout en gardant le dossier révisable dès qu'une nouvelle pièce (en ligne ou en salle) est ouverte.

## Architecture (principes premiers)

Le dépôt sépare strictement **la vérité brute**, **les enquêtes rédigées** et **le code applicatif** :

```text
sycophante/
├── archives/         # Source unique de vérité & miroir local (anti link-rot)
│   ├── pieces/       # 1 fichier Markdown + YAML par pièce
│   ├── series/       # Séries chiffrées brutes en .csv (1716-2026)
│   ├── facsimiles/   # Planches originales scannées et gravures libres
│   ├── pdf/          # Miroir local de petits PDF officiels (< 5 Mo)
│   └── manifest.json # Empreintes sha256, inventaire & compteurs générés au build
├── enquetes/         # Récits, questions falsifiables, bordereaux CSV et analyses
│   ├── 00-law-caisse-escompte-assignats-1716-1797/
│   ├── 01-banque-de-france-1796-1945/
│   ├── 02-banque-de-france-1945-2025/
│   ├── 03-synarchie/
│   ├── 04-prix-de-la-monnaie/
│   ├── 05-mystere-moulin/
│   ├── 06-art-moderne/
│   ├── 07-architecture-transatlantique/
│   └── 08-parti-des-fusilles/
├── model/            # Couche épistémique formelle : schéma CUE v2 (#Sourced) + moteur Datalog stratifié
│   ├── schema/       # epistemic.cue (invariants 3 étages) & rules.dl (circularité, anachronismes, pivots)
│   ├── dossiers/     # Modèles CUE déclaratifs (01-bdf, 02-bdf, 03-synarchie, 05-mystere-moulin, 06-art-moderne, 07-architecture-transatlantique)
│   └── engine/       # datalog.ts, verify-model.ts, datalog.test.ts
├── scripts/          # build-corpus.ts, build-series.ts, check-editorial.ts : contrôle d'intégrité & sync miroirs
└── app/              # Code pur (@effect/ui + Vite + SVG natifs)
```

À chaque `bun run typecheck`, `bun run dev` ou `bun run build` dans `app/`, `scripts/build-corpus.ts` vérifie la présence d'un `bordereau.csv` par dossier, l'absence de collision de préfixes d'analyses, la présence de chaque pièce et `sourceId` dans `archives/pieces/` et dans un bordereau avec un champ `ecart` renseigné, calcule les empreintes `sha256` et génère les compteurs unifiés par dossier et par palier.

## Parcours de lecture

L’accueil (`#dossiers`) réunit les neuf enquêtes et les filtres par cycle. L’[inventaire généré](archives/manifest.json) donne les effectifs par dossier et par statut.

- `#parti-des-fusilles` : lire treize pages de L’Humanité, vérifier le tableau de Lacroix-Riz et comparer les 48 noms du 22 octobre 1941 aux pièces de Nuremberg.

- `#atlas` : choisir Perregaux pour suivre trois passages de 1800 et 1805. Chaque branche relie un nom à un acte, sans inférer d’alliance entre les personnes citées. Les titres de 1808 restent rapportés.
- `#edition/chronologie` : interroger les événements et relations des six modèles qui en comportent. Chaque point compte les notices par date de début ; la recherche retient les intervalles qui recoupent la période. « Qui finance Jackson Pollock ? » filtre les destinataires, « Qui est financé par la CIA ? » les financeurs. Les liens codés ne prouvent pas à eux seuls un décaissement.
- `#edition/parcours` : suivre Dulles, Donovan et Braden. « Quel lien entre Dulles et Braden ? » dans la chronologie cherche une relation explicite dans les deux sens. « Dulles et Braden » retrouve aussi les notices. Le texte de 1967 se retrouve dans deux dossiers, avec le même extrait et la même adresse.
- `#edition/indemnisation` : comparer les plafonds légaux et le calcul du prix de rachat (`MOD-001`, vues 304, 308 et 310) à l’échange rapporté par Manas (`MOD-029`, note 7) et au remboursement décrit par la Cour des comptes (`MOD-018`, vue 10, p. 13). L’écart de 29 F par action reste à expliquer.
- Pour servir l’édition sous `/sycophante/`, lancer `bun run dev --base /sycophante/ --port 5193` depuis `app/`. Sans `--base`, ouvrir le site à la racine pour que les chemins relatifs des fiches, des PDF et des décodeurs pointent vers les fichiers publics.
- Pour « Caluire en 1943 », sélectionner « Source commune ». `event_shared_root` signale deux fiches rattachées à la même notice qui remontent à une même fiche terminale. Chaque chemin affiché suit les citations du modèle ; il ne prouve ni emprunt du passage étudié ni indépendance des autres sources.
- `#edition/lecture` et `#edition/frise` : du calcul de Neymarck à la frise des preuves du dossier 01. Les courbes relient les usages d’une même fiche, sans inférer de causalité. Les intervalles ne sont pas proportionnels. Les questions servent à retrouver des relevés par mots-clés, pas à produire des réponses inédites.
- Dans la frise, demander « Les 750 millions ont-ils été versés ? », puis retirer `P2-002`. Datalog calcule les rôles requis qui perdent leur dernière trace lue pour la question entière (`power_loss`). Le vote perd son appui, le paiement restait à établir. Ce test de couverture ne mesure pas l’indépendance des sources.
- `#prix-de-la-monnaie` : comparer le pouvoir d’achat de 100 F aux prix de gros de 1913 à 1936 et ouvrir les fiches du dossier 04. Cette étude de cas ne dispose pas encore d’un modèle CUE autonome.
- `#sources`, `#explorateur` et `#methode` : retrouver une fiche, parcourir les événements et contrôler le raisonnement.

## Enquêtes

| Dossier | Question | Période | Analyses & pièces | État |
| --- | --- | --- | --- | --- |
| [`enquetes/00-law-caisse-escompte-assignats-1716-1797/`](enquetes/00-law-caisse-escompte-assignats-1716-1797/) | Pourquoi Law, la Caisse d'Escompte et les Assignats ont-ils tous failli avant 1800 ? | 1716–1797 | 4 analyses (dont contre-champ BoE `1797–1815`), 10 entrées au bordereau (`PRE-001`–`PRE-009`, `BF-027`), 3 séries CSV | Établi sur pièces |
| [`enquetes/01-banque-de-france-1796-1945/`](enquetes/01-banque-de-france-1796-1945/) | La Banque de France a-t-elle exercé un pouvoir sur l'État, ou l'État sur elle ? | 1796–1945 | 18 analyses, 49 fiches dont 16 localisées mais non ouvertes | Instruit — verdict provisoire |
| [`enquetes/02-banque-de-france-1945-2025/`](enquetes/02-banque-de-france-1945-2025/) | Du Circuit du Trésor à l'Eurosystème : dépossession de souveraineté ou transfert contradictoire ? | 1945–2025 | 7 analyses (`01`–`03`, `04a`, `04b`, `05a`, `05b`), 30 entrées au bordereau (`MOD-001`–`MOD-030`), contre-champ BoE/Fed | Instruit — verdict provisoire |
| [`enquetes/03-synarchie/`](enquetes/03-synarchie/) | La « synarchie » est-elle une société secrète réelle, et les sources d'Annie Lacroix-Riz permettent-elles de l'établir ? | 1880–2025 | 5 analyses, 28 entrées au bordereau (`SYN-001`–`SYN-028`), modèle CUE + Datalog, 2 séries CSV | Instruit — verdict provisoire |
| [`enquetes/04-prix-de-la-monnaie/`](enquetes/04-prix-de-la-monnaie/) | Comment une monnaie répartit-elle les pertes ? Pour chaque épisode daté : quel mécanisme a transféré quoi, de qui vers qui, avec quelle preuve ? | 1716–2025 | 5 analyses + synthèse, 23 entrées au bordereau (`MON-001`–`MON-023`), 2 séries CSV | En cours |
| [`enquetes/05-mystere-moulin/`](enquetes/05-mystere-moulin/) | Jean Moulin a-t-il été livré à Caluire par René Hardy seul, ou par un accord entre Barbie, Combat et Allen Dulles comme l'affirme Annie Lacroix-Riz ? | 1942–2026 | 7 analyses, 33 entrées au bordereau (`MOU-001`–`MOU-033`), 11 PDF LFS, contre-champ DE/UK/US (TNA, PA AA, Rapport Ryan DOJ 1983), modèle CUE + Datalog | En cours (`AN BB/18/7182` localisé) |
| [`enquetes/06-art-moderne/`](enquetes/06-art-moderne/) | L'art moderne américain est-il une création de l'État et de la CIA, et comment un prix élevé en vient-il à fabriquer de la valeur ? | 1870–2025 | 5 analyses, 24 entrées au bordereau (`ART-001`–`ART-024`), 2 séries CSV, 6 thèses (dont thèses contrariennes et invalidations), modèle CUE + Datalog | Instruit — verdict provisoire |
| [`enquetes/07-architecture-transatlantique/`](enquetes/07-architecture-transatlantique/) | L'Europe d'après-guerre (Blum-Byrnes, GATT, Mouvement européen, Jean Monnet, soft power culturel) est-elle une création pilotée par Washington et la CIA, ou un compromis asymétrique entre puissance américaine, élites européennes convergentes et ripostes nationales ? Cadre d'ensemble du Dossier 06 (`#transatlantique`). | 1940–1995 | 5 analyses, 25 entrées au bordereau (`TRN-001`–`TRN-025`, 8 PDF LFS), 2 séries CSV, 6 thèses (dont thèses contrariennes, Christophe Réveillard et invalidations), modèle CUE + Datalog | Instruit — verdict provisoire |
| [`enquetes/08-parti-des-fusilles/`](enquetes/08-parti-des-fusilles/) | Que comptent les « 75 000 fusillés » du PCF ? | 1940–1946, débats ultérieurs | 3 analyses, 50 fiches (`FUS-001`–`FUS-050`), [parcours](enquetes/08-parti-des-fusilles/ivry.tsv) et [cimetière d’Ivry](enquetes/08-parti-des-fusilles/ivry-1941.tsv) | En cours |

## Licences

- **Code** (`app/`, `scripts/`, `model/engine/`, `model/schema/`) : **MIT** — voir [`LICENSE`](LICENSE).
- **Enquêtes, analyses, méthode et modèles** (`enquetes/`, `methode.md`, `model/dossiers/`, `archives/pieces/*.md`, `archives/series/*.csv`) : **CC BY-SA 4.0** — voir [`LICENSE-CONTENT.md`](LICENSE-CONTENT.md).
- **Pièces d'archives tierces** (`archives/pdf/`, `archives/facsimiles/`, extraits verbatim cités) : exclues des licences ci-dessus ; elles conservent leur régime juridique propre (domaine public, documents publics administratifs ou droits d'origine).
