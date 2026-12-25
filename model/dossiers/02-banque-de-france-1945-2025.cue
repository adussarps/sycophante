package bdf2

import "sycophante.local/model/schema"
import "sycophante.local/model/sources"

dossier: schema.#DossierModel & {
	slug:     "02-banque-de-france-1945-2025"
	title:    "La Banque de France (1945–2025) : du Circuit du Trésor à l'Eurosystème"
	question: "La France a-t-elle été « dépossédée de sa souveraineté monétaire » par la fin du Circuit du Trésor, la loi du 3 janvier 1973 et l'euro — ou s'agit-il d'un transfert consenti et contradictoire où le Trésor a d'abord démonté le financement administré avant que la BCE ne recrée un bilan géant hors contrôle national ?"

	pieces: {
		"MOD-001": sources.#Nationalisation
		"MOD-029": {
			title: "Arnaud Manas — Le folio 60 du Grand Livre des Actionnaires de la Banque de France : une source méconnue"
			cote: "Revue française d’histoire économique, 2020/2, n° 14, p. 114–119, notes 1 et 7"
			depot: "Cairn / DOI 10.3917/rfhe.014.0114"
			date: "2020"
			layer: "interpretation"
			status: "lu"
			role: "historiography"
			country: "FR"
			excerptCount: 1
			hasLocalMirror: false
			cites: ["MOD-001", "MOD-002"]
		}
		"MOD-002": {
			id:             "MOD-002"
			title:          "Archives du Conseil national du crédit & projets statutaires (1945–1991)"
			cote:           "ABF 1201200401 AR 9 ; 1180200501 AR 5–6 ; 1427200301 AR 1–372 ; 1132201501 AR 1266–1740"
			depot:          "Archives historiques de la Banque de France (SPAHI)"
			date:           "1945–1991"
			layer:          "trace"
			status:         "localise"
			role:           "inventory"
			country:        "FR"
			excerptCount:   0
			hasLocalMirror: false
			cites: []
		}
		"MOD-003": {
			id:             "MOD-003"
			title:          "Planchers de bons du Trésor (1948–1967) & audition MEC Assemblée nationale"
			cote:           "JO CEE 1961 P038 + Assemblée nationale, MEC 2015–2016, CR n° 6"
			depot:          "Journal officiel CEE / Assemblée nationale"
			date:           "1948–1967 / 2015"
			layer:          "trace"
			status:         "lu"
			role:           "official_inquiry"
			country:        "FR"
			excerptCount:   2
			hasLocalMirror: true
			cites: []
		}
		"MOD-004": {
			id:             "MOD-004"
			title:          "Loi n° 73-7 du 3 janvier 1973 sur la Banque de France (art. 6, 17–19, 24–25)"
			cote:           "JORF 4 janvier 1973 / Légifrance JORFTEXT000000334815"
			depot:          "Journal officiel / Légifrance"
			date:           "3 janvier 1973 (en vigueur jusqu'au 1er janv. 1994)"
			layer:          "trace"
			status:         "confronte"
			role:           "law"
			country:        "FR"
			excerptCount:   2
			hasLocalMirror: true
			cites: []
		}
		"MOD-005": {
			id:             "MOD-005"
			title:          "Convention du 17 septembre 1973 (loi n° 73-1121 du 21 déc. 1973) — Rapport Sénat n° 90"
			cote:           "Sénat, session 1973–1974, Rapport n° 90 (texte intégral de la convention)"
			depot:          "Sénat (archives numériques officielles)"
			date:           "17 septembre & 21 décembre 1973"
			layer:          "trace"
			status:         "confronte"
			role:           "law"
			country:        "FR"
			excerptCount:   1
			hasLocalMirror: true
			cites: ["MOD-004"]
		}
		"MOD-006": {
			id:             "MOD-006"
			title:          "Loi bancaire du 24 janvier 1984 (art. 94) & réforme OAT / MATIF / SVT (1985–1987)"
			cote:           "Loi n° 84-46, JORF 25 janv. 1984 / JORFTEXT000000504724 + AEFR Pons"
			depot:          "Légifrance / Association Europe Finances Régulations"
			date:           "1984–1987"
			layer:          "trace"
			status:         "lu"
			role:           "law"
			country:        "FR"
			excerptCount:   1
			hasLocalMirror: false
			cites: ["MOD-001"]
		}
		"MOD-007": {
			id:             "MOD-007"
			title:          "Traité de Maastricht (7 févr. 1992) & proclamation du référendum (20 sept. 1992)"
			cote:           "Conseil constitutionnel — Tableau officiel des référendums de la Ve République"
			depot:          "Conseil constitutionnel / JO"
			date:           "7 février & 20 septembre 1992"
			layer:          "trace"
			status:         "confronte"
			role:           "law"
			country:        "EU"
			excerptCount:   1
			hasLocalMirror: false
			cites: []
		}
		"MOD-008": {
			id:             "MOD-008"
			title:          "Décision n° 93-324 DC du 3 août 1993 — Censure de l'indépendance avant Maastricht"
			cote:           "Conseil constitutionnel, Décision n° 93-324 DC (considérants 3, 4, 8, 10)"
			depot:          "Conseil constitutionnel"
			date:           "3 août 1993"
			layer:          "trace"
			status:         "confronte"
			role:           "court_decision"
			country:        "FR"
			excerptCount:   2
			hasLocalMirror: false
			cites: ["MOD-007"]
		}
		"MOD-009": {
			id:             "MOD-009"
			title:          "Loi n° 93-980 du 4 août 1993 (art. 3) & Loi n° 93-1444 du 31 décembre 1993 (art. 1)"
			cote:           "JORFTEXT000000180850 (art. 1, 3, 6, 7) & JORFTEXT000000361988 (art. 1)"
			depot:          "Journal officiel / Légifrance"
			date:           "4 août & 31 décembre 1993 (en vigueur 1er janv. 1994)"
			layer:          "trace"
			status:         "confronte"
			role:           "law"
			country:        "FR"
			excerptCount:   2
			hasLocalMirror: false
			cites: ["MOD-004", "MOD-007", "MOD-008"]
		}
		"MOD-010": {
			id:             "MOD-010"
			title:          "TFUE — Article 123 (ex-art. 104 Maastricht) & Protocole n° 4 (art. 21)"
			cote:           "JOUE C 115, 9 mai 2008 / CELEX:12008E123"
			depot:          "EUR-Lex (Union européenne)"
			date:           "Maastricht 1992 → Lisbonne 2008"
			layer:          "trace"
			status:         "confronte"
			role:           "law"
			country:        "EU"
			excerptCount:   1
			hasLocalMirror: false
			cites: ["MOD-007"]
		}
		"MOD-011": {
			id:             "MOD-011"
			title:          "Arrêts CJUE Gauweiler (2015), Weiss (2018) & BVerfG Karlsruhe (5 mai 2020)"
			cote:           "CJUE C-62/14 & C-493/17 ; Bundesverfassungsgericht 2 BvR 859/15"
			depot:          "EUR-Lex / Bundesverfassungsgericht"
			date:           "2015–2020"
			layer:          "trace"
			status:         "confronte"
			role:           "court_decision"
			country:        "DE"
			excerptCount:   1
			hasLocalMirror: false
			cites: ["MOD-007", "MOD-010", "MOD-015"]
		}
		"MOD-012": {
			id:             "MOD-012"
			title:          "Séries longues dette publique Maastricht & comptes APU (1978–2026)"
			cote:           "INSEE Comptes nationaux (base 2020) — Insee Première 2106 & Série 2830301"
			depot:          "INSEE / comptespublics.fr"
			date:           "1978–T2 2026"
			layer:          "trace"
			status:         "lu"
			role:           "financial_statement"
			country:        "FR"
			excerptCount:   1
			hasLocalMirror: false
			cites: []
		}
		"MOD-013": {
			id:             "MOD-013"
			title:          "Charge d'intérêts de la dette publique (1975–2025) & Cour des comptes"
			cote:           "Eurostat gov_10a_main / FIPECO (mai 2026) / Cour des comptes RBDE 2025 (avril 2026)"
			depot:          "INSEE / Eurostat / Cour des comptes"
			date:           "1975–2025"
			layer:          "trace"
			status:         "lu"
			role:           "official_inquiry"
			country:        "FR"
			excerptCount:   1
			hasLocalMirror: true
			cites: ["MOD-012"]
		}
		"MOD-014": {
			id:             "MOD-014"
			title:          "Détention de la dette négociable de l'État (non-résidents & résidents, 2022–2025)"
			cote:           "AFT Rapport d'activité 2024 + Bulletins mensuels n° 425 (oct. 2025) & n° 428 (janv. 2026)"
			depot:          "Agence France Trésor / Banque de France"
			date:           "2022–2025"
			layer:          "trace"
			status:         "lu"
			role:           "financial_statement"
			country:        "FR"
			excerptCount:   1
			hasLocalMirror: false
			cites: []
		}
		"MOD-015": {
			id:             "MOD-015"
			title:          "Achats cumulés PSPP & PEPP sur le secteur public français (BCE, 2015–2026)"
			cote:           "BCE PSPP_breakdown_history.csv & PEPP_public_sector_securities_breakdown_history.csv"
			depot:          "Banque centrale européenne"
			date:           "Mars 2015 – Octobre 2026"
			layer:          "trace"
			status:         "confronte"
			role:           "financial_statement"
			country:        "EU"
			excerptCount:   1
			hasLocalMirror: false
			cites: []
		}
		"MOD-016": {
			id:             "MOD-016"
			title:          "Bilan long terme de la Banque de France (1949–2025) — Bulletin BdF n° 234 & Rapports"
			cote:           "Bulletin de la Banque de France n° 234 (2021) + Situations mensuelles 2020–2025"
			depot:          "Banque de France"
			date:           "1949–2025"
			layer:          "trace"
			status:         "lu"
			role:           "financial_statement"
			country:        "FR"
			excerptCount:   1
			hasLocalMirror: true
			cites: []
		}
		"MOD-017": {
			id:             "MOD-017"
			title:          "Pertes record 2023–2024 & apurement par l'or en 2025 — Comptes annuels BdF"
			cote:           "Rapport annuel 2024 + Comprendre les comptes 2025 (mars 2026) + Key Figures 2025"
			depot:          "Banque de France"
			date:           "2015–2025 (publié mars–mai 2026)"
			layer:          "trace"
			status:         "confronte"
			role:           "financial_statement"
			country:        "FR"
			excerptCount:   2
			hasLocalMirror: true
			cites: ["MOD-015", "MOD-016"]
		}
		"MOD-018": {
			id:             "MOD-018"
			title:          "Travaux historiographiques & institutionnels de référence (2005–2018)"
			cote:           "Blancheton (GREThA 2015-03 & Vingtième Siècle 2018) ; Lemoine (2011/2016) ; Monnet (2018) ; Cour des comptes (2005)"
			depot:          "Cairn / Université de Bordeaux / Mines ParisTech / Cour des comptes"
			date:           "2005–2018"
			layer:          "interpretation"
			status:         "confronte"
			role:           "historiography"
			country:        "FR"
			excerptCount:   2
			hasLocalMirror: true
			cites: ["MOD-001", "MOD-003", "MOD-004", "MOD-005", "MOD-006"]
		}
		"MOD-019": {
			id:             "MOD-019"
			title:          "Lettre-ultimatum de Wilfrid Baumgartner à Edgar Faure (29 février 1952)"
			cote:           "Feiertag (IGPDE 2006, ch. VIII) ; Blancheton (GREThA 2013-21) ; Paris Match n° 156 (8 mars 1952)"
			depot:          "IGPDE / Archives presse & Banque de France"
			date:           "29 février 1952"
			layer:          "trace"
			status:         "confronte"
			role:           "primary_record"
			country:        "FR"
			excerptCount:   1
			hasLocalMirror: true
			cites: []
		}
		"MOD-020": {
			id:             "MOD-020"
			title:          "Limogeage d'Olivier Wormser après sa tribune dans Le Figaro (mai–juin 1974)"
			cote:           "Archives diplomatiques La Courneuve, Papiers Olivier Wormser, 314PAAP 1 à 34"
			depot:          "Centre des archives diplomatiques (La Courneuve)"
			date:           "25 mai – juin 1974"
			layer:          "trace"
			status:         "lu"
			role:           "primary_record"
			country:        "FR"
			excerptCount:   1
			hasLocalMirror: true
			cites: []
		}
		"MOD-021": {
			id:             "MOD-021"
			title:          "Loi n° 93-944 du 23 juillet 1993 & Rapport Sénat n° 404 (Jean Arthuis) — Apurement des 36,03 Md F"
			cote:           "JORFTEXT000000531315 + Sénat 1992–1993, Rapport n° 404 (6 juillet 1993)"
			depot:          "Légifrance / Sénat"
			date:           "10 juin – 23 juillet 1993"
			layer:          "trace"
			status:         "confronte"
			role:           "official_inquiry"
			country:        "FR"
			excerptCount:   1
			hasLocalMirror: true
			cites: ["MOD-005"]
		}
		"MOD-022": {
			id:             "MOD-022"
			title:          "Lettres confidentielles BCE du 5 août 2011 (Zapatero & Berlusconi) et réactivation du SMP"
			cote:           "BCE déclassifiée le 19 déc. 2014 (Zapatero) & Public Access 2021 (Berlusconi) + Monthly Bulletin sept. 2011"
			depot:          "Banque centrale européenne (archives publiques)"
			date:           "5 & 7 août 2011"
			layer:          "trace"
			status:         "confronte"
			role:           "diplomatic_cable"
			country:        "EU"
			excerptCount:   1
			hasLocalMirror: true
			cites: []
		}
		"MOD-023": {
			id:             "MOD-023"
			title:          "Communiqué BCE du 28 juin 2015 gelant l'ELA grecque & lettres de Mario Draghi (17 sept. 2015)"
			cote:           "ECB Press Release pr150628 + Lettres L/MD/15/543 & L/MD/15/545"
			depot:          "Banque centrale européenne"
			date:           "28 juin & 17 septembre 2015"
			layer:          "trace"
			status:         "confronte"
			role:           "primary_record"
			country:        "EU"
			excerptCount:   2
			hasLocalMirror: true
			cites: []
		}
		"MOD-024": {
			id:             "MOD-024"
			title:          "Communiqué conjoint HM Treasury / Bank of England (9 avril 2020) — Ways and Means Facility"
			cote:           "Bank of England News Release, 9 April 2020"
			depot:          "Bank of England"
			date:           "9 avril 2020"
			layer:          "trace"
			status:         "confronte"
			role:           "primary_record"
			country:        "UK"
			excerptCount:   1
			hasLocalMirror: false
			cites: []
		}
		"MOD-025": {
			id:             "MOD-025"
			title:          "Bank of England Asset Purchase Facility (APF) — Rapport annuel 2024/25 & T4 2025"
			cote:           "BoE APF Annual Report 2025 (26 juin 2025) & Quarterly Report 2025 Q4 (10 févr. 2026)"
			depot:          "Bank of England / House of Commons"
			date:           "2022–2025 (publié févr. 2026)"
			layer:          "trace"
			status:         "lu"
			role:           "financial_statement"
			country:        "UK"
			excerptCount:   1
			hasLocalMirror: true
			cites: []
		}
		"MOD-026": {
			id:             "MOD-026"
			title:          "Federal Reserve Banks — Combined Financial Statements 2023, 2024 & 2025 (Deferred Asset)"
			cote:           "Board of Governors of the Federal Reserve System, Note 12 (2023–2025)"
			depot:          "Federal Reserve Board"
			date:           "2023–2025"
			layer:          "trace"
			status:         "lu"
			role:           "financial_statement"
			country:        "US"
			excerptCount:   1
			hasLocalMirror: true
			cites: []
		}
		"MOD-027": {
			id:             "MOD-027"
			title:          "Archives américaines déclassifiées (1947–1971) : 23 FRUS, 3 CIA CREST & 4 FOMC verbatim"
			cote:           "FRUS 1948 Vol. III, 1949 Vol. IV, 1964–68 Vol. VIII (d25–d221), 1969–76 Vol. III (d164–d223) · CIA CREST · FOMC FRASER · ABF 1280200801 AR 411"
			depot:          "Office of the Historian (history.state.gov) / CIA CREST / FRASER / SPAHI"
			date:           "1947–1971"
			layer:          "trace"
			status:         "lu"
			role:           "diplomatic_cable"
			country:        "US"
			excerptCount:   1
			hasLocalMirror: false
			cites: []
		}
		"MOD-028": {
			id:             "MOD-028"
			title:          "Archives étrangères déclassifiées (1979–1992) : FOMC Volcker, CIA CREST, FRUS, NSArchive & Bundesbank"
			cote:           "FOMC FRASER (oct. 1979 – 1983) · CIA EUR M 82-10038 / DI IEEW 83-027 / EUR 83-10284 · FRUS 1982–84 · NSArchive EBB 293/296 · Bundesbank 19 sept. 1990"
			depot:          "FRASER / CIA CREST / National Security Archive / Archives BCE & Bundesbank"
			date:           "1979–1992"
			layer:          "trace"
			status:         "lu"
			role:           "diplomatic_cable"
			country:        "INT"
			excerptCount:   1
			hasLocalMirror: false
			cites: []
		}
	}

	actors: {
		etat_francais_tresor: {
			id:    "etat_francais_tresor"
			label: "État français & Trésor public"
			kind:  "state_service"
			camp:  "État français / Souverain budgétaire"
		}
		banque_de_france: {
			id:    "banque_de_france"
			label: "Banque de France (capital public en 1946, indépendante en 1994, Eurosystème en 1999)"
			kind:  "organisation"
			camp:  "Banque centrale nationale (FR)"
			phases: [
				{
					role: {
						"Banque centrale nationalisée au cœur du Circuit du Trésor"
						#source:  "MOD-001"
						#locator: "loi n° 45-015 du 2 décembre 1945"
					}
					camp:    "Banque centrale nationalisée (Circuit du Trésor)"
					since:   "1946-01-01"
					expired: "1973-01-02"
				},
				{
					role: {
						"Statut modernisé maintenant les concours au Trésor via l'art. 19 (20,5 Md F dont 10,5 Md F gratuits)"
						#source:  "MOD-005"
						#locator: "convention du 17 septembre 1973 (Rapport Sénat n° 90)"
						#prev: {
							"Interdiction totale du financement de l'État dès 1973 (mythe souverainiste)"
							#source:  "MOD-018"
							#locator: "historiographie critique du mythe de la loi de 1973"
						}
					}
					camp:    "Banque centrale sous tutelle exécutive (1973–1993)"
					since:   "1973-01-03"
					expired: "1993-08-03"
				},
				{
					role: {
						"Banque centrale indépendante intégrée à l'Eurosystème"
						#source:  "MOD-009"
						#locator: "lois n° 93-980 (art. 3) & n° 93-1444 (art. 1)"
					}
					camp:    "Banque centrale nationale indépendante / Eurosystème"
					since:   "1994-01-01"
					expired: "2025-12-31"
				},
			]
		}
		gouvernement_pompidou_giscard: {
			id:    "gouvernement_pompidou_giscard"
			label: "Exécutif Pompidou–Giscard (loi n° 73-7, convention sept. 1973, révocation Wormser)"
			kind:  "state_service"
			camp:  "Exécutif français (1969–1981)"
		}
		beregovoy_tresor: {
			id:    "beregovoy_tresor"
			label: "Pierre Bérégovoy & Direction du Trésor (Big Bang OAT / MATIF / SVT)"
			kind:  "state_service"
			camp:  "Direction du Trésor / Bercy (1984–1990)"
		}
		conseil_constitutionnel: {
			id:    "conseil_constitutionnel"
			label: "Conseil constitutionnel (Décision 93-324 DC)"
			kind:  "state_service"
			camp:  "Juridiction constitutionnelle (FR)"
		}
		bce_eurosyst: {
			id:    "bce_eurosyst"
			label: "Banque centrale européenne & Eurosystème"
			kind:  "organisation"
			camp:  "Union économique et monétaire (Zone euro)"
			phases: [
				{
					role: {
						"Gardienne de l'art. 123 TFUE intervenant politiquement en crise (lettres 2011, SMP)"
						#source:  "MOD-022"
						#locator: "lettres confidentielles du 5 août 2011 (Zapatero & Berlusconi)"
					}
					camp:    "Union économique et monétaire (Zone euro)"
					since:   "1999-01-01"
					expired: "2014-12-31"
				},
				{
					role: {
						"Acheteuse massive de dette publique (~830 Md€ sur la France) puis exposée aux pertes post-QE"
						#source:  "MOD-015"
						#locator: "BCE PSPP & PEPP breakdown history (2015–2025)"
						#prev: {
							"Séparation stricte et neutre entre monétaire et budgétaire"
							#source:  "MOD-007"
							#locator: "traité de Maastricht (art. 104 / 123 TFUE)"
						}
					}
					camp:    "Union économique et monétaire (QE & normalisation)"
					since:   "2015-03-09"
					expired: "2025-12-31"
				},
			]
		}
		bundesbank_karlsruhe: {
			id:    "bundesbank_karlsruhe"
			label: "Deutsche Bundesbank & Cour constitutionnelle de Karlsruhe (BVerfG)"
			kind:  "state_service"
			camp:  "Allemagne (Doctrine ordolibérale & contrôle constitutionnel)"
		}
		grece_syriza: {
			id:    "grece_syriza"
			label: "Gouvernement grec (Alexis Tsipras / Syriza)"
			kind:  "state_service"
			camp:  "État membre de la zone euro (Grèce)"
		}
		bank_of_england: {
			id:    "bank_of_england"
			label: "Bank of England (Ways and Means Facility & Asset Purchase Facility)"
			kind:  "state_service"
			camp:  "Royaume-Uni (Banque centrale souveraine)"
			phases: [
				{
					role: {
						"Souveraineté nationale coordonnée avec HM Treasury (Ways & Means 2020, indemnité cash APF ~£100 Md)"
						#source:  "MOD-025"
						#locator: "BoE APF Annual Report 2025 & Q4 2025"
					}
					camp:    "Royaume-Uni (Banque centrale souveraine)"
					since:   "1997-05-06"
					expired: "2025-12-31"
				},
			]
		}
		federal_reserve: {
			id:    "federal_reserve"
			label: "Federal Reserve System (FOMC & Réserves fédérales)"
			kind:  "state_service"
			camp:  "États-Unis (Banque centrale fédérale)"
			phases: [
				{
					role: {
						"Souveraineté fédérale complète, pertes post-QE comptabilisées en Deferred Asset sans chèque du Trésor"
						#source:  "MOD-026"
						#locator: "Federal Reserve Banks Combined Financial Statements, Note 12"
					}
					camp:    "États-Unis (Banque centrale fédérale)"
					since:   "2008-09-15"
					expired: "2025-12-31"
				},
			]
		}
		marches_obligataires: {
			id:    "marches_obligataires"
			label: "Marchés obligataires internationaux & investisseurs non-résidents"
			kind:  "organisation"
			camp:  "Marchés financiers / Créanciers souverains"
		}
		gouvernements_espagne_italie: {
			id:    "gouvernements_espagne_italie"
			label: "Gouvernements espagnol (Zapatero) et italien (Berlusconi)"
			kind:  "state_service"
			camp:  "États membres de la zone euro (crise souveraine 2011)"
		}
		hm_treasury: {
			id:    "hm_treasury"
			label: "HM Treasury (Trésor britannique)"
			kind:  "state_service"
			camp:  "Royaume-Uni (Souverain budgétaire)"
		}
	}

	events: {
		ev_nationalisation_1945: {
			id:               "ev_nationalisation_1945"
			label:            "Nationalisation de la Banque de France au 1er janvier 1946. Pour l’indemnisation des actionnaires, l’article 2 de la loi du 2 décembre 1945 prévoit des obligations : intérêt de 2 % au plus et amortissement en cinquante ans au maximum."
			start:            "1945-12-02"
			end:              "1946-01-01"
			certainty:        "established"
			evidencePieceIds: ["MOD-001", "MOD-002"]
			evidencePages: {"MOD-001": 304}
			reading: {
				title: "La loi prévoit d’indemniser les actionnaires en obligations"
				date: "2 décembre 1945"
				passages: "MOD-001": "Les actionnaires reçoivent des Obligations nominatives négociables délivrées par la Banque"
				limit: "L’article 2 ne précise pas le nombre d’obligations par action. Le transfert des actions à l’État intervient le 1er janvier 1946."
			}
			actorIds: ["etat_francais_tresor", "banque_de_france"]
		}
		ev_indemnisation_1946: {
			label:            "Indemnisation des actionnaires de la Banque de France : la loi du 8 avril 1946 relève de 2 % à 3 % le plafond de l’intérêt des obligations. La durée maximale d’amortissement reste de cinquante ans."
			start:            "1946-04-08"
			end:              "1946-04-08"
			certainty:        "established"
			evidencePieceIds: ["MOD-001"]
			evidencePages: {"MOD-001": 308}
			reading: {
				title: "Le taux d’intérêt maximal passe de 2 % à 3 %"
				date: "8 avril 1946"
				passages: "MOD-001": "sans toutefois que le taux d’intérêt alloué puisse excéder trois pour cent."
				limit: "Un maximum légal ne suffit pas pour connaître le taux appliqué ni la durée de remboursement retenue."
			}
			actorIds: ["etat_francais_tresor", "banque_de_france"]
		}
		ev_indemnisation_mai: {
			label: "Indemnisation des actionnaires de la Banque de France : l’article 4 de la loi du 17 mai 1946 écarte la date d’acquisition du calcul du prix de rachat."
			start: "1946-05-17"
			end: "1946-05-17"
			certainty: "established"
			evidencePieceIds: ["MOD-001"]
			evidencePages: {"MOD-001": 310}
			actorIds: ["etat_francais_tresor", "banque_de_france"]
			reading: {
				title: "La date d’achat ne compte plus dans le calcul du prix"
				date: "17 mai 1946"
				passages: "MOD-001": "il ne sera pas tenu compte de la date d’acquisition pour le calcul du prix de rachat des actions de la Banque de France"
				limit: "Cette dérogation aux articles 2 et 8 ne fixe pas le prix de rachat. Elle ne renseigne pas sur le prix payé par chaque acheteur."
			}
		}
		ev_indemnisation_juillet: {
			label: "Indemnisation des actionnaires de la Banque de France : Manas cite l’arrêté du 19 juillet 1946 et rapporte un prix de rachat de 28 029 francs par action, dont 28 000 francs en obligations."
			start: "1946-07-19"
			end: "1946-07-19"
			certainty: "probable"
			evidencePieceIds: ["MOD-029"]
			actorIds: ["banque_de_france"]
			reading: {
				title: "Prix de rachat selon Manas : 28 029 francs par action"
				date: "19 juillet 1946"
				passages: "MOD-029": "Le prix de rachat de l’action a été fixé à 28 029 francs. Les anciens actionnaires reçoivent pour chaque action, à concurrence de 28 000 francs, des obligations nominatives d’un montant nominal de 7 000 francs, amortissables en vingt ans au plus, produisant un intérêt annuel de 3 % avec jouissance du 1er janvier 1946."
				limit: "Manas, note 7, cite le Compte rendu des opérations 1946, p. 98. Nous n’avons pas lu cette page originale ni l’arrêté. La date est celle de l’arrêté cité, pas celle d’un paiement."
			}
		}
		ev_indemnisation_1965: {
			label:            "Indemnisation des actionnaires de la Banque de France : en 2005, la Cour des comptes rapporte quatre obligations remboursables en vingt ans par action et le remboursement des dernières obligations à 3 % à compter du 1er janvier 1965. Les registres individuels restent à vérifier."
			start:            "1965-01-01"
			end:              "1965-01-01"
			certainty:        "probable"
			evidencePieceIds: ["MOD-018"]
			evidencePages: {"MOD-018": 10}
			reading: {
				title: "Remboursement des dernières obligations à 3 %"
				date: "1er janvier 1965"
				passages: "MOD-018": "Les dernières obligations à 3 % qui restaient en circulation furent remboursées à compter du 1er janvier 1965, date à laquelle elles cessèrent de porter intérêt."
				limit: "La Cour des comptes écrit en 2005, p. 13. Les obligations étaient négociables : le dernier porteur n’est pas nécessairement l’ancien actionnaire."
			}
			actorIds: ["banque_de_france"]
		}
		ev_planchers_circuit_1948: {
			id:               "ev_planchers_circuit_1948"
			label:            "Instauration des planchers obligatoires de bons du Trésor (25 % des dépôts bancaires) au cœur du Circuit du Trésor"
			start:            "1948-09-30"
			end:              "1967-01-21"
			certainty:        "established"
			evidencePieceIds: ["MOD-003"]
			actorIds: ["etat_francais_tresor", "banque_de_france"]
		}
		ev_remontrance_baumgartner_1952: {
			id:               "ev_remontrance_baumgartner_1952"
			label:            "Lettre-remontrance publique du gouverneur Wilfrid Baumgartner au président du Conseil Edgar Faure"
			start:            "1952-02-29"
			end:              "1952-02-29"
			certainty:        "established"
			evidencePieceIds: ["MOD-019"]
			actorIds: ["banque_de_france", "etat_francais_tresor"]
		}
		ev_guerre_or_1965_1966: {
			id:               "ev_guerre_or_1965_1966"
			label:            "Conversions françaises de dollars en or ($1 485,1 M, opération Vide-Gousset) suivies de la revente de $925 M après Mai 1968"
			start:            "1965-01-01"
			end:              "1969-12-31"
			certainty:        "established"
			evidencePieceIds: ["MOD-027"]
			actorIds: ["etat_francais_tresor", "banque_de_france", "federal_reserve"]
		}
		ev_fin_planchers_debre_1967: {
			id:    "ev_fin_planchers_debre_1967"
			label: "Suppression définitive des planchers de bons du Trésor par Michel Debré et Jean-Yves Haberer au profit des réserves obligatoires"
			start: {
				"1967-01-21"
				#source: "MOD-003"
				#prev: {
					"1973-01-03"
					#source:  "MOD-018"
					#locator: "confusion fréquente avec la loi n° 73-7"
				}
			}
			end:              "1967-01-21"
			certainty:        "established"
			evidencePieceIds: ["MOD-003", "MOD-018"]
			actorIds: ["etat_francais_tresor", "banque_de_france"]
		}
		ev_loi_1973: {
			id:               "ev_loi_1973"
			label:            "Loi n° 73-7 du 3 janvier 1973 sur la Banque de France : l'art. 25 exclut la présentation directe à l'escompte mais l'art. 19 maintient les avances et prêts directs et l'art. 24 l'acquisition de créances publiques"
			start:            "1973-01-03"
			end:              "1973-01-03"
			certainty:        "established"
			evidencePieceIds: ["MOD-004", "MOD-018"]
			actorIds: ["gouvernement_pompidou_giscard", "banque_de_france", "etat_francais_tresor"]
		}
		ev_convention_sept_1973: {
			id:               "ev_convention_sept_1973"
			label:            "Convention Trésor–Banque de France du 17 septembre 1973 : plafond initial de 20,5 milliards de francs de concours directs, dont 10,5 milliards sans intérêt"
			start:            "1973-09-17"
			end:              "1973-12-21"
			certainty:        "established"
			evidencePieceIds: ["MOD-005"]
			actorIds: ["gouvernement_pompidou_giscard", "banque_de_france", "etat_francais_tresor"]
		}
		ev_limogeage_wormser_1974: {
			id:               "ev_limogeage_wormser_1974"
			label:            "Tribune d'Olivier Wormser dans Le Figaro (25 mai 1974) et remplacement immédiat par Bernard Clappier (juin 1974)"
			start:            "1974-05-25"
			end:              "1974-06-14"
			certainty:        "established"
			evidencePieceIds: ["MOD-020"]
			actorIds: ["gouvernement_pompidou_giscard", "banque_de_france"]
		}
		ev_choc_volcker_rigueur_1983: {
			id:               "ev_choc_volcker_rigueur_1983"
			label:            "Choc des taux Volcker (pic Fed Funds 19,93 % en juil. 1981), trois dévaluations du franc et tournant de la rigueur du 21 mars 1983"
			start:            "1979-10-06"
			end:              "1983-03-21"
			certainty:        "established"
			evidencePieceIds: ["MOD-012", "MOD-028"]
			actorIds: ["federal_reserve", "etat_francais_tresor", "banque_de_france", "marches_obligataires"]
		}
		ev_big_bang_beregovoy: {
			id:               "ev_big_bang_beregovoy"
			label:            "Big Bang financier Bérégovoy–Balladur : loi bancaire du 24 janv. 1984 (art. 94), création des OAT (1985), du MATIF (1986), des SVT (1987) et fin de l'encadrement du crédit"
			start:            "1984-01-24"
			end:              "1987-12-31"
			certainty:        "established"
			evidencePieceIds: ["MOD-006", "MOD-018"]
			actorIds: ["beregovoy_tresor", "etat_francais_tresor", "marches_obligataires"]
		}
		ev_maastricht_1992: {
			id:    "ev_maastricht_1992"
			label: "Signature du traité de Maastricht (7 févr. 1992, art. 104 / 123 TFUE, 105 et 107) et ratification par référendum à 51,04 % (20 sept. 1992)"
			start: {
				"1992-02-07"
				#source: "MOD-007"
				#prev: {
					"1973-01-03"
					#source:  "MOD-005"
					#locator: "antidatation de l'interdiction absolue à 1973"
				}
			}
			end:              "1992-09-20"
			certainty:        "established"
			evidencePieceIds: ["MOD-007", "MOD-010", "MOD-028"]
			actorIds: ["etat_francais_tresor", "bce_eurosyst", "bundesbank_karlsruhe"]
		}
		ev_apurement_36mdf_1993: {
			id:               "ev_apurement_36mdf_1993"
			label:            "Convention du 10 juin 1993 et loi n° 93-944 apurant 36,03 Md F de concours directs BdF au Trésor (dont 12,03 Md F prélevés sur la réserve de réévaluation de l'or)"
			start:            "1993-06-10"
			end:              "1993-07-23"
			certainty:        "established"
			evidencePieceIds: ["MOD-021"]
			actorIds: ["etat_francais_tresor", "banque_de_france"]
		}
		ev_censure_cc_1993: {
			id:               "ev_censure_cc_1993"
			label:            "Décision n° 93-324 DC du Conseil constitutionnel censurant l'indépendance de la Banque de France avant l'entrée en vigueur de Maastricht"
			start:            "1993-08-03"
			end:              "1993-08-03"
			certainty:        "established"
			evidencePieceIds: ["MOD-008"]
			actorIds: ["conseil_constitutionnel", "banque_de_france", "etat_francais_tresor"]
		}
		ev_loi_independance_1993: {
			id:               "ev_loi_independance_1993"
			label:            "Loi n° 93-980 du 4 août 1993 (art. 3 interdisant tout crédit au Trésor) et loi n° 93-1444 du 31 déc. 1993 rétablissant l'indépendance de la Banque de France au 1er janvier 1994"
			start:            "1993-08-04"
			end:              "1994-01-01"
			certainty:        "established"
			evidencePieceIds: ["MOD-009"]
			actorIds: ["etat_francais_tresor", "banque_de_france"]
		}
		ev_naissance_euro_1999: {
			id:               "ev_naissance_euro_1999"
			label:            "Naissance de l'euro et intégration de la Banque de France dans l'Eurosystème sous l'article 123 TFUE"
			start:            "1999-01-01"
			end:              "1999-01-01"
			certainty:        "established"
			evidencePieceIds: ["MOD-010", "MOD-012", "MOD-013"]
			actorIds: ["banque_de_france", "bce_eurosyst", "etat_francais_tresor"]
		}
		ev_lettres_trichet_2011: {
			id:               "ev_lettres_trichet_2011"
			label:            "Lettres confidentielles de Jean-Claude Trichet à Madrid et Rome (5 août 2011) exigeant des réformes structurelles, suivies de la réactivation du SMP (7 août)"
			start:            "2011-08-05"
			end:              "2011-08-07"
			certainty:        "established"
			evidencePieceIds: ["MOD-022"]
			actorIds: ["bce_eurosyst", "gouvernements_espagne_italie"]
		}
		ev_lancement_pspp_qe_2015: {
			id:               "ev_lancement_pspp_qe_2015"
			label:            "Lancement du QE européen (PSPP le 9 mars 2015 puis PEPP en mars 2020) : jusqu'à ~830,4 Md€ de dette publique française rachetés sur le marché secondaire"
			start:            "2015-03-09"
			end:              "2022-06-30"
			certainty:        "established"
			evidencePieceIds: ["MOD-015", "MOD-016"]
			actorIds: ["bce_eurosyst", "banque_de_france", "etat_francais_tresor", "marches_obligataires"]
		}
		ev_gel_ela_grece_2015: {
			id:               "ev_gel_ela_grece_2015"
			label:            "Gel du plafond d'Emergency Liquidity Assistance (ELA) des banques grecques par la BCE (28 juin 2015), entraînant fermeture bancaire et contrôle des capitaux"
			start:            "2015-06-28"
			end:              "2015-07-16"
			certainty:        "established"
			evidencePieceIds: ["MOD-023"]
			actorIds: ["bce_eurosyst", "grece_syriza"]
		}
		ev_ways_and_means_boe_2020: {
			id:               "ev_ways_and_means_boe_2020"
			label:            "Extension temporaire du Ways and Means Facility (compte de découvert direct du gouvernement britannique auprès de la Bank of England)"
			start:            "2020-04-09"
			end:              "2020-04-09"
			certainty:        "established"
			evidencePieceIds: ["MOD-024"]
			actorIds: ["bank_of_england", "hm_treasury"]
		}
		ev_arret_karlsruhe_2020: {
			id:               "ev_arret_karlsruhe_2020"
			label:            "Arrêt du Bundesverfassungsgericht de Karlsruhe (2 BvR 859/15) jugeant l'arrêt CJUE Weiss « incompréhensible » sur la proportionnalité du PSPP"
			start:            "2020-05-05"
			end:              "2020-05-05"
			certainty:        "established"
			evidencePieceIds: ["MOD-011"]
			actorIds: ["bundesbank_karlsruhe", "bce_eurosyst"]
		}
		ev_intervention_boe_gilts_2022: {
			id:               "ev_intervention_boe_gilts_2022"
			label:            "Intervention d'urgence de la Bank of England sur le marché des gilts (sept.–oct. 2022) et bascule des flux APF vers une indemnisation cash par HM Treasury (~£100,1 bn sur 2022–2025)"
			start:            "2022-09-28"
			end:              "2022-10-14"
			certainty:        "established"
			evidencePieceIds: ["MOD-025"]
			actorIds: ["bank_of_england", "hm_treasury", "marches_obligataires"]
		}
		ev_pertes_post_qe_2023_2025: {
			id:               "ev_pertes_post_qe_2023_2025"
			label:            "Choc comptable post-QE : pertes ordinaires BdF (-12,4 Md€ en 2023, -17,9 Md€ en 2024, apurement +8,1 Md€ via RRRODE/or en 2025), indemnité BoE (~£100,1 bn) et deferred asset Fed ($243,5 bn)"
			start:            "2023-01-01"
			end:              "2025-12-31"
			certainty:        "established"
			evidencePieceIds: ["MOD-017", "MOD-025", "MOD-026"]
			actorIds: ["banque_de_france", "bce_eurosyst", "bank_of_england", "hm_treasury", "federal_reserve"]
		}
	}

	documentedRelations: [
		{
			id:        "rel_bdf_finances_tresor_circuit"
			kind:      "finances"
			fromActor: "banque_de_france"
			toActor:   "etat_francais_tresor"
			start:     "1948-09-30"
			end:       "1973-01-03"
			pieceId:   "MOD-003"
			note:      "Sous le Circuit du Trésor (planchers de bons du Trésor à 25 % puis 20 % et avances), le système bancaire et la Banque de France assurent le bouclage de trésorerie de l'État."
		},
		{
			id:        "rel_bdf_finances_tresor_1973_1993"
			kind:      "finances"
			fromActor: "banque_de_france"
			toActor:   "etat_francais_tresor"
			start:     "1973-09-17"
			end:       "1993-07-23"
			pieceId:   "MOD-005"
			note:      "L’article 2 de la convention du 17 septembre 1973 fixe un plafond initial de 20,5 milliards de francs, dont 10,5 milliards sans intérêt. L’article 5 prévoit des ajustements. Le plafond ne mesure pas les tirages. Pour l’encours au 31 décembre 1992, voir MOD-021."
		},
		{
			id:        "rel_baumgartner_opposes_tresor_1952"
			kind:      "opposes"
			fromActor: "banque_de_france"
			toActor:   "etat_francais_tresor"
			start:     "1952-02-29"
			end:       "1952-02-29"
			pieceId:   "MOD-019"
			note:      "Même nationalisée à 100 %, la Banque de France exerce une autonomie de friction : le gouverneur Wilfrid Baumgartner adresse une lettre-remontrance publique à Edgar Faure face à sa demande d'avance de 25 Md d'anciens francs."
		},
		{
			id:        "rel_giscard_opposes_wormser_1974"
			kind:      "opposes"
			fromActor: "gouvernement_pompidou_giscard"
			toActor:   "banque_de_france"
			start:     "1974-05-25"
			end:       "1974-06-14"
			pieceId:   "MOD-020"
			note:      "Valéry Giscard d'Estaing et Jean-Pierre Fourcade remplacent immédiatement le gouverneur Olivier Wormser après sa tribune dans Le Figaro, démontrant l'absence d'indépendance statutaire après 1973."
		},
		{
			id:        "rel_beregovoy_collaborates_marches"
			kind:      "collaborates_with"
			fromActor: "beregovoy_tresor"
			toActor:   "marches_obligataires"
			start:     "1984-01-24"
			end:       "1987-12-31"
			pieceId:   "MOD-006"
			note:      "La Direction du Trésor (Bérégovoy puis Balladur) organise la mise en marché de la dette publique : loi bancaire de 1984, OAT (1985), MATIF (1986) et Spécialistes en Valeurs du Trésor (1987)."
		},
		{
			id:        "rel_cc_opposes_bdf_independance_1993"
			kind:      "opposes"
			fromActor: "conseil_constitutionnel"
			toActor:   "banque_de_france"
			start:     "1993-08-03"
			end:       "1993-08-03"
			pieceId:   "MOD-008"
			note:      "Par sa décision 93-324 DC, le Conseil constitutionnel censure les dispositions organisant l'indépendance prématurée de la Banque de France avant l'entrée en vigueur de Maastricht."
		},
		{
			id:        "rel_bce_opposes_madrid_rome_2011"
			kind:      "opposes"
			fromActor: "bce_eurosyst"
			toActor:   "gouvernements_espagne_italie"
			start:     "2011-08-05"
			end:       "2011-08-07"
			pieceId:   "MOD-022"
			note:      "Les lettres confidentielles du 5 août 2011 (Trichet, Fernández Ordóñez, Draghi) conditionnent de fait la réactivation du SMP à des réformes sociales et budgétaires précises à Madrid et Rome."
		},
		{
			id:        "rel_bdf_finances_tresor_qe"
			kind:      "finances"
			fromActor: "banque_de_france"
			toActor:   "etat_francais_tresor"
			start:     "2015-03-09"
			end:       "2022-06-30"
			pieceId:   "MOD-015"
			note:      "Dans le cadre de l'Eurosystème (PSPP + PEPP), jusqu'à ~830,4 Md€ de titres publics français sont rachetés sur le marché secondaire, portant le bilan de la Banque de France à 2 042,8 Md€ fin 2021."
		},
		{
			id:        "rel_bce_opposes_grece_ela_2015"
			kind:      "opposes"
			fromActor: "bce_eurosyst"
			toActor:   "grece_syriza"
			start:     "2015-06-28"
			end:       "2015-07-16"
			pieceId:   "MOD-023"
			note:      "Le Conseil des gouverneurs de la BCE gèle le plafond d'ELA des banques grecques au lendemain de l'annonce du référendum, provoquant fermeture bancaire et contrôle des capitaux jusqu'à l'accord politique."
		},
		{
			id:        "rel_karlsruhe_opposes_bce_2020"
			kind:      "opposes"
			fromActor: "bundesbank_karlsruhe"
			toActor:   "bce_eurosyst"
			start:     "2020-05-05"
			end:       "2020-05-05"
			pieceId:   "MOD-011"
			note:      "Le Bundesverfassungsgericht (2 BvR 859/15) émet de « sérieuses objections » sur l'art. 123 TFUE, juge l'arrêt CJUE Weiss « incompréhensible » et soumet la BCE à un ultimatum de trois mois sur la proportionnalité du PSPP."
		},
		{
			id:        "rel_boe_finances_hm_treasury_2020"
			kind:      "finances"
			fromActor: "bank_of_england"
			toActor:   "hm_treasury"
			start:     "2020-04-09"
			end:       "2020-12-31"
			pieceId:   "MOD-024"
			note:      "Extension temporaire du Ways and Means Facility permettant des avances directes en sterling de la Bank of England au Trésor britannique pendant la crise Covid-19."
		},
		{
			id:        "rel_marches_opposes_boe_gilts_2022"
			kind:      "opposes"
			fromActor: "marches_obligataires"
			toActor:   "bank_of_england"
			start:     "2022-09-28"
			end:       "2022-10-14"
			pieceId:   "MOD-025"
			note:      "Crise de liquidité sur les gilts contraignant la Bank of England à une intervention d'urgence et inaugurant l'inversion des flux budgétaires de l'APF (~£100,1 bn payés par HM Treasury sur 2022–2025)."
		},
	]

	claims: {
		"MOD-CL-001": {
			id:       "MOD-CL-001"
			author:   "Récit souverainiste populaire (« loi Pompidou-Giscard-Rothschild »)"
			text:     "La loi du 3 janvier 1973 (art. 25) interdit à l'État d'emprunter à la Banque de France et déclenche l'explosion de la dette publique."
			verdict:  "refute"
			pieceIds: ["MOD-004", "MOD-005", "MOD-012", "MOD-018"]
			note:     "L'art. 25 interdit uniquement au Trésor d'être présentateur de ses propres effets à l'escompte ; l'art. 19 maintient explicitement les avances et prêts directs par convention (20,5 Md F dont 10,5 Md F gratuits dans la convention du 17 sept. 1973) et l'art. 24 autorise l'acquisition de créances sur l'État. En 1980, la dette publique reste à 21,1 % du PIB."
		}
		"MOD-CL-002": {
			id:       "MOD-CL-002"
			author:   "Récit souverainiste populaire (« loi de 1973 »)"
			text:     "La loi du 3 janvier 1973 abroge le Circuit du Trésor et met fin aux concours gratuits de la Banque de France."
			verdict:  "refute"
			pieceIds: ["MOD-003", "MOD-005", "MOD-006", "MOD-021"]
			note:     "Les planchers de bons du Trésor (25 % dès 1948) ont été supprimés dès janvier 1967 par Michel Debré et Jean-Yves Haberer, six ans avant 1973 ; la convention de sept. 1973 maintient 10,5 Md F gratuits (solde monté à 36,03 Md F en déc. 1992) ; la mise en marché de la dette est l'œuvre de la Direction du Trésor en 1984–1987 (loi bancaire 1984, OAT, MATIF, SVT)."
		}
		"MOD-CL-011": {
			id:       "MOD-CL-011"
			author:   "Sycophante, reformulation d’une partie du récit MOD-CL-002"
			text:     "La loi du 3 janvier 1973 a interdit tout concours sans intérêt de la Banque de France au Trésor."
			verdict:  "refute"
			pieceIds: ["MOD-004", "MOD-005"]
			note:     "La loi renvoie les conditions des avances à une convention. Celle du 17 septembre prévoit expressément une tranche sans intérêt."
			legalProof: {
				scope: "France, 1973 · Conditions des avances au Trésor"
				limit: "Un plafond autorisé ne dit pas combien le Trésor a effectivement emprunté, ni pourquoi la dette publique a augmenté."
				reopenIf: "Revoir la conclusion si le texte approuvé par le Parlement diffère de l’annexe du Sénat sur la rémunération des concours."
				links: {
					"loi-1973-art19": {
						pieceId:   "MOD-004"
						direction: "contexte"
						focus:     "Ces conventions doivent être approuvées par le Parlement."
						reason:    "L’article 19 permet des avances par convention approuvée par le Parlement. Il ne fixe ni montant ni taux."
						sha256:    "ccdaf8a7e1f9107a8038fa53f1c91310850c0c84a3bd51819185ef9f2c416a01"
					}
					"convention-1973-art2": {
						pieceId:   "MOD-005"
						direction: "contredit"
						focus:     "Dans la limite de 10,5 milliards de francs, ces concours ne sont pas rémunérés."
						reason:    "Sur un plafond initial de 20,5 milliards de francs, 10,5 milliards ne portent pas intérêt. Cette seule tranche contredit l’idée d’une interdiction totale. L’article 5 permet d’ajuster les montants."
						sha256:    "8b2bcb09258bd35a87e1953f553c5f48db5dbb5758618cd297e30626980618b9"
					}
				}
			}
		}
		"MOD-CL-003": {
			id:       "MOD-CL-003"
			author:   "Récit souverainiste populaire (« loi de 1973 »)"
			text:     "La loi du 3 janvier 1973 a institué l'indépendance de la Banque de France vis-à-vis de l'exécutif."
			verdict:  "refute"
			pieceIds: ["MOD-004", "MOD-009", "MOD-020"]
			note:     "En juin 1974, dix-sept mois après la loi du 3 janvier 1973, le gouverneur Olivier Wormser est limogé aussitôt après sa tribune dans Le Figaro (archives diplomatiques 314PAAP). L'indépendance légale n'entre en vigueur qu'au 1er janvier 1994 (loi n° 93-1444 du 31 décembre 1993)."
		}
		"MOD-CL-004": {
			id:       "MOD-CL-004"
			author:   "Audit constitutionnel sur pièces (Dossier 02)"
			text:     "Le 3 août 1993, le Conseil constitutionnel censure l'indépendance de la Banque de France au motif que la politique monétaire relève du Gouvernement tant que Maastricht n'est pas entré en vigueur."
			verdict:  "confirme"
			pieceIds: ["MOD-007", "MOD-008", "MOD-009"]
			note:     "Dans sa décision 93-324 DC (cons. 8 et 10), le Conseil constitutionnel censure les dispositions instaurant l'indépendance sur le fondement des art. 20 et 21 de la Constitution. Après entrée en vigueur de Maastricht (1er nov. 1993), la loi du 31 décembre 1993 rétablit l'indépendance au 1er janvier 1994, date à laquelle s'applique aussi l'interdiction des crédits directs (art. 3 de la loi du 4 août 1993)."
		}
		"MOD-CL-005": {
			id:       "MOD-CL-005"
			author:   "Doctrine orthodoxe de la stricte séparation monétaire-budgétaire"
			text:     "L'article 123 TFUE empêche tout achat massif de dette publique par l'Eurosystème et maintient le bilan central strictement séparé des finances publiques."
			verdict:  "refute"
			pieceIds: ["MOD-010", "MOD-011", "MOD-015", "MOD-016"]
			note:     "L'interdiction ne porte que sur le marché primaire : sur le marché secondaire, l'Eurosystème a racheté jusqu'à ~830,4 Md€ de titres publics français entre 2015 et 2022 (PSPP 528,1 Md€ + PEPP 302,3 Md€), faisant passer le bilan de la BdF de 13,2 % du PIB (moyenne 1949–2006) à 68,2 % en juin 2020 (2 042,8 Md€ fin 2021), sous tension juridique aiguë entre CJUE et Karlsruhe."
		}
		"MOD-CL-006": {
			id:       "MOD-CL-006"
			author:   "Analyse institutionnelle critique (Dossier 02)"
			text:     "En période de crise souveraine, la BCE dispose d'un levier politique direct et d'un veto de liquidité sur un État membre de la zone euro."
			verdict:  "confirme"
			pieceIds: ["MOD-022", "MOD-023"]
			note:     "Établi sur sources primaires BCE : lettres confidentielles du 5 août 2011 de Trichet exigeant des réformes du marché du travail à Madrid et Rome 48 h avant la réactivation du SMP, puis communiqué du 28 juin 2015 gelant le plafond de l'ELA grecque, déclenchant la fermeture des banques dès le 29 juin jusqu'à l'accord politique du 16 juillet."
		}
		"MOD-CL-007": {
			id:       "MOD-CL-007"
			author:   "Comparaison bancaire internationale simplifiée"
			text:     "Les pertes post-QE de 2023–2025 sont traitées de façon identique par la Banque de France, la Bank of England et la Federal Reserve, et aucune grande banque centrale indépendante n'autorise de découvert direct à l'État."
			verdict:  "refute"
			pieceIds: ["MOD-017", "MOD-024", "MOD-025", "MOD-026"]
			note:     "La Bank of England conserve le Ways and Means Facility (découvert direct étendu le 9 avril 2020). Sur les pertes post-QE : la BdF absorbe -12,4 Md€ (2023) et -17,9 Md€ (2024 ; -7,7 Md€ net) par le FRG puis +9,7 Md€ de reprise RRRODE adossée à l'or en 2025 ; HM Treasury paie ~£100,1 bn en cash à l'APF (2022–2025) ; la Fed enregistre un actif différé (deferred asset) de $243,5 bn fin 2025 sans chèque du Trésor."
		}
		"MOD-CL-008": {
			id:       "MOD-CL-008"
			author:   "Récit nostalgique du Circuit du Trésor et de la « guerre de l'or »"
			text:     "Le Circuit du Trésor garantissait une souveraineté monétaire sans contrainte extérieure et de Gaulle a envoyé un cuirassé rapatrier l'or français depuis Fort Knox."
			verdict:  "refute"
			pieceIds: ["MOD-003", "MOD-018", "MOD-019", "MOD-027"]
			note:     "Le régime administré s'est accompagné de 6 dévaluations (1945–1969) puis 3 autres (1981–1983) et de frictions publiques avec le gouverneur (Baumgartner 1952). Les $1 485,1 M d'or acquis en 1965–1966 provenaient de la Fed de New York (rapatriés par cargos et avions lors de l'opération Vide-Gousset) et $925 M (62,3 %) ont été revendus au Trésor américain dès 1968–1969 après Mai 68."
		}
		"MOD-CL-009": {
			id:       "MOD-CL-009"
			author:   "Mémoire institutionnelle Banque de France / BCE"
			text:     "L'indépendance et l'euro ont durablement réduit le coût de la dette sans contrepartie budgétaire cachée lors de la normalisation monétaire."
			verdict:  "tronque"
			pieceIds: ["MOD-012", "MOD-013", "MOD-014", "MOD-017"]
			note:     "Confirmé entre 1999 et 2020 (charge d'intérêts ramenée de 3,8 % du PIB en 1996 à 1,3–1,4 % en 2020), mais tronqué pour 2023–2025 : la hausse des taux fait remonter la charge d'intérêts à 64,7 Md€ (2,2 % du PIB) sur une dette de 3 460,1 Md€ (115,7 % PIB fin 2025 ; 119,0 % T2 2026), porte la détention non-résidente à 55,4 % et prive l'État de dividendes BdF en 2023–2024 (-30,2 Md€ de revenus monétaires cumulés)."
		}
		"MOD-CL-010": {
			id:       "MOD-CL-010"
			author:   "Contrôle archivistique interne (Dossier 02)"
			text:     "Les délibérations internes complètes du Conseil national du crédit (1946–1991) et les projets statutaires de 1946–1973 sont déjà dépouillés en salle de lecture."
			verdict:  "tronque"
			pieceIds: ["MOD-002", "MOD-018"]
			note:     "Les fonds ABF (1427200301 AR 1–372, 1180200501 AR 5–6, 1201200401 AR 9) sont localisés et inventoriés en ligne (MOD-002, statut localise), mais restent à dépouiller en salle de lecture pour documenter les arbitrages internes."
		}
	}

	theses: {
		"TH-01": {
			id:      "TH-01"
			title:   "Le mythe souverainiste de la « loi Pompidou-Giscard-Rothschild du 3 janvier 1973 » comme bascule unique vers la dette privée"
			authors: "Étienne Chouard, discours militants et politiques récurrents (depuis ~2008)"
			status:  "refuted"
			supportingPieceIds: ["MOD-004"]
			refutingPieceIds: ["MOD-003", "MOD-004", "MOD-005", "MOD-006", "MOD-009", "MOD-012", "MOD-018", "MOD-020", "MOD-021"]
			allegesCauses: [
				{
					causeEvent:  "ev_maastricht_1992"
					effectEvent: "ev_loi_1973"
					note:        "Anachronisme juridique : l'interdiction absolue du financement monétaire direct issue du traité de Maastricht (7 févr. 1992, art. 104 / loi du 4 août 1993) est projetée rétroactivement sur la loi du 3 janvier 1973, dont l'art. 19 maintenait explicitement les avances par convention (20,5 Md F dont 10,5 Md F gratuits)."
				},
				{
					causeEvent:  "ev_big_bang_beregovoy"
					effectEvent: "ev_loi_1973"
					note:        "Anachronisme financier : la mise en marché de la dette publique (loi bancaire 1984, OAT 1985, MATIF 1986, SVT 1987) pilotée par Bercy est attribuée rétroactivement à la loi du 3 janvier 1973."
				},
				{
					causeEvent:  "ev_loi_1973"
					effectEvent: "ev_fin_planchers_debre_1967"
					note:        "Anachronisme institutionnel : la loi du 3 janvier 1973 est accusée d'avoir supprimé le Circuit du Trésor alors que les planchers de bons du Trésor avaient déjà été abrogés six ans plus tôt, le 21 janvier 1967, par Michel Debré et Jean-Yves Haberer."
				},
			]
			allegesAlliances: []
			requiresUnopenedPieceIds: ["MOD-002"]
		}
		"TH-02": {
			id:      "TH-02"
			title:   "La thèse orthodoxe de la « neutralité technique » et de la stricte séparation monétaire-budgétaire de la BCE"
			authors: "Mémoire institutionnelle Banque de France / BCE, Rapport Delors (1989), Kydland & Prescott (1977), Rogoff (1985)"
			status:  "refuted"
			supportingPieceIds: ["MOD-010"]
			refutingPieceIds: ["MOD-008", "MOD-011", "MOD-014", "MOD-015", "MOD-016", "MOD-017", "MOD-022", "MOD-023"]
			allegesCauses: []
			allegesAlliances: [
				{
					actorA: "bce_eurosyst"
					actorB: "bundesbank_karlsruhe"
					start:  "2015-03-09"
					end:    "2020-05-05"
					note:   "La doctrine orthodoxe postule une conformité technique pacifique du PSPP au cadre juridique européen et allemand, contredite par l'arrêt de Karlsruhe du 5 mai 2020 (MOD-011)."
				},
				{
					actorA: "bce_eurosyst"
					actorB: "grece_syriza"
					start:  "2015-01-25"
					end:    "2015-07-16"
					note:   "Le récit de neutralité apolitique présente la BCE comme un fournisseur technique de liquidité sans coercition politique sur les États membres, contredit par le gel de l'ELA grecque du 28 juin 2015 (MOD-023)."
				},
			]
			requiresUnopenedPieceIds: []
		}
		"TH-03": {
			id:      "TH-03"
			title:   "Transfert consenti et contradictoire de souveraineté : démontage progressif du Circuit (1967–1987), verrou constitutionnel européen (1992–1993) puis retour massif et asymétrique de la monétisation par le marché secondaire (2015–2025)"
			authors: "Synthèse sur pièces Dossier 02 ; socio-histoire de la dette (B. Lemoine, L. Quennouëlle-Corre) ; histoire monétaire (É. Monnet, O. Feiertag, B. Blancheton) ; économie politique critique (M. Aglietta, A. Orléan)"
			status:  "consensus"
			supportingPieceIds: [
				"MOD-001",
				"MOD-003",
				"MOD-004",
				"MOD-005",
				"MOD-006",
				"MOD-007",
				"MOD-008",
				"MOD-009",
				"MOD-010",
				"MOD-011",
				"MOD-012",
				"MOD-013",
				"MOD-014",
				"MOD-015",
				"MOD-016",
				"MOD-017",
				"MOD-018",
				"MOD-019",
				"MOD-020",
				"MOD-021",
				"MOD-022",
				"MOD-023",
				"MOD-027",
				"MOD-028",
			]
			refutingPieceIds: []
			allegesCauses: [
				{
					causeEvent:  "ev_fin_planchers_debre_1967"
					effectEvent: "ev_big_bang_beregovoy"
					note:        "La suppression des planchers de bons du Trésor en 1967 ouvre le retrait progressif du financement administré, achevé par la mise en marché de la dette (OAT, MATIF, SVT) en 1984–1987."
				},
				{
					causeEvent:  "ev_choc_volcker_rigueur_1983"
					effectEvent: "ev_big_bang_beregovoy"
					note:        "Le choc des taux Volcker et la crise de réserves de mars 1983 poussent Bercy à moderniser la dette publique pour attirer les capitaux internationaux."
				},
				{
					causeEvent:  "ev_maastricht_1992"
					effectEvent: "ev_censure_cc_1993"
					note:        "L'absence d'entrée en vigueur du traité de Maastricht au 3 août 1993 conduit le Conseil constitutionnel à censurer l'indépendance de la Banque de France (DC 93-324)."
				},
				{
					causeEvent:  "ev_censure_cc_1993"
					effectEvent: "ev_loi_independance_1993"
					note:        "La censure du 3 août 1993 impose d'attendre l'entrée en vigueur de Maastricht (1er nov. 1993) pour rétablir l'indépendance par la loi du 31 décembre 1993."
				},
				{
					causeEvent:  "ev_lancement_pspp_qe_2015"
					effectEvent: "ev_pertes_post_qe_2023_2025"
					note:        "L'accumulation de ~830 Md€ de titres publics français à taux bas expose le bilan de la Banque de France à des pertes ordinaires records (-12,4 Md€ en 2023 ; -17,9 Md€ en 2024) lorsque les taux directeurs remontent."
				},
			]
			allegesAlliances:         []
			requiresUnopenedPieceIds: []
		}
		"TH-04": {
			id:      "TH-04"
			title:   "Comparaison souveraineté nationale (Bank of England, Federal Reserve) vs souveraineté partagée sans État fédéral (Eurosystème)"
			authors: "Contre-champ comparatif sur bilans audités (Dossier 02 : Banque de France, Bank of England APF/Ways & Means, Federal Reserve)"
			status:  "consensus"
			supportingPieceIds: [
				"MOD-010",
				"MOD-011",
				"MOD-017",
				"MOD-022",
				"MOD-023",
				"MOD-024",
				"MOD-025",
				"MOD-026",
			]
			refutingPieceIds: []
			allegesCauses: [
				{
					causeEvent:  "ev_intervention_boe_gilts_2022"
					effectEvent: "ev_pertes_post_qe_2023_2025"
					note:        "La hausse des taux et la crise des gilts inversent dès octobre 2022 les flux de l'APF (~£100,1 bn versés par HM Treasury), illustrant la divergence des architectures comptables et souveraines entre BoE, Fed et Eurosystème."
				},
			]
			allegesAlliances:         []
			requiresUnopenedPieceIds: []
		}
	}
}
