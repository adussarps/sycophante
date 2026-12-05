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
    facsimile: {
      src: "./images/facsimiles/arrete-28-nivose-1800.jpg",
      caption: "Fac-similé p. 1 du recueil Législation de la Banque de France : texte intégral en 5 articles de l'arrêté du 28 nivôse an VIII (18 janvier 1800) — aucun article ne crée la Banque."
    },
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
    facsimile: {
      src: "./images/facsimiles/billet-1000f-germinal.jpg",
      caption: "Spécimen d'époque : billet de 1 000 francs Germinal (1803), coupure réservée au grand négoce (art. 4 : coupure minimale de 500 F). Domaine public."
    },
    summary:
      "Première loi sur la Banque : monopole d'émission à Paris pour 15 ans et liquidation forcée des banques concurrentes (art. 30). En échange : capital porté à 45 M, dividende plafonné à 6 %, et tout l'excédent converti en rentes 5 % consolidés (dette publique) incessibles (art. 8–9). La direction reste 100 % privée.",
    gap: "Généralement réduite à l'octroi du monopole ; on oublie la capture des profits excédentaires en rentes d'État (art. 8–9) et la mise à mort légale des concurrents (art. 30).",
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
    facsimile: {
      src: "./images/facsimiles/loi-22-avril-1806-art19.jpg",
      caption: "Fac-similé p. 16 de la loi du 22 avril 1806 : art. 19 (droit de veto absolu du Gouverneur) et art. 21 (juridiction sans recours du Conseil d'État)."
    },
    summary:
      "Acte de capture institutionnelle après la crise de 1805 : suppression du Comité central privé, nomination d'un Gouverneur et de 2 Sous-Gouverneurs assermentés à l'Empereur, droit de veto absolu du Gouverneur sur toute délibération et tout escompte (art. 19), 3 receveurs généraux imposés parmi les 15 régents (art. 9), discipline interne transférée au Conseil d'État sans recours (art. 21). Contrepartie : privilège prorogé jusqu'en 1843 et dividende déplafonné.",
    gap: "Euphémisée par Crétet (1806) et Villeroy de Galhau (2025) en « simple substitution » ou « renforcement d'influence », inversée par Guillemin (pp. 142–143 : « gouverneur pour rire », receveurs généraux « placés » par la Banque) et omise par Lacroix-Riz.",
    limits: "Établit la souveraineté juridique de l'État sur la direction, pas encore la pratique effective des séances de 1806–1814.",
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
      "Le 25 janvier 1806, la Régence vote de ne pas envoyer de lettre justificative à l'Empereur et abroge tous les arrêtés d'exception (24–30 sept. et 7–8 nov. 1805 sur les bulletins distribués par les 12 mairies). Le 29 janvier — deux jours après le renvoi de Barbé-Marbois — Médard Desprez siège encore au Comité d'escompte.",
    limits: "Les séances des 12–14 mars et 23 avril – 13 mai 1806 restent à lire visuellement.",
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
      "Contrôle primaire direct sur 1807–1808 : confirme au franc près Courtois sur les escomptes Paris 1808 (557,49 M F), le bénéfice net (5,40 M F) et les dividendes (43 F ; 38/35 F), révèle 1,125 M de rentes 5 % en portefeuille, et corrige la colonne capital (45 000 actions fin 1807, 62 480 puis 73 449 en 1808, non 90 000).",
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
    facsimile: {
      src: "./images/facsimiles/courtois-1881-annexe-m.jpg",
      caption: "Scan original d'Alphonse Courtois, Histoire des banques en France (1881, Annexe M, p. 344) : série complète An VIII–1847 et avertissement N.B. sur les années antérieures à 1820. Internet Archive."
    },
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
      "Découverte archivistique majeure (repérée via Plüss 2025 / Bignon & Plüss 2026) : les bilans quotidiens internes permettent de dépasser l'agrégation des comptes publiés avant 1820 et confirment les rachats secrets d'actions propres (1807–1834).",
    limits: "Non numérisé : consultation sur rendez-vous en salle de lecture à la Banque de France.",
    excerpts: []
  },
  {
    id: "POL-001",
    title: "Rapports quotidiens de police sur Paris — Consulat (janvier–février 1800)",
    cote: "AN F/7 (et BB/3 91), éd. A. Aulard, Paris sous le Consulat, t. 1, pp. 98, 108, 114, 168",
    depot: "Archives nationales / Internet Archive (parissousleconsu01aulauoft)",
    date: "Novembre 1799 – Mars 1800",
    period: "1800-1815",
    nature: "Source primaire policière éditée (lue directement)",
    layer: "trace",
    status: "lu",
    url: "https://archive.org/details/parissousleconsu01aulauoft",
    summary:
      "Documente la défiance immédiate des négociants parisiens envers toute banque liée à l'État dès le 19–23 janvier 1800, expliquant pourquoi Perregaux et les régents rédigent des statuts 100 % privés le 13 février 1800.",
    limits: "Source policière d'esprit public : prouve l'état de l'opinion rapporté au ministère, pas les délibérations privées des banquiers.",
    excerpts: [
      {
        label: "Rapport de police du 19 janvier 1800 (lendemain de l'arrêté du 28 nivôse)",
        locator: "Aulard, t. 1, p. 98",
        text: "On ne voit de ressource que dans l'existence d'une banque formée par une association de particuliers et hors de la dépendance du gouvernement."
      },
      {
        label: "Rapport de police du 23 janvier 1800 (3 pluviôse an VIII)",
        locator: "Aulard, t. 1, p. 108",
        text: "La formation d'une banque est une institution dont les négociants doivent recueillir les principaux fruits. Cependant, loin d'en préparer le succès, ils insinuent qu'elle ne peut inspirer de confiance, puisqu'elle tiendra au gouvernement."
      }
    ]
  },
  {
    id: "POL-002",
    title: "Bulletins quotidiens secrets de Fouché à l'Empereur (juil. 1805 – déc. 1806)",
    cote: "AN AF/IV & F/7, éd. E. d'Hauterive, La Police secrète du Premier Empire, t. 2 (276 occurrences « banque »)",
    depot: "Archives nationales / Internet Archive (lapolicesecrte02hautuoft)",
    date: "Juillet 1805 – Décembre 1806",
    period: "1800-1815",
    nature: "Source primaire policière éditée (lue directement)",
    layer: "trace",
    status: "confronte",
    url: "https://archive.org/details/lapolicesecrte02hautuoft",
    facsimile: {
      src: "./images/facsimiles/fouche-bulletin-309-1805.jpg",
      caption: "Scan original d'Ernest d'Hauterive, La Police secrète du Premier Empire (t. 2, 1913, p. 103) : bulletin de Fouché n° 309 du 28 sept. 1805 (arrestation de 2 commissionnaires de Perregaux, intervention de Laffitte — avec en note 1 la correction marginale de la main de Fouché !). Internet Archive."
    },
    summary:
      "L'envers du décor que les PV cachent : arrestation le 28 sept. 1805 de deux commissionnaires de la maison Perregaux dans la queue devant la Banque (Laffitte vient se disculper), exportations de numéraire par Fould/Worms, émissaires de la Cour aux guichets, dénonciation de Delessert à Hambourg, faillite Récamier et plongeon de l'action à 1 077,50 F le 8 mai 1806 cinq jours avant le discours de Crétet.",
    gap: "Montre les doubles jeux privés des régents et l'accueil glacial de la loi de 1806 en Bourse, totalement absents des PV et du discours de Crétet.",
    limits: "Les constatations matérielles (arrestations, cours, queues) sont très solides ; les dénonciations (ex. Bourrienne contre Delessert) exigent recoupement indépendant.",
    excerpts: [
      {
        label: "Bulletin n° 309 (28 sept. 1805) — les commissionnaires de Perregaux pris dans la queue",
        locator: "Hauterive, t. 2, pp. 104–105",
        text: "Quelques-uns ont été arrêtés, et parmi eux se sont trouvés deux commissionnaires du caissier de M. Perregaux, ayant chacun un billet de 1 000 francs à changer. Le sieur Laffitte, associé de M. Perregaux, s'est présenté pour se disculper et a déclaré que c'était une erreur personnelle du caissier."
      },
      {
        label: "Bulletin n° 466 (nov. 1805) — dénonciation de Delessert et Baguenault",
        locator: "Hauterive, t. 2, p. 152",
        text: "Paris : banquiers. Delessert et Baguenault ont le plus contribué, dit Bourrienne, à discréditer nos finances à Hambourg."
      },
      {
        label: "Bulletin n° 1094 (8 mai 1806) — la Bourse sanctionne la loi du 22 avril",
        locator: "Hauterive, t. 2, p. 353",
        text: "On a répandu qu'il avait été proposé à l'administration d'autoriser les anciens actionnaires à se doubler sur les nouvelles actions et que les régents avaient répondu que le moment n'était pas opportun. Ce qui a fait penser que la liquidation des anciennes actions ne serait pas avantageuse. Rentes, 61 fr. 90. Actions, 1 077 fr. 50."
      }
    ]
  },
  {
    id: "CAP-001",
    title: "Dossier prosopographique & cotes notariales (Perregaux, Périer, Hottinguer, Delessert, Récamier, Desprez)",
    cote: "MC/ET/X/882 (Perregaux) · AP DQ7/5616 (Hottinguer) · AP D11U3 33 (Récamier) · BM Grenoble R 90564 (Périer)",
    depot: "Minutier central (AN) / Archives de Paris / Szramkiewicz (1974), Bergeron (1978), Stokle (2020)",
    date: "1793–1847",
    period: "1800-1815",
    nature: "Prosopographie fondée sur actes notariés et faillites (synthèse + cotes localisées)",
    layer: "interpretation",
    status: "localise",
    url: "https://theses.gla.ac.uk/81723/1/20220StoklePhD.pdf",
    secondaryUrl: "https://www.persee.fr/doc/ephe_0000-0001_1973_num_1_1_5949",
    summary:
      "Croise les inventaires, dots, majorats et bilans de faillite des fondateurs de 1796–1800 : Delessert (> 11 M F en 1847), Périer (~5,8 M en 1801 ; 9,55 % d'Anzin), Hottinguer (4 M en 1841), faillites de Récamier (~21 M ou 9,6 M) et Desprez (13,13 M), débet d'Ouvrard (141–142 M) — et prouve qu'en 1808 Francfort (Rothschild) n'est qu'un débiteur ordinaire de Perregaux (58 121 F).",
    limits: "Les successions nettes globales de Perregaux, Le Couteulx et Mallet ainsi que les variantes Périer/Récamier restent à contrôler sur pièces originales en salle de lecture.",
    excerpts: [
      {
        label: "Inventaire Perregaux (1808) & Rothschild Archive",
        locator: "MC/ET/X/882 (cité in analyse 07)",
        text: "En 1808, la maison Rothschild de Francfort figure au bilan de la maison Perregaux comme simple débiteur pour 58 121 F. James de Rothschild n'arrive à Paris qu'en 1811–1812, fonde de Rothschild Frères en 1817, et Alphonse n'entre au Conseil de régence qu'en janvier 1855."
      }
    ]
  },
  {
    id: "P2-001",
    title: "Procès-verbaux du Conseil général — Crise d'avril 1925 (chute d'Herriot)",
    cote: "1069201116 AR 57, Registre 113, f° 208, 217–224 (PVCG19250402 / 0407 / 0408.pdf)",
    depot: "Archives historiques de la Banque de France (en ligne)",
    date: "2, 7 & 8 avril 1925",
    period: "1924-1936",
    nature: "Archive originale numérisée (lue visuellement)",
    layer: "trace",
    status: "confronte",
    url: "https://archives-historiques.banque-france.fr/archive/recherche/procesverbaux/n:94",
    summary:
      "Documente le mécanisme réel du « mur d'argent » en avril 1925 : aucune fermeture des guichets ni hausse d'escompte, mais démarche politique à l'Élysée le 6 avril (Robineau, Rothschild, Wendel), lettre comminatoire annexée à la Convention de +4 Mds et transmise aux Commissions financières du Parlement le 7 avril, puis publication du bilan réel global (43 004 762 000 F) les 8–9 avril → chute d'Herriot le 10 avril.",
    gap: "Symétrie inverse exacte d'octobre 1805 : en 1925, c'est la Banque qui met l'État à nu publiquement et fait tomber le gouvernement.",
    limits: "À compléter en salle de lecture par 1069198802 AR 8–9 (négociations déc. 1924 – avr. 1925) et le CAEF (F/30).",
    excerpts: [
      {
        label: "Séquence des 6–9 avril 1925 (f° 217–224)",
        locator: "Reg. 113, PVCG 7 & 8 avril 1925",
        text: "6 avril : démarche du gouverneur Robineau accompagné des régents Rothschild et Wendel auprès du Président de la République.\n7 avril : signature de la Convention (+4 milliards) assortie d'une lettre comminatoire communiquée aux Commissions financières des Chambres.\n8–9 avril : publication du chiffre réel global de la circulation (43 004 762 000 F), révélant le dépassement du plafond légal de 41 Mds. Chute du cabinet Herriot le 10 avril."
      }
    ]
  },
  {
    id: "P2-002",
    title: "Procès-verbaux du Conseil général — Crise de mai–août 1936 (Front populaire)",
    cote: "1069201116 AR 64 (Reg. 126) & AR 65 (Reg. 127) : PVCG 14 mai – 18 août 1936",
    depot: "Archives historiques de la Banque de France (en ligne)",
    date: "14 mai – 18 août 1936",
    period: "1924-1936",
    nature: "Archive originale numérisée (7 séances lues directement)",
    layer: "trace",
    status: "confronte",
    url: "https://archives-historiques.banque-france.fr/archive/recherche/procesverbaux/n:94",
    summary:
      "Dément l'image d'un veto frontal de la Régence contre Léon Blum : vote unanime de +1,5 Md le 22 mai, +750 M le 15 juin (avec Duchemin et Rothschild), et Convention de 24 Mds à 2 ‰ le 18 juin. Permet aussi de confronter directement 9 notes d'Annie Lacroix-Riz (écarts sur le 22 mai, les registres PV 126 vs 127 et les mesures anti-spéculation du 14 mai).",
    gap: "Le 22 mai 1936 (n. 70 Lacroix-Riz), Tannery rencontre Régnier (non Auriol, absent de Paris) et Rothschild/Wendel ne posent aucune « condition » à l'octroi du réescompte.",
    limits: "Séances de mai 1935 (Flandin) et juillet 1926 / juin 1928 (Moreau/Poincaré) restent à ouvrir sur le même portail.",
    excerpts: [
      {
        label: "Séance 25 du 22 mai 1936 (confrontation n. 41 & n. 70 Lacroix-Riz)",
        locator: "Reg. 126, PVCG19360522.pdf, pp. 4–6",
        text: "Le gouverneur Tannery indique rencontrer le ministre des Finances sortant Marcel Régnier et précise qu'il n'a pas encore vu Vincent Auriol, retenu loin de Paris. Rothschild et Wendel demandent que Blum et Auriol soient mis « au courant des concours que la Banque a fournis au Trésor et de celui qu'elle va lui apporter encore » — sans mention de « conditions » — et le Conseil vote à l'unanimité +1 500 millions de réescompte."
      },
      {
        label: "Séances des 15 et 18 juin 1936 — aucun veto aux avances",
        locator: "Reg. 126, PVCG19360615 & 0618.pdf",
        text: "15 juin : René Duchemin et le baron Édouard de Rothschild soutiennent et votent le réescompte de 750 millions demandé par Vincent Auriol.\n18 juin : l'ancienne Régence approuve la Convention de 24 milliards d'avances à 2 ‰ (0,2 %) et la rétrocession des agios 1935–1936."
      }
    ]
  },
  {
    id: "P2-003",
    title: "Loi du 24 juillet 1936 & Décret du 13 août 1936 (réforme du Front populaire)",
    cote: "Législation de la Banque de France, pp. 207–213",
    depot: "Recueil officiel imprimé (lu intégralement)",
    date: "24 juillet & 13 août 1936",
    period: "1924-1936",
    nature: "Loi (15 art.) + Décret d'application",
    layer: "trace",
    status: "confronte",
    url: "https://www.bourseducollectionneur.com/app/uploads/2019/10/L%C3%89GISLATION-de-la-BANQUE-de-FRANCE.pdf",
    facsimile: {
      src: "./images/facsimiles/loi-24-juillet-1936.jpg",
      caption: "Fac-similé p. 207 de la loi du 24 juillet 1936 (Front populaire) : ouverture de l'Assemblée générale à tous les actionnaires français (fin des « 200 familles ») et statut du Gouverneur."
    },
    summary:
      "Abolit les « 200 familles » à l'AG (1 actionnaire = 1 voix, vote personnel obligatoire sans procuration par décret du 13 août art. 8), évince expressément les banquiers du Conseil général (20 conseillers, dont CGT, personnel et 9 représentants de la Nation), impose le réescompte illimité des bons ≤ 3 mois (art. 13) — mais laisse la propriété privée des actions intacte jusqu'à la nationalisation du 2 décembre 1945.",
    gap: "Corrige deux erreurs de Lacroix-Riz : le Comité permanent est créé par l'art. 11 (non « art. III ») et les procurations en AG sont interdites par l'art. 8 du décret du 13 août.",
    limits: "La propriété privée reste intacte jusqu'au 2 décembre 1945 (p. 304 du même recueil).",
    excerpts: [
      {
        label: "Fin des 200 familles, exclusion des banquiers et réescompte obligatoire",
        locator: "Législation BdF, pp. 207–211",
        text: "Loi du 24 juillet 1936 : AG ouverte à tous les actionnaires français (1 voix chacun, art. 1–2) ; 2 conseillers élus par l'AG à l'exclusion expresse de tout dirigeant ou conseil d'établissement bancaire (art. 9) ; Comité permanent (art. 11) ; réescompte sans limite des effets de la dette flottante ≤ 3 mois sauf au profit direct du Trésor (art. 13).\nDécret du 13 août 1936, art. 8 : vote en personne « sans pouvoir se faire représenter »."
      }
    ]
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
      "Prononcé cinq jours après que l'action a chuté à 1 077,50 F en Bourse (Fouché, 8 mai 1806) : le premier gouverneur nommé par Napoléon rassure les actionnaires en affirmant que la loi du 22 avril 1806 « ne change rien aux institutions fondamentales ».",
    gap: "Contredit frontalement par les art. 9, 10, 16, 19 et 21 de la loi qu'il installe.",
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
    title: "Henri Guillemin, Napoléon tel quel (chap. V, VI & VIII — lu intégralement)",
    cote: "Éditions de Trévise, 1969, pp. 86–93, 108–109 et 142–144",
    depot: "Édition imprimée 1969 (lue directement)",
    date: "1969",
    period: "1800-1815",
    nature: "Essai historiographique critique (lu intégralement)",
    layer: "interpretation",
    status: "confronte",
    url: "https://justitia-veritas.be/france-histoire-napoleon-en-france/",
    secondaryUrl: "https://www.youtube.com/watch?v=0kPuO4e6m-w",
    summary:
      "La lecture intégrale des pp. 86–93, 108–109 et 142–144 corrige un cliché : Guillemin ne s'arrête pas à 1800 — il suit la Banque jusqu'en 1814 en citant Mollien et Le Moniteur. Juste sur le caractère privé de févr. 1800, mais contredit par les pièces sur 5 points : date « 6 février 1800 », inversion de la loi de 1806 (il écrit que la Banque y « place » 3 receveurs généraux alors que Napoléon les lui impose à l'art. 9), prêts à l'État « à 9 % » (4–6 % en réalité), bénéfice 1808 à 6,5 M (5,40 M au CR original) et omission de la confiscation de Desprez.",
    gap: "Inverse le sens de la loi du 22 avril 1806 (omet l'art. 19 veto du gouverneur), attribue 9 % aux prêts à l'État et gonfle les bénéfices 1808 et 1814.",
    limits: "Essai polémique nourri des Mémoires de Mollien, qui choisit ses citations à charge et inverse les textes de 1806.",
    excerpts: [
      {
        label: "La scène de 1800 et le « gouverneur pour rire » de 1806",
        locator: "Napoléon tel quel, 1969, pp. 87–88 et 142–144",
        text: "pp. 87–88 : « Le 6 février 1800 a lieu, dans le bureau du Premier Consul, une réunion des \"principaux financiers\" […] il s'agissait d'une maison privée, pareille aux autres, mais dotée, par sa grâce, d'une enseigne frauduleuse. »\npp. 142–143 : « Ce \"gouverneur\" pour rire [Crétet] […] s'il lui arrivait de prêter à l'État, elle ne le faisait qu'à 9 % […] elle avait eu soin de placer, dès 1806, trois [receveurs généraux] dans son Conseil. »"
      }
    ]
  },
  {
    id: "BF-023",
    title: "Annie Lacroix-Riz, « Léon Blum haïssait-il la finance ? » (39 p., 235 notes) & Cause commune",
    cote: "historiographie.info/partie2finance.pdf (69 notes BdF extraites) ; Cause commune, 28 févr. 2018",
    depot: "Site officiel de l'auteure / Revue Cause commune",
    date: "2012–2018",
    period: "transversal",
    nature: "Article d'historienne (texte intégral lu + 69 notes auditées)",
    layer: "interpretation",
    status: "confronte",
    url: "https://www.historiographie.info/partie2finance.pdf",
    secondaryUrl: "https://www.causecommune-larevue.fr/le_grand_capital_de_l_entre_deux_guerres_a_l_occupation",
    summary:
      "Deux volets distincts à borner strictement aux pièces lues : (1) sur 1800–1815, date erronée (« 1802 ») et affirmation d'une « dictature » sur l'Empire démentie par la loi de 1806, le PV de sept. 1805 et les avances 1811–1814 ; (2) sur 1936–1937, 71 % de cotes complètes mais à dominante policière (39,1 % AN F/7 & APP, 0 % CAEF), où nos 9 confrontations directes établissent des erreurs de cotes et l'absence de veto aux avances en mai–juin sans épuiser les 60 autres notes.",
    gap: "Écarts documentés à la fois sur l'Empire (p. 8) et sur les PV de mai–août 1936 (n. 41, 44, 70, 74, 75, 77–80).",
    limits: "46 notes sur 69 (notamment les 27 notes de police AN F/7 et APP) restent au statut « cité » et demandent consultation en salle.",
    excerpts: [
      {
        label: "La thèse de la « dictature » depuis « 1802 »",
        locator: "partie2finance.pdf, p. 8",
        text: "La république française vivait, comme la monarchie ou l'Empire, sous la dictature stricto sensu du « gouvernement de la Banque de France ». Sans les « avances au Trésor » par lui consenties, aucun gouvernement ne pouvait subsister depuis que Bonaparte, fondateur en 1802 de ce club des financiers de son putsch du 18 brumaire (9 novembre 1799), l'avait érigé en tuteur de l'État."
      }
    ]
  },
  {
    id: "BF-005",
    title: "Assemblées générales des actionnaires : comptes rendus annuels (1800–1945)",
    cote: "BnF / Gallica ark:/12148/cb327033321/date",
    depot: "Bibliothèque nationale de France (Gallica)",
    date: "1800–1945 (133 années numérisées)",
    period: "transversal",
    nature: "Source sérielle primaire imprimée",
    layer: "trace",
    status: "localise",
    url: "https://gallica.bnf.fr/ark:/12148/cb327033321/date",
    summary:
      "Collection quasi intégrale des comptes rendus annuels présentés par la Régence puis les gouverneurs et rapports des censeurs.",
    limits: "Gallica bloque les scripts automatisés (Cloudflare) : à ouvrir dans un navigateur pour contrôler les 14 exercices 1800–1815 non couverts par e-rara.",
    excerpts: []
  },
  {
    id: "BF-011",
    title: "Émile Moreau, Souvenirs d'un gouverneur de la Banque de France (1926–1928)",
    cote: "Paris, M.-Th. Génin, 1954, 624 p. / Gallica bpt6k922465",
    depot: "BnF Gallica",
    date: "1954 (événements 1926–1928)",
    period: "1924-1936",
    nature: "Mémoires d'acteur (gouverneur 1926–1930)",
    layer: "trace",
    status: "localise",
    url: "https://gallica.bnf.fr/ark:/12148/bpt6k922465",
    secondaryUrl: "https://essentiels.bnf.fr/fr/extrait/70ebd795-e7b9-40cf-b2fa-84d06b17f346-revalorisateurs-contre-stabilisateurs",
    summary:
      "Récit de première main des négociations directes avec Raymond Poincaré sur la stabilisation du franc (menace de démission de Moreau en juin 1928) et des tensions avec les régents.",
    limits: "Source primaire orientée (mémoires rédigés pour défendre la ligne « stabilisatrice ») : à croiser avec les PV 1926–1928.",
    excerpts: []
  },
  {
    id: "BF-010",
    title: "Gabriel Ramon, Histoire de la Banque de France d'après les sources originales",
    cote: "Paris, Grasset, 1929, 503 p. / Gallica bpt6k10021998",
    depot: "BnF Gallica",
    date: "1929",
    period: "transversal",
    nature: "Histoire institutionnelle autorisée",
    layer: "memoire",
    status: "localise",
    url: "https://gallica.bnf.fr/ark:/12148/bpt6k10021998",
    summary:
      "Grande histoire écrite de l'intérieur (secrétaire général adjoint de la Banque) avec accès privilégié aux archives. À utiliser comme instrument de repérage de cotes ET objet critique.",
    limits: "Lecture directe sur Gallica à poursuivre.",
    excerpts: []
  },
  {
    id: "BF-008",
    title: "Mollien, Mémoires d'un ministre du Trésor public (1780–1815)",
    cote: "Éd. Ch. Gomel, 1898, t. 1 / Gallica bpt6k39650z",
    depot: "BnF Gallica",
    date: "1898",
    period: "1800-1815",
    nature: "Mémoires d'acteur (ministre du Trésor 1806–1814)",
    layer: "trace",
    status: "localise",
    url: "https://gallica.bnf.fr/ark:/12148/bpt6k39650z",
    summary:
      "Point de vue du ministère du Trésor sur les Négociants réunis, la crise de 1805–1806, le conseil des Tuileries du 27 janvier 1806 et la réforme d'avril 1806.",
    limits: "Source partisane rédigée a posteriori : à croiser avec les PV.",
    excerpts: []
  },
  {
    id: "BF-024",
    title: "Gabriel Ramon — Law, la Caisse d'Escompte (1776–1793) et les premières banqueroutes",
    cote: "Histoire de la Banque de France, Grasset, 1929, f36 (chap. I) / Gallica bpt6k10021998",
    depot: "BnF Gallica",
    date: "1929 (couvrant 1716–1800)",
    period: "1800-1815",
    nature: "Historiographie institutionnelle (généalogie du levier bancaire)",
    layer: "interpretation",
    status: "lu",
    url: "https://gallica.bnf.fr/ark:/12148/bpt6k10021998/f36.item",
    summary:
      "Rattache la naissance de la Banque de France à un siècle d'essais capitalistes sur le levier monétaire : John Law (1716–1720), la Caisse d'Escompte (1776–1793 : 40 M de billets en 1783, panique dès 6 M promis au Trésor, 265 M prêtés à l'État avant liquidation) et les assignats.",
    limits: "Récit d'époque favorable à la Banque : excellent sur la généalogie technique du crédit, à recouper avec les travaux récents (Bergeron, Rouanet) sur la liquidation des concurrents.",
    excerpts: [
      {
        label: "La leçon de la Caisse d'Escompte (1776–1783)",
        locator: "Ramon 1929, chap. I (bpt6k10021998/f36)",
        text: "La circulation de ces billets [Caisse d'Escompte] augmenta rapidement, passant de 1 000 000 de livres en janvier 1778 à plus de 40 000 000 en 1783. […] Cependant, au mois d'août 1783, la simple promesse d'une avance de 6 000 000 de livres au Trésor provoqua une panique qui obligea la Caisse à suspendre le remboursement de ses billets. [Sur toute son existence], la Caisse a prêté au Gouvernement 265 000 000 effectifs."
      }
    ]
  },
  {
    id: "ARC-001",
    title: "Cartographie des 24 fonds privés, politiques et étrangers (hors-PV)",
    cote: "ANMT 57 AQ (Mallet) · 164 AQ (Ouvrard) · AN 61 AQ (Greffulhe) · 132 AP (Mollien) · BL Add MS 45691 · BPUN MS 1192 · Baring NP/1/A3 · Amsterdam 735",
    depot: "ANMT / AN / British Library / Baring Archive / Stadsarchief Amsterdam / BPUN Neuchâtel",
    date: "1714–1936",
    period: "1800-1815",
    nature: "Instrument de recherche vérifié (24 fonds sur inventaires officiels)",
    layer: "trace",
    status: "localise",
    url: "https://baring.access.preservica.com/index.php?name=SO_405599f7-2d55-4d38-a760-03c4aa7d9781",
    secondaryUrl: "https://fbtee.westernsydney.edu.au/stn/interface/browse.php?id=cl1684&t=client",
    summary:
      "Permet de contourner le filtre des PV et la destruction des papiers Perregaux : 327 lettres originales de Perregaux à Neuchâtel, correspondances anglaises (BL Add MS 45691 & Auckland), archives Hope & Co. (185 m.l. à Amsterdam) et Baring Archive numérisé sur les piastres mexicaines, fonds Mallet (57 AQ) et Ouvrard (164 AQ).",
    limits: "Fonds localisés sur inventaires officiels ; hormis Crewe MS/11/f.15 (lu), les cartons restent à dépouiller sur place ou sur visionneuse Baring.",
    excerpts: [
      {
        label: "La règle du miroir épistolaire",
        locator: "Analyse 09 — Volet A",
        text: "Quand un banquier parisien détruit ses papiers (Perregaux avant 1808), ses lettres envoyées survivent chez ses correspondants : 327 lettres à la BPUN Neuchâtel (MS 1192), lettres à Carmarthen et Auckland à la British Library (Add MS 28060, 54224, 45691), dossier 460PAAP/48 numérisé aux Archives diplomatiques, et lettres Hope–Baring–Ouvrard à Amsterdam (Toegang 735) et Londres (Baring NP/1/A3/18)."
      }
    ]
  },
  {
    id: "ARC-002",
    title: "Formation du monopole par la force : fermeture du 27 déc. 1802 & rapports de police (AN F/7/3831)",
    cote: "AN AF/IV/1070 · AN F/7/3831 & F/7/3703 · ABF 1069200401/233 · Loi du 14 avril 1803 art. 30–31",
    depot: "Archives nationales / SPAHI (synthèse Bergeron 1978, Jacoud 1996, Rouanet 2019)",
    date: "1797–1803 (et pétition 1814)",
    period: "1800-1815",
    nature: "Dossier sur la liquidation des banques concurrentes & les perdants",
    layer: "interpretation",
    status: "localise",
    url: "https://louisrouanet.com/wp-content/uploads/2021/04/Rouanet2019_Article_TheInterestGroupOriginsOfTheBa.pdf",
    secondaryUrl: "https://gallica.bnf.fr/ark:/12148/bpt6k9600392j",
    summary:
      "Documente comment la Caisse d'escompte du commerce (596 actionnaires, 153 M d'escomptes en an IX, papier à 2 signatures pour les marchands moyens) est bloquée en juil. 1802, prise d'assaut par un raid de billets, fermée par la troupe le 27 déc. 1802, puis supprimée par l'art. 30 de la loi de 1803 (faisant chuter le nombre de banques parisiennes de 102 à ~40).",
    limits: "Art. 30–31 lus directement (primaire_lu) ; les pièces AN AF/IV/1070 et F/7/3831 sont reprises d'études historiques (secondaire_a_verifier) et restent à ouvrir aux AN.",
    excerpts: [
      {
        label: "Colère des négociants parisiens (1802–1803)",
        locator: "AN F/7/3831 & F/7/3703 (cités in Rouanet 2019 / analyse 07)",
        text: "La Caisse d'escompte du commerce dénonce dans sa pétition à Bonaparte « une invasion déguisée » et « une calamité publique ». Les rapports de police enregistrent la colère des marchands accusant la Banque de ne « servir qu'à escompter le papier des banquiers » et d'avoir « ouvert la large route des banqueroutes »."
      }
    ]
  },
  {
    id: "BF-025",
    title: "L'hyperinflation des assignats (1789–1796) — chiffres des émissions (Ramel) et dépréciation",
    cote: "L. Salefranque, Journal de la Société statistique de Paris, t. 39 (1898), pp. 97–100 (Numdam)",
    depot: "Numdam (Société statistique de Paris, d'après Ramel & tableaux an V)",
    date: "1789–1796 (publié 1898)",
    period: "1800-1815",
    nature: "Source statistique historique sur les émissions d'assignats",
    layer: "interpretation",
    status: "lu",
    url: "https://www.numdam.org/item/JSFS_1898__39__97_0.pdf",
    facsimile: {
      src: "./images/facsimiles/assignat-original.jpg",
      caption: "Spécimen original : assignat de 400 livres (21 septembre 1792), émis en plein emballement vers 45,58 milliards. Domaine public."
    },
    summary:
      "Documente la dérive des assignats : bons hypothécaires à 5 % gagés sur 400 M de biens nationaux (déc. 1789), transformés en papier-monnaie à cours forcé sans intérêt (sept. 1790), puis poussés jusqu'à 45 581 412 018 F émis au 19 février 1796 (d'après le ministre Ramel), faisant tomber 100 livres d'assignats à 0,50 livre en métal (-99,5 %).",
    limits: "Les tableaux départementaux de dépréciation (loi du 5 messidor an V) varient légèrement d'un département à l'autre ; les chiffres de Paris/Seine sont à recouper sur l'arrêté du département de la Seine.",
    excerpts: [
      {
        label: "L'emballement de 400 millions à 45,58 milliards",
        locator: "JSSP 1898, p. 97",
        text: "De 400 millions, le maximum est porté à 1 200 millions (déc. 1790), puis 2 400 millions (oct. 1792), 3 067 millions (janv. 1793), 4 116 millions (août 1793), 8 milliards (début 1794), 30 milliards (1795) et au 19 février 1796 exactement 45 581 412 018 fr., d'après Ramel."
      }
    ]
  },
  {
    id: "BF-026",
    title: "Débats du Moniteur (avril 1803 & avril 1806) · Hôtel Massiac & liens coloniaux des fondateurs",
    cote: "Gazette nationale ou Le Moniteur universel (1803 IA gazettenationale18031panc ; 1806 BSB bsb10487383) + analyse 10",
    depot: "Internet Archive / BSB Munich / Travaux Flamein, Bergeron, Szramkiewicz",
    date: "Avril 1803 & Avril 1806 (et 1785–1811)",
    period: "1800-1815",
    nature: "Débats parlementaires imprimés (primaire_lu) & dossier colonial",
    layer: "trace",
    status: "confronte",
    url: "https://archive.org/details/gazettenationale18031panc",
    summary:
      "Votes très contestés : 42 vs 21 au Tribunat et 159 vs 63 au Corps législatif en 1803 (promesse d'« indépendance absolue »), puis 186 vs 70 (27,3 % d'opposition) en avril 1806 (Regnaud dénonce les « frippiers de Banque » ; Gillet-Lajaqueminière fustige une « république financière dans un État »). Documente aussi les liens coloniaux/négriers de plusieurs fondateurs (Journu-Auber membre du Club Massiac, Le Couteulx 6,8 % de la traite havraise, Barrillon, Hottinguer).",
    limits: "Acte notarié exact de cession de l'Hôtel Massiac entre le marquis de Massiac et Jean Godard (1791–1796) encore non vérifié.",
    excerpts: [
      {
        label: "La volte-face rhétorique entre 1803 et 1806 (Le Moniteur)",
        locator: "14 avr. 1803 vs 12 & 22 avr. 1806",
        text: "Avril 1803 : « l'autorité publique n'est pour rien dans la banque » (promesse d'indépendance absolue pour justifier le monopole).\n12 avril 1806 (Regnaud de Saint-Jean d'Angély) : dénonce les « frippiers de Banque » et une « oligarchie commerciale » ; « la propriété est à l'État […] autant qu'aux actionnaires ».\n22 avril 1806 (Gillet-Lajaqueminière, orateur du Tribunat) : dénonce une « véritable république financière dans un État »."
      }
    ]
  },
  {
    id: "BF-027",
    title: "Contre-champ : La Banque d'Angleterre en guerre (Bank Restriction Act 1797–1821 & Bullion Report 1810)",
    cote: "37 Geo. 3 c. 45 (3 mai 1797) · Bullion Report (8 juin 1810) · Grands livres BoE 1696–2019",
    depot: "Bank of England Archives / Parliamentary Papers (Dossier 00, analyse 04)",
    date: "1797–1821",
    period: "1800-1815",
    nature: "Statuts, séries statistiques officielles BoE & rapport parlementaire",
    layer: "trace",
    status: "lu",
    url: "https://www.bankofengland.co.uk/statistics/research-datasets",
    summary:
      "Londres suspend la convertibilité or pendant 24 ans (1797–1821) avec une inflation contenue (+33,3 % sur 1797–1815, soit +1,61 %/an) et une décote maximale du billet de -29,2 % (août 1813), tout en portant la dette publique à £888,7 M (~22,4 Mds F = 18× la dette perpétuelle française) grâce au Parlement, à l'Income Tax (1799) et aux Consols 3 %.",
    limits: "Modèle de crédibilité institutionnelle parlementaire impossible à transposer tel quel dans la France post-assignats.",
    excerpts: [
      {
        label: "Le paradoxe du contre-champ Londres vs Paris (1797–1815)",
        locator: "Dossier 00, analyse 04 — synthèse chiffrée BoE / BdF",
        text: "Banque d'Angleterre (1694, gouvernance 100 % élue) : inconvertible 24 ans, circulation 407–658 M F, couverture or 7,9 % en 1815, dette souveraine ~22,4 Mds F à 4,2–5,25 %.\nBanque de France (1800, capturée en 1806) : convertible métallique, circulation 11–134 M F, dette perpétuelle ~1,26 Md F, financée par >26 % de contributions extérieures puis 343,3 M d'avances en 1813."
      }
    ]
  },
  {
    id: "BF-028",
    title: "Vincent Gobin (HAL 2025) — Les admissions à l'escompte (1800–1803) & note Mollien (AN AF/IV/1070)",
    cote: "V. Gobin, hal-05148792 & hal-05148835 (juil. 2025) · citant AN AF/IV/1070 (Mollien, 14 janv. 1803, p. 19) & PVCG 1800–1803",
    depot: "HAL (libre accès) / Archives nationales AF/IV/1070 / SPAHI",
    date: "1800–1803 (publié 2025)",
    period: "1800-1815",
    nature: "Étude académique en libre accès citant archives primaires (secondaire_a_verifier)",
    layer: "interpretation",
    status: "lu",
    url: "https://hal.science/hal-05148792v1/file/V.%20Gobin%20-%20Admissions%20BdF%201.pdf",
    secondaryUrl: "https://hal.science/hal-05148835v1",
    summary:
      "Mesure le fonctionnement réel du Comité d'escompte en 1800–1803 : taux de refus grimpant de 42 % (An VIII) à 61 % (An IX) et 79 % (An X : >1,5 Md rejeté pour 443 M admis), crédit réservé aux actionnaires (5 000 F par action en 1801) avant l'interdiction de l'art. 7 en 1803, et auto-escompte massif des régents dénoncé par Mollien (4 M F pour un seul régent, 2,7 M F pour un autre).",
    limits: "Chiffres et citations tirés des deux articles HAL de Vincent Gobin (2025) : les pièces originales AN AF/IV/1070 et les registres d'escompte restent à contrôler directement en salle.",
    excerpts: [
      {
        label: "Mollien dénonce l'auto-escompte des régents (14 janvier 1803)",
        locator: "AN AF/IV/1070, Troisième note sur la banque, p. 19 (via Gobin 2025, 2/2, p. 1)",
        text: "Une banque serait une entreprise hasardeuse si tel régent continuait d'obtenir sur sa signature par acceptation, une avance de 4M, tel autre, une avance de 2M 700'000fr."
      }
    ]
  },
  {
    id: "BF-029",
    title: "Registre d'émargements des dividendes (2e semestre 1808) — Actionnaires & part de Napoléon",
    cote: "Archives de la Banque de France, registre d'émargements 2e sem. 1808 (cité par L. Bergeron 1978 & A. Plessis 2000)",
    depot: "SPAHI — Banque de France (non encore ouvert en salle)",
    date: "2e semestre 1808",
    period: "1800-1815",
    nature: "Registre d'actionnaires (statut strict : secondaire_a_verifier via Bergeron & Plessis)",
    layer: "interpretation",
    status: "localise",
    url: "https://elischolar.library.yale.edu/cgi/viewcontent.cgi?article=2041&context=ypfs-documents2",
    summary:
      "Selon le dépouillement du registre d'émargements du 2e semestre 1808 rapporté par Louis Bergeron (1978) et Alain Plessis (2000), le 1er actionnaire est un fonds hollandais (1 260 actions), le 2e Nicolas Clary (1 170), le 3e Napoléon Ier (1 000 actions, dont 400 achetées par Gaudin en avril 1808), tandis que les dirigeants de la Banque ne détiennent ensemble que ~6,7 % du capital (~5 000 actions).",
    limits:
      "IMPORTANT — Donnée de seconde main (secondaire_a_verifier) : nous n'avons pas ouvert nous-mêmes le registre d'émargements original au SPAHI ni les bordereaux de transfert de Gaudin. À contrôler sur la pièce originale en salle de lecture.",
    excerpts: []
  },
  {
    id: "BF-030",
    title: "Comptes rendus annuels 1800–1813 (Le Moniteur universel & Recueil Goldsmith — Chantier 6)",
    cote: "Gazette nationale ou Le Moniteur universel (1800–1814, Internet Archive) & L. Goldsmith (e-rara) — 10/16 exercices contrôlés",
    depot: "Internet Archive / ETH-Bibliothek Zürich (e-rara.ch)",
    date: "1800–1814 (AG oct. 1800 à janv. 1814)",
    period: "1800-1815",
    nature: "Comptes rendus imprimés d'époque (primaire_lu sur 10/16 exercices)",
    layer: "trace",
    status: "lu",
    url: "https://archive.org/details/gazettenationale18031panc",
    secondaryUrl: "https://www.e-rara.ch/zut/content/titleinfo/9131684",
    summary:
      "Contrôle primaire direct de 8 exercices supplémentaires (An VIII, An IX, An X, An XI, An XII, 1811, 1812 partiel, 1813 + complément 1er sem. 1807), portant à 10/16 les exercices vérifiés sur pièce. Confirme Courtois (1881) à 100 % sur les dividendes (10/10) et au 1/10e de M sur les escomptes Paris, tout en révélant le capital effectif inférieur au nominal (34 734 actions en An XII, 45 000 en 1807), les rachats d'actions propres dès 1811/1813 et l'aveu de Jaubert/Martin (27 janv. 1814) sur les 75 M d'effets publics fournissant « la majeure partie du dividende ».",
    limits:
      "6 exercices restent absents en texte intégral hors Gallica (An XIII, An XIV–1806, 1809, 1810, 1814, 1815 — à ouvrir sur Gallica cb327033321/date).",
    excerpts: [
      {
        label: "Aveu primaire du 27 janvier 1814 (exercice 1813)",
        locator: "AG du 27 janv. 1814 (Jaubert & censeur Martin, Le Moniteur)",
        text: "Le portefeuille commercial est tombé entre 10 et 19 millions tandis que les effets du gouvernement montent jusqu'à 75 millions (54 M fin 1813), produisant « la majeure partie du dividende ». Au 18 janvier 1814, la circulation est ramenée à 38,33 M face à 14,35 M d'espèces, sous rationnement à 500 000 F/jour."
      }
    ]
  },
  {
    id: "BF-031",
    title: "Le siècle central (1815–1914) : 1848, 1857, Commune de 1871, 1897 & richesse des participants",
    cote: "DFIH (1815–1913) · Fournier de Flaix (JSFS 1880) · Neymarck (JSFS 1893–1920) · Bouvier (Annales 1988) · Plessis (1982, 1985) — analyse 17",
    depot: "Numdam / Persée / DFIH / Législation BdF",
    date: "1815–1914",
    period: "transversal",
    nature: "Séries boursières & bilans primaires + synthèse Bouvier/Plessis",
    layer: "trace",
    status: "lu",
    url: "https://www.persee.fr/doc/ahess_0395-2649_1988_num_43_4_283531",
    secondaryUrl: "https://www.numdam.org/item/JSFS_1880__21__213_0.pdf",
    summary:
      "Documente l'inversion de 1806 sur un siècle de franc-or sans inflation : monopole national par absorption des 9 banques départementales (1848), doublement du capital à 182,5 M (1857), Commune de 1871 (16,69 M à la Commune vs 257–315 M à Versailles) et jackpot de 1871–1874 (dividendes jusqu'à 350 F net = 227,1 M en 4 ans ; pic du cours à 6 880 F en oct. 1881), puis reprise fiscale républicaine dès 1897 (18,13 M prélevés par l'État en 1913 ≈ 50 % des dividendes nets).",
    limits: "Les séries de cours, dividendes, actionnaires et redevances proviennent de sources primaires statistiques (DFIH, JSFS, comptes rendus) ; les fortunes successorales XIXe (James de Rothschild ~193 M, Greffulhe 71 M) reposent sur travaux historiques (Ferguson, Plessis — secondaire_a_verifier ; Alphonse de Rothschild 1905 et Eugène Schneider 1875 restent à relever sur DQ7).",
    excerpts: [
      {
        label: "Le partage du surplus au bout d'un siècle (1897–1913)",
        locator: "Analyse 17 — JSFS 1906 & Neymarck 1914",
        text: "Cours de l'action en franc-or : 1 228 F (1815) → 3 890 F (1845) → 6 880 F (oct. 1881) → 4 655 F (1913). Dividendes records 1871–1874 : 270 F, 320 F, 350 F net, 285 F net. Mais dès 1897 la République prélève une redevance croissante : 50,13 M sur 1897–1907, puis 18,13 M en 1913 face à 36,50 M de dividendes nets."
      }
    ]
  },
  {
    id: "ARC-003",
    title: "Archives étrangères — Axe Londres & Amsterdam (1796–1815) : Administratiekantoor 1804, Baring NP/1/B8 & Bank of England",
    cote: "Stadsarchief Amsterdam Toegang 735 (Hope & Co.) · Baring Archive NP/1/B8, B19–20, A19/05 · BoE G4/31–32 · Hansard mai 1811 — analyse 18",
    depot: "Stadsarchief Amsterdam / The Baring Archive / Bank of England / BL / TNA",
    date: "1803–1817",
    period: "1800-1815",
    nature: "Archives financières étrangères (inventaires officiels, Preservica & Hansard)",
    layer: "trace",
    status: "lu",
    url: "https://baring.access.preservica.com/",
    secondaryUrl: "https://www.amsterdam.nl/stadsarchief/stukken/geld/louisiana-purchase/",
    summary:
      "Résout le mystère du 1er actionnaire hollandais de 1808 (1 260 actions) : c'est un administratiekantoor fondé le 22 oct. 1804 par Buys en Kerkhoven, Tideman et Blancke émettant des certificats au porteur cotés à la Bourse d'Amsterdam (Clary et Napoléon restent donc les deux plus gros actionnaires individuels). Établit aussi qu'Alexander Baring siégeait comme Directeur de la Bank of England (1805–1817) tout en pilotant le Plan « SD » (NP/1/B8) qui alimentait à la fois les subsides français via Amsterdam et la refrappe de Bank Dollars à Londres (pic d'encaisse BoE à £7,86 M en 1808).",
    limits: "Les cartons physiques d'Amsterdam (Toegang 735 « Account X »), Baring NP/1/B8 et TNA FO 27 / HCA 32 restent à dépouiller sur place.",
    excerpts: [
      {
        label: "Double jeu londonien et fonds hollandais d'Amsterdam",
        locator: "Analyse 18 — Baring NP/1/B8 & Mémorial / Bourse d'Amsterdam",
        text: "22 octobre 1804 : fondation du Comptoir van Administratie van Fransche Bank-Aktiën (Buys en Kerkhoven, Tideman, Blancke), certificats cotés f 620–630 en déc. 1811 et encore payant dividende en 1860.\n1805–1808 : Alexander Baring, Directeur de la Bank of England, pilote avec Hope & Co. et Lord Grenville (NP/1/B8 & B19–20) le transport des piastres de Veracruz par frégates royales (HMS Resistance…)."
      }
    ]
  },
  {
    id: "ARC-004",
    title: "Archives étrangères — Axe Espagne & Suisse (1785–1818) : 6 mémoires Banco de San Carlos, BPUN MS 1192 & StAZH Z 1256",
    cote: "Banco de España repositorio.bde.es (17624, 20251–20255) · AHN Estado leg. 3446/1 · BPUN MS 1192 (327 lettres) · StAZH Z 1256 (Hottinger) — analyse 19",
    depot: "Archivo Histórico del Banco de España / AHN Madrid / BPUN Neuchâtel / StAZH Zurich",
    date: "1769–1818",
    period: "1800-1815",
    nature: "Mémoires imprimés de procès numérisés & inventaires suisses/espagnols",
    layer: "trace",
    status: "lu",
    url: "https://repositorio.bde.es/",
    secondaryUrl: "https://fbtee.westernsydney.edu.au/stn/interface/browse.php?id=cl1684&t=client",
    summary:
      "Les 6 mémoires imprimés du procès San Carlos / Le Couteulx numérisés par le Banco de España tranchent l'énigme : le litige de 1805–1809 naît d'une spéculation financière ratée de 1788–1791 (31 M réaux d'effets publics français, perte >10 M, tranchée par Cabarrús en 1809) — l'avance royaliste de 1792–1793 via Ocáriz (AHN 3446/1) existe en parallèle mais sert d'habillage politique à Le Couteulx en nov. 1814. Côté suisse, cotes vérifiées sur les bases arrière de Perregaux (327 lettres BPUN MS 1192), Mallet (Genève), Delessert (Vaud) et Hottinguer (StAZH Z 1256).",
    limits: "Les legajos manuscrits AHBE/AHN et les correspondances manuscrites BPUN MS 1192 et StAZH Z 1256 restent à consulter sur place.",
    excerpts: [
      {
        label: "Verdict espagnol sur l'affaire Le Couteulx & bases arrière suisses",
        locator: "Analyse 19 — repositorio.bde.es & FBTEE cl1684 / StAZH Z 1256",
        text: "Le procès Banco de San Carlos / Le Couteulx (1805–1809) porte sur une spéculation de 31 M réaux d'effets publics français (1788–1791), distincte de l'avance politique Ocáriz de 1792–1793 (AHN Estado 3446/1) invoquée par Le Couteulx en nov. 1814. En Suisse, le réseau protestant (Neuchâtel, Genève, Zurich StAZH Z 1256) fournit capital, culture anti-Law et bases de repli."
      }
    ]
  },
  {
    id: "P2-005",
    title: "Séries statistiques officielles 1924–1936 (Webstat Banque de France & FRASER Tables 165 / 173)",
    cote: "Webstat BdF (Taux d'escompte) · Federal Reserve Banking and Monetary Statistics 1914–1941 (pp. 641–643) · DFIH",
    depot: "Banque de France / FRASER (St. Louis Fed) / DFIH",
    date: "1924–1936 (publié 1943)",
    period: "1924-1936",
    nature: "Série statistique primaire officielle (primaire_lu)",
    layer: "trace",
    status: "lu",
    url: "https://fraser.stlouisfed.org/title/banking-monetary-statistics-1914-1941-38",
    secondaryUrl: "https://webstat.banque-france.fr/",
    summary:
      "Série annuelle complète 1924–1936 (change F/£, taux d'escompte exacts au jour près, encaisse-or, billets, avances à l'État). Démontre que les deux tiers de l'hémorragie d'or (-20,70 sur -32,52 Mds, de 82,64 à 50,11 Mds) surviennent AVANT les élections de mai 1936, et documente le matraquage des taux de mai 1935 (2,5 % → 6 % en 5 jours).",
    limits: "Deux ruptures comptables de parité-or à marquer explicitement : 25 juin 1928 (65,5 mg) et 1er octobre 1936 (43–49 mg). En 1935–1936, les bons du Trésor réescomptés (jusqu'à 12,21 Mds) sont cachés dans le portefeuille commercial.",
    excerpts: [
      {
        label: "Chronologie des chocs de taux (Webstat BdF, primaire_lu)",
        locator: "1926, 1934, 1935, 1936",
        text: "31 juil. 1926 : 7,5 % (pic absolu) · 8 févr. 1934 (48 h après l'émeute du 6 févr.) : 3,0 % · 23–28 mai 1935 (crise Flandin) : 2,5 % → 3 % → 4 % → 6,0 % en 5 jours · 25 nov. 1935 : 6,0 % · 6 mai 1936 (3 jours après la victoire du Front populaire) : 6,0 % · 15 oct. 1936 (post-dévaluation) : 2,0 %."
      }
    ]
  },
  {
    id: "P2-006",
    title: "Finance internationale (1924–1936) : Emprunt Morgan, Pompe à or (7 % → 27 %), BRI Bâle (1930) & Accord tripartite (1936)",
    cote: "FRASER (Federal Reserve Bulletin 1924, 1932, 1936) · FRUS 1936 · Statuts BRI 1930 · Hansard 11 juil. 1939 · analyse 15",
    depot: "FRASER / Avalon Project / BIS Archives / Bank of England War History",
    date: "1924–1939",
    period: "1924-1936",
    nature: "Sources primaires internationales (FRB, FRUS, statuts BRI) & synthèse historiographique",
    layer: "trace",
    status: "lu",
    url: "https://fraser.stlouisfed.org/title/federal-reserve-bulletin-62",
    secondaryUrl: "https://www.bis.org/about/history.htm",
    summary:
      "Sort le Pôle 2 du cadre franco-français : conditions budgétaires de J.P. Morgan en mars 1924 (100 M $, double décime +20 %), circuit USA → Allemagne (Dawes/Young) → France → USA (Mellon–Bérenger 4,23 Mds $), duel Moreau/Montagu Norman, part française de l'or mondial passant de 7 % à 27 % (1927–1932, Irwin 2012), perte de 2,35 Mds F le 21 sept. 1931, BRI de Bâle (23,1 t d'or tchécoslovaque transférées en mars 1939) et accord tripartite du 25 sept. 1936.",
    limits: "Combine textes primaires lus (FRB, FRUS, statuts BRI, Hansard) et travaux de référence (Irwin 2012, Accominotti 2009, Toniolo 2005, Schuker).",
    excerpts: [
      {
        label: "Les cinq ressorts internationaux du franc (1924–1936)",
        locator: "Analyse 15 — synthèse sourcée",
        text: "Mars 1924 : crédit J.P. Morgan de 100 M $ (double décime +20 % exigé) ramenant la livre de 117,10 F à 65,05 F.\n1927–1932 : la part de la France dans l'or mondial bondit de 7 % à 27 % (« French Gold Sink », Irwin 2012).\n21 sept. 1931 : sortie britannique de l'or → perte de 2,35 Mds F sur les £62 M de la Banque de France.\n25 sept. 1936 : accord tripartite Londres–Washington–Paris encadrant la dévaluation du Front populaire (primauté des Trésors sur les banques centrales)."
      }
    ]
  },
  {
    id: "P2-007",
    title: "Matrice 1911–1924 : Conventions secrètes (11 nov. 1911), loi du 5 août 1914 & Convention François-Marsal (1920)",
    cote: "JO Sénat 4 août 1914, 22 avr. & 30–31 déc. 1920 · FRASER BMS Tables 165 & 173 · JSFS 1921 (p. 173) · SGF prix de gros",
    depot: "Sénat / FRASER / Numdam (analyse 14)",
    date: "1911–1924",
    period: "1924-1936",
    nature: "Lois, conventions, débats parlementaires & séries primaires (primaire_lu)",
    layer: "trace",
    status: "lu",
    url: "https://fraser.stlouisfed.org/title/banking-monetary-statistics-1914-1941-38",
    summary:
      "Explique comment la Grande Guerre détruit les 111 ans du franc germinal : conventions secrètes du 11 nov. 1911 (2,9 Mds à 1 %), loi du 5 août 1914 (cours forcé, plafond 6,8 → 12 Mds), explosion des petites coupures 5/10/20 F (de 2 M à 4,62 Mds : le billet entre dans la poche de tous), collecte de ~2,5 Mds d'or engagés à Londres, 4,87 Mds de « bons russes », et piège François-Marsal (29 déc. 1920 : -2 Mds/an, plafond gelé à 41 Mds) déclenchant les faux bilans dès le 13 mars 1924 sous Poincaré.",
    limits: "Combine actes parlementaires et séries FRASER/SGF lus directement (primaire_lu) avec les analyses de Blancheton (2005, 2014) et Duchaussoy & Monnet (2019).",
    excerpts: [
      {
        label: "La bombe programmée de 1911–1920",
        locator: "Analyse 14 — Tableau 4A & 4B",
        text: "1913 → 1924 : billets de 5,71 à 40,60 Mds (×7), prix de gros SGF de 102,1 à 520,2 en 1920 puis 498,8 en 1924 (×5), livre de 25,25 F à 84,35 F (pic 117,10 F). Les faux bilans commencent dès le 13 mars 1924 (sous Poincaré), avant même la victoire du Cartel des gauches."
      }
    ]
  }
]

