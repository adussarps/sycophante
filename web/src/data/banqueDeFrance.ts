import type { InquiryMeta, SourcePiece } from "../framework/types.ts"

export const SOURCES: ReadonlyArray<SourcePiece> = [
  {
    id: "BF-001",
    title: "Arrêté des Consuls du 28 nivôse an VIII + Statuts primitifs (24 pluviôse an VIII)",
    cote: "Législation de la Banque de France, pp. 1–6",
    depot: "Recueil imprimé / Yale YPFS (article 1986)",
    date: "18 janvier & 13 février 1800",
    period: "1800-1815",
    nature: "Acte exécutif (5 art.) + Contrat privé (26 art.)",
    layer: "trace",
    status: "confronte",
    url: "https://www.bourseducollectionneur.com/app/uploads/2019/10/L%C3%89GISLATION-de-la-BANQUE-de-FRANCE.pdf",
    secondaryUrl: "https://elischolar.library.yale.edu/cgi/viewcontent.cgi?article=1986&context=ypfs-documents2",
    summary:
      "L'arrêté du 18 janvier 1800 ne crée pas la Banque : il y verse les fonds de la Caisse d'Amortissement (cautionnements des receveurs généraux). Les statuts du 13 février sont un contrat privé signé par des banquiers et enregistré au Tribunal de commerce, sans monopole et sans aucun représentant de l'État.",
    gap: "La mémoire officielle (Villeroy 2025, Sénat 1993) attribue à Bonaparte la création le 18 janvier 1800.",
    limits: "Document normatif : établit le cadre juridique initial, pas le détail des tractations privées de décembre 1799 – janvier 1800.",
    excerpts: [
      {
        label: "Arrêté du 28 nivôse an VIII (18 janv. 1800) — texte intégral (art. 1 à 4)",
        locator: "p. 1",
        text: "ARTICLE PREMIER. Tous les fonds que recevra la Caisse d'Amortissement seront versés par elle à la Banque de France.\nART. 2. La moitié des fonds provenant des cautionnements à fournir par les receveurs généraux de département, en exécution de la Loi du 6 frimaire dernier, sera portée en compte courant au crédit de la Caisse d'Amortissement ; l'autre moitié sera convertie en actions de la Banque inscrites au nom de la Caisse d'Amortissement.\nART. 3. Les obligations des receveurs généraux de département qui auront été protestées sur eux, seront visées par l'administration de la Caisse d'Amortissement, et ensuite remboursées par la Banque jusqu'à concurrence tant des fonds qui y auront été versés à titre d'actions, que de ceux qui existeraient alors dans ses caisses à titre de compte courant.\nART. 4. Le recouvrement desdites obligations sera poursuivi par la Banque à son profit, avec subrogation à tous les droits de la Nation."
      },
      {
        label: "Statuts primitifs (24 pluviôse an VIII / 13 févr. 1800) — art. 1, 2, 7, 15, 25, 26",
        locator: "pp. 2–6",
        text: "Les soussignés […] Ont résolu et arrêté les articles suivants comme Statuts fondamentaux d'une Banque :\nARTICLE PREMIER. Il sera établi une Banque publique sous la dénomination de BANQUE DE FRANCE. Les fonds en seront fait par actions.\nART. 2. […] L'Établissement ne se dissoudra que par le vœu des actionnaires réunissant plus des trois quarts en somme du fonds capital.\nART. 7. L'universalité des actionnaires de la Banque de France est représentée par deux cents d'entre eux.\nART. 15. Le Conseil général élit un Comité central composé de trois de ses membres. Ce Comité est spécialement et privativement chargé de l'ensemble des opérations de la Banque.\nART. 25. Les actionnaires soussignés nomment pour Régents : Perregaux, Le Couteulx-Canteleu, Mallet (aîné), de Mautort, Perrier, Perrée, Robillard.\nART. 26. Les présents Statuts serviront d'acte d'union entre les actionnaires […] ils seront enregistrés au Tribunal de commerce de Paris."
      }
    ]
  },
  {
    id: "BF-002",
    title: "Loi du 24 germinal an XI (14 avril 1803)",
    cote: "Législation de la Banque de France, pp. 7–11 / Gallica bpt6k9600392j",
    depot: "Bulletin des lois / BnF Gallica",
    date: "14 avril 1803",
    period: "1800-1815",
    nature: "Loi (36 articles)",
    layer: "trace",
    status: "confronte",
    url: "https://gallica.bnf.fr/ark:/12148/bpt6k9600392j",
    secondaryUrl: "https://www.bourseducollectionneur.com/app/uploads/2019/10/L%C3%89GISLATION-de-la-BANQUE-de-FRANCE.pdf",
    summary:
      "Première loi sur la Banque : monopole d'émission à Paris pour 15 ans et liquidation forcée des banques concurrentes (art. 30). En échange : capital porté à 45 M, dividende plafonné à 6 %, et tout l'excédent converti en rentes 5 % consolidés (dette publique) incessibles (art. 8–9). La direction reste 100 % privée.",
    gap: "Généralement réduite à l'octroi du monopole ; on oublie la capture des profits excédentaires en rentes d'État (art. 8–9) et la suppression légale des concurrents (art. 30).",
    limits: "Ne documente pas à elle seule l'emballement des escomptes au Trésor entre 1803 et 1805.",
    excerpts: [
      {
        label: "Monopole et liquidation des concurrents — art. 1, 28, 30",
        locator: "pp. 7, 10",
        text: "ARTICLE PREMIER. L'association formée à Paris sous le nom de BANQUE DE FRANCE aura le privilège exclusif d'émettre des billets de Banque aux conditions énoncées par la présente Loi.\nART. 28. Le privilège de la Banque de France lui est accordé pour quinze années, à dater du 1er vendémiaire an XII (24 septembre 1803).\nART. 30. La Caisse d'Escompte du Commerce, le Comptoir Commercial, la Factorerie et autres associations qui ont émis des billets à Paris ne pourront, à dater de la publication de la présente, en créer de nouveaux, et seront tenus de retirer ceux qu'ils ont en circulation d'ici au 1er vendémiaire prochain."
      },
      {
        label: "Plafond du dividende et immobilisation en dette publique — art. 8 et 9",
        locator: "p. 8",
        text: "ART. 8. Le dividende annuel, à compter du 1er vendémiaire an XIII, ne pourra excéder six pour cent pour chaque action de mille francs ; il sera payé tous les six mois. Le bénéfice excédant le dividende annuel sera converti en fonds de réserve. Le fonds de réserve sera converti en cinq pour cent consolidés ; ce qui donnera lieu à un second dividende.\nART. 9. Les cinq pour cent consolidés acquis par la Banque seront inscrits en son nom, et ne pourront être revendus sans autorisation pendant la durée du privilège."
      }
    ]
  },
  {
    id: "BF-003",
    title: "Loi du 22 avril 1806 relative à la Banque de France",
    cote: "Législation de la Banque de France, pp. 13–17 / Gallica bpt6k9600392j",
    depot: "Bulletin des lois / BnF Gallica",
    date: "22 avril 1806 (promulguée le 2 mai)",
    period: "1800-1815",
    nature: "Loi impériale (22 articles)",
    layer: "trace",
    status: "confronte",
    url: "https://gallica.bnf.fr/ark:/12148/bpt6k9600392j",
    secondaryUrl: "https://elischolar.library.yale.edu/ypfs-documents2/994/",
    summary:
      "Acte de capture institutionnelle après la crise de 1805 : suppression du Comité central privé, nomination d'un Gouverneur et de 2 Sous-Gouverneurs assermentés à l'Empereur, droit de veto absolu du Gouverneur sur toute délibération et tout escompte (art. 19), 3 receveurs généraux imposés parmi les 15 régents (art. 9), discipline interne transférée au Conseil d'État sans recours (art. 21). Contrepartie : privilège prorogé jusqu'en 1843 et dividende déplafonné.",
    gap: "Euphémisée par Cretet (1806) et Villeroy de Galhau (2025) en « simple substitution » ou « renforcement d'influence », et entièrement omise par les thèses d'une Banque souveraine sur l'Empire (Guillemin, Lacroix-Riz).",
    limits: "Établit la souveraineté juridique de l'État sur la direction, pas encore la pratique effective des séances de 1806-1814.",
    excerpts: [
      {
        label: "Capture exécutive et receveurs généraux — art. 9, 10, 12, 16",
        locator: "pp. 14–15",
        text: "ART. 9. Cinq Régents, sur les quinze, et les trois Censeurs, seront pris parmi les manufacturiers, fabricants ou commerçants, actionnaires de la Banque ; trois Régents seront pris parmi les Receveurs généraux des contributions publiques.\nART. 10. La direction de toutes les affaires de la Banque, déléguée à son Comité central par la Loi du 24 germinal an XI, sera désormais exercée par un Gouverneur de la Banque de France.\nART. 12. Le Gouverneur et les deux suppléants seront nommés par Sa Majesté l'Empereur.\nART. 16. Le Gouverneur et les deux Sous-Gouverneurs prêteront, entre les mains de Sa Majesté l'Empereur, le serment de bien et fidèlement diriger les affaires de la Banque."
      },
      {
        label: "Veto absolu du Gouverneur et juridiction du Conseil d'État — art. 19 et 21",
        locator: "p. 16",
        text: "ART. 19. Nul effet ne pourra être escompté que sur la proposition du Conseil général et sur l'approbation formelle du Gouverneur. La nomination, la révocation et destitution des agents de la Banque seront exercées par lui. Il signera seul, au nom de la Banque, tous Traités et Conventions […] Le Gouverneur présidera le Conseil général de la Banque et tous les Comités ; nulle délibération ne pourra être exécutée si elle n'est revêtue de sa signature.\nART. 21. Le Conseil d'État connaîtra, sur les rapports du Ministre des Finances, des infractions aux Lois et Règlements qui régissent la Banque […] Le Conseil d'État prononcera de même définitivement, et sans recours, entre la Banque et les membres de son Conseil général, ses Agents ou Employés, toute condamnation civile […] et même soit la destitution, soit la cessation de fonctions."
      }
    ]
  },
  {
    id: "BF-004",
    title: "Décret impérial du 16 janvier 1808 arrêtant définitivement les statuts",
    cote: "Législation de la Banque de France, pp. 18–25 / Légifrance JORFTEXT000000882271",
    depot: "Bulletin des lois / Légifrance",
    date: "16 janvier 1808",
    period: "1800-1815",
    nature: "Décret impérial (63 articles)",
    layer: "trace",
    status: "confronte",
    url: "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000000882271",
    summary:
      "Consolide la tutelle gouvernementale (comptoirs, dérogations de taux, immobilier, compte semestriel au Gouvernement), légalise les avances sur effets publics à échéance fixe (art. 16), immobilise les actions dans les majorats nobles (art. 5–7), garantit un plancher de dividende à 6 % sur les réserves (art. 21) et laisse aux 3 Censeurs un veto unanime sur l'émission de billets (art. 38).",
    gap: "Montre l'architecture exacte du compromis impérial : contrôle gouvernemental généralisé + sécurité patrimoniale absolue pour les actionnaires.",
    limits: "Statuts restés presque inchangés jusqu'en 1936 : leur stabilité formelle ne doit pas masquer le basculement du rapport de force réel au XXe siècle.",
    excerpts: [
      {
        label: "Majorats, avances sur effets publics et plancher de dividende — art. 5, 16, 21, 22, 38",
        locator: "pp. 18, 20, 22",
        text: "ART. 5. Les actions de la Banque pourront faire partie des biens formant la dotation d'un titre héréditaire, qui serait érigé par Sa Majesté.\nART. 16. La Banque peut faire des avances sur les Effets publics qui lui sont remis en recouvrement, lorsque leurs échéances sont déterminées.\nART. 21. En cas d'insuffisance des bénéfices pour ouvrir un dividende dans la proportion de six pour cent sur le capital de mille francs, il est pourvu en prenant sur les fonds de réserve.\nART. 22. Au commencement de chaque semestre, la Banque rend compte au Gouvernement du résultat des opérations du semestre précédent, ainsi que du règlement du dividende.\nART. 38. Toute délibération ayant pour objet la création ou l'émission des billets de Banque doit être approuvée par les Censeurs. Le refus unanime des Censeurs suspend l'effet."
      }
    ]
  },
  {
    id: "BF-017",
    title: "Procès-verbal du Conseil général — séances des 21 et 24 septembre 1805",
    cote: "1069201116 AR 2, Registre 3, f° 276–279 (PVCG18050924.pdf)",
    depot: "Archives historiques de la Banque de France (en ligne)",
    date: "21–24 septembre 1805",
    period: "1800-1815",
    nature: "Archive manuscrite numérisée (5 pages, sans OCR, lue visuellement)",
    layer: "trace",
    status: "confronte",
    url: "https://archives-historiques.banque-france.fr/data/files/bdf.diffusion/images/PVCG/1800-1849/1069201116%20AR%202/Registre%203/PVCG18050924.pdf",
    secondaryUrl: "https://archives-historiques.banque-france.fr/archive/recherche/procesverbaux/n:94",
    summary:
      "Pièce maîtresse de la crise de 1805 : complément du crédit de 12 M au Trésor le 21 sept., lettre du président Perregaux à Napoléon du 23 sept. avouant ~1,2 M F d'encaisse et « l'empressement » à escompter les obligations du Trésor, rationnement des espèces dès le 24 sept. et demande de défense confidentielle d'enregistrer les protêts.",
    gap: "Réfute la thèse d'une dictature de la Banque sur l'Empire par le refus d'avances (Lacroix-Riz) et corrige la date courante du rationnement (24 sept., non seulement 6 oct.).",
    limits: "Portail derrière anti-bot (ouvrable dans un navigateur) ; 3 séances lues sur 141 recensées entre juil. 1805 et mai 1806.",
    excerpts: [
      {
        label: "Séance du 21 sept. 1805 — complément de crédit au Trésor",
        locator: "Reg. 3, f° 276 (p. 1)",
        text: "Le Conseil admet à l'Escompte un bordereau de F. 477,000 — présenté par le Ministre du Trésor Public ce qui complettera le crédit de douze millions accordé par les arrêtés de la Régence."
      },
      {
        label: "Lettre de Perregaux à l'Empereur du 23 sept. 1805 (1er vend. an 14)",
        locator: "Reg. 3, f° 278–279 (pp. 3–4)",
        text: "L'Empressement que la Banque met toujours à escompter les obligations qui lui sont présentées par les principaux agents du Trésor et par le Trésor lui-même. […] Voilà, Sire, pourquoi avec un excédent de plus de Cinquante millions en valeurs de toute solidité, nous n'avons en ce moment qu'environ Douze cent mille francs en numéraire."
      },
      {
        label: "Séance extraordinaire du 24 sept. 1805 — rationnement et protêts",
        locator: "Reg. 3, f° 276–277 (pp. 1–2)",
        text: "Art. 1er : Les deux Caisses de Dépense ne payeront en espèces que les appoints audessous de cinq cents francs. Art. 3 : Il ne sera payé qu'un Billet à chacune des parties prenantes […] [Demande aux ministres d'une] défense confidentielle à tous les agents de l'administration des Domaines à Paris et aux environs d'enregistrer les protêts faute de payement lorsque le Débiteur aura offert par la réponse de payer en billets de Banque."
      }
    ]
  },
  {
    id: "BF-018",
    title: "Procès-verbaux du Conseil général — séances des 25 et 29 janvier 1806",
    cote: "1069201116 AR 2, Registre 4, f° 16–20 (PVCG18060125.pdf & PVCG18060129.pdf)",
    depot: "Archives historiques de la Banque de France (en ligne)",
    date: "25 & 29 janvier 1806",
    period: "1800-1815",
    nature: "Archive manuscrite numérisée (lue visuellement)",
    layer: "trace",
    status: "lu",
    url: "https://archives-historiques.banque-france.fr/data/files/bdf.diffusion/images/PVCG/1800-1849/1069201116%20AR%202/Registre%204/PVCG18060125.pdf",
    secondaryUrl: "https://archives-historiques.banque-france.fr/data/files/bdf.diffusion/images/PVCG/1800-1849/1069201116%20AR%202/Registre%204/PVCG18060129.pdf",
    summary:
      "Le 25 janvier 1806, la Régence vote de ne pas envoyer de lettre justificative à l'Empereur et abroge tous les arrêtés d'exception (24, 25, 26, 30 sept. et 7–8 nov. 1805 sur les bulletins distribués par les 12 mairies). Le 29 janvier — deux jours après le renvoi de Barbé-Marbois — Médard Desprez siège encore au Comité d'escompte.",
    limits: "Ne couvre pas encore les séances décisives des 12–14 mars et 23 avril – 13 mai 1806 (recensées, à lire visuellement).",
    excerpts: [
      {
        label: "Séance du 25 janv. 1806 — récapitulatif des arrêtés d'exception abrogés",
        locator: "Reg. 4, f° 16–18",
        text: "Sont rapportés : les arrêtés des 2, 3, 4 et 8 vendémiaire an 14 (24, 25, 26 et 30 sept. 1805) sur les remboursements, dividendes, comptes courants et escomptes ; les arrêtés des 16 et 17 brumaire (7 et 8 nov. 1805) organisant la distribution des bulletins de remboursement par les maires des 12 arrondissements de Paris ; et l'ordre de faire venir de la monnaie de cuivre dans un rayon de 60 lieues (à 6–8 % de perte de port)."
      }
    ]
  },
  {
    id: "BF-019",
    title: "Compte rendu du gouverneur Jaubert à l'Assemblée générale du 19 janvier 1809",
    cote: "Recueil Goldsmith, t. III, pp. 536–545 (e-rara 9243022.pdf)",
    depot: "ETH-Bibliothek e-rara (reproduit du Moniteur)",
    date: "19 janvier 1809 (exercices 2e sem. 1807 et 1808)",
    period: "1800-1815",
    nature: "Source primaire imprimée (contrôle de la série chiffrée)",
    layer: "trace",
    status: "confronte",
    url: "https://www.e-rara.ch/download/pdf/9243022.pdf",
    summary:
      "Contrôle primaire direct sur 1807-1808 : confirme au franc près Courtois sur les escomptes Paris 1808 (557,49 M F), le bénéfice net (5,40 M F) et les dividendes (43 F ; 38/35 F), révèle 1,125 M de rentes 5 % en portefeuille, et corrige la colonne capital (45 000 actions fin 1807, 62 480 puis 73 449 en 1808, non 90 000).",
    gap: "Montre que le tableau rétrospectif de Courtois indique le plafond statutaire (90 M) plutôt que le capital réellement émis et rémunéré.",
    limits: "Ne couvre que 2e sem. 1807 et 1808 ; les 14 autres exercices restent à contrôler sur Gallica (cb327033321).",
    excerpts: [
      {
        label: "Données contrôlées pour 1808",
        locator: "pp. 538–541",
        text: "Escomptes sur Paris 1808 : 247 129 096,59 F (1er sem.) + 310 365 558,75 F (2e sem.) = 557 494 655,34 F. Actions participant au dividende : 62 480 (1er sem., div. 38 F) puis 73 449 (2e sem., div. 35 F). Bénéfice net annuel : 5 403 951,26 F. Rentes 5 % consolidés détenues : 1 125 531 F de rente annuelle au 22 sept. 1808 (~22,5 M nominal)."
      }
    ]
  },
  {
    id: "BF-020",
    title: "Alphonse Courtois, Histoire des banques en France (2e éd., Annexes L et M)",
    cote: "pp. 336 et 344–345 (planches scannées lues visuellement)",
    depot: "Internet Archive (histoiredesbanqu00couruoft)",
    date: "1881",
    period: "1800-1815",
    nature: "Compilation statistique historique (seconde main vérifiée sur planches)",
    layer: "interpretation",
    status: "lu",
    url: "https://archive.org/details/histoiredesbanqu00couruoft",
    summary:
      "Fournit la série continue complète des 16 exercices (An VIII – 1815) : escomptes, avances au Trésor, encaisse min/max, portefeuille, circulation, dividendes et taux d'escompte. Comporte un avertissement méthodologique décisif sur la confusion des escomptes gouvernementaux avant 1820.",
    limits: "Statut secondaire_a_verifier tant que chaque exercice n'est pas contrôlé sur les comptes rendus Gallica et les Situations générales quotidiennes (1245200215).",
    excerpts: [
      {
        label: "Avertissement méthodologique de Courtois sur l'indicateur",
        locator: "Annexe M, p. 345",
        text: "Quant aux années 1819 et antérieures, nous n'avons pas pu faire le départ des escomptes gouvernementaux (bons du Trésor ou autres effets) de ceux au commerce."
      }
    ]
  },
  {
    id: "BF-021",
    title: "Situations générales quotidiennes de la Banque de France",
    cote: "1245200215 AR 4 à 469 (et 1245201211 AR 29–30)",
    depot: "Archives historiques de la Banque de France (SPAHI, 9 rue Driant)",
    date: "1800 et suiv.",
    period: "1800-1815",
    nature: "Registres comptables quotidiens internes (salle de lecture)",
    layer: "trace",
    status: "localise",
    url: "https://www.bis.org/2026-07/ifcb66_23_0.pdf",
    secondaryUrl: "https://archives-historiques.banque-france.fr/n/modalites-de-consultation-en-salle-de-lecture/n:87",
    summary:
      "Découverte archivistique majeure (repérée via Plüss 2025 / Bignon & Plüss 2026) : les bilans quotidiens internes permettent de dépasser l'agrégation des comptes publiés avant 1820 et confirment les rachats secrets d'actions propres (1807-1834).",
    limits: "Non numérisé : consultation sur rendez-vous en salle de lecture à la Banque de France.",
    excerpts: []
  },
  {
    id: "BF-005",
    title: "Assemblées générales des actionnaires : comptes rendus annuels (1800-1945)",
    cote: "BnF / Gallica ark:/12148/cb327033321/date",
    depot: "Bibliothèque nationale de France (Gallica)",
    date: "1800–1945 (133 années numérisées)",
    period: "transversal",
    nature: "Source sérielle primaire imprimée",
    layer: "trace",
    status: "localise",
    url: "https://gallica.bnf.fr/ark:/12148/cb327033321/date",
    summary:
      "Collection quasi intégrale des comptes rendus annuels présentés par la Régence puis les gouverneurs (Perregaux, Crétet, Jaubert, Laffitte, Robineau, Moreau, Moret) et rapports des censeurs.",
    limits: "Gallica bloque les scripts automatisés (Cloudflare) : à ouvrir dans un navigateur pour contrôler les 14 exercices non couverts par e-rara.",
    excerpts: []
  },
  {
    id: "BF-015",
    title: "Discours de François Villeroy de Galhau — Colloque « Une masse de granit »",
    cote: "Colloque_historique_FR.pdf (8 pages)",
    depot: "Banque de France (PDF officiel)",
    date: "20 mars 2025",
    period: "transversal",
    nature: "Discours commémoratif (225e anniversaire)",
    layer: "memoire",
    status: "confronte",
    url: "https://www.banque-france.fr/system/files/2025-03/Colloque_historique_FR.pdf",
    summary:
      "Spécimen parfait de la mémoire institutionnelle contemporaine : attribue la conception de 1800 à Bonaparte, passe sous silence la crise de 1805, euphémise la capture de 1806 (« l'influence se renforce ») et projette « toujours un Gouverneur » sur 225 ans.",
    gap: "Quatre écarts documentés point par point face aux textes de 1800, 1803, 1806 et 1808.",
    limits: "À traiter comme un objet d'étude sur la mémoire officielle, jamais comme source historique.",
    excerpts: [
      {
        label: "Ouverture et gouvernance sur 225 ans",
        locator: "pp. 1–2",
        text: "L'année 2025 marque le 225e anniversaire de la Banque de France, conçue par Napoléon Bonaparte comme une « masse de granit » […] À partir de 1806, l'influence de l'État sur la Banque se renforce […] Bref, en 225 ans […] nous n'avons changé ni de « gouvernement » – toujours un Gouverneur (je suis le 31e) et deux sous-gouverneurs […] –, ni surtout de missions : la stabilité de la monnaie et des prix, et le bon financement de l'économie."
      }
    ]
  },
  {
    id: "BF-016",
    title: "Discours d'installation du premier gouverneur Emmanuel Crétet",
    cote: "Yale YPFS article=1994",
    depot: "Yale Program on Financial Stability",
    date: "13 mai 1806",
    period: "1800-1815",
    nature: "Discours officiel devant la Régence",
    layer: "memoire",
    status: "confronte",
    url: "https://elischolar.library.yale.edu/cgi/viewcontent.cgi?article=1994&context=ypfs-documents2",
    summary:
      "Le premier gouverneur nommé par Napoléon (conseiller d'État) rassure les actionnaires dont on vient de doubler le capital en affirmant que la loi du 22 avril 1806 « ne change rien aux institutions fondamentales ».",
    gap: "Contredit frontalement par les art. 9, 10, 16, 19 et 21 de la loi qu'il vient précisément d'installer.",
    limits: "Rhétorique politique de transition : montre comment la capture est immédiatement habillée en continuité.",
    excerpts: [
      {
        label: "L'euphémisation originelle",
        locator: "pp. 2–3",
        text: "À cette circonstance près, la loi ne change rien aux institutions fondamentales de la Banque. […] l'innovation introduite dans l'administration de la Banque se réduit à une substitution du Gouverneur et des deux Sous-Gouverneurs au Comité central…"
      }
    ]
  },
  {
    id: "BF-022",
    title: "Henri Guillemin, Napoléon tel quel (chap. V) + conférence RTS",
    cote: "Éditions de Trévise, 1969, p. 86 (rééd. Utovie 2005)",
    depot: "Extraits vérifiés / Archive RTS",
    date: "1969",
    period: "1800-1815",
    nature: "Essai historiographique à charge",
    layer: "interpretation",
    status: "confronte",
    url: "https://justitia-veritas.be/france-histoire-napoleon-en-france/",
    secondaryUrl: "https://www.youtube.com/watch?v=0kPuO4e6m-w",
    summary:
      "Démonte efficacement la fable officielle de 1800 (entreprise privée, enseigne « Banque de France », apport des cautionnements publics), mais décalage chronologique (« 6 février »), « bénéfices sans précédent » non rapportés à la rente 5 %, et silence sur 1803, 1805 et la capture de 1806.",
    gap: "Juste sur l'Acte I (février 1800), aveugle à l'Acte III (avril 1806) et au rendement comparé du marché.",
    limits: "Seuls les extraits p. 86 et la conférence RTS ont été lus : vérifier l'intégralité du chap. V (pp. 85–92) et la source originale de la citation de Perregaux.",
    excerpts: [
      {
        label: "La charge sur l'enseigne et les profits",
        locator: "Napoléon tel quel, p. 86",
        text: "Or il s'agissait d'une maison privée, pareille aux autres, mais dotée, par sa grâce, d'une enseigne frauduleuse ; il s'agissait d'une association d'affairistes qui, sous la banderole dont l'ornait un gouvernement suscité en secret par eux-mêmes, allaient pouvoir se procurer ainsi des bénéfices sans précédent."
      }
    ]
  },
  {
    id: "BF-023",
    title: "Annie Lacroix-Riz, « Léon Blum haïssait-il la finance ? » & Cause commune",
    cote: "historiographie.info/partie2finance.pdf (p. 8) ; Cause commune, 28 févr. 2018",
    depot: "Site officiel de l'auteure / Revue Cause commune",
    date: "2012–2018",
    period: "transversal",
    nature: "Article d'historienne (texte signé, lu directement)",
    layer: "interpretation",
    status: "confronte",
    url: "https://www.historiographie.info/partie2finance.pdf",
    secondaryUrl: "https://www.causecommune-larevue.fr/le_grand_capital_de_l_entre_deux_guerres_a_l_occupation",
    summary:
      "Sur la période napoléonienne : double erreur caractérisée — date fausse (« fondateur en 1802 » répétée à l'écrit et à l'oral) et contresens total affirmant que la Banque exerçait « une dictature stricto sensu » sur le gouvernement impérial par le refus de ses avances.",
    gap: "Réfuté sur 1800-1815 par la loi de 1806, le PV du 24 sept. 1805 et les 343 M d'avances en 1813. Ne préjuge pas de son dossier sur 1924-1936 (en cours d'instruction au Pôle 2).",
    limits: "Confrontation bornée à ses affirmations sur 1800-1815 ; le bordereau de ses notes sur 1924-1936 fait l'objet d'un chantier séparé.",
    excerpts: [
      {
        label: "La thèse de la « dictature » depuis « 1802 »",
        locator: "partie2finance.pdf, p. 8",
        text: "La république française vivait, comme la monarchie ou l'Empire, sous la dictature stricto sensu du « gouvernement de la Banque de France ». Sans les « avances au Trésor » par lui consenties, aucun gouvernement ne pouvait subsister depuis que Bonaparte, fondateur en 1802 de ce club des financiers de son putsch du 18 brumaire (9 novembre 1799), l'avait érigé en tuteur de l'État."
      }
    ]
  },
  {
    id: "BF-010",
    title: "Gabriel Ramon, Histoire de la Banque de France d'après les sources originales",
    cote: "Paris, Grasset, 1929, 503 p. / Gallica bpt6k10021998",
    depot: "BnF Gallica",
    date: "1929",
    period: "transversal",
    nature: "Histoire institutionnelle autorisée (mine de cotes et objet d'étude)",
    layer: "memoire",
    status: "localise",
    url: "https://gallica.bnf.fr/ark:/12148/bpt6k10021998",
    summary:
      "Écrite de l'intérieur (secrétaire général adjoint de la Banque) avec accès privilégié aux archives. Citer uniquement pour remonter aux pièces originales ou tester son propre récit.",
    limits: "Lecture directe des chapitres sur 1800-1815 à poursuivre sur Gallica.",
    excerpts: []
  },
  {
    id: "BF-008",
    title: "Mollien, Mémoires d'un ministre du Trésor public (1780-1815)",
    cote: "Éd. Ch. Gomel, 1898, t. 1 / Gallica bpt6k39650z",
    depot: "BnF Gallica",
    date: "1898",
    period: "1800-1815",
    nature: "Mémoires d'acteur (ministre du Trésor 1806-1814)",
    layer: "trace",
    status: "localise",
    url: "https://gallica.bnf.fr/ark:/12148/bpt6k39650z",
    summary:
      "Point de vue direct du ministère du Trésor sur les Négociants réunis, la crise de 1805-1806, la réforme d'avril 1806 et la création de la Caisse de service.",
    limits: "Mémoires rédigés a posteriori par un protagoniste hostile aux munitionnaires et à Barbé-Marbois : source partisane à croiser avec les PV.",
    excerpts: []
  }
]

