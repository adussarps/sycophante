# Dossier 08 — Le parti des fusillés

**Question.** Le PCF a-t-il perdu 75 000 membres fusillés par les Allemands en France entre 1940 et 1944 ? Qui a associé ce nombre à cette catégorie, et sur quelle base ?

**État.** Le chiffre pris à la lettre est incompatible avec les ordres de grandeur des travaux consultés. La première occurrence, la responsabilité personnelle de Maurice Thorez et le total nominatif des communistes restent à établir. L’usage électoral est documenté.

- [Enquête et contrôle des calculs](analyses/01-des-tracts-aux-fusilles.md) · [Bordereau](bordereau.csv) · site : `#parti-des-fusilles`.
- [Les 48 noms en regard](analyses/02-les-48-du-22-octobre.md) · [Jünger](../../archives/pieces/FUS-022.md) · [415-F, extrait du tome XXXVII](../../archives/pdf/FUS-023_tmi-415-f-199-205.pdf) · [Archives de Nantes](../../archives/pieces/FUS-024.md).
- [Ivry : de la plaque aux parcours](analyses/03-ivry.md) · [Relevé TSV](ivry.tsv) · [Répertoire, vues 1 à 3](../../archives/pdf/FUS-034_ivry-registre-vues-1-3.pdf).
- [Plan de recherche et premier retour : élus de 1935, variantes de noms et relevés du PCF](plan-de-recherche.md).
- [Lacroix-Riz, p. 24](../../archives/pieces/FUS-004.md) · [Instruction allemande](../../archives/pieces/FUS-006.md) · [Avis du 20 septembre](../../archives/pieces/FUS-007.md) · [Adrien Nain](../../archives/pieces/FUS-008.md).

**Règle de lecture.** Les fiches indiquent la version effectivement lue : texte, traduction, extrait indexé ou libellé d’inventaire. Une cote citée ou localisée ne vaut pas lecture du document. Une affiche est une source sur la campagne du parti, pas sur le nombre réel de morts.

**Rejouer Ivry.** Depuis la racine, `python3 scripts/ivry.py` lit les [exports Mémoire des hommes](../../archives/pieces/FUS-037.md) ou `python3 scripts/ivry.py /chemin/des/exports` lit les copies locales `mont.csv`, `rep.zip`, `dep.zip`, `civ.zip`. Le script contrôle leur empreinte et parcourt tous les enregistrements CSV, sans en-têtes ni métadonnées AppleDouble. Il imprime les repères utilisés et les répartitions, sans fusion automatique. R6:4526 = fichier s0_6, 4 526e enregistrement hors en-tête. Les fichiers sources ne sont pas redistribués.

**Unité du relevé.** F et C : les deux rubriques de la photographie 3 Fi 2402, colonnes de gauche puis de droite. E : six élus supplémentaires, auxquels s’ajoutent F16, F20 et C01 déjà inscrits. R : les douze portraits de l’exposition municipale. P : trois autres parcours cités dans les documents. Les identifiants sont locaux, les numéros de sources renvoient à FUS-xxx. « Hors plaque » signifie absent de la photographie étudiée, pas de toute la mémoire locale. Le lien politique ou associatif est celui explicité dans le passage retenu, pas un classement exclusif. L’échantillon n’est ni aléatoire ni une liste des habitants d’Ivry.

**Dépouillement de presse.** Recherche dans les textes OCR de la BnF des 91 fascicules parisiens de `bpt6k4079164` à `bpt6k4080068` (nouvelle série, 21 août–30 novembre 1944). Espaces et retours à la ligne normalisés, variantes de « 75.000 », « fusillés », « Parisiens », « Seine », « communistes » et « parti des fusillés ». Contrôle sur image des passages retenus, des colonnes adjacentes et des signatures. Le [22 août](../../archives/pieces/FUS-033.md), le surnom est imprimé. Le [3 septembre](../../archives/pieces/FUS-031.md), le compte rendu de la Mutualité donne un chiffre régional et un sous-ensemble politique. Ce dépouillement ne garantit ni la qualité de chaque OCR ni l’antériorité sur d’autres publications. Pour reproduire les onze pages jointes : `bun run mirror:gallica --only=FUS-018,FUS-019,FUS-020,FUS-021,FUS-027,FUS-028,FUS-029,FUS-030,FUS-031,FUS-032,FUS-033` dans `app/`.

**Cartons à ouvrir.** La [notice de la note de police](../../archives/pieces/FUS-014.md) reprend l’URL du [texte de Lacroix-Riz](../../archives/pieces/FUS-004.md) parce que c’est la source de la cote détaillée, pas une preuve indépendante. [L’inventaire des AN](../../archives/pieces/FUS-025.md) est vérifié au niveau des cartons. [RW 35/536](../../archives/pieces/FUS-009.md) reste localisé, sans assimilation à 415-F.
