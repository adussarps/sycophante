package bdf1

import "sycophante.local/model/schema"

dossier: schema.#DossierModel & {
	slug:     "01-banque-de-france-1796-1945"
	title:    "Banque de France · 1796–1945"
	question: "La Banque de France a-t-elle dicté sa loi à l'État, ou l'État l'a-t-il mise sous tutelle — et quel est le pouvoir réel du capital financier derrière les procès-verbaux ?"

	pieces: {
		// Textes normatifs fondateurs (1800–1808) et sources primaires du Pôle 1
		"BF-001": {
			id:             "BF-001"
			title:          "Arrêté des Consuls du 28 nivôse an VIII + Statuts primitifs (24 pluviôse an VIII)"
			cote:           "Législation de la Banque de France, pp. 1–6"
			depot:          "Recueil imprimé / Yale YPFS (article 1986)"
			date:           "18 janvier & 13 février 1800"
			layer:          "trace"
			status:         "confronte"
			role:           "founding_act"
			country:        "FR"
			excerptCount:   2
			hasLocalMirror: true
			cites:          []
		}
		"BF-002": {
			id:             "BF-002"
			title:          "Loi du 24 germinal an XI (14 avril 1803)"
			cote:           "Législation de la Banque de France, pp. 7–11 / Gallica bpt6k9600392j"
			depot:          "Bulletin des lois / BnF Gallica"
			date:           "14 avril 1803"
			layer:          "trace"
			status:         "confronte"
			role:           "law"
			country:        "FR"
			excerptCount:   2
			hasLocalMirror: true
			cites:          []
		}
		"BF-003": {
			id:             "BF-003"
			title:          "Loi du 22 avril 1806 relative à la Banque de France"
			cote:           "Législation de la Banque de France, pp. 13–17 / Gallica bpt6k9600392j"
			depot:          "Bulletin des lois / BnF Gallica"
			date:           "22 avril 1806 (promulguée le 2 mai)"
			layer:          "trace"
			status:         "confronte"
			role:           "law"
			country:        "FR"
			excerptCount:   2
			hasLocalMirror: true
			cites:          []
		}
		"BF-004": {
			id:             "BF-004"
			title:          "Décret impérial du 16 janvier 1808 arrêtant définitivement les statuts"
			cote:           "Législation de la Banque de France, pp. 18–25 / Légifrance JORFTEXT000000882271"
			depot:          "Bulletin des lois / Légifrance"
			date:           "16 janvier 1808"
			layer:          "trace"
			status:         "confronte"
			role:           "law"
			country:        "FR"
			excerptCount:   1
			hasLocalMirror: true
			cites:          []
		}
		"BF-005": {
			id:             "BF-005"
			title:          "Assemblées générales des actionnaires : comptes rendus annuels (1800–1945)"
			cote:           "BnF / Gallica ark:/12148/cb327033321/date"
			depot:          "Bibliothèque nationale de France (Gallica)"
			date:           "1800–1945 (133 années numérisées)"
			layer:          "trace"
			status:         "localise"
			role:           "financial_statement"
			country:        "FR"
			excerptCount:   0
			hasLocalMirror: false
			cites:          []
		}
		"BF-008": {
			id:             "BF-008"
			title:          "Mollien, Mémoires d'un ministre du Trésor public (1780–1815)"
			cote:           "Éd. Ch. Gomel, 1898, t. 1 / Gallica bpt6k39650z"
			depot:          "BnF Gallica"
			date:           "1898"
			layer:          "trace"
			status:         "localise"
			role:           "memoir"
			country:        "FR"
			excerptCount:   0
			hasLocalMirror: false
			cites:          []
		}
		"BF-010": {
			id:             "BF-010"
			title:          "Gabriel Ramon, Histoire de la Banque de France d'après les sources originales"
			cote:           "Paris, Grasset, 1929, 503 p. / Gallica bpt6k10021998"
			depot:          "BnF Gallica"
			date:           "1929"
			layer:          "memoire"
			status:         "localise"
			role:           "historiography"
			country:        "FR"
			excerptCount:   0
			hasLocalMirror: false
			cites: ["BF-001", "BF-002", "BF-003", "BF-004", "BF-005"]
		}
		"BF-011": {
			id:             "BF-011"
			title:          "Émile Moreau, Souvenirs d'un gouverneur de la Banque de France (1926–1928)"
			cote:           "Paris, M.-Th. Génin, 1954, 624 p. / Gallica bpt6k922465"
			depot:          "BnF Gallica"
			date:           "1954 (événements 1926–1928)"
			layer:          "trace"
			status:         "localise"
			role:           "memoir"
			country:        "FR"
			excerptCount:   0
			hasLocalMirror: false
			cites:          []
		}
		"BF-015": {
			id:             "BF-015"
			title:          "Discours de François Villeroy de Galhau — Colloque « Une masse de granit »"
			cote:           "Colloque_historique_FR.pdf (8 pages)"
			depot:          "Banque de France (PDF officiel)"
			date:           "20 mars 2025"
			layer:          "memoire"
			status:         "confronte"
			role:           "primary_record"
			country:        "FR"
			excerptCount:   1
			hasLocalMirror: true
			cites: ["BF-001", "BF-003", "BF-016"]
		}
		"BF-016": {
			id:             "BF-016"
			title:          "Discours d'installation du premier gouverneur Emmanuel Crétet"
			cote:           "Yale YPFS article=1994"
			depot:          "Yale Program on Financial Stability"
			date:           "13 mai 1806"
			layer:          "memoire"
			status:         "confronte"
			role:           "primary_record"
			country:        "FR"
			excerptCount:   1
			hasLocalMirror: false
			cites: ["BF-003"]
		}
		"BF-017": {
			id:             "BF-017"
			title:          "Procès-verbal du Conseil général — séances des 21 et 24 septembre 1805"
			cote:           "1069201116 AR 2, Registre 3, f° 276–279 (PVCG18050924.pdf)"
			depot:          "Archives historiques de la Banque de France (en ligne)"
			date:           "21–24 septembre 1805"
			layer:          "trace"
			status:         "confronte"
			role:           "minutes"
			country:        "FR"
			excerptCount:   3
			hasLocalMirror: false
			cites:          []
		}
		"BF-018": {
			id:             "BF-018"
			title:          "Procès-verbaux du Conseil général — séances des 25 et 29 janvier 1806"
			cote:           "1069201116 AR 2, Registre 4, f° 16–20 (PVCG18060125.pdf & PVCG18060129.pdf)"
			depot:          "Archives historiques de la Banque de France (en ligne)"
			date:           "25 & 29 janvier 1806"
			layer:          "trace"
			status:         "lu"
			role:           "minutes"
			country:        "FR"
			excerptCount:   1
			hasLocalMirror: false
			cites: ["BF-017"]
		}
		"BF-019": {
			id:             "BF-019"
			title:          "Compte rendu du gouverneur Jaubert à l'Assemblée générale du 19 janvier 1809"
			cote:           "Recueil Goldsmith, t. III, pp. 536–545 (e-rara 9243022.pdf)"
			depot:          "ETH-Bibliothek e-rara (reproduit du Moniteur)"
			date:           "19 janvier 1809 (exercices 2e sem. 1807 et 1808)"
			layer:          "trace"
			status:         "confronte"
			role:           "financial_statement"
			country:        "FR"
			excerptCount:   1
			hasLocalMirror: false
			cites:          []
		}
		"BF-020": {
			id:             "BF-020"
			title:          "Alphonse Courtois, Histoire des banques en France (2e éd., Annexes L et M)"
			cote:           "pp. 336 et 344–345 (planches scannées lues visuellement)"
			depot:          "Internet Archive (histoiredesbanqu00couruoft)"
			date:           "1881"
			layer:          "interpretation"
			status:         "lu"
			role:           "historiography"
			country:        "FR"
			excerptCount:   1
			hasLocalMirror: true
			cites: ["BF-005"]
		}
		"BF-021": {
			id:             "BF-021"
			title:          "Situations générales quotidiennes de la Banque de France"
			cote:           "1245200215 AR 4 à 469 (et 1245201211 AR 29–30)"
			depot:          "Archives historiques de la Banque de France (SPAHI, 9 rue Driant)"
			date:           "1800 et suiv."
			layer:          "trace"
			status:         "localise"
			role:           "financial_statement"
			country:        "FR"
			excerptCount:   0
			hasLocalMirror: false
			cites:          []
		}
		"BF-022": {
			id:             "BF-022"
			title:          "Henri Guillemin, Napoléon tel quel (chap. V, VI & VIII — lu intégralement)"
			cote:           "Éditions de Trévise, 1969, pp. 86–93, 108–109 et 142–144"
			depot:          "Édition imprimée 1969 (lue directement)"
			date:           "1969"
			layer:          "interpretation"
			status:         "confronte"
			role:           "historiography"
			country:        "FR"
			excerptCount:   1
			hasLocalMirror: false
			cites: ["BF-001", "BF-003", "BF-008", "BF-030"]
		}
		"BF-023": {
			id:             "BF-023"
			title:          "Annie Lacroix-Riz, « Léon Blum haïssait-il la finance ? » (39 p., 235 notes) & Cause commune"
			cote:           "historiographie.info/partie2finance.pdf (69 notes BdF extraites) ; Cause commune, 28 févr. 2018"
			depot:          "Site officiel de l'auteure / Revue Cause commune"
			date:           "2012–2018"
			layer:          "interpretation"
			status:         "confronte"
			role:           "historiography"
			country:        "FR"
			excerptCount:   1
			hasLocalMirror: true
			cites: ["BF-001", "P2-001", "P2-002", "P2-003"]
		}
		"BF-024": {
			id:             "BF-024"
			title:          "Gabriel Ramon — Law, la Caisse d'Escompte (1776–1793) et les premières banqueroutes"
			cote:           "Histoire de la Banque de France, Grasset, 1929, f36 (chap. I) / Gallica bpt6k10021998"
			depot:          "BnF Gallica"
			date:           "1929 (couvrant 1716–1800)"
			layer:          "interpretation"
			status:         "lu"
			role:           "historiography"
			country:        "FR"
			excerptCount:   1
			hasLocalMirror: false
			cites:          []
		}
		"BF-025": {
			id:             "BF-025"
			title:          "L'hyperinflation des assignats (1789–1796) — chiffres des émissions (Ramel) et dépréciation"
			cote:           "L. Salefranque, Journal de la Société statistique de Paris, t. 39 (1898), pp. 97–100 (Numdam)"
			depot:          "Numdam (Société statistique de Paris, d'après Ramel & tableaux an V)"
			date:           "1789–1796 (publié 1898)"
			layer:          "interpretation"
			status:         "lu"
			role:           "historiography"
			country:        "FR"
			excerptCount:   1
			hasLocalMirror: true
			cites:          []
		}
		"BF-026": {
			id:             "BF-026"
			title:          "Débats du Moniteur (avril 1803 & avril 1806) · Hôtel Massiac & liens coloniaux des fondateurs"
			cote:           "Gazette nationale ou Le Moniteur universel (1803 IA gazettenationale18031panc ; 1806 BSB bsb10487383) + analyse 10"
			depot:          "Internet Archive / BSB Munich / Travaux Flamein, Bergeron, Szramkiewicz"
			date:           "Avril 1803 & Avril 1806 (et 1785–1811)"
			layer:          "trace"
			status:         "confronte"
			role:           "press"
			country:        "FR"
			excerptCount:   1
			hasLocalMirror: false
			cites: ["BF-002", "BF-003"]
		}
		"BF-027": {
			id:             "BF-027"
			title:          "Contre-champ : La Banque d'Angleterre en guerre (Bank Restriction Act 1797–1821 & Bullion Report 1810)"
			cote:           "37 Geo. 3 c. 45 (3 mai 1797) · Bullion Report (8 juin 1810) · Grands livres BoE 1696–2019"
			depot:          "Bank of England Archives / Parliamentary Papers (analyse 12)"
			date:           "1797–1821"
			layer:          "trace"
			status:         "lu"
			role:           "official_inquiry"
			country:        "UK"
			excerptCount:   1
			hasLocalMirror: false
			cites:          []
		}
		"BF-028": {
			id:             "BF-028"
			title:          "Vincent Gobin (HAL 2025) — Les admissions à l'escompte (1800–1803) & note Mollien (AN AF/IV/1070)"
			cote:           "V. Gobin, hal-05148792 & hal-05148835 (juil. 2025) · citant AN AF/IV/1070 (Mollien, 14 janv. 1803, p. 19) & PVCG 1800–1803"
			depot:          "HAL (libre accès) / Archives nationales AF/IV/1070 / SPAHI"
			date:           "1800–1803 (publié 2025)"
			layer:          "interpretation"
			status:         "lu"
			role:           "historiography"
			country:        "FR"
			excerptCount:   1
			hasLocalMirror: true
			cites: ["BF-001", "BF-002"]
		}
		"BF-029": {
			id:             "BF-029"
			title:          "Registre d'émargements des dividendes (2e semestre 1808) — Actionnaires & part de Napoléon"
			cote:           "Archives de la Banque de France, registre d'émargements 2e sem. 1808 (cité par L. Bergeron 1978 & A. Plessis 2000)"
			depot:          "SPAHI — Banque de France (non encore ouvert en salle)"
			date:           "2e semestre 1808"
			layer:          "interpretation"
			status:         "localise"
			role:           "member_register"
			country:        "FR"
			excerptCount:   0
			hasLocalMirror: false
			cites:          []
		}
		"BF-030": {
			id:             "BF-030"
			title:          "Comptes rendus annuels 1800–1813 (Le Moniteur universel & Recueil Goldsmith — Chantier 6)"
			cote:           "Gazette nationale ou Le Moniteur universel (1800–1814, Internet Archive) & L. Goldsmith (e-rara) — 10/16 exercices contrôlés"
			depot:          "Internet Archive / ETH-Bibliothek Zürich (e-rara.ch)"
			date:           "1800–1814 (AG oct. 1800 à janv. 1814)"
			layer:          "trace"
			status:         "lu"
			role:           "financial_statement"
			country:        "FR"
			excerptCount:   1
			hasLocalMirror: false
			cites:          []
		}
		"BF-031": {
			id:             "BF-031"
			title:          "Le siècle central (1815–1914) : 1848, 1857, Commune de 1871, 1897 & richesse des participants"
			cote:           "DFIH (1815–1913) · Fournier de Flaix (JSFS 1880) · Neymarck (JSFS 1893–1920) · Bouvier (Annales 1988) · Plessis (1982, 1985) — analyse 17"
			depot:          "Numdam / Persée / DFIH / Législation BdF"
			date:           "1815–1914"
			layer:          "trace"
			status:         "lu"
			role:           "financial_statement"
			country:        "FR"
			excerptCount:   1
			hasLocalMirror: false
			cites:          []
		}

		// Rapports de police (1800 & 1805–1806)
		"POL-001": {
			id:             "POL-001"
			title:          "Rapports quotidiens de police sur Paris — Consulat (janvier–février 1800)"
			cote:           "AN F/7 (et BB/3 91), éd. A. Aulard, Paris sous le Consulat, t. 1, pp. 98, 108, 114, 168"
			depot:          "Archives nationales / Internet Archive (parissousleconsu01aulauoft)"
			date:           "Novembre 1799 – Mars 1800"
			layer:          "trace"
			status:         "lu"
			role:           "police_report"
			country:        "FR"
			excerptCount:   2
			hasLocalMirror: false
			cites:          []
		}
		"POL-002": {
			id:             "POL-002"
			title:          "Bulletins quotidiens secrets de Fouché à l'Empereur (juil. 1805 – déc. 1806)"
			cote:           "AN AF/IV & F/7, éd. E. d'Hauterive, La Police secrète du Premier Empire, t. 2 (276 occurrences « banque »)"
			depot:          "Archives nationales / Internet Archive (lapolicesecrte02hautuoft)"
			date:           "Juillet 1805 – Décembre 1806"
			layer:          "trace"
			status:         "confronte"
			role:           "police_report"
			country:        "FR"
			excerptCount:   3
			hasLocalMirror: true
			cites:          []
		}

		// Capital, prosopographie et archives privées / étrangères
		"CAP-001": {
			id:             "CAP-001"
			title:          "Dossier prosopographique & cotes notariales (Perregaux, Périer, Hottinguer, Delessert, Récamier, Desprez)"
			cote:           "MC/ET/X/882 (Perregaux) · AP DQ7/5616 (Hottinguer) · AP D11U3 33 (Récamier) · BM Grenoble R 90564 (Périer)"
			depot:          "Minutier central (AN) / Archives de Paris / Szramkiewicz (1974), Bergeron (1978), Stokle (2020)"
			date:           "1793–1847"
			layer:          "interpretation"
			status:         "localise"
			role:           "historiography"
			country:        "FR"
			excerptCount:   1
			hasLocalMirror: false
			cites: ["BF-001"]
		}
		"ARC-001": {
			id:             "ARC-001"
			title:          "Cartographie des 24 fonds privés, politiques et étrangers (hors-PV)"
			cote:           "ANMT 57 AQ (Mallet) · 164 AQ (Ouvrard) · AN 61 AQ (Greffulhe) · 132 AP (Mollien) · BL Add MS 45691 · BPUN MS 1192 · Baring NP/1/A3 · Amsterdam 735"
			depot:          "ANMT / AN / British Library / Baring Archive / Stadsarchief Amsterdam / BPUN Neuchâtel"
			date:           "1714–1936"
			layer:          "trace"
			status:         "localise"
			role:           "inventory"
			country:        "INT"
			excerptCount:   1
			hasLocalMirror: false
			cites:          []
		}
		"ARC-002": {
			id:             "ARC-002"
			title:          "Formation du monopole par la force : fermeture du 27 déc. 1802 & rapports de police (AN F/7/3831)"
			cote:           "AN AF/IV/1070 · AN F/7/3831 & F/7/3703 · ABF 1069200401/233 · Loi du 14 avril 1803 art. 30–31"
			depot:          "Archives nationales / SPAHI (synthèse Bergeron 1978, Jacoud 1996, Rouanet 2019)"
			date:           "1797–1803 (et pétition 1814)"
			layer:          "interpretation"
			status:         "localise"
			role:           "historiography"
			country:        "FR"
			excerptCount:   1
			hasLocalMirror: true
			cites: ["BF-002"]
		}
		"ARC-003": {
			id:             "ARC-003"
			title:          "Archives étrangères — Axe Londres & Amsterdam (1796–1815) : Administratiekantoor 1804, Baring NP/1/B8 & Bank of England"
			cote:           "Stadsarchief Amsterdam Toegang 735 (Hope & Co.) · Baring Archive NP/1/B8, B19–20, A19/05 · BoE G4/31–32 · Hansard mai 1811 — analyse 18"
			depot:          "Stadsarchief Amsterdam / The Baring Archive / Bank of England / BL / TNA"
			date:           "1803–1817"
			layer:          "trace"
			status:         "lu"
			role:           "inventory"
			country:        "INT"
			excerptCount:   1
			hasLocalMirror: false
			cites: ["ARC-001", "BF-029"]
		}
		"ARC-004": {
			id:             "ARC-004"
			title:          "Archives étrangères — Axe Espagne & Suisse (1785–1818) : 6 mémoires Banco de San Carlos, BPUN MS 1192 & StAZH Z 1256"
			cote:           "Banco de España repositorio.bde.es (17624, 20251–20255) · AHN Estado leg. 3446/1 · BPUN MS 1192 (327 lettres) · StAZH Z 1256 (Hottinger) — analyse 19"
			depot:          "Archivo Histórico del Banco de España / AHN Madrid / BPUN Neuchâtel / StAZH Zurich"
			date:           "1769–1818"
			layer:          "trace"
			status:         "lu"
			role:           "court_file"
			country:        "INT"
			excerptCount:   1
			hasLocalMirror: false
			cites:          []
		}

		// Pôle 2 (1911–1936) : crises d'avril 1925, mai 1935, mai–août 1936 & finance internationale
		"P2-001": {
			id:             "P2-001"
			title:          "Procès-verbaux du Conseil général — Crise d'avril 1925 (chute d'Herriot)"
			cote:           "1069201116 AR 57, Registre 113, f° 208, 217–224 (PVCG19250402 / 0407 / 0408.pdf)"
			depot:          "Archives historiques de la Banque de France (en ligne)"
			date:           "2, 7 & 8 avril 1925"
			layer:          "trace"
			status:         "confronte"
			role:           "minutes"
			country:        "FR"
			excerptCount:   1
			hasLocalMirror: false
			cites:          []
		}
		"P2-002": {
			id:             "P2-002"
			title:          "Procès-verbaux du Conseil général — Crise de mai–août 1936 (Front populaire)"
			cote:           "1069201116 AR 64 (Reg. 126) & AR 65 (Reg. 127) : PVCG 14 mai – 18 août 1936"
			depot:          "Archives historiques de la Banque de France (en ligne)"
			date:           "14 mai – 18 août 1936"
			layer:          "trace"
			status:         "confronte"
			role:           "minutes"
			country:        "FR"
			excerptCount:   2
			hasLocalMirror: false
			cites:          []
		}
		"P2-003": {
			id:             "P2-003"
			title:          "Loi du 24 juillet 1936 & Décret du 13 août 1936 (réforme du Front populaire)"
			cote:           "Législation de la Banque de France, pp. 207–213"
			depot:          "Recueil officiel imprimé (lu intégralement)"
			date:           "24 juillet & 13 août 1936"
			layer:          "trace"
			status:         "confronte"
			role:           "law"
			country:        "FR"
			excerptCount:   1
			hasLocalMirror: true
			cites:          []
		}
		"P2-005": {
			id:             "P2-005"
			title:          "Séries statistiques officielles 1924–1936 (Webstat Banque de France & FRASER Tables 165 / 173)"
			cote:           "Webstat BdF (Taux d'escompte) · Federal Reserve Banking and Monetary Statistics 1914–1941 (pp. 641–643) · DFIH"
			depot:          "Banque de France / FRASER (St. Louis Fed) / DFIH"
			date:           "1924–1936 (publié 1943)"
			layer:          "trace"
			status:         "lu"
			role:           "financial_statement"
			country:        "FR"
			excerptCount:   1
			hasLocalMirror: true
			cites:          []
		}
		"P2-006": {
			id:             "P2-006"
			title:          "Finance internationale (1924–1936) : Emprunt Morgan, Pompe à or (7 % → 27 %), BRI Bâle (1930) & Accord tripartite (1936)"
			cote:           "FRASER (Federal Reserve Bulletin 1924, 1932, 1936) · FRUS 1936 · Statuts BRI 1930 · Hansard 11 juil. 1939 · analyse 15"
			depot:          "FRASER / Avalon Project / BIS Archives / Bank of England War History"
			date:           "1924–1939"
			layer:          "trace"
			status:         "lu"
			role:           "primary_record"
			country:        "INT"
			excerptCount:   1
			hasLocalMirror: false
			cites: ["P2-005"]
		}
		"P2-007": {
			id:             "P2-007"
			title:          "Matrice 1911–1924 : Conventions secrètes (11 nov. 1911), loi du 5 août 1914 & Convention François-Marsal (1920)"
			cote:           "JO Sénat 4 août 1914, 22 avr. & 30–31 déc. 1920 · FRASER BMS Tables 165 & 173 · JSFS 1921 (p. 173) · SGF prix de gros"
			depot:          "Sénat / FRASER / Numdam (analyse 14)"
			date:           "1911–1924"
			layer:          "trace"
			status:         "lu"
			role:           "law"
			country:        "FR"
			excerptCount:   1
			hasLocalMirror: false
			cites:          []
		}
	}

	actors: {
		bonaparte_etat: {
			id:    "bonaparte_etat"
			label: "Napoléon Bonaparte & l'État consulaire / impérial"
			kind:  "state_service"
			camp:  "État (Consulat & Premier Empire)"
			phases: [
				{
					role: {
						"Premier Consul puis Empereur partenaire financier des régents (apports Caisse d'Amortissement, monopole 1803)"
						#source:  "BF-001"
						#locator: "arrêté du 28 nivôse an VIII"
					}
					camp:    "État (Consulat & début Empire)"
					since:   "1800-01-18"
					expired: "1805-11-30"
				},
				{
					role: {
						"Tuteur impérial imposant le gouverneur à veto absolu et captant les avances de guerre"
						#source:  "BF-003"
						#locator: "loi du 22 avril 1806, art. 10 & 19"
					}
					camp:    "État (Premier Empire — tutelle exécutive)"
					since:   "1806-04-22"
					expired: "1814-04-14"
				},
			]
		}
		banque_de_france: {
			id:    "banque_de_france"
			label: "Banque de France (Gouverneur, Conseil général & institution d'émission)"
			kind:  "organisation"
			camp:  "Banque centrale / Émission"
			phases: [
				{
					role: {
						"Société privée par actions fondée par contrat enregistré au Tribunal de commerce (0 représentant de l'État)"
						#source:  "BF-001"
						#locator: "statuts primitifs, 24 pluviôse an VIII"
						#prev: {
							"Banque d'État créée par Bonaparte le 18 janvier 1800 (mémoire officielle)"
							#source:  "BF-015"
							#locator: "discours « Une masse de granit », 20 mars 2025"
						}
					}
					camp:    "Banque privée d'escompte & d'émission"
					since:   "1800-02-13"
					expired: "1806-04-21"
				},
				{
					role: {
						"Institut d'émission sous tutelle d'un Gouverneur nommé par l'État face au Conseil de régence"
						#source:  "BF-003"
						#locator: "loi du 22 avril 1806, art. 9, 10, 19 & 21"
					}
					camp:    "Banque centrale / Tutelle exécutive & Régence"
					since:   "1806-04-22"
					expired: "1936-07-23"
				},
				{
					role: {
						"Conseil général réformé mettant fin au monopole des 200 actionnaires et excluant les banquiers"
						#source:  "P2-003"
						#locator: "loi du 24 juillet 1936 & décret du 13 août 1936"
					}
					camp:    "Banque centrale / Réforme Front populaire"
					since:   "1936-07-24"
					expired: "1945-12-01"
				},
			]
		}
		regents_haute_banque: {
			id:    "regents_haute_banque"
			label: "Conseil de régence & Haute banque (« 200 familles » : Mallet, Delessert, Hottinguer, Rothschild, Wendel)"
			kind:  "organisation"
			camp:  "Haute banque privée / Régence"
			phases: [
				{
					role: {
						"Direction 100 % privée du Conseil de régence et du Comité central élu"
						#source:  "BF-001"
						#locator: "statuts primitifs, 13 février 1800"
					}
					camp:    "Haute banque privée / Régence"
					since:   "1800-02-13"
					expired: "1806-04-21"
				},
				{
					role: {
						"Contre-pouvoir monétaire en conflit avec le Cartel des gauches puis le Front populaire"
						#source:  "P2-001"
						#locator: "PVCG 2, 7 & 8 avril 1925 (Reg. 113)"
					}
					camp:    "Haute banque privée / Régence"
					since:   "1924-03-01"
					expired: "1936-07-23"
				},
			]
		}
		perregaux: {
			id:    "perregaux"
			label: "Jean-Frédéric Perregaux (1er président du Comité central de la Banque de France)"
			kind:  "person"
			camp:  "Haute banque privée / Régence"
		}
		ouvrard_negociants: {
			id:    "ouvrard_negociants"
			label: "Gabriel-Julien Ouvrard & Compagnie des Négociants réunis (Desprez, Vanlerberghe)"
			kind:  "organisation"
			camp:  "Munitionnaires & spéculateurs"
			phases: [
				{
					role: {
						"Munitionnaires en crise de liquidité, saisis par ordre impérial"
						#source:  "POL-002"
						#locator: "bulletins secrets de Fouché (juil. 1805 – avr. 1806)"
					}
					camp:    "Munitionnaires & spéculateurs"
					since:   "1804-01-01"
					expired: "1806-04-06"
				},
			]
		}
		fouche_police: {
			id:    "fouche_police"
			label: "Joseph Fouché & Ministère de la Police générale"
			kind:  "state_service"
			camp:  "État (Police impériale)"
		}
		commune_paris: {
			id:    "commune_paris"
			label: "Commune de Paris (mars–mai 1871)"
			kind:  "organisation"
			camp:  "Insurrection parisienne (1871)"
		}
		cartel_gauches: {
			id:    "cartel_gauches"
			label: "Cartel des gauches & cabinet Édouard Herriot (1924–1925)"
			kind:  "state_service"
			camp:  "Gouvernement républicain (Cartel des gauches)"
		}
		poincare: {
			id:    "poincare"
			label: "Raymond Poincaré (président du Conseil & ministre des Finances, 1924 / 1926–1929)"
			kind:  "person"
			camp:  "Gouvernement républicain (Union nationale)"
		}
		front_populaire_blum: {
			id:    "front_populaire_blum"
			label: "Gouvernement du Front populaire (Léon Blum & Vincent Auriol, 1936)"
			kind:  "state_service"
			camp:  "Gouvernement républicain (Front populaire)"
			phases: [
				{
					role: {
						"Gouvernement réformant les statuts de la Banque de France (fin des « 200 familles »)"
						#source:  "P2-003"
						#locator: "loi du 24 juillet 1936 & décret du 13 août 1936"
					}
					camp:    "Gouvernement républicain (Front populaire)"
					since:   "1936-05-22"
					expired: "1937-06-21"
				},
			]
		}
		morgan_wall_street: {
			id:    "morgan_wall_street"
			label: "J.P. Morgan & Co. (Wall Street)"
			kind:  "organisation"
			camp:  "Finance internationale (États-Unis)"
		}
		montagu_norman_boe: {
			id:    "montagu_norman_boe"
			label: "Montagu Norman & Bank of England"
			kind:  "state_service"
			camp:  "Banques centrales étrangères (Royaume-Uni)"
		}
		gouvernement_vichy: {
			id:    "gouvernement_vichy"
			label: "Régime de Vichy (État français, 1940–1944)"
			kind:  "state_service"
			camp:  "État français (Vichy)"
		}
	}

	events: {
		ev_caisse_comptes_courants: {
			id:               "ev_caisse_comptes_courants"
			label:            "Fondation de la Caisse des comptes courants (société privée de 5 M F, matrice directe absorbée en février 1800)"
			start:            "1796-06-29"
			end:              "1796-06-29"
			certainty:        "established"
			evidencePieceIds: ["CAP-001", "BF-001"]
			actorIds: ["perregaux", "regents_haute_banque"]
		}
		ev_arrete_1800: {
			id:               "ev_arrete_1800"
			label:            "Arrêté des Consuls du 28 nivôse an VIII versant les cautionnements de la Caisse d'Amortissement à la Banque (sans la créer)"
			start:            "1800-01-18"
			end:              "1800-01-18"
			certainty:        "established"
			evidencePieceIds: ["BF-001", "POL-001"]
			actorIds: ["bonaparte_etat", "banque_de_france", "perregaux"]
		}
		ev_statuts_1800: {
			id:    "ev_statuts_1800"
			label: "Signature des Statuts primitifs (24 pluviôse an VIII) : contrat privé enregistré au Tribunal de commerce, 0 représentant de l'État"
			start: {
				"1800-02-13"
				#source:  "BF-001"
				#locator: "statuts primitifs, art. 26"
				#prev: {
					"1800-01-18"
					#source:  "BF-015"
					#locator: "mémoire officielle (arrêté du 28 nivôse)"
				}
			}
			end:              "1800-02-13"
			certainty:        "established"
			evidencePieceIds: ["BF-001", "POL-001"]
			actorIds: ["banque_de_france", "regents_haute_banque", "perregaux"]
		}
		ev_fermeture_caisse_escompte: {
			id:               "ev_fermeture_caisse_escompte"
			label:            "Fermeture militaire de la Caisse d'escompte du commerce concurrente avant le monopole de 1803"
			start:            "1802-12-27"
			end:              "1802-12-27"
			certainty:        "established"
			evidencePieceIds: ["ARC-002"]
			actorIds: ["bonaparte_etat", "banque_de_france"]
		}
		ev_loi_1803: {
			id:               "ev_loi_1803"
			label:            "Loi du 24 germinal an XI : monopole d'émission à Paris (15 ans), liquidation des concurrents (art. 30), dividende plafonné à 6 % et réserves en rentes 5 % (art. 8–9)"
			start:            "1803-04-14"
			end:              "1803-04-14"
			certainty:        "established"
			evidencePieceIds: ["BF-002", "BF-026", "ARC-002"]
			actorIds: ["bonaparte_etat", "banque_de_france", "regents_haute_banque"]
		}
		ev_crise_1805: {
			id:               "ev_crise_1805"
			label:            "Crise des Négociants réunis (Ouvrard/Desprez) avant Austerlitz : encaisse effondrée à ~1,2 M F (23 sept.), rationnement (24 sept.), arrestation de 2 commissionnaires de Perregaux (28 sept.), faillite Récamier (12 nov.)"
			start:            "1805-09-21"
			end:              "1805-11-30"
			certainty:        "established"
			evidencePieceIds: ["BF-017", "POL-002", "BF-020"]
			actorIds: ["banque_de_france", "ouvrard_negociants", "perregaux", "fouche_police", "bonaparte_etat"]
		}
		ev_loi_1806: {
			id:    "ev_loi_1806"
			label: "Loi du 22 avril 1806 : capture exécutive impériale (Gouverneur assermenté à veto absolu art. 19, 3 receveurs généraux régents art. 9, Conseil d'État sans recours art. 21)"
			start: {
				"1806-04-22"
				#source:  "BF-003"
				#locator: "loi du 22 avril 1806, art. 10 & 19"
				#prev: {
					"1800-01-18"
					#source:  "BF-015"
					#locator: "mémoire officielle (« toujours un Gouverneur sur 225 ans »)"
				}
			}
			end:              "1806-04-22"
			certainty:        "established"
			evidencePieceIds: ["BF-003", "BF-016", "BF-026", "POL-002"]
			actorIds: ["bonaparte_etat", "banque_de_france", "regents_haute_banque"]
		}
		ev_decret_1808: {
			id:               "ev_decret_1808"
			label:            "Décret impérial du 16 janvier 1808 arrêtant les statuts fondamentaux (avances sur effets publics art. 16, majorats art. 5–7, plancher de dividende 6 % art. 21)"
			start:            "1808-01-16"
			end:              "1808-01-16"
			certainty:        "established"
			evidencePieceIds: ["BF-004", "BF-019"]
			actorIds: ["bonaparte_etat", "banque_de_france", "regents_haute_banque"]
		}
		ev_pic_avances_1813_1814: {
			id:               "ev_pic_avances_1813_1814"
			label:            "Explosion des avances au Trésor sous tutelle impériale (343,3 M F en 1813 ; 317 % des escomptes commerciaux en 1814)"
			start:            "1813-01-01"
			end:              "1814-04-14"
			certainty:        "established"
			evidencePieceIds: ["BF-020", "BF-030"]
			actorIds: ["bonaparte_etat", "banque_de_france"]
		}
		ev_cours_force_1848: {
			id:               "ev_cours_force_1848"
			label:            "Décret du 15 mars 1848 instituant le cours forcé et fusion des 9 banques départementales (monopole national)"
			start:            "1848-03-15"
			end:              "1848-05-02"
			certainty:        "established"
			evidencePieceIds: ["BF-031"]
			actorIds: ["banque_de_france", "regents_haute_banque"]
		}
		ev_commune_1871: {
			id:               "ev_commune_1871"
			label:            "Commune de Paris : la Banque verse 16,69 M F à la Commune contre 257–315 M F au gouvernement de Versailles"
			start:            "1871-03-18"
			end:              "1871-05-28"
			certainty:        "established"
			evidencePieceIds: ["BF-031"]
			actorIds: ["banque_de_france", "commune_paris"]
		}
		ev_cours_force_1914: {
			id:               "ev_cours_force_1914"
			label:            "Loi du 5 août 1914 : cours forcé, activation des conventions secrètes de 1911 et fin du franc germinal"
			start:            "1914-08-05"
			end:              "1914-08-05"
			certainty:        "established"
			evidencePieceIds: ["P2-007"]
			actorIds: ["banque_de_france", "regents_haute_banque"]
		}
		ev_crise_franc_morgan_1924: {
			id:               "ev_crise_franc_morgan_1924"
			label:            "Crise du franc de mars 1924, emprunt J.P. Morgan de 100 M $ conditionné au double décime (+20 % d'impôts) et début des faux bilans (13 mars)"
			start:            "1924-03-01"
			end:              "1924-03-31"
			certainty:        "established"
			evidencePieceIds: ["P2-006", "P2-007"]
			actorIds: ["banque_de_france", "morgan_wall_street", "poincare"]
		}
		ev_faux_bilans_herriot_1925: {
			id:               "ev_faux_bilans_herriot_1925"
			label:            "Affaire des faux bilans : démarche à l'Élysée (6 avr.), lettre aux Commissions (7 avr.), publication du bilan réel de 43,00 Mds (8–9 avr.) et chute d'Herriot (10 avr.)"
			start:            "1925-04-02"
			end:              "1925-04-10"
			certainty:        "established"
			evidencePieceIds: ["P2-001", "P2-005"]
			actorIds: ["banque_de_france", "regents_haute_banque", "cartel_gauches"]
		}
		ev_poincare_1926: {
			id:               "ev_poincare_1926"
			label:            "Formation du ministère Poincaré (23 juil. 1926), pic du taux d'escompte à 7,5 % (31 juil.) et stabilisation du franc Poincaré (25 juin 1928)"
			start:            "1926-07-23"
			end:              "1928-06-25"
			certainty:        "established"
			evidencePieceIds: ["P2-005", "BF-011", "P2-006"]
			actorIds: ["poincare", "banque_de_france", "montagu_norman_boe"]
		}
		ev_crise_flandin_1935: {
			id:               "ev_crise_flandin_1935"
			label:            "Veto par taux d'intérêt contre le cabinet Flandin : taux d'escompte relevé de 2,5 % à 6,0 % en 5 jours"
			start:            "1935-05-23"
			end:              "1935-05-28"
			certainty:        "established"
			evidencePieceIds: ["P2-005"]
			actorIds: ["banque_de_france", "regents_haute_banque"]
		}
		ev_avances_front_populaire_1936: {
			id:               "ev_avances_front_populaire_1936"
			label:            "Votes d'avances par l'ancienne Régence sous le Front populaire sans veto (+1,5 Md le 22 mai, +750 M le 15 juin, 24 Mds à 2 ‰ le 18 juin)"
			start:            "1936-05-22"
			end:              "1936-06-18"
			certainty:        "established"
			evidencePieceIds: ["P2-002"]
			actorIds: ["banque_de_france", "regents_haute_banque", "front_populaire_blum"]
		}
		ev_loi_1936: {
			id:    "ev_loi_1936"
			label: "Loi du 24 juillet 1936 & décret du 13 août 1936 : abolition des « 200 familles » à l'AG (sans procuration) et exclusion des banquiers du Conseil général"
			start: {
				"1936-07-24"
				#source:  "P2-003"
				#locator: "JORF 25 juil. 1936"
			}
			end:              "1936-08-13"
			certainty:        "established"
			evidencePieceIds: ["P2-003", "P2-002"]
			actorIds: ["front_populaire_blum", "banque_de_france", "regents_haute_banque"]
		}
		ev_nationalisation_1945: {
			id:               "ev_nationalisation_1945"
			label:            "Loi du 2 décembre 1945 portant nationalisation du capital de la Banque de France"
			start:            "1945-12-02"
			end:              "1945-12-02"
			certainty:        "established"
			evidencePieceIds: ["P2-003"]
			actorIds: ["banque_de_france"]
		}
	}

	documentedRelations: [
		{
			id:        "rel_regents_collaborate_bonaparte_1800"
			kind:      "collaborates_with"
			fromActor: "regents_haute_banque"
			toActor:   "bonaparte_etat"
			start:     "1800-01-18"
			end:       "1803-04-14"
			pieceId:   "BF-001"
			note:      "Compromis initial : apports de la Caisse d'Amortissement (18 janv. 1800), statuts privés (13 févr. 1800) puis monopole d'émission parisien en avril 1803 contre plafond de dividende et conversion des réserves en rentes."
		},
		{
			id:        "rel_perregaux_collaborates_bonaparte_1800"
			kind:      "collaborates_with"
			fromActor: "perregaux"
			toActor:   "bonaparte_etat"
			start:     "1800-02-13"
			end:       "1805-09-23"
			pieceId:   "BF-017"
			note:      "Président du Comité central, Perregaux revendique auprès de Napoléon (lettre du 23 sept. 1805) « l'empressement » de la Banque à escompter les obligations du Trésor."
		},
		{
			id:        "rel_bdf_finances_bonaparte_1805"
			kind:      "finances"
			fromActor: "banque_de_france"
			toActor:   "bonaparte_etat"
			start:     "1805-09-21"
			end:       "1814-04-14"
			pieceId:   "BF-017"
			note:      "Complément du crédit de 12 M au Trésor le 21 sept. 1805 vidant l'encaisse à ~1,2 M F, suivi d'une explosion des avances impériales jusqu'à 343,3 M F (1813) et 317 % des escomptes (1814)."
		},
		{
			id:        "rel_bonaparte_opposes_ouvrard_1805"
			kind:      "opposes"
			fromActor: "bonaparte_etat"
			toActor:   "ouvrard_negociants"
			start:     "1805-06-01"
			end:       "1806-04-06"
			pieceId:   "POL-002"
			note:      "Épreuve de force de l'Empereur contre les Négociants réunis (Ouvrard, Desprez, Vanlerberghe) après le krach d'automne 1805 : renvoi de Barbé-Marbois (27 janv. 1806), confiscation des biens de Desprez (6 avr. 1806) et débet de 141–142 M contre Ouvrard."
		},
		{
			id:        "rel_fouche_arrests_perregaux_couriers_1805"
			kind:      "targets_for_arrest"
			fromActor: "fouche_police"
			toActor:   "perregaux"
			start:     "1805-09-28"
			end:       "1805-09-28"
			pieceId:   "POL-002"
			note:      "Bulletin de Fouché n° 309 du 28 sept. 1805 : arrestation dans la queue de la Banque de deux commissionnaires du caissier de Perregaux venus changer des billets de 1 000 F ; Jacques Laffitte doit venir se disculper."
		},
		{
			id:        "rel_bonaparte_opposes_regents_1806"
			kind:      "opposes"
			fromActor: "bonaparte_etat"
			toActor:   "regents_haute_banque"
			start:     "1806-04-22"
			end:       "1806-05-08"
			pieceId:   "BF-003"
			note:      "Capture exécutive imposée par la loi du 22 avril 1806 : suppression du Comité central élu, Gouverneur impérial à veto absolu (art. 19), 3 receveurs généraux régents (art. 9) et Conseil d'État sans recours (art. 21) ; l'action plonge à 1 077,50 F le 8 mai (POL-002)."
		},
		{
			id:        "rel_bdf_opposes_commune_1871"
			kind:      "opposes"
			fromActor: "banque_de_france"
			toActor:   "commune_paris"
			start:     "1871-03-18"
			end:       "1871-05-28"
			pieceId:   "BF-031"
			note:      "Pendant la Commune de Paris, la Banque limite ses concours à la Commune à 16,69 M F tout en avançant 257–315 M F au gouvernement de Versailles."
		},
		{
			id:        "rel_morgan_finances_bdf_1924"
			kind:      "finances"
			fromActor: "morgan_wall_street"
			toActor:   "banque_de_france"
			start:     "1924-03-01"
			end:       "1924-11-30"
			pieceId:   "P2-006"
			note:      "Crédit J.P. Morgan de 100 M $ (mars 1924) conditionné au vote du double décime (+20 % d'impôts) pour briser la spéculation sur le franc (livre ramenée de 117,10 F à 65,05 F), puis consolidé à 7 % sous Herriot."
		},
		{
			id:        "rel_regents_opposes_cartel_1925"
			kind:      "opposes"
			fromActor: "regents_haute_banque"
			toActor:   "cartel_gauches"
			start:     "1924-05-11"
			end:       "1925-04-10"
			pieceId:   "P2-001"
			note:      "Crise d'avril 1925 : démarche du gouverneur Robineau accompagné des régents Rothschild et Wendel à l'Élysée (6 avr.), lettre comminatoire aux Commissions (7 avr.) et publication du bilan réel de 43,00 Mds (8–9 avr.) précipitant la chute d'Herriot (10 avr.)."
		},
		{
			id:        "rel_bdf_collaborates_poincare_1926"
			kind:      "collaborates_with"
			fromActor: "banque_de_france"
			toActor:   "poincare"
			start:     "1926-07-23"
			end:       "1928-06-25"
			pieceId:   "P2-005"
			note:      "Stabilisation de fait puis de droit du franc Poincaré (25 juin 1928) après le pic du taux d'escompte à 7,5 % le 31 juillet 1926, au prix de frictions internes entre Moreau et Poincaré."
		},
		{
			id:        "rel_bdf_opposes_boe_1927"
			kind:      "opposes"
			fromActor: "banque_de_france"
			toActor:   "montagu_norman_boe"
			start:     "1927-01-01"
			end:       "1931-09-21"
			pieceId:   "P2-006"
			note:      "Duel monétaire entre Émile Moreau (Banque de France) et Montagu Norman (Bank of England) : ponction française portant la part de la France dans l'or mondial de 7 % à 27 % avant la sortie britannique de l'or (21 sept. 1931)."
		},
		{
			id:        "rel_bdf_finances_front_populaire_1936"
			kind:      "finances"
			fromActor: "banque_de_france"
			toActor:   "front_populaire_blum"
			start:     "1936-05-22"
			end:       "1936-06-18"
			pieceId:   "P2-002"
			note:      "Aucun veto aux avances : l'ancienne Régence (dont Rothschild et Duchemin) vote +1,5 Md le 22 mai, +750 M le 15 juin et la Convention de 24 Mds à 2 ‰ le 18 juin 1936."
		},
		{
			id:        "rel_front_populaire_opposes_regents_1936"
			kind:      "opposes"
			fromActor: "front_populaire_blum"
			toActor:   "regents_haute_banque"
			start:     "1936-07-24"
			end:       "1936-08-13"
			pieceId:   "P2-003"
			note:      "Loi du 24 juillet 1936 et décret du 13 août 1936 : abolition des « 200 familles » à l'Assemblée générale (1 actionnaire = 1 voix, sans procuration) et exclusion expresse des banquiers du Conseil général."
		},
	]

	claims: {
		"BDF-C01": {
			id:       "BDF-C01"
			author:   "François Villeroy de Galhau (2025) / Rapport Sénat (1993)"
			text:     "La Banque de France a été conçue et créée le 18 janvier 1800 (28 nivôse an VIII) par Napoléon Bonaparte comme une « masse de granit »."
			verdict:  "tronque"
			pieceIds: ["BF-001", "BF-015", "CAP-001"]
			note:     "L'arrêté du 28 nivôse an VIII (5 articles) ne crée aucune banque : il y verse les cautionnements des receveurs généraux via la Caisse d'Amortissement. Le projet date de février 1796 et les statuts du 13 février 1800 sont un contrat privé absorbant la Caisse des comptes courants (1796)."
		}
		"BDF-C02": {
			id:       "BDF-C02"
			author:   "François Villeroy de Galhau (2025) & Emmanuel Crétet (1806)"
			text:     "À partir de 1806, l'influence de l'État sur la Banque se renforce ; la loi du 22 avril 1806 ne change rien aux institutions fondamentales et se réduit à une simple substitution."
			verdict:  "refute"
			pieceIds: ["BF-003", "BF-015", "BF-016", "POL-002"]
			note:     "Avant 1806, l'État ne dispose d'aucun siège exécutif. La loi du 22 avril 1806 supprime le Comité central élu (art. 10), impose un Gouverneur assermenté à droit de veto absolu (art. 19), 3 receveurs généraux régents (art. 9) et le Conseil d'État sans recours (art. 21) ; l'action plonge à 1 077,50 F le 8 mai (POL-002)."
		}
		"BDF-C03": {
			id:       "BDF-C03"
			author:   "François Villeroy de Galhau (20 mars 2025)"
			text:     "En 225 ans, la Banque de France n'a changé ni de gouvernement — toujours un Gouverneur et deux sous-gouverneurs — ni de missions : la stabilité de la monnaie et des prix."
			verdict:  "erreur_factuelle"
			pieceIds: ["BF-001", "BF-003", "BF-015", "BF-017"]
			note:     "Anachronisme institutionnel : de février 1800 à avril 1806, il n'existe ni Gouverneur ni Sous-Gouverneurs (créés par la loi du 22 avril 1806 après la crise de 1805 passée sous silence), et la Banque de 1800 est un comptoir d'escompte privé sans mandat de stabilité des prix."
		}
		"BDF-C04": {
			id:       "BDF-C04"
			author:   "Henri Guillemin (Napoléon tel quel, 1969, p. 86)"
			text:     "En février 1800, la Banque de France est une maison privée, dotée d'une enseigne nationale et soutenue par l'argent public."
			verdict:  "confirme"
			pieceIds: ["BF-001", "POL-001", "BF-022"]
			note:     "Confirmé sur l'acte de naissance : les statuts du 13 février 1800 fondent une société privée sans représentant de l'État et l'arrêté du 18 janvier y verse les cautionnements publics (5 000 des 7 590 premières actions). La police (POL-001) montre toutefois que la façade privée était aussi exigée par la méfiance anti-État du commerce."
		}
		"BDF-C05": {
			id:       "BDF-C05"
			author:   "Henri Guillemin (Napoléon tel quel, 1969, pp. 87, 109 & 142–144)"
			text:     "Crétet est un « gouverneur pour rire » ; la Banque a placé en 1806 trois receveurs généraux dans son Conseil, ne prête à l'État qu'à 9 % et réalise 6 500 000 F de bénéfice en 1808."
			verdict:  "refute"
			pieceIds: ["BF-003", "BF-019", "BF-020", "POL-002", "BF-022"]
			note:     "Inversion complète de la loi du 22 avril 1806 (Napoléon impose les 3 receveurs généraux à l'art. 9 et le veto absolu du Gouverneur à l'art. 19 ; chute boursière le 8 mai) et erreurs chiffrées : prêts à l'État à 4–6 % (jamais 9 %), bénéfice 1808 à 5,40 M F au compte rendu original (BF-019), date initiale décalée au « 6 février »."
		}
		"BDF-C06": {
			id:       "BDF-C06"
			author:   "Annie Lacroix-Riz (2012–2018, partie2finance.pdf p. 8 & Cause commune)"
			text:     "Bonaparte a fondé la Banque de France en 1802 comme club des financiers de son putsch du 18 brumaire."
			verdict:  "erreur_factuelle"
			pieceIds: ["BF-001", "BF-002", "BF-023"]
			note:     "Erreur de date répétée au moins trois fois : la Banque est constituée en janvier–février 1800 (28 nivôse et 24 pluviôse an VIII) et obtient son monopole parisien le 14 avril 1803 (24 germinal an XI). Aucun acte fondateur ne date de 1802."
		}
		"BDF-C07": {
			id:       "BDF-C07"
			author:   "Annie Lacroix-Riz (2012–2018, partie2finance.pdf p. 8)"
			text:     "La France vivait sous l'Empire comme sous la République sous la « dictature stricto sensu » du gouvernement de la Banque de France, capable de renverser tout gouvernement par le refus d'avances au Trésor."
			verdict:  "refute"
			pieceIds: ["BF-003", "BF-017", "BF-020", "BF-030", "BF-023"]
			note:     "Démenti sur pièces pour 1800–1815 : loi de capture du 22 avril 1806 (art. 19 & 21), PV du 24 sept. 1805 montrant la Banque vidée à ~1,2 M F par son empressement à escompter le Trésor, et explosion des avances jusqu'à 343,3 M F (1813) et 317 % des escomptes commerciaux (1814). Projection rétroactive de 1925 sur l'Empire."
		}
		"BDF-C08": {
			id:       "BDF-C08"
			author:   "Annie Lacroix-Riz (Léon Blum haïssait-il la finance ?, 2016, n. 44 & 78–79)"
			text:     "Sortie d'or de -2 738 M F au 8 mai 1936, déclaration d'Ernest Mallet le 30 juillet 1936 et effectif réduit à 8 présents le 13 août 1936."
			verdict:  "confirme"
			pieceIds: ["P2-002", "BF-023"]
			note:     "Faits et citations confirmés sur les PV originaux (PVCG 14 mai, 30 juil. et 13 août 1936), malgré des erreurs matérielles de cotes (« PV 127 » au lieu du Registre 126 / AR 64) et l'omission des mesures anti-spéculation rapportées par Tannery p. 2 du PV du 14 mai."
		}
		"BDF-C09": {
			id:       "BDF-C09"
			author:   "Annie Lacroix-Riz (Léon Blum haïssait-il la finance ?, 2016, n. 41 & 70)"
			text:     "Le 22 mai 1936, la Régence (Rothschild, Wendel) pose des conditions politiques à Léon Blum et Vincent Auriol pour accorder son concours financier au Front populaire."
			verdict:  "refute"
			pieceIds: ["P2-002", "BF-023"]
			note:     "Réfuté sur le PV original du 22 mai 1936 (Reg. 126, pp. 4–6) : Tannery rencontre le ministre sortant Marcel Régnier (Vincent Auriol est absent de Paris), Rothschild et Wendel ne posent aucune « condition », et le Conseil vote à l'unanimité +1,5 Md (puis +750 M le 15 juin et 24 Mds à 2 ‰ le 18 juin)."
		}
		"BDF-C10": {
			id:       "BDF-C10"
			author:   "Annie Lacroix-Riz (Léon Blum haïssait-il la finance ?, 2016, n. 80)"
			text:     "Le Comité permanent est créé par « l'article III » de la loi du 24 juillet 1936 et les banquiers rachètent des actions avec procurations pour garder le contrôle des assemblées générales."
			verdict:  "erreur_factuelle"
			pieceIds: ["P2-003", "BF-023"]
			note:     "Double erreur vérifiée sur le texte officiel (Législation BdF, pp. 207–211) : le Comité permanent relève de l'article 11 (non III), et le décret d'application du 13 août 1936 (art. 8) interdit expressément tout vote par procuration (« sans pouvoir se faire représenter »)."
		}
		"BDF-C11": {
			id:       "BDF-C11"
			author:   "Synthèse Pôle 2 — crise du franc (1924–1925)"
			text:     "Après les conditions budgétaires imposées par J.P. Morgan en mars 1924 (double décime), la Banque de France renverse le cabinet Herriot en avril 1925 par pression politique et publication du bilan réel (43,00 Mds F)."
			verdict:  "confirme"
			pieceIds: ["P2-001", "P2-005", "P2-006", "P2-007"]
			note:     "Confirmé sur PV originaux (Reg. 113, 2–8 avril 1925) et sources internationales (FRASER / FRB 1924) : démarche Robineau–Rothschild–Wendel à l'Élysée (6 avr.), lettre comminatoire aux Commissions (7 avr.) et publication de 43 004 762 000 F (8–9 avr.), révélant des faux bilans pourtant amorcés dès le 13 mars 1924 sous Poincaré."
		}
	}

	theses: {
		"TH-01": {
			id:      "TH-01"
			title:   "Mémoire officielle : Bonaparte crée la Banque d'État le 18 janvier 1800 dans une continuité de gouvernance sur 225 ans"
			authors: "Emmanuel Crétet (1806), Gabriel Ramon (1929), Rapport Sénat (1993), François Villeroy de Galhau (2025)"
			status:  "refuted"
			supportingPieceIds: ["BF-015", "BF-016", "BF-010"]
			refutingPieceIds: ["BF-001", "BF-002", "BF-003", "BF-017", "POL-001", "POL-002"]
			allegesCauses: [
				{
					causeEvent:  "ev_loi_1806"
					effectEvent: "ev_arrete_1800"
					note:        "Anachronisme institutionnel : la mémoire officielle projette le Gouverneur impérial et la tutelle créés par la loi du 22 avril 1806 sur l'arrêté du 18 janvier 1800 (« toujours un Gouverneur sur 225 ans »)."
				},
				{
					causeEvent:  "ev_statuts_1800"
					effectEvent: "ev_arrete_1800"
					note:        "Attribution rétroactive : la création effective de la société par le contrat privé du 13 février 1800 est rabattue sur l'arrêté consulaire du 18 janvier 1800, qui ne fait qu'y déposer les cautionnements de la Caisse d'Amortissement."
				},
			]
			allegesAlliances:         []
			requiresUnopenedPieceIds: []
		}
		"TH-02": {
			id:      "TH-02"
			title:   "Capture unilatérale par la haute banque : dictature continue des « 200 familles » sur tous les régimes (1800–1936)"
			authors: "Henri Guillemin (Napoléon tel quel, 1969) ; Annie Lacroix-Riz (2012–2018)"
			status:  "refuted"
			supportingPieceIds: ["BF-022", "BF-023", "P2-001"]
			refutingPieceIds: ["BF-003", "BF-004", "BF-017", "BF-019", "BF-030", "POL-002", "P2-002", "P2-003"]
			allegesCauses: [
				{
					causeEvent:  "ev_faux_bilans_herriot_1925"
					effectEvent: "ev_crise_1805"
					note:        "Projection rétroactive : le rapport de force politique exercé par la Régence en avril 1925 contre Herriot est projeté sur le Premier Empire, où la Banque frôle au contraire la faillite sous les avances au Trésor."
				},
			]
			allegesAlliances: [
				{
					actorA: "bonaparte_etat"
					actorB: "regents_haute_banque"
					start:  "1800-01-18"
					end:    "1815-06-18"
					note:   "Soumission permanente alléguée de l'État napoléonien aux banquiers régents (« gouverneur pour rire », « dictature stricto sensu »), contredite par la capture législative du 22 avril 1806."
				},
				{
					actorA: "bonaparte_etat"
					actorB: "ouvrard_negociants"
					start:  "1799-11-09"
					end:    "1806-04-06"
					note:   "Complicité unilatérale supposée entre Bonaparte et le syndicat des financiers/munitionnaires de Brumaire, contredite par la rupture de 1805–1806 et la confiscation des biens de Desprez."
				},
				{
					actorA: "front_populaire_blum"
					actorB: "regents_haute_banque"
					start:  "1936-05-22"
					end:    "1936-08-13"
					note:   "Reconduction intacte alléguée du pouvoir des 200 familles sous le Front populaire, contredite par la loi du 24 juillet 1936 et le décret du 13 août 1936."
				},
			]
			requiresUnopenedPieceIds: ["BF-008", "BF-021", "BF-029"]
		}
		"TH-03": {
			id:      "TH-03"
			title:   "Balancier institutionnel et autonomie relative : pacte rentier mouvant État ↔ Régents ↔ Marchés (1796–1945)"
			authors: "Jean Bouvier (1988), Alain Plessis (1982–2000), Louis Bergeron (1978), Vincent Duchaussoy & Éric Monnet (2019), synthèse du Dossier 01"
			status:  "consensus"
			supportingPieceIds: [
				"BF-001",
				"BF-002",
				"BF-003",
				"BF-004",
				"BF-017",
				"BF-018",
				"BF-019",
				"BF-026",
				"BF-030",
				"BF-031",
				"POL-001",
				"POL-002",
				"P2-001",
				"P2-002",
				"P2-003",
				"P2-005",
				"P2-006",
				"P2-007",
				"ARC-003",
				"ARC-004",
			]
			refutingPieceIds:         []
			allegesCauses:            []
			allegesAlliances:         []
			requiresUnopenedPieceIds: ["BF-005", "BF-021"]
		}
		"TH-04": {
			id:      "TH-04"
			title:   "Pôle 2 (1924–1936) : combinaison d'une contrainte internationale de change/dette (Morgan, or, BoE) et d'un levier politique réel mais réversible des régents"
			authors: "Bertrand Blancheton (2005, 2014), Olivier Accominotti (2009), Douglas Irwin (2012), synthèse Pôle 2 du Dossier 01"
			status:  "open_hypothesis"
			supportingPieceIds: ["P2-001", "P2-002", "P2-003", "P2-005", "P2-006", "P2-007"]
			refutingPieceIds: ["BF-023"]
			allegesCauses:            []
			allegesAlliances:         []
			requiresUnopenedPieceIds: ["BF-011"]
		}
	}
}
