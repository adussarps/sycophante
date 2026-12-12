# 1924–1928 : la grande stabilisation comparée — France, Royaume-Uni, Allemagne, Italie, Belgique

Date : 10 décembre 2026.
Objet : comparer cinq stabilisations européennes sorties de la même guerre, pour tester un mécanisme unique — **la parité choisie fixe qui paie la perte monétaire**. Ce n'est pas une histoire comparée descriptive : c'est un design de comparaison pour le dossier 04.

> **Règle de traçabilité**
> - Chaque chiffre porte un statut : `primaire_lu`, `secondaire_a_verifier`, `localise`, `calcule`, `a_instruire`.
> - Les pièces du dossier : MON-001 (loi française de 1928), MON-006 (Eichengreen), MON-007 (Keynes), MON-008 (Bresciani-Turroni), MON-009 (Royaume-Uni), MON-010 (Italie), MON-011 (Belgique), MON-012 (Allemagne), MON-013 (séries comparatives SDN/FMI), P2-005/P2-007 (séries françaises).
> - Les séries françaises sont celles du dossier 01 (SGF/FRED, base juillet 1914 = 100) ; les autres pays viennent des sources indiquées dans le tableau et dans les notes de recherche. Les indices ne sont pas parfaitement harmonisés : les écarts de 2 à 3 % entre indices sont signalés, pas lissés.

---

## 1. Le design : un choc commun, des parités différentes

Les cinq pays ont subi le même choc : la Grande Guerre, la suspension de la convertibilité, l'inflation de guerre, la reconstruction et la dette. Ils ont ensuite fait des choix de parité différents :

| Pays | Parité choisie | Fraction de la parité de 1914 | Sens de l'opération |
| --- | --- | --- | --- |
| Royaume-Uni (28 avril 1925) | 1 £ = 4,86656 $ | **1/1** | retour à l'ancienne parité |
| Allemagne (20 nov. 1923 / 11 oct. 1924) | 4,20 RM/$ | **1/1** (nouvelle unité) | ancienne parité après destruction de l'ancienne monnaie |
| Italie (21 déc. 1927) | 92,46 lires/£ = 19 lires/$ | **~27 %** | réévaluation au-dessus du marché |
| France (25 juin 1928) | 124,21 F/£ | **~20 % (1/5)** | dévaluation consacrée |
| Belgique (25 oct. 1926) | ~175 F/£ | **~14 % (1/7)** | dévaluation plus forte que la France |

**Prédiction testable.** Plus la parité est proche de l'ancienne, plus l'ajustement passe par les prix, les salaires et l'emploi (déflation), et plus les créanciers nominaux sont protégés. Plus la parité est basse, plus l'ajustement passe par l'effacement des créances nominales (inflation + parité), et plus les débiteurs et les exportateurs gagnent. La réévaluation italienne est le cas inverse : elle transfère aux créanciers et fait payer les exportateurs, les débiteurs et les salariés.

**Limites du design.** Ce n'est pas une expérience contrôlée : l'Allemagne a perdu la guerre, le Royaume-Uni était créancier, la France a été envahie, l'Italie et la Belgique ont des régimes politiques différents. Les données ne sont pas harmonisées (indices de prix, définitions du chômage, conventions de dette publique). La comparaison identifie un **mécanisme**, pas une loi universelle.

---

## 2. Les cinq choix de parité en chiffres

