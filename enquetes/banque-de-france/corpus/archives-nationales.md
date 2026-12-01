# Archives nationales et services assimilés

État des lieux au 1er décembre 2026. Toutes les cotes ci-dessous ont été relevées dans un résultat de
recherche ou une fiche d'inventaire que j'ai ouverte. Les corrections apportées au brief de départ sont
signalées en clair : **trois des cibles annoncées ne contiennent pas ce qu'on en attendait.**

Dans la colonne *Source*, **`idem` renvoie à l'URL de la ligne précédente du même tableau**.

## 0. Cadre général : ce que les Archives nationales ne conservent pas

Page officielle, à lire avant toute demande :

- les Archives nationales conservent les archives publiques de l'État « depuis le VIIe siècle » et, depuis
  le XVIe siècle, celles des **122 études de notaires de Paris** ;
- elles **ne conservent pas** : le ministère des Armées (sauf marine d'Ancien Régime), le ministère de
  l'Europe et des Affaires étrangères depuis le XVIIe siècle, et — point capital ici — « **les ministères
  économiques et financiers – pour les dossiers produits depuis le milieu du XIXe siècle** », qui
  « possèdent leurs propres services d'archives ». C'est la raison d'être du CAEF/SAEF ;
- les archives de l'ancien empire colonial sont aux ANOM (Aix-en-Provence) ; les archives d'entreprises et
  du monde du travail à l'ANMT (Roubaix) ; les archives des notaires de province aux archives
  départementales.

Source : <https://www.archives-nationales.culture.gouv.fr/ce-que-vous-trouverez-aux-archives-nationales>

## 1. Accès, inscription, salles

- « L'accès aux Archives nationales est **libre et gratuit**. L'inscription est ouverte à toutes et tous à
  partir de 10 ans. »
- **Caran** (Paris) : 11, rue des Quatre-Fils, 75003 Paris — la salle des inventaires y est *intégrée* à la
  salle de lecture ; il faut une carte de lecteur et déposer ses affaires au vestiaire.
- **Pierrefitte-sur-Seine** : la salle des inventaires est distincte de la salle de lecture, en libre accès,
  sans carte ni vestiaire.

Sources : <https://www.archives-nationales.culture.gouv.fr/consulter-et-utiliser-nos-archives> ;
<https://www.archives-nationales.culture.gouv.fr/salle-des-inventaires>

## 2. Délais de communicabilité et dérogation — le mécanisme exact

Cadre légal : les archives publiques sont **communicables de plein droit** (art. L. 213-1 du code du
patrimoine) ; des délais de report sont prévus à l'article L. 213-2 ; l'accès anticipé par dérogation est
l'article L. 213-3. Pour les documents classifiés, la loi n° 2021-998 du 30 juillet 2021 (art. 25) organise
la déclassification automatique au terme du délai applicable — **50 ans** pour la plupart des documents
relevant du secret de la Défense nationale, **100 ans** pour ceux qui mettent en cause des personnes
impliquées dans le renseignement ; cette déclassification automatique s'applique aussi, dès 50 ans, aux
documents soumis au délai de 75 ans (affaires portées devant les juridictions, enquêtes de police
judiciaire).

Source : <https://www.archives-nationales.culture.gouv.fr/acces-aux-archives-quel-cadre-legal>

**Procédure de dérogation** (vérifiée, et sévère) :

1. la demande se dépose **dans l'espace lecteur de la salle de lecture virtuelle**, pas par courriel ;
2. elle se construit sur une **liste de cotes** : la mention « communication bloquée sur le fond » signale
   un document non librement communicable ; on coche la cote, puis « Demander une autorisation pour » →
   « Des archives publiques (dérogations aux délais de communicabilité) » ;
3. la demande est transmise **à l'administration productrice** ; seule son acceptation ouvre le document ;
4. réponse **dans un délai de deux mois** (art. L. 231-3) ; **l'absence de réponse vaut en principe refus** ;
5. **il faut impérativement connaître la cote** ; « les demandes incomplètes ne peuvent pas être traitées ».
   Et : « Si vous ne connaissez pas la cote du document […] il vous faudra venir identifier cette cote sur
   place, aux Archives nationales. » — c'est le point qui bloque un chercheur à distance ;
6. les dérogations sont **strictement individuelles** ; la reproduction n'est possible que si la demande et
   l'autorisation le prévoient ;
7. refus motivé obligatoire (L. 213-5) ; recours possible devant la **CADA** dans les deux mois
   (loi 78-753 du 17 juillet 1978, art. 20).

Source : <https://www.archives-nationales.culture.gouv.fr/derogations-sur-les-archives-publiques>

**Conséquence pour l'enquête :** 1800-1815 et 1924-1936 sont très au-delà de tous les délais. **Aucune
dérogation n'est nécessaire pour les deux périodes.** La dérogation ne devient pertinente que pour les
versements de la seconde moitié du XXe siècle (par exemple les dossiers de la Sûreté nationale postérieurs
à 1940, ou les dossiers « synarchie » de 1941-1948).

## 3. L'outil de travail : la salle de lecture virtuelle (SIV)

La « salle des inventaires virtuelle » est bien une application JavaScript, comme le brief le redoutait.
Deux contournements vérifiés :

- **« Recherche dans tous les inventaires »** : « Faites une recherche dans les **24 000 inventaires**
  actuellement en ligne, ainsi que dans les bases **Arcade, Archim et Leonore**. » Les pages de résultats
  sont rendues côté serveur et donc lisibles : c'est par là que j'ai obtenu toutes les cotes ci-dessous.
- **« Saisir une cote »** : « Vous pouvez vérifier l'existence d'une cote aux Archives Nationales. Si elle
  est décrite dans un inventaire, la cote est active. » Le service d'autocomplétion répond sur
  `/siv/ajax/cote.action?q=…` et **confirme l'existence des racines de cote** `F/7/`, `F/30/`, `AF/IV/`,
  `AJ/41/`. C'est une vérification d'existence, pas une description.

Sources : <https://www.siv.archives-nationales.culture.gouv.fr/siv/rechercheconsultation/consultation/ir/consultationIR.action> ;
existence des racines : <https://www.siv.archives-nationales.culture.gouv.fr/siv/ajax/cote.action?q=F%2F7> (idem pour F/30, AF/IV, AJ/41)

**Deux suspensions à connaître**, affichées sur la SIV :

- la communication de certains versements venus du site de Fontainebleau est **suspendue sine die** (doute
  sur la présence d'amiante, liste en PDF) ;
- depuis le 1er mars 2025, les dossiers du **fichier central de la Sûreté nationale** cotés
  **19940432 à 19940504** ne sont communiqués que **sur réservation**, pour numérisation ; les versements
  **19940448 à 19940473** (lettres G à R) sont **entièrement fermés** le temps de l'opération.

## 4. AF/IV — Secrétairerie d'État, Consulat et Empire

**Ce que la série contient réellement.** L'inventaire d'ensemble s'intitule « **Archives de la
Secrétairerie d'État consulaire et impériale (an VIII-1815)** » et couvre les cotes
**AF/IV/1 à AF/IV/1960** et **AF/IV/\*/1 à AF/IV/\*/1710**. Le sous-ensemble le plus utile ici est
« **Archives du pouvoir exécutif. Secrétairerie d'État consulaire et impériale (an VIII-1815). Rapports du
ministre des Finances** », cote **AF/IV/1069 à AF/IV/1081**, publication 1968, **identifiant d'inventaire
FRAN_IR_058030**, contenu annoncé : « Rapports du ministre des Finances. An VIII-1814. »

| Série ou fonds | Contenu | Période | Pertinence pour l'enquête | Accès | Source (URL) |
| --- | --- | --- | --- | --- | --- |
| **AF/IV/1069 à AF/IV/1081** (FRAN_IR_058030) | « Rapports du ministre des Finances. An VIII-1814. » | 1799-1815 | **Piste n° 1 pour 1800-1815.** Le ministre des Finances rend compte à l'Empereur : c'est le lieu où une avance demandée à la Banque apparaît côté État, avec sa justification et son montant. À croiser avec les PV du Conseil général | librement communicable ; commande en salle de lecture (Pierrefitte) | <https://francearchives.gouv.fr/fr/findingaid/71340846954f4511fbc7dd4687d82676751516aa> |
| **AF/IV/1 à AF/IV/1960** et **AF/IV/\*/1 à AF/IV/\*/1710** | « Archives de la Secrétairerie d'État consulaire et impériale (an VIII-1815) » — inventaire d'ensemble | 1799-1815 | Cadre de classement de tout le reste : à parcourir avant de commander | librement communicable | <https://francearchives.gouv.fr/fr/search?es_publisher=34633&q=AF%2FIV> |
| **AF/IV/1287 à AF/IV/1589** | « Consulat et Secrétairerie d'État impériale. **Rapports ministériels et pièces diverses** (1800-1815) » ; l'inventaire signale que « dans AF/IV/1469 et AF/IV/1564-1589 se trouvent les traductions de… » | 1800-1815 | Rapports ministériels : c'est là qu'on cherche un refus daté opposé à un ministre | librement communicable | idem |
| **AF/IV/1454 à AF/IV/1459** et **AF/IV/1461 à AF/IV/1468** | « **Pétitions** au Secrétaire d'État, au Premier Consul et à l'Empereur et rapports de la commission des Pétitions (an VIII-1815) » — répertoire méthodique | 1800-1815 | Source sur la « peur de la faillite » vue d'en bas : faillites, secours, suppliques de négociants. Ne dit rien des décisions de la Banque | librement communicable | idem |
| **AF/IV/1220 à AF/IV/1286** | « Archives du pouvoir exécutif. Secrétairerie d'État consulaire et impériale (an VIII-1815) » | 1799-1815 | À explorer, contenu non détaillé dans la notice | librement communicable | idem |
| **AF/IV/1955 à AF/IV/1957** | « Plans et cartes géographiques de la Secrétairerie d'État impériale (an VIII-1815) » / « Cartothèque » | 1799-1815 | Sans pertinence directe | librement communicable | idem |
| **AF/IV/1887 à AF/IV/1923** | « Légation en France du cardinal Caprara. Répertoire des demandes de réconciliation avec l'Église (1801-1808) » | 1801-1808 | Sans pertinence pour la monnaie | librement communicable | idem |

## 5. F/30 — **correction de fond : ce n'est pas la « comptabilité nationale »**

Le brief annonçait « F/30 (finances, comptabilité nationale) pour les avances du Trésor ». C'est
inexact, et l'erreur coûterait une journée de salle de lecture. Le titre exact de l'inventaire est :

> « **Archives des services chargés du papier-monnaie (Trésorerie nationale, Archives de la République,
> Timbre et Loterie nationale) (1789-an V)** »

Ce que la fiche d'inventaire dit, textuellement :

- « La sous-série F/30 ne peut guère être rangée sous la rubrique ordinaire de la série F, qui regroupe les
  versements des ministères. […] On a retenu au XIXe siècle le principe de les coter au plus près des
  papiers provenant du ministère des Finances, classé en F/30. »
- les articles **F/30/1 à 212** sont conservés au **site de Pierrefitte-sur-Seine**, rattachés au
  département de l'**Exécutif et du Législatif**, depuis leur déménagement de Paris en 2012 ;
- **« ATTENTION : les cotes F/30/213 à 2516 […] sont maintenant conservées au Centre des archives
  économiques et financières du ministère de l'Économie et des Finances. »** — c'est le lien F/30 → CAEF ;
- l'inventaire a été établi par Jules Viard (F/30/1 à 214, entre 1912 et 1929), Pierre Caillet
  (F/30/215 à 533/2), puis Philippe du Verdier (534 à 2384).

| Série ou fonds | Contenu | Période | Pertinence pour l'enquête | Accès | Source (URL) |
| --- | --- | --- | --- | --- | --- |
| **F/30/1 à F/30/212** | Papier-monnaie, Trésorerie nationale, Archives de la République, Timbre et Loterie nationale | 1789-an V pour l'inventaire ; les articles couvrent la période révolutionnaire | Pertinence **indirecte** : c'est le précédent immédiat de 1800. La crise du papier-monnaie et la faillite de la Caisse d'escompte (1776) expliquent ce que la Banque de 1800 refuse de refaire. Utile pour la thèse « 1800 est une affaire de banquiers privés, pas une fondation d'État » | librement communicable ; Pierrefitte | <https://francearchives.gouv.fr/fr/findingaid/3905668ac6edb57435c8984501c90e9a317b0e18> |
| **F/30/1** | « Procès-verbaux relatifs à la création des assignats (400 millions) : registre » | 1789 | Contexte | librement communicable | idem |
| **F/30/113/A/1 et F/30/113/A/2** | « Etats des recettes et des dépenses faites à la Trésorerie nationale […] et de la situation des diverses caisses durant cette période » | an IV (indiqué « 6 floréal-5e jour complémentaire an IV ») | Modèle de ce qu'on cherche pour 1800-1815 : l'état des caisses. À comparer aux relevés d'avances de la Banque | librement communicable | idem |
| **F/30/213 à F/30/2516** | Suite de la sous-série | non précisée par la fiche | **Ne pas commander aux Archives nationales : ces cotes sont au CAEF** | au CAEF | idem |

**Où chercher les avances du Trésor pour 1800-1815, alors ?** Ni dans F/30 (qui s'arrête à l'an V pour la
partie parisienne), ni dans les archives du ministère des Finances (au CAEF, et seulement à partir du
milieu du XIXe siècle selon la page des Archives nationales). Les deux seuls gisements vérifiés sont :
les **PV du Conseil général de la Banque** (voir `corpus/banque-de-france.md`) et les **rapports du
ministre des Finances dans AF/IV/1069-1081**.

## 6. F/7 — Police générale (les deux périodes)

Voir le détail dans `corpus/police.md`. Résumé vérifié :

- inventaire : « **Intérieur ; Police. Sous-série F/7, première partie : Police générale (1789-1850)** »,
  cote **F/7/1 à F/7/12356**, publication **2004**, **identifiant FRAN_IR** à relever sur la fiche ;
- la notice précise que la sous-série accueille « les dossiers des diverses autorités chargées de la police
  au niveau national depuis la Révolution française jusqu'à la seconde moitié du XXe siècle » ;
- elle décrit « chacun des **17 000 articles** de la sous-série » et signale que « près de 4 000 cotes »
  n'avaient jamais été décrites auparavant ;
- producteur : « France. **Ministère de la Police générale (1796-1818)** » ;
- avertissement utile : « le présent répertoire ne périme pas […] tous les autres instruments de recherche,
  dont certains restent indispensables […] pour le niveau de détail supérieur qu'ils fournissent ».

Source : <https://francearchives.gouv.fr/fr/findingaid/dc2a7902acb76a42aa4f7c2bd0e3941daa38d4e0>

## 7. AJ/41 — **correction de fond : ce n'est pas le Comité d'histoire de la Seconde Guerre mondiale**

Le brief annonçait « AJ/41 (Comité d'histoire de la Seconde Guerre mondiale) pour l'économie de Vichy ».
La vérification donne deux séries distinctes, et il faut les traiter séparément.

**AJ/41 = « Guerre de 1939-1945. Archives des organismes issus de l'armistice de 1940 ».** C'est le fonds
des organismes nés de l'armistice (délégations, commissions), pas le Comité d'histoire.

| Série ou fonds | Contenu | Période | Pertinence pour l'enquête | Accès | Source (URL) |
| --- | --- | --- | --- | --- | --- |
| **AJ/41** (ensemble) | « Guerre de 1939-1945. Archives des organismes issus de l'armistice de 1940 » | 1940-1944 | **Pertinence réelle mais décalée** : l'économie de Vichy vue par les organismes de l'armistice (prélèvements, négociations avec le Reich). Ne couvre pas 1924-1936 | librement communicable (plus de 50 ans) | <https://francearchives.gouv.fr/fr/search?es_publisher=34633&q=AJ%2F41> |
| **AJ/41/40 et AJ/41/41** | « Période Darlan (9 février 1941 – 18 avril 1942) » | 1941-1942 | À explorer | librement communicable | idem |
| **AJ/41/38 à AJ/41/43** | « Série IV. Négociations avec le Reich et l'Italie » ; « Négociations avec le Reich » | 1940-1944 | Le cadre des prélèvements financiers imposés à la France | librement communicable | idem |
| **AJ/41/45 à AJ/41/69** | « Série VI. Questions politiques » | 1940-1944 | À explorer | librement communicable | idem |
| **AJ/41/87 à AJ/41/90** | « Butin de guerre et prises de guerre, dossiers de base » | 1940-1944 | Économie de spoliation | librement communicable | idem |
| **AJ/41/95 et AJ/41/96** | « Plan de transports par voie ferrée, par voie d'eau et par route en France » | 1940-1944 | Infrastructures | librement communicable | idem |
| **AJ/41/98 et AJ/41/99** | « Ravitaillement et agriculture » | 1940-1944 | À explorer | librement communicable | idem |
| **AJ/41/100 et AJ/41/101** | « Communications et transmissions » | 1940-1944 | Sans pertinence directe | librement communicable | idem |
| **AJ/41/166 à AJ/41/183** | « Affaires diverses » | 1940-1944 | À explorer | librement communicable | idem |
| **AJ/41/234 à AJ/41/252** | « Dossiers de la classe B, "Personne des habitants" (originaux) » | 1940-1944 | Recensement nominatif : utile pour la contrainte sur les personnes, pas pour la Banque | librement communicable | idem |

**72AJ = le vrai Comité d'histoire de la Seconde Guerre mondiale.** L'inventaire s'intitule « **Guerre de
1939-1945. Archives du Comité d'histoire de la Deuxième Guerre mondiale et fonds d'origine privée** »,
publié en 2026, conservé à Pierrefitte-sur-Seine, dates extrêmes annoncées **1815-2026**. Sa structure est
donnée par la fiche : dossiers de la **CHOLF** (Commission d'histoire de l'occupation et de la libération de
la France) ; dossiers du Comité d'histoire ; « Témoignages et documents » classés thématiquement ; fichier
« Chronologie de la Résistance » (mai 1940 – septembre 1947) ; « Mélanges » de la CHOLF confiés aux Archives
nationales dès 1951 ; « Mélanges » de documents isolés versés après la dissolution du Comité ; fonds
d'origine privée ; collection de documents figurés (affiches et cartes). L'inventaire prévient qu'il
« redonne une cohérence à des ensembles de dossiers cotés sans logique dans l'ordre de leur arrivée ».

| Série ou fonds | Contenu | Période | Pertinence pour l'enquête | Accès | Source (URL) |
| --- | --- | --- | --- | --- | --- |
| **72AJ** (sous-série, ensemble) | « Guerre de 1939-1945. Archives du Comité d'histoire de la Deuxième Guerre mondiale et fonds d'origine privée » ; inclut les archives de la CHOLF | 1815-2026 (dates extrêmes de l'inventaire) | Le vrai gisement « Comité d'histoire ». Utile pour l'économie de Vichy **et** pour l'historiographie de l'après-guerre. Attention : la présence de la CHOLF signifie que 72AJ mêle des documents de 1944-1945 et des enquêtes ultérieures — il faut toujours noter la date de production de la pièce, pas celle du dossier | librement communicable | <https://francearchives.gouv.fr/fr/findingaid/1ee115abd4f946d9922be04015c0453e226d5eaf> |
| **72AJ/1821** | « 6 février 1934 » — témoignages, courrier des lecteurs du journal *Le Jour*, maquette du numéro spécial | 1934 | **Antériorité de la crise politique de 1934** : la journée vue par ses acteurs, collectée par le Comité | librement communicable | <https://francearchives.gouv.fr/fr/search?es_publisher=34633&q=%226%20f%C3%A9vrier%201934%22> |
| **72AJ/473 à 72AJ/508** | « Guerre de 1939-1945. Fonds Paul Durand » ; le répertoire est consultable sous la cote **72AJ/705/A** | 1935-1970 | Paul Durand, juriste de l'économie dirigée : piste pour l'économie de Vichy | librement communicable | <https://francearchives.gouv.fr/fr/search?es_publisher=34633&q=72AJ> |
| **72AJ/3030** | « Correspondance avec le Comité d'Histoire de la Seconde Guerre mondiale » (fonds Marie-Céline de Dorlodot) — correspondance générale, transmission des bulletins du comité à Bruxelles, copie du décret du 17/12/1951 relatif à la création du comité, listes des membres et des correspondants départementaux | 1952-1979 | **Documente l'institution elle-même** : à traiter comme objet d'étude (la mémoire), pas comme source sur les faits | librement communicable | <https://francearchives.gouv.fr/fr/search?es_publisher=34633&q=Comit%C3%A9%20d%27histoire%20de%20la%20Seconde%20Guerre%20mondiale> |

## 8. Minutier central des notaires de Paris

**Ce que le service dit, textuellement :** les Archives nationales « reçoivent les archives publiques des
notaires de Paris » et les collectent « au sein du département du **Minutier central des notaires de
Paris** ». Les notaires doivent verser « les "minutes" et les répertoires chronologiques » quand ces
documents ont **plus de 75 ans**, en application du code du patrimoine (art. L. 211-4 et R. 212-15). Les
Archives nationales ne reçoivent que les notaires de **Paris intra-muros** ; il existe **122 études**
parisiennes historiques (études I à CXXII). Les archives notariales « sont accessibles à tous : étudiants,
chercheurs, universitaires, amateurs ». Les Archives nationales « numérisent tous les répertoires
chronologiques et certains des actes ».

**Comment on y accède :** gratuitement, soit dans la **salle de lecture virtuelle** (« parcourir les fonds »),
soit en salle de lecture au **Caran, 11 rue des Quatre-Fils, 75003 Paris**. Les répertoires donnent, par
étude, les cotes des cartons (liasses ou registres) et leurs dates extrêmes ; « la cote est indispensable
pour consulter le carton ».

| Série ou fonds | Contenu | Période | Pertinence pour l'enquête | Accès | Source (URL) |
| --- | --- | --- | --- | --- | --- |
| **Minutier central des notaires de Paris** — 122 études (I à CXXII) | Minutes et répertoires (archives publiques) des notaires de Paris « de l'origine au début du XXe siècle » ; dossiers de clients, archives des offices, comptabilités de certaines études (archives privées) | origine – début XXe s. | **La piste pour l'acte de constitution de la société et les mutations d'actions.** Deux usages : (1) l'acte notarié de 1800 et ses avenants ; (2) les cessions d'actions de la Banque, qui sont des actes notariés. C'est le seul moyen de reconstituer l'actionnariat réel, donc de tester « 1800 est une affaire de banquiers privés » | gratuit ; salle de lecture virtuelle ou Caran ; cote obligatoire | <https://www.archives-nationales.culture.gouv.fr/notaires-de-paris> |
| Répertoires chronologiques numérisés | « Images des répertoires du notaire N » — répertoire numérisé en mode images | selon étude | Point d'entrée : le répertoire donne la date et la nature de chaque acte, donc permet de cibler le carton | en ligne | <https://www.siv.archives-nationales.culture.gouv.fr/siv/cms/content/fonds.action?uuid=POGRootUuid&template=pog/pogRoot> |
| Notices des notaires de Paris | « Chaque notaire de Paris, depuis la fin du XVe siècle jusqu'à nos jours (2012), même s'il n'a pas laissé d'archives ou si ses minutes sont trop récentes pour être conservées aux Archives nationales, fait l'objet d'une notice » : identité, dates d'exercice, numéro d'étude, adresse, secteur géographique, éléments biographiques, acte de nomination | XVe s. – 2012 | **Permet d'identifier l'étude compétente** à partir d'une date et d'une adresse — donc de trouver le notaire de la Banque en 1800 | en ligne, gratuit | <https://www.siv.archives-nationales.culture.gouv.fr/siv/cms/content/fonds.action?uuid=12b&template=pog/pogLevel2&preview=false> |

**Avertissement pratique :** les copies de minutes ne sont délivrées qu'aux offices notariaux
(`dmc.an@culture.gouv.fr`). Un chercheur passe par la salle de lecture ou la commande de reproduction
ordinaire. Contact du pôle Collecte des archives notariales : 01 40 27 65 59.

## 9. CAEF / SAEF — ministère de l'Économie et des Finances

**Ce qui est vérifié :**

- le renvoi officiel existe : la fiche d'inventaire F/30 des Archives nationales indique que les cotes
  **F/30/213 à 2516** sont « maintenant conservées au **Centre des archives économiques et financiers du
  ministère de l'Économie et des Finances** » ;
- la page des Archives nationales confirme la logique : « les ministères économiques et financiers – pour
  les dossiers produits depuis le milieu du XIXe siècle – possèdent leurs propres services d'archives » ;
- sur FranceArchives, le service apparaît sous le nom « **Archives économiques et financières (SAEF)** »
  (identifiant de service `34581` dans le portail), et non sous le sigle CAEF.

**Ce qui n'est PAS vérifié :** l'adresse, les horaires, la procédure d'accréditation, l'existence d'un
inventaire en ligne, et le volume des fonds du ministère des Finances pour 1924-1936. Le site
`economie.gouv.fr/caef` est protégé par un défi Cloudflare qui n'a pas pu être franchi, et la page de
service FranceArchives `fr/service/34581` renvoie une erreur 404. Voir la section finale.

**Ce qu'il faut demander par écrit au CAEF/SAEF** (à défaut d'inventaire en ligne accessible) :
1. les versements du ministère des Finances et du Trésor couvrant 1924-1936 (dette publique, bons du
   Trésor, conventions avec la Banque de France) ;
2. les cotes F/30/213 à 2516, dont la localisation au CAEF est attestée ;
3. le régime de communicabilité applicable et l'existence d'un inventaire imprimé.

## 10. Autres séries utiles, trouvées en chemin (non prévues au brief)

| Série ou fonds | Contenu | Période | Pertinence pour l'enquête | Accès | Source (URL) |
| --- | --- | --- | --- | --- | --- |
| **F/2/2760** | « Manifestations, occupations d'usines (hors Paris) (par commune) » — Intérieur, Direction de l'administration départementale et communale | 1934-1938 | Les occupations d'usines de 1936 vues par l'administration préfectorale : **le gisement est en F/2, pas en F/7** | librement communicable | <https://francearchives.gouv.fr/fr/search?es_publisher=34633&q=%22occupations%20d%27usines%22> |
| **F/2/2761** | « Manifestations, occupations d'usines : Paris » | 1935-1937 | Idem, pour Paris | librement communicable | idem |
| **F/2/2654** | « Dégâts causés lors d'occupations d'usines à Perpignan » | 1936 | Idem | librement communicable | idem |
| **F/2/2838** | « Dégâts causés lors de manifestations, grèves, occupations d'usines » | 1918-1939 | Idem | librement communicable | idem |
| **F/2/2188** | « Dégâts causés lors de grèves et occupations d'usines » | 1937-1939 | Idem | librement communicable | idem |
| **BB/30/1702** | « Événements du 6 février 1934 » — Secrétariat général du ministère de la Justice | 1934 | Le 6 février 1934 vu par la Justice : utile pour la répression, pas pour la Banque | librement communicable | <https://francearchives.gouv.fr/fr/search?es_publisher=34633&q=%226%20f%C3%A9vrier%201934%22> |
| **381AP/4** et **381AP/15** | Fonds Joseph Bonaparte : « Ministère de la Police générale » (1806-1808 ; 1808-1813) | 1806-1813 | **Piste pour 1806** : Joseph Bonaparte, frère de l'Empereur, a manié les dossiers de police à la date exacte de la mise sous tutelle de la Banque | librement communicable | <https://francearchives.gouv.fr/fr/search?es_publisher=34633&q=%22Minist%C3%A8re%20de%20la%20Police%20g%C3%A9n%C3%A9rale%22> |
| **451AP/293** et **451AP/337** | Fonds François de La Rocque : « 6 février 1934 » ; correspondance Association du 6 février 1934 (janvier 1935) ; note de commentaire de Jean de Mierry | 1932-1965 | 1934 vu par la droite ligueuse | librement communicable | <https://francearchives.gouv.fr/fr/search?es_publisher=34633&q=%226%20f%C3%A9vrier%201934%22> |
| **496AP/4** | Fonds Édouard Daladier, vol. 1 : « I. 6 février 1934 » | 1919-1975 | Le 6 février vu par le pouvoir exécutif | librement communicable | idem |
| **120 AQ 725** | « Stavisky » — fonds Banque nationale de crédit (BNC) et Comptoir d'escompte de Mulhouse | 1913-1945 | **À l'ANMT (Roubaix), pas aux Archives nationales.** Intéressant pour la mécanique du crédit, pas pour la Banque de France | librement communicable ; ANMT Roubaix | <https://francearchives.gouv.fr/fr/search?q=Stavisky> |
| **626AP/170** | « Fascisme et synarchie » — fonds Maurice Thorez et Jeannette Vermeersch | 1935-1964 | La « synarchie » comme thème communiste : utile pour la fabrication du mythe | librement communicable | <https://francearchives.gouv.fr/fr/search?q=synarchie> |
| Fonds Jean Coutrot | « a - Sur la synarchie » (fonds 1929-1979) | 1929-1979 | Coutrot, théoricien de l'économie concertée : la « synarchie » comme objet réel, distinct du mythe | librement communicable | idem |
| **Haute Cour de justice** | « L'affaire de la Synarchie » (volume 5) ; « 3 extrait des fiches concernant les membres présumés de la Synarchie » (volume 10) ; « Synarchie, dont : 116 copie de l'interrogatoire de Baudouin du 11 mai 1946 » | 1945-1949 | **L'instruction judiciaire de la « synarchie »** : le lieu où le mythe est testé par un juge | jugement : délai de 75 ans ; les pièces de procédure de 1945-1949 sont aujourd'hui librement communicables | idem |

## 11. Ce que je n'ai pas pu vérifier

1. **Le CAEF/SAEF, presque entièrement.** Adresse, horaires, procédure, inventaires en ligne : non
   vérifiés. Le site `economie.gouv.fr` est derrière Cloudflare ; `francearchives.gouv.fr/fr/service/34581`
   renvoie 404. Seuls sont attestés le renvoi F/30 → CAEF et l'existence du service sous le nom SAEF.
2. **L'identifiant FRAN_IR de la sous-série F/7.** La fiche d'inventaire consultée ne l'affichait pas dans
   la partie que j'ai lue. Je donne la cote et la date de publication (2004), pas l'identifiant.
3. **Aucune cote du Minutier central.** Je n'ai pas ouvert d'instrument de recherche d'étude : je sais
   comment on y accède (répertoire par étude, 122 études, cotes de cartons), je n'ai **aucune** cote
   d'acte de 1800 ni de cession d'actions. En inventer une serait le pire résultat possible.
4. **Le contenu des articles AF/IV, AJ/41 et 72AJ.** J'ai lu des intitulés d'inventaire, pas des pièces.
5. **La « comptabilité nationale » en F/30** : elle n'y est pas. Je n'ai pas non plus localisé où elle est.
   C'est une lacune du corpus, pas une réponse.
6. **Les cotes F/30/213 à 2516 au CAEF** : la localisation est attestée par la fiche F/30, mais ni le
   contenu ni les conditions de consultation ne le sont.
7. **Le mot « synarchie » dans les fonds F/7 pour 1924-1936.** Les seules cotes trouvées sont de 1941 et
   après (voir `corpus/police.md`). Rien trouvé pour l'avant-guerre.
8. **La recherche plein texte de FranceArchives ne sait pas chercher une cote.** La requête `F/30` renvoie
   des dizaines de réponses « F° 30 » provenant des correspondances consulaires, qui n'ont rien à voir.
   Seule la forme `F/30/1` (avec un numéro d'article) donne le bon résultat. Toute recherche de cote doit
   donc être menée article par article, ou via l'autocomplétion de la SIV.
9. **Le nombre exact d'inventaires en ligne de la SIV** (24 000 annoncés) et la couverture réelle de la
   sous-série F/7 au-delà de F/7/12356 : non vérifiés.
