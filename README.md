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
│   ├── pieces/       # 1 fichier Markdown + YAML par pièce (75 fiches : PRE-001 … MOD-028)
│   ├── series/       # Séries chiffrées brutes en .csv (1716-2026)
│   ├── facsimiles/   # Planches originales scannées et gravures libres
│   ├── pdf/          # Miroir local de petits PDF officiels (< 5 Mo)
│   └── manifest.json # Empreintes sha256, inventaire & compteurs générés au build
├── enquetes/         # Récits, questions falsifiables, bordereaux CSV et analyses (29 analyses)
│   ├── 00-law-caisse-escompte-assignats-1716-1797/
│   ├── 01-banque-de-france-1796-1945/
│   └── 02-banque-de-france-1945-2025/
├── scripts/          # build-corpus.ts : contrôle d'intégrité bordereaux/analyses/sourceIds & sync miroirs
└── app/              # Code pur (@effect/ui + Vite + SVG natifs)
```

À chaque `bun run typecheck`, `bun run dev` ou `bun run build` dans `app/`, `scripts/build-corpus.ts` vérifie la présence d'un `bordereau.csv` par dossier, l'absence de collision de préfixes d'analyses, la présence de chaque pièce et `sourceId` dans `archives/pieces/` et dans un bordereau avec un champ `ecart` renseigné, calcule les empreintes `sha256` et génère les compteurs unifiés par dossier et par palier.

## Enquêtes — Cycle « Monnaie et État »

Trois dossiers autonomes rassemblant **29 analyses**, **81 entrées de bordereau** et **75 fiches d'archives** (`archives/pieces/`) :

| Dossier | Question | Période | Analyses & pièces | État |
| --- | --- | --- | --- | --- |
| [`enquetes/00-law-caisse-escompte-assignats-1716-1797/`](enquetes/00-law-caisse-escompte-assignats-1716-1797/) | Pourquoi Law, la Caisse d'Escompte et les Assignats ont-ils tous failli avant 1800 ? | 1716–1797 | 4 analyses (dont contre-champ BoE `1797–1815`), 9 entrées au bordereau (`PRE-001`–`PRE-009`), 3 séries CSV | Instruit — verdict provisoire |
| [`enquetes/01-banque-de-france-1796-1945/`](enquetes/01-banque-de-france-1796-1945/) | La Banque de France a-t-elle exercé un pouvoir sur l'État, ou l'État sur elle ? | 1796–1945 | 18 analyses, 44 entrées au bordereau (38 fiches `.md` + 6 cotes `localise`), 7 fac-similés | Instruit — verdict provisoire |
| [`enquetes/02-banque-de-france-1945-2025/`](enquetes/02-banque-de-france-1945-2025/) | Du Circuit du Trésor à l'Eurosystème : dépossession de souveraineté ou transfert contradictoire ? | 1945–2025 | 7 analyses (`01`–`03`, `04a`, `04b`, `05a`, `05b`), 28 entrées au bordereau (`MOD-001`–`MOD-028`), contre-champ BoE/Fed | Instruit — verdict provisoire |