| Pays | Date | Parité légale | Prix de gros à la stabilisation | Dette publique | Chômage | Statut |
| --- | --- | --- | ---: | ---: | ---: | --- |
| **France** | 25 juin 1928 | 65,5 mg or à 900/1000 (58,95 mg fin) ; 124,21 F/£ ; 25,52 F/$ | **633,8** (1928, SGF) ; 569 (1925, SDN) | ~142 % du PIB (1928) | ~4 % (1928) | `primaire_lu` (parité) / `secondaire_a_verifier` (dette, chômage) |
| **Royaume-Uni** | 28 avril 1925 | £1 = 4,86656 $ ; étalon-lingots | **160–165** (1925, Board of Trade / Statist) | 173,3 % du PIB (1925) | **11,3 %** (1925) | `primaire_lu` (parité) / `secondaire_a_verifier` (prix, dette, chômage) |
| **Allemagne** | 20 nov. 1923 / 11 oct. 1924 | 4,20 RM/$ ; 1 RM = 1 Rentenmark = 10¹² marks-papier | 141,8 (1925, Reichsmark, **non comparable**) | n.d. (dette interne effacée) | **13,1 %** (1924) | `primaire_lu` (dates, parité) / `secondaire_a_verifier` (prix, chômage) |
| **Italie** | 21 déc. 1927 | 92,46 lires/£ ; 19 lires/$ ; 7,919 g d'or fin pour 100 lires | **603** (1927, `a_verifier`) ; 690 (1925, Bachi) | ~100 % du PIB (1927) | n.d. | `primaire_lu` (parité) / `secondaire_a_verifier` (prix, dette) |
| **Belgique** | 25 oct. 1926 | 175 F/£ (~36 F/$) ; 1 belga = 5 F ; 0,041842 g d'or fin/F | **744** (1926, SDN) ; 558 (1925) | ~115 % du PIB (1927) | 1,4 % (1926) | `primaire_lu` (parité) / `secondaire_a_verifier` (prix, dette, chômage) |

*Note de lecture.* L'indice français est celui du dossier 01 (SGF, base juillet 1914 = 100) : 561,3 en 1925 et 633,8 en 1928. La SDN (tableau 91, base 1913 = 100) donne **569 en 1925** et **854 en 1926** ; la base diffère (1913 vs juillet 1914), les écarts sont de 1 à 2 %. Le « 549,8 » cité dans une première version n'a pas été retrouvé dans le tableau 91 : il est retiré. Les dettes publiques sont des conventions de bases modernes (IMF Historical Public Debt Database) : elles ne sont pas homogènes (dette brute/nette, réparations incluses ou non). Les chômages non plus (assurés, syndiqués, industrie).

---

## 3. Mécanisme 1 — La taxe d'inflation

**Prédiction.** Plus l'inflation est forte, plus le transfert des créanciers nominaux vers les débiteurs est grand.

**Mesure.** À la **date de stabilisation**, l'ordre des prix est : Belgique (744, 1926) > France (634, 1928) > Italie (603, 1927) > Royaume-Uni (160–165, 1925). En **1925 seule**, l'ordre était : Italie (690) > France (569) > Belgique (558) > Royaume-Uni (160) — la Belgique 744 est la moyenne 1926, l'année de sa stabilisation, pas 1925. L'Allemagne n'est pas comparable après la conversion de 1923–24.

**Résultat.** L'ordre des pertes **en or** n'est pas celui de l'inflation :

| Pays | Prix à la stabilisation (× 1913) | Perte en or vs 1913 | Perte en pouvoir d'achat (prix à la stabilisation) | Position relative |
| --- | ---: | ---: | ---: | --- |
| Royaume-Uni | ×1,60–1,65 (1925) | **0 %** | **~37–39 %** | protégé en or ; paie l'inflation |
| Italie | ×6,03 (1927, `a_verifier`) | **~73 %** | **~83 %** | gain relatif vs le creux de 1926 (~67 % de revalorisation de la lire en or) |
| France | ×6,34 (1928) | **80 %** | **~84 %** | perte cristallisée par la loi |
| Belgique | ×7,44 (1926) | **~86 %** | **~87 %** | perte un peu plus forte qu'en France |
| Allemagne | non comparable | **~100 %** | **~100 %** | destruction de l'ancienne unité |

**Leçon de mécanisme.** L'inflation est la **matière première** de la perte en pouvoir d'achat ; la parité est la **clé de la perte en or**. Les deux mesures ne se confondent pas : le Royaume-Uni protège ses rentiers en or (0 % de perte de change) mais les laisse perdre ~37–39 % en pouvoir d'achat ; l'Italie réévalue par rapport au marché de 1926, mais laisse ses créanciers à ~73 % de perte en or depuis 1913. La « protection » est toujours relative à une mesure — or ou pouvoir d'achat — et à une date de référence — 1913 ou le creux de 1926.

