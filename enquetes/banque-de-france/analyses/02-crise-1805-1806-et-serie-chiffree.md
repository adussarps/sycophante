# Chantier 2 — La crise de 1805-1806 dans les procès-verbaux et première série chiffrée (1800-1815)

Ce document rassemble deux volets établis à partir de pièces effectivement ouvertes et lues :

1. le **recensement et le diagnostic technique des procès-verbaux numérisés** de la Banque de France pour la période **juillet 1805 – mai 1806** (crise des Négociants réunis, rationnement des paiements en espèces, reprise en main d'avril 1806), avec lecture directe de trois séances clés sur les planches manuscrites ;
2. une **première série chiffrée annuelle 1800-1815** portant sur l'indicateur de l'enquête (escomptes commerciaux face aux avances au Trésor, encaisse métallique, billets en circulation, capital, dividendes, taux d'escompte), en séparant strictement les chiffres lus sur sources primaires (`primaire_lu`) et ceux issus de compilations ou d'études secondaires (`secondaire_a_verifier`).

---

## 1. Procès-verbaux numérisés (juillet 1805 – mai 1806)

### 1.1. Périmètre recensé sur le portail des Archives historiques de la Banque de France

L'interrogation du portail des procès-verbaux (<https://archives-historiques.banque-france.fr/archive/resultats/procesverbaux/n:94?type=procesverbaux&RECH_unitdate_debut=1805&RECH_unitdate_fin=1806>) restitue **273 notices** de séances pour les années 1805-1806, plus **1 index** couvrant 1800-1821 (*Répertoire 1*, <https://archives-historiques.banque-france.fr/ark:/56433/vta187fa2be726f3222>).

Sur la fenêtre **juillet 1805 – mai 1806** (du 3 juillet 1805 au 30 mai 1806), **141 séances** sont recensées :

| Instance | Nb de séances (juil. 1805 – mai 1806) | Cote / support repéré | Format en ligne |
| --- | ---: | --- | --- |
| **Conseil général** | 66 | `1069201116 AR 2`, Registre 3 (jusqu'au 31 déc. 1805) et Registre 4 (à partir du 8 janv. 1806) | PDF direct par séance |
| **Comité central** | 52 | Notices `ark:/79346/...` (dernière séance le **30 avril 1806**, supprimé par la loi du 22 avril 1806) | Visionneuse Binocle (tuiles JPEG IIPImage) |
| **Comité des livres et portefeuilles** | 15 | `1069200104 AR 1` (vérifiée sur la séance du 2 oct. 1805) | Visionneuse Binocle (tuiles JPEG IIPImage) |
| **Comité des billets** | 8 | Notices `ark:/79346/...` | Visionneuse Binocle (tuiles JPEG IIPImage) |

### 1.2. Diagnostic technique : téléchargement, OCR et lisibilité

1. **Verrou anti-bot sur le portail.** Les requêtes automatisées brutes (`curl` ou client HTTP sans JavaScript) vers `archives-historiques.banque-france.fr` — y compris directement vers une URL `.pdf` — reçoivent une page HTML de défi anti-bot (`Making sure you're not a bot!`, 2 633 octets, HTTP 200). Dans une session de navigateur réelle, les PDF se téléchargent normalement (HTTP 200, `application/pdf`).
2. **Zéro couche texte (OCR) dans les PDF du Conseil général.** Cinq PDF de séances clés ont été téléchargés dans une session navigateur et inspectés au niveau de leur structure interne :

| Fichier | Séance | Taille | Pages | Images | Polices (`/Font`) | `/ToUnicode` | Producteur PDF |
| --- | --- | ---: | ---: | ---: | ---: | ---: | --- |
| `PVCG18050924.pdf` | 24 sept. 1805 | 566 513 o | 5 | 5 | 0 | 0 | Acrobat Distiller 3.0 / Acrobat Pro DC 20.9 |
| `PVCG18051003.pdf` | 3 oct. 1805 | 373 332 o | 3 | 3 | 0 | 0 | idem |
| `PVCG18051009.pdf` | 9 oct. 1805 | 859 134 o | 9 | 9 | 0 | 0 | idem |
| `PVCG18060125.pdf` | 25 janv. 1806 | 370 171 o | 3 | 3 | 0 | 0 | idem |
| `PVCG18060513.pdf` | 13 mai 1806 | 1 800 687 o | 14 | 14 | 0 | 0 | idem |

Chaque page est une **image raster noir et blanc 1-bit (`CCITTFaxDecode`)** à haute définition (ex. 3 399 × 5 082 px pour `PVCG18050924.pdf`, 3 285 × 4 932 px pour `PVCG18060125.pdf`), **sans aucune couche texte extractible**. Les recherches plein texte automatiques y sont impossibles.

3. **Comités et Répertoire.** Les procès-verbaux du Comité central, du Comité des livres et portefeuilles, du Comité des billets ainsi que le *Répertoire 1* (1800-1821) sont servis dans la visionneuse **Binocle** (`v. 2.10.14.alpha-2`) sous forme de tuiles JPEG via IIPImage (`cgi-bin/iipsrv.fcgi`), également sans couche texte.
4. **Lisibilité pratique élevée à l'œil ou par vision.** L'examen visuel direct des planches (`PVCG18050924.pdf`, `PVCG18060125.pdf`, `PVCG18060129.pdf`) montre une **écriture manuscrite de commis très soignée, régulière et parfaitement lisible**, accompagnée en marge gauche de **manchettes analytiques** résumant chaque point de séance, ainsi que des signatures autographes des régents (Perregaux, Mallet l'aîné, Thibon, Delessert, Hottinguer, Sévène, Davillier, Flory, Cordier, Moreau, etc.). La lecture visuelle (à l'œil ou par vision) est donc tout à fait praticable sans déplacement en salle.

### 1.3. Cadence des séances et inventaire des séances clés (juillet 1805 – mai 1806)

La seule chronologie des séances du Conseil général dessine un sismographe de la crise :

- **Régime normal (juillet – 11 septembre 1805)** : 1 séance hebdomadaire (le mercredi : 3, 10, 17, 24, 31 juil. ; 7, 14, 21, 28 août ; 4, 11 sept.).
- **Paroxysme de septembre-novembre 1805** : **8 séances en 13 jours** du 18 au 30 septembre (dont 4 jours consécutifs du 24 au 27 sept.), **8 séances en octobre**, **8 séances en novembre** (dont 6, 7, 8 nov. de suite).
- **Épisode post-Austerlitz (décembre 1805)** : 3 jours consécutifs les 16, 17 et 18 décembre.
- **Sortie de crise et réforme (janvier – mai 1806)** : séance extraordinaire du samedi 25 janvier 1806 (réouverture des caisses), salve des 12, 13, 14 mars 1806 (examen du projet de réforme), **dernière séance du Comité central le 30 avril 1806**, puis séances de transition des 7, 13 (14 pages), 20 et 30 mai 1806 (installation du gouvernement Crétet).

#### A. Conseil général — séances clés de la crise et de la reprise en main

| Date | Séance / enjeu repéré | URL PDF vérifiée |
| --- | --- | --- |
| 18/09/1805 | Conseil général (début de l'accélération) | <https://archives-historiques.banque-france.fr/data/files/bdf.diffusion/images/PVCG/1800-1849/1069201116%20AR%202/Registre%203/PVCG18050918.pdf> |
| 19/09/1805 | Conseil général (extraordinaire) | <https://archives-historiques.banque-france.fr/data/files/bdf.diffusion/images/PVCG/1800-1849/1069201116%20AR%202/Registre%203/PVCG18050919.pdf> |
| 21/09/1805 | Conseil général — **lu partiellement (f° 276)** : complément du crédit de 12 M au Trésor, commande de la lettre à l'Empereur | <https://archives-historiques.banque-france.fr/data/files/bdf.diffusion/images/PVCG/1800-1849/1069201116%20AR%202/Registre%203/PVCG18050921.pdf> |
| 24/09/1805 | Conseil général (extraordinaire, 2 vend. an 14) — **lu (f° 276-279)** : rationnement des espèces, protêts, transcription de la lettre du 23 sept. à l'Empereur | <https://archives-historiques.banque-france.fr/data/files/bdf.diffusion/images/PVCG/1800-1849/1069201116%20AR%202/Registre%203/PVCG18050924.pdf> |
| 25/09/1805 | Conseil général (3 vend. an 14) — arrêté sur le paiement des dividendes en espèces (cité au PV du 25 janv. 1806) | <https://archives-historiques.banque-france.fr/data/files/bdf.diffusion/images/PVCG/1800-1849/1069201116%20AR%202/Registre%203/PVCG18050925.pdf> |
| 26/09/1805 | Conseil général (4 vend. an 14) — arrêté sur le paiement des mandats des comptes courants (idem) | <https://archives-historiques.banque-france.fr/data/files/bdf.diffusion/images/PVCG/1800-1849/1069201116%20AR%202/Registre%203/PVCG18050926.pdf> |
| 27/09/1805 | Conseil général (extraordinaire) | <https://archives-historiques.banque-france.fr/data/files/bdf.diffusion/images/PVCG/1800-1849/1069201116%20AR%202/Registre%203/PVCG18050927.pdf> |
| 30/09/1805 | Conseil général (8 vend. an 14) — arrêté sur le paiement du produit des escomptes et mandats (cité au PV du 25 janv. 1806) | <https://archives-historiques.banque-france.fr/data/files/bdf.diffusion/images/PVCG/1800-1849/1069201116%20AR%202/Registre%203/PVCG18050930.pdf> |
| 02/10/1805 | Conseil général | <https://archives-historiques.banque-france.fr/data/files/bdf.diffusion/images/PVCG/1800-1849/1069201116%20AR%202/Registre%203/PVCG18051002.pdf> |
| 03/10/1805 | Conseil général (3 p.) | <https://archives-historiques.banque-france.fr/data/files/bdf.diffusion/images/PVCG/1800-1849/1069201116%20AR%202/Registre%203/PVCG18051003.pdf> |
| 09/10/1805 | Conseil général (9 p. — première séance après le plafond du 6 octobre) | <https://archives-historiques.banque-france.fr/data/files/bdf.diffusion/images/PVCG/1800-1849/1069201116%20AR%202/Registre%203/PVCG18051009.pdf> |
| 15/10/1805 | Conseil général | <https://archives-historiques.banque-france.fr/data/files/bdf.diffusion/images/PVCG/1800-1849/1069201116%20AR%202/Registre%203/PVCG18051015.pdf> |
| 18/10/1805 | Conseil général (lendemain de l'AG du 25 vend. an 14 / 17 oct. 1805) | <https://archives-historiques.banque-france.fr/data/files/bdf.diffusion/images/PVCG/1800-1849/1069201116%20AR%202/Registre%203/PVCG18051018.pdf> |
| 23/10/1805 | Conseil général | <https://archives-historiques.banque-france.fr/data/files/bdf.diffusion/images/PVCG/1800-1849/1069201116%20AR%202/Registre%203/PVCG18051023.pdf> |
| 25/10/1805 | Conseil général | <https://archives-historiques.banque-france.fr/data/files/bdf.diffusion/images/PVCG/1800-1849/1069201116%20AR%202/Registre%203/PVCG18051025.pdf> |
| 30/10/1805 | Conseil général | <https://archives-historiques.banque-france.fr/data/files/bdf.diffusion/images/PVCG/1800-1849/1069201116%20AR%202/Registre%203/PVCG18051030.pdf> |
| 06/11/1805 | Conseil général | <https://archives-historiques.banque-france.fr/data/files/bdf.diffusion/images/PVCG/1800-1849/1069201116%20AR%202/Registre%203/PVCG18051106.pdf> |
| 07/11/1805 | Conseil général (16 brumaire an 14) — arrêté sur les bulletins de remboursement (cité au PV du 25 janv. 1806) | <https://archives-historiques.banque-france.fr/data/files/bdf.diffusion/images/PVCG/1800-1849/1069201116%20AR%202/Registre%203/PVCG18051107.pdf> |
| 08/11/1805 | Conseil général (17 brumaire an 14) — idem | <https://archives-historiques.banque-france.fr/data/files/bdf.diffusion/images/PVCG/1800-1849/1069201116%20AR%202/Registre%203/PVCG18051108.pdf> |
| 11/11/1805 | Conseil général | <https://archives-historiques.banque-france.fr/data/files/bdf.diffusion/images/PVCG/1800-1849/1069201116%20AR%202/Registre%203/PVCG18051111.pdf> |
| 13/11/1805 | Conseil général | <https://archives-historiques.banque-france.fr/data/files/bdf.diffusion/images/PVCG/1800-1849/1069201116%20AR%202/Registre%203/PVCG18051113.pdf> |
| 16/11/1805 | Conseil général | <https://archives-historiques.banque-france.fr/data/files/bdf.diffusion/images/PVCG/1800-1849/1069201116%20AR%202/Registre%203/PVCG18051116.pdf> |
| 16/12/1805 | Conseil général (séquence post-Austerlitz) | <https://archives-historiques.banque-france.fr/data/files/bdf.diffusion/images/PVCG/1800-1849/1069201116%20AR%202/Registre%203/PVCG18051216.pdf> |
| 17/12/1805 | Conseil général | <https://archives-historiques.banque-france.fr/data/files/bdf.diffusion/images/PVCG/1800-1849/1069201116%20AR%202/Registre%203/PVCG18051217.pdf> |
| 18/12/1805 | Conseil général | <https://archives-historiques.banque-france.fr/data/files/bdf.diffusion/images/PVCG/1800-1849/1069201116%20AR%202/Registre%203/PVCG18051218.pdf> |
| 31/12/1805 | Conseil général (fin du Registre 3) | <https://archives-historiques.banque-france.fr/data/files/bdf.diffusion/images/PVCG/1800-1849/1069201116%20AR%202/Registre%203/PVCG18051231.pdf> |
| 08/01/1806 | Conseil général (début du Registre 4 ; arrêté préparant un compte rendu à l'Empereur) | <https://archives-historiques.banque-france.fr/data/files/bdf.diffusion/images/PVCG/1800-1849/1069201116%20AR%202/Registre%204/PVCG18060108.pdf> |
| 25/01/1806 | Conseil général (extraordinaire) — **lu (f° 16-18)** : abrogation des arrêtés d'exception, réouverture des caisses | <https://archives-historiques.banque-france.fr/data/files/bdf.diffusion/images/PVCG/1800-1849/1069201116%20AR%202/Registre%204/PVCG18060125.pdf> |
| 29/01/1806 | Conseil général — **lu partiellement (f° 18, 20)** : escomptes des 23 et 27 janv., Desprez encore au comité d'escompte, gratification aux 12 mairies | <https://archives-historiques.banque-france.fr/data/files/bdf.diffusion/images/PVCG/1800-1849/1069201116%20AR%202/Registre%204/PVCG18060129.pdf> |
| 12/03/1806 | Conseil général (séquence de 3 jours avant le débat au Conseil d'État des 26 mars / 2 avril) | <https://archives-historiques.banque-france.fr/data/files/bdf.diffusion/images/PVCG/1800-1849/1069201116%20AR%202/Registre%204/PVCG18060312.pdf> |
| 13/03/1806 | Conseil général | <https://archives-historiques.banque-france.fr/data/files/bdf.diffusion/images/PVCG/1800-1849/1069201116%20AR%202/Registre%204/PVCG18060313.pdf> |
| 14/03/1806 | Conseil général | <https://archives-historiques.banque-france.fr/data/files/bdf.diffusion/images/PVCG/1800-1849/1069201116%20AR%202/Registre%204/PVCG18060314.pdf> |
| 23/04/1806 | Conseil général (lendemain de la loi du 22 avril 1806) | <https://archives-historiques.banque-france.fr/data/files/bdf.diffusion/images/PVCG/1800-1849/1069201116%20AR%202/Registre%204/PVCG18060423.pdf> |
| 30/04/1806 | Conseil général (après nomination de Crétet le 25 avril) | <https://archives-historiques.banque-france.fr/data/files/bdf.diffusion/images/PVCG/1800-1849/1069201116%20AR%202/Registre%204/PVCG18060430.pdf> |
| 07/05/1806 | Conseil général | <https://archives-historiques.banque-france.fr/data/files/bdf.diffusion/images/PVCG/1800-1849/1069201116%20AR%202/Registre%204/PVCG18060507.pdf> |
| 13/05/1806 | Conseil général (14 p. — jour du discours de Crétet à l'assemblée générale) | <https://archives-historiques.banque-france.fr/data/files/bdf.diffusion/images/PVCG/1800-1849/1069201116%20AR%202/Registre%204/PVCG18060513.pdf> |
| 20/05/1806 | Conseil général | <https://archives-historiques.banque-france.fr/data/files/bdf.diffusion/images/PVCG/1800-1849/1069201116%20AR%202/Registre%204/PVCG18060520.pdf> |
| 30/05/1806 | Conseil général | <https://archives-historiques.banque-france.fr/data/files/bdf.diffusion/images/PVCG/1800-1849/1069201116%20AR%202/Registre%204/PVCG18060530.pdf> |

#### B. Comité des livres et portefeuilles (`1069200104 AR 1`) et Comité des billets (inventaire intégral juil. 1805 – mai 1806)

Ces deux comités touchent directement l'indicateur de l'enquête (composition du portefeuille et volume des billets). Toutes les notices ci-dessous sont vérifiées :

| Date | Comité | Permalien notice / visionneuse |
| --- | --- | --- |
| 30/07/1805 | Comité des billets | <https://archives-historiques.banque-france.fr/ark:/79346/68f73fef95b16e728bea6b0451efd33c> |
| 02/08/1805 | Comité des billets | <https://archives-historiques.banque-france.fr/ark:/79346/92dfcdecb69164cebd9b64365a172f4f> |
| 23/08/1805 | Comité des billets | <https://archives-historiques.banque-france.fr/ark:/79346/5016b6a2500942f7920b65602504e865> |
| 02/10/1805 | Comité des livres et portefeuilles | <https://archives-historiques.banque-france.fr/ark:/79346/89484e14aa728c765ebe35348c57cb14> |
| 05/10/1805 | Comité des livres et portefeuilles | <https://archives-historiques.banque-france.fr/ark:/79346/60c99878aceebb721f0f3a89c06861cc> |
| 09/10/1805 | Comité des livres et portefeuilles | <https://archives-historiques.banque-france.fr/ark:/79346/2b268e01ede576664654ec767b8bd740> |
| 05/11/1805 | Comité des billets | <https://archives-historiques.banque-france.fr/ark:/79346/eb2781c39f779e00bc68d682a91e3a96> |
| 27/12/1805 | Comité des billets | <https://archives-historiques.banque-france.fr/ark:/79346/a732607dfc1ee83d222168d54c11af1a> |
| 03/01/1806 | Comité des livres et portefeuilles | <https://archives-historiques.banque-france.fr/ark:/79346/aed1024503e9848e9e9dc8b3619d9194> |
| 06/01/1806 | Comité des livres et portefeuilles | <https://archives-historiques.banque-france.fr/ark:/79346/5ec5a36dad942e0974d94fe47c5769f7> |
| 24/01/1806 | Comité des livres et portefeuilles | <https://archives-historiques.banque-france.fr/ark:/79346/1091bc0a5ce3b2adc06f48731b5c8e9d> |
| 28/01/1806 | Comité des livres et portefeuilles | <https://archives-historiques.banque-france.fr/ark:/79346/c7f82a260a68a574aaff658db7f043a0> |
| 01/02/1806 | Comité des livres et portefeuilles | <https://archives-historiques.banque-france.fr/ark:/79346/4f78687ae643769814e062363ec005f2> |
| 05/02/1806 | Comité des billets | <https://archives-historiques.banque-france.fr/ark:/79346/23c280a6175b8c64c79fb147a2859bb0> |
| 15/02/1806 | Comité des billets | <https://archives-historiques.banque-france.fr/ark:/79346/0c96c44dc06d7ea69a54e26914d4dd5c> |
| 25/02/1806 | Comité des livres et portefeuilles | <https://archives-historiques.banque-france.fr/ark:/79346/6acd35738d8d622d42e16a3f75c72e8a> |
| 25/03/1806 | Comité des livres et portefeuilles | <https://archives-historiques.banque-france.fr/ark:/79346/52119ae79b741998f840cd9aa4b93280> |
| 28/03/1806 | Comité des livres et portefeuilles | <https://archives-historiques.banque-france.fr/ark:/79346/5c43f2256d3a6ce3d34ff96c1fa567fd> |
| 01/04/1806 | Comité des livres et portefeuilles | <https://archives-historiques.banque-france.fr/ark:/79346/baf032a471c617cabebe271fd96005b7> |
| 04/04/1806 | Comité des livres et portefeuilles | <https://archives-historiques.banque-france.fr/ark:/79346/61a4e7a6627c3983de076123cd04d92b> |
| 08/04/1806 | Comité des livres et portefeuilles | <https://archives-historiques.banque-france.fr/ark:/79346/21386784276625fbb6f26a8b6654ba15> |
| 11/04/1806 | Comité des livres et portefeuilles | <https://archives-historiques.banque-france.fr/ark:/79346/d16e4ec0a510684d5efc0e855060bab2> |
| 27/05/1806 | Comité des billets | <https://archives-historiques.banque-france.fr/ark:/79346/25437d04c1c144ae30e89f79da3b3d97> |

À noter côté **Comité central** (52 séances) : les séances charnières des 18 sept. (`ark:/79346/807cd2abdc5629797c6b259a573fd00e`), 4 oct. (`ark:/79346/d7abeca7a102ff55072ae9e0c2e12d4e`), 9 oct. (`ark:/79346/6fe889383b90f2bbe1b801685445b207`), 8 nov. (`ark:/79346/c228f5eed70e0f27c0fd15e951bb04cb`), 25 janv. 1806 (`ark:/79346/76f227af0294923c0ba59b31ba5a92e9`), 29 janv. 1806 (`ark:/79346/acf1440649d92b80df5465736642208d`) et l'ultime séance du **30 avril 1806** (`ark:/79346/25d1cb2cd6d4873e8662bb0389ac84a8`), après laquelle le Comité central disparaît du registre au profit du gouverneur nommé par l'Empereur.

### 1.4. Passages lus directement sur les planches manuscrites (`primaire_lu`)

Trois dossiers PDF (`PVCG18050924.pdf`, `PVCG18060125.pdf`, `PVCG18060129.pdf`) ont été ouverts et lus visuellement page par page. Ils corrigent ou précisent plusieurs approximations courantes des synthèses secondaires :

1. **Fin de la séance du 21 septembre 1805 (4e jour complémentaire an 13) — `1069201116 AR 2`, Registre 3, f° 276 (`PVCG18050924.pdf`, p. 1)** :
   - *Escompte au Trésor* (manchette : *« Escompte de 477,000 au trésor en complement des 12,000,000 promis »*) : « Le Conseil admet à l'Escompte un bordereau de F. 477,000 — présenté par le Ministre du Trésor Public ce qui complettera le crédit de douze millions accordé par les arrêtés de la Régence. »
   - *Mémoire à l'Empereur* : le Conseil décide d'adresser à l'Empereur un mémoire en forme de lettre exposant les causes de la disette du numéraire à Paris et les mesures prises ; la rédaction en est confiée à **M. Jaubert**, « conseil de la Banque » (futur gouverneur en 1807), pour signature et remise par le président Perregaux.

2. **Lettre du président Perregaux à l'Empereur, datée du 1er vendémiaire an 14 (23 septembre 1805) — transcrite au Registre 3, f° 278-279 (`PVCG18050924.pdf`, pp. 3-4)** :
   - La Régence y énumère officiellement les causes de la rareté du numéraire : absence de la Cour, retards des récoltes, besoins des armées, désavantage de la balance générale du commerce, arbitrage des négociants et receveurs généraux tirant du papier court sur Paris pour convertir le produit en espèces, puis **l'aveu direct du poids du Trésor** :
     > « L'Intérêt que par cela même les Receveurs Généraux ont aussi de donner au lieu d'écus des Effets sur Paris ou des assignations sur le Banquier du Trésor qui les paye en billets.
     > **L'Empressement que la Banque met toujours à escompter les obligations qui lui sont présentées par les principaux agents du Trésor et par le Trésor lui-même.** »
   - **État chiffré avoué à l'Empereur le 23 septembre 1805** :
     > « Voilà, Sire, pourquoi avec un excédent de plus de **Cinquante millions** en valeurs de toute solidité, nous n'avons en ce moment qu'environ **Douze cent mille francs en numéraire**. »
   - **Efforts métalliques invoqués** : depuis germinal an 13, la Banque dit avoir fait frapper des piastres pour « plus de **dix-sept millions** » et fait venir « plus de **quatre-vingt-dix millions** d'espèces des Départements ». Elle ajoute que « le Banquier du Trésor Public nous a annoncé comme très prochaine l'arrivée de **Seize millions** en piastres d'Espagne », qu'un directeur est envoyé en Hollande et huit agents de confiance expédiés en poste pour activer la rentrée des obligations de fructidor.

3. **Séance extraordinaire du mardi soir 2 vendémiaire an 14 (24 septembre 1805) — Registre 3, f° 276-277 (`PVCG18050924.pdf`, pp. 1-2)** :
   - Le président convoque la Régence en urgence après que le secrétaire général l'a averti vers 14 h « qu'il y avoit foule aux Caisses de remboursement, que la dépense seroit énorme et qu'il s'en falloit de beaucoup que les arrivages eussent produit ce qu'on avoit espéré ».
   - **Le rationnement des paiements en espèces commence dès le 24 septembre 1805** (et non seulement le 6 octobre, date du plafonnement à 600 000 F/jour souvent seule retenue par la littérature secondaire). Le Conseil arrête en 5 articles :
     - *Art. 1er* : « Les deux Caisses de Dépense ne payeront en espèces que les appoints audessous de cinq cents francs. »
     - *Art. 2* : « Le payement des Billets sera fait dans les deux caisses de remboursement, à découvert et en comptant les écus et monnoies. » (ralentissement délibéré du guichet).
     - *Art. 3* : « Il ne sera payé qu'un Billet à chacune des parties prenantes dans les deux caisses de remboursement. »
     - *Art. 4* : les porteurs de plus fortes sommes ne reçoivent d'abord qu'un billet et passent après ceux qui n'en ont qu'un.
   - **Demande d'une protection *de facto* des billets sans cours forcé affiché** : le Conseil mandate Perregaux, Delessert et le censeur Martin auprès des ministres du Trésor public et des Finances afin d'obtenir, « pour qu'on ne puisse pas en conclure qu'on veut faire du Billet une monnoie forcée », une **« défense confidentielle à tous les agents de l'administration des Domaines à Paris et aux environs d'enregistrer les protêts faute de payement lorsque le Débiteur aura offert par la réponse de payer en billets de Banque »**.

4. **Séance extraordinaire du samedi 25 janvier 1806 — `1069201116 AR 2`, Registre 4, f° 16-18 (`PVCG18060125.pdf`, pp. 1-3, et `PVCG18060129.pdf`, p. 1)** :
   - Sur le projet de lettre justificative à l'Empereur (prévu le 8 janvier), la majorité vote **de ne pas écrire** et préfère que les régents éventuellement interpellés répondent verbalement.
   - L'*Article 1er* récapitule **toute la chaîne des arrêtés d'exception de la crise**, qui sont rapportés pour rouvrir les caisses librement :
     - arrêté du **2 vendémiaire an 14 (24 sept. 1805)** (art. 1 à 4 : mode des paiements et échanges de billets en numéraire) ;
     - arrêté du **3 vendémiaire an 14 (25 sept. 1805)** (paiement des dividendes en espèces) ;
     - arrêté du **4 vendémiaire an 14 (26 sept. 1805)** (paiement des mandats des comptes courants) ;
     - arrêté du **8 vendémiaire an 14 (30 sept. 1805)** (art. 1 à 4 : paiement du produit des escomptes et mandats, principal et appoints) ;
     - arrêtés des **16 et 17 brumaire an 14 (7 et 8 nov. 1805)** (distribution des **bulletins de remboursement** par les maires des 12 arrondissements de Paris — l'art. 2 avise les maires de la fin du dispositif).
   - Fin de séance (f° 18) : les arrêtés des 26 vendémiaire et 27 frimaire ayant ordonné de faire venir de la monnaie de cuivre dans un rayon de 60 lieues (avec une perte de port de 6 à 8 %) sont rapportés, les caisses étant encombrées de sols de cuivre.

5. **Séance du mercredi 29 janvier 1806 — Registre 4, f° 18 et 20 (`PVCG18060129.pdf`, pp. 1 et 3)** :
   - Escomptes du 23 janvier 1806 : **1 874 840,89 F** (produit : 12 817,64 F) ; du 27 janvier 1806 : **1 968 112,71 F** (produit : 14 340,40 F).
   - **Détail politique notable** : le 29 janvier 1806 — deux jours après le conseil des finances du 27 janvier où Napoléon renvoie Barbé-Marbois — **Médard Desprez** (associé d'Ouvrard dans les Négociants réunis) figure encore parmi les régents désignés au Comité d'escompte pour la semaine suivante (avec Perregaux, Thibon, Sévène, Davillier, Hottinguer, Delessert).
   - En réponse aux remerciements des maires de Paris pour la clôture du service des bulletins de remboursement (avis envoyé le 26 janvier), le Conseil vote une gratification de **1 000 francs à chacune des douze mairies** (f° 20).

---

## 2. Première série chiffrée 1800-1815 (l'indicateur de l'enquête)

### 2.1. Sources effectivement ouvertes et avertissement méthodologique décisif

L'accès automatisé à Gallica (`cb327033321`, comptes rendus annuels 1800-1945) étant bloqué par Cloudflare (HTTP 403 / écran de blocage), la série ci-dessous combine :

- **Pour les 16 exercices complets (An VIII à 1815), statut `secondaire_a_verifier`** : le tableau rétrospectif annuel d'**Alphonse Courtois**, *Histoire des banques en France*, 2e éd., Paris, Guillaumin, 1881, **Annexe M (pp. 344-345)** et **Annexe L (p. 336)**, téléchargé depuis Internet Archive (<https://archive.org/details/histoiredesbanqu00couruoft>) et **lu directement sur les images scannées des pages** (et non sur l'OCR DjVu, qui comporte de nombreuses coquilles numériques). Courtois précise (p. 116-117) que ses colonnes proviennent des comptes rendus imprimés de la Banque et, pour les avances au Trésor, d'un « État fourni par l'administration de la Banque ».
- **Contrôle primaire direct (`primaire_lu`) pour le 2e semestre 1807 et l'année 1808** : le *Compte rendu par M. le comte Jaubert, gouverneur de la Banque de France, à l'Assemblée générale des actionnaires du 19 janvier 1809* (reproduit du *Moniteur* dans L. Goldsmith, *Recueil de décrets, ordonnances... Pièces des années 1807, 1808 et 1809*, Londres, 1813, t. III, pp. 536-545, ETH-Bibliothek e-rara <https://www.e-rara.ch/download/pdf/9243022.pdf>, lu directement sur les planches). **Ce contrôle primaire confirme exactement Courtois sur les escomptes sur Paris 1808 (`557,49 M F` vs `557,5 M F`), le bénéfice net 1808 (`5 403 951 F` vs `5 404 kF`) et les dividendes (`43 F` au 2e sem. 1807 ; `38 F / 35 F` en 1808), tout en corrigeant un biais majeur de la colonne « Capital »** (voir note ci-dessous).
- **Recoupements secondaires complémentaires (`secondaire_a_verifier`)** : Pierre Des Essars (*Banking in France*, 1896, chef du service des études économiques de la Banque de France, <https://oll-resources.s3.us-east-2.amazonaws.com/oll3/store/titles/2239/Sumner_1453-03_EBk_v6.0.pdf>), André Liesse (*Evolution of Credit and Banks in France*, US National Monetary Commission, 1909, <https://fraser.stlouisfed.org/files/docs/historical/nmc/nmc_522_1909.pdf>), Yale New Bagehot (*France: Bank of France Capital Injection, 1805*, <https://newbagehot.yale.edu/docs/france-bank-france-capital-injection-1805>), Louis Rouanet (2019, <https://louisrouanet.com/wp-content/uploads/2021/04/Rouanet2019_Article_TheInterestGroupOriginsOfTheBa.pdf>), Jonas Plüss (mémoire UNIGE / stage BdF, 2025, <https://archive-ouverte.unige.ch/unige:183920>) et Vincent Bignon & Jonas Plüss (BIS IFC Bulletin n° 66, 2026, <https://www.bis.org/2026-07/ifcb66_23_0.pdf>).

> **Avertissement méthodologique capital sur l'indicateur (lu chez Courtois 1881, Annexe M, pp. 344-345)** :
> Courtois inscrit en note au pied de son tableau : *« Quant aux années 1819 et antérieures, nous n'avons pas pu faire le départ des escomptes gouvernementaux (bons du Trésor ou autres effets) de ceux au commerce. »*
> Autrement dit, pour 1800-1815, la colonne **« Avances au Trésor »** ne mesure qu'un **plancher** des concours à l'État : une part substantielle du papier public ou para-public (obligations des receveurs généraux, effets des munitionnaires et des Négociants réunis) est comptabilisée à l'intérieur du portefeuille dit « commercial » et des « escomptes au commerce ». De même, la colonne **« Capital »** chez Courtois porte le plafond légal (`90,0 M` dès An XIV-1806), alors que l'émission réelle a été progressive (et suivie de rachats d'actions).

### 2.2. Tableau annuel 1800-1815 (Paris — opérations annuelles et bornes de bilan, millions de francs)

*Notes de lecture : de l'An VIII à l'An XIII, l'exercice suit l'année républicaine (vendémiaire à fructidor ; An VIII = 2e semestre seulement, à compter du 20 février 1800). L'exercice `An XIV-1806` couvre la transition vers le calendrier grégorien (à partir de vendémiaire an 14 / fin sept. 1805 jusqu'au 31 déc. 1806). Les montants d'escomptes et d'avances au Trésor sont des **flux annuels cumulés** (opérations de Paris) ; l'encaisse, le portefeuille et la circulation sont les **extrema annuels (max / min)** de stocks à Paris. Ratio `Avances Trésor / Escomptes` calculé sur les flux du tableau (et donc minorant la part réelle du papier d'État, voir avertissement ci-dessus).*

| Exercice | Capital (M F) | Escomptes "commerce" Paris (M F) | Avances au Trésor Paris (M F) | Ratio Avances Trésor / Escomptes | Encaisse max / min (M F) | Portefeuille max / min (M F) | Circulation billets max / min (M F) | Dividendes 1er / 2e sem. (F par action) | Source | Statut |
| --- | ---: | ---: | ---: | ---: | :---: | :---: | :---: | :---: | --- | --- |
| **An VIII** (2e sem., 1800) | 7,6 *(a)* | 111,8 | 22,6 | 20,2 % | 11 / 6 | 21 / 5 | 23 / 9 | — / 50 | Courtois 1881, Ann. M, pp. 344-345 (planches lues) | `secondaire_a_verifier` |
| **An IX** (1800-1801) | 15,0 | 205,6 | 30,1 | 14,6 % | 10 / 6 | 34 / 15 | 25 / 17 | 50 / 50 | idem | `secondaire_a_verifier` |
| **An X** (1801-1802) | 30,0 | 443,5 | 87,1 | 19,6 % | 15 / 4 | 67 / 28 | 46 / 19 | 40 / 50 | idem | `secondaire_a_verifier` |
| **An XI** (1802-1803) | 30,0 | 510,9 | 132,0 | 25,8 % | 18 / 6 | 72 / 47 | 58 / 30 | 55 / 58,71 | idem | `secondaire_a_verifier` |
| **An XII** (1803-1804) | 45,0 | 503,3 | 175,7 | 34,9 % | 25 / 5 | 76 / 53 | 70 / 54 | 40 / 40 | idem | `secondaire_a_verifier` |
| **An XIII** (1804-1805) | 45,0 | 630,9 | **274,3** | **43,5 %** | **24 / 1** *(b)* | **93 / 62** | **79 / 61** | 35 / 36 | Courtois 1881, Ann. M ; PV CG 21 & 24 sept. 1805 (`PVCG18050924.pdf`) | `secondaire_a_verifier` *(encaisse ~1,2 M au 23 sept. & crédit 12 M Trésor : `primaire_lu`)* |
| **An XIV – 1806** | 90,0 *(c)* | **320,4** | **230,2** | **71,8 %** | **68 / 1** | **71 / 17** | **80 / 48** | 36 / 56 | Courtois 1881, Ann. M ; PV CG 25 & 29 janv. 1806 | `secondaire_a_verifier` *(levée rationnement & escomptes 23-27 janv. : `primaire_lu`)* |
| **1807** | 90,0 *(d)* | 333,3 | 27,8 | 8,3 % | 84 / 64 | 71 / 34 *(e)* | 108 / 75 | 39 / **43** | Courtois 1881, Ann. M ; CR AG 19 janv. 1809 (e-rara `9243022.pdf`, pp. 537-538) | `secondaire_a_verifier` *(2e sem. : 45 000 actions, div. 43 F, bénéf. net 2,23 M, portefeuille 31 déc. 70,62 M : `primaire_lu`)* |
| **1808** | 90,0 *(f)* | **557,5** *(f)* | 35,1 | 6,3 % | 80 / 50 | 106 / 67 *(f)* | 108 / 83 | **38 / 35** | CR AG 19 janv. 1809 (e-rara `9243022.pdf`, pp. 538-541) ; Courtois 1881, Ann. M | **Mixte** : escomptes Paris `557,49 M`, bénéf. net `5,40 M`, div. `38/35 F`, rentes 5 %, capital réel (`62 480` puis `73 449` actions) = **`primaire_lu`** ; avances Trésor / encaisse / circulation = `secondaire_a_verifier` |
| **1809** | 90,0 | 545,4 | 71,4 | 13,1 % | 55 / 34 | 131 / 103 | 103 / 86 | 37 / 37 | Courtois 1881, Ann. M (2 comptoirs : Lyon, Rouen) | `secondaire_a_verifier` |
| **1810** | 90,0 | **715,0** | 49,6 | 6,9 % | 50 / 32 | 149 / 90 | 117 / 90 | 36 / 38 | idem (2 comptoirs) ; Yale New Bagehot (`81 746` actions en 1810) | `secondaire_a_verifier` |
| **1811** | 90,0 | 391,2 | **161,4** | **41,3 %** | 124 / 31 | 135 / 10 | 120 / 55 | 35 / 31 | Courtois 1881, Ann. M et p. 126 (3 comptoirs avec Lille ; 15 M obl. Droits-réunis) | `secondaire_a_verifier` |
| **1812** | 90,0 | 427,2 | **273,4** | **64,0 %** | 117 / 29 | 42 / 12 | 134 / 82 | 33,75 / 36 | Courtois 1881, Ann. M et p. 126-127 (+20 M obl. Droits-réunis ; avance permanente 40 M ; rachat de 15 000 actions) | `secondaire_a_verifier` |
| **1813** | 90,0 | 640,4 | **343,3** | **53,6 %** | **39 / 12** | 58 / 29 | 95 / 50 | 39 / 36,50 | Courtois 1881, Ann. M et p. 127-128 (54 M dus hors portefeuille + ~35 M en rentes 5 %) | `secondaire_a_verifier` |
| **1814** | 90,0 | **84,7** | **268,7** | **317,2 %** | **81 / 5** | **33 / 2** | **60 / 11** | 30 / 30 | Courtois 1881, Ann. M et pp. 128-130 (limitation 500 000 F/j du 20 janv. au 14 avr. 1814) | `secondaire_a_verifier` |
| **1815** | 90,0 *(g)* | 203,6 | 62,5 | 30,7 % | 93 / 19 | 43 / 13 | 71 / 17 | 32 / 32 | Courtois 1881, Ann. M | `secondaire_a_verifier` |

**Précisions de contrôle sur les notes du tableau :**

- *(a)* **Capital souscrit en 1800** : Courtois (p. 111, note 2, `secondaire_a_verifier`) précise que 7 590 actions seulement (dont 5 000 prises par la Caisse d'amortissement sur les cautionnements des receveurs généraux) participèrent au premier dividende de l'An VIII ; le plafond initial de 30 000 actions (30 M) n'est atteint qu'en l'An X.
- *(b)* **Creux d'encaisse de septembre 1805** : Courtois (Annexe M) arrondit le minimum à `1 M F` ; la lettre manuscrite de Perregaux du 23 septembre 1805 (`PVCG18050924.pdf`, f° 279, `primaire_lu`) déclare « environ Douze cent mille francs en numéraire » ; Des Essars (1896, p. 57), Liesse (1909, p. 30) et Yale New Bagehot (`secondaire_a_verifier`) donnent **782 000 F** au 24 septembre 1805 (face à 61 M de billets et 7 M de comptes courants chez Des Essars ; 63 M de billets chez Liesse ; 68 M d'engagements à vue chez Yale New Bagehot).
- *(c)* **Capital autorisé vs capital effectivement placé après 1806** : la loi du 22 avril 1806 autorise le doublement de 45 000 à 90 000 actions (90 M), mais l'émission n'a lieu qu'à partir d'août 1807 (30 000 actions prises à 1 200 F le 5 août 1807 selon Yale New Bagehot, `secondaire_a_verifier`). Courtois porte pourtant `90,0` dès l'exercice `An XIV-1806`.
- *(d)* **Contrôle primaire 2e semestre 1807** (*CR AG 19 janv. 1809*, e-rara `9243022.pdf`, pp. 537-538, `primaire_lu`) : au 2e semestre 1807, **45 000 actions** seulement participent encore au dividende (30 F + 13 F = **43 F**, réserve 6,52 F/action, bénéfice net du 2e sem. **2 228 753,46 F** ; 1er sem. 1807 cité p. 541 : **1 382 097,81 F**, soit 3 610 851 F pour 1807, à confronter aux 4 147 kF de « produits nets » chez Courtois).
- *(e)* **Portefeuille au 31 décembre 1807** (*CR AG 19 janv. 1809*, p. 538, `primaire_lu`) : **70 620 790,89 F** d'effets escomptés sur Paris (cohérent avec le max `71 M` de Courtois).
- *(f)* **Contrôle primaire complet sur 1808** (*CR AG 19 janv. 1809*, pp. 538-541, `primaire_lu`) :
  - **Capital réel rémunéré** : **62 480 actions** au 1er semestre 1808 (dividende **38 F**, réserve 4,19 F, bénéfice net **2 636 067,18 F**), puis **73 449 actions** au 2e semestre 1808 (dividende **35 F**, réserve 2,68 F, bénéfice net **2 767 884,08 F** ; total annuel net **5 403 951,26 F**, identique aux `5 404 kF` de Courtois).
  - **Escomptes sur Paris 1808** : **247 129 096,59 F** au 1er semestre + **310 365 558,75 F** au 2e semestre = **557 494 655,34 F** (identique aux `557,5 M` de Courtois). S'y ajoutent au 2e semestre 21 864 714,66 F d'effets sur Paris escomptés dans les départements et 10 907 529,05 F d'effets sur les départements et obligations.
  - **Portefeuille au 30 juin 1808** : **81 579 388,51 F** d'effets escomptés sur Paris.
  - **Rentes 5 % consolidés détenues par la Banque** : **1 035 531 F** de rente annuelle au 22 mars 1808 (arrérages semestriels 517 765,50 F), puis **1 125 531 F** au 22 septembre 1808 (arrérages semestriels 562 765,50 F), soit environ 22,5 M F de capital nominal en fonds publics.
- *(g)* **Rachats d'actions propres (1810-1816)** : faute d'emploi commercial rentable d'un capital surdimensionné, la Banque rachète secrètement **8 209 actions** dès les suites de l'émission (Yale New Bagehot citant Manas 2019 / Plessis 2000, `secondaire_a_verifier` ; pic d'actions en circulation à **81 746** en 1810), puis **15 000 actions** avant 1814 (Courtois p. 127 & 131), et porte ses rachats à **22 100 actions** en 1816 (ramenant le capital effectif à **67,9 M F**). Bignon & Plüss (BIS 2026, p. 8) confirment d'après les bilans internes quotidiens que la Banque détient ses propres actions à l'actif entre 1807 et 1834.

### 2.3. Taux d'escompte 1800-1815 (à vérifier sur source primaire)

D'après **Courtois (1881, Annexe L, p. 336, planche lue — `secondaire_a_verifier`)**, les variations officielles du taux d'escompte à Paris entre 1800 et 1815 sont :

| Date d'entrée en vigueur | Taux annuel (%) | Remarque critique |
| --- | ---: | --- |
| 20 février 1800 | 6 % | — |
| 17 août 1801 | 5 % | **Point à vérifier** : Liesse (1909, p. 28) parle d'un taux moyen de 6 % en An XII et Gautier (cité par Courtois p. 116 et Liesse p. 29) indique 6 % pour les obligations des receveurs généraux en déc. 1805 |
| 13 janvier 1806 | 4 % (?) | **Anomalie potentielle à vérifier sur `1060200401 AR 277`** : Courtois imprime bien `13 janvier 1806 : 4`, puis `14 novembre 1806 : 5` — une baisse à 4 % en pleine crise de liquidité (12 jours avant la levée du rationnement !) paraît suspecte (coquille pour 6 % ? taux différencié ?) |
| 14 novembre 1806 | 5 % | — |
| 5 août 1807 | 4 % | Coïncide exactement avec le versement des nouvelles actions (5 août 1807) |
| 1er mars 1814 | 5 % | En pleine panique d'invasion (limitation 500 000 F/j en cours) |
| 1er août 1814 | 4 % | — |
| 1er septembre 1814 | 5 % | — |

---

## 3. Ce que disent déjà les chiffres sur la crise de 1805-1806 (et sur la période 1800-1815)

1. **Une dérive progressive vers le financement de l'État dès avant 1805, qui explose en An XIII.**
   Les avances annuelles directes au Trésor passent de **22,6 M F** en An VIII (20,2 % des escomptes) à **132,0 M** en An XI (25,8 %), **175,7 M** en An XII (34,9 %) et **274,3 M** en An XIII (43,5 %), soit **721,8 M F cumulés** en six exercices (Courtois Annexe M, `secondaire_a_verifier` ; recoupé par Liesse p. 29 : « 722 millions »). L'octroi du monopole d'émission en 1803 s'accompagne donc d'un emballement des concours publics.

2. **En septembre-décembre 1805, le « portefeuille commercial » est saturé de papier public illiquide — à un prix hors marché.**
   - **Condition hors marché (critère de décidabilité de l'enquête)** : selon l'ancien sous-gouverneur Gautier (cité par Courtois p. 116 n. 2 et Liesse p. 29, `secondaire_a_verifier`), sur **97 millions** d'effets en portefeuille en décembre 1805, **80 millions** (~82 %) étaient des **obligations des receveurs généraux escomptées à 6 %**, alors que *« personne, si la Banque eût cherché à les réescompter, n'eût voulu les accepter, même à 12 % »* (Courtois p. 332 ajoute que le taux d'escompte des effets du Trésor atteignit **18 %** au plus fort de la crise).
   - **Aveu primaire de la Régence** : le 23 septembre 1805 (`PVCG18050924.pdf`, f° 279, `primaire_lu`), Perregaux reconnaît devant Napoléon que l'encaisse est tombée à **~1,2 M F** (puis **782 000 F** le 24 sept. selon Des Essars/Liesse, contre 61-63 M de billets en circulation) notamment par « l'Empressement que la Banque met toujours à escompter les obligations qui lui sont présentées par les principaux agents du Trésor et par le Trésor lui-même » — et deux jours plus tôt (21 sept., f° 276), le Conseil complétait encore un crédit de 12 M au Ministre du Trésor.
   - **Ajustement brutal sur le commerce privé** : pour survivre sans déclarer un cours forcé officiel (tout en sollicitant secrètement la non-enregistrement des protêts dès le 24 sept., f° 277), la Banque rationne les espèces du 24 septembre 1805 au 25 janvier 1806 et comprime drastiquement ses escomptes (de **630,9 M** en An XIII à **320,4 M** en An XIV-1806, soit **-49 %**, le portefeuille chutant jusqu'à **17 M**). Les billets perdent 10 à 15 % et au moins 19 maisons parisiennes font faillite (dont le régent Récamier). Les avances au Trésor, elles, restent à **230,2 M F** en An XIV-1806 (71,8 % des escomptes !).

3. **L'après-1806 : accalmie sous Mollien (1807-1810), puis rechute plus massive encore (1811-1814).**
   - La loi du 22 avril 1806 met fin au Comité central des régents (dernière séance le 30 avril 1806), installe un gouverneur nommé par l'Empereur et double le capital légal à 90 M F.
   - De **1807 à 1810**, la création de la Caisse de service par Mollien et les indemnités de guerre réduisent fortement les avances au Trésor (**27,8 M** en 1807, **35,1 M** en 1808, **71,4 M** en 1809, **49,6 M** en 1810), tandis que l'encaisse remonte à 50-84 M F. Mais le capital doublé s'avère excessif pour les seuls besoins commerciaux : la Banque achète des rentes 5 % (1,125 M de rente annuelle en sept. 1808, `primaire_lu`) et rachète secrètement ses propres actions.
   - Dès **1811-1814**, sous l'effet des charges de guerre, la tutelle de 1806 n'empêche pas — et facilite au contraire — un **basculement bien plus massif qu'en 1805** : les avances au Trésor bondissent à **161,4 M** (1811), **273,4 M** (1812), **343,3 M** (1813) et **268,7 M** (1814), jusqu'à dépasser **trois fois** les escomptes au commerce en 1814 (**84,7 M F**), déclenchant une seconde limitation des remboursements en espèces (500 000 F/jour du 20 janvier au 14 avril 1814) lorsque l'encaisse tombe à 5-14 M F.

---

## 4. Ce qui reste à lire à l'œil / en salle de lecture

### 4.1. Pièces déjà en ligne mais à lire visuellement (images sans OCR)

1. **Procès-verbaux du Conseil général (`1069201116 AR 2`, Registres 3 et 4)** — prioritaires à lire à l'œil sur le portail BdF :
   - **25, 26, 27 et 30 sept. 1805** (`PVCG18050925.pdf` à `PVCG18050930.pdf`) : textes exacts des arrêtés sur les dividendes, comptes courants et escomptes rapportés le 25 janv. 1806.
   - **2, 3 et 9 oct. 1805** (`PVCG18051002.pdf`, `PVCG18051003.pdf`, `PVCG18051009.pdf`) : décision et modalités du plafond de 600 000 F/jour (6 octobre) et rapports avec Barbé-Marbois / les Négociants réunis.
   - **7 et 8 nov. 1805** (`PVCG18051107.pdf`, `PVCG18051108.pdf`) : mise en place des bulletins de remboursement via les 12 mairies de Paris.
   - **12, 13, 14 mars 1806** (`PVCG18060312.pdf` à `PVCG18060314.pdf`) et **23, 30 avril, 7 et 13 mai 1806** (`PVCG18060423.pdf` à `PVCG18060513.pdf`, 14 p.) : réaction des régents à la mise sous tutelle, départ de Desprez, installation de Crétet.
2. **Comité des livres et portefeuilles (`1069200104 AR 1`, visionneuse Binocle)** : les **15 séances** d'octobre 1805 à avril 1806 (notamment 2, 5, 9 oct. 1805 et 3, 6, 24, 28 janv. 1806) pour vérifier la **ventilation exacte du portefeuille** (effets de commerce vs obligations des receveurs généraux vs papier Desprez/Ouvrard).
3. **Répertoire 1 (Index des séances 1800-1821)** (<https://archives-historiques.banque-france.fr/ark:/56433/vta187fa2be726f3222>) : repérage thématique rapide aux entrées *Trésor*, *Obligations des receveurs*, *Négociants réunis*, *Escompte*, *Avances*, *Rentes*.
4. **Comptes rendus annuels 1800-1815 sur Gallica (`cb327033321`)** (<https://gallica.bnf.fr/ark:/12148/cb327033321/date>) : bloqués en accès automatisé par Cloudflare, à ouvrir manuellement dans un navigateur pour faire passer les 15 autres exercices (1800-1807 et 1809-1815) du statut `secondaire_a_verifier` au statut `primaire_lu` (y compris vérifier l'écart relevé sur le bénéfice net 1807 entre le CR du 19 janv. 1809 et Courtois). Vérifier aussi les autres tomes du recueil Goldsmith sur e-rara (`9340889.pdf`, 1810-1812) pour d'éventuels comptes rendus imprimés supplémentaires.

### 4.2. Cotes à commander en salle de lecture (SPAHI, 9 rue Driant, Paris)

1. **`1245200215 AR 4 à 469` (et `1245201211 AR 29-30`) — *Situations générales de la Banque de France*** (registres quotidiens des bilans internes à partir de 1800, identifiés via Plüss 2025, p. 43, et Bignon & Plüss 2026) : **découverte archivistique majeure** pour cette enquête — seule source permettant de dépasser l'agrégation des comptes rendus publiés (où Courtois avertit qu'escomptes commerciaux et escomptes au Trésor sont confondus avant 1820) et de suivre au jour le jour, en septembre-novembre 1805 et en 1811-1814, l'encaisse réelle et la part exacte du papier public dans le portefeuille.
2. **`1069201214 AR 1`** — *Les crises économiques et financières, rôle de la Banque de France, 1802-1806, 1805-1806 et 1810* (tome 1, n° 5626) et tome 2 (`1813, 1814...`, n° 5627) : dossiers de synthèse internes sur les deux crises impériales.
3. **`1069199609 AR 4`** (*Crédits pour Escomptes et Avances au TP*, relevés 1807-1879) et **`1069201212 AR 1`** (*Crédits et avances à l'État 1807-1870*, 2 registres) : pour recouper les avances au Trésor de 1807 à 1815 (en consignant la lacune antérieure à 1807 dans cette série).
4. **`1060200401 AR 277`** — *Variations du taux d'escompte du 2 ventôse an VIII (21 fév. 1800) à 1938* : indispensable pour lever l'anomalie repérée dans Courtois Annexe L (taux de 5 % dès 1801 et 4 % dès le 13 janvier 1806) et établir l'écart entre taux servi au Trésor et taux du marché.
5. **À vérifier sur source primaire (bibliothèque / Gallica)** : l'ouvrage de l'ancien sous-gouverneur **Jean-Élie Gautier** (*Des banques et des institutions de crédit en Amérique et en Europe*, 1839), source de la citation décisive sur les 80 M d'obligations des receveurs généraux sur 97 M de portefeuille en décembre 1805 (à confronter aux *Situations générales* `1245200215` de décembre 1805).
