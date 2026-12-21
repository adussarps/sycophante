package synarchie

import "sycophante.local/model/schema"

dossier: schema.#DossierModel & {
	slug:     "03-synarchie"
	title:    "La synarchie, ou le complot introuvable"
	question: "La « synarchie » a-t-elle existé, entre 1922 et 1945, comme société secrète unifiée capable de décider de la politique française — et les sources invoquées par Annie Lacroix-Riz permettent-elles de l'établir ?"

	pieces: {
		// Branche doctrine et occultisme (distincte de la chambre d'écho de 1941)
		"SYN-001": {
			title:          "Académie française, « Synarchie » & Saint-Yves d'Alveydre, Mission actuelle des souverains (1882)"
			cote:           "Dictionnaire de l'Académie française, 9e éd., notice « Synarchie » ; Saint-Yves d'Alveydre, Mission actuelle des souverains, 1882, p. 419-420"
			depot:          "Académie française / Internet Archive (missionactuelle00dalgoog)"
			date:           "1882 / notice 2026"
			layer:          "trace"
			status:         "lu"
			role:           "doctrine"
			country:        "FR"
			excerptCount:   3
			hasLocalMirror: false
			cites:          []
		}
		"SYN-002": {
			title:          "Saint-Yves d'Alveydre, La France vraie (1887)"
			cote:           "BnF, La France vraie, C. Lévy, 1887, 2 t. en 1 vol. ; HathiTrust uc1.a0001054410"
			depot:          "BnF / HathiTrust"
			date:           "1887"
			layer:          "trace"
			status:         "localise"
			role:           "doctrine"
			country:        "FR"
			excerptCount:   1
			hasLocalMirror: false
			cites:          []
		}
		"SYN-003": {
			title:          "Ordre martiniste et synarchique (Victor Blanchard, 1920-1922)"
			cote:           "Journal officiel, 11 novembre 1920, p. 18103 ; L'Avenir, 11 mars 1921, p. 1 ; notices martinistes"
			depot:          "Gallica / site de Jean-Louis Boutin / Freemasonry Wiki"
			date:           "1920-1922"
			layer:          "trace"
			status:         "lu"
			role:           "primary_record"
			country:        "FR"
			excerptCount:   1
			hasLocalMirror: false
			cites:          []
		}

		// Matrice et chambre d'écho de 1941–2018 (toutes les pièces de la chaîne remontent vers SYN-004)
		"SYN-004": {
			title:          "Pacte synarchique révolutionnaire pour l'Empire français (document, années 1930)"
			cote:           "AN F/7/15343 ; reproduction intégrale dans Raoul Husson (Geoffroy de Charnay), Synarchie, panorama de 25 années d'activité occulte, Paris, Médicis, 1946, XLIII-114 p. ; CCFr notice"
			depot:          "Archives nationales / CCFr / Le Canard républicain"
			date:           "années 1930 (attribution contestée) ; éd. 1946"
			layer:          "trace"
			status:         "localise"
			role:           "doctrine"
			country:        "FR"
			excerptCount:   3
			hasLocalMirror: false
			cites:          []
		}
		"SYN-005": {
			title:          "Note du docteur Henri Martin pour Pétain (mai 1941)"
			cote:           "AN F/7/15343 ; dossier « Le Dr Martin et la Synarchie » ; description Kuisel 1970 et Tompkins 2018"
			depot:          "Archives nationales"
			date:           "mai 1941"
			layer:          "trace"
			status:         "localise"
			role:           "intelligence_report"
			country:        "FR"
			excerptCount:   1
			hasLocalMirror: false
			cites:          ["SYN-004"]
		}
		"SYN-006": {
			title:          "Rapport dit « Chavin » (25 juin / juillet 1941)"
			cote:           "AN F/7/15343 ; EHRI, annexe E ; copies OSS/State Department (RG 226, RG 84), NARA"
			depot:          "Archives nationales / EHRI / NARA"
			date:           "25 juin / juillet 1941"
			layer:          "trace"
			status:         "localise"
			role:           "police_report"
			country:        "FR"
			excerptCount:   2
			hasLocalMirror: false
			cites:          ["SYN-004", "SYN-005"]
		}
		"SYN-007": {
			title:          "La campagne de presse collaborationniste de 1941"
			cote:           "L'Appel, Au Pilori, L'Œuvre, Aujourd'hui, Les Nouveaux Temps (juin-juillet 1941) ; Le Monde, 14 janvier 1980"
			depot:          "BnF / Le Monde"
			date:           "1941"
			layer:          "memoire"
			status:         "localise"
			role:           "press"
			country:        "FR"
			excerptCount:   1
			hasLocalMirror: false
			cites:          ["SYN-006"]
		}
		"SYN-008": {
			title:          "Pierre Hervé, « Ceux qui dirigent la synarchie », Action, 16 novembre 1945"
			cote:           "Action, 16 novembre 1945 ; reproduction Worms & Cie"
			depot:          "Worms & Cie (archives)"
			date:           "1945-11-16"
			layer:          "memoire"
			status:         "lu"
			role:           "press"
			country:        "FR"
			excerptCount:   1
			hasLocalMirror: false
			cites:          ["SYN-006"]
		}
		"SYN-009": {
			title:          "Notes des Renseignements généraux sur les « fondateurs du MSE » (1945-1946)"
			cote:           "AN F/7/15343 : note « Fondateurs du MSE » (1945, 41 p.) ; note A/S du MSE (12 mars 1946, 7 p.) ; W3 192, W3 222"
			depot:          "Archives nationales"
			date:           "1945-1946"
			layer:          "trace"
			status:         "localise"
			role:           "police_report"
			country:        "FR"
			excerptCount:   2
			hasLocalMirror: false
			cites:          ["SYN-006", "SYN-008"]
		}
		"SYN-010": {
			title:          "D.-A. Vernier, « Le complot de la synarchie française », Europe Amérique, 28 mars 1946"
			cote:           "Europe Amérique, 28 mars 1946 ; reproduction Worms & Cie"
			depot:          "Worms & Cie (archives)"
			date:           "1946-03-28"
			layer:          "interpretation"
			status:         "lu"
			role:           "press"
			country:        "FR"
			excerptCount:   2
			hasLocalMirror: false
			cites:          ["SYN-004", "SYN-006"]
		}
		"SYN-011": {
			title:          "Annie Lacroix-Riz, entretien avec Le Canard républicain (7 avril 2012)"
			cote:           "Le Canard républicain, 7 avril 2012 ; PDF historiographie.info, 18 p."
			depot:          "historiographie.info"
			date:           "2012-04-07"
			layer:          "interpretation"
			status:         "lu"
			role:           "historiography"
			country:        "FR"
			excerptCount:   2
			hasLocalMirror: false
			cites:          ["SYN-004", "SYN-006", "SYN-008", "SYN-009"]
		}
		"SYN-012": {
			title:          "Annie Lacroix-Riz, « L'oligarchie française et le fascisme dans l'entre-deux-guerres : la synarchie contre la République, 1922-1940 » (2018)"
			cote:           "Droits, 2018/2, n° 68, pp. 43-85, DOI 10.3917/droit.068.0043"
			depot:          "Cairn"
			date:           "2018"
			layer:          "interpretation"
			status:         "localise"
			role:           "historiography"
			country:        "FR"
			excerptCount:   2
			hasLocalMirror: false
			cites:          ["SYN-004", "SYN-006", "SYN-008", "SYN-009"]
		}

		// Enquêtes historiographiques et critiques indépendantes (branches distinctes)
		"SYN-013": {
			title:          "Olivier Dard, La Synarchie ou le mythe du complot permanent (1998/2012)"
			cote:           "Perrin, 1998, 294 p. ; rééd. Tempus, 2012, 384 p."
			depot:          "BnF / Perrin"
			date:           "1998/2012"
			layer:          "interpretation"
			status:         "localise"
			role:           "historiography"
			country:        "FR"
			excerptCount:   2
			hasLocalMirror: false
			cites:          []
		}
		"SYN-014": {
			title:          "Richard Kuisel, « The Legend of the Vichy Synarchy » (1970)"
			cote:           "French Historical Studies, vol. 6, n° 3, printemps 1970, pp. 365-398, JSTOR 286065"
			depot:          "Duke University Press / JSTOR"
			date:           "1970"
			layer:          "interpretation"
			status:         "localise"
			role:           "historiography"
			country:        "US"
			excerptCount:   2
			hasLocalMirror: false
			cites:          []
		}
		"SYN-015": {
			title:          "Jean-Noël Jeanneney, « Les mystères de la synarchie » (1980) et L'Argent caché (1984)"
			cote:           "Le Monde, 14 janvier 1980 ; L'Argent caché, Seuil, 1984, pp. 231-241"
			depot:          "Le Monde / Seuil"
			date:           "1980/1984"
			layer:          "interpretation"
			status:         "localise"
			role:           "historiography"
			country:        "FR"
			excerptCount:   1
			hasLocalMirror: false
			cites:          []
		}
		"SYN-016": {
			title:          "Jean-Louis Panné, « L'organisation de la défaite ou le délire en histoire » (2008)"
			cote:           "Commentaire, 2008/4, n° 124, pp. 1220-1223, DOI 10.3917/comm.124.1220"
			depot:          "Cairn"
			date:           "2008"
			layer:          "interpretation"
			status:         "localise"
			role:           "historiography"
			country:        "FR"
			excerptCount:   2
			hasLocalMirror: false
			cites:          []
		}
		"SYN-017": {
			title:          "Andrew J. Tompkins, Chasing Vichy's Phantasmagoria (2018)"
			cote:           "PhD dissertation, Drew University, 2018, 286 p."
			depot:          "Drew University"
			date:           "2018"
			layer:          "interpretation"
			status:         "lu"
			role:           "historiography"
			country:        "US"
			excerptCount:   2
			hasLocalMirror: false
			cites:          []
		}
		"SYN-018": {
			title:          "Rudy Reichstadt, recension de Dard, « La synarchie. Le mythe du complot permanent » (2012)"
			cote:           "Conspiracy Watch, 17 octobre 2012"
			depot:          "Conspiracy Watch"
			date:           "2012-10-17"
			layer:          "interpretation"
			status:         "lu"
			role:           "historiography"
			country:        "FR"
			excerptCount:   2
			hasLocalMirror: false
			cites:          ["SYN-013"]
		}
		"SYN-019": {
			title:          "Notice biographique d'Alexandre Saint-Yves d'Alveydre (1842–1909)"
			cote:           "Notice Wikipédia « Alexandre Saint-Yves d'Alveydre » ; BnF catalogue général, notice cb31285775j"
			depot:          "Wikipédia / BnF"
			date:           "notice 2026"
			layer:          "interpretation"
			status:         "localise"
			role:           "inventory"
			country:        "FR"
			excerptCount:   1
			hasLocalMirror: false
			cites:          []
		}

		// Contre-champ étranger : relais du rapport Chavin et pistes archivistiques
		"SYN-020": {
			title:          "Leahy à Hull, « Banque Worms and Affiliated Organization, Synarchie » (1er décembre 1941)"
			cote:           "NARA, RG 84, Entry UD 2490, Box 2, Folder 7, 350:56-18-6, p. 1"
			depot:          "National Archives and Records Administration (College Park, MD)"
			date:           "1941-12-01"
			layer:          "trace"
			status:         "localise"
			role:           "intelligence_report"
			country:        "US"
			excerptCount:   1
			hasLocalMirror: false
			cites:          ["SYN-006"]
		}
		"SYN-021": {
			title:          "« Résumé No. 6 » (27 octobre 1941) et copies OSS du rapport Chavin"
			cote:           "NARA, RG 84, Entry UD 2490, Box 2, 350:56-18-6 (« Résumé No. 6 », 27 oct. 1941 ; « Synarchie and the Banque Worms », 14 juil. 1941) ; RG 226, Entry 16, Boxes 672, 934, 1008"
			depot:          "NARA"
			date:           "1941-07-14 / 1941-10-27"
			layer:          "trace"
			status:         "localise"
			role:           "intelligence_report"
			country:        "US"
			excerptCount:   2
			hasLocalMirror: false
			cites:          ["SYN-006"]
		}
		"SYN-022": {
			title:          "Lilian Mowrer, « Concerning France » (1944) et papiers Mowrer/Leahy"
			cote:           "Library of Congress, Manuscript Division : Lilian Mowrer Papers, Box 138, Folder 4 (« Concerning France », 1944) ; William D. Leahy Papers, Box 13, Folder 1 ; Edgar Mowrer Papers"
			depot:          "Library of Congress"
			date:           "1944"
			layer:          "interpretation"
			status:         "localise"
			role:           "press"
			country:        "US"
			excerptCount:   1
			hasLocalMirror: false
			cites:          ["SYN-020"]
		}
		"SYN-023": {
			title:          "Rapport italien sur le « Movimento sinarchico in Francia » (13 mai 1942)"
			cote:           "U.S.S.M.E. (Ufficio Storico dello Stato Maggiore dell'Esercito), D-7, b. 4, doc. 40, Torino, 13 maggio 1942, « Movimento sinarchico in Francia » ; publié dans Carlo Piola Caselli, La Commissione Italiana d'Armistizio con la Francia, pp. 155 et 280"
			depot:          "U.S.S.M.E. / étude publiée"
			date:           "1942-05-13"
			layer:          "trace"
			status:         "localise"
			role:           "intelligence_report"
			country:        "IT"
			excerptCount:   2
			hasLocalMirror: false
			cites:          ["SYN-006"]
		}
		"SYN-024": {
			title:          "Archives allemandes : ambassade de Paris et Commission d'armistice"
			cote:           "Politisches Archiv des Auswärtigen Amts (PA AA), Botschaft Paris / Gesandtschaft Vichy, 1940-1944 ; Bundesarchiv-Militärarchiv (BA-MA), RW 34 (Deutsche Waffenstillstandskommission), 1940-1944"
			depot:          "PA AA / BA-MA"
			date:           "1940-1944"
			layer:          "trace"
			status:         "a_localiser"
			role:           "inventory"
			country:        "DE"
			excerptCount:   0
			hasLocalMirror: false
			cites:          []
		}
		"SYN-025": {
			title:          "Archives britanniques : Foreign Office et ambassade de Vichy"
			cote:           "The National Archives (Kew), FO 371 (Foreign Office, political correspondence, France 1941-1944) ; FO 892 (British Embassy, Vichy)"
			depot:          "The National Archives (Kew)"
			date:           "1941-1944"
			layer:          "trace"
			status:         "a_localiser"
			role:           "inventory"
			country:        "UK"
			excerptCount:   0
			hasLocalMirror: false
			cites:          []
		}
		"SYN-026": {
			title:          "Archives suisses : légations de Paris et de Vichy"
			cote:           "Schweizerisches Bundesarchiv (BAR), E 2200.41 (Légation de Suisse à Paris) et E 2200.42 (Légation de Suisse à Vichy), 1940-1944 ; Dodis"
			depot:          "BAR / Dodis"
			date:           "1940-1944"
			layer:          "trace"
			status:         "a_localiser"
			role:           "inventory"
			country:        "CH"
			excerptCount:   0
			hasLocalMirror: false
			cites:          []
		}
		"SYN-027": {
			title:          "Archives vaticanes : nonciature de Vichy et Secrétairerie d'État"
			cote:           "Archivio Apostolico Vaticano (AAV), Segreteria di Stato, Sezione per i Rapporti con gli Stati, Francia 1941-1944 ; Actes et documents du Saint-Siège relatifs à la Seconde Guerre mondiale (ADSS)"
			depot:          "AAV / ADSS"
			date:           "1941-1944"
			layer:          "trace"
			status:         "a_localiser"
			role:           "inventory"
			country:        "VA"
			excerptCount:   0
			hasLocalMirror: false
			cites:          []
		}
		"SYN-028": {
			title:          "FRUS 1941-1943 : la correspondance diplomatique publiée"
			cote:           "Foreign Relations of the United States, 1941, vol. II (Europe) ; 1941-1943 (Europe) ; 1943, vol. II"
			depot:          "Office of the Historian, U.S. Department of State"
			date:           "1941-1943"
			layer:          "trace"
			status:         "localise"
			role:           "primary_record"
			country:        "US"
			excerptCount:   0
			hasLocalMirror: false
			cites:          []
		}
	}

	actors: {
		saint_yves: {
			label: "Alexandre Saint-Yves d'Alveydre (1842–1909)"
			kind:  "person"
			camp:  "doctrine_xixe"
			phases: [
				{
					role: {
						"érudit, écrivain et théoricien public de la synarchie"
						#source:  "SYN-001"
						#locator: "Mission actuelle des souverains (1882) ; cf. SYN-019"
						#prev: {
							"polytechnicien fondateur d'une société secrète (erreur factuelle)"
							#source: "SYN-011"
						}
					}
					camp:    "doctrine_xixe"
					since:   "1882-01-01"
					expired: "1909-02-05"
				},
			]
		}
		blanchard_oms: {
			label: "Victor Blanchard / Ordre martiniste et synarchique (OMS)"
			kind:  "organisation"
			camp:  "occultisme"
			phases: [
				{
					role: {
						"fondateur de l'Ordre martiniste et synarchique, petit groupe occultiste en sommeil dès 1922"
						#source:  "SYN-003"
						#locator: "Journal officiel, 11 novembre 1920, p. 18103"
					}
					camp:    "occultisme"
					since:   "1920-11-03"
					expired: "1922-12-31"
				},
			]
		}
		coutrot: {
			label: "Jean Coutrot (1895–1941, animateur d'X-Crise)"
			kind:  "person"
			camp:  "technocratie_xcrise"
			phases: [
				{
					role: {
						"polytechnicien animateur d'X-Crise"
						#source: "SYN-013"
					}
					camp:    "technocratie_xcrise"
					since:   "1931-01-01"
					expired: "1941-05-19"
				},
			]
		}
		docteur_martin: {
			label: "Docteur Henri Martin (ancien dirigeant de la Cagoule, renseignement Vichy)"
			kind:  "person"
			camp:  "cagoule_renseignement_vichy"
		}
		chavin_husson: {
			label: "Henri Chavin et Raoul Husson (Sûreté nationale / Vichy)"
			kind:  "state_service"
			camp:  "surete_vichy"
			phases: [
				{
					role: {
						"rédacteur réel (Raoul Husson) et signataire policier (Chavin) du rapport de 1941"
						#source:  "SYN-006"
						#locator: "AN F/7/15343"
					}
					camp:    "surete_vichy"
					since:   "1941-06-25"
					expired: "1946-12-31"
				},
			]
		}
		presse_collabo_1941: {
			label: "Presse collaborationniste parisienne de 1941 (L'Appel, Au Pilori, L'Œuvre, Aujourd'hui, Les Nouveaux Temps)"
			kind:  "organisation"
			camp:  "collaborationnisme_parisien"
		}
		technocrates_darlan: {
			label: "Technocrates du cabinet Darlan (Pucheu, Barnaud, Lehideux, Bouthillier, Bichelonne)"
			kind:  "organisation"
			camp:  "vichy_darlan"
		}
		banque_worms: {
			label: "Banque Worms & Cie"
			kind:  "organisation"
			camp:  "finance_patronat"
			phases: [
				{
					role: {
						"banque d'affaires réelle influente dans les comités d'organisation"
						#source: "SYN-013"
						#prev: {
							"état-major secret du MSE (surinterprétation)"
							#source: "SYN-011"
						}
					}
					camp:    "finance_patronat"
					since:   "1928-01-01"
					expired: "1944-08-31"
				},
			]
		}
		cagoule: {
			label: "La Cagoule (CSAR — Comité secret d'action révolutionnaire)"
			kind:  "organisation"
			camp:  "extreme_droite_clandestine"
		}
		rg_1945: {
			label: "Renseignements généraux de la Sûreté nationale (1945–1946)"
			kind:  "state_service"
			camp:  "police_liberation"
		}
		mse_alleged: {
			label: "« Mouvement synarchique d'Empire » (MSE — société secrète alléguée)"
			kind:  "organisation"
			camp:  "organisation_alleguee"
		}
	}

	events: {
		ev_saint_yves_1882: {
			label:            "Publication de Mission actuelle des souverains : exposition publique de la doctrine synarchique"
			start:            "1882-01-01"
			end:              "1882-12-31"
			certainty:        "established"
			evidencePieceIds: ["SYN-001"]
			actorIds: ["saint_yves"]
		}
		ev_oms_1920: {
			label:            "Déclaration de l'Union générale des Martinistes et des Synarchistes (OMS) par Victor Blanchard"
			start:            "1920-11-03"
			end:              "1922-12-31"
			certainty:        "established"
			evidencePieceIds: ["SYN-003"]
			actorIds: ["blanchard_oms"]
		}
		ev_mse_alleged_1922: {
			label:            "Fondation alléguée du Mouvement synarchique d'Empire (MSE) par douze financiers issus des grands corps"
			start:            "1922-01-01"
			end:              "1922-12-31"
			certainty:        "alleged"
			evidencePieceIds: ["SYN-008", "SYN-009"]
			actorIds: ["mse_alleged", "banque_worms"]
		}
		ev_pacte_1936: {
			label: "Rédaction alléguée du Pacte synarchique révolutionnaire pour l'Empire français (13 principes, 598 propositions)"
			start: {
				"1936-01-01"
				#source:  "SYN-012"
				#locator: "Droits, 2018/2, n° 68 (attribution à Coutrot en 1936)"
				#prev: {
					"1922-01-01"
					#source:  "SYN-008"
					#locator: "Action, 16 nov. 1945 (datation rétroactive à 1922)"
				}
			}
			end:              "1936-12-31"
			certainty:        "alleged"
			evidencePieceIds: ["SYN-004", "SYN-012"]
			actorIds: ["coutrot", "mse_alleged"]
		}
		ev_coutrot_death: {
			label:            "Suicide de Jean Coutrot (défenestration), déclencheur public de la campagne sur la synarchie"
			start:            "1941-05-19"
			end:              "1941-05-19"
			certainty:        "established"
			evidencePieceIds: ["SYN-004", "SYN-013"]
			actorIds: ["coutrot"]
		}
		ev_note_martin_1941: {
			label:            "Remise à Pétain de la note du docteur Henri Martin dénonçant l'existence du MSE"
			start:            "1941-05-19"
			end:              "1941-05-31"
			certainty:        "established"
			evidencePieceIds: ["SYN-005", "SYN-014", "SYN-017"]
			actorIds: ["docteur_martin", "mse_alleged", "technocrates_darlan", "cagoule"]
		}
		ev_rapport_chavin_1941: {
			label: "Diffusion du rapport dit « Chavin » (22 p., rédigé par Raoul Husson et approprié par Henri Chavin)"
			start: {
				"1941-06-25"
				#source:  "SYN-006"
				#locator: "AN F/7/15343 (version initiale Husson, 25 juin 1941)"
				#prev: {
					"1941-07-01"
					#source:  "SYN-017"
					#locator: "diffusion signée Chavin (juillet 1941)"
				}
			}
			end:              "1941-07-31"
			certainty:        "established"
			evidencePieceIds: ["SYN-006", "SYN-017"]
			actorIds: ["chavin_husson", "docteur_martin", "technocrates_darlan", "banque_worms", "mse_alleged"]
		}
		ev_presse_collabo_1941: {
			label:            "Campagne de la presse collaborationniste parisienne (L'Appel, Au Pilori, L'Œuvre) contre les technocrates de Darlan"
			start:            "1941-06-01"
			end:              "1941-12-31"
			certainty:        "established"
			evidencePieceIds: ["SYN-007", "SYN-013", "SYN-015"]
			actorIds: ["presse_collabo_1941", "technocrates_darlan", "banque_worms", "mse_alleged"]
		}
		ev_note_rg_1945: {
			label:            "Notes des Renseignements généraux sur les « fondateurs du MSE » (11 noms sur 12, reconstruction a posteriori)"
			start:            "1945-01-01"
			end:              "1946-03-12"
			certainty:        "established"
			evidencePieceIds: ["SYN-009"]
			actorIds: ["rg_1945", "mse_alleged", "banque_worms", "cagoule"]
		}
		ev_action_1945: {
			label:            "Publication par Pierre Hervé de « Ceux qui dirigent la synarchie » dans Action, fixant la date de 1922"
			start:            "1945-11-16"
			end:              "1945-11-16"
			certainty:        "established"
			evidencePieceIds: ["SYN-008"]
			actorIds: ["mse_alleged", "banque_worms", "chavin_husson"]
		}
		ev_husson_1946: {
			label:            "Publication intégrale du Pacte par Raoul Husson (Geoffroy de Charnay) et critique de la date de 1922 dans Europe Amérique"
			start:            "1946-01-01"
			end:              "1946-12-31"
			certainty:        "established"
			evidencePieceIds: ["SYN-004", "SYN-010"]
			actorIds: ["chavin_husson", "mse_alleged"]
		}
	}

	documentedRelations: [
		{
			id:        "rel_collabo_opposes_darlan"
			kind:      "opposes"
			fromActor: "presse_collabo_1941"
			toActor:   "technocrates_darlan"
			start:     "1941-06-01"
			end:       "1941-12-31"
			pieceId:   "SYN-007"
			note:      "La presse collaborationniste parisienne (L'Appel, Au Pilori, L'Œuvre, Aujourd'hui, Les Nouveaux Temps) dénonce la « synarchie » pour attaquer l'amiral Darlan et ses ministres technocrates."
		},
		{
			id:        "rel_chavin_opposes_darlan"
			kind:      "opposes"
			fromActor: "chavin_husson"
			toActor:   "technocrates_darlan"
			start:     "1941-06-25"
			end:       "1941-09-30"
			pieceId:   "SYN-006"
			note:      "Raoul Husson puis Henri Chavin diffusent le rapport de la Sûreté nationale dans la lutte de clans à Vichy contre les technocrates du cabinet Darlan."
		},
		{
			id:        "rel_martin_opposes_darlan"
			kind:      "opposes"
			fromActor: "docteur_martin"
			toActor:   "technocrates_darlan"
			start:     "1941-05-19"
			end:       "1941-07-31"
			pieceId:   "SYN-005"
			note:      "Le docteur Henri Martin remet à Pétain une note accusant le MSE et les technocrates d'avoir provoqué le 13 décembre 1940 et de saboter la Révolution nationale."
		},
	]

	// Les 10 affirmations clés d'Annie Lacroix-Riz auditées dans analyses/03-lacroix-riz-sources-et-ecarts.md
	claims: {
		claim_01_fondation_1922: {
			author:   "Annie Lacroix-Riz"
			text:     "En 1922, une poignée de financiers issus des grands corps redonna vie à une société secrète, le Mouvement synarchique d'Empire (MSE)."
			verdict:  "tronque"
			pieceIds: ["SYN-008", "SYN-009", "SYN-011"]
			note:     "La note RG de 1945 (SYN-009) est une reconstruction a posteriori listant 11 noms sur 12 d'après une note de la Préfecture de police qui « aurait eu… semble-t-il » et « doit pouvoir être retrouvée » ; l'article d'Action du 16 novembre 1945 (SYN-008) est une « étude » anonyme de presse. Aucun acte fondateur de 1922 n'est produit."
		}
		claim_02_saint_yves_polytechnicien: {
			author:   "Annie Lacroix-Riz"
			text:     "Saint-Yves d'Alveydre était un polytechnicien fondateur de la société secrète synarchique."
			verdict:  "erreur_factuelle"
			pieceIds: ["SYN-001", "SYN-011", "SYN-019"]
			note:     "La notice biographique (SYN-019) et le catalogue BnF présentent Saint-Yves d'Alveydre comme érudit, poète et écrivain (médecine navale à Brest, ministère de l'Intérieur), sans passage par l'École polytechnique ; sa doctrine de 1882 (SYN-001) était publique et non une société secrète de financiers."
		}
		claim_03_pacte_programme_mse: {
			author:   "Annie Lacroix-Riz"
			text:     "Le Pacte synarchique est le programme du MSE, rédigé par Jean Coutrot en 1936."
			verdict:  "tronque"
			pieceIds: ["SYN-004", "SYN-012", "SYN-013", "SYN-014"]
			note:     "Le Pacte existe (13 principes, 598 propositions), mais son attribution reste contestée entre Coutrot (Lacroix-Riz), les Veilleurs (Dard) et une secte martiniste (Kuisel). Un programme politique ne constitue ni un acte d'organisation ni la preuve de son exécution."
		}
		claim_04_chavin_preuve_mse: {
			author:   "Annie Lacroix-Riz"
			text:     "Le rapport Chavin du 25 juin 1941 prouve l'existence du MSE."
			verdict:  "refute"
			pieceIds: ["SYN-006", "SYN-014", "SYN-017", "SYN-018"]
			note:     "Le rapport dit « Chavin » a été rédigé par Raoul Husson puis approprié par Henri Chavin (SYN-017) ; il compile la note Martin et le Pacte dans une guerre de clans à Vichy et comporte des erreurs factuelles documentées (ex. Benoist-Méchin). Il prouve la croyance policière, non l'organisation."
		}
		claim_05_liste_46_membres: {
			author:   "Annie Lacroix-Riz"
			text:     "La liste Chavin des 46 affiliés est une liste de membres du MSE."
			verdict:  "tronque"
			pieceIds: ["SYN-006", "SYN-011", "SYN-017"]
			note:     "La liste mêle banquiers, industriels, hauts fonctionnaires, technocrates, socialistes et syndicalistes (Jules Moch, Louis Vallon, André Loizillon). C'est un amalgame politique, pas un registre d'adhésions."
		}
		claim_06_cagoule_bras_arme: {
			author:   "Annie Lacroix-Riz"
			text:     "La Cagoule (CSAR) était le bras armé de la synarchie."
			verdict:  "tronque"
			pieceIds: ["SYN-006", "SYN-009", "SYN-011"]
			note:     "La Cagoule est une organisation fasciste clandestine réelle liée à certains milieux patronaux, mais l'affirmation de son financement ou de son commandement par un MSE repose sur le rapport Chavin et les notes RG sans aucun ordre interne ni pièce comptable produite."
		}
		claim_07_infiltration_resistance: {
			author:   "Annie Lacroix-Riz"
			text:     "La synarchie a infiltré la Résistance et l'État d'après-guerre."
			verdict:  "tronque"
			pieceIds: ["SYN-011", "SYN-012"]
			note:     "Des continuités de réseaux patronaux et administratifs après 1945 (CNPF, grands corps) sont réelles, mais le label « synarchie » leur ajoute une intention et une organisation clandestine que les pièces ne démontrent pas."
		}
		claim_08_archives_allemandes: {
			author:   "Annie Lacroix-Riz"
			text:     "Les archives allemandes (télégrammes Abetz, Schleier, von Papen) prouvent la synarchie."
			verdict:  "tronque"
			pieceIds: ["SYN-009", "SYN-012", "SYN-024"]
			note:     "Les archives allemandes copiées en AN 3W/352-353 documentent la collaboration économique, les cartels et la réception du 7 septembre 1941, pas l'existence du MSE comme organisation ; les fonds PA AA et BA-MA RW 34 restent à localiser (SYN-024)."
		}
		claim_09_200_familles_noyau: {
			author:   "Annie Lacroix-Riz"
			text:     "Les 200 familles de la Banque de France formaient le noyau de la synarchie."
			verdict:  "tronque"
			pieceIds: ["SYN-011", "SYN-012"]
			note:     "Les 200 familles actionnaires de la Banque de France sont réelles (écartées du Conseil général en 1936 tout en conservant une grande influence), mais leur assimilation au MSE est un glissement de label sans preuve d'organisation."
		}
		claim_10_comite_secret_30_membres: {
			author:   "Annie Lacroix-Riz"
			text:     "La synarchie était un « comité secret économique de 30 membres » documenté dès le 8 octobre 1937."
			verdict:  "tronque"
			pieceIds: ["SYN-009", "SYN-011", "SYN-012"]
			note:     "La cote invoquée (rapport RGPP du 8 octobre 1937, APP BA 1903, dossier Cagoule, non ouverte en salle de lecture) rapporte une rumeur policière issue des milieux cagoulards ; un bruit consigné par la police ne vaut pas organigramme."
		}
	}

	theses: {
		"TH-01": {
			title:   "Mythe politique fabriqué en 1941 dans une guerre de clans à Vichy"
			authors: "Olivier Dard, Richard Kuisel, Jean-Noël Jeanneney, Andrew J. Tompkins, Rudy Reichstadt"
			status:  "consensus"
			supportingPieceIds: [
				"SYN-001",
				"SYN-003",
				"SYN-010",
				"SYN-013",
				"SYN-014",
				"SYN-015",
				"SYN-016",
				"SYN-017",
				"SYN-018",
				"SYN-019",
			]
			refutingPieceIds: []
			allegesCauses: [
				{
					causeEvent:  "ev_coutrot_death"
					effectEvent: "ev_note_martin_1941"
					note:        "La mort de Jean Coutrot (19 mai 1941) et la circulation de son exemplaire du Pacte déclenchent la remise de la note Martin à Pétain."
				},
				{
					causeEvent:  "ev_note_martin_1941"
					effectEvent: "ev_rapport_chavin_1941"
					note:        "Raoul Husson rédige le rapport dit « Chavin » en compilant la note Martin et le Pacte synarchique."
				},
				{
					causeEvent:  "ev_rapport_chavin_1941"
					effectEvent: "ev_presse_collabo_1941"
					note:        "Le rapport Chavin alimente la campagne de presse collaborationniste parisienne contre les technocrates de Darlan."
				},
			]
			allegesAlliances:         []
			requiresUnopenedPieceIds: []
		}
		"TH-02": {
			title:   "Société secrète unifiée (MSE) fondée en 1922 pilotant la défaite de 1940 et le régime de Vichy"
			authors: "Annie Lacroix-Riz"
			status:  "unproven"
			supportingPieceIds: [
				"SYN-006",
				"SYN-007",
				"SYN-008",
				"SYN-009",
				"SYN-011",
				"SYN-012",
				"SYN-020",
				"SYN-021",
				"SYN-023",
			]
			refutingPieceIds: [
				"SYN-001",
				"SYN-003",
				"SYN-010",
				"SYN-013",
				"SYN-014",
				"SYN-015",
				"SYN-016",
				"SYN-017",
				"SYN-018",
				"SYN-019",
			]
			allegesCauses: []
			genealogy: {
				exclude: "chavin"
				observations: {
					chavin: {
						pieceId: "SYN-006"
						label:   "Rapport dit « Chavin » · été 1941"
						kind:    "repere"
						locator: "AN F/7/15343 · description d’après Kuisel, Dard et Tompkins, original non lu"
						marker:  "Le texte original n'a pas été lu"
					}
					martin: {
						pieceId: "SYN-005"
						label:   "Note Martin · mai 1941"
						kind:    "repere"
						locator: "AN F/7/15343 · d’après Tompkins, p. 113"
						marker:  "Le docteur Henri Martin, ancien dirigeant de la Cagoule"
					}
					presse: {
						pieceId: "SYN-007"
						label:   "Campagne de presse · juin et juillet 1941"
						kind:    "origine_inconnue"
						locator: "L’Appel et Au Pilori · l’emprunt précis reste à identifier"
						marker:  "Les articles originaux n'ont pas été lus"
					}
					action: {
						pieceId: "SYN-008"
						label:   "Hervé publie une étude anonyme sur 1922"
						kind:    "origine_inconnue"
						locator: "Action, 16 novembre 1945, p. 1 · auteur de l’étude inconnu"
						marker:  "qui a été fondé en 1922"
						account: {recordEvent: "ev_action_1945", subjectEvent: "ev_mse_alleged_1922"}
					}
					rg: {
						pieceId: "SYN-009"
						label:   "Liste des fondateurs attribuée aux RG"
						kind:    "origine_inconnue"
						locator: "F/7/15343, juillet 1945 · d’après Lacroix-Riz, note 11. Note de la Préfecture non retrouvée"
						marker:  "Elle doit pouvoir être retrouvée."
						account: {recordEvent: "ev_note_rg_1945", subjectEvent: "ev_mse_alleged_1922"}
					}
					entretien_chavin: {
						pieceId: "SYN-011"
						label:   "Entretien de 2012 · référence au rapport"
						kind:    "citation"
						parent:  "chavin"
						locator: "Synthèse de la fiche · page de la mention à relever"
						marker:  "le rapport Chavin, la liste des 46 affiliés"
					}
					entretien_rg: {
						pieceId: "SYN-011"
						label:   "Entretien de 2012 · onze noms sur douze"
						kind:    "citation"
						parent:  "rg"
						locator: "Le Canard républicain, 7 avril 2012, p. 2"
						marker:  "Une liste de 1945 des Renseignements généraux"
					}
					article_chavin: {
						pieceId: "SYN-012"
						label:   "Article de 2018 · référence au rapport"
						kind:    "citation"
						parent:  "chavin"
						locator: "Droits, n° 68 · synthèse des notes, texte intégral non lu"
						marker:  "la note A/S de 1946 et le rapport Chavin"
					}
					article_rg: {
						pieceId: "SYN-012"
						label:   "Article de 2018 · liste de 1945"
						kind:    "citation"
						parent:  "rg"
						locator: "Droits, n° 68, note 11 · attribution rapportée dans SYN-009"
						marker:  "documentent la liste des fondateurs de 1945"
					}
					leahy: {
						pieceId: "SYN-020"
						label:   "Envoi de Leahy à Hull · 1er décembre 1941"
						kind:    "transmission"
						parent:  "chavin"
						locator: "NARA RG 84, boîte 2, dossier 7, p. 1 · d’après Tompkins, p. 117"
						marker:  "Le télégramme transmet le rapport"
					}
					oss: {
						pieceId: "SYN-021"
						label:   "Copies attribuées à l’OSS"
						kind:    "copie"
						parent:  "chavin"
						locator: "NARA RG 226, Entry 16, boîtes 672, 934, 1008 · d’après Tompkins, copies à collationner"
						marker:  "plusieurs copies du rapport Chavin"
					}
					resume: {
						pieceId: "SYN-021"
						label:   "Résumé n° 6 · 27 octobre 1941"
						kind:    "traduction"
						parent:  "martin"
						locator: "NARA RG 84, boîte 2, p. 5 · attribution à la note Martin à vérifier"
						marker:  "qui traduit la note Martin"
					}
					italie: {
						pieceId: "SYN-023"
						label:   "Rapport italien · 13 mai 1942"
						kind:    "origine_inconnue"
						locator: "Piola Caselli, p. 155 · le thème commun ne suffit pas à identifier le texte repris"
						marker:  "Piola Caselli, p. 155, citant U.S.S.M.E."
					}
				}
			}
			allegesAlliances: [
				{
					actorA: "cagoule"
					actorB: "mse_alleged"
					start:  "1936-01-01"
					end:    "1941-12-31"
					note:   "Thèse du « bras armé » : le rapport Chavin et Annie Lacroix-Riz affirment que le MSE aurait financé et commandé la Cagoule, sans ordre interne produit."
				},
			]
			requiresUnopenedPieceIds: ["SYN-004", "SYN-006", "SYN-009"]
		}
		"TH-03": {
			title:   "Réseaux d'élites réels (Worms, X-Crise, CGPF, Cagoule) sous un mythe réel, sans état-major secret unifié"
			authors: "Hypothèse du dossier (synthèse Dard, Kuisel, Jeanneney, Rousso, Margairaz, Tompkins)"
			status:  "consensus"
			supportingPieceIds: [
				"SYN-001",
				"SYN-003",
				"SYN-013",
				"SYN-014",
				"SYN-015",
				"SYN-016",
				"SYN-017",
				"SYN-028",
			]
			refutingPieceIds: []
			allegesCauses: [
				{
					causeEvent:  "ev_oms_1920"
					effectEvent: "ev_rapport_chavin_1941"
					note:        "L'existence réelle d'un petit groupe occultiste (l'OMS de Victor Blanchard, 1920-1922) fournit au mythe de 1941 un vocabulaire et une antériorité, sans constituer un état-major financier."
				},
			]
			allegesAlliances:         []
			requiresUnopenedPieceIds: []
		}
	}
}