**Statut.** Mesures `secondaire_a_verifier` (indices) / `primaire_lu` (parités) ; mécanisme `etabli` ; pertes belge et italienne `partiel` (les indices de prix sont lus — MON-020 ; l'encours des créances manque).

---

## 4. Mécanisme 2 — La convertibilité et la sortie

**Prédiction.** La date et la parité du retour à la convertibilité déterminent qui peut sortir de la monnaie dépréciée, et à quel prix.

**Les dates.**

| Pays | Suspension | Retour / stabilisation | Parité | Statut |
| --- | --- | --- | --- | --- |
| Allemagne | 31 juil. 1914 (Reichsbank) ; loi du 4 août 1914 | 20 nov. 1923 (change) ; 11 oct. 1924 (Reichsmark) | 4,20 RM/$ | `primaire_lu` |
| France | 5 août 1914 (cours forcé) | 20 déc. 1926 (fait) ; 25 juin 1928 (droit) | 124,21 F/£ | `primaire_lu` |
| Royaume-Uni | 1914 (fait) ; 1920 (droit, contrôle des exportations d'or) | 28 avril 1925 | 4,86656 $/£ | `localise` / `secondaire_a_verifier` |
| Belgique | août 1914 | 25 oct. 1926 | ~175 F/£ | `localise` |
| Italie | août 1914 | 21 déc. 1927 | 92,46 lires/£ | `localise` |

**Résultat.** Le retour à l'ancienne parité (Royaume-Uni) exige une déflation ; la dévaluation (France, Belgique) l'évite ; la réévaluation (Italie) l'impose ; l'hyperinflation (Allemagne) est une sortie par la destruction. Les détenteurs d'or et de devises sortent gagnants dans tous les cas ; les détenteurs de francs, de lires, de marks et de livres restent exposés, mais le prix de la sortie dépend de la parité et de la date.

**Statut.** Dates et parités `primaire_lu`/`localise` ; les textes exacts de suspension italien et belge `a_verifier`.

---

## 5. Mécanisme 3 — Le crédit et l'État

**Prédiction.** Plus l'État s'est financé auprès de la banque centrale, plus la taxe d'inflation est grande ; plus il s'est financé auprès des épargnants domestiques, plus les rentiers sont exposés.

**Les chemins de financement.**

- **Allemagne** : 159 Mds de marks de dépenses 1914–1919, **13 %** couverts par l'impôt ; neuf emprunts de guerre (~98 Mds) ; dette de l'État central **135 Mds** fin 1918 ; escompte des bons du Trésor par la Reichsbank jusqu'au 15 novembre 1923. L'État fait défaut sur ses créanciers internes **par la monnaie**, puis restaure la parité.
- **France** : 158,5 Mds de dépenses 1914–1918, **15 %** couverts par l'impôt ; BDN **43,5 Mds** fin 1920 ; avances de la Banque de France. L'État érode la dette mais ne fait pas défaut ; la loi de 1928 efface 21,70 Mds d'avances et les remplace par un prêt gratuit de 3,20 Mds.
- **Royaume-Uni** : War Loan, fiscalité plus lourde, emprunts externes ; la dette publique atteint **173,3 % du PIB** en 1925. Le retour à 1/1 alourdit la dette réelle (prix en baisse) mais protège les rentiers.
- **Italie** : financement de guerre inflationniste, conversion forcée de la dette flottante en dette consolidée en 1926 ; la réévaluation de 1927 alourdit la dette réelle.
- **Belgique** : inflation de guerre, échec du projet de stabilisation à ~107 F/£ au printemps 1926, puis conversion de **~4 Mds de F** de bons du Trésor en actions SNCB et emprunt de **100 M$**.

**Résultat.** Les deux cas où la monétisation est allée le plus loin — l'Allemagne jusqu'à la destruction, la France jusqu'à la cristallisation par la parité — sont aussi ceux où les créanciers ont le plus perdu (`interpretation`, faute d'indicateur comparatif de monétisation). L'Allemagne a monétisé jusqu'à la destruction ; la France a monétisé puis cristallisé la perte par la parité. Le Royaume-Uni, qui a davantage taxé et moins monétisé (`secondaire_a_verifier`), protège ses rentiers mais alourdit sa dette réelle par la déflation. La Belgique et l'Italie sont des cas intermédiaires, avec des mécanismes de conversion forcée.

**Statut.** Allemagne/France `primaire_lu`/`secondaire_a_verifier` ; Royaume-Uni/Italie/Belgique `partiel`.

---

## 6. Mécanisme 4 — Le contrat et le cours légal

**Prédiction.** La parité de stabilisation fixe le taux de conversion des créances nominales anciennes ; elle détermine donc directement la perte des créanciers et le gain des débiteurs.

**Le spectre.**

| Pays | Parité | Perte en or vs 1913 | Perte en pouvoir d'achat (prix à la stabilisation) | Gagnants |
| --- | --- | ---: | ---: | --- |
| Royaume-Uni | 1/1 | **0 %** | **~37–39 %** | rentiers en or, City |
| Italie | ~27 % | **~73 %** | **~83 %** | créanciers relatifs (gain vs 1926), État |
| France | 1/5 | **80 %** | **~84 %** | État, débiteurs, exportateurs |
| Belgique | 1/7 | **~86 %** | **~87 %** | débiteurs, exportateurs |
| Allemagne | 0 puis 1/1 | **~100 %** | **~100 %** | État, débiteurs hypothécaires, détenteurs d'actifs réels |

**Leçon de mécanisme.** La relation est monotone **en or** : plus la parité est basse, plus la perte en or est grande (0 % → ~73 % → 80 % → ~86 % → ~100 %). Elle ne l'est pas en pouvoir d'achat, où l'inflation domine (~37–39 % → ~83 % → ~84 % → ~87 % → ~100 %). La parité ne crée donc pas toute la perte : elle fixe la **composante de change**. C'est précisément ce que le dossier veut isoler. L'Allemagne est la limite : la parité 1/1 ne protège que les créanciers de la **nouvelle** monnaie ; les créanciers de l'ancienne ont perdu ~100 %.

**Statut.** France `etabli` ; Royaume-Uni `partiel` (le gain des rentiers n'est pas quantifié) ; Belgique `partiel` (indice de prix manquant) ; Italie `partiel` (le gain relatif est calculé sur le marché de 1926, pas sur l'encours) ; Allemagne `partiel` (Aufwertung de 1925 à vérifier).

---

## 7. Mécanisme 5 — Le change et la compétitivité

**Prédiction.** La surévaluation pénalise les exportateurs et l'emploi ; la sous-évaluation les favorise.

**Résultat.**

- **Royaume-Uni (1/1)** : surévaluation d'environ **10 %** (Keynes) ; les exportations de charbon et de coton ne retrouvent pas leur niveau de 1913 ; le chômage reste au-dessus de **10 %** pendant la décennie ; le PIB baisse d'environ **20 %** entre 1920 et 1921. L'ajustement passe par la **quantité** (chômage), pas par le salaire des employés — les salaires réels résistent.
- **Italie (quota 90)** : le cours est ramené de ~154 à 92,46 lires/£, soit une baisse de ~40 % du cours et une **revalorisation de ~67 % de la lire en or** depuis le creux de juillet 1926 ; PIB **−3 %** en 1927 ; récession nominale de **−13 %** ; baisses autoritaires de salaires ; exportateurs pénalisés.
- **France (1/5)** : la parité de 1928 (×4,93) est inférieure au rapport des prix français (×6,21) ; à prix étrangers constants, le franc serait sous-évalué d'environ **20 %** — calcul indicatif, à confronter à l'indice britannique. Les exportateurs gagnent.
- **Belgique (1/7)** : dévaluation plus forte que la France ; excédent commercial 1926–1928, unique des années 1920 ; boom, crise retardée à 1931.
- **Allemagne** : l'hyperinflation donne une compétitivité de change pendant la période ; la restauration à 4,20 RM/$ la supprime et impose l'ajustement.

**Leçon de mécanisme.** La parité est un **prix relatif** : elle transfère de la compétitivité aux exportateurs ou aux importateurs. Le même choc de guerre produit des trajectoires d'emploi opposées selon la parité : chômage britannique, récession italienne, boom belge, exportations françaises.

**Statut.** Royaume-Uni/Italie `partiel` ; France `calcule`/`a_instruire` (change réel) ; Belgique `partiel` ; Allemagne `a_instruire`.

---

## 8. Mécanisme 6 — La confiance et les paniques

**Prédiction.** Plus la stabilisation est crédible, plus les anticipations se retournent vite ; mais la crédibilité ne dit rien de la répartition, qui dépend de la parité.

**Résultat.**

- **Allemagne** : le Rentenmark (15 nov. 1923) restaure la confiance après l'hyperinflation ; le plafond de 2,4 Mds de RM et l'arrêt de l'escompte des bons du Trésor sont les verrous. La confiance revient parce que la monnaie ancienne est détruite, pas parce qu'elle est sauvée.
- **Royaume-Uni** : le retour à l'or restaure la crédibilité de la City ; mais la déflation nourrit la grève générale de 1926 et la sortie de l'or de 1931 est forcée par la fuite d'or.
- **France** : la panique de juillet 1926 (243 F/£) précède la stabilisation de fait de décembre 1926 et la loi de 1928 ; la confiance revient avec la parité, pas avant.
- **Italie** : le quota 90 est une politique de prestige ; la crédibilité est politique, pas market-driven.
- **Belgique** : la stabilisation de 1926 est pragmatique, adossée à un emprunt de 100 M$ ; elle réussit parce qu'elle consacre le cours du marché.

**Leçon de mécanisme.** La confiance explique le **timing** et le coût de la transition, pas la **distribution** : deux stabilisations également crédibles (France 1928, Belgique 1926) peuvent avoir des parités et des pertes différentes.

**Statut.** `partiel` / `interpretation`.

---

## 9. Mécanisme 7 — La persistance institutionnelle

**Prédiction.** Les règles de la stabilisation survivent jusqu'à la crise suivante et façonnent le régime d'après-guerre.

**Résultat.**

- **Royaume-Uni** : Gold Standard Act 1925 (étalon-lingots) → suspension du 21 septembre 1931 → cheap money 1932. La règle de 1925 tient six ans.
- **Allemagne** : Rentenmark/Reichsbank 1924 → plan Dawes → Bundesbank 1957 ; la mémoire de 1923 devient le mandat de stabilité. `interpretation`.
- **France** : loi de 1928 (couverture 35 %, plafond abrogé, prêt permanent de 3,2 Mds) → dévaluation de 1936 → culture du « franc fort » jusqu'aux années 1980–1990. `interpretation` pour la longue durée.
- **Italie** : monopole d'émission de la Banca d'Italia (1926) → IRI (1933) ; le quota 90 devient un mythe fondateur du fascisme. `interpretation`.
- **Belgique** : Banque nationale renforcée, SNCB, belga (1926) → bloc-or → dévaluation de mars 1935 (~28 %). `partiel`.

**Leçon de mécanisme.** La persistance est **institutionnelle** (les règles survivent) et **mémorielle** (les récits fondent les régimes suivants). Elle n'est pas une persistance des grandeurs : les prix, les salaires et les dettes changent. La comparaison ne mesure pas la croissance de long terme ; elle trace des règles.

**Statut.** `etabli` pour les textes ; `interpretation` pour la postérité.

---

## 10. Le bilan comparé

| Pays | Parité | Qui paie | Qui reçoit | Ordre de grandeur | Statut |
| --- | --- | --- | --- | --- | --- |
| **Royaume-Uni** | 1/1 | chômeurs, exportateurs (charbon, coton) | rentiers, porteurs de consols, City | chômage 11–12 % (1921), >10 % pendant la décennie | `partiel` |
| **Allemagne** | 0 puis 1/1 | rentiers, porteurs d'emprunts de guerre, assurés, salariés | État, débiteurs hypothécaires, détenteurs d'actifs réels et de devises | perte ~100 % sur l'ancienne monnaie ; chômage 28,2 % (déc. 1923) | `partiel` |
| **France** | 1/5 | rentiers, petits épargnants de 1913–1914 | État, débiteurs, exportateurs | perte 80–85 % | `etabli` |
| **Belgique** | 1/7 | rentiers | débiteurs, exportateurs | perte ~85–86 % | `partiel` |
| **Italie** | ~27 % (quota 90) | exportateurs, débiteurs, salariés | créanciers (gain relatif vs 1926), État | perte en or ~73 % ; PIB −3 % (1927) ; salaires amputés | `partiel` |

---

## 11. Ce que la comparaison établit et n'établit pas

**Établit :**

1. **La parité est la clé de répartition.** À choc de guerre commun, les cinq pays répartissent la perte différemment parce que leur parité diffère. Le spectre est monotone : 1/1 → ~27 % → 1/5 → 1/7 → 0.
2. **L'inflation est la matière première, pas la cause finale.** La Belgique a plus d'inflation que la France mais une perte voisine parce que sa parité est plus basse ; l'Italie a une forte inflation mais protège ses créanciers parce qu'elle réévalue.
3. **Le cas allemand est un mécanisme distinct** : ce n'est pas une taxe d'inflation plus forte, c'est un **défaut par la monnaie**, suivi d'une restauration de l'ancienne parité pour la nouvelle unité.
4. **Les contrefactuels sont documentés** dans chaque cas : Churchill/Keynes au Royaume-Uni, Poincaré/Moreau en France, Mussolini/Volpi en Italie, Franck en Belgique, la Ruhr en Allemagne. La parité n'est pas une loi économique : c'est un choix politique daté.

**N'établit pas :**

1. Une loi universelle : cinq pays ne sont pas une expérience contrôlée.
2. Les montants exacts : les indices, les dettes et les chômages ne sont pas harmonisés ; les encours de créances par catégorie manquent.
3. Les causes politiques du choix de parité : la coalition rentière/exportatrice est un objet séparé.
4. La répartition **à l'intérieur** de chaque pays : qui détenait les consols, les rentes, les emprunts de guerre ? Les archives de porteurs ne sont pas numérisées.
5. L'effet de long terme sur la croissance.

---

## 12. Conclusion : le prix de la monnaie est un choix de parité

La comparaison transforme la question initiale. « Comment une monnaie impacte-t-elle une économie ? » n'a pas de réponse unique, parce que la monnaie n'est pas un choc extérieur : c'est un **régime de règles**, et la règle qui compte au moment de la stabilisation, c'est la parité. Le même choc de guerre a produit :

- au Royaume-Uni, une **déflation** qui protège les rentiers **en or** (0 % de perte de change, mais ~37–39 % de perte en pouvoir d'achat) et fait payer les chômeurs et les exportateurs ;
- en Allemagne, une **hyperinflation** qui détruit les rentiers et libère l'État, puis une monnaie forte ;
- en Italie, une **réévaluation** qui protège les créanciers **relativement au marché de 1926** (mais les laisse à ~73 % de perte en or depuis 1913) et fait payer les exportateurs, les débiteurs et les salariés ;
- en France, une **dévaluation au 1/5** qui fait payer 80 à 85 % aux rentiers de 1913–1914 et soulage l'État et les débiteurs ;
- en Belgique, une **dévaluation au 1/7** qui fait payer un peu plus aux rentiers et donne un boom exportateur.

Le « prix de la monnaie » n'est donc pas un prix unique : c'est un **point sur un spectre de parités**, fixé par des décisions politiques datées. La suite du programme : passer aux années 1930 (bloc-or contre dévaluateurs) et à l'euro (cœur contre périphérie), avec le même gabarit — date, parité, mécanisme, gagnants, perdants, preuve.
