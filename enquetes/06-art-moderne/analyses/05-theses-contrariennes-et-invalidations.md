# Analyse 05 — Cartographie des six thèses, thèses contrariennes et conditions d'invalidation (CUE + Datalog)

## 1. Pourquoi modéliser les thèses contrariennes en CUE v2 + Datalog

Le débat public sur l'art moderne oppose généralement deux caricatures qui s'alimentent mutuellement :
- d'un côté, un **complotisme viral** (« la CIA a créé l'art moderne pour manipuler les esprits et blanchir de l'argent ») ;
- de l'autre, un **angélisme formaliste** (« seul le génie esthétique libre et le marché spontané ont hissé New York au sommet »).

Pour éviter de substituer un récit confortable à un autre, le dossier encode ses 24 pièces, ses acteurs, ses phases temporelles (`#ActorPhase`), ses événements datés (`#Sourced`), ses relations documentées et ses **six thèses** dans `model/dossiers/06-art-moderne.cue` et les soumet au moteur Datalog stratifié (`model/schema/rules.dl`).

## 2. Les six thèses et leur épreuve d'invalidation

### TH-01 — Complot CIA maximaliste (« la CIA a créé l'art moderne et Pollock »)
- **Statut formel :** `refuted`
- **Invalidations mécaniques détectées par Datalog :**
  1. **Double anachronisme causal (`causal_anachronism`)** : la création de la CIA (`ev_cia_created`, 1947-09-18, `ART-007`) et du CCF (`ev_ccf_founded`, 1950-06-26, `ART-008`) sont postérieures à la rupture conceptuelle de Duchamp (`ev_duchamp_fountain`, 1917-05, `ART-001`), au salariat WPA (`ev_wpa_fap`, 1935–1943, `ART-003`) et au contrat et à la première exposition personnelle de Pollock chez Peggy Guggenheim (`ev_guggenheim_pollock`, 1943-11, `ART-004`).
  2. **Contradiction relationnelle (`alliance_contradiction`)** : l'alliance alléguée entre l'État américain officiel (Congrès + Maison-Blanche) et l'avant-garde moderniste en 1946–1949 heurte directement l'hostilité documentée (`opposes`) du président Truman, du secrétaire d'État Marshall et des représentants John Taber et George Dondero (`ART-005`, `ART-006`).
  3. **Démenti interne de la source la plus citée** : l'ex-officier CIA Donald Jameson cité par Saunders en 1995 dit explicitement que la CIA n'a *pas* inventé l'expressionnisme abstrait (`ART-014`).

### TH-02 — Thèse contrarienne formaliste (« pur génie esthétique et marché libre sans État »)
- **Statut formel :** `refuted`
- **Invalidations sur traces primaires lues :**
  - Le salariat public fédéral du *Federal Art Project* (35 M$, 5 300 artistes, 7 800 $ versés à Pollock de 1935 à 1943, `ART-003`) contredit l'absence d'État dans la genèse de l'École de New York.
  - Les révélations officielles du rapport Katzenbach et la directive présidentielle de Lyndon Johnson (29 mars 1967, `ART-011`) prouvent que l'État fédéral finançait bien secrètement des organisations culturelles privées américaines à l'étranger.
  - Le droit fiscal américain (IRC § 170 depuis 1917, confirmé en 1938, asymétrie de 1969, `ART-016`) démontre que le marché américain des musées et des cotes est structurellement subventionné par la dépense fiscale.

### TH-03 — Instrumentalisme de guerre froide (« la CIA et Rockefeller ont piloté le MoMA pour imposer l'abstraction en Europe », Cockcroft / Saunders)
- **Statut formel :** `open_hypothesis`
- **Ce qui la soutient :** les passerelles personnelles prouvées (Braden, McCray, Rockefeller, `ART-009`, `ART-010`, `ART-012`), le budget du CCF (~1 M$/an via Farfield, `ART-008`) et la logique politique anti-réalisme socialiste (`ART-014`).
- **Ce qui la limite et bloque sa confirmation pleine :** l'autonomie curatoriale attestée des conservateurs du MoMA et les demandes formelles d'institutions européennes comme la Tate (`ART-009`, `ART-015`).
- **Points de coupure du plan de tir (`reading_room_thesis_blocker`) :** ouverture comptable des 786 boîtes MoMA ICIP (`ART-022`) et des 674 boîtes IACF/CCF à Chicago (`ART-023`). Si la part consacrée aux arts plastiques américains dans les flux Farfield/CCF s'avérait inférieure à quelques pourcents du budget total du CCF et sans intervention sur les sélections du MoMA, la version forte de `TH-03` serait invalidée au profit de la seule version faible (opportunisme diplomatique marginal).

### TH-04 — Thèse contrarienne du « pur bluff social » (« seul le prix arbitraire crée durablement la valeur »)
- **Statut formel :** `unproven`
- **Ce qu'elle saisit :** l'incertitude radicale et la fonction sémiotique du prix en galerie (`ART-021`).
- **Ce qui l'invalide dans sa forme absolue :** Bourdieu (`ART-019`) et Raymonde Moulin (`ART-020`) démontrent que le prix ne tient dans la durée que lorsqu'il est **couplé à la validation institutionnelle** (musées, critiques, histoire des formes). Une spéculation purement artificielle sans entrée muséale se dégonfle dès que le soutien d'enchères cesse.
- **Condition de falsification :** démontrer sur un panel de vingt ans que des artistes maintenus uniquement par enchères spéculatives sans acquisition ni rétrospective muséale conservent leur cote.

### TH-05 — Hypothèse structurale du dossier (« capture américaine par triple levier : WPA + diplomatie privée/clandestine + IRC § 170 »)
- **Statut formel :** `consensus` (provisoire et révisable)
- **Appui multi-racines :** repose sur des traces primaires indépendantes (`ART-001`, `ART-003`, `ART-004`, `ART-005`, `ART-007`, `ART-008`, `ART-009`, `ART-011`, `ART-016`).
- **Conditions d'invalidation :** (1) si le dépouillement de NARA RG 56 (`ART-024`) montrait que les dons d'art moderne représentaient une fraction négligeable des déductions IRC § 170 dans les années 1950–1970 ; ou (2) si les archives MoMA (`ART-022`) et CCF (`ART-023`) révélaient un financement direct et secret d'achats sur le marché primaire par la CIA, ce qui réévaluerait fortement le poids du levier clandestin.

### TH-06 — Économie des singularités et concentration patrimoniale (prix-signal, tabou, marché/musée, top 0,1 %)
- **Statut formel :** `consensus`
- **Appui multi-racines :** Duchamp 1917 (`ART-001`), vente Scull 1973 (`ART-017`), économétrie Goetzmann–Renneboog–Spaenjers 2011 (`ART-018`), Bourdieu 1977 (`ART-019`), Moulin 1992 (`ART-020`), Velthuis 2005 (`ART-021`).
- **Condition d'invalidation :** observer sur une longue période une chute durable des prix records au sommet *pendant* une phase de hausse continue de la part de revenu du top 0,1 %, ou une pratique ouverte de remises affichées en galerie primaire sans effondrement de la demande.
