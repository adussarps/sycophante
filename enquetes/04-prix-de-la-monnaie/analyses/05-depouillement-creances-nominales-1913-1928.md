# Dépouillement des créances nominales françaises, 1913–1928 — ce qui est faisable, ce qui ne l'est pas

Date : 10 décembre 2026.
Objet : passer de la **perte relative** (80–85 % sur les créances de 1913–1914) au **montant agrégé** par catégorie. Cette note audite les stocks disponibles, les mesures à ne pas confondre, et les lacunes qui exigent la salle de lecture.

> **Règle de traçabilité**
> - Chaque montant porte sa source et son statut : `primaire_lu`, `localise`, `secondaire_a_verifier`, `a_instruire`.
> - Les pièces : MON-021 (audit des sources), MON-001 (loi de 1928), MON-020 (prix de gros), P2-005/P2-007 (séries françaises).

---

## 1. Le problème

L'analyse 01 établit que les créanciers nominaux de 1913–1914 perdent **80 à 85 %** de leur valeur réelle. C'est un **taux**, pas un **montant**. Pour dire « les rentiers ont perdu X milliards de francs 1913 », il faut le **stock nominal** de chaque catégorie à la date de départ, et le **taux de perte** applicable à cette catégorie. Or les stocks ne sont pas tous numérisés, et ceux qui le sont ne sont pas tous à la bonne date.

Trois mesures doivent être distinguées :

1. **Le nominal en circulation** : la valeur faciale de la créance (une rente de 100 F, un bon de 100 F).
2. **La valeur au cours** : le prix de marché (une rente 3 % cote 83 en 1913, moins en 1928).
3. **La valeur réelle déflatée** : le pouvoir d'achat (100 F de 1913 = 15,8 F de 1928).

Une perte calculée sur le nominal, sur le cours ou sur le réel n'est pas la même. Le dossier doit dire laquelle il mesure.

---

## 2. Le tableau des catégories

| Catégorie | 1913/1914 | 1928 | Source | Statut |
| --- | --- | --- | --- | --- |
| **Rentes 3 % perpétuel** | ~22 Mds nominal ; cours ~83 | nominal au 30 nov. 1927, emprunt par emprunt | Lévy, *Revue des Deux Mondes*, 1916 ; Sénat, Commission des finances, PV 20 janv. 1928, annexe I | `secondaire_a_verifier` (Lévy) ; `localise` (Sénat) |
| **Rentes 3 % amortissable** | ~4 Mds ; cours ~88 | idem | idem | idem |
| **Dette publique totale** | ~33 Mds | série reconstruite 1815–2000+ | Velde ; Institut Avant-garde 2025 | `secondaire_a_verifier` |
| **Bons de la Défense nationale** | inexistant (créés sept. 1914) ; dette à court terme ~1 Md | quasi-liquidés par la CAA 1927–1929 ; encours fin 1928 non chiffré | de Toytot, *REF* 1991 ; Espic, BdF WP 945, 2024 ; SAEF | `secondaire_a_verifier` ; série SAEF `localise` |
| **Crédit foncier de France** | prêts hypothécaires 2 856 M + prêts communaux 2 368 M ; obligations 2 555–2 781 M | prêts 10 753 M ; obligations 8 654 M (31 déc. 1929) | Roulleau, *JSFS* 1922 ; DFIH, bilan CFF 1929 | `primaire_lu` (Roulleau) ; `localise` (DFIH) |
| **Assurances-vie — capitaux assurés** | 1 389 M | 24 450 M (56 sociétés) | Hamon, *JSFS* 1930 | `primaire_lu` |
| **Assurances-vie — réserves mathématiques** | `a_instruire` | 8 660 M fin 1931 | *JSFS* 1934 ; Hautcœur-Verley | `a_instruire` (1913) |
| **Dépôts bancaires (4 grandes banques)** | 5 699 M | 34 279 M | Plessis (cité par Blancheton) ; Ulmer, *JSFS* 1929 | `secondaire_a_verifier` (1913) ; `primaire_lu` (1928) |
| **Hypothèques privées (notaires)** | stock non numérisé | stock non numérisé | Minutier central ; CAEF F/30 | `a_instruire` |

---

## 3. Ce qui est faisable maintenant

**Les rentes 1913.** Le stock est de l'ordre de **27–28 Mds** (22 Mds de 3 % perpétuel, 4 Mds d'amortissable, ~1 Md de 3½ % 1914). La perte en or est de 80 % (parité 1/5) ; la perte en pouvoir d'achat est de ~84 %. Le montant agrégé est donc de l'ordre de **22 Mds de francs 1913** en pouvoir d'achat — mais c'est un ordre de grandeur, car le stock de 1928 et la répartition par type restent à vérifier.

