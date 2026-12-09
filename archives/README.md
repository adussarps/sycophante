# archives/ — Miroir local des sources primaires & séries chiffrées

Ce dossier constitue la **source unique de vérité** de `sycophante`. Son but est de prévenir le *link rot* (liens externes morts ou bloqués) et de séparer strictement les **pièces brutes** (`archives/`), les **enquêtes rédigées** (`enquetes/`) et le **moteur applicatif** (`app/`).

## Organisation

- `pieces/` — **1 fichier Markdown par pièce** (`BF-001.md` … `SYN-028.md`), muni d'un frontmatter YAML normalisé (`id`, `cote`, `depot`, `date`, `layer`, `status`, `url`) et des extraits bruts archivés.
- `series/` — **Séries statistiques brutes en `.csv`** (`1800-1815`, `1815-1913`, `1913-1924`, `1924-1936`, `1950-2026`, `2019-2025`, `actionnaires-1808`, `synarchie-1880-2025`, `synarchie-contre-champ-etranger`), directement exploitables en Python / R / tableur et servies par l'application.
- `facsimiles/` — Planches originales scannées et gravures libres de droits (domaine public / CC0 / CC BY-SA).
- `pdf/` — Miroir local de petits PDF officiels ou en libre accès (`< 5 Mo`) vérifiés par empreinte `sha256`. Aucun ouvrage sous droits d'auteur ni scan volumineux n'y est déposé.
- `manifest.json` — Index généré automatiquement par `scripts/build-corpus.ts` (tailles, empreintes `sha256` et contrôle d'intégrité de tous les `sourceIds`).
