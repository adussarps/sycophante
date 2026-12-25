package transatlantique

import "sycophante.local/model/schema"

dossier: schema.#DossierModel & {
	slug:     "07-architecture-transatlantique"
	title:    "Architecture transatlantique d'après-guerre : Plan Marshall, Blum-Byrnes, ACUE/CIA et guerre froide culturelle"
	question: "L'Europe de l'après-guerre — ouverture commerciale (Blum-Byrnes, GATT), construction communautaire (Mouvement européen, Jean Monnet) et soft power culturel (dont l'art moderne instruit dans le Dossier 06) — est-elle une création pilotée par Washington et la CIA, ou un compromis asymétrique entre puissance américaine, élites européennes convergentes et ripostes nationales ?"

	pieces: {
		// Bloc A — Antériorité fédéraliste, Blum-Byrnes et riposte cinéma (1940–1948)
		"TRN-001": {
			title:          "Déclaration d'union franco-britannique du 16 juin 1940 (projet Jean Monnet / Cabinet de guerre Churchill)"
			cote:           "House of Commons Official Report, 5th Series, vol. 365, cols. 701–702 ; FRUS 1940, vol. I, doc. 224 (télégramme Kennedy) ; Fondation Jean Monnet pour l'Europe (Lausanne), AME 8/2"
			depot:          "Hansard / Office of the Historian (FRUS) / Fondation Jean Monnet"
			date:           "1940-06-16"
			layer:          "trace"
			status:         "lu"
			role:           "primary_record"
			country:        "FR"
			excerptCount:   2
			hasLocalMirror: false
			cites:          []
		}
		"TRN-002": {
			title:          "Accords Blum-Byrnes du 28 mai 1946 — règlement prêt-bail, crédit Eximbank (650 M$) et annexe cinéma"
			cote:           "FRUS 1946, vol. V, docs. 307 & 308 ; TIAS No. 1928 / 61 Stat. (pt. 4) 4175 ; Légifrance JORFTEXT000000877806 (Accord Blum-Byrnes concernant le cinéma)"
			depot:          "Office of the Historian (FRUS) / Légifrance"
			date:           "1946-05-28"
			layer:          "trace"
			status:         "lu"
			role:           "primary_record"
			country:        "US"
			excerptCount:   2
			hasLocalMirror: false
			cites:          []
		}
		"TRN-003": {
			title:          "Loi n° 48-1474 du 23 septembre 1948 instituant une aide temporaire à l'industrie cinématographique (Taxe spéciale additionnelle / CNC)"
			cote:           "Loi n° 48-1474 du 23 septembre 1948 (JO) ; Code de l'industrie cinématographique art. 27 ; Cour des comptes / Sénat, Rapport r12-012 annexe (août 2012)"
			depot:          "Légifrance / Sénat / Cour des comptes"
			date:           "1948-09-23"
			layer:          "trace"
			status:         "lu"
			role:           "law"
			country:        "FR"
			excerptCount:   1
			hasLocalMirror: true
			cites:          []
		}

		// Bloc B — Trois étages du soft power américain & libre-échange asymétrique (1948–1955)
		"TRN-004": {
			title:          "Smith-Mundt Act (Public Law 80-402, 27 janvier 1948) — diplomatie publique officielle américaine"
			cote:           "United States Information and Educational Exchange Act of 1948, P.L. 80-402, ch. 36, 62 Stat. 6 (27 janvier 1948)"
			depot:          "U.S. Government Publishing Office (GovInfo)"
			date:           "1948-01-27"
			layer:          "trace"
			status:         "lu"
			role:           "law"
			country:        "US"
			excerptCount:   1
			hasLocalMirror: true
			cites:          []
		}
		"TRN-005": {
			title:          "Economic Cooperation Act of 1948 (Plan Marshall, P.L. 80-472, 3 avril 1948) et Informational Media Guaranty (Section 111(b)(3))"
			cote:           "Foreign Assistance Act of 1948, Title I (Economic Cooperation Act), P.L. 80-472, ch. 169, 62 Stat. 137 & 145 (3 avril 1948)"
			depot:          "U.S. Government Publishing Office (GovInfo) / FRASER St. Louis Fed"
			date:           "1948-04-03"
			layer:          "trace"
			status:         "lu"
			role:           "law"
			country:        "US"
			excerptCount:   1
			hasLocalMirror: true
			cites:          []
		}
		"TRN-006": {
			title:          "Directive secrète NSC 10/2 (18 juin 1948) et note historique CIA sur NSC 4-A (19 décembre 1947)"
			cote:           "NARA RG 273, NSC 10/2 (18 juin 1948) — FRUS 1945–1950 Intelligence, doc. 292 ; CIA Historical Paper (23 février 1967), FRUS 1964–1968, vol. XXXIII, doc. 263"
			depot:          "Office of the Historian (FRUS) / NARA"
			date:           "1948-06-18"
			layer:          "trace"
			status:         "lu"
			role:           "primary_record"
			country:        "US"
			excerptCount:   2
			hasLocalMirror: false
			cites:          []
		}
		"TRN-007": {
			title:          "Dérogation agricole américaine au GATT (US Waiver, 5 mars 1955, Section 22 de l'Agricultural Adjustment Act)"
			cote:           "GATT Contracting Parties, Ninth Session, Report of Working Party 6 (3 mars 1955, L/339) & Decision of 5 March 1955 (BISD 3S/32) ; Spec(84)9"
			depot:          "Organisation mondiale du commerce (GATT Digital Library)"
			date:           "1955-03-05"
			layer:          "trace"
			status:         "lu"
			role:           "law"
			country:        "INT"
			excerptCount:   2
			hasLocalMirror: true
			cites:          []
		}

		// Bloc C — Traité de Rome, ordolibéralisme allemand, guerre du poulet et fin des fonds secrets (1957–1967)
		"TRN-008": {
			title:          "Traité instituant la Communauté économique européenne (Rome, 25 mars 1957)"
			cote:           "Traité CEE signé à Rome le 25 mars 1957 (entré en vigueur le 1er janvier 1958) ; EUR-Lex & CVCE Luxembourg"
			depot:          "EUR-Lex / Centre virtuel de la connaissance sur l'Europe (CVCE)"
			date:           "1957-03-25"
			layer:          "trace"
			status:         "lu"
			role:           "law"
			country:        "INT"
			excerptCount:   1
			hasLocalMirror: false
			cites:          []
		}
		"TRN-009": {
			title:          "Loi sur la Deutsche Bundesbank (26 juillet 1957) — ancrage de l'ordolibéralisme allemand"
			cote:           "Gesetz über die Deutsche Bundesbank vom 26. Juli 1957, BGBl. I 1957 S. 745 (révisé 1992/2013)"
			depot:          "Bundesgesetzblatt / Deutsche Bundesbank / Gesetze im Internet"
			date:           "1957-07-26"
			layer:          "trace"
			status:         "lu"
			role:           "law"
			country:        "DE"
			excerptCount:   1
			hasLocalMirror: false
			cites:          []
		}
		"TRN-010": {
			title:          "Proclamation 3564 du président Lyndon B. Johnson (4 décembre 1963) — la « guerre du poulet » (Chicken War) contre la CEE"
			cote:           "Presidential Proclamation 3564, 4 décembre 1963, 77 Stat. 1035 (Trade Expansion Act of 1962, sec. 252(c))"
			depot:          "U.S. Government Publishing Office (GovInfo) / UCSB American Presidency Project"
			date:           "1963-12-04"
			layer:          "trace"
			status:         "lu"
			role:           "law"
			country:        "US"
			excerptCount:   1
			hasLocalMirror: true
			cites:          []
		}
		"TRN-011": {
			title:          "Rapport du Comité Katzenbach (24 mars 1967) et directive Lyndon B. Johnson (29 mars 1967) — fin des financements secrets CIA"
			cote:           "FRUS 1917–1972, vol. VII, Public Diplomacy, doc. 144 ; Weekly Compilation of Presidential Documents, vol. 3, p. 556 (29 mars 1967)"
			depot:          "Office of the Historian (FRUS) / The American Presidency Project (UCSB)"
			date:           "1967-03-29"
			layer:          "trace"
			status:         "lu"
			role:           "primary_record"
			country:        "US"
			excerptCount:   1
			hasLocalMirror: false
			cites:          []
		}

		// Bloc D — Historiographie, droit commercial et mémoire (1967–2014)
		"TRN-012": {
			title:          "Richard J. Aldrich (1997), « OSS, CIA and European Unity: The American Committee on United Europe, 1948–60 »"
			cote:           "Diplomacy & Statecraft, vol. 8, n° 1, mars 1997, pp. 184–227 (DOI 10.1080/09592299708406035)"
			depot:          "University of Warwick / Frank Cass (Taylor & Francis)"
			date:           "1997-03"
			layer:          "interpretation"
			status:         "lu"
			role:           "historiography"
			country:        "UK"
			excerptCount:   8
			hasLocalMirror: true
			cites:          ["TRN-006", "TRN-020"]
		}
		"TRN-013": {
			title:          "Geir Lundestad (1986), « Empire by Invitation? The United States and Western Europe, 1945–1952 »"
			cote:           "Journal of Peace Research, vol. 23, n° 3, septembre 1986, pp. 263–277 (DOI 10.1177/002234338602300305)"
			depot:          "PRIO / SAGE / Oxford Academic"
			date:           "1986-09"
			layer:          "interpretation"
			status:         "lu"
			role:           "historiography"
			country:        "INT"
			excerptCount:   1
			hasLocalMirror: false
			cites:          ["TRN-002", "TRN-005"]
		}
		"TRN-014": {
			title:          "Pascaline Winand (2001), 20 ans d'action du Comité Jean Monnet (1955–1975)"
			cote:           "Problématiques Européennes n° 8, Notre Europe / Institut Jacques Delors, mai 2001 (avec la Fondation Jean Monnet, Lausanne)"
			depot:          "Institut Jacques Delors / Fondation Jean Monnet pour l'Europe"
			date:           "2001-05"
			layer:          "interpretation"
			status:         "lu"
			role:           "historiography"
			country:        "FR"
			excerptCount:   1
			hasLocalMirror: true
			cites:          ["TRN-021"]
		}
		"TRN-015": {
			title:          "Philippe Mioche (2007), « Jean Monnet, homme d'affaires à la lumière de nouvelles archives »"
			cote:           "Parlement[s], Revue d'histoire politique, 2007/3, n° HS 3, pp. 55–72 (DOI 10.3917/parl.hs03.0055)"
			depot:          "Cairn.info / Fondation Jean Monnet pour l'Europe"
			date:           "2007"
			layer:          "interpretation"
			status:         "lu"
			role:           "historiography"
			country:        "FR"
			excerptCount:   1
			hasLocalMirror: false
			cites:          ["TRN-001"]
		}
		"TRN-016": {
			title:          "Frédéric Gimello-Mesplomb (2014), « La 'qualité' comme clef de voûte de la politique française du cinéma (1953–1959) »"
			cote:           "In Dimitri Vezyroglou (dir.), Le cinéma : une affaire d'État 1945–1970, Paris, La Documentation française, 2014, pp. 57–75 (HAL halshs-00997949)"
			depot:          "HAL-SHS (CNRS / EHESS / Comité d'histoire du ministère de la Culture)"
			date:           "2014"
			layer:          "interpretation"
			status:         "lu"
			role:           "historiography"
			country:        "FR"
			excerptCount:   1
			hasLocalMirror: false
			cites:          ["TRN-002", "TRN-003"]
		}
		"TRN-017": {
			title:          "Ivan Bernier (1993), « Commerce international et cultures nationales : le débat sur la clause d'exception culturelle dans l'Uruguay Round »"
			cote:           "Chaire UNESCO sur la diversité des expressions culturelles, Université Laval, 1993 ; complété par Courrier hebdomadaire du CRISP, 1994/24"
			depot:          "Université Laval (Chaire UNESCO) / Cairn.info (CRISP)"
			date:           "1993-12"
			layer:          "interpretation"
			status:         "lu"
			role:           "historiography"
			country:        "INT"
			excerptCount:   1
			hasLocalMirror: true
			cites:          ["TRN-003"]
		}
		"TRN-018": {
			title:          "Cato Institute (2003), « Ending the 'Chicken War' » — chiffrage du conflit douanier États-Unis / CEE (1962–1974)"
			cote:           "Cato Institute Trade Briefing Paper No. 17 (2003) — données douanières sur le Règlement 22 PAC et la Proclamation 3564"
			depot:          "Cato Institute"
			date:           "2003"
			layer:          "interpretation"
			status:         "lu"
			role:           "historiography"
			country:        "US"
			excerptCount:   1
			hasLocalMirror: false
			cites:          ["TRN-010"]
		}
		"TRN-019": {
			title:          "Thomas W. Braden (20 mai 1967), « I'm Glad the CIA Is 'Immoral' » — passerelle entre ACUE, syndicats européens et guerre froide culturelle"
			cote:           "The Saturday Evening Post, 20 mai 1967, pp. 10–14 (pièce croisée avec ART-010, Dossier 06)"
			depot:          "The Saturday Evening Post (reprints)"
			date:           "1967-05-20"
			layer:          "memoire"
			status:         "lu"
			role:           "memoir"
			country:        "US"
			excerptCount:   1
			hasLocalMirror: false
			cites:          []
		}

		// Bloc E — Fonds primaires localisés en salle de lecture (sans extraits verbatim)
		"TRN-020": {
			title:          "Georgetown University Library — American Committee on United Europe (ACUE) Collection (1948–1960)"
			cote:           "Georgetown University Library, Booth Family Center for Special Collections, American Committee on United Europe Collection (1948–1960), Boxes 1–2 (3 linear feet, don J. Allan Hovey Jr.)"
			depot:          "Georgetown University Library (Washington, D.C.)"
			date:           "1948 / 1960"
			layer:          "trace"
			status:         "localise"
			role:           "inventory"
			country:        "US"
			excerptCount:   0
			hasLocalMirror: false
			cites:          []
		}
		"TRN-021": {
			title:          "Fondation Jean Monnet pour l'Europe (Lausanne) — Fonds AMK, AMKC 23 (États-Unis : Gouvernement) et AMW (Comptes)"
			cote:           "Fondation Jean Monnet pour l'Europe (Ferme de Dorigny, Lausanne), Fonds Jean Monnet : AMK (53 571 pièces), AMKC 23 (États-Unis : Gouvernement, 1941–1968, 3 168 pièces) et AMW (Comptes)"
			depot:          "Fondation Jean Monnet pour l'Europe (Lausanne)"
			date:           "1941 / 1975"
			layer:          "trace"
			status:         "localise"
			role:           "inventory"
			country:        "INT"
			excerptCount:   0
			hasLocalMirror: false
			cites:          []
		}
		"TRN-022": {
			title:          "Archives diplomatiques & NARA RG 59 / RG 469 — Négociations Blum-Byrnes (sous-commission cinéma 1946) et bilans de l'Informational Media Guaranty (1948–1962)"
			cote:           "NARA College Park RG 59 (French Financial Negotiations 1946) & RG 469 (ECA/MSA Informational Media Guaranty records 1948–1962) ; Archives diplomatiques (La Courneuve), série Amérique 1944–1952"
			depot:          "NARA (College Park) / Archives diplomatiques françaises (La Courneuve)"
			date:           "1946 / 1962"
			layer:          "trace"
			status:         "localise"
			role:           "inventory"
			country:        "US"
			excerptCount:   0
			hasLocalMirror: false
			cites:          []
		}
		"TRN-023": {
			title:          "Christophe Réveillard (1995 / 2001 / 2002), Les premières tentatives de construction d'une Europe fédérale (1940–1954) & « Le modèle institutionnel américain et les projets de fédération européenne (1952–1954) »"
			cote:           "Thèse Paris IV (1995PA040059) ; F.-X. de Guibert 2001 (421 p.) ; IRHiS / Lille III 2002 pp. 179–197 (DOI 10.4000/books.irhis.1900)"
			depot:          "Theses.fr / Sudoc / Publications de l'IRHiS (OpenEdition) / PUPS"
			date:           "2002-01"
			layer:          "interpretation"
			status:         "lu"
			role:           "historiography"
			country:        "FR"
			excerptCount:   2
			hasLocalMirror: false
			cites:          []
		}
		"TRN-024": {
			title:          "Christophe Réveillard (1997), « Une source de conflits : la supranationalité et le rôle des nations en Europe »"
			cote:           "Les Champs de Mars, 1997/1, n° 2 ; HAL hal-04417008"
			depot:          "HAL (Centre Roland Mousnier, CNRS / Sorbonne Université) / Cairn.info"
			date:           "1997"
			layer:          "interpretation"
			status:         "lu"
			role:           "historiography"
			country:        "FR"
			excerptCount:   1
			hasLocalMirror: false
			cites:          []
		}
		"TRN-025": {
			title:          "Antonin Cohen (2005), « La Constitution européenne. Ordre politique, utopie juridique et guerre froide »"
			cote:           "Critique internationale, 2005/1, n° 26, pp. 119–131 (DOI 10.3917/crii.026.0119)"
			depot:          "Cairn.info / Presses de Sciences Po"
			date:           "2005-01"
			layer:          "interpretation"
			status:         "lu"
			role:           "historiography"
			country:        "FR"
			excerptCount:   1
			hasLocalMirror: false
			cites:          ["TRN-012", "TRN-023"]
		}
	}

	actors: {
		us_state_trade: {
			id:    "us_state_trade"
			label: "Administration américaine (Département d'État, Trésor, Eximbank, ECA / Plan Marshall)"
			kind:  "state_service"
			camp:  "diplomatie_ouverte_us"
		}
		us_cia_opc: {
			id:    "us_cia_opc"
			label: "CIA — Office of Policy Coordination (NSC 10/2) & International Organizations Division"
			kind:  "state_service"
			camp:  "clandestin_cia"
		}
		acue_committee: {
			id:    "acue_committee"
			label: "American Committee on United Europe (ACUE)"
			kind:  "organisation"
			camp:  "passerelle_acue_cia"
		}
		william_donovan: {
			label: "William J. Donovan"
			kind:  "person"
			camp:  "passerelle_acue_cia"
		}
		allen_dulles: {
			id:    "allen_dulles"
			label: "Allen W. Dulles"
			kind:  "person"
			camp:  "clandestin_cia"
			phases: [
				{
					role: {
						"Co-fondateur et vice-président de l'American Committee on United Europe (ACUE)"
						#source:  "TRN-012"
						#locator: "Aldrich 1997, p. 185 et 192 ; bornes approximatives"
					}
					camp:    "passerelle_acue_cia"
					since:   "1948-06-01"
					expired: "1951-08-22"
				},
				{
					role: {
						"Directeur adjoint puis Directeur de la CIA (DCI)"
						#source:  "TRN-012"
						#locator: "Aldrich 1997, pp. 185–210"
					}
					camp:    "clandestin_cia"
					since:   "1951-08-23"
					expired: "1961-11-29"
				},
			]
		}
		thomas_braden: {
			id:    "thomas_braden"
			label: "Thomas W. Braden"
			kind:  "person"
			camp:  "passerelle_acue_cia"
			phases: [
				{
					role: {
						"Directeur exécutif de l'American Committee on United Europe (ACUE)"
						#source:  "TRN-012"
						#locator: "Aldrich 1997, p. 192 et 197 ; bornes approximatives"
					}
					camp:    "passerelle_acue_cia"
					since:   "1949-12-01"
					expired: "1950-12-31"
				},
			]
		}
		jean_monnet: {
			id:    "jean_monnet"
			label: "Jean Monnet"
			kind:  "person"
			camp:  "federalistes_europeens"
			phases: [
				{
					role: {
						"Banquier d'affaires international (New York / Europe) puis président du Comité de coordination franco-britannique"
						#source:  "TRN-015"
						#locator: "Mioche 2007, p. 55 ; AME 8/2"
					}
					camp:    "reseaux_transatlantiques"
					since:   "1924-01-01"
					expired: "1945-12-31"
				},
				{
					role: {
						"Commissaire général au Plan, négociateur à Washington (Blum-Byrnes) puis président de la Haute Autorité CECA"
						#source:  "TRN-002"
						#locator: "FRUS 1946 vol. V ; Plan Schuman 1950"
					}
					camp:    "etat_francais"
					since:   "1946-01-03"
					expired: "1955-06-03"
				},
				{
					role: {
						"Fondateur et président du Comité d'action pour les États-Unis d'Europe (Lausanne)"
						#source:  "TRN-014"
						#locator: "Winand 2001 ; fonds AMK"
					}
					camp:    "federalistes_europeens"
					since:   "1955-10-13"
					expired: "1975-05-09"
				},
			]
		}
		european_movement: {
			id:    "european_movement"
			label: "Mouvement européen (Churchill, Spaak, Adenauer, Blum, De Gasperi)"
			kind:  "organisation"
			camp:  "federalistes_europeens"
		}
		french_state_cnc: {
			id:    "french_state_cnc"
			label: "État français & CNC (négociation Blum-Byrnes, loi cinéma 1948, exception culturelle 1993)"
			kind:  "state_service"
			camp:  "etat_francais"
		}
		hollywood_mpaa: {
			id:    "hollywood_mpaa"
			label: "Studios hollywoodiens & MPAA (lobbying commercial et bénéficiaires IMG)"
			kind:  "organisation"
			camp:  "industrie_culturelle_us"
		}
		eec_six: {
			id:    "eec_six"
			label: "Communauté économique européenne (CEE — Six de Rome, Tarif extérieur commun & PAC)"
			kind:  "organisation"
			camp:  "europe_communautaire"
		}
		german_ordoliberals: {
			id:    "german_ordoliberals"
			label: "École ordolibérale allemande & Deutsche Bundesbank (Erhard / loi du 26 juillet 1957)"
			kind:  "state_service"
			camp:  "ordoliberalisme_allemand"
		}
		soviet_bloc: {
			id:    "soviet_bloc"
			label: "URSS & partis communistes ouest-européens"
			kind:  "state_service"
			camp:  "urss"
		}
	}

	events: {
		ev_monnet_union_1940: {
			id:               "ev_monnet_union_1940"
			label:            "Déclaration d'union franco-britannique portée par Jean Monnet et le cabinet Churchill"
			start:            "1940-06-16"
			end:              "1940-06-16"
			certainty:        "established"
			evidencePieceIds: ["TRN-001"]
			actorIds:         ["jean_monnet"]
		}
		ev_blum_byrnes_1946: {
			id:               "ev_blum_byrnes_1946"
			label:            "Signature des accords Blum-Byrnes (prêt-bail, crédit Eximbank 650 M$, clause de liaison NAC et quota cinéma 4 sem./trim.)"
			start:            "1946-05-28"
			end:              "1946-05-28"
			certainty:        "established"
			evidencePieceIds: ["TRN-002"]
			actorIds:         ["us_state_trade", "french_state_cnc", "jean_monnet", "hollywood_mpaa"]
		}
		ev_smith_mundt_1948: {
			id:               "ev_smith_mundt_1948"
			label:            "Promulgation du Smith-Mundt Act (P.L. 80-402) instituant la diplomatie publique officielle américaine"
			start:            "1948-01-27"
			end:              "1948-01-27"
			certainty:        "established"
			evidencePieceIds: ["TRN-004"]
			actorIds:         ["us_state_trade"]
		}
		ev_marshall_img_1948: {
			id:               "ev_marshall_img_1948"
			label:            "Promulgation du Plan Marshall (P.L. 80-472) et de l'Informational Media Guaranty (Section 111(b)(3), 15 M$/an initial)"
			start:            "1948-04-03"
			end:              "1948-04-03"
			certainty:        "established"
			evidencePieceIds: ["TRN-005"]
			actorIds:         ["us_state_trade", "hollywood_mpaa"]
		}
		ev_nsc10_2: {
			id:               "ev_nsc10_2"
			label:            "Directive Top Secret NSC 10/2 créant l'Office of Special Projects (CIA/OPC) après NSC 4-A"
			start:            "1947-12-19"
			end:              "1948-06-18"
			certainty:        "established"
			evidencePieceIds: ["TRN-006"]
			actorIds:         ["us_cia_opc", "soviet_bloc"]
		}
		ev_acue_founded: {
			id:    "ev_acue_founded"
			label: "Organisation de l'American Committee on United Europe (ACUE) par William Donovan et Allen Dulles"
			start: {
				"1948-06-01"
				#source:  "TRN-012"
				#locator: "Aldrich 1997, p. 185 (early Summer 1948)"
				#prev: {
					"1949-01-01"
					#source:  "TRN-020"
					#locator: "Notice Georgetown Special Collections (constitution publique 1949)"
				}
			}
			end:              "1948-07-31"
			certainty:        "established"
			evidencePieceIds: ["TRN-012"]
			evidencePages: {"TRN-012": 3}
			actorIds: ["acue_committee", "allen_dulles", "william_donovan"]
			reading: {
				title: "Donovan et Dulles organisent le comité pour l’Europe unie"
				date: "Début de l’été 1948"
				passages: "TRN-012": "This body was organized in the early Summer of 1948 by Allen Welsh Dulles"
				limit: "Aldrich situe les préparatifs au début de l’été, sans jour précis. Il distingue cette étape du lancement public à New York."
			}
		}
		ev_acue_launch: {
			label: "À New York, Churchill vient discuter avec Donovan et Dulles et assister au lancement public de l’ACUE."
			start: "1949-03-01"
			end: "1949-03-31"
			certainty: "established"
			actorIds: ["acue_committee", "allen_dulles", "william_donovan"]
			evidencePieceIds: ["TRN-012"]
			evidencePages: {"TRN-012": 12}
			reading: {
				title: "Churchill assiste au lancement du comité à New York"
				date: "Mars 1949"
				passages: "TRN-012": "In March 1949 Churchill visited New York to discuss final details with Donovan and Dulles and also to attend the formal launch of ACUE which took the form of a public lunch in his honour."
				limit: "Le lancement public ne date ni la constitution juridique du comité ni son premier versement."
			}
		}
		ev_acue_mission: {
			label: "Après une suspension de financement du Mouvement européen, l’ACUE envoie Donovan et Braden en Europe."
			start: "1950-06-01"
			end: "1950-06-30"
			certainty: "established"
			actorIds: ["acue_committee", "thomas_braden", "william_donovan", "european_movement"]
			evidencePieceIds: ["TRN-012"]
			evidencePages: {"TRN-012": 15}
			reading: {
				title: "Le comité envoie Donovan et Braden en Europe"
				date: "Juin 1950"
				passages: "TRN-012": "In June 1950, the ACUE had abruptly refused to continue funding the discordant European Movement, sending Donovan and Braden back to Europe on a mission to find out what was going on."
				limit: "Le texte nomme les deux envoyés. Il ne dit pas que Dulles les accompagne ni que cette mission détermine à elle seule la suite des décisions européennes."
			}
		}
		ev_braden_dulles: {
			label: "Thomas Braden devient l’assistant spécial d’Allen Dulles à la CIA. Aldrich les situe aussi à l’ACUE : Dulles à la vice-présidence et Braden à la direction exécutive."
			start: "1950-10-01"
			end: "1950-12-31"
			certainty: "established"
			actorIds: ["thomas_braden", "allen_dulles"]
			evidencePieceIds: ["TRN-012"]
			evidencePages: {"TRN-012": 10}
			reading: {
				title: "Braden devient l’assistant de Dulles à la CIA"
				date: "Fin 1950"
				passages: "TRN-012": "Braden formally joined the CIA as special assistant to Allen Dulles in late 1950."
				limit: "Aldrich décrit explicitement un lien de travail. Il ne date pas ici un ordre de paiement. « Fin 1950 » ne donne pas de jour d’entrée en fonctions."
			}
		}
		ev_braden_1967: {
			label: "Dans le Saturday Evening Post, Thomas W. Braden explique pourquoi il ne comptait pas sur un vote public du Congrès."
			start: "1967-05-20"
			end: "1967-05-20"
			certainty: "established"
			actorIds: ["thomas_braden"]
			evidencePieceIds: ["TRN-019"]
			reading: {
				title: "Braden défend le financement secret de tournées culturelles"
				date: "20 mai 1967"
				passages: "TRN-019": "Does anyone think that congressmen would foster a foreign tour by an artist who has or had had left-wing connections?"
				limit: "Cette seconde lecture du même article ne fournit pas une confirmation indépendante des comptes de l’ACUE."
			}
		}
		ev_loi_cinema_1948: {
			id:               "ev_loi_cinema_1948"
			label:            "Renégociation Blum-Byrnes (5 sem./trim.) et loi n° 48-1474 créant la Taxe spéciale additionnelle (TSA / CNC) sur tous les billets"
			start:            "1948-09-23"
			end:              "1948-09-23"
			certainty:        "established"
			evidencePieceIds: ["TRN-003", "TRN-016"]
			actorIds:         ["french_state_cnc", "hollywood_mpaa"]
		}
		ev_ced_cpe_rejection_1954: {
			id:               "ev_ced_cpe_rejection_1954"
			label:            "Projets de CED (1952) et de Communauté politique européenne (1953) inspirés du modèle fédéral américain, puis rejet de la CED par l'Assemblée nationale française (30 août 1954)"
			start:            "1952-05-27"
			end:              "1954-08-30"
			certainty:        "established"
			evidencePieceIds: ["TRN-012", "TRN-023", "TRN-025"]
			actorIds:         ["french_state_cnc", "european_movement", "acue_committee", "jean_monnet"]
		}
		ev_gatt_waiver_1955: {
			id:               "ev_gatt_waiver_1955"
			label:            "Dérogation agricole américaine sans limitation de durée au GATT (US Waiver, Section 22 AAA)"
			start:            "1955-03-05"
			end:              "1955-03-05"
			certainty:        "established"
			evidencePieceIds: ["TRN-007"]
			actorIds:         ["us_state_trade"]
		}
		ev_rome_and_bundesbank_1957: {
			id:               "ev_rome_and_bundesbank_1957"
			label:            "Signature du Traité de Rome (CEE : marché commun interne + tarif extérieur commun et PAC) et loi sur la Deutsche Bundesbank"
			start:            "1957-03-25"
			end:              "1957-07-26"
			certainty:        "established"
			evidencePieceIds: ["TRN-008", "TRN-009"]
			actorIds:         ["eec_six", "german_ordoliberals", "jean_monnet", "french_state_cnc"]
		}
		ev_chicken_war_1963: {
			id:               "ev_chicken_war_1963"
			label:            "Guerre du poulet : Règlement 22 PAC (-98 % sur les exports US) et Proclamation 3564 (surtaxe américaine de 25 % contre la CEE)"
			start:            "1962-07-30"
			end:              "1963-12-04"
			certainty:        "established"
			evidencePieceIds: ["TRN-010", "TRN-018"]
			actorIds:         ["us_state_trade", "eec_six"]
		}
		ev_katzenbach_ban_1967: {
			id:               "ev_katzenbach_ban_1967"
			label:            "Rapport Katzenbach et directive présidentielle de Lyndon B. Johnson interdisant les financements secrets CIA d'organisations privées"
			start:            "1967-03-24"
			end:              "1967-12-31"
			certainty:        "established"
			evidencePieceIds: ["TRN-011"]
			actorIds:         ["us_cia_opc", "us_state_trade"]
		}
		ev_exception_culturelle_1993: {
			id:               "ev_exception_culturelle_1993"
			label:            "Clôture du cycle d'Uruguay (GATT/GATS) : exclusion de l'audiovisuel européen des engagements de libéralisation"
			start:            "1993-09-29"
			end:              "1993-12-15"
			certainty:        "established"
			evidencePieceIds: ["TRN-017"]
			actorIds:         ["french_state_cnc", "eec_six", "us_state_trade", "hollywood_mpaa"]
		}
	}

	documentedRelations: [
		{
			id: "rel_braden_assistant_dulles"
			eventId: "ev_braden_dulles"
			kind: "assistant_to"
			fromActor: "thomas_braden"
			toActor: "allen_dulles"
			start: events.ev_braden_dulles.start
			end: events.ev_braden_dulles.end
			pieceId: "TRN-012"
			note: "Entrée de Braden à la CIA comme assistant spécial de Dulles. L’intervalle situe la nomination, pas la durée de la fonction."
		},
		{
			id:        "rel_us_finances_france_blum_byrnes"
			kind:      "finances"
			fromActor: "us_state_trade"
			toActor:   "french_state_cnc"
			start:     "1946-05-28"
			end:       "1946-05-28"
			pieceId:   "TRN-002"
			note:      "Crédit Eximbank de 650 M$ et effacement prêt-bail assortis d'une clause de liaison globale sur les engagements commerciaux (FRUS doc. 307)."
		},
		{
			id:        "rel_us_finances_hollywood_img"
			kind:      "finances"
			fromActor: "us_state_trade"
			toActor:   "hollywood_mpaa"
			start:     "1948-04-03"
			end:       "1962-04-02"
			pieceId:   "TRN-005"
			note:      "Informational Media Guaranty (Section 111(b)(3) du Plan Marshall) : garantie de conversion en dollars des recettes médias US en Europe (15 M$/an initial)."
		},
		{
			id:        "rel_france_opposes_hollywood_1948"
			kind:      "opposes"
			fromActor: "french_state_cnc"
			toActor:   "hollywood_mpaa"
			start:     "1948-09-23"
			end:       "1959-06-16"
			pieceId:   "TRN-003"
			note:      "Renégociation du quota à 5 semaines et loi n° 48-1474 instaurant la TSA sur tous les billets (y compris américains) pour financer le cinéma français."
		},
		{
			id:        "rel_cia_finances_acue_european_movement"
			kind:      "finances"
			fromActor: "us_cia_opc"
			toActor:   "european_movement"
			start:     "1949-01-01"
			end:       "1960-12-31"
			pieceId:   "TRN-012"
			note:      "Aldrich décrit plus de 3 M$ d’aide clandestine via l’ACUE ; la part budgétaire estimée ne se confond pas avec celle de la CIA."
		},
		{
			id:        "rel_cia_opposes_soviet_bloc"
			kind:      "opposes"
			fromActor: "us_cia_opc"
			toActor:   "soviet_bloc"
			start:     "1947-12-19"
			end:       "1967-03-29"
			pieceId:   "TRN-006"
			note:      "Opérations politiques et culturelles couvertes autorisées par NSC 4-A et NSC 10/2."
		},
		{
			id:        "rel_us_opposes_eec_chicken_war"
			kind:      "opposes"
			fromActor: "us_state_trade"
			toActor:   "eec_six"
			start:     "1962-07-30"
			end:       "1963-12-04"
			pieceId:   "TRN-010"
			note:      "Guerre du poulet : surtaxe américaine de 25 % (Proclamation 3564) en représailles au Règlement 22 de la PAC européenne."
		},
		{
			id:        "rel_eec_opposes_us_uruguay_1993"
			kind:      "opposes"
			fromActor: "eec_six"
			toActor:   "us_state_trade"
			start:     "1993-09-29"
			end:       "1993-12-15"
			pieceId:   "TRN-017"
			note:      "Refus franco-européen de libéraliser l'audiovisuel dans le GATS à la clôture du cycle d'Uruguay (exception culturelle)."
		},
		{
			id:        "rel_monnet_collaborates_eec"
			kind:      "collaborates_with"
			fromActor: "jean_monnet"
			toActor:   "eec_six"
			start:     "1955-10-13"
			end:       "1975-05-09"
			pieceId:   "TRN-014"
			note:      "Action du Comité d'action pour les États-Unis d'Europe (Lausanne) en appui à l'intégration communautaire."
		},
	]

	claims: {
		"CL-01": {
			id:       "CL-01"
			author:   "Vulgate souverainiste maximaliste"
			text:     "La CIA a recruté Jean Monnet et fabriqué de toutes pièces le projet d'intégration européenne en 1948."
			verdict:  "refute"
			pieceIds: ["TRN-001", "TRN-012", "TRN-015"]
			note:     "Anachronisme de 7 à 8 ans : Monnet porte l'union franco-britannique le 16 juin 1940 (AME 8/2) et évolue dans la banque internationale depuis 1924 ; l'ACUE (1948) amplifie un mouvement déjà sollicité par des Européens."
		}
		"CL-02": {
			id:       "CL-02"
			author:   "Récit européen officiel / irénique"
			text:     "La construction européenne et l'ouverture culturelle d'après-guerre ont été purement spontanées, sans ingérence financière ni fonds secrets américains."
			verdict:  "refute"
			pieceIds: ["TRN-006", "TRN-011", "TRN-012", "TRN-019"]
			note:     "Réfutée par NSC 10/2 (1948), l'injection clandestine >3 M$ via l'ACUE (Aldrich 1997) et la directive présidentielle Johnson du 29 mars 1967 interdisant ces financements secrets."
		}
		"CL-03": {
			id:       "CL-03"
			author:   "Critique de l'asymétrie commerciale"
			text:     "Les États-Unis ont imposé l'ouverture commerciale et culturelle en Europe tout en protégeant leurs propres secteurs sensibles."
			verdict:  "confirme"
			pieceIds: ["TRN-002", "TRN-005", "TRN-007"]
			note:     "Établi sur trois traces primaires : clause de liaison Blum-Byrnes (FRUS doc. 307), subvention de change IMG (15 M$/an, P.L. 80-472) et dérogation agricole américaine sans limite au GATT (5 mars 1955)."
		}
		"CL-04": {
			id:       "CL-04"
			author:   "Polémique Blum-Byrnes (1947–1948)"
			text:     "Léon Blum a vendu le cinéma français en mai 1946 en échange de l'annulation de la dette, laissant la France désarmée face à Hollywood."
			verdict:  "tronque"
			pieceIds: ["TRN-002", "TRN-003", "TRN-016", "TRN-022"]
			note:     "Le choc de 1947 est réel sous clause de liaison globale, mais dès septembre 1948 la France renégocie (5 semaines) et vote la loi 48-1474 taxant tous les billets (y compris US) pour financer son cinéma."
		}
		"CL-05": {
			id:       "CL-05"
			author:   "Richard J. Aldrich (1997)"
			text:     "Entre 1949 et 1960, la CIA a financé plus de la moitié du budget du Mouvement européen via l'American Committee on United Europe (Donovan / Allen Dulles)."
			verdict:  "confirme"
			pieceIds: ["TRN-012", "TRN-019", "TRN-020"]
			note:     "Verdict initial à réexaminer : Aldrich estime la part de l’ACUE, non la fraction du budget imputable à la seule CIA."
			influence: {
				kind:        "part_budget"
				question:    "La CIA a-t-elle couvert plus de la moitié du budget du Mouvement européen ?"
				limit:       "Le cumul de plus de 3 millions de dollars sur 1949–1960 ne donne ni la part de la CIA ni les recettes annuelles du Mouvement. « Au moins la moitié » n’implique pas « plus de la moitié »."
				alternative: "L’aide américaine peut être importante sans que la CIA finance à elle seule une majorité du budget. L’ACUE recevait aussi des dons privés."
				test:        "Pour chaque exercice, rapprocher versements de l’ACUE et recettes du Mouvement, isoler l’origine CIA et consolider budgets ordinaires et spéciaux sans double compte. Ne pas substituer les comptes du Comité Monnet."
				rebattet: {
					unit:       "GBP"
					usFunds:    440000
					spending:   1000000
					priorFunds: 100000
				}
				observations: {
					annonce: {
						pieceId: "TRN-012"
						role:    "financement"
						locator: "Aldrich, p. 185"
						page:    3
						marker:  "This covert contribution never formed less than half"
						reading: "L’introduction parle d’une contribution clandestine surtout gouvernementale. Elle ne donne pas un pourcentage propre à la CIA."
					}
					perimetre: {
						pieceId: "TRN-012"
						role:    "budget"
						locator: "Aldrich, p. 207"
						page:    25
						marker:  "did not show up in the ordinary budget"
						reading: "Les budgets spéciaux soustraient une partie des fonds américains au budget ordinaire."
					}
					dons: {
						pieceId: "TRN-012"
						role:    "attribution"
						locator: "Aldrich, p. 212"
						page:    30
						marker:  "Not all the ACUE's funds came from the CIA"
						reading: "Toutes les ressources de l’ACUE ne viennent pas de la CIA et toute l’aide clandestine américaine ne passe pas par l’ACUE."
					}
					rebattet: {
						pieceId: "TRN-012"
						role:    "budget"
						locator: "Aldrich, p. 214, note 113 : Rebattet, p. 208–210"
						page:    32
						marker:  "it appears that ACUE provided almost exactly half"
						reading: "Aldrich rapporte des montants approximatifs en livres et change le point de départ. Nous n’avons pas consulté les comptes exploités par Rebattet."
					}
					lacune: {
						pieceId: "TRN-012"
						role:    "objection"
						locator: "Aldrich, p. 214"
						page:    32
						marker:  "There are no precise figures for European Movement budgets between 1953 and 1960"
						reading: "Deux tiers pour la période suivante : conjecture de l’auteur, sans série budgétaire précise."
					}
					braden: {
						pieceId: "TRN-019"
						role:    "objection"
						locator: "Braden, Saturday Evening Post, 20 mai 1967 · extrait de la fiche"
						marker:  "the idea that Congress would have approved of many of our projects"
						reading: "Cette défense rétrospective du secret ne chiffre aucun versement au Mouvement."
					}
					georgetown: {
						pieceId: "TRN-020"
						role:    "versement"
						locator: "Georgetown, ACUE Collection, boîtes 1–2 · instrument de recherche"
						marker:  "cartons non ouverts sur place"
						reading: "Piste pour retrouver les versements. L’inventaire ne remplace pas les écritures."
					}
				}
			}
		}
		"CL-06": {
			id:       "CL-06"
			author:   "Critique unilatérale de l'UE"
			text:     "La CEE issue du Traité de Rome (1957) a fonctionné comme une simple annexe libre-échangiste soumise aux intérêts commerciaux américains."
			verdict:  "refute"
			pieceIds: ["TRN-008", "TRN-010", "TRN-018"]
			note:     "Le Traité de Rome crée un tarif extérieur commun et la PAC ; dès 1962–1963, la guerre du poulet (-98 % sur les exports US, surtaxe Proclamation 3564 de 25 %) prouve un conflit commercial frontal."
		}
		"CL-07": {
			id:       "CL-07"
			author:   "Histoire économique allemande"
			text:     "La doctrine européenne de concurrence et de stabilité monétaire possède une matrice ordolibérale allemande autonome distincte de Washington."
			verdict:  "confirme"
			pieceIds: ["TRN-008", "TRN-009"]
			note:     "Consacrée par la loi du 26 juillet 1957 sur la Deutsche Bundesbank (BGBl. I S. 745) et l'école de Fribourg / Erhard."
		}
		"CL-08": {
			id:       "CL-08"
			author:   "Geir Lundestad (1986)"
			text:     "L'hégémonie américaine en Europe occidentale (1945–1952) a reposé autant sur une sollicitation active des gouvernements européens que sur une contrainte unilatérale."
			verdict:  "confirme"
			pieceIds: ["TRN-002", "TRN-012", "TRN-013"]
			note:     "Cadre d'« Empire by Invitation » appuyé sur les demandes européennes de crédits et de soutien fédéraliste, sans effacer l'asymétrie ni la clandestinité."
		}
		"CL-09": {
			id:       "CL-09"
			author:   "Histoire comparée de la guerre froide culturelle"
			text:     "La promotion de l'art moderne par le CCF et le MoMA (Dossier 06) est un volet spécialisé d'un continuum transatlantique à trois étages : commercial, public et clandestin."
			verdict:  "confirme"
			pieceIds: ["TRN-004", "TRN-005", "TRN-006", "TRN-011", "TRN-019"]
			note:     "Même architecture juridique (Smith-Mundt, Plan Marshall/IMG, NSC 10/2), mêmes passerelles humaines (Thomas Braden : MoMA -> ACUE -> CIA IOD) et même arrêt présidentiel le 29 mars 1967."
		}
		"CL-10": {
			id:       "CL-10"
			author:   "Droit international commercial (1946–1993)"
			text:     "Le conflit franco-américain sur le cinéma ouvert en 1946 se prolonge directement jusqu'au cycle d'Uruguay (1993) et débouche sur l'exception culturelle."
			verdict:  "confirme"
			pieceIds: ["TRN-002", "TRN-003", "TRN-017"]
			note:     "Face au 2e poste d'exportation américain, la France et l'UE excluent l'audiovisuel des engagements du GATS en décembre 1993, prolongeant la ligne de 1948."
		}
		"CL-11": {
			id:       "CL-11"
			author:   "Christophe Réveillard (2001–2002) & Antonin Cohen (2005)"
			text:     "L'influence américaine dans les débuts de la construction européenne a aussi porté sur le modèle institutionnel fédéral (CED 1952, CPE 1953), distinct du fonctionnalisme de la CECA, avant d'être stoppée par le rejet français d'août 1954."
			verdict:  "confirme"
			pieceIds: ["TRN-012", "TRN-023", "TRN-025"]
			note:     "Réveillard distingue fonctionnalistes (CECA, traditions XIXe siècle) et fédéralistes (CED/CPE 1952–1954, influencés par les idéaux constitutionnels américains) ; Cohen documente l'investissement des réseaux ACUE et juristes comparatistes autour de la CPE."
			influence: {
				kind:        "influence"
				question:    "Une intervention américaine a-t-elle modifié le projet fédéral de 1952–1954 ?"
				limit:       "L’inspiration constitutionnelle, le financement d’une campagne et la maîtrise d’une décision sont trois propositions distinctes. Le rejet de la CED ne date pas la fin de toute influence."
				alternative: "Des fédéralistes européens ont pu solliciter une aide pour des choix déjà formés. Un emprunt intellectuel peut aussi se faire sans instruction de Washington."
				test:        "Identifier une demande américaine datée, comparer les projets avant et après, puis chercher dans les procès-verbaux la raison d’un changement. Examiner séparément la continuité après le 30 août 1954."
				observations: {
					campagne: {
						pieceId: "TRN-012"
						role:    "financement"
						locator: "Aldrich, p. 185"
						page:    3
						marker:  "efforts to drum up mass support for the Schuman Plan, the European Defence Community"
						reading: "Le financement vise la mobilisation. Ce passage ne documente pas la rédaction d’un article de traité."
					}
					reseaux: {
						pieceId: "TRN-025"
						role:    "contact"
						locator: "Cohen, Critique internationale, 2005, n° 26, § 4"
						marker:  "Thomas Braden (directeur exécutif)"
						reading: "La composition de l’ACUE indique des réseaux à explorer, pas une consigne aux rédacteurs."
					}
					modele: {
						pieceId: "TRN-023"
						role:    "convergence"
						locator: "Réveillard, IRHiS, 2002, p. 179–197 · résumé éditeur"
						marker:  "Their brand of federalism was closest to Jeffersonian and Hamiltonian ideals"
						reading: "Le rapprochement doctrinal ne désigne ni le décideur ni le mécanisme de transmission."
					}
					rejet: {
						pieceId: "TRN-023"
						role:    "decision"
						locator: "Réveillard, 1995, notice de thèse 1995PA040059 · résumé"
						marker:  "l'échec de la CED en août 1954 provoqua également la fin du processus communautaire"
						reading: "Réveillard y voit la fin d’un processus fédéral. Ce résumé n’est ni le procès-verbal du vote ni une enquête sur l’après-1954."
					}
					portee: {
						pieceId: "TRN-012"
						role:    "objection"
						locator: "Aldrich, p. 214"
						page:    32
						marker:  "the impact of ACUE-supported activities upon European populations is hard to determine"
						reading: "L’effet sur les opinions est incertain. Ce n’est pas une mesure de l’influence sur les négociateurs."
					}
				}
			}
		}
		"CL-12": {
			id:       "CL-12"
			author:   "Christophe Réveillard (1997–2001)"
			text:     "Le principe de supranationalité (organes indépendants, vote majoritaire, logique fonctionnaliste et technocratique) entre par nature en contradiction avec la souveraineté nationale et génère des ferments de conflit internes."
			verdict:  "tronque"
			pieceIds: ["TRN-008", "TRN-009", "TRN-023", "TRN-024"]
			note:     "Tension juridique réelle et établie sur la séquence 1951–1954 (d'où le rejet de la CED), mais le Traité de Rome (1957) réintroduit un compromis intergouvernemental hybride et la généralisation en source mécanique de conflits reste une interprétation doctrinale débattue."
		}
	}

	theses: {
		"TH-01": {
			id:                 "TH-01"
			title:              "Complot maximaliste : l'Europe communautaire et sa culture d'après-guerre sont une marionnette intégrale de la CIA (Monnet recruté, France soumise)"
			authors:            "Vulgate souverainiste virale et lectures unilatérales des archives ACUE"
			status:             "refuted"
			supportingPieceIds: ["TRN-019"]
			refutingPieceIds:   ["TRN-001", "TRN-003", "TRN-008", "TRN-009", "TRN-010", "TRN-015", "TRN-017"]
			allegesCauses: [
				{
					causeEvent:  "ev_nsc10_2"
					effectEvent: "ev_monnet_union_1940"
					note:        "Anachronisme de 8 ans : la directive CIA NSC 10/2 (juin 1948) ne peut causer le projet fédéraliste d'union franco-britannique porté par Monnet le 16 juin 1940."
				},
				{
					causeEvent:  "ev_acue_founded"
					effectEvent: "ev_monnet_union_1940"
					note:        "Anachronisme de 8 ans : l'ACUE (été 1948) est postérieure au supranationalisme documenté de Jean Monnet (1940)."
				},
			]
			allegesAlliances: [
				{
					actorA: "us_state_trade"
					actorB: "eec_six"
					start:  "1957-03-25"
					end:    "1994-01-01"
					note:   "La thèse d'une CEE simple filiale commerciale soumise à Washington contredit la guerre du poulet (1962–1963, Proclamation 3564) et le refus audiovisuel au GATT (1993)."
				},
				{
					actorA: "french_state_cnc"
					actorB: "hollywood_mpaa"
					start:  "1946-05-28"
					end:    "1955-12-31"
					note:   "La thèse d'une capitulation française sans riposte contredit la loi cinéma n° 48-1474 du 23 septembre 1948 taxant les billets américains pour financer le CNC."
				},
			]
			requiresUnopenedPieceIds: []
		}
		"TH-02": {
			id:                       "TH-02"
			title:                    "Thèse contrarienne irénique : réconciliation européenne spontanée et libre-échange neutre sans ingérence ni asymétrie américaine"
			authors:                  "Récit institutionnel européen classique et historiographie consensuelle sans archives renseignement"
			status:                   "refuted"
			supportingPieceIds:       ["TRN-001", "TRN-008"]
			refutingPieceIds:         ["TRN-002", "TRN-005", "TRN-006", "TRN-007", "TRN-011", "TRN-012"]
			allegesCauses:            []
			allegesAlliances:         []
			requiresUnopenedPieceIds: []
		}
		"TH-03": {
			id:                       "TH-03"
			title:                    "Hégémonie sollicitée et asymétrique (« Empire by Invitation ») : financements ACUE/Ford et convergence d'élites à doser sur archives comptables"
			authors:                  "Geir Lundestad (1986), Richard J. Aldrich (1997), Pascaline Winand (2001)"
			status:                   "open_hypothesis"
			supportingPieceIds:       ["TRN-002", "TRN-012", "TRN-013", "TRN-014", "TRN-015"]
			refutingPieceIds:         []
			allegesCauses:            []
			allegesAlliances:         []
			requiresUnopenedPieceIds: ["TRN-020", "TRN-021", "TRN-022"]
		}
		"TH-04": {
			id:                       "TH-04"
			title:                    "Thèse contrarienne du seul déterminisme américain sur le libre-échange européen (en omettant l'ordolibéralisme allemand et le compromis de 1957)"
			authors:                  "Lectures attribuant intégralement la concurrence européenne à Washington"
			status:                   "refuted"
			supportingPieceIds:       ["TRN-002", "TRN-005"]
			refutingPieceIds:         ["TRN-008", "TRN-009", "TRN-010"]
			allegesCauses:            []
			allegesAlliances:         []
			requiresUnopenedPieceIds: []
		}
		"TH-05": {
			id:                       "TH-05"
			title:                    "Continuum transatlantique à trois étages (Commercial/Blum-Byrnes/IMG + Public/Smith-Mundt + Clandestin/NSC 10-2/ACUE/CCF) englobant le Dossier 06 Art moderne"
			authors:                  "Hypothèse structurale du dossier"
			status:                   "consensus"
			supportingPieceIds:       ["TRN-002", "TRN-003", "TRN-004", "TRN-005", "TRN-006", "TRN-007", "TRN-008", "TRN-009", "TRN-010", "TRN-011", "TRN-012", "TRN-017", "TRN-019"]
			refutingPieceIds:         []
			allegesCauses:            []
			allegesAlliances:         []
			requiresUnopenedPieceIds: ["TRN-020", "TRN-021", "TRN-022"]
		}
		"TH-06": {
			id:                       "TH-06"
			title:                    "Américanisation institutionnelle et contradiction supranationalité / nations : l'influence du modèle constitutionnel américain sur la CED/CPE (1952–1954) et la critique de la logique supranationale"
			authors:                  "Christophe Réveillard (1995, 1997, 2001, 2002) ; prolongement sociologique d'Antonin Cohen (2005)"
			status:                   "open_hypothesis"
			supportingPieceIds:       ["TRN-012", "TRN-023", "TRN-024", "TRN-025"]
			refutingPieceIds:         ["TRN-008", "TRN-009"]
			allegesCauses:            []
			allegesAlliances:         []
			requiresUnopenedPieceIds: ["TRN-020", "TRN-021"]
		}
	}
}