**Les dépôts 1928.** Les quatre grandes banques déclarent **34 279 M** au 31 décembre 1928. Le stock de 1913 est de **5 699 M**. La perte réelle dépend de la date de dépôt : un dépôt de 1913 conservé jusqu'en 1928 perd ~84 % ; un dépôt de 1926 perd moins. Le montant agrégé n'a de sens qu'avec la ventilation par date de dépôt, qui n'est pas disponible.

**Le Crédit foncier.** Les prêts hypothécaires (2 856 M) et communaux (2 368 M) de 1913, les obligations (2 555–2 781 M) : la perte des porteurs d'obligations foncières est calculable sur le nominal, à condition de connaître le cours de 1913 et de 1928. Le DFIH donne les bilans 1901–1951 ; les cours restent à chercher.

---

## 4. Ce qui exige une lecture ciblée

**Les rentes 1928.** L'annexe I du PV de la Commission des finances du Sénat (20 janvier 1928) donne le nominal en circulation au 30 novembre 1927, emprunt par emprunt. Elle est en ligne (`FR_SENAT_014S_0093`) : c'est la pièce à lire en priorité. Complément : *Annuaire statistique de la France*, v. 45 (1929), et la « Situation des rentes » au *Journal officiel*.

**Les assurances.** Les capitaux assurés sont connus (1 389 M en 1913, 24 450 M en 1928), mais la perte des assurés se mesure sur les **réserves mathématiques**, pas sur les capitaux. Les réserves de 1913 ne sont pas trouvées en agrégé : à reconstruire compagnie par compagnie via les bilans Didomena ou le rapport Hautcœur-Verley. Faisable en ligne, mais pas encore fait.

**Les BDN.** Le corpus donne 43,5 Mds fin 1920 ; de Toytot donne 58 Mds fin 1921. Deux dates ou deux périmètres (émis / encours net) : à trancher sur la série SAEF « Situations 1925–1938 ». L'encours fin 1928 est probablement faible (la CAA les a quasi-éteints), mais il n'est pas chiffré : ne pas extrapoler.

---

## 5. Ce qui exige la salle de lecture

**Les hypothèques privées.** Le Crédit foncier n'est pas l'ensemble du crédit hypothécaire : le gros des prêts entre particuliers est passé chez notaire. Le stock n'existe pas en série numérisée. Ce qui existe : les **inscriptions hypothécaires** (flux annuels) dans la statistique de l'Enregistrement, reprises par l'*Annuaire statistique*. Pour le stock, il faut ouvrir le **Minutier central** (contrats) et le **CAEF F/30** (synthèses du ministère). Statut : `a_instruire` explicite — le calcul de la perte agrégée des créanciers hypothécaires privés n'est pas faisable sur corpus numérique.

---

## 6. Le mode de calcul

Pour chaque catégorie :

- **Perte en pouvoir d'achat** : `L_p = 1 − (P_1913 / P_1928)`, avec P l'indice des prix. Pour la France, `1 − (102,1 / 633,8) = 83,9 %`.
- **Perte en or** : `L_g = 1 − (e_1914 / e_1928)`, avec e la valeur-or du franc. Pour la France, `1 − 1/5 = 80 %`.
- **Montant agrégé** : `M = Σ stock_i × L_i`, à condition que le stock et le taux portent sur la même date et la même catégorie.

Le piège : appliquer le taux de 1913–1928 à un stock de 1928 (dépôts, BDN) surestime la perte, parce que ces créances n'ont pas été exposées à toute la dépréciation. Le piège inverse : appliquer le taux de 1928 à un stock de 1913 (rentes) sous-estime la perte, parce que le stock a été remboursé ou revalorisé entre-temps.

---

## 7. Verdict

**Faisable dès maintenant** : les rentes 1913 (stock), les dépôts 1928 (stock), le Crédit foncier (stock).
**Faisable après lecture ciblée** : les rentes 1928 (annexe Sénat), les réserves d'assurance 1913 (Didomena).
**Non faisable sans salle** : le stock total des hypothèques privées (Minutier central, F/30).

Le dossier peut donc produire un **agrégat partiel** — rentes + Crédit foncier + assurances + dépôts — avec une couverture explicite, mais pas un « montant total de la perte des créanciers français ». Tant que les hypothèques privées manquent, le chiffre global serait un faux complet.

---

## 8. Ce que cela change pour le dossier

Le dossier doit continuer à dire : **« 80 à 85 % des créances nominales de 1913–1914 »**, et non « X milliards ». Le passage au montant agrégé exige trois lectures (Sénat 1928, Didomena 1913, SAEF BDN) et une campagne notariale. C'est le prochain chantier du dossier 04, avec le dépouillement des prix et de la production déjà fait.