export const BANQUE_DE_FRANCE_INQUIRY: InquiryMeta = {
  slug: "banque-de-france-1796-1945",
  title: "Banque de France · 1796–1945",
  subtitle: "Dossier 01 — Autonomie relative, rentes privées et bras de fer avec l'État : de la Caisse des comptes courants (1796) à la nationalisation (1945)",
  periodLabel: "1796–1945 · Dossier 01 instruit — verdict provisoire",
  updatedAt: "2 décembre 2026",
  question:
    "La Banque de France a-t-elle dicté sa loi à l'État, ou l'État l'a-t-il mise sous tutelle — et quel est le pouvoir réel du capital financier derrière les procès-verbaux ?",
  indicator:
    "Part des avances au Trésor face aux escomptes commerciaux + refus ou pressions datés sur PV originaux + rendement des actionnaires, fortunes notariales et bulletins secrets de police.",
  decidabilityRule:
    "Un pouvoir ne se lit pas dans un organigramme : il se prouve par un refus ou une offensive politique datée ayant produit un effet mesurable, ou par des concours consentis hors conditions de marché.",
  commensurabilityNote:
    "Les deux pôles ne sont pas directement commensurables sur trois dimensions : (1) régime monétaire (bimétallisme germinal convertible à vue contre cours forcé puis étalon de change-or) ; (2) marché de refinancement (comptoir parisien en coupures de 500 F contre dette flottante BDN, banques de dépôts et marchés Londres/New York) ; (3) doctrine de banque centrale (comptoir d'escompte privé contre gardienne nationale de la parité insérée dans le jeu Fed/BoE/BRI). Le même indicateur ne mesure donc pas la même chose aux deux dates : on compare un déplacement de régime, pas deux objets identiques.",
  thesisOfficial:
    "Mémoire institutionnelle (Villeroy de Galhau 2025, Crétet 1806, Sénat 1993) : Napoléon a conçu et créé la Banque le 18 janvier 1800 comme une « masse de granit », puis renforcé l'influence de l'État en 1806 dans une continuité de gouvernance sur 225 ans.",
  thesisCounter:
    "Contre-récits radicaux (Guillemin 1969, Lacroix-Riz 2012–2018) : cadeau de Bonaparte aux banquiers de Brumaire (« en 1802 »), la Banque aurait exercé une « dictature stricto sensu » sur tous les gouvernements — impérial comme républicain — par le refus de ses avances.",
  arc: [
    {
      id: "arc-1",
      period: "1800–1815 · Pôle 1",
      direction: "etat_vers_banque",
      directionLabel: "État → Banque (+ pacte rentier)",
      headline: "Capture exécutive en 1806, quasi-faillite en 1805, avances jusqu'à 317 % en 1814",
      proof: "L'arrêté de 1800 ne crée pas la Banque, mais la loi de 1806 confisque la direction (veto gouverneur art. 19) ; la Banque manque de sombrer deux fois sous le papier d'État, tout en servant ~8 %/an aux actionnaires (Napoléon figurerait au 3e rang en 1808 selon Bergeron/Plessis, registre à contrôler en salle).",
      sourceIds: ["BF-001", "BF-003", "BF-017", "BF-020"]
    },
    {
      id: "arc-2",
      period: "Avril 1925 · Pôle 2A",
      direction: "banque_vers_etat",
      directionLabel: "Banque → État (pression politique)",
      headline: "Démarche à l'Élysée, lettre aux Commissions et publication du bilan réel (43,00 Mds) → chute d'Herriot",
      proof: "Symétrie inverse exacte de 1805 : sans fermer les guichets ni relever l'escompte, la Banque (Robineau, Rothschild, Wendel) fait éclater le dépassement du plafond légal les 6–9 avril 1925 et fait tomber le Cartel le 10 avril.",
      sourceIds: ["P2-001"]
    },
    {
      id: "arc-3",
      period: "Mai–juil. 1936 · Pôle 2B",
      direction: "etat_vers_banque",
      directionLabel: "État → Banque (capitulation & réforme)",
      headline: "Zéro veto (+24 Mds à 2 ‰) puis éviction des 200 familles et des banquiers par la loi du 24 juillet",
      proof: "L'ancienne Régence (dont Rothschild et Duchemin) vote toutes les avances demandées en mai–juin 1936 ; la loi du 24 juillet supprime les 200 familles et exclut les banquiers du Conseil général (propriété privée maintenue jusqu'en 1945).",
      sourceIds: ["P2-002", "P2-003"]
    }
  ],
  verdictPoints: [
    {
      id: "v1",
      title: "1. La Banque naît en 1796, pas d'un décret de Bonaparte — mais l'Empereur la capture en 1806",
      statement:
        "Le projet date de février 1796 et la Banque absorbe en février 1800 la Caisse des comptes courants (8/15 régents, 24,56 M d'actifs). Mais dès 1803 l'État bloque les profits en rentes publiques, et en avril 1806 il confisque la direction exécutive.",
      detail:
        "Aucun pacte secret comptable n'est prouvé avant le 18 Brumaire : les banquiers n'avancent que 3 M sur les 12 M demandés le 24 nov. 1799. En avril 1806, la loi supprime le Comité central, impose un Gouverneur assermenté à droit de veto (art. 19), 3 receveurs généraux régents (art. 9) et le Conseil d'État sans recours (art. 21).",
      sourceIds: ["BF-001", "BF-002", "BF-003", "CAP-001"]
    },
    {
      id: "v2",
      title: "2. Sous l'Empire, le sens de la contrainte est État → Banque (et le capital se déchire en interne)",
      statement:
        "Loin d'imposer sa loi à Napoléon, la Banque frôle deux fois la faillite pour avoir escompté le Trésor (encaisse à ~1,2 M le 23 sept. 1805 ; avances à 317 % des escomptes en 1814), tandis que les capitalistes se livrent trois guerres fratricides.",
      detail:
        "Les fondateurs utilisent l'État pour tuer leurs concurrents parisiens (fermeture militaire du 27 déc. 1802 + art. 30 de 1803 : 102 → ~40 banques), puis Delessert purge Desprez/Récamier en oct.–nov. 1805. Les bulletins de Fouché montrent même la maison Perregaux prise dans la queue aux guichets le 28 sept. 1805.",
      sourceIds: ["BF-017", "POL-002", "CAP-001", "BF-020"]
    },
    {
      id: "v3",
      title: "3. Le vrai bilan des actionnaires : une rente assurée (7,97 %/an) + l'accès au réescompte à 4–5 %",
      statement:
        "Un actionnaire fondateur récupère 1 235 F en cash en 15,5 ans avec un plancher garanti à 6 % même lors de l'invasion de 1814 ; et d'après le registre d'émargements du 2e sem. 1808 cité par Bergeron et Plessis (secondaire_a_verifier, BF-029), les dirigeants ne possèdent que ~6,7 % du capital, derrière un fonds hollandais, Clary et Napoléon.",
      detail:
        "Le vrai profit de la haute banque protestante franco-suisse (pas les Rothschild, absents jusqu'en 1817/1855) tient au Comité d'escompte, au réescompte à 4–5 % (vs 24–36 % sous le Directoire), aux majorats insaisissables et, pour Delessert ou Périer, à la rente industrielle du Blocus.",
      sourceIds: ["BF-004", "BF-019", "CAP-001"]
    },
    {
      id: "v4",
      title: "4. Le renversement de 1925… et son inversion en 1936",
      statement:
        "Le pouvoir de la Banque n'est pas une constante depuis 1800 : fort en avril 1925 (où la publication du vrai bilan de 43,00 Mds renverse Herriot), il s'efface en mai–juin 1936 où l'ancienne Régence vote 24 Mds à 2 ‰ sans poser de veto.",
      detail:
        "La loi du 24 juillet 1936 supprime les 200 familles (1 actionnaire = 1 voix, sans procuration) et exclut expressément les banquiers du Conseil général, neuf ans avant la nationalisation du capital (2 décembre 1945).",
      sourceIds: ["P2-001", "P2-002", "P2-003"]
    },
    {
      id: "v5",
      title: "5. Verdict sur les trois récits confrontés : mémoire officielle, Guillemin, Lacroix-Riz",
      statement:
        "Aucun des trois récits ne sort indemne des pièces brutes — et l'audit des 69 notes d'Annie Lacroix-Riz montre un contraste net entre son prologue non vérifié sur Napoléon et un vrai travail d'archives sur 1936, mais biaisé par 39 % de police, 0 % CAEF et des écarts vérifiés sur PV.",
      detail:
        "La mémoire officielle (Villeroy 2025) lisse la fondation privée et la crise de 1805 ; Guillemin (1969, lu intégralement pp. 86–144) touche juste sur février 1800 mais inverse la loi de 1806 et gonfle taux (9 %) et bénéfices ; Lacroix-Riz écrit « 1802 » et projette à tort un pouvoir dictatorial sur l'Empire.",
      sourceIds: ["BF-015", "BF-016", "BF-022", "BF-023", "P2-002"]
    }
  ],
  doubts: [
    {
      id: "d1",
      title: "Confusion partielle papier privé / papier public avant 1820",
      explanation:
        "Courtois (1881, p. 345) avertit que les comptes publiés avant 1820 mélangent une part des effets gouvernementaux dans le portefeuille « commercial ». Nos ratios 1800–1815 sont des planchers.",
      nextStep:
        "Commander en salle (SPAHI, 9 rue Driant) les Situations générales quotidiennes (1245200215 AR 4 à 469) et le dossier 1069201214 AR 1.",
      sourceIds: ["BF-020", "BF-021"]
    },
    {
      id: "d2",
      title: "Successions nettes et écarts de faillite à trancher aux archives notariales",
      explanation:
        "Les successions nettes globales de Perregaux, Le Couteulx et Mallet ne sont pas encore vérifiées sur pièces ; deux écarts majeurs subsistent dans la littérature (Claude Périer : ~5,8 M vs 3,65–4,65 M ; faillite Récamier : ~21 M vs 9,61 M).",
      nextStep:
        "Vérifier MC/ET/X/882 (Perregaux), MC/ET/XCVIII/878 (Le Couteulx), AP DQ7/5616 (Hottinguer), AP D11U3 33 (Récamier) et BM Grenoble R 90564 (Périer).",
      sourceIds: ["CAP-001"]
    },
    {
      id: "d3",
      title: "46 notes du bordereau Lacroix-Riz (dont 27 notes de police) encore au statut « cité »",
      explanation:
        "9 notes ABF de 1936 ont été confrontées directement aux PV originaux, mais les cartons de police AN F/7 (13983, 12961, 15325, 15343) et APP (GA W2, B 01, B 12, BA 1992) ainsi que les cartons BdF 1069198802 AR 8–20 et 1069199612 AR 7 exigent une visite en salle.",
      nextStep:
        "Lire en ligne les PVCG de mai 1935 (Flandin), juillet 1926 et juin 1928 (Moreau/Poincaré), puis commander SPAHI + CAEF (F/30/213–2516) + AN F/7.",
      sourceIds: ["BF-023", "P2-001", "P2-002"]
    },
    {
      id: "d4",
      title: "6 exercices 1800–1815 restant à contrôler sur Gallica (10/16 désormais en primaire_lu)",
      explanation:
        "Le Chantier 6 (Le Moniteur & Goldsmith sur Internet Archive / e-rara) a fait passer 10 des 16 exercices en primaire_lu (An VIII à An XII, 1807, 1808, 1811, 1812 partiel, 1813), confirmant Courtois à 100 % sur les dividendes. Guillemin (1969) a été lu intégralement. Restent 6 exercices absents hors Gallica : An XIII, An XIV–1806, 1809, 1810, 1814 et 1815.",
      nextStep:
        "Ouvrir dans un navigateur la collection Gallica cb327033321/date pour ces 6 derniers Comptes rendus (notamment les rapports Laffitte de janv. 1815 et janv. 1816).",
      sourceIds: ["BF-005", "BF-019", "BF-020"]
    }
  ],
  milestones: [
    {
      id: "m0",
      date: "29 juin 1796",
      title: "Caisse des comptes courants (Directoire)",
      legalNature: "Société en commandite privée (5 M F)",
      createsBank: "Matrice directe de la Banque de France",
      governance: "Perregaux, Le Couteulx, Mallet, Récamier… — 8 de ses dirigeants deviennent régents en 1800",
      stateLink: "Absorbée les 13–16 févr. 1800 : apporte Hôtel Massiac, personnel, 24,56 M d'actifs et ses billets tamponnés",
      verdictTag: "Naissance réelle (1796)",
      sourceId: "CAP-001"
    },
    {
      id: "m1",
      date: "18 janv. 1800",
      title: "Arrêté du 28 nivôse an VIII",
      legalNature: "Arrêté des Consuls (5 articles)",
      createsBank: "Non — verse les fonds de la Caisse d'Amortissement",
      governance: "Aucune clause de gouvernance",
      stateLink: "Cautionnements des receveurs généraux (moitié compte courant, moitié actions) contre garantie des obligations protestées",
      verdictTag: "Apport public",
      sourceId: "BF-001"
    },
    {
      id: "m2",
      date: "13 févr. 1800",
      title: "Statuts primitifs (24 pluviôse an VIII)",
      legalNature: "Contrat privé, Tribunal de commerce (26 art.)",
      createsBank: "Oui — « Il sera établi une Banque publique… par actions »",
      governance: "100 % privée : 200 actionnaires, 15 régents, Comité central de 3 régents, 0 État",
      stateLink: "Aucun monopole ; méfiance anti-État des négociants attestée par la police les 19 et 23 janv. 1800",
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
      stateLink: "Monopole Paris 15 ans + liquidation légale des concurrents (art. 30) contre dividende plafonné à 6 % et surplus bloqué en rentes 5 % (art. 8–9)",
      verdictTag: "Monopole / dette",
      sourceId: "BF-002"
    },
    {
      id: "m4",
      date: "22 avril 1806",
      title: "Loi du 22 avril 1806",
      legalNature: "Loi impériale (22 articles)",
      createsBank: "Non — proroge le privilège jusqu'en 1843",
      governance: "Capture par l'État : Gouverneur + 2 SG nommés et assermentés, veto absolu (art. 19), 3 receveurs généraux (art. 9), Conseil d'État sans recours (art. 21)",
      stateLink: "Capital doublé à 90 M, dividende déplafonné (6 % + 2/3), sanction boursière immédiate (1 077,50 F le 8 mai)",
      verdictTag: "Capture exécutive",
      sourceId: "BF-003"
    },
    {
      id: "m5",
      date: "16 janv. 1808",
      title: "Décret impérial du 16 janvier 1808",
      legalNature: "Règlement d'administration publique (63 art.)",
      createsBank: "Statuts définitifs maintenus jusqu'en 1936",
      governance: "Tutelle gouvernementale générale ; seul contre-pouvoir : veto unanime des 3 Censeurs sur l'émission de billets (art. 38)",
      stateLink: "Avances sur effets publics légalisées (art. 16), majorats nobles insaisissables (art. 5–7), plancher dividende 6 % garanti (art. 21)",
      verdictTag: "Pacte rentier",
      sourceId: "BF-004"
    },
    {
      id: "m6",
      date: "24 juillet 1936",
      title: "Loi du Front populaire (+ décret 13 août)",
      legalNature: "Loi de réforme de gouvernance (15 art.)",
      createsBank: "Réforme statutaire (sans nationalisation du capital)",
      governance: "Fin des 200 familles (1 actionnaire = 1 voix, sans procuration) ; Conseil de 20 membres excluant les banquiers",
      stateLink: "Réescompte illimité des bons ≤ 3 mois (art. 13) ; propriété privée maintenue jusqu'à la nationalisation du 2 déc. 1945",
      verdictTag: "Fin des 200 familles",
      sourceId: "P2-003"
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
        "L'arrêté du 28 nivôse an VIII (5 articles) ne crée aucune banque : il y dépose les cautionnements des receveurs généraux. Le projet existait dès février 1796, et les statuts du 13 févr. 1800 sont un contrat privé qui absorbe la Caisse des comptes courants (1796).",
      sourceIds: ["BF-001", "BF-015", "CAP-001"]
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
        "Avant 1806, l'État n'avait aucun siège exécutif. La loi du 22 avril 1806 supprime le Comité central élu (art. 10), impose un Gouverneur assermenté à droit de veto absolu (art. 19), 3 receveurs généraux régents (art. 9) et le Conseil d'État sans recours (art. 21). Cinq jours avant Crétet, Fouché note que l'action plonge à 1 077,50 F en Bourse.",
      sourceIds: ["BF-003", "BF-015", "BF-016", "POL-002"]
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
        "De 1800 à avril 1806, il n'existe ni Gouverneur ni Sous-Gouverneurs (création de la loi du 22 avril 1806, après une crise de 1805 entièrement passée sous silence). La Banque de 1800 est une société d'escompte privée sans mandat de « stabilité des prix ».",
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
        "Exact pour l'acte de naissance : les Statuts du 13 février 1800 fondent une société privée sans représentant de l'État sous le nom « Banque de France », et l'arrêté du 18 janvier y apporte les cautionnements des receveurs généraux (5 000 des 7 590 premières actions). Mais la police (19–23 janv. 1800) montre aussi que la façade privée était exigée par la méfiance anti-État du commerce, et la Caisse d'amortissement revend ses actions avec profit dès 1802.",
      sourceIds: ["BF-001", "POL-001", "BF-022"]
    },
    {
      id: "c5",
      targetGroup: "guillemin",
      author: "Henri Guillemin",
      work: "Napoléon tel quel (chap. VI & VIII)",
      workDate: "1969",
      locator: "pp. 87, 109 & 142–144 (lu intégralement)",
      layer: "interpretation",
      quote: "« Ce \"gouverneur\" pour rire [Crétet] […] s'il lui arrivait de prêter à l'État, elle ne le faisait qu'à 9 % […] elle avait eu soin de placer, dès 1806, trois [receveurs généraux] dans son Conseil […] en 1808, 6 500 000 F de bénéfice. »",
      verdict: "refute",
      verdictLabel: "Inversion de 1806 & erreurs chiffrées",
      analysis:
        "La lecture intégrale du livre corrige notre premier jugement : Guillemin suit bien la Banque jusqu'en 1814. Mais il inverse la loi du 22 avril 1806 (c'est Napoléon qui impose les 3 receveurs généraux à l'art. 9 et le veto du gouverneur à l'art. 19 ; l'action plonge à 1 077,50 F le 8 mai 1806), se trompe sur le taux des prêts à l'État (4–6 %, jamais 9 %), gonfle le bénéfice 1808 (5,40 M au CR original, non 6,5 M), décale la date initiale (« 6 février ») et omet la confiscation de Desprez (6 avr. 1806).",
      sourceIds: ["BF-003", "BF-019", "BF-020", "POL-002", "BF-022"]
    },
    {
      id: "c6",
      targetGroup: "lacroix_riz_1800",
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
      targetGroup: "lacroix_riz_1800",
      author: "Annie Lacroix-Riz",
      work: "Léon Blum haïssait-il la finance ? & Cause commune",
      workDate: "2012–2018",
      locator: "PDF p. 8",
      layer: "interpretation",
      quote: "« La république française vivait, comme la monarchie ou l'Empire, sous la dictature stricto sensu du “gouvernement de la Banque de France”. Sans les “avances au Trésor” par lui consenties, aucun gouvernement ne pouvait subsister… »",
      verdict: "refute",
      verdictLabel: "Démenti sur l'Empire (1805–1814)",
      analysis:
        "Directement réfuté pour 1800–1815 : (1) la loi du 22 avril 1806 soumet la Banque au Gouverneur impérial (veto art. 19) et au Conseil d'État (art. 21) ; (2) le PV du 24 sept. 1805 montre la Banque vidée à ~1,2 M F d'encaisse par son empressement à escompter le Trésor ; (3) en 1811–1814, les avances au Trésor explosent jusqu'à 343,3 M F et 317 % des escomptes commerciaux. Projection rétroactive de 1925 sur l'Empire.",
      sourceIds: ["BF-003", "BF-017", "BF-020", "BF-023"]
    },
    {
      id: "c8",
      targetGroup: "lacroix_riz_1936",
      author: "Annie Lacroix-Riz",
      work: "Léon Blum haïssait-il la finance ? (1936–1937)",
      workDate: "Sept. 2016",
      locator: "p. 6 (n. 44) & pp. 10–11 (n. 78–79)",
      layer: "interpretation",
      quote: "Sortie d'or de -2 738 M au 8 mai 1936 (n. 44) ; déclaration d'Ernest Mallet le 30 juil. 1936 et effectif réduit à 8 présents le 13 août 1936 (n. 78–79).",
      verdict: "confirme",
      verdictLabel: "Faits exacts (mais cotes erronées)",
      analysis:
        "Les chiffres et citations sont confirmés sur les PV originaux (PVCG19360514 p. 1, PVCG19360730 pp. 1–3, PVCG19360813 p. 1). Mais les n. 77–79 citent à tort le « PV 127 » au lieu du Registre 126 (AR 64), et la n. 44 omet la p. 2 du PV où Tannery rend compte des mesures anti-spéculation imposées aux banques de la place.",
      sourceIds: ["P2-002", "BF-023"]
    },
    {
      id: "c10",
      targetGroup: "lacroix_riz_1936",
      author: "Annie Lacroix-Riz",
      work: "Léon Blum haïssait-il la finance ? (1936–1937)",
      workDate: "Sept. 2016",
      locator: "p. 10 (n. 80)",
      layer: "interpretation",
      quote: "Création du Comité permanent par « l'article III » de la loi du 24 juillet 1936 ; achats d'actions avec procurations pour conserver le contrôle des futures assemblées générales.",
      verdict: "erreur_factuelle",
      verdictLabel: "Article faux + omission du décret",
      analysis:
        "Lu sur le texte officiel (Législation BdF, pp. 207–211) : le Comité permanent relève de l'article 11 (non III), et le décret d'application du 13 août 1936 (art. 8) interdit expressément tout vote par procuration (« sans pouvoir se faire représenter »), rendant inopérante la manœuvre supposée.",
      sourceIds: ["P2-003", "BF-023"]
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
      grade: "primaire_lu",
      regime: "Statuts privés (libre)",
      note: "Contrôle primaire (Le Moniteur, BF-030) : escomptes 111,82 M, encaisse 7,0–11,9 M, dividende 50 F + 45 F réserve. Ouverture le 20 févr. 1800 après fusion de la Caisse des comptes courants.",
      sourceIds: ["BF-001", "BF-030", "BF-020", "POL-001"]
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
      grade: "primaire_lu",
      regime: "Statuts privés (libre)",
      note: "Contrôle primaire (BF-030) : escomptes 205,61 M aux tableaux (243 M annoncés au discours), dividende 100 F. Concurrence vive de la Caisse d'escompte du commerce (153 M).",
      sourceIds: ["BF-030", "BF-020", "CAP-001"]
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
      grade: "primaire_lu",
      regime: "Statuts privés (libre)",
      note: "Contrôle primaire (BF-030) : dividende 90 F et réserves confirmés ; fermeture militaire de la Caisse d'escompte du commerce le 27 déc. 1802.",
      sourceIds: ["BF-030", "BF-020", "CAP-001"]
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
      grade: "primaire_lu",
      regime: "Loi 14 avr. 1803 (monopole)",
      note: "Contrôle primaire (BF-030) : escomptes 510,89 M et pic de dividende de tout l'Empire (113,71 F = 11,37 %) confirmés ; liquidation légale des concurrents (art. 30).",
      sourceIds: ["BF-002", "BF-030", "BF-020"]
    },
    {
      exercise: "An XII",
      yearLabel: "1804",
      capitalNominalM: 45.0,
      capitalNote: "Capital effectif vérifié : 34 734 / 34 944 actions (non 45 000, primaire_lu)",
      commercialDiscountsM: 503.3,
      treasuryAdvancesM: 175.7,
      ratioPct: 34.9,
      specieMinM: 5,
      specieMaxM: 25,
      notesMaxM: 70,
      dividendF: 80,
      dividendAnnualizedPct: 8.0,
      shareHighF: 1187.5,
      grade: "primaire_lu",
      regime: "Plafond 8 % (art. 8 loi 1803)",
      note: "Contrôle primaire (BF-030) : escomptes 503,26 M, dividende 80 F, réserve cumulée 108,77 F/action ; forte hausse des avances au Trésor (34,9 %).",
      sourceIds: ["BF-002", "BF-030", "BF-020"]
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
      note: "Encaisse effondrée à ~1,2 M F le 23 sept. 1805 (primaire_lu) ; rationnement dès le 24 sept. ; arrestation des 2 commissionnaires de Perregaux le 28 sept. (Fouché) ; faillite Récamier le 12 nov.",
      sourceIds: ["BF-017", "POL-002", "BF-020"]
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
      note: "Escomptes au commerce divisés par deux (-49 %) ; levée du rationnement le 25 janv. 1806 (primaire_lu) ; loi de tutelle le 22 avril ; chute de l'action à 1 077,50 F le 8 mai (Fouché).",
      sourceIds: ["BF-003", "BF-018", "POL-002", "BF-020"]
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
      grade: "primaire_lu",
      regime: "Tutelle 1806 + Caisse de service",
      note: "Contrôle primaire complet (AG 17 oct. 1807 + CR 19 janv. 1809, BF-019 & BF-030) : 1er sem. 39 F + 2e sem. 43 F = 82 F sur 45 000 actions. Rente 5 % au pic impérial (93,40 F = 5,35 %).",
      sourceIds: ["BF-019", "BF-030", "BF-020"]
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
      note: "Contrôle primaire complet (CR 19 janv. 1809, BF-019) : escomptes 557,49 M, bénéfice net 5,40 M, rentes 5 % = 1,125 M/an. Dilution du dividende (part de Napoléon : voir BF-029, secondaire_a_verifier).",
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
      grade: "primaire_lu",
      regime: "Tutelle — rechute fiscale",
      note: "Contrôle primaire (BF-030) : escomptes 391,2–391,4 M, dividende 66 F, aveu primaire de détention d'actions propres ; reprise brutale des avances au Trésor (41,3 %).",
      sourceIds: ["BF-030", "BF-020"]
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
      grade: "mixte",
      regime: "Tutelle — guerre de Russie",
      note: "Contrôle primaire partiel (BF-030 : dividendes 69,75 F, réserves, comptoirs et emménagement Hôtel de Toulouse lus ; escomptes Paris à vérifier sur image) ; avances à 64 %.",
      sourceIds: ["BF-030", "BF-020"]
    },
    {
      exercise: "1813",
      yearLabel: "1813",
      capitalNominalM: 90.0,
      capitalNote: "Aveu primaire de 10 960 + 2 000 actions propres détenues par la Banque (AG 27 janv. 1814)",
      commercialDiscountsM: 640.4,
      treasuryAdvancesM: 343.3,
      ratioPct: 53.6,
      specieMinM: 12,
      specieMaxM: 39,
      notesMaxM: 95,
      dividendF: 75.5,
      dividendAnnualizedPct: 7.55,
      grade: "primaire_lu",
      regime: "Tutelle — campagne d'Allemagne",
      note: "Contrôle primaire (AG 27 janv. 1814, BF-030) : escomptes 640,45 M, dividende 75,50 F, mais Jaubert et le censeur Martin avouent que le portefeuille commercial est tombé à 10–19 M pendant que les effets du gouvernement (jusqu'à 75 M) produisent « la majeure partie du dividende » !",
      sourceIds: ["BF-030", "BF-020"]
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
      holder: "Buys en Kerkhoven, Tideman & Blancke",
      role: "Administratiekantoor d'Amsterdam (fondé le 22 oct. 1804)",
      shares: "1 260 actions",
      sharePct: "~1,7–1,8 %",
      note: "Mystère résolu (ARC-003) : non pas un magnat individuel, mais un fonds fiduciaire (Comptoir van Administratie van Fransche Bank-Aktiën) émettant des certificats au porteur cotés à la Bourse d'Amsterdam (f 620–630 en 1811, encore actif en 1860). Sans voix à l'AG (art. 8). Clary et Napoléon restent donc les deux plus gros actionnaires individuels."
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
  genesisSteps: [
    {
      date: "1776–1793",
      title: "La matrice : Caisse d'Escompte",
      detail: "Turgot, Panchaud, Le Couteulx, Laffon-Ladébat : première expérience d'escompte à 3 signatures et de billets parisiens, liquidée par la Convention en 1793.",
      sourceIds: ["CAP-001", "BF-010"]
    },
    {
      date: "Février 1796",
      title: "Le projet avorté de banque nationale sous le Directoire",
      detail: "Déjà porté par Laffon-Ladébat, Le Couteulx, Perregaux et Claude Périer (doté de 883 M de biens nationaux), mais renversé au Conseil des Cinq-Cents le 27 février 1796.",
      sourceIds: ["CAP-001"]
    },
    {
      date: "29 juin 1796",
      title: "Naissance de la Caisse des comptes courants",
      detail: "Perregaux, Le Couteulx, Mallet, Récamier créent une société privée (5 M F). En févr. 1800, elle fusionne dans la Banque de France : locaux (Hôtel Massiac), personnel, 24,56 M d'actifs, billets tamponnés et 8 des 15 premiers régents.",
      sourceIds: ["CAP-001", "BF-001"]
    },
    {
      date: "9 nov. – 4 déc. 1799",
      title: "Le mythe du « pacte secret » du 18 Brumaire",
      detail: "Aucun justificatif comptable n'atteste un financement préalable par Perregaux (papiers brûlés avant 1808). Les avances d'urgence (Collot, 500–800 kF) viennent de munitionnaires ensuite exclus de la Régence ; le 24 nov. 1799, les 12 banquiers parisiens n'avancent que 3 M sur les 12 M demandés par Bonaparte.",
      sourceIds: ["CAP-001"]
    }
  ],
  capitalists: [
    {
      id: "delessert",
      name: "Benjamin Delessert",
      dates: "1773–1847",
      camp: "survivant",
      role: "Régent (1802–1847), banquier & industriel",
      amountM: 11.0,
      amountLabel: "> 11 M F (succession 1847)",
      amountKind: "fortune",
      originAndAssets: "Haute banque lyonnaise/genevoise, filatures de coton à Passy et rente industrielle du sucre de betterave sous le Blocus continental.",
      stateHonors: "Baron d'Empire, Légion d'honneur (décernée par Napoléon dans sa raffinerie de Passy), fondateur de la Caisse d'épargne (1818).",
      archiveNote: "Mène la purge interne contre Desprez en oct.–nov. 1805 ; dénoncé par Bourrienne à Hambourg dans Fouché (nov. 1805).",
      sourceIds: ["CAP-001", "POL-002"]
    },
    {
      id: "perier",
      name: "Claude Périer",
      dates: "1742–1801",
      camp: "survivant",
      role: "Régent fondateur (1800) ; dynastie Casimir Périer",
      amountM: 5.8,
      amountLabel: "~5,8 M F en 1801 (variante 3,65–4,65 M)",
      amountKind: "fortune",
      originAndAssets: "Toiles du Dauphiné, château de Vizille, biens nationaux et 9,55 % (27,5 deniers) des mines d'Anzin dès 1795.",
      stateHonors: "Député au Corps législatif ; ses fils Scipion et Casimir consolident la dynastie jusqu'à la présidence du Conseil (1831).",
      archiveNote: "Écart chiffré à trancher sur l'inventaire conservé à la BM de Grenoble (R 90564).",
      sourceIds: ["BF-001", "CAP-001"]
    },
    {
      id: "hottinguer",
      name: "Jean-Conrad Hottinguer",
      dates: "1764–1841",
      camp: "survivant",
      role: "Régent (1803–1833), banquier zurichois",
      amountM: 4.0,
      amountLabel: "4,0 M F (succession 1841, DQ7/5616)",
      amountKind: "fortune",
      originAndAssets: "Dot de 100 000 £ (1793), haute banque, négoce international, assurances maritimes et incendie.",
      stateHonors: "Baron d'Empire (1810) ; dynastie siégeant à la Régence sur plus d'un siècle.",
      archiveNote: "Déclaration de succession cotée aux Archives de Paris (DQ7/5616, à contrôler en salle).",
      sourceIds: ["CAP-001"]
    },
    {
      id: "perregaux",
      name: "Jean-Frédéric Perregaux",
      dates: "1744–1808",
      camp: "survivant",
      role: "1er président du Comité central (1800–1806)",
      amountM: 1.78,
      amountLabel: "1,78 M F compte créditeur 1808 (+ dot Hortense 1 M F)",
      amountKind: "dot_compte",
      originAndAssets: "Banquier neuchâtelois, banque de dépôt/change, opérations financières pendant la Terreur et le Directoire ; reprend la place via son associé Jacques Laffitte.",
      stateHonors: "Sénateur dès décembre 1799, comte d'Empire ; sa fille Hortense épouse le maréchal Marmont (dot 1 M F + 500 kF donnés par Bonaparte).",
      archiveNote: "Succession nette globale non vérifiée (à relever en MC/ET/X/882) ; papiers personnels brûlés avant sa mort. Pris dans la queue aux guichets le 28 sept. 1805 (Fouché).",
      sourceIds: ["BF-001", "BF-017", "POL-002", "CAP-001"]
    },
    {
      id: "lecouteulx",
      name: "Le Couteulx de Canteleu",
      dates: "1746–1818",
      camp: "survivant",
      role: "Régent fondateur (1800), sénateur",
      amountM: 2.25,
      amountLabel: "Contentieux San Carlos : 17,65 M (2,25 M exigés 1809)",
      amountKind: "creance",
      originAndAssets: "Dynastie marchande rouennaise d'Ancien Régime, commerce atlantique/Cadix/piastres d'Espagne, Caisse d'Escompte (1776), biens nationaux.",
      stateHonors: "Sénateur dès décembre 1799, comte de Fresnelles.",
      archiveNote: "Succession 1818 non vérifiée en sources ouvertes (à relever en MC/ET/XCVIII/878).",
      sourceIds: ["BF-001", "CAP-001"]
    },
    {
      id: "mallet",
      name: "Guillaume Mallet",
      dates: "1747–1826",
      camp: "survivant",
      role: "Régent fondateur (1800–1826)",
      amountM: 0.76,
      amountLabel: "Majorat Chalmassy 7 600 F/an (succession 1826 à relever)",
      amountKind: "dot_compte",
      originAndAssets: "Dynastie bancaire genevoise établie à Paris dès 1713 ; banque de dépôt prudente qui traverse toutes les crises sans faillite.",
      stateHonors: "Baron d'Empire (1810) ; la famille siège encore au Conseil en 1936 (Ernest Mallet !).",
      archiveNote: "Fonds privé aux Archives nationales (57 AQ) et succession 1826 (DQ7) à consulter.",
      sourceIds: ["BF-001", "CAP-001"]
    },
    {
      id: "desprez",
      name: "Médard Desprez",
      dates: "1764–1842",
      camp: "krach",
      role: "Régent & banquier du Trésor (Négociants réunis)",
      amountM: 13.13,
      amountLabel: "Faillite nov. 1807 : 13,13 M F de passif (105 M d'engagements oct. 1805)",
      amountKind: "passif",
      originAndAssets: "Avait accumulé jusqu'à 17,6 % du capital de la Banque de France et escompté massivement le papier public des Négociants réunis.",
      stateHonors: "Disgracié après la crise de 1805 : biens saisis par Napoléon en avril 1806, écarté de la Régence.",
      archiveNote: "Siège encore au Comité d'escompte le 29 janv. 1806 (PVCG18060129, primaire_lu) avant sa liquidation.",
      sourceIds: ["BF-018", "POL-002", "CAP-001"]
    },
    {
      id: "recamier",
      name: "Jacques Récamier",
      dates: "1751–1830",
      camp: "krach",
      role: "Régent fondateur (1800), banquier spéculatif",
      amountM: 21.0,
      amountLabel: "Faillite 12 nov. 1805 : ~21 M passif (variante 9,61 M)",
      amountKind: "passif",
      originAndAssets: "Chapellerie/soierie lyonnaise, banque de crédit risqué ; salon politique (Juliette Récamier) mal vu de Napoléon.",
      stateHonors: "Aucun : Napoléon et les régents prudents refusent de le renflouer en novembre 1805.",
      archiveNote: "Écart entre Stokle/Bergeron (~21 M passif / 4 M réalisable) et Herriot (9,61 M / 8,24 M) à trancher en AP D11U3 33 ; suivi en direct dans Fouché (13–14 nov. 1805).",
      sourceIds: ["BF-001", "POL-002", "CAP-001"]
    },
    {
      id: "ouvrard",
      name: "Gabriel-Julien Ouvrard",
      dates: "1770–1846",
      camp: "hors_regence",
      role: "Munitionnaire (hors Régence), Négociants réunis",
      amountM: 141.5,
      amountLabel: "Débet arrêté par Napoléon : 141–142 M F",
      amountKind: "passif",
      originAndAssets: "Fournitures aux armées, contrat des piastres mexicaines avec l'Espagne ; spéculation colossale financée indirectement via Desprez et la Banque.",
      stateHonors: "Brisé par Napoléon en 1806 : saisies, prison (Sainte-Pélagie, Vincennes). Contre-exemple absolu de la « dictature des financiers sur l'Empereur ».",
      archiveNote: "Ses traites sont refusées à Barcelone dès sept. 1805 (Fouché n° 299).",
      sourceIds: ["POL-002", "CAP-001"]
    }
  ],
  rivalries: [
    {
      id: "riv-1",
      period: "1797–1803",
      title: "Guerre 1 : Élimination par l'État des banques parisiennes concurrentes",
      winners: "Haute banque de la Banque de France (Perregaux, Mallet, Le Couteulx)",
      losers: "Caisse d'escompte du commerce (153 M d'escomptes en an IX), Comptoir commercial, Factorerie",
      mechanism: "Raid bancaire, fermeture militaire de la Caisse d'escompte du commerce le 27 décembre 1802, puis mise à mort légale par l'article 30 de la loi du 24 germinal an XI (14 avril 1803).",
      keyStat: "102 → ~40 maisons bancaires à Paris",
      sourceIds: ["BF-002", "CAP-001"]
    },
    {
      id: "riv-2",
      period: "Oct.–nov. 1805",
      title: "Guerre 2 : Purge interne au Conseil entre haute banque « sage » et munitionnaires",
      winners: "Bloc conservateur (Delessert, Mallet, Hottinguer)",
      losers: "Aventuriers-munitionnaires et banquiers spéculatifs (Desprez, Récamier, Ouvrard, Vanlerberghe)",
      mechanism: "Dans les PV des 2 oct. et 8 nov. 1805 (Bignon et al. 2026), Benjamin Delessert impose la coupure des escomptes extraordinaires contre Desprez et Jame ; la Banque et Napoléon laissent couler Récamier le 12 novembre.",
      keyStat: "19+ maisons parisiennes en faillite",
      sourceIds: ["BF-017", "POL-002", "CAP-001"]
    },
    {
      id: "riv-3",
      period: "1806–1814",
      title: "Guerre 3 : La fracture du Blocus continental",
      winners: "Industrie continentale protégée (sucre de betterave Delessert, mines d'Anzin Périer, filatures Davillier)",
      losers: "Négoce maritime atlantique et armateurs (Bordeaux, Nantes, Marseille)",
      mechanism: "Le Blocus continental ruine les grands ports (le trafic de Bordeaux est divisé par 5) mais crée des rentes protégées de substitution qui font la fortune de Delessert (> 11 M F) et des Périer.",
      keyStat: "Trafic de Bordeaux ÷ 5 vs > 11 M F chez Delessert",
      sourceIds: ["CAP-001"]
    }
  ],
  policeBulletins: [
    {
      id: "pb1",
      date: "19 & 23 janv. 1800",
      period: "1800",
      ref: "AN F/7 · Aulard t. 1, pp. 98, 108",
      title: "Les négociants boycottent toute banque « qui tiendra au gouvernement »",
      quote: "« On ne voit de ressource que dans l'existence d'une banque formée par une association de particuliers et hors de la dépendance du gouvernement. […] Loin d'en préparer le succès, ils insinuent qu'elle ne peut inspirer de confiance, puisqu'elle tiendra au gouvernement. »",
      hiddenTruth: "Explique pourquoi les fondateurs rédigent des statuts 100 % privés trois semaines plus tard : après le traumatisme des assignats, l'ombre de l'État tuait la souscription.",
      caution: "Mesure l'état de l'opinion marchande rapporté par les inspecteurs, pas les négociations privées chez Gaudin.",
      sourceId: "POL-001"
    },
    {
      id: "pb2",
      date: "20 sept. 1805",
      period: "1805",
      ref: "AN AF/IV · Fouché t. 2, n° 281, p. 93",
      title: "D'autres banquiers parisiens exportent le numéraire vers le Rhin",
      quote: "« On signale particulièrement comme se livrant à ces spéculations [exportation de numéraire] les sieurs : Fould, banquier, rue Bergère ; Worms, rue de Bondy ; Brochaud et Fauveau ; Rougemont ; Lowenberg et Vandenbulck ; Deville et Cie. »",
      hiddenTruth: "Pendant que la Banque s'asphyxie faute d'écus, d'autres maisons parisiennes arbitrent l'argent métallique vers la frontière.",
      caution: "Signalement policier nominatif à croiser avec les saisies douanières.",
      sourceId: "POL-002"
    },
    {
      id: "pb3",
      date: "26 sept. 1805",
      period: "1805",
      ref: "AN AF/IV · Fouché t. 2, n° 299, p. 99",
      title: "Fouché vérifie en Espagne les déclarations de la Banque",
      quote: "« La Banque dit n'avoir reçu que 1 800 000 fr. acompte de près de 20 millions d'ordonnances sur les receveurs généraux […] La police a vérifié que ces espèces [4 M de piastres] sont en route, entre Burgos et Vitoria. On a refusé d'escompter les traites d'Ouvrard à Barcelone. »",
      hiddenTruth: "L'Empereur ne croit pas la Régence sur parole : son ministre de la Police recoupe physiquement ses dires jusque sur les routes d'Espagne.",
      caution: "Constatation matérielle d'agents de terrain.",
      sourceId: "POL-002"
    },
    {
      id: "pb4",
      date: "28 sept. 1805",
      period: "1805",
      ref: "AN AF/IV · Fouché t. 2, n° 309, pp. 104–105",
      title: "Pris la main dans le sac : deux commissionnaires de Perregaux arrêtés dans la queue",
      quote: "« Quelques-uns ont été arrêtés, et parmi eux se sont trouvés deux commissionnaires du caissier de M. Perregaux, ayant chacun un billet de 1 000 francs à changer. Le sieur Laffitte, associé de M. Perregaux, s'est présenté pour se disculper et a déclaré que c'était une erreur personnelle du caissier. »",
      hiddenTruth: "Pièce introuvable dans aucun PV : cinq jours après avoir supplié Napoléon de protéger les caisses vides de la Banque, la maison privée du président même de la Banque (Perregaux) fait la queue pour vider les espèces — et Jacques Laffitte accourt au commissariat.",
      caution: "Fait matériel constaté lors d'un contrôle de police devant les guichets.",
      sourceId: "POL-002"
    },
    {
      id: "pb5",
      date: "30 sept. & 3 oct. 1805",
      period: "1805",
      ref: "AN AF/IV · Fouché t. 2, n° 314 & 328, pp. 107, 111",
      title: "Menace sur le pain de Paris, gens de la Cour aux guichets et fuite chez Desprez",
      quote: "« Les approvisionneurs de Paris menaçaient de ne plus amener de blés et de farines à la halle, si on ne leur garantissait le payement en espèces. […] On y voit [dans la queue] des émissaires de divers fonctionnaires, même des personnes attachées à la Cour. Une seconde circulaire, signée Cressac, expédiée des bureaux de M. Desprès, banquier du trésor public, augmente l'inquiétude… »",
      hiddenTruth: "La panique financière touche l'ordre public alimentaire (risque d'émeute frumentaire) et est alimentée par l'entourage impérial lui-même.",
      caution: "Rapport quotidien du préfet de police.",
      sourceId: "POL-002"
    },
    {
      id: "pb6",
      date: "Novembre 1805",
      period: "1805",
      ref: "AN AF/IV · Fouché t. 2, n° 466 & 492–497, pp. 152, 159–161",
      title: "Dénonciation de Delessert à Hambourg et onde de choc de la faillite Récamier",
      quote: "« Delessert et Baguenault ont le plus contribué, dit Bourrienne, à discréditer nos finances à Hambourg. » — « Les faillites immenses annoncées (Récamier…) ont répandu la consternation […] billets à 7–8 p. 100 [de perte] ; actions de la Banque, 1 190 fr. »",
      hiddenTruth: "Les régents sont surveillés jusqu'à l'étranger par la diplomatie impériale ; la faillite d'un régent fondateur fait bondir la décote des billets à 8 %.",
      caution: "Attention : l'accusation de Bourrienne contre Delessert prouve le soupçon transmis à Napoléon, pas sa véracité sans recoupement.",
      sourceId: "POL-002"
    },
    {
      id: "pb7",
      date: "8 mai 1806",
      period: "1806",
      ref: "AN AF/IV · Fouché t. 2, n° 1094, p. 353",
      title: "Cinq jours avant le discours apaisant de Crétet, l'action plonge à 1 077,50 F",
      quote: "« [Inquiétudes] sur les résultats de la nouvelle organisation. On a répandu […] que les régents avaient répondu que le moment n'était pas opportun [pour émettre les nouvelles actions]. Ce qui a fait penser que la liquidation des anciennes actions ne serait pas avantageuse. Actions, 1 077 fr. 50. »",
      hiddenTruth: "Contrepoint boursier direct au discours de Crétet du 13 mai 1806 : loin d'applaudir la loi du 22 avril, les régents freinent l'augmentation de capital et la Bourse sanctionne la capture impériale (-150 F par action en deux mois).",
      caution: "Cours officiels de Bourse + rumeur de place constatée par le préfet.",
      sourceId: "POL-002"
    }
  ],
  pole2Episodes: [
    {
      id: "p2-1925",
      period: "Avril 1925 · Cartel des gauches",
      title: "Le vrai mécanisme du « mur d'argent » : dévoilement comptable et pression politique",
      verdictTag: "Banque → État (prouvé sur PV)",
      summary:
        "Les procès-verbaux originaux des 2, 7 et 8 avril 1925 (Reg. 113, primaire_lu) montrent que la Banque n'a ni fermé ses guichets ni relevé son taux d'escompte — mais elle a déclenché une offensive politique datée qui a renversé le cabinet Herriot en quatre jours.",
      keyFacts: [
        "6 avril 1925 : démarche à l'Élysée du gouverneur Robineau accompagné des régents Édouard de Rothschild et François de Wendel.",
        "7 avril 1925 : signature de la Convention (+4 milliards) assortie d'une lettre comminatoire communiquée aux Commissions financières des Chambres.",
        "8–9 avril 1925 : publication du chiffre réel global de la circulation (43 004 762 000 F), exposant les « faux bilans » et le dépassement du plafond légal de 41 milliards.",
        "10 avril 1925 : chute du gouvernement Édouard Herriot ; cinq jours plus tard (loi du 15 avril), le Parlement valide la hausse des plafonds à 26 Mds / 45 Mds."
      ],
      sourceIds: ["P2-001", "BF-011"]
    },
    {
      id: "p2-1936",
      period: "Mai–juillet 1936 · Front populaire",
      title: "Aucun veto aux avances — puis éviction légale des « 200 familles »",
      verdictTag: "État → Banque (prouvé sur PV & loi)",
      summary:
        "À l'encontre du cliché d'une grève du crédit contre Léon Blum, les 7 PV lus de mai–août 1936 (Reg. 126–127, primaire_lu) prouvent que l'ancienne Régence a voté toutes les avances demandées avant de se voir retirer la gouvernance par la loi du 24 juillet 1936.",
      keyFacts: [
        "22 mai 1936 : vote unanime de +1,5 milliard de réescompte ; Rothschild et Wendel ne posent aucune « condition » (contrairement à la lecture de Lacroix-Riz n. 70).",
        "5 juin 1936 : les bons du Trésor dépassent déjà 200 % du portefeuille commercial.",
        "15 & 18 juin 1936 : Duchemin et Rothschild votent +750 M (15 juin), puis l'ancienne Régence approuve la Convention de 24 milliards d'avances à 2 ‰ (18 juin).",
        "24 juillet & 13 août 1936 : abolition des « 200 familles » (1 actionnaire = 1 voix, procurations interdites art. 8), exclusion des banquiers du Conseil général de 20 membres, réescompte illimité des bons ≤ 3 mois (art. 13) — mais propriété privée maintenue jusqu'au 2 déc. 1945."
      ],
      sourceIds: ["P2-002", "P2-003", "BF-023"]
    }
  ],
  lrAuditSlices: [
    {
      id: "police",
      label: "Police (AN F/7 & APP)",
      count: 27,
      pct: 39.1,
      color: "#8c3a2b",
      note: "Dont notes RG sans référence (rumeurs de place) et dossiers tardifs de 1941–1952"
    },
    {
      id: "abf_ok",
      label: "Archives BdF (cote complète)",
      count: 21,
      pct: 30.4,
      color: "#2c5e3b",
      note: "CGBF PV 126, 127, 130–132, 136 et fonds BRI (dont 4 notes avec erreur de registre/date vérifiée)"
    },
    {
      id: "abf_inc",
      label: "Archives BdF (cote incomplète)",
      count: 9,
      pct: 13.0,
      color: "#9a7b4f",
      note: "Sans date, séance ou folio (ex. n. 63 « manuscrit de 1926 » pour tout 1924–1926)"
    },
    {
      id: "sec",
      label: "Seconde main seule",
      count: 8,
      pct: 11.6,
      color: "#3d5260",
      note: "Dont 4 auto-citations exclusives (15 notes co-citent ses propres livres)"
    },
    {
      id: "other",
      label: "Presse, AJ/38 & renvoi",
      count: 4,
      pct: 5.8,
      color: "#8a8175",
      note: "2 presse/mémoires, 1 AN AJ/38, 1 renvoi infra — et 0 note CAEF (Finances)"
    }
  ],
  sources: SOURCES
}

export const getSourceById = (id: string): SourcePiece | undefined =>
  SOURCES.find((s) => s.id === id)
