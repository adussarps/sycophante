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
│   ├── pieces/       # 1 fichier Markdown + YAML par pièce (BF-001.md … MOD-028.md)
│   ├── series/       # Séries chiffrées brutes en .csv (1800-2026)
│   ├── facsimiles/   # Planches originales scannées et gravures libres
│   ├── pdf/          # Miroir local de petits PDF officiels (< 5 Mo)
│   └── manifest.json # Empreintes sha256 & inventaire généré au build
├── enquetes/         # Récits, questions falsifiables, bordereaux et analyses
│   ├── 01-banque-de-france-1796-1945/
│   ├── 02-banque-de-france-1945-2025/
│   ├── 03-synarchie/
│   ├── 04-prix-de-la-monnaie/
│   └── 05-mystere-moulin/
├── model/            # Couche épistémique formelle : schéma CUE + moteur Datalog stratifié
│   ├── schema/       # epistemic.cue (invariants 3 étages) & rules.dl (circularité, anachronismes, pivots)
│   ├── dossiers/     # Modèles CUE déclaratifs (01-bdf, 02-bdf, 03-synarchie, 05-mystere-moulin)
│   └── engine/       # datalog.ts, verify-model.ts, datalog.test.ts
├── scripts/          # build-corpus.ts : contrôle d'intégrité des sourceIds & sync miroirs
└── app/              # Code pur (@effect/ui + Vite + SVG natifs)
```

À chaque `bun run typecheck`, `bun run dev` ou `bun run build` dans `app/`, `scripts/build-corpus.ts` vérifie qu'**aucune référence citée dans le code n'est absente de `archives/pieces/`**, calcule les empreintes `sha256` et expose les miroirs locaux (`.md`, `.csv`, fac-similés et `.pdf`) directement dans le Tiroir de sources du site.

## Enquêtes

| Dossier | Question | Périodes | État |
| --- | --- | --- | --- |
| [`enquetes/00-law-caisse-escompte-assignats-1716-1797/`](enquetes/00-law-caisse-escompte-assignats-1716-1797/) | Pourquoi Law, la Caisse d'Escompte et les Assignats ont-ils tous failli avant 1800 ? | 1716–1797 | Clôturé au stade numérique (2 analyses, 8 pièces, 2 CSV, 2 SVG) |
| [`enquetes/01-banque-de-france-1796-1945/`](enquetes/01-banque-de-france-1796-1945/) | La Banque de France a-t-elle exercé un pouvoir sur l'État, ou l'État sur elle ? | 1796–1945 | Clôturé au stade numérique (19 analyses, 7 fac-similés, 16 SVG, archives étrangères) |
| [`enquetes/02-banque-de-france-1945-2025/`](enquetes/02-banque-de-france-1945-2025/) | Du Circuit du Trésor à l'Eurosystème : dépossession de souveraineté ou transfert contradictoire ? | 1945–2025 | Instruit sur pièces (7 analyses, 47 pièces étrangères déclassifiées FRUS/CIA/FOMC/Bundesbank, contre-champ BoE/Fed) |
| [`enquetes/03-synarchie/`](enquetes/03-synarchie/) | La « synarchie » est-elle une société secrète réelle, et les sources d'Annie Lacroix-Riz permettent-elles de l'établir ? | 1880–2025 | Clôturé au stade numérique (5 analyses, 28 pièces, 1 bordereau d'audit, 2 CSV) |
| [`enquetes/04-prix-de-la-monnaie/`](enquetes/04-prix-de-la-monnaie/) | Comment une monnaie répartit-elle les pertes ? Pour chaque épisode daté : quel mécanisme a transféré quoi, de qui vers qui, avec quelle preuve ? | 1716–2025 | Ouvert — pilote 1914–1928 et comparaisons 1924–1928 / 1931–1936 (6 analyses dont synthèse, 23 pièces, 3 CSV, 2 séries) |
| [`enquetes/05-mystere-moulin/`](enquetes/05-mystere-moulin/) | Jean Moulin a-t-il été livré à la Gestapo par René Hardy avec l'accord des chefs de Combat et sous la supervision d'Allen Dulles, comme l'affirme Annie Lacroix-Riz ? | 1942–2026 | Ouvert — 7 analyses, 33 pièces, 1 bordereau d'audit, contre-champ DE/UK/US (TNA, PA AA, Rapport Ryan DOJ 1983), cartographie des 7 thèses & fabrique du pseudo-mystère ; cote Boissarie localisée (`AN BB/18/7182`, `8 BL 4173`) |

## Licences

- **Code** (`app/`, `scripts/`, `model/engine/`, `model/schema/`) : **MIT** — voir [`LICENSE`](LICENSE).
- **Enquêtes, analyses, méthode et modèles** (`enquetes/`, `methode.md`, `model/dossiers/`, `archives/pieces/*.md`, `archives/series/*.csv`) : **CC BY-SA 4.0** — voir [`LICENSE-CONTENT.md`](LICENSE-CONTENT.md).
- **Pièces d'archives tierces** (`archives/pdf/`, `archives/facsimiles/`, extraits verbatim cités) : exclues des licences ci-dessus ; elles conservent leur régime juridique propre (domaine public, documents publics administratifs ou droits d'origine).