export const BANQUE_DE_FRANCE_INQUIRY: InquiryMeta = {
  slug: "banque-de-france",
  title: "Le pouvoir de la Banque de France",
  subtitle: "Pôle 1 : Consulat et Premier Empire (1800–1815) — avant confrontation avec 1924–1936",
  periodLabel: "1800–1815",
  updatedAt: "1er décembre 2026",
  question:
    "Entre 1800 et 1815, la Banque de France a-t-elle dicté ses conditions à l'État, ou l'État impérial l'a-t-il mise sous tutelle — et qu'y ont gagné ou perdu ses actionnaires ?",
  indicator:
    "Part des avances au Trésor et du papier public face aux escomptes commerciaux + refus datés (ou conditions hors marché) + rendement net des actionnaires comparé à la rente 5 %.",
  decidabilityRule:
    "Un pouvoir ne se lit pas dans un organigramme : il se prouve par un refus daté ayant produit un effet politique, ou par une avance consentie à des conditions que le marché n'aurait pas accordées.",
  thesisOfficial:
    "Mémoire institutionnelle (Villeroy de Galhau 2025, Sénat 1993) : Napoléon a conçu et créé la Banque de France le 18 janvier 1800 comme une « masse de granit », puis renforcé l'influence de l'État en 1806 dans une continuité de gouvernance sur 225 ans.",
  thesisCounter:
    "Contre-récits radicaux (Guillemin 1969, Lacroix-Riz 2018) : cadeau de Bonaparte aux banquiers de Brumaire, la Banque est restée un club privé qui aurait tiré des profits sans précédent et exercé une « dictature » sur le gouvernement impérial par le refus de ses avances.",
  verdictPoints: [
    {
      id: "v1",
      title: "1. Ni fondation napoléonienne, ni souveraineté bancaire : une capture en trois actes",
      statement:
        "L'arrêté du 18 janvier 1800 ne crée pas la Banque ; les statuts du 13 février sont un contrat privé de banquiers. Mais dès 1803 l'État capture les réserves en rentes publiques, et en avril 1806 il confisque la direction exécutive.",
      detail:
        "Suppression du Comité central élu (art. 10), gouverneur nommé et assermenté à l'Empereur doté d'un droit de veto absolu sur l'escompte et toute délibération (art. 19), 3 receveurs généraux imposés au Conseil (art. 9), discipline interne au Conseil d'État sans recours (art. 21).",
      sourceIds: ["BF-001", "BF-002", "BF-003", "BF-004"]
    },
    {
      id: "v2",
      title: "2. Le sens de la contrainte sous l'Empire : État → Banque",
      statement:
        "Loin d'opposer un veto à l'Empereur, la Banque a failli sombrer deux fois (1805 et 1814) sous le poids du papier public et des avances au Trésor.",
      detail:
        "Le 23 septembre 1805, Perregaux avoue ~1,2 M F d'encaisse en invoquant « l'empressement » de la Banque à escompter les obligations du Trésor (6 % contre 12–18 % sur le marché). Après la tutelle de 1806, les avances au Trésor explosent en 1811–1814 jusqu'à 343,3 M F (1813) et 317 % des escomptes commerciaux (1814).",
      sourceIds: ["BF-017", "BF-018", "BF-020"]
    },
    {
      id: "v3",
      title: "3. Pour les actionnaires : un pacte rentier dissymétrique (et Napoléon au 3e rang)",
      statement:
        "Le rendement unitaire baisse après 1803–1806 (de 9–11,4 % vers 6,0–8,2 %) par plafonnement puis dilution à 90 M, mais l'actionnaire fondateur récupère 1 235 F de dividendes métalliques en 15,5 ans (~8 %/an) avec un plancher garanti à 6 % même en 1814.",
      detail:
        "Fin 1808, les dirigeants ne détiennent plus que ~6,7 % du capital, tandis que Napoléon (1 000 actions) et son beau-frère Clary (1 170) sont 3e et 2e actionnaires individuels. Pour les régents banquiers, la vraie rente est l'accès au réescompte à 4–5 % et le Comité d'escompte.",
      sourceIds: ["BF-003", "BF-004", "BF-019", "BF-020"]
    },
    {
      id: "v4",
      title: "4. Les trois grands récits échouent chacun sur une pièce différente",
      statement:
        "La mémoire officielle efface l'initiative privée de 1800 et la crise de 1805 ; Guillemin voit juste sur février 1800 mais s'arrête avant la capture de 1806 ; Lacroix-Riz se trompe de date (« 1802 ») et projette à tort le « mur d'argent » de 1924–1936 sur l'Empire.",
      detail:
        "Cette asymétrie justifie la suite de l'enquête : c'est sur 1924–1936 (Pôle 2, en cours) que le rapport de force s'inverse potentiellement et que le dossier d'archives de Lacroix-Riz doit être testé sans a priori.",
      sourceIds: ["BF-015", "BF-016", "BF-022", "BF-023"]
    }
  ],
  doubts: [
    {
      id: "d1",
      title: "Séparation imparfaite entre papier privé et papier public avant 1820",
      explanation:
        "Courtois (1881, p. 345) avertit que les comptes rendus publiés avant 1820 ne permettent pas d'isoler tous les effets gouvernementaux logés dans le portefeuille « commercial ». Nos ratios Avances/Escomptes sont donc des planchers.",
      nextStep:
        "Consulter en salle de lecture (SPAHI, 9 rue Driant) les Situations générales quotidiennes (1245200215 AR 4 à 469).",
      sourceIds: ["BF-020", "BF-021"]
    },
    {
      id: "d2",
      title: "14 exercices sur 16 encore au statut « secondaire à vérifier »",
      explanation:
        "Seuls le 2e semestre 1807 et l'année 1808 ont été contrôlés directement sur un compte rendu imprimé original (e-rara 1809). Gallica bloquant les requêtes automatisées, les autres exercices reposent sur les planches de Courtois 1881.",
      nextStep:
        "Ouvrir la série cb327033321 sur Gallica dans un navigateur pour passer les exercices 1800–1806 et 1809–1815 au statut primaire_lu.",
      sourceIds: ["BF-005", "BF-019", "BF-020"]
    },
    {
      id: "d3",
      title: "138 séances de 1805–1806 encore non lues (images manuscrites sans OCR)",
      explanation:
        "Trois PV décisifs ont été lus visuellement (24 sept. 1805, 25 et 29 janv. 1806), mais les séances de mars–mai 1806 (réaction des régents à la loi de 1806) et les 15 séances du Comité des livres et portefeuilles restent à dépouiller à l'œil.",
      nextStep:
        "Lire PVCG18060312–14, PVCG18060423, PVCG18060513 et les séances d'oct. 1805 – janv. 1806 du Comité des livres et portefeuilles (1069200104 AR 1).",
      sourceIds: ["BF-017", "BF-018"]
    },
    {
      id: "d4",
      title: "Vérification complète de Guillemin (chap. V) et origine de la citation Perregaux",
      explanation:
        "Pour respecter l'équité méthodologique, l'absence de mention de 1806 chez Guillemin n'est constatée que sur les extraits p. 86 et la conférence RTS, pas sur le volume papier intégral ; la source première de la citation de Perregaux reste à localiser.",
      nextStep:
        "Vérifier Napoléon tel quel (pp. 85–92) en bibliothèque et recouper avec Ramon 1929 (Gallica bpt6k10021998).",
      sourceIds: ["BF-022", "BF-010"]
    }
  ],
  milestones: [
    {
      id: "m1",
      date: "18 janv. 1800",
      title: "Arrêté du 28 nivôse an VIII",
      legalNature: "Arrêté des Consuls (5 articles)",
      createsBank: "Non — verse les fonds de la Caisse d'Amortissement",
      governance: "Aucune clause de gouvernance",
      stateLink: "Cautionnements des receveurs généraux (moitié compte courant, moitié actions) contre remboursement des obligations protestées",
      verdictTag: "Apport public / contrat",
      sourceId: "BF-001"
    },
    {
      id: "m2",
      date: "13 févr. 1800",
      title: "Statuts primitifs (24 pluviôse an VIII)",
      legalNature: "Contrat privé, Tribunal de commerce (26 art.)",
      createsBank: "Oui — « Il sera établi une Banque publique… par actions »",
      governance: "100 % privée : 200 actionnaires, 15 régents, Comité central de 3 régents, 0 État",
      stateLink: "Aucun monopole ; comptes courants ouverts aux établissements publics",
      verdictTag: "Société privée",
      sourceId: "BF-001"
    },
    {
      id: "m3",
      date: "14 avril 1803",
      title: "Loi du 24 germinal an XI",
      legalNature: "Première loi (36 articles)",
      createsBank: "Non — « L'association formée à Paris… »",
      governance: "Toujours 100 % privée (Comité central) + quota 7 régents commerçants",
      stateLink: "Monopole Paris 15 ans + liquidation des concurrents (art. 30) contre dividende plafonné à 6 % et surplus bloqué en rentes 5 % (art. 8–9)",
      verdictTag: "Troc monopole / dette",
      sourceId: "BF-002"
    },
    {
      id: "m4",
      date: "22 avril 1806",
      title: "Loi du 22 avril 1806",
      legalNature: "Loi impériale (22 articles)",
      createsBank: "Non — proroge le privilège jusqu'en 1843",
      governance: "Capture par l'État : Gouverneur + 2 SG nommés et assermentés, veto absolu (art. 19), 3 receveurs généraux régents (art. 9), Conseil d'État sans recours (art. 21)",
      stateLink: "Capital doublé à 90 M, dividende déplafonné (6 % + 2/3), Comité des relations avec le Trésor public (art. 18)",
      verdictTag: "Capture exécutive",
      sourceId: "BF-003"
    },
    {
      id: "m5",
      date: "16 janv. 1808",
      title: "Décret impérial du 16 janvier 1808",
      legalNature: "Règlement d'administration publique (63 articles)",
      createsBank: "Arrête définitivement les statuts jusqu'en 1936",
      governance: "Tutelle gouvernementale générale ; seul contre-pouvoir : veto unanime des 3 Censeurs sur l'émission de billets (art. 38)",
      stateLink: "Avances sur effets publics légalisées (art. 16), majorats nobles en actions (art. 5–7), plancher dividende 6 % garanti sur réserves (art. 21)",
      verdictTag: "Pacte rentier consolidé",
      sourceId: "BF-004"
    }
  ],
  claims: [
    {
      id: "c1",
      targetGroup: "memoire",
      author: "François Villeroy de Galhau",
      work: "Discours « Gouverner la Banque de France », colloque Une masse de granit",
      workDate: "20 mars 2025",
      locator: "p. 1",
      layer: "memoire",
      quote: "« La Banque de France, conçue par Napoléon Bonaparte comme une “masse de granit”… » (et rapport Sénat 1993 : « créée le 28 nivôse an VIII par Napoléon Bonaparte »)",
      verdict: "tronque",
      verdictLabel: "Attribution rétroactive",
      analysis:
        "L'arrêté du 28 nivôse an VIII (5 articles) ne crée aucune banque : il y dépose les cautionnements des receveurs généraux. L'acte de naissance juridique est le contrat privé du 24 pluviôse an VIII (13 févr. 1800) signé par sept banquiers et enregistré au Tribunal de commerce.",
      sourceIds: ["BF-001", "BF-015"]
    },
    {
      id: "c2",
      targetGroup: "memoire",
      author: "François Villeroy de Galhau & Emmanuel Crétet",
      work: "Discours du 20 mars 2025 / Discours d'installation du 13 mai 1806",
      workDate: "2025 / 1806",
      locator: "p. 1 / pp. 2–3",
      layer: "memoire",
      quote: "« À partir de 1806, l'influence de l'État sur la Banque se renforce » (2025) ; « la loi ne change rien aux institutions fondamentales […] une simple substitution » (Crétet, 1806)",
      verdict: "refute",
      verdictLabel: "Euphémisation de la rupture",
      analysis:
        "Avant 1806, l'État n'avait aucun siège exécutif. La loi du 22 avril 1806 supprime le Comité central élu (art. 10), impose un Gouverneur assermenté à l'Empereur doté d'un droit de veto absolu sur tout escompte et toute délibération (art. 19), impose 3 receveurs généraux régents (art. 9) et transfère la discipline au Conseil d'État sans recours (art. 21).",
      sourceIds: ["BF-003", "BF-015", "BF-016"]
    },
    {
      id: "c3",
      targetGroup: "memoire",
      author: "François Villeroy de Galhau",
      work: "Colloque « Une masse de granit »",
      workDate: "20 mars 2025",
      locator: "p. 2",
      layer: "memoire",
      quote: "« En 225 ans […] nous n'avons changé ni de “gouvernement” – toujours un Gouverneur (je suis le 31e) et deux sous-gouverneurs –, ni surtout de missions : la stabilité de la monnaie et des prix… »",
      verdict: "erreur_factuelle",
      verdictLabel: "Anachronisme institutionnel",
      analysis:
        "De 1800 à avril 1806, il n'existe ni Gouverneur ni Sous-Gouverneurs (création de la loi du 22 avril 1806, après une crise de 1805 entièrement omise par le discours). La Banque de 1800 est une société d'escompte privée en concurrence, sans mandat de « stabilité des prix ».",
      sourceIds: ["BF-001", "BF-003", "BF-015", "BF-017"]
    },
    {
      id: "c4",
      targetGroup: "guillemin",
      author: "Henri Guillemin",
      work: "Napoléon tel quel (chap. V) & conférence RTS",
      workDate: "1969",
      locator: "p. 86",
      layer: "interpretation",
      quote: "« Il s'agissait d'une maison privée, pareille aux autres, mais dotée, par sa grâce, d'une enseigne frauduleuse [Banque de France] » […] « appel occulte à l'État pour obtenir son argent »",
      verdict: "confirme",
      verdictLabel: "Confirmé sur février 1800",
      analysis:
        "Exact pour l'acte de naissance : les Statuts du 13 février 1800 fondent une société privée sans représentant de l'État sous le nom « Banque de France », et l'arrêté du 18 janvier y apporte les cautionnements des receveurs généraux (5 000 des 7 590 premières actions). En revanche, la Caisse d'amortissement revend ses actions avec bénéfice dès 1802 et le statut privé est aboli dès 1806.",
      sourceIds: ["BF-001", "BF-022"]
    },
    {
      id: "c5",
      targetGroup: "guillemin",
      author: "Henri Guillemin",
      work: "Napoléon tel quel & conférence RTS",
      workDate: "1969",
      locator: "p. 86",
      layer: "interpretation",
      quote: "« Le 6 février 1800 a lieu […] une réunion des principaux financiers […] allaient pouvoir se procurer ainsi des bénéfices sans précédent. »",
      verdict: "tronque",
      verdictLabel: "Date décalée + profits exagérés",
      analysis:
        "La lettre des banquiers à Gaudin date du 6 janvier (non 6 février) et l'arrêté du 18 janvier. Quant aux profits, le dividende moyen 1800–1815 est de ~7,97 %/an (et baisse à 6,0–8,2 % après 1803), alors que la rente 5 % rapportait 9–12 % en 1800–1801 ; il fallut 2 ans et demi pour placer les 30 000 actions. Surtout, s'arrêter à 1800 efface la capture de 1806 et la crise de 1805.",
      sourceIds: ["BF-002", "BF-003", "BF-020", "BF-022"]
    },
    {
      id: "c6",
      targetGroup: "lacroix_riz",
      author: "Annie Lacroix-Riz",
      work: "Léon Blum haïssait-il la finance ? / Cause commune / Entretien vidéo",
      workDate: "2012–2018",
      locator: "PDF p. 8 & article 28 févr. 2018",
      layer: "interpretation",
      quote: "« … depuis que Bonaparte, fondateur en 1802 de ce club des financiers de son putsch du 18 brumaire (9 novembre 1799)… »",
      verdict: "erreur_factuelle",
      verdictLabel: "Erreur de date répétée",
      analysis:
        "Erreur factuelle répétée au moins trois fois (deux textes publiés + entretien filmé) : la Banque est constituée en janvier-février 1800 (28 nivôse et 24 pluviôse an VIII) et reçoit son monopole en avril 1803 (24 germinal an XI). Aucun acte fondateur ne date de 1802.",
      sourceIds: ["BF-001", "BF-002", "BF-023"]
    },
    {
      id: "c7",
      targetGroup: "lacroix_riz",
      author: "Annie Lacroix-Riz",
      work: "Léon Blum haïssait-il la finance ? & Cause commune",
      workDate: "2012–2018",
      locator: "PDF p. 8",
      layer: "interpretation",
      quote: "« La république française vivait, comme la monarchie ou l'Empire, sous la dictature stricto sensu du “gouvernement de la Banque de France”. Sans les “avances au Trésor” par lui consenties, aucun gouvernement ne pouvait subsister… »",
      verdict: "refute",
      verdictLabel: "Contresens sur l'Empire",
      analysis:
        "Directement réfuté pour 1800–1815 : (1) la loi du 22 avril 1806 soumet la Banque au Gouverneur impérial (veto art. 19) et au Conseil d'État (art. 21) ; (2) le PV manuscrit du 24 sept. 1805 montre la Banque vidée à ~1,2 M F d'encaisse par son « empressement » à escompter le Trésor ; (3) en 1811–1814, les avances au Trésor explosent jusqu'à 343,3 M F et 317 % des escomptes commerciaux. Projection rétroactive de 1924–1936 sur l'Empire.",
      sourceIds: ["BF-003", "BF-017", "BF-020", "BF-023"]
    }
  ],
  annualSeries: [
    {
      exercise: "An VIII (2e s.)",
      yearLabel: "1800",
      capitalNominalM: 7.6,
      capitalNote: "7 590 actions rémunérées (dont 5 000 Caisse d'amortissement)",
      commercialDiscountsM: 111.8,
      treasuryAdvancesM: 22.6,
      ratioPct: 20.2,
      specieMinM: 6,
      specieMaxM: 11,
      notesMaxM: 23,
      dividendF: 50,
      dividendAnnualizedPct: 10.0,
      shareHighF: 1450,
      grade: "secondaire_a_verifier",
      regime: "Statuts privés (libre)",
      note: "Ouverture le 20 février 1800 ; 1 seul dividende semestriel de 50 F.",
      sourceIds: ["BF-001", "BF-020"]
    },
    {
      exercise: "An IX",
      yearLabel: "1801",
      capitalNominalM: 15.0,
      commercialDiscountsM: 205.6,
      treasuryAdvancesM: 30.1,
      ratioPct: 14.6,
      specieMinM: 6,
      specieMaxM: 10,
      notesMaxM: 25,
      dividendF: 100,
      dividendAnnualizedPct: 10.0,
      grade: "secondaire_a_verifier",
      regime: "Statuts privés (libre)",
      note: "Placement lent des actions jusqu'à la paix continentale (avril 1801).",
      sourceIds: ["BF-020"]
    },
    {
      exercise: "An X",
      yearLabel: "1802",
      capitalNominalM: 30.0,
      commercialDiscountsM: 443.5,
      treasuryAdvancesM: 87.1,
      ratioPct: 19.6,
      specieMinM: 4,
      specieMaxM: 15,
      notesMaxM: 46,
      dividendF: 90,
      dividendAnnualizedPct: 9.0,
      grade: "secondaire_a_verifier",
      regime: "Statuts privés (libre)",
      note: "Plafond initial de 30 000 actions enfin atteint ; la Caisse d'amortissement revend ses actions avec bénéfice.",
      sourceIds: ["BF-020"]
    },
    {
      exercise: "An XI",
      yearLabel: "1803",
      capitalNominalM: 30.0,
      commercialDiscountsM: 510.9,
      treasuryAdvancesM: 132.0,
      ratioPct: 25.8,
      specieMinM: 6,
      specieMaxM: 18,
      notesMaxM: 58,
      dividendF: 113.71,
      dividendAnnualizedPct: 11.37,
      grade: "secondaire_a_verifier",
      regime: "Loi 14 avr. 1803 (monopole)",
      note: "Pic de dividende de tout l'Empire (11,37 %) juste avant l'entrée en vigueur du plafond de 1803.",
      sourceIds: ["BF-002", "BF-020"]
    },
    {
      exercise: "An XII",
      yearLabel: "1804",
      capitalNominalM: 45.0,
      commercialDiscountsM: 503.3,
      treasuryAdvancesM: 175.7,
      ratioPct: 34.9,
      specieMinM: 5,
      specieMaxM: 25,
      notesMaxM: 70,
      dividendF: 80,
      dividendAnnualizedPct: 8.0,
      shareHighF: 1187.5,
      grade: "secondaire_a_verifier",
      regime: "Plafond 8 % (art. 8 loi 1803)",
      note: "Forte hausse des avances au Trésor (34,9 % des escomptes) dès l'obtention du monopole.",
      sourceIds: ["BF-002", "BF-020"]
    },
    {
      exercise: "An XIII",
      yearLabel: "1805",
      capitalNominalM: 45.0,
      commercialDiscountsM: 630.9,
      treasuryAdvancesM: 274.3,
      ratioPct: 43.5,
      specieMinM: 1.2,
      specieMaxM: 24,
      notesMaxM: 79,
      dividendF: 71,
      dividendAnnualizedPct: 7.1,
      grade: "mixte",
      regime: "Plafond 6 % + rentes (crise sept.)",
      note: "Encaisse effondrée à ~1,2 M F le 23 sept. 1805 (primaire_lu) ; rationnement dès le 24 sept. et demande de défense confidentielle des protêts.",
      sourceIds: ["BF-017", "BF-020"]
    },
    {
      exercise: "An XIV–1806",
      yearLabel: "1806",
      capitalNominalM: 90.0,
      capitalNote: "Plafond légal 90 M (émission effective seulement en août 1807)",
      commercialDiscountsM: 320.4,
      treasuryAdvancesM: 230.2,
      ratioPct: 71.8,
      specieMinM: 1,
      specieMaxM: 68,
      notesMaxM: 80,
      dividendF: 92,
      dividendAnnualizedPct: 7.36,
      grade: "mixte",
      regime: "Capture 22 avr. 1806 (déplafonné)",
      note: "Escomptes au commerce divisés par deux (-49 %) ; levée du rationnement le 25 janv. 1806 (primaire_lu) ; loi de tutelle le 22 avril.",
      sourceIds: ["BF-003", "BF-018", "BF-020"]
    },
    {
      exercise: "1807",
      yearLabel: "1807",
      capitalNominalM: 90.0,
      capitalNote: "45 000 actions encore rémunérées au 2e sem. (primaire_lu)",
      commercialDiscountsM: 333.3,
      treasuryAdvancesM: 27.8,
      ratioPct: 8.3,
      specieMinM: 64,
      specieMaxM: 84,
      notesMaxM: 108,
      dividendF: 82,
      dividendAnnualizedPct: 8.2,
      shareHighF: 1430,
      grade: "mixte",
      regime: "Tutelle 1806 + Caisse de service",
      note: "Accalmie Mollien ; 2e sem. contrôlé sur CR 1809 (div. 43 F, portefeuille 70,62 M). Rente 5 % au pic (93,40 F = 5,35 %).",
      sourceIds: ["BF-019", "BF-020"]
    },
    {
      exercise: "1808",
      yearLabel: "1808",
      capitalNominalM: 90.0,
      capitalNote: "62 480 puis 73 449 actions rémunérées (primaire_lu)",
      commercialDiscountsM: 557.5,
      treasuryAdvancesM: 35.1,
      ratioPct: 6.3,
      specieMinM: 50,
      specieMaxM: 80,
      notesMaxM: 108,
      dividendF: 73,
      dividendAnnualizedPct: 7.3,
      grade: "primaire_lu",
      regime: "Décret 16 janv. 1808",
      note: "Contrôle primaire complet (CR 19 janv. 1809) : escomptes 557,49 M, bénéfice net 5,40 M, rentes 5 % = 1,125 M/an. Dilution du dividende.",
      sourceIds: ["BF-004", "BF-019", "BF-020"]
    },
    {
      exercise: "1809",
      yearLabel: "1809",
      capitalNominalM: 90.0,
      commercialDiscountsM: 545.4,
      treasuryAdvancesM: 71.4,
      ratioPct: 13.1,
      specieMinM: 34,
      specieMaxM: 55,
      notesMaxM: 103,
      dividendF: 74,
      dividendAnnualizedPct: 7.4,
      grade: "secondaire_a_verifier",
      regime: "Décret 1808 (2 comptoirs)",
      note: "Ouverture des comptoirs de Lyon et Rouen ; début de remontée des concours publics.",
      sourceIds: ["BF-020"]
    },
    {
      exercise: "1810",
      yearLabel: "1810",
      capitalNominalM: 90.0,
      capitalNote: "Pic de 81 746 actions en circulation (rachats propres en cours)",
      commercialDiscountsM: 715.0,
      treasuryAdvancesM: 49.6,
      ratioPct: 6.9,
      specieMinM: 32,
      specieMaxM: 50,
      notesMaxM: 117,
      dividendF: 74,
      dividendAnnualizedPct: 7.4,
      shareHighF: 1295,
      grade: "secondaire_a_verifier",
      regime: "Décret 1808",
      note: "Sommet commercial de l'Empire (715 M d'escomptes) avant la crise de 1811.",
      sourceIds: ["BF-020"]
    },
    {
      exercise: "1811",
      yearLabel: "1811",
      capitalNominalM: 90.0,
      commercialDiscountsM: 391.2,
      treasuryAdvancesM: 161.4,
      ratioPct: 41.3,
      specieMinM: 31,
      specieMaxM: 124,
      notesMaxM: 120,
      dividendF: 66,
      dividendAnnualizedPct: 6.6,
      grade: "secondaire_a_verifier",
      regime: "Tutelle — rechute fiscale",
      note: "Crise économique et reprise brutale des avances au Trésor (41,3 % des escomptes).",
      sourceIds: ["BF-020"]
    },
    {
      exercise: "1812",
      yearLabel: "1812",
      capitalNominalM: 90.0,
      capitalNote: "Rachats cumulés atteignant 15 000 actions propres avant 1814",
      commercialDiscountsM: 427.2,
      treasuryAdvancesM: 273.4,
      ratioPct: 64.0,
      specieMinM: 29,
      specieMaxM: 117,
      notesMaxM: 134,
      dividendF: 69.75,
      dividendAnnualizedPct: 6.98,
      grade: "secondaire_a_verifier",
      regime: "Tutelle — guerre de Russie",
      note: "Avance permanente de 40 M + obligations des Droits-réunis ; avances à 64 % des escomptes.",
      sourceIds: ["BF-020"]
    },
    {
      exercise: "1813",
      yearLabel: "1813",
      capitalNominalM: 90.0,
      commercialDiscountsM: 640.4,
      treasuryAdvancesM: 343.3,
      ratioPct: 53.6,
      specieMinM: 12,
      specieMaxM: 39,
      notesMaxM: 95,
      dividendF: 75.5,
      dividendAnnualizedPct: 7.55,
      grade: "secondaire_a_verifier",
      regime: "Tutelle — campagne d'Allemagne",
      note: "Record absolu d'avances au Trésor (343,3 M F) ; encaisse divisée par 3 ; dividende pourtant en hausse à 75,50 F.",
      sourceIds: ["BF-020"]
    },
    {
      exercise: "1814",
      yearLabel: "1814",
      capitalNominalM: 90.0,
      commercialDiscountsM: 84.7,
      treasuryAdvancesM: 268.7,
      ratioPct: 317.2,
      specieMinM: 5,
      specieMaxM: 81,
      notesMaxM: 60,
      dividendF: 60,
      dividendAnnualizedPct: 6.0,
      grade: "secondaire_a_verifier",
      regime: "Plancher 6 % garanti (art. 21)",
      note: "Invasion alliée, rationnement à 500 000 F/j (20 janv.–14 avr.), avances à 317 % des escomptes — mais plancher statutaire de 60 F versé aux actionnaires.",
      sourceIds: ["BF-004", "BF-020"]
    },
    {
      exercise: "1815",
      yearLabel: "1815",
      capitalNominalM: 90.0,
      capitalNote: "Rachats portés à 22 100 actions en 1816 (capital ramené à 67,9 M)",
      commercialDiscountsM: 203.6,
      treasuryAdvancesM: 62.5,
      ratioPct: 30.7,
      specieMinM: 19,
      specieMaxM: 93,
      notesMaxM: 71,
      dividendF: 64,
      dividendAnnualizedPct: 6.4,
      shareHighF: 1228,
      grade: "secondaire_a_verifier",
      regime: "Cent-Jours & Restauration",
      note: "Année de Waterloo : action au-dessus du pair (1 228 F au plus haut) et 64 F de dividende.",
      sourceIds: ["BF-020"]
    }
  ],
  shareholders1808: [
    {
      rank: "1er",
      holder: "Buys, Blancke, Kerkhoven & Tideman",
      role: "Fonds d'investissement hollandais (Amsterdam)",
      shares: "1 260 actions",
      sharePct: "~1,7–1,8 %",
      note: "L'article 4 des statuts de 1800 autorisait explicitement les actionnaires étrangers (sans voix à l'AG)."
    },
    {
      rank: "2e",
      holder: "Nicolas-Joseph Clary",
      role: "Beau-frère de Napoléon",
      shares: "1 170 actions",
      sharePct: "~1,6–1,7 %",
      note: "Proche cercle impérial."
    },
    {
      rank: "3e",
      holder: "Napoléon Ier",
      role: "Empereur des Français",
      shares: "1 000 actions",
      sharePct: "~1,4–1,5 %",
      note: "Dont 400 achetées secrètement par Gaudin en avril 1808 (~73 000 F de dividendes en 1808). Plus Joséphine, Hortense, Letizia, Jérôme."
    },
    {
      rank: "Ensemble",
      holder: "Dirigeants de la Banque (régents, censeurs, gouvernement)",
      role: "Haute banque & administration",
      shares: "~5 000 actions",
      sharePct: "~6,7 %",
      note: "Le pouvoir des banquiers régents tient au Comité d'escompte et au réescompte à 4–5 %, pas à une détention majoritaire du capital."
    }
  ],
  sources: SOURCES
}

export const getSourceById = (id: string): SourcePiece | undefined =>
  SOURCES.find((s) => s.id === id)
