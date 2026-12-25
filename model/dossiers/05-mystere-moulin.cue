package moulin

import "sycophante.local/model/schema"

dossier: schema.#DossierModel & {
	slug:     "05-mystere-moulin"
	title:    "Le mystère Moulin"
	question: "Qui a livré Jean Moulin à Caluire le 21 juin 1943 : infiltration policière, trahison individuelle de René Hardy ou complot politique impliquant Combat et l'OSS ?"

	pieces: {
		"MOU-001": {
			id:             "MOU-001"
			title:          "CHRD Lyon — Comment Jean Moulin est-il mort ? De l'arrestation de Caluire aux tortures de Klaus Barbie"
			cote:           "Fiche thématique du Centre d'histoire de la Résistance et de la Déportation (Lyon)"
			depot:          "CHRD Lyon"
			date:           "2026"
			layer:          "interpretation"
			status:         "lu"
			role:           "historiography"
			country:        "FR"
			excerptCount:   3
			hasLocalMirror: false
			cites: ["MOU-003", "MOU-004"]
		}
		"MOU-002": {
			id:             "MOU-002"
			title:          "Jean-Pierre Azéma & Dominique Veillon — Le point sur Caluire (1994)"
			cote:           "Bulletins de l'Institut d'histoire du temps présent, n° 27, juin 1994, pp. 127-144"
			depot:          "Persée"
			date:           "1994-06"
			layer:          "interpretation"
			status:         "lu"
			role:           "historiography"
			country:        "FR"
			excerptCount:   3
			hasLocalMirror: false
			cites: ["MOU-003", "MOU-004", "MOU-007", "MOU-009", "MOU-026", "MOU-029"]
		}
		"MOU-003": {
			id:             "MOU-003"
			title:          "Rapport Flora — rapport final de l'enquête du Sipo-SD de Marseille sur l'affaire « Flora »"
			cote:           "Archives départementales des Bouches-du-Rhône, 56 W 14"
			depot:          "AD Bouches-du-Rhône"
			date:           "1943-07-19"
			layer:          "trace"
			status:         "localise"
			role:           "police_report"
			country:        "DE"
			excerptCount:   2
			hasLocalMirror: false
			cites: []
		}
		"MOU-004": {
			id:             "MOU-004"
			title:          "Rapport Kaltenbrunner — rapport du RSHA sur l'affaire de Caluire"
			cote:           "PA AA, Inland II g, Inl. II 26/3 Bd. XI (Inl. II 310 grs, photogrammes N. 327870–327875) ; AN 72AJ/36/II/pièce 24 b"
			depot:          "PA/AA (Berlin) / AN (Pierrefitte) / UQAM (éd. M. Bergès 2024)"
			date:           "1943-06-29"
			layer:          "trace"
			status:         "lu"
			role:           "intelligence_report"
			country:        "DE"
			excerptCount:   2
			hasLocalMirror: true
			cites: []
		}
		"MOU-005": {
			id:             "MOU-005"
			title:          "Rapport Boissarie — rapport du procureur général de Paris au ministre de la Justice sur l'acquittement de René Hardy"
			cote:           "Archives nationales, BB/18/7182, dossier 8 BL 4173"
			depot:          "Archives nationales (Pierrefitte-sur-Seine)"
			date:           "1947-03-08"
			layer:          "trace"
			status:         "localise"
			role:           "court_file"
			country:        "FR"
			excerptCount:   3
			hasLocalMirror: false
			cites: []
		}
		"MOU-006": {
			id:             "MOU-006"
			title:          "Archives nationales — inventaire FRAN_IR_057026, Correspondance de la division criminelle du ministère de la Justice"
			cote:           "BB/18/7000-BB/18/7243 ; inventaire FRAN_IR_057026"
			depot:          "Archives nationales (Pierrefitte-sur-Seine)"
			date:           "1946-1947"
			layer:          "trace"
			status:         "lu"
			role:           "inventory"
			country:        "FR"
			excerptCount:   3
			hasLocalMirror: false
			cites: []
		}
		"MOU-007": {
			id:             "MOU-007"
			title:          "La Contemporaine — Cour de justice de la Seine, ministère public c/ René Hardy (1947)"
			cote:           "F/RES/0334/11 ; F/RES/0335/5 ; F/RES/0335/6"
			depot:          "La Contemporaine (Nanterre)"
			date:           "1947-01-20/1947-01-24"
			layer:          "trace"
			status:         "localise"
			role:           "court_file"
			country:        "FR"
			excerptCount:   3
			hasLocalMirror: false
			cites: []
		}
		"MOU-008": {
			id:             "MOU-008"
			title:          "Archives nationales — Fonds Bluet, comptes rendus des procès Hardy (1947 et 1950)"
			cote:           "334AP/24 (procès janv. 1947) & 334AP/50 (procès avril-mai 1950)"
			depot:          "Archives nationales (Pierrefitte-sur-Seine)"
			date:           "1947-1950"
			layer:          "trace"
			status:         "localise"
			role:           "court_file"
			country:        "FR"
			excerptCount:   2
			hasLocalMirror: false
			cites: []
		}
		"MOU-009": {
			id:             "MOU-009"
			title:          "Dépôt central des archives de la justice militaire (Le Blanc) — dossiers du tribunal militaire, procès Hardy de 1950"
			cote:           "Non coté dans les instruments publics consultés"
			depot:          "DCAJM, 54 rue de la Guignière, 36300 Le Blanc"
			date:           "1950"
			layer:          "trace"
			status:         "a_localiser"
			role:           "court_file"
			country:        "FR"
			excerptCount:   2
			hasLocalMirror: false
			cites: []
		}
		"MOU-010": {
			id:             "MOU-010"
			title:          "Le Monde — « Si vous n'êtes pas intimement convaincus de la culpabilité de Hardy, acquittez-le » (25 janvier 1947)"
			cote:           "Le Monde, 25 janvier 1947"
			depot:          "Le Monde (archives)"
			date:           "1947-01-25"
			layer:          "trace"
			status:         "localise"
			role:           "press"
			country:        "FR"
			excerptCount:   1
			hasLocalMirror: false
			cites: []
		}
		"MOU-011": {
			id:             "MOU-011"
			title:          "Le Figaro — Arrestation de Jean Moulin : rencontre avec René Hardy, le « traître » désigné (21 juin 2023)"
			cote:           "Le Figaro, 21 juin 2023"
			depot:          "Le Figaro"
			date:           "2023-06-21"
			layer:          "trace"
			status:         "lu"
			role:           "press"
			country:        "FR"
			excerptCount:   2
			hasLocalMirror: false
			cites: ["MOU-005", "MOU-016"]
		}
		"MOU-012": {
			id:             "MOU-012"
			title:          "Annie Lacroix-Riz — La Non-épuration en France de 1943 aux années 1950 (2019), chapitre sur l'affaire Hardy"
			cote:           "Armand Colin, 2019, 664 p. ; pp. 351-373 et 432-462"
			depot:          "Armand Colin / ScholarVox"
			date:           "2019"
			layer:          "interpretation"
			status:         "lu"
			role:           "historiography"
			country:        "FR"
			excerptCount:   3
			hasLocalMirror: false
			cites: ["MOU-005", "MOU-003", "MOU-004", "MOU-016"]
		}
		"MOU-013": {
			id:             "MOU-013"
			title:          "Annie Lacroix-Riz — compte rendu d'Olivier Wieviorka, Histoire de la Résistance (Le Monde diplomatique, novembre 2013)"
			cote:           "Le Monde diplomatique, novembre 2013"
			depot:          "Le Monde diplomatique"
			date:           "2013-11"
			layer:          "interpretation"
			status:         "lu"
			role:           "historiography"
			country:        "FR"
			excerptCount:   1
			hasLocalMirror: false
			cites: ["MOU-016", "MOU-017"]
		}
		"MOU-014": {
			id:             "MOU-014"
			title:          "Annie Lacroix-Riz — « La vérité sur la livraison de Jean Moulin à Barbie » (Café marxiste, 14 novembre 2026)"
			cote:           "Initiative communiste, 7 novembre 2026 ; conférence du 14 novembre 2026"
			depot:          "Initiative communiste / Café marxiste"
			date:           "2026-11-14"
			layer:          "interpretation"
			status:         "lu"
			role:           "historiography"
			country:        "FR"
			excerptCount:   2
			hasLocalMirror: false
			cites: ["MOU-005", "MOU-012"]
		}
		"MOU-015": {
			id:             "MOU-015"
			title:          "Jacques Gelin — L'Affaire Jean Moulin : trahison ou complot ? (Gallimard, 2013)"
			cote:           "Gallimard, 2013, 22 p. d'extrait (introduction)"
			depot:          "Gallimard"
			date:           "2013"
			layer:          "interpretation"
			status:         "lu"
			role:           "historiography"
			country:        "FR"
			excerptCount:   4
			hasLocalMirror: false
			cites: ["MOU-003", "MOU-004", "MOU-007", "MOU-008", "MOU-018"]
		}
		"MOU-016": {
			id:             "MOU-016"
			title:          "Pierre de Bénouville — Le Sacrifice du matin (1946), le financement américain de Combat"
			cote:           "Robert Laffont, 1946, pp. 384-385"
			depot:          "Robert Laffont (cité via Mediapart)"
			date:           "1946"
			layer:          "trace"
			status:         "localise"
			role:           "memoir"
			country:        "FR"
			excerptCount:   1
			hasLocalMirror: false
			cites: []
		}
		"MOU-017": {
			id:             "MOU-017"
			title:          "Robert Belot & Gilbert Karpman — L'Affaire suisse : la Résistance a-t-elle trahi de Gaulle ? (Dunod, 2009)"
			cote:           "Dunod, 2009"
			depot:          "Dunod"
			date:           "2009"
			layer:          "interpretation"
			status:         "lu"
			role:           "historiography"
			country:        "FR"
			excerptCount:   1
			hasLocalMirror: false
			cites: ["MOU-016", "MOU-021", "MOU-027"]
		}
		"MOU-018": {
			id:             "MOU-018"
			title:          "Rapport Groussard (fin 1942) — Moulin présenté comme proche des communistes et possible agent soviétique"
			cote:           "Rapport non localisé ; cité par Jacques Gelin, L'Affaire Jean Moulin, 2013, pp. 16-17"
			depot:          "Non localisé (archives du BCRA / SHD ?)"
			date:           "1942-12"
			layer:          "interpretation"
			status:         "a_localiser"
			role:           "intelligence_report"
			country:        "FR"
			excerptCount:   2
			hasLocalMirror: false
			cites: []
		}
		"MOU-019": {
			id:             "MOU-019"
			title:          "André Malraux — discours pour le transfert des cendres de Jean Moulin au Panthéon (19 décembre 1964)"
			cote:           "Discours prononcé à Paris le 19 décembre 1964"
			depot:          "Assemblée nationale"
			date:           "1964-12-19"
			layer:          "memoire"
			status:         "lu"
			role:           "primary_record"
			country:        "FR"
			excerptCount:   2
			hasLocalMirror: true
			cites: []
		}
		"MOU-020": {
			id:             "MOU-020"
			title:          "László Nemes — Moulin (2026), dossier de presse et réception"
			cote:           "Dossier de presse du film, 2026"
			depot:          "Cinéart / Parenthesis Cinema"
			date:           "2026-10-28"
			layer:          "memoire"
			status:         "lu"
			role:           "fiction"
			country:        "FR"
			excerptCount:   2
			hasLocalMirror: false
			cites: ["MOU-019"]
		}
		"MOU-021": {
			id:             "MOU-021"
			title:          "Greg Bradsher — Allen Dulles à Berne (1942–1945)"
			cote:           "NARA, The Text Message, 9 novembre 2012"
			depot:          "US National Archives"
			date:           "2012-11-09"
			layer:          "interpretation"
			status:         "lu"
			role:           "historiography"
			country:        "US"
			excerptCount:   2
			hasLocalMirror: false
			cites: []
		}
		"MOU-022": {
			id:             "MOU-022"
			title:          "Archives départementales du Rhône — Cour d'assises du Rhône, le procès de Klaus Barbie (1987)"
			cote:           "4544W 1-95 ; 5024W 1-4 ; 5225W 1-9"
			depot:          "Archives départementales du Rhône et de la métropole de Lyon"
			date:           "1987-05-11/1987-07-04"
			layer:          "trace"
			status:         "localise"
			role:           "court_file"
			country:        "FR"
			excerptCount:   2
			hasLocalMirror: true
			cites: []
		}
		"MOU-023": {
			id:             "MOU-023"
			title:          "L'affaire Aubrac (1997) — Gérard Chauvy, Aubrac, Lyon 1943 ; la table ronde de Libération ; le procès en diffamation"
			cote:           "Gérard Chauvy, Aubrac, Lyon 1943, Albin Michel, 1997 ; Libération, 1997 ; Larousse, Journal de l'année 1998 ; History Today, 2001"
			depot:          "Albin Michel / Libération / Larousse / History Today"
			date:           "1997"
			layer:          "memoire"
			status:         "lu"
			role:           "historiography"
			country:        "FR"
			excerptCount:   2
			hasLocalMirror: false
			cites: ["MOU-022"]
		}
		"MOU-024": {
			id:             "MOU-024"
			title:          "Rapports Kaltenbrunner I (27 mai 1943) & II (29 juin 1943) — traductions d'archives AN 72AJ/36/II/24 a-d (édition UQAM 2024)"
			cote:           "PA AA, Inland II g, Inl. II 26/3 Bd. XI (Inl. II 310 grs, photogrammes N. 327870–327875) ; AN 72AJ/36/II/pièces 24 a-d"
			depot:          "PA AA (Berlin) / AN (Pierrefitte) / UQAM Classiques des sciences sociales"
			date:           "1943-05-27/1943-06-29"
			layer:          "trace"
			status:         "lu"
			role:           "intelligence_report"
			country:        "DE"
			excerptCount:   2
			hasLocalMirror: true
			cites: []
		}
		"MOU-025": {
			id:             "MOU-025"
			title:          "Allan A. Ryan Jr. (US Department of Justice) — Klaus Barbie and the United States Government (2 août 1983)"
			cote:           "US Department of Justice, Criminal Division, Office of Special Investigations, 2 août 1983 (224 p.) + Exhibits (30 août 1983)"
			depot:          "US Department of Justice / Internet Archive"
			date:           "1983-08-02"
			layer:          "trace"
			status:         "lu"
			role:           "official_inquiry"
			country:        "US"
			excerptCount:   3
			hasLocalMirror: true
			cites: []
		}
		"MOU-026": {
			id:             "MOU-026"
			title:          "The National Archives (TNA, Kew) — Cotes SOE, MI5, Foreign Office et War Office sur Moulin, Combat et Barbie"
			cote:           "HS 6/421 ; HS 6/380 ; HS 7/247 & 249 ; HS 8/897/36 ; HS 9/1070/6 (Moulin) ; HS 9/542/8 (Frenay) ; KV 6/17 (Combat) ; KV 6/24 (REX) ; FO 371/36059 ; WO 208/5246 (Barbie 1947)"
			depot:          "The National Archives (Kew, Royaume-Uni)"
			date:           "1942-1983"
			layer:          "trace"
			status:         "localise"
			role:           "inventory"
			country:        "UK"
			excerptCount:   2
			hasLocalMirror: false
			cites: []
		}
		"MOU-027": {
			id:             "MOU-027"
			title:          "NARA RG 226 (OSS Berne / Dulles) & CIA CREST / IWG Breitman (2001) — Financement de Combat vs dossier CIA de Barbie"
			cote:           "NARA RG 226, Entries 92, 123 (Box 9, Folder 95), 134, 190, 190C, 210, 216 (Dulles Notebooks) ; NARA RG 84, Entries 3207 & 3220 ; NARA RG 263, Entry ZZ-16, Box 4 (Barbie)"
			depot:          "NARA (College Park) / CIA FOIA (CREST) / IWG"
			date:           "1942-2001"
			layer:          "trace"
			status:         "lu"
			role:           "inventory"
			country:        "US"
			excerptCount:   1
			hasLocalMirror: true
			cites: []
		}
		"MOU-028": {
			id:             "MOU-028"
			title:          "Inventaires français vérifiés — AN 72AJ (rapport Serreulles, aveux Hardy 1947), BB/18/7215 (Barbie) & SHD GR 28 P 11 (double dossier Hardy)"
			cote:           "AN 72AJ/36, 47, 48, 233, 234, 524, 1910 ; AN BB/18/7215 (8 BL 5669) ; SHD GR 28 P 3 180 ; SHD GR 28 P 11/49 (13626) & 61 (4381)"
			depot:          "Archives nationales (Pierrefitte) / SHD (Vincennes)"
			date:           "1943-1971"
			layer:          "trace"
			status:         "lu"
			role:           "inventory"
			country:        "FR"
			excerptCount:   2
			hasLocalMirror: true
			cites: []
		}
		"MOU-029": {
			id:             "MOU-029"
			title:          "Sources primaires françaises lues en ligne — Ce Soir (28 mars 1947, R. Aubrac), aveu tactique de Hardy (25 avril 1950) & lettre de de Gaulle à Laure Moulin (8 avril 1947)"
			cote:           "Ce Soir, 28 mars 1947 (RetroNews/BnF) ; Cahiers de l'IHTP n° 27, juin 1994, pp. 140-141 & 163-164 (Persée)"
			depot:          "RetroNews (BnF) / Persée (IHTP)"
			date:           "1947-03-28/1950-04-25"
			layer:          "trace"
			status:         "lu"
			role:           "press"
			country:        "FR"
			excerptCount:   3
			hasLocalMirror: false
			cites: []
		}
		"MOU-030": {
			id:             "MOU-030"
			title:          "Gilles Morin — Compte rendu critique de La Non-épuration en France d'Annie Lacroix-Riz (20 & 21. Revue d'histoire, 2020)"
			cote:           "20 & 21. Revue d'histoire, n° 145, 2020/1, pp. 151-168"
			depot:          "Presses de Sciences Po / PDF public"
			date:           "2020"
			layer:          "interpretation"
			status:         "lu"
			role:           "historiography"
			country:        "FR"
			excerptCount:   1
			hasLocalMirror: false
			cites: ["MOU-012"]
		}
		"MOU-031": {
			id:             "MOU-031"
			title:          "La bataille des thèses (1977–2007) — Frenay, Wolton, Vidal-Naquet, Cordier, Baynac & Péan"
			cote:           "H. Frenay (1977) ; T. Wolton (1993) ; P. Vidal-Naquet, Le Trait empoisonné (1993) ; D. Cordier (1993, 1999) ; J. Baynac (1998, 2007) ; P. Péan (1998, 1999)"
			depot:          "Éditions La Découverte / Gallimard / Persée / L'Histoire"
			date:           "1977-2007"
			layer:          "interpretation"
			status:         "lu"
			role:           "historiography"
			country:        "FR"
			excerptCount:   2
			hasLocalMirror: false
			cites: ["MOU-002", "MOU-015", "MOU-018"]
		}
		"MOU-032": {
			id:             "MOU-032"
			title:          "Le verrou juridique — Jugement famille Hardy c/ Claude Berri (juin 1999), arrêt CEDH Chauvy c. France (2004) & polémique TF1 (2003)"
			cote:           "TGI Paris, juin 1999 (Lucie Aubrac / Renn Productions) ; TGI Paris 2 avril 1998, CA Paris 10 fév. 1999, Cass. crim. 27 juin 2000 (99-81622), CEDH 29 juin 2004 (64915/01)"
			depot:          "HUDOC (CEDH) / Lextenso / AlloCiné-AFP / Le Parisien"
			date:           "1998-2004"
			layer:          "memoire"
			status:         "lu"
			role:           "court_file"
			country:        "FR"
			excerptCount:   1
			hasLocalMirror: true
			cites: ["MOU-007", "MOU-008", "MOU-023"]
		}
		"MOU-033": {
			id:             "MOU-033"
			title:          "L'entretien médiatique du pseudo-mystère (2013–2026) — « JFK », 80e anniversaire, bandes Barbie/Heidemann (mai 2025) & film Nemes (oct. 2026)"
			cote:           "Le Point (2013, 2023, 2025) ; France Info (2023) ; Tribune de Lyon (O. Vallade, 2023) ; La Tribune Dimanche & Ouest-France (mai 2025) ; Midi Libre & Marianne (oct. 2026)"
			depot:          "Presse française / Hoover Institution (bandes Heidemann 1979)"
			date:           "2013-2026"
			layer:          "memoire"
			status:         "lu"
			role:           "press"
			country:        "FR"
			excerptCount:   2
			hasLocalMirror: false
			cites: ["MOU-015", "MOU-020", "MOU-032"]
		}
	}

	actors: {
		moulin: {
			id:    "moulin"
			label: "Jean Moulin (alias Rex / Max / Régis)"
			kind:  "person"
			camp:  "France libre / CNR"
			phases: [
				{
					role: {
						"délégué général du général de Gaulle et président du CNR"
						#source: "MOU-001"
						#prev: {
							"agent soviétique / cryptocommuniste (réfuté)"
							#source: "MOU-018"
						}
					}
					camp:    "France libre / CNR"
					since:   "1942-01-01"
					expired: "1943-06-21"
				},
			]
		}
		hardy: {
			id:    "hardy"
			label: "René Hardy (alias Didot / André Legat)"
			kind:  "person"
			camp:  "Combat / MUR"
			phases: [
				{
					role: {
						"responsable NAP-Fer de Combat"
						#source: "MOU-001"
					}
					camp:    "Combat / MUR"
					since:   "1942-12-01"
					expired: "1943-06-07"
				},
				{
					role: {
						"relâché par Barbie, suspect de jeu d'agents (Spiel)"
						#source:  "MOU-024"
						#locator: "Kaltenbrunner II (29 juin 1943)"
					}
					camp:    "Combat / suspect de jeu d'agents (Sipo-SD)"
					since:   "1943-06-10"
					expired: "1943-06-21"
				},
				{
					role: {
						"deux fois acquitté (bénéfice du doute puis minorité de faveur 4-3)"
						#source: "MOU-007"
					}
					camp:    "Justiciable acquitté (1947 & 1950)"
					since:   "1947-01-24"
					expired: "1950-05-08"
				},
			]
		}
		barbie: {
			id:    "barbie"
			label: "Klaus Barbie (chef de la section IV du KdS de Lyon)"
			kind:  "person"
			camp:  "Allemagne nazie (Sipo-SD)"
			phases: [
				{
					role: {
						"chef de la section IV (Gestapo) du KdS de Lyon"
						#source: "MOU-001"
					}
					camp:    "Allemagne nazie (Sipo-SD)"
					since:   "1942-11-11"
					expired: "1944-08-24"
				},
				{
					role: {
						"fugitif SS traqué par US/UK (CROWCASS & Operation Selection Board)"
						#source: "MOU-025"
					}
					camp:    "Fugitif SS (zones US/UK)"
					since:   "1945-07-01"
					expired: "1947-02-23"
				},
				{
					role: {
						"agent du CIC US Army protégé puis exfiltré en Bolivie"
						#source:  "MOU-025"
						#locator: "Rapport Ryan, pp. 38-39 et 193-210"
						#prev: {
							"agent OSS dès 1943 (télescopage allégué)"
							#source: "MOU-014"
						}
					}
					camp:    "Alliés (informateur CIC US Army)"
					since:   "1947-04-18"
					expired: "1951-03-23"
				},
			]
		}
		frenay: {
			id:    "frenay"
			label: "Henri Frenay (chef de Combat)"
			kind:  "person"
			camp:  "Combat / MUR"
			phases: [
				{
					role: {
						"fondateur de Combat, cible prioritaire n° 1 de la répression allemande"
						#source:  "MOU-024"
						#locator: "Kaltenbrunner I (27 mai 1943)"
						#prev: {
							"allié supposé du SD de Lyon"
							#source: "MOU-014"
						}
					}
					camp:    "Combat / MUR"
					since:   "1940-08-15"
					expired: "1943-06-21"
				},
				{
					role: {
						"commissaire puis ministre des Prisonniers, Déportés et Réfugiés"
						#source: "MOU-015"
					}
					camp:    "CFLN / GPRF"
					since:   "1943-11-09"
					expired: "1945-11-21"
				},
			]
		}
		benouville: {
			id:    "benouville"
			label: "Pierre de Bénouville (alias Fabri)"
			kind:  "person"
			camp:  "Combat / MUR"
			phases: [
				{
					role: {
						"militant d'extrême droite / maréchaliste puis réseau Carte"
						#source: "MOU-015"
					}
					camp:    "Extrême droite / maréchalisme puis réseau Carte"
					since:   "1940-07-01"
					expired: "1942-10-31"
				},
				{
					role: {
						"dirigeant de Combat et intermédiaire OSS à Berne"
						#source:  "MOU-016"
						#locator: "Le Sacrifice du matin, pp. 384-385 ; confirmé par MOU-017"
					}
					camp:    "Combat / MUR"
					since:   "1942-11-01"
					expired: "1944-08-31"
				},
			]
		}
		aubry: {
			id:    "aubry"
			label: "Henri Aubry (chef d'état-major de l'AS pour Combat)"
			kind:  "person"
			camp:  "Combat / MUR"
		}
		delestraint: {
			id:    "delestraint"
			label: "Général Charles Delestraint (alias Vidal)"
			kind:  "person"
			camp:  "Armée secrète / France libre"
		}
		aubrac: {
			id:    "aubrac"
			label: "Raymond et Lucie Aubrac"
			kind:  "person"
			camp:  "Libération-Sud / MUR"
			phases: [
				{
					role: {
						"chef paramilitaire de Libération-Sud, lavé de la calomnie Barbie/Chauvy"
						#source: "MOU-023"
						#prev: {
							"agent double accusé dans le Testament de Barbie (réfuté CEDH 2004)"
							#source: "MOU-032"
						}
					}
					camp:    "Libération-Sud / MUR"
					since:   "1941-07-01"
					expired: "1944-08-31"
				},
			]
		}
		lydie_bastien: {
			id:    "lydie_bastien"
			label: "Lydie Bastien"
			kind:  "person"
			camp:  "Entourage de René Hardy"
		}
		groussard: {
			id:    "groussard"
			label: "Colonel Georges Groussard"
			kind:  "person"
			camp:  "Réseau Gilbert / Résistance anticommuniste"
		}
		multon_moog: {
			id:    "multon_moog"
			label: "Jean Multon (Lunel) & Robert Moog (K 30)"
			kind:  "organisation"
			camp:  "Agents infiltrés (Abwehr / Sipo-SD)"
		}
		combat: {
			label: "Mouvement Combat"
			kind:  "organisation"
			camp:  "Résistance intérieure"
		}
		oss_berne: {
			label: "Station OSS de Berne"
			kind:  "state_service"
			camp:  "Alliés (États-Unis / OSS)"
		}
		allen_dulles: {
			label: "Allen W. Dulles"
			kind:  "person"
			camp:  "Alliés (États-Unis / OSS)"
			phases: [
				{
					role: {
						"chef de la station OSS de Berne"
						#source:  "MOU-021"
						#locator: "Greg Bradsher, The Text Message, 9 novembre 2012, premier paragraphe"
						#prev: {
							"chef de l'OSS-Europe (titre anachronique)"
							#source: "MOU-014"
						}
					}
					camp:    "Alliés (États-Unis / OSS)"
					since:   "1942-11-09"
					expired: "1945-05-08"
				},
			]
		}
		cic_us_army: {
			id:    "cic_us_army"
			label: "Counter Intelligence Corps (CIC / 66e CIC, US Army)"
			kind:  "state_service"
			camp:  "Alliés (États-Unis / US Army)"
		}
		rsha_sd: {
			id:    "rsha_sd"
			label: "RSHA / Sipo-SD (Berlin & KdS Lyon)"
			kind:  "state_service"
			camp:  "Allemagne nazie (RSHA / SS)"
		}
		sipo_marseille: {
			id:    "sipo_marseille"
			label: "Sipo-SD de Marseille (enquête Flora)"
			kind:  "state_service"
			camp:  "Allemagne nazie (Sipo-SD)"
		}
		allies_us_uk: {
			id:    "allies_us_uk"
			label: "Services alliés américains et britanniques (CROWCASS / Operation Selection Board)"
			kind:  "state_service"
			camp:  "Alliés (US / UK)"
		}
		boissarie: {
			id:    "boissarie"
			label: "André Boissarie (procureur général de Paris)"
			kind:  "person"
			camp:  "Justice française (Parquet)"
		}
	}

	events: {
		ev_dulles_bern: {
			id:               "ev_dulles_bern"
			label:            "Arrivée d'Allen Dulles à Berne pour diriger la station OSS en Suisse"
			start:            "1942-11-09"
			end:              "1942-11-09"
			certainty:        "established"
			evidencePieceIds: ["MOU-021"]
			actorIds: ["allen_dulles", "oss_berne"]
			reading: {
				title: "Dulles prend la tête de l’OSS à Berne"
				date: "9 novembre 1942"
				passages: "MOU-021": "Allen W. Dulles arrived in Bern, Switzerland to head up the Office of Strategic Services (OSS) operations in Switzerland."
				limit: "Bradsher décrit en 2012 une mission en Suisse. Rien dans cette phrase ne donne à Dulles la direction de l’OSS en Europe."
			}
		}
		ev_delegation_geneve: {
			label: "Selon la présentation de L’Affaire suisse, Allen Dulles soutient le projet de délégation de la Résistance à Genève."
			start: "1943-01-01"
			end: "1943-12-31"
			certainty: "probable"
			actorIds: ["allen_dulles", "frenay"]
			evidencePieceIds: ["MOU-017"]
			reading: {
				title: "Dulles et le projet de délégation de la Résistance à Genève"
				date: "1943"
				passages: "MOU-017": "Elle est soutenue par Allen Dulles"
				limit: "Nous avons la présentation de l’éditeur, pas le livre. Ce soutien ne prouve ni un versement personnel à Frenay ni une intervention à Caluire."
			}
		}
		ev_groussard_report: {
			id:               "ev_groussard_report"
			label:            "Rapport Groussard envoyant à Londres un soupçon sur Moulin proche des communistes / possible agent soviétique"
			start:            "1942-12-01"
			end:              "1942-12-31"
			certainty:        "probable"
			evidencePieceIds: ["MOU-018", "MOU-015"]
			actorIds: ["groussard", "moulin"]
		}
		ev_as_files_seized: {
			id:               "ev_as_files_seized"
			label:            "Saisie de 15 dossiers de l'Armée secrète par la police française lors d'une perquisition à Lyon"
			start:            "1943-03-13"
			end:              "1943-03-13"
			certainty:        "established"
			evidencePieceIds: ["MOU-024"]
			actorIds: ["delestraint", "frenay", "rsha_sd"]
		}
		ev_oss_combat_deal: {
			id:               "ev_oss_combat_deal"
			label:            "Accord financier OSS – Combat rapporté à Berne (affaire suisse). La correspondance signalée dans MOU-027 reste à lire."
			start:            "1943-04-04"
			end:              "1943-04-04"
			certainty:        "probable"
			evidencePieceIds: ["MOU-016", "MOU-017"]
			actorIds: ["oss_berne", "combat", "benouville", "frenay"]
		}
		ev_kaltenbrunner_1: {
			id:               "ev_kaltenbrunner_1"
			label:            "Premier rapport Kaltenbrunner (RSHA) désignant Frenay comme chef principal de l'AS et ignorant le nom de Moulin"
			start:            "1943-05-27"
			end:              "1943-05-27"
			certainty:        "established"
			evidencePieceIds: ["MOU-024"]
			actorIds: ["rsha_sd", "frenay"]
		}
		ev_hardy_chalon: {
			id:    "ev_hardy_chalon"
			label: "Arrestation de René Hardy à Chalon-sur-Saône dans le train Lyon-Paris"
			start: {
				"1943-06-07"
				#source: "MOU-015"
				#prev: {
					"1943-06-09"
					#source:  "MOU-003"
					#locator: "Rapport Flora"
				}
			}
			end:              "1943-06-08"
			certainty:        "established"
			evidencePieceIds: ["MOU-003", "MOU-015", "MOU-024"]
			actorIds: ["hardy", "multon_moog", "barbie", "rsha_sd"]
		}
		ev_delestraint_arrest: {
			id:               "ev_delestraint_arrest"
			label:            "Arrestation du général Charles Delestraint au métro La Muette à Paris"
			start:            "1943-06-09"
			end:              "1943-06-09"
			certainty:        "established"
			evidencePieceIds: ["MOU-001"]
			actorIds: ["delestraint", "multon_moog", "rsha_sd"]
		}
		ev_hardy_released: {
			id:               "ev_hardy_released"
			label:            "René Hardy ramené à Lyon par Klaus Barbie puis relâché sans en informer ses chefs"
			start:            "1943-06-10"
			end:              "1943-06-11"
			certainty:        "established"
			evidencePieceIds: ["MOU-015", "MOU-024", "MOU-029"]
			actorIds: ["hardy", "barbie", "rsha_sd"]
		}
		ev_baynac_alleged_avignon: {
			id:               "ev_baynac_alleged_avignon"
			label:            "Contact américain supposé de Jean Moulin en Avignon et filature alléguée (thèse Baynac)"
			start:            "1943-06-19"
			end:              "1943-06-19"
			certainty:        "alleged"
			evidencePieceIds: ["MOU-031"]
			actorIds: ["moulin"]
		}
		ev_us_agent_parachute_raf: {
			id:               "ev_us_agent_parachute_raf"
			label:            "Parachutage effectif par la RAF de l'agent américain supposé rencontré la veille par Moulin (archives RAF / Cordier 1999)"
			start:            "1943-06-20"
			end:              "1943-06-20"
			certainty:        "established"
			evidencePieceIds: ["MOU-031"]
			actorIds: ["allies_us_uk", "moulin"]
		}
		ev_caluire_raid: {
			id:    "ev_caluire_raid"
			label: "Rafle de Caluire chez le docteur Dugoujon : arrestation de Jean Moulin et de sept responsables ; évasion de Hardy sans menottes"
			start: {
				"1943-06-21"
				#source: "MOU-001"
				#prev: {
					"1943-06-25"
					#source:  "MOU-003"
					#locator: "liste 4, n° 106 (erreur Flora)"
				}
			}
			end:              "1943-06-21"
			certainty:        "established"
			evidencePieceIds: ["MOU-001", "MOU-002", "MOU-029"]
			actorIds: ["moulin", "hardy", "barbie", "aubrac", "aubry", "rsha_sd"]
		}
		ev_kaltenbrunner_2: {
			id:               "ev_kaltenbrunner_2"
			label:            "Second rapport Kaltenbrunner (RSHA) décrivant le « jeu d'agents » (Spiel) mené avec Hardy"
			start:            "1943-06-29"
			end:              "1943-06-29"
			certainty:        "established"
			evidencePieceIds: ["MOU-004", "MOU-024"]
			actorIds: ["rsha_sd", "hardy", "barbie", "moulin"]
		}
		ev_moulin_death: {
			id:               "ev_moulin_death"
			label:            "Mort de Jean Moulin dans le train vers l'Allemagne après les tortures subies à Lyon et Paris"
			start:            "1943-07-08"
			end:              "1943-07-08"
			certainty:        "established"
			evidencePieceIds: ["MOU-001"]
			actorIds: ["moulin", "barbie", "rsha_sd"]
		}
		ev_flora_report: {
			id:               "ev_flora_report"
			label:            "Rapport final Flora du Sipo-SD de Marseille désignant Hardy comme « contre-agent » du SD de Lyon et maintenant Frenay sur la liste des recherchés"
			start:            "1943-07-19"
			end:              "1943-07-19"
			certainty:        "established"
			evidencePieceIds: ["MOU-003"]
			actorIds: ["sipo_marseille", "hardy", "frenay", "multon_moog"]
		}
		ev_bcra_inquiries: {
			id:    "ev_bcra_inquiries"
			label: "Enquêtes du BCRA sur Caluire et René Hardy (rapports Bouchinet-Serreulles du 27 juillet 1943 et Porte)"
			start: {
				"1943-07-27"
				#source: "MOU-028"
				#prev: {
					"1943-06-21"
					#source:  "MOU-014"
					#locator: "conférence 2026 (dès juin)"
				}
			}
			end:              "1943-08-31"
			certainty:        "established"
			evidencePieceIds: ["MOU-002", "MOU-028"]
			actorIds: ["hardy", "moulin", "aubry", "frenay"]
		}
		ev_allied_hunt_barbie: {
			id:               "ev_allied_hunt_barbie"
			label:            "Traque alliée de Klaus Barbie (CROWCASS, Marburg août 1946, Hambourg nov. 1946, Operation Selection Board 23 fév. 1947)"
			start:            "1945-07-01"
			end:              "1947-02-23"
			certainty:        "established"
			evidencePieceIds: ["MOU-025", "MOU-026"]
			actorIds: ["allies_us_uk", "barbie"]
		}
		ev_hardy_trial_1: {
			id:               "ev_hardy_trial_1"
			label:            "Premier procès René Hardy devant la cour de justice de la Seine (acquittement au bénéfice du doute)"
			start:            "1947-01-20"
			end:              "1947-01-24"
			certainty:        "established"
			evidencePieceIds: ["MOU-007", "MOU-008", "MOU-010"]
			actorIds: ["hardy", "boissarie", "benouville", "frenay", "aubry", "lydie_bastien"]
		}
		ev_boissarie_report: {
			id:               "ev_boissarie_report"
			label:            "Rapport du procureur général André Boissarie au ministre de la Justice sur l'acquittement de Hardy (AN BB/18/7182)"
			start:            "1947-03-08"
			end:              "1947-03-08"
			certainty:        "established"
			evidencePieceIds: ["MOU-005", "MOU-006"]
			actorIds: ["boissarie", "hardy"]
		}
		ev_wagons_lits_proof: {
			id:               "ev_wagons_lits_proof"
			label:            "Découverte de la fiche des Wagons-Lits prouvant l'arrestation de Hardy à Chalon et aveux du 24 mars 1947"
			start:            "1947-03-01"
			end:              "1947-03-24"
			certainty:        "established"
			evidencePieceIds: ["MOU-015", "MOU-028", "MOU-029"]
			actorIds: ["hardy", "boissarie", "lydie_bastien"]
		}
		ev_cic_recruits_barbie: {
			id:               "ev_cic_recruits_barbie"
			label:            "Recrutement de Klaus Barbie par le CIC de l'US Army à Memmingen (~18 avril 1947)"
			start:            "1947-04-18"
			end:              "1947-04-18"
			certainty:        "established"
			evidencePieceIds: ["MOU-025", "MOU-027"]
			actorIds: ["cic_us_army", "barbie"]
		}
		ev_hardy_trial_2: {
			id:               "ev_hardy_trial_2"
			label:            "Second procès René Hardy devant le tribunal militaire de Paris (acquittement à la minorité de faveur, 4 juges contre 3 ; aveu tactique du 25 avril)"
			start:            "1950-04-24"
			end:              "1950-05-08"
			certainty:        "established"
			evidencePieceIds: ["MOU-008", "MOU-009", "MOU-029"]
			actorIds: ["hardy", "aubrac", "aubry", "benouville", "frenay", "lydie_bastien"]
		}
		ev_cic_blocks_extradition: {
			id:               "ev_cic_blocks_extradition"
			label:            "Refus du 66e CIC de livrer Klaus Barbie aux autorités françaises (mensonges à HICOG)"
			start:            "1950-05-04"
			end:              "1950-05-04"
			certainty:        "established"
			evidencePieceIds: ["MOU-025"]
			actorIds: ["cic_us_army", "barbie"]
		}
		ev_barbie_ratline: {
			id:               "ev_barbie_ratline"
			label:            "Exfiltration de Klaus Barbie vers la Bolivie via la rat line du CIC"
			start:            "1951-03-23"
			end:              "1951-04-03"
			certainty:        "established"
			evidencePieceIds: ["MOU-025"]
			actorIds: ["cic_us_army", "barbie"]
		}
		ev_berri_ruling: {
			id:               "ev_berri_ruling"
			label:            "Jugement du TGI de Paris condamnant Claude Berri et Renn Productions à mentionner les deux acquittements de Hardy"
			start:            "1999-06-01"
			end:              "1999-06-30"
			certainty:        "established"
			evidencePieceIds: ["MOU-032"]
			actorIds: ["hardy", "aubrac"]
		}
		ev_cedh_chauvy: {
			id:               "ev_cedh_chauvy"
			label:            "Arrêt CEDH Chauvy et autres c. France (64915/01) confirmant la condamnation en diffamation envers les Aubrac"
			start:            "2004-06-29"
			end:              "2004-06-29"
			certainty:        "established"
			evidencePieceIds: ["MOU-023", "MOU-032"]
			actorIds: ["aubrac", "barbie"]
		}
		ev_nemes_film: {
			id:               "ev_nemes_film"
			label:            "Sortie du film de fiction Moulin de László Nemes (scénario sans historien)"
			start:            "2026-10-28"
			end:              "2026-10-28"
			certainty:        "established"
			evidencePieceIds: ["MOU-020", "MOU-033"]
			actorIds: ["moulin", "barbie", "hardy"]
		}
	}

	documentedRelations: [
		{
			id:        "rel_rsha_targets_frenay"
			kind:      "targets_for_arrest"
			fromActor: "rsha_sd"
			toActor:   "frenay"
			start:     "1943-05-27"
			end:       "1943-06-29"
			pieceId:   "MOU-024"
			note:      "Kaltenbrunner I (27 mai 1943) désigne « le capitaine Fresnay » comme chef principal de l'AS gaulliste et cible prioritaire n° 1 du RSHA."
		},
		{
			id:        "rel_flora_targets_frenay"
			kind:      "targets_for_arrest"
			fromActor: "sipo_marseille"
			toActor:   "frenay"
			start:     "1943-07-19"
			end:       "1943-07-19"
			pieceId:   "MOU-003"
			note:      "Le rapport final Flora du Sipo-SD de Marseille maintient Henri Frenay sur la liste des dirigeants recherchés près d'un mois après Caluire."
		},
		{
			id:        "rel_allies_hunt_barbie"
			kind:      "hunts"
			fromActor: "allies_us_uk"
			toActor:   "barbie"
			start:     "1945-07-01"
			end:       "1947-02-23"
			pieceId:   "MOU-025"
			note:      "Américains et Britanniques traquent Barbie (CROWCASS, Marburg août 1946, Hambourg nov. 1946, Operation Selection Board 23 fév. 1947) avant son recrutement par le CIC."
		},
		{
			id:        "rel_oss_finances_combat"
			kind:      "finances"
			fromActor: "oss_berne"
			toActor:   "combat"
			start:     "1943-04-04"
			end:       "1944-08-01"
			pieceId:   "MOU-016"
			note:      "Financement de Combat par la station OSS de Berne : Bénouville est l’intermédiaire rapporté, pas le bénéficiaire établi. La citation de seconde main ne nomme pas le payeur."
		},
		{
			id:        "rel_frenay_opposes_moulin"
			kind:      "opposes"
			fromActor: "frenay"
			toActor:   "moulin"
			start:     "1943-04-04"
			end:       "1943-06-21"
			pieceId:   "MOU-017"
			note:      "Conflit politique aigu de l'« affaire suisse » et de la tutelle sur l'Armée secrète entre Henri Frenay (Combat) et Jean Moulin."
		},
		{
			id:        "rel_cic_recruits_barbie"
			kind:      "recruits"
			fromActor: "cic_us_army"
			toActor:   "barbie"
			start:     "1947-04-18"
			end:       "1951-03-23"
			pieceId:   "MOU-025"
			note:      "Recrutement de Klaus Barbie par le CIC de l'US Army vers le 18 avril 1947 à Memmingen comme informateur anticommuniste (Rapport Ryan, pp. 38-39)."
		},
		{
			id:        "rel_cic_protects_barbie"
			kind:      "protects"
			fromActor: "cic_us_army"
			toActor:   "barbie"
			start:     "1948-05-14"
			end:       "1951-03-23"
			pieceId:   "MOU-025"
			note:      "Le 66e CIC encadre les auditions françaises de 1948-1949, bloque l'extradition le 4 mai 1950 et exfiltre Barbie en Bolivie en mars-avril 1951."
		},
		{
			id:        "rel_barbie_uses_hardy"
			kind:      "collaborates_with"
			fromActor: "hardy"
			toActor:   "barbie"
			start:     "1943-06-10"
			end:       "1943-06-21"
			pieceId:   "MOU-024"
			note:      "Kaltenbrunner II (29 juin 1943) décrit la « volonté de collaborer » (Willigkeit zur Mitarbeit) et le « jeu d'agents » (Spiel) mené avec Hardy après Chalon."
		},
	]

	claims: {
		"LR-MOU-001": {
			id:       "LR-MOU-001"
			author:   "Annie Lacroix-Riz (conférence Café marxiste, 2026)"
			text:     "Les archives judiciaires ont définitivement éclairci le mystère."
			verdict:  "tronque"
			pieceIds: ["MOU-014", "MOU-006"]
			note:     "Les dossiers sont dispersés (La Contemporaine, Fonds Bluet, DCAJM Le Blanc, AN BB/18/7182) et le rapport Boissarie n'est pas lu ; « définitivement » sur-affirme l'état de la preuve."
		}
		"LR-MOU-002": {
			id:       "LR-MOU-002"
			author:   "Annie Lacroix-Riz (conférence Café marxiste, 2026)"
			text:     "L'accord entre Barbie et les chefs de Combat est prouvé."
			verdict:  "tronque"
			pieceIds: ["MOU-005", "MOU-003", "MOU-004", "MOU-024"]
			note:     "Aucun document d'accord n'est produit ; les rapports allemands désignent Hardy seul et traitent Frenay en cible prioritaire ; le rapport Boissarie non lu est un acte du parquet, pas un acte des parties."
		}
		"LR-MOU-003": {
			id:       "LR-MOU-003"
			author:   "Annie Lacroix-Riz (conférence Café marxiste, 2026)"
			text:     "Dulles, chef de l'OSS-Europe, a supervisé l'élimination."
			verdict:  "erreur_factuelle"
			pieceIds: ["MOU-021", "MOU-016", "MOU-025"]
			note:     "Titre inexact : Allen Dulles dirigeait la station OSS de Berne, pas l'OSS-Europe. Le financement OSS de Combat est documenté ; aucune archive n'atteste une supervision de Caluire ni un lien Dulles–Barbie en 1943."
		}
		"LR-MOU-004": {
			id:       "LR-MOU-004"
			author:   "Annie Lacroix-Riz (conférence Café marxiste, 2026)"
			text:     "Barbie et Combat ont éliminé Delestraint et Moulin."
			verdict:  "tronque"
			pieceIds: ["MOU-013", "MOU-018"]
			note:     "La séquence des arrestations (9 juin et 21 juin 1943) et le mobile anticommuniste sont documentés, mais aucune pièce n'établit une décision commune d'élimination."
		}
		"LR-MOU-005": {
			id:       "LR-MOU-005"
			author:   "Commentaire Le Figaro (2023) / Annie Lacroix-Riz"
			text:     "Boissarie, dans son rapport du 8 mars 1947, avoue qu'il fallait étouffer la vérité."
			verdict:  "tronque"
			pieceIds: ["MOU-005", "MOU-006", "MOU-011"]
			note:     "La cote AN BB/18/7182 (8 BL 4173) existe bien dans l'inventaire FRAN_IR_057026, mais le carton n'est pas numérisé et reste non lu ; la formule provient d'un commentaire de presse et d'un acte du parquet."
		}
		"LR-MOU-006": {
			id:       "LR-MOU-006"
			author:   "Annie Lacroix-Riz (conférence Café marxiste, 2026)"
			text:     "René Hardy est un traître avéré."
			verdict:  "tronque"
			pieceIds: ["MOU-003", "MOU-004", "MOU-007"]
			note:     "La responsabilité historique de Hardy comme « poisson-pilote » est le consensus historien, mais « avéré » gomme les deux acquittements judiciaires de 1947 et 1950 et la limite sur le degré d'intentionnalité."
		}
		"LR-MOU-007": {
			id:       "LR-MOU-007"
			author:   "Annie Lacroix-Riz (conférence Café marxiste, 2026)"
			text:     "Le BCRA connaissait la trahison dès juin 1943."
			verdict:  "erreur_factuelle"
			pieceIds: ["MOU-014", "MOU-002", "MOU-028"]
			note:     "Erreur de date : les enquêtes du BCRA sur Hardy (rapports Bouchinet-Serreulles du 27 juillet 1943 et Porte) datent de juillet-août 1943, pas de juin 1943."
		}
		"LR-MOU-008": {
			id:       "LR-MOU-008"
			author:   "Annie Lacroix-Riz (La Non-épuration en France, 2019)"
			text:     "Les chefs de Combat ont pactisé avec la Gestapo."
			verdict:  "tronque"
			pieceIds: ["MOU-012", "MOU-018", "MOU-016"]
			note:     "Le mobile politique et le financement OSS sont attestés, mais aucun document d'accord avec la Gestapo n'est produit malgré le titre de section annonçant des « preuves formelles »."
		}
		"LR-MOU-009": {
			id:       "LR-MOU-009"
			author:   "Le Figaro (2023) / Pierre de Bénouville (1946)"
			text:     "Frenay recevait des valises de billets d'Allen Dulles."
			verdict:  "confirme"
			pieceIds: ["MOU-016", "MOU-017", "MOU-027"]
			note:     "Le financement OSS de Combat à Berne (accord du 4 avril 1943) et les transports d'espèces par Bénouville sont confirmés ; les « valises » sont une exagération (Bénouville parle de ses poches) et la remise directe à Frenay n'est pas prouvée."
		}
		"LR-MOU-010": {
			id:       "LR-MOU-010"
			author:   "Annie Lacroix-Riz (Le Monde diplomatique, 2013)"
			text:     "Moulin a été éliminé parce qu'il s'appuyait sur les communistes."
			verdict:  "tronque"
			pieceIds: ["MOU-013", "MOU-018"]
			note:     "Le rapport Groussard (fin 1942), l'enquête londonienne de février 1943 et le plan AMGOT sont réels, mais aucune trace ne relie causalement ce mobile à une décision d'élimination à Caluire."
		}
		"LR-MOU-011": {
			id:       "LR-MOU-011"
			author:   "Annie Lacroix-Riz (2019) / Jacques Gelin (2013)"
			text:     "Les procès Hardy ont été truqués."
			verdict:  "confirme"
			pieceIds: ["MOU-015", "MOU-007", "MOU-008"]
			note:     "Les manipulations des deux procès (faux alibi de Chalon, témoignages orientés, minorité de faveur en 1950) sont documentées par Gelin ; les cartons originaux (La Contemporaine, Fonds Bluet, DCAJM) restent toutefois à lire directement."
		}
		"LR-MOU-012": {
			id:       "LR-MOU-012"
			author:   "Annie Lacroix-Riz (2019)"
			text:     "La justice a couvert Hardy pour protéger Frenay et Bénouville."
			verdict:  "tronque"
			pieceIds: ["MOU-005", "MOU-012"]
			note:     "Les effets politiques de la couverture et la peur du scandale sont attestés, mais une décision concertée de la justice pour protéger Frenay et Bénouville reste non prouvée tant que BB/18/7182 n'est pas ouvert."
		}
	}

	theses: {
		"TH-01": {
			id:      "TH-01"
			title:   "Infiltration mécanique & imprudences (sans trahison délibérée de Hardy)"
			authors: "Me Maurice Garçon (1950), Albert Camus (Combat, 30 déc. 1944), Henri Frenay (1973), anciens de Combat en 1947"
			status:  "refuted"
			supportingPieceIds: ["MOU-007", "MOU-010"]
			refutingPieceIds: ["MOU-003", "MOU-004", "MOU-015", "MOU-024", "MOU-029"]
			allegesCauses:    []
			allegesAlliances: []
			requiresUnopenedPieceIds: ["MOU-007", "MOU-009"]
		}
		"TH-02": {
			id:      "TH-02"
			title:   "Trahison individuelle (ou responsabilité objective) de René Hardy retourné après Chalon"
			authors: "J.-P. Azéma & D. Veillon (1994), D. Cordier (1989–1999), L. Douzou (2005, 2023), O. Wieviorka (2013), C. Levisse-Touzé (2023), F. Grenard (2025), B. Vergez-Chaignon (2025), O. Vallade (2023)"
			status:  "consensus"
			supportingPieceIds: ["MOU-003", "MOU-024", "MOU-029", "MOU-002"]
			refutingPieceIds:         []
			allegesCauses:            []
			allegesAlliances:         []
			requiresUnopenedPieceIds: []
		}
		"TH-03": {
			id:      "TH-03"
			title:   "Manipulation par Lydie Bastien (« la diabolique de Caluire »)"
			authors: "Pierre Péan (La Diabolique de Caluire, juin 1999) ; partiellement Jacques Gelin (2013)"
			status:  "unproven"
			supportingPieceIds: ["MOU-015"]
			refutingPieceIds: ["MOU-024", "MOU-031"]
			allegesCauses:    []
			allegesAlliances: []
			requiresUnopenedPieceIds: ["MOU-007", "MOU-008"]
		}
		"TH-04": {
			id:      "TH-04"
			title:   "Complot interne anticommuniste (Combat + Barbie + OSS/Dulles)"
			authors: "Annie Lacroix-Riz (2019, 2026) ; Jacques Gelin (2013, hypothèse ouverte non tranchée) ; Jean-Pierre Delvigne (2025)"
			status:  "unproven"
			supportingPieceIds: ["MOU-012", "MOU-013", "MOU-014", "MOU-015", "MOU-005", "MOU-016", "MOU-018"]
			refutingPieceIds: ["MOU-003", "MOU-024", "MOU-025", "MOU-027", "MOU-030"]
			allegesCauses: [
				{
					causeEvent:  "ev_cic_recruits_barbie"
					effectEvent: "ev_caluire_raid"
					note:        "Télescopage chronologique entre le recrutement de Klaus Barbie par le CIC de l'US Army (avril 1947) et une collusion américaine alléguée à Caluire (21 juin 1943)."
				},
				{
					causeEvent:  "ev_bcra_inquiries"
					effectEvent: "ev_caluire_raid"
					note:        "Décalage chronologique d'un mois : les enquêtes du BCRA sur Hardy (juillet-août 1943) sont projetées sur juin 1943."
				},
			]
			allegesAlliances: [
				{
					actorA: "rsha_sd"
					actorB: "frenay"
					start:  "1943-05-27"
					end:    "1943-06-21"
					note:   "Pacte allégué entre le RSHA/Sipo-SD et Henri Frenay (Combat) pour livrer Jean Moulin à Caluire."
				},
				{
					actorA: "sipo_marseille"
					actorB: "frenay"
					start:  "1943-06-21"
					end:    "1943-07-19"
					note:   "Entente alléguée entre la police allemande et la direction de Combat autour et après la rafle de Caluire."
				},
				{
					actorA: "allies_us_uk"
					actorB: "barbie"
					start:  "1943-06-01"
					end:    "1943-06-21"
					note:   "Collusion alléguée des services alliés américains avec Klaus Barbie dès juin 1943."
				},
			]
			requiresUnopenedPieceIds: ["MOU-005", "MOU-007", "MOU-026", "MOU-028"]
		}
		"TH-05": {
			id:      "TH-05"
			title:   "Filature américaine en Avignon (19 juin 1943) et innocence de Hardy (Baynac)"
			authors: "Jacques Baynac (1998, 2007) ; contre-enquêtes sur les rivalités internes (Pierre Péan, 1998)"
			status:  "refuted"
			supportingPieceIds: ["MOU-031"]
			refutingPieceIds: ["MOU-031", "MOU-024", "MOU-029"]
			allegesCauses: [
				{
					causeEvent:  "ev_us_agent_parachute_raf"
					effectEvent: "ev_baynac_alleged_avignon"
					note:        "Anachronisme démontré par Daniel Cordier (1999) sur archives RAF : l'agent américain supposé rencontré le 19 juin 1943 en Avignon n'a été parachuté que le 20 juin 1943."
				},
			]
			allegesAlliances:         []
			requiresUnopenedPieceIds: []
		}
		"TH-06": {
			id:      "TH-06"
			title:   "Jean Moulin « cryptocommuniste » ou « agent soviétique »"
			authors: "Henri Frenay (L'Énigme Jean Moulin, 1977) ; Thierry Wolton (Le Grand Recrutement, 1993)"
			status:  "refuted"
			supportingPieceIds: ["MOU-018"]
			refutingPieceIds: ["MOU-031", "MOU-002"]
			allegesCauses:    []
			allegesAlliances: []
			requiresUnopenedPieceIds: ["MOU-018"]
		}
		"TH-07": {
			id:      "TH-07"
			title:   "La piste Raymond et Lucie Aubrac (« Testament de Barbie »)"
			authors: "Klaus Barbie & Me Jacques Vergès (mémoire du 4 juillet 1990) ; Gérard Chauvy (Aubrac, Lyon 1943, 1997)"
			status:  "refuted"
			supportingPieceIds: ["MOU-023"]
			refutingPieceIds: ["MOU-023", "MOU-032", "MOU-024", "MOU-029"]
			allegesCauses:            []
			allegesAlliances:         []
			requiresUnopenedPieceIds: []
		}
	}
}
