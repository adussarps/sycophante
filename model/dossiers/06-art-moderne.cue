package artmoderne

import "sycophante.local/model/schema"

dossier: schema.#DossierModel & {
	slug:     "06-art-moderne"
	title:    "Art moderne : État américain, guerre froide et fabrique de la valeur"
	question: "L'art moderne — et l'hégémonie de l'école américaine après 1945 — est-il une création de l'État américain (financement public, CIA, fiscalité), et par quels mécanismes sociaux et économiques la cherté produit-elle de la valeur ?"

	pieces: {
		// Bloc A — Antériorité européenne, système marchand-critique et New Deal (1870–1943)
		"ART-001": {
			title:          "Marcel Duchamp (anonyme), « The Richard Mutt Case », The Blind Man n° 2 (mai 1917)"
			cote:           "The Blind Man, n° 2, New York, mai 1917, p. 5 (éd. Beatrice Wood, Henri-Pierre Roché, Marcel Duchamp)"
			depot:          "Monoskop / Bowdoin College Museum of Art"
			date:           "1917-05"
			layer:          "trace"
			status:         "lu"
			role:           "doctrine"
			country:        "US"
			excerptCount:   2
			hasLocalMirror: true
			cites:          []
		}
		"ART-002": {
			title:          "Harrison & Cynthia White, Canvases and Careers (1965) et réexamen économétrique de Léa Saint-Raymond (2019)"
			cote:           "H. C. & C. A. White, Canvases and Careers, Wiley, 1965 ; L. Saint-Raymond, Arts, 2019, 8(3), 96"
			depot:          "University of Chicago Press / MDPI Arts (ENS Paris)"
			date:           "1965 / 2019"
			layer:          "interpretation"
			status:         "lu"
			role:           "historiography"
			country:        "FR"
			excerptCount:   2
			hasLocalMirror: true
			cites:          []
		}
		"ART-003": {
			title:          "Federal Art Project (WPA, 1935–1943) — dossier Jackson Pollock (MoMA / Francis V. O'Connor, 1967) et bilan fédéral (McKinzie, 1975)"
			cote:           "Emergency Relief Appropriation Act of 1935 ; F. V. O'Connor, Jackson Pollock, MoMA, 1967 ; R. D. McKinzie, 1975, p. 126"
			depot:          "MoMA Archives / National Archives (WPA-FAP)"
			date:           "1935-08-01 / 1943-06-30"
			layer:          "trace"
			status:         "lu"
			role:           "inventory"
			country:        "US"
			excerptCount:   2
			hasLocalMirror: true
			cites:          []
		}
		"ART-004": {
			title:          "Peggy Guggenheim, Art of This Century — contrat et première exposition personnelle de Jackson Pollock (novembre 1943) et Mural (1943)"
			cote:           "MoMA, Jackson Pollock Chronology (1998) ; National Gallery of Art, Mural (1943), Gift of Peggy Guggenheim, University of Iowa 1959.6"
			depot:          "MoMA / National Gallery of Art (Washington) / National Gallery of Australia"
			date:           "1943-07 / 1943-11"
			layer:          "trace"
			status:         "lu"
			role:           "inventory"
			country:        "US"
			excerptCount:   2
			hasLocalMirror: false
			cites:          []
		}

		// Bloc B — Hostilité officielle du Congrès et guerre froide culturelle (1946–1967)
		"ART-005": {
			title:          "Affaire Advancing American Art — rappel du Département d'État et liquidation comme surplus de guerre (1946–1948)"
			cote:           "U.S. Department of State OICA (1946–1947) ; War Assets Administration surplus auction (1948) ; lettre John Taber à George C. Marshall (1947)"
			depot:          "American Foreign Service Association / Emory University / The New Yorker"
			date:           "1946 / 1948"
			layer:          "trace"
			status:         "lu"
			role:           "press"
			country:        "US"
			excerptCount:   2
			hasLocalMirror: false
			cites:          []
		}
		"ART-006": {
			title:          "George A. Dondero, « Modern Art Shackled to Communism », Congressional Record (16 août 1949)"
			cote:           "Congressional Record, 81st Congress, 1st Session, House of Representatives, Tuesday, August 16, 1949 ; Getty Research Institute"
			depot:          "U.S. Government Printing Office / Getty Research Institute"
			date:           "1949-08-16"
			layer:          "trace"
			status:         "lu"
			role:           "primary_record"
			country:        "US"
			excerptCount:   1
			hasLocalMirror: true
			cites:          []
		}
		"ART-007": {
			title:          "National Security Act (26 juillet 1947) et directives NSC 4-A (17 décembre 1947) & NSC 10/2 (18 juin 1948)"
			cote:           "Public Law 80-253 (26 juillet 1947) ; FRUS 1945–1950, Emergence of the Intelligence Establishment, docs. 257 & 292"
			depot:          "Office of the Historian, U.S. Department of State (FRUS)"
			date:           "1947-07-26 / 1948-06-18"
			layer:          "trace"
			status:         "lu"
			role:           "law"
			country:        "US"
			excerptCount:   2
			hasLocalMirror: true
			cites:          []
		}
		"ART-008": {
			title:          "Congrès pour la liberté de la culture (CCF, Berlin, 26–30 juin 1950) — fondation, réseau et financement via la Farfield Foundation"
			cote:           "International Association for Cultural Freedom Records (1941–1978), ICU.SPCL.IACF ; Titania-Palast, Berlin-Ouest, 26–30 juin 1950"
			depot:          "University of Chicago Library (Special Collections) / FRAME Propaganda Archive"
			date:           "1950-06-26 / 1967-05"
			layer:          "trace"
			status:         "lu"
			role:           "inventory"
			country:        "INT"
			excerptCount:   2
			hasLocalMirror: false
			cites:          ["ART-007"]
		}
		"ART-009": {
			title:          "MoMA International Program (1952) et The New American Painting as Shown in Eight European Countries (1958–1959)"
			cote:           "MoMA Press Release 326152 (26 mai 1959) ; MoMA Catalogue 1990 (1959, 106 p.) ; subvention Rockefeller Brothers Fund (625 000 $, 1952)"
			depot:          "Museum of Modern Art (New York) / Tate Research"
			date:           "1952 / 1959-05-26"
			layer:          "trace"
			status:         "lu"
			role:           "primary_record"
			country:        "US"
			excerptCount:   2
			hasLocalMirror: true
			cites:          ["ART-022"]
		}
		"ART-010": {
			title:          "Thomas W. Braden, « I'm Glad the CIA Is 'Immoral' », The Saturday Evening Post (20 mai 1967)"
			cote:           "The Saturday Evening Post, 20 mai 1967, pp. 10–14 ; cité dans Eva Cockcroft, Artforum, juin 1974"
			depot:          "The Saturday Evening Post (reprints) / Artforum"
			date:           "1967-05-20"
			layer:          "memoire"
			status:         "lu"
			role:           "memoir"
			country:        "US"
			excerptCount:   2
			hasLocalMirror: false
			cites:          ["ART-008", "ART-011"]
		}
		"ART-011": {
			title:          "Rapport du Comité Katzenbach (24 mars 1967) et déclaration du président Lyndon B. Johnson (29 mars 1967)"
			cote:           "FRUS 1917–1972, vol. VII, Public Diplomacy, docs. 144 & 186 ; Weekly Compilation of Presidential Documents, vol. 3, p. 556"
			depot:          "Office of the Historian (FRUS) / The American Presidency Project (UCSB)"
			date:           "1967-03-24 / 1967-03-29"
			layer:          "trace"
			status:         "lu"
			role:           "official_inquiry"
			country:        "US"
			excerptCount:   2
			hasLocalMirror: false
			cites:          []
		}

		// Bloc C — Historiographie de la guerre froide culturelle (1974–2010)
		"ART-012": {
			title:          "Eva Cockcroft, « Abstract Expressionism, Weapon of the Cold War », Artforum (juin 1974)"
			cote:           "Artforum, vol. XII, n° 10, juin 1974, pp. 39–41"
			depot:          "Artforum / OpenBibArt"
			date:           "1974-06"
			layer:          "interpretation"
			status:         "lu"
			role:           "historiography"
			country:        "US"
			excerptCount:   2
			hasLocalMirror: false
			cites:          ["ART-005", "ART-009", "ART-010", "ART-011"]
		}
		"ART-013": {
			title:          "Serge Guilbaut, How New York Stole the Idea of Modern Art (1983)"
			cote:           "University of Chicago Press, 1983 (trad. fr. Comment New York vola l'idée d'art moderne, 1988)"
			depot:          "University of Chicago Press / J-STAGE (bibliographie critique)"
			date:           "1983"
			layer:          "interpretation"
			status:         "lu"
			role:           "historiography"
			country:        "US"
			excerptCount:   1
			hasLocalMirror: true
			cites:          ["ART-003", "ART-004", "ART-005", "ART-012"]
		}
		"ART-014": {
			title:          "Frances Stonor Saunders, « Modern art was CIA 'weapon' » (The Independent, 22 octobre 1995) et entretien avec Donald Jameson"
			cote:           "The Independent, 22 octobre 1995 ; Who Paid the Piper?, Granta Books, 1999"
			depot:          "The Independent / Granta Books"
			date:           "1995-10-22 / 1999"
			layer:          "interpretation"
			status:         "lu"
			role:           "historiography"
			country:        "UK"
			excerptCount:   2
			hasLocalMirror: false
			cites:          ["ART-008", "ART-010", "ART-011", "ART-012"]
		}
		"ART-015": {
			title:          "Contre-argumentation historiographique : Michael Kimmelman (1994) et réponse du MoMA (Jay Levenson, 2010)"
			cote:           "M. Kimmelman, Studies in Modern Art n° 4, MoMA, 1994, pp. 38–55 ; J. Levenson, MoMA Inside/Out, 30 août 2010"
			depot:          "Museum of Modern Art (New York)"
			date:           "1994 / 2010-08-30"
			layer:          "interpretation"
			status:         "lu"
			role:           "historiography"
			country:        "US"
			excerptCount:   1
			hasLocalMirror: false
			cites:          ["ART-005", "ART-009", "ART-012", "ART-013"]
		}

		// Bloc D — Droit fiscal américain & basculement financier (1917–2011)
		"ART-016": {
			title:          "Droit fiscal américain — Revenue Act of 1917 (P.L. 65-50), IRC § 170 (Fair Market Value) et Tax Reform Act of 1969 (§ 170(e)(1)(A))"
			cote:           "P.L. 65-50 (1917) ; CRS Report R46178 ; Fordham Law Review vol. 28 (1959) ; George Mason Law Review (§ 170(e)(1)(A))"
			depot:          "Library of Congress (CRS) / Fordham Law Review / George Mason Law Review"
			date:           "1917 / 1969"
			layer:          "trace"
			status:         "lu"
			role:           "law"
			country:        "US"
			excerptCount:   2
			hasLocalMirror: true
			cites:          []
		}
		"ART-017": {
			title:          "Vente Robert & Ethel Scull chez Sotheby Parke Bernet (New York, 18 octobre 1973) — basculement spéculatif de l'art contemporain"
			cote:           "Sotheby Parke Bernet, New York, 18 octobre 1973 (50 lots, 2,2 M$) ; Village Voice, 25 octobre 1973 ; NYT, 10 avril 2010"
			depot:          "The Village Voice (archives) / The New York Times / Art in America"
			date:           "1973-10-18"
			layer:          "trace"
			status:         "lu"
			role:           "press"
			country:        "US"
			excerptCount:   2
			hasLocalMirror: false
			cites:          []
		}
		"ART-018": {
			title:          "William N. Goetzmann, Luc Renneboog & Christophe Spaenjers, « Art and Money », American Economic Review (mai 2011)"
			cote:           "American Economic Review, vol. 101, n° 3, mai 2011, pp. 222–226 ; NBER Working Paper 15502 (novembre 2009)"
			depot:          "American Economic Association / NBER"
			date:           "2009-11 / 2011-05"
			layer:          "interpretation"
			status:         "lu"
			role:           "historiography"
			country:        "INT"
			excerptCount:   1
			hasLocalMirror: false
			cites:          []
		}

		// Bloc E — Sociologie et micro-économie de la valeur (1977–2007)
		"ART-019": {
			title:          "Pierre Bourdieu, « La production de la croyance : contribution à une économie des biens symboliques », Actes de la recherche en sciences sociales (février 1977)"
			cote:           "Actes de la recherche en sciences sociales, vol. 13, n° 1, février 1977, pp. 3–43 ; repris dans Les Règles de l'art, Seuil, 1992"
			depot:          "Persée / Sign@l (Sciences Po Lyon)"
			date:           "1977-02"
			layer:          "interpretation"
			status:         "lu"
			role:           "historiography"
			country:        "FR"
			excerptCount:   1
			hasLocalMirror: false
			cites:          []
		}
		"ART-020": {
			title:          "Raymonde Moulin, L'Artiste, l'institution et le marché (1992) — couplage marché/musée"
			cote:           "Flammarion, 1992 ; Alain Quemin, Questions de communication, 2020 ; Nathalie Heinich, HAL-04856174"
			depot:          "OpenEdition / HAL Science"
			date:           "1992 / 2020"
			layer:          "interpretation"
			status:         "lu"
			role:           "historiography"
			country:        "FR"
			excerptCount:   1
			hasLocalMirror: false
			cites:          ["ART-019"]
		}
		"ART-021": {
			title:          "Olav Velthuis, « Symbolic meanings of prices » / Talking Prices (2005) — tabou sur la baisse des prix et incertitude radicale"
			cote:           "Olav Velthuis, Theory and Society, 2003, et Talking Prices, Princeton University Press, 2005 ; Lucien Karpik, Gallimard, 2007"
			depot:          "Université d'Amsterdam / Princeton University Press"
			date:           "2003 / 2005"
			layer:          "interpretation"
			status:         "lu"
			role:           "historiography"
			country:        "INT"
			excerptCount:   2
			hasLocalMirror: true
			cites:          ["ART-019", "ART-020"]
		}

		// Bloc F — Plan de tir en salle de lecture (pièces localisées non ouvertes)
		"ART-022": {
			title:          "MoMA Archives — International Council and International Program Records (Subseries I.A ICE-F & Series VI, 1952–1967)"
			cote:           "MoMA Archives, New York, ICIP Series I.A (ICE-F Exhibition Files, 336,4 pieds linéaires, 786 boîtes) & Series VI"
			depot:          "The Museum of Modern Art Archives (New York)"
			date:           "1952 / 1967"
			layer:          "trace"
			status:         "localise"
			role:           "inventory"
			country:        "US"
			excerptCount:   0
			hasLocalMirror: false
			cites:          []
		}
		"ART-023": {
			title:          "Archives du Congress for Cultural Freedom / IACF — dossiers financiers Farfield Foundation (University of Chicago Library, 1950–1967)"
			cote:           "University of Chicago Library, Special Collections, ICU.SPCL.IACF (349 pieds linéaires, 674 boîtes)"
			depot:          "University of Chicago Library (Special Collections)"
			date:           "1950 / 1967"
			layer:          "trace"
			status:         "localise"
			role:           "financial_statement"
			country:        "US"
			excerptCount:   0
			hasLocalMirror: false
			cites:          []
		}
		"ART-024": {
			title:          "IRS Art Advisory Panel (créé en 1968) et statistiques fiscales fédérales sur les dons d'œuvres d'art (IRC § 170, NARA RG 56)"
			cote:           "IRS Art Appraisal Services / Art Advisory Panel (IRM 4.48.2.1–4.48.2.4, depuis 1968) ; NARA RG 56 (Office of Tax Analysis)"
			depot:          "Internal Revenue Service / NARA (College Park) / Center for Art Law"
			date:           "1968 / 2019"
			layer:          "trace"
			status:         "localise"
			role:           "financial_statement"
			country:        "US"
			excerptCount:   0
			hasLocalMirror: false
			cites:          ["ART-016"]
		}
	}

	actors: {
		marcel_duchamp: {
			id:    "marcel_duchamp"
			label: "Marcel Duchamp (avant-garde européenne / New York)"
			kind:  "person"
			camp:  "avant_garde_europe"
			phases: [
				{
					role: {
						"Théoricien du readymade (Fountain / The Blind Man)"
						#source:  "ART-001"
						#locator: "The Blind Man n° 2, p. 5"
					}
					camp:    "avant_garde_europe"
					since:   "1917-04-06"
					expired: "1917-05-31"
				},
				{
					role: {
						"Juré d'Art of This Century recommandant Jackson Pollock à Peggy Guggenheim"
						#source:  "ART-004"
						#locator: "Spring Salon for Young Artists"
					}
					camp:    "avant_garde_europe"
					since:   "1943-05-18"
					expired: "1943-06-26"
				},
			]
		}
		jackson_pollock: {
			id:    "jackson_pollock"
			label: "Jackson Pollock (École de New York)"
			kind:  "person"
			camp:  "ecole_new_york"
			phases: [
				{
					role: {
						"Peintre salarié de la division chevalet du Federal Art Project (WPA)"
						#source:  "ART-003"
						#locator: "O'Connor 1967, année 1935"
					}
					camp:    "ecole_new_york"
					since:   "1935-08-01"
					expired: "1943-06-30"
				},
				{
					role: {
						"Artiste sous contrat mensuel (150 $/mois) chez Peggy Guggenheim, Art of This Century"
						#source:  "ART-004"
						#locator: "Contrat juillet 1943"
					}
					camp:    "ecole_new_york"
					since:   "1943-07-01"
					expired: "1947-05-31"
				},
			]
		}
		wpa_fap: {
			id:    "wpa_fap"
			label: "Federal Art Project (WPA, New Deal)"
			kind:  "state_service"
			camp:  "etat_new_deal"
		}
		peggy_guggenheim: {
			id:    "peggy_guggenheim"
			label: "Peggy Guggenheim (galerie Art of This Century)"
			kind:  "person"
			camp:  "marche_prive_ny"
		}
		us_congress_truman: {
			id:    "us_congress_truman"
			label: "Congrès américain (Taber, Dondero) & administration Truman"
			kind:  "state_service"
			camp:  "etat_officiel_us"
		}
		us_modernist_artists: {
			id:    "us_modernist_artists"
			label: "Artistes modernistes américains (Advancing American Art & École de New York)"
			kind:  "organisation"
			camp:  "ecole_new_york"
		}
		cia_iod: {
			id:    "cia_iod"
			label: "CIA — Office of Policy Coordination / International Organizations Division (IOD)"
			kind:  "state_service"
			camp:  "renseignement_us"
		}
		ccf_farfield: {
			id:    "ccf_farfield"
			label: "Congrès pour la liberté de la culture (CCF) & Farfield Foundation"
			kind:  "organisation"
			camp:  "guerre_froide_culturelle"
		}
		moma_institution: {
			id:    "moma_institution"
			label: "Museum of Modern Art (MoMA) & Programme international / Rockefeller Brothers Fund"
			kind:  "organisation"
			camp:  "philanthropie_moma"
		}
		thomas_braden: {
			id:    "thomas_braden"
			label: "Thomas W. Braden"
			kind:  "person"
			camp:  "passerelle_moma_cia"
			phases: [
				{
					role: {
						"Secrétaire exécutif du Museum of Modern Art (MoMA)"
						#source:  "ART-012"
						#locator: "Cockcroft 1974, p. 40"
					}
					camp:    "philanthropie_moma"
					since:   "1948-04-01"
					expired: "1949-11-30"
				},
				{
					role: {
						"Chef de l'International Organizations Division (IOD) de la CIA"
						#source:  "ART-010"
						#locator: "Saturday Evening Post, 20 mai 1967"
					}
					camp:    "renseignement_us"
					since:   "1951-01-01"
					expired: "1954-12-31"
				},
			]
		}
		porter_mccray: {
			id:    "porter_mccray"
			label: "Porter McCray"
			kind:  "person"
			camp:  "passerelle_moma_cia"
			phases: [
				{
					role: {
						"Responsable de la section expositions du Plan Marshall à Paris"
						#source:  "ART-012"
						#locator: "Cockcroft 1974, p. 40"
					}
					camp:    "etat_officiel_us"
					since:   "1951-01-01"
					expired: "1951-12-31"
				},
				{
					role: {
						"Directeur du Programme international du MoMA (financement Rockefeller Brothers Fund)"
						#source:  "ART-009"
						#locator: "MoMA Press Release 326152"
					}
					camp:    "philanthropie_moma"
					since:   "1952-01-01"
					expired: "1961-12-31"
				},
			]
		}
		us_treasury_irs: {
			id:    "us_treasury_irs"
			label: "Trésor américain, Congrès fiscal (IRC § 170) & IRS Art Advisory Panel"
			kind:  "state_service"
			camp:  "fiscalite_us"
		}
		collectors_donors: {
			id:    "collectors_donors"
			label: "Collectionneurs donateurs américains & grands acheteurs (dont Robert & Ethel Scull)"
			kind:  "organisation"
			camp:  "marche_prive_ny"
		}
		soviet_cultural_bloc: {
			id:    "soviet_cultural_bloc"
			label: "Bloc soviétique & doctrine du réalisme socialiste"
			kind:  "state_service"
			camp:  "urss"
		}
	}

	events: {
		ev_braden_1967: {
			label: "Thomas W. Braden défend le financement clandestin de tournées culturelles dans le Saturday Evening Post."
			start: "1967-05-20"
			end: "1967-05-20"
			certainty: "established"
			actorIds: ["thomas_braden"]
			evidencePieceIds: ["ART-010"]
			reading: {
				title: "Braden défend le financement secret de tournées culturelles"
				date: "20 mai 1967"
				passages: "ART-010": "Does anyone think that congressmen would foster a foreign tour by an artist who has or had had left-wing connections?"
				limit: "Braden justifie ses méthodes après les révélations de 1967. Il ne nomme ici aucun peintre bénéficiaire."
			}
		}
		ev_duchamp_fountain: {
			id:               "ev_duchamp_fountain"
			label:            "Refus de Fountain et publication de « The Richard Mutt Case » dans The Blind Man n° 2"
			start:            "1917-04-06"
			end:              "1917-05-31"
			certainty:        "established"
			evidencePieceIds: ["ART-001"]
			actorIds:         ["marcel_duchamp"]
		}
		ev_revenue_act_1917: {
			id:               "ev_revenue_act_1917"
			label:            "War Income Tax Revenue Act (P.L. 65-50) instaurant la déduction fiscale des dons à la Fair Market Value"
			start:            "1917-10-03"
			end:              "1917-10-03"
			certainty:        "established"
			evidencePieceIds: ["ART-016"]
			actorIds:         ["us_treasury_irs"]
		}
		ev_wpa_fap: {
			id:               "ev_wpa_fap"
			label:            "Federal Art Project (WPA) salariant jusqu'à 5 300 artistes (35 M$), dont Jackson Pollock (7 800 $ sur 8 ans)"
			start:            "1935-08-01"
			end:              "1943-06-30"
			certainty:        "established"
			evidencePieceIds: ["ART-003"]
			actorIds:         ["wpa_fap", "jackson_pollock", "us_modernist_artists"]
		}
		ev_guggenheim_pollock: {
			id:               "ev_guggenheim_pollock"
			label:            "Contrat mensuel (150 $/mois), commande de Mural et première exposition personnelle de Pollock à Art of This Century"
			start:            "1943-07-01"
			end:              "1943-11-27"
			certainty:        "established"
			evidencePieceIds: ["ART-004"]
			actorIds:         ["peggy_guggenheim", "jackson_pollock", "marcel_duchamp"]
		}
		ev_advancing_art_recall: {
			id:               "ev_advancing_art_recall"
			label:            "Rappel d'Advancing American Art par George Marshall sous pression du Congrès et de Truman, puis liquidation en surplus (5 544 $)"
			start:            "1947-06-01"
			end:              "1948-12-31"
			certainty:        "established"
			evidencePieceIds: ["ART-005"]
			actorIds:         ["us_congress_truman", "us_modernist_artists"]
		}
		ev_cia_created: {
			id:               "ev_cia_created"
			label:            "Création juridique de la CIA (National Security Act) et directives secrètes NSC 4-A / NSC 10/2"
			start:            "1947-09-18"
			end:              "1948-06-18"
			certainty:        "established"
			evidencePieceIds: ["ART-007"]
			actorIds:         ["cia_iod"]
		}
		ev_dondero_speech: {
			id:               "ev_dondero_speech"
			label:            "Discours de George Dondero au Congrès : « Modern Art Shackled to Communism »"
			start:            "1949-08-16"
			end:              "1949-08-16"
			certainty:        "established"
			evidencePieceIds: ["ART-006"]
			actorIds:         ["us_congress_truman", "us_modernist_artists"]
		}
		ev_ccf_founded: {
			id:               "ev_ccf_founded"
			label:            "Fondation à Berlin-Ouest du Congrès pour la liberté de la culture (CCF), financé via la Farfield Foundation"
			start:            "1950-06-26"
			end:              "1950-06-30"
			certainty:        "established"
			evidencePieceIds: ["ART-008"]
			actorIds:         ["cia_iod", "ccf_farfield", "soviet_cultural_bloc"]
		}
		ev_moma_intl_program: {
			id:    "ev_moma_intl_program"
			label: "Lancement du Programme international du MoMA (625 000 $ du Rockefeller Brothers Fund) sous la direction de Porter McCray"
			start: {
				"1952-01-01"
				#source:  "ART-009"
				#locator: "MoMA Catalogue 1990, Foreword (1959)"
				#prev: {
					"1953-01-01"
					#source:  "ART-009"
					#locator: "Tate Research essay (date opérationnelle des premières tournées)"
				}
			}
			end:              "1959-09-08"
			certainty:        "established"
			evidencePieceIds: ["ART-009", "ART-012"]
			actorIds:         ["moma_institution", "porter_mccray"]
		}
		ev_new_american_painting: {
			id:               "ev_new_american_painting"
			label:            "Tournée européenne The New American Painting dans 8 pays (81 œuvres de 17 expressionnistes abstraits)"
			start:            "1958-04-19"
			end:              "1959-03-23"
			certainty:        "established"
			evidencePieceIds: ["ART-009"]
			actorIds:         ["moma_institution", "porter_mccray", "us_modernist_artists"]
		}
		ev_katzenbach_ban: {
			id:               "ev_katzenbach_ban"
			label:            "Rapport Katzenbach et directive présidentielle de Lyndon B. Johnson interdisant les financements secrets CIA d'organisations privées"
			start:            "1967-03-24"
			end:              "1967-12-31"
			certainty:        "established"
			evidencePieceIds: ["ART-011"]
			actorIds:         ["cia_iod", "ccf_farfield"]
		}
		ev_tax_reform_1969: {
			id:               "ev_tax_reform_1969"
			label:            "Tax Reform Act de 1969 (IRC § 170(e)(1)(A)) créant l'asymétrie fiscale collectionneur contre artiste"
			start:            "1969-12-30"
			end:              "1969-12-30"
			certainty:        "established"
			evidencePieceIds: ["ART-016"]
			actorIds:         ["us_treasury_irs", "collectors_donors", "us_modernist_artists"]
		}
		ev_scull_auction_1973: {
			id:               "ev_scull_auction_1973"
			label:            "Vente Robert et Ethel Scull chez Sotheby Parke Bernet (50 œuvres contemporaines adjugées 2,2 M$ ; Thaw de Rauschenberg x94)"
			start:            "1973-10-18"
			end:              "1973-10-18"
			certainty:        "established"
			evidencePieceIds: ["ART-017"]
			actorIds:         ["collectors_donors", "us_modernist_artists"]
		}
	}

	documentedRelations: [
		{
			id:        "rel_wpa_finances_pollock"
			kind:      "finances"
			fromActor: "wpa_fap"
			toActor:   "jackson_pollock"
			start:     "1935-08-01"
			end:       "1943-06-30"
			pieceId:   "ART-003"
			note:      "Salariat fédéral WPA-FAP : environ 7 800 $ versés à Jackson Pollock sur huit ans."
		},
		{
			id:        "rel_guggenheim_finances_pollock"
			kind:      "finances"
			fromActor: "peggy_guggenheim"
			toActor:   "jackson_pollock"
			start:     "1943-07-01"
			end:       "1947-05-31"
			pieceId:   "ART-004"
			note:      "Contrat mensuel de 150 $/mois (doublé en 1945) et commande de Mural à Art of This Century."
		},
		{
			id:        "rel_congress_truman_opposes_modernists_1947"
			kind:      "opposes"
			fromActor: "us_congress_truman"
			toActor:   "us_modernist_artists"
			start:     "1947-06-01"
			end:       "1948-12-31"
			pieceId:   "ART-005"
			note:      "Rappel de la tournée Advancing American Art, attaque de Truman et liquidation des 117 toiles comme surplus de guerre (5 544 $)."
		},
		{
			id:        "rel_dondero_opposes_modernists_1949"
			kind:      "opposes"
			fromActor: "us_congress_truman"
			toActor:   "us_modernist_artists"
			start:     "1949-08-16"
			end:       "1949-08-16"
			pieceId:   "ART-006"
			note:      "Discours de George Dondero au Congressional Record dénonçant l'art moderne comme arme communiste."
		},
		{
			id:        "rel_cia_finances_ccf"
			kind:      "finances"
			fromActor: "cia_iod"
			toActor:   "ccf_farfield"
			start:     "1950-06-26"
			end:       "1967-03-29"
			pieceId:   "ART-008"
			note:      "Financement clandestin du Congrès pour la liberté de la culture via la Farfield Foundation (~1 M$/an reconnu en 1967)."
		},
		{
			id:        "rel_cia_opposes_ussr"
			kind:      "opposes"
			fromActor: "cia_iod"
			toActor:   "soviet_cultural_bloc"
			start:     "1947-12-17"
			end:       "1967-03-29"
			pieceId:   "ART-007"
			note:      "Mandat d'opérations psychologiques couvertes contre le bloc soviétique (NSC 4-A et NSC 10/2)."
		},
		{
			id:        "rel_moma_promotes_modernists"
			kind:      "collaborates_with"
			fromActor: "moma_institution"
			toActor:   "us_modernist_artists"
			start:     "1952-01-01"
			end:       "1959-09-08"
			pieceId:   "ART-009"
			note:      "Programme international du MoMA (625 000 $ du Rockefeller Brothers Fund) et tournée européenne The New American Painting."
		},
		{
			id:        "rel_irs_finances_collectors_170"
			kind:      "finances"
			fromActor: "us_treasury_irs"
			toActor:   "collectors_donors"
			start:     "1917-10-03"
			end:       "2025-12-31"
			pieceId:   "ART-016"
			note:      "Dépense fiscale IRC § 170 : déduction des dons d'œuvres aux musées à la Fair Market Value sans imposition de la plus-value."
		},
	]

	claims: {
		"CL-01": {
			id:       "CL-01"
			author:   "Vulgate complotiste virale"
			text:     "La CIA a inventé l'art moderne et l'expressionnisme abstrait comme arme psychologique."
			verdict:  "refute"
			pieceIds: ["ART-001", "ART-004", "ART-007", "ART-014"]
			note:     "Double anachronisme (Duchamp 1917 et Pollock chez Guggenheim en 1943 précèdent la création de la CIA en septembre 1947) et démenti direct de l'ex-officier CIA Donald Jameson (ART-014)."
		}
		"CL-02": {
			id:       "CL-02"
			author:   "Vulgate complotiste virale"
			text:     "L'État américain a soutenu de façon unifiée la promotion de l'art moderne dès 1946–1949."
			verdict:  "refute"
			pieceIds: ["ART-005", "ART-006"]
			note:     "L'État officiel (Congrès, Truman, Marshall) a rappelé et liquidé Advancing American Art en 1947–1948 pour 5 544 $ et attaqué l'art moderne au Congrès en août 1949."
		}
		"CL-03": {
			id:       "CL-03"
			author:   "Thèse contrarienne formaliste"
			text:     "L'essor de l'École de New York relève du seul génie artistique et du libre marché, sans financement public américain."
			verdict:  "refute"
			pieceIds: ["ART-003", "ART-011", "ART-016"]
			note:     "Réfutée par le salariat WPA (35 M$, 5 300 artistes dont Pollock 1935–1943), les fonds secrets reconnus par le comité Katzenbach (1967) et la niche fiscale IRC § 170."
		}
		"CL-04": {
			id:       "CL-04"
			author:   "Eva Cockcroft (1974) & Frances Stonor Saunders (1999)"
			text:     "La CIA a financé secrètement le Congrès pour la liberté de la culture et des passerelles personnelles liaient la CIA au MoMA."
			verdict:  "confirme"
			pieceIds: ["ART-008", "ART-009", "ART-010", "ART-011", "ART-012"]
			note:     "Établi sur pièces officielles (rapport Katzenbach 1967, aveux Braden et Josselson, parcours de Braden et McCray)."
		}
		"CL-05": {
			id:       "CL-05"
			author:   "Lectures maximalistes de Cockcroft & Saunders"
			text:     "La CIA dictait les sélections esthétiques du MoMA et achetait secrètement les toiles pour gonfler les enchères."
			verdict:  "tronque"
			pieceIds: ["ART-009", "ART-014", "ART-015", "ART-022", "ART-023"]
			note:     "Aucune pièce lue n'atteste d'ordres aux conservateurs ni d'achats de marché par la CIA ; les bilans complets MoMA (ART-022) et IACF/CCF (ART-023) restent à ouvrir."
		}
		"CL-06": {
			id:       "CL-06"
			author:   "Analyse juridique fiscale (CRS / Law Reviews)"
			text:     "Le code fiscal américain (IRC § 170) a subventionné l'inflation des cotes et favorisé les collectionneurs face aux artistes dès 1917 et 1969."
			verdict:  "confirme"
			pieceIds: ["ART-016", "ART-024"]
			note:     "Déduction à la Fair Market Value confirmée en 1938, couplée à un taux marginal de 70–91 % dans les années 1950 et à l'asymétrie de 1969 ; coût budgétaire agrégé à extraire de ART-024."
		}
		"CL-07": {
			id:       "CL-07"
			author:   "Vulgate cynique (pur bluff)"
			text:     "Il suffit qu'un objet soit vendu cher pour acquérir durablement de la valeur sur le marché de l'art."
			verdict:  "tronque"
			pieceIds: ["ART-019", "ART-020", "ART-021"]
			note:     "Le prix sert bien de signal en incertitude radicale (Velthuis), mais Bourdieu et Moulin montrent que la valeur durable exige le couplage avec la consécration muséale et critique."
		}
		"CL-08": {
			id:       "CL-08"
			author:   "Olav Velthuis (2005) & Lucien Karpik (2007)"
			text:     "Sur le marché primaire contemporain, les galeries appliquent un tabou sur la baisse des prix pour préserver la croyance sur la qualité."
			verdict:  "confirme"
			pieceIds: ["ART-021"]
			note:     "Établi par enquête ethnographique dans les galeries de New York et Amsterdam : baisser un prix détruit la confiance dans l'œuvre."
		}
		"CL-09": {
			id:       "CL-09"
			author:   "Histoire du marché (vente Scull 1973)"
			text:     "La vente Scull du 18 octobre 1973 marque l'entrée de l'art contemporain vivant dans la spéculation financière, après la fin des fonds CIA."
			verdict:  "confirme"
			pieceIds: ["ART-011", "ART-017"]
			note:     "50 lots adjugés 2,2 M$ (Thaw de Rauschenberg multiplié par 94), six ans après l'interdiction présidentielle de 1967."
		}
		"CL-10": {
			id:       "CL-10"
			author:   "William Goetzmann, Luc Renneboog & Christophe Spaenjers (2011)"
			text:     "La hausse des prix au sommet du marché de l'art est statistiquement tirée par la concentration des revenus du top 0,1 %."
			verdict:  "confirme"
			pieceIds: ["ART-017", "ART-018"]
			note:     "Sur un siècle de données (1908–2005), +1 point de part du top 0,1 % correspond à environ +15 % sur les prix de l'art."
		}
	}

	theses: {
		"TH-01": {
			id:                 "TH-01"
			title:              "Complot CIA maximaliste : la CIA et l'État américain ont créé l'art moderne et imposé Pollock"
			authors:            "Vulgate virale, lectures tronquées de Braden (1967) et Saunders (1995/1999)"
			status:             "refuted"
			supportingPieceIds: ["ART-010"]
			refutingPieceIds:   ["ART-001", "ART-004", "ART-005", "ART-006", "ART-007", "ART-014"]
			allegesCauses: [
				{
					causeEvent:  "ev_cia_created"
					effectEvent: "ev_duchamp_fountain"
					note:        "Anachronisme de 30 ans : la création de la CIA (sept. 1947) ne peut causer la rupture conceptuelle de 1917."
				},
				{
					causeEvent:  "ev_ccf_founded"
					effectEvent: "ev_guggenheim_pollock"
					note:        "Anachronisme de 7 ans : le CCF (juin 1950) ne peut causer le contrat Guggenheim et la première exposition de Pollock (1943)."
				},
			]
			allegesAlliances: [
				{
					actorA: "us_congress_truman"
					actorB: "us_modernist_artists"
					start:  "1946-01-01"
					end:    "1950-12-31"
					note:   "La thèse d'un État américain unifié promouvant l'art moderne contredit l'hostilité documentée du Congrès et de Truman (1947–1949)."
				},
			]
			requiresUnopenedPieceIds: []
		}
		"TH-02": {
			id:                       "TH-02"
			title:                    "Thèse contrarienne formaliste : pur génie artistique et libre marché sans État"
			authors:                  "Critique formaliste classique et défense institutionnelle minimaliste"
			status:                   "refuted"
			supportingPieceIds:       ["ART-004", "ART-015"]
			refutingPieceIds:         ["ART-003", "ART-008", "ART-011", "ART-016"]
			allegesCauses:            []
			allegesAlliances:         []
			requiresUnopenedPieceIds: []
		}
		"TH-03": {
			id:                       "TH-03"
			title:                    "Instrumentalisme de guerre froide : la CIA et les Rockefeller ont piloté le MoMA pour imposer l'abstraction en Europe"
			authors:                  "Eva Cockcroft (1974), Serge Guilbaut (1983), Frances Stonor Saunders (1999)"
			status:                   "open_hypothesis"
			supportingPieceIds:       ["ART-008", "ART-009", "ART-010", "ART-011", "ART-012", "ART-013", "ART-014"]
			refutingPieceIds:         ["ART-015"]
			allegesCauses:            []
			allegesAlliances:         []
			requiresUnopenedPieceIds: ["ART-022", "ART-023"]
		}
		"TH-04": {
			id:                       "TH-04"
			title:                    "Thèse contrarienne du pur bluff social : seul un prix arbitraire suffit à créer durablement la valeur"
			authors:                  "Vulgate cynique anti-art contemporain"
			status:                   "unproven"
			supportingPieceIds:       ["ART-021"]
			refutingPieceIds:         ["ART-019", "ART-020"]
			allegesCauses:            []
			allegesAlliances:         []
			requiresUnopenedPieceIds: []
		}
		"TH-05": {
			id:                       "TH-05"
			title:                    "Capture américaine par triple levier (WPA 1935–1943, diplomatie privée/CIA 1950–1967, niche fiscale IRC § 170) sur une avant-garde née en Europe"
			authors:                  "Hypothèse structurale du dossier"
			status:                   "consensus"
			supportingPieceIds:       ["ART-001", "ART-002", "ART-003", "ART-004", "ART-005", "ART-007", "ART-008", "ART-009", "ART-011", "ART-016"]
			refutingPieceIds:         []
			allegesCauses:            []
			allegesAlliances:         []
			requiresUnopenedPieceIds: ["ART-022", "ART-023", "ART-024"]
		}
		"TH-06": {
			id:                       "TH-06"
			title:                    "Économie des singularités et concentration patrimoniale : prix-signal, tabou sur la baisse, couplage marché/musée et top 0,1 %"
			authors:                  "Veblen, Bourdieu, Moulin, Heinich, Velthuis, Karpik, Goetzmann–Renneboog–Spaenjers"
			status:                   "consensus"
			supportingPieceIds:       ["ART-001", "ART-017", "ART-018", "ART-019", "ART-020", "ART-021"]
			refutingPieceIds:         []
			allegesCauses:            []
			allegesAlliances:         []
			requiresUnopenedPieceIds: []
		}
	}
}
