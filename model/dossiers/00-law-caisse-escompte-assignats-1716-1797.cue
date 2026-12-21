package assignats

import "sycophante.local/model/schema"

// Périmètre partiel : le calcul d’Anzin, pas l’ensemble des biens nationaux.
dossier: schema.#DossierModel & {
	slug:     "00-law-caisse-escompte-assignats-1716-1797"
	title:    "Biens nationaux : simulation d’Anzin"
	question: "Que donne la conversion du nominal au barème de la Seine, et que manque-t-il pour établir le coût d’acquisition ?"
	pieces: {
		"PRE-007": {
			title:            "Tableau de dépréciation de la Seine (1797) et séries statistiques"
			cote:             "BHVP 28148 · ARTFL frc/22366"
			depot:            "BHVP / Internet Archive / Numdam"
			date:             "1791–1797 (éd. 1889–1898)"
			layer:            "trace"
			status:           "lu"
			role:             "primary_record"
			country:          "FR"
			excerptCount:     0
			numericNoteCount: 1
			hasLocalMirror:   true
			cites:            []
		}
		"PRE-009": {
			title:            "Biens nationaux : reconstitutions et simulations"
			cote:             "AN MC/ET/XLVIII/550 (Anzin)"
			depot:            "Archives nationales / Archives départementales / Internet Archive"
			date:             "1790–1799 (éd. 1908–2010)"
			layer:            "interpretation"
			status:           "lu"
			role:             "historiography"
			country:          "FR"
			excerptCount:     1
			numericNoteCount: 1
			hasLocalMirror:   false
			cites:            ["PRE-007"]
		}
	}
	conversions: "anzin-1795": {
		kind:           "simulation"
		rowId:          14
		date:           "1795-07-10"
		department:     "59"
		rateDepartment: "75"
		reference:      "nominal"
		nominalLivres:  2261700
		inputs: {
			acte: {
				pieceId: "PRE-009"
				locator: "AN MC/ET/XLVIII/550 · minute à lire ; comptes à rechercher dans ANMT 49 AQ"
				status:  "localise"
			}
			bareme: {
				pieceId: "PRE-007"
				locator: "Analyse 02, tableau 4.1 · livres métal pour 100 livres d’assignats"
				status:  "lu"
			}
		}
		mainPeriod: "1795-07"
		periods: {
			"1795-07": {label: "Juil. 1795", lowBps: 350, highBps: 375}
			"1795-06": {label: "Juin 1795", lowBps: 400, highBps: 700}
		}
		limit: "Le barème de la Seine est appliqué à une opération du Nord. Sans dates, moyens de paiement et quittances, ce calcul ne mesure pas la somme versée."
	}
	events:              {}
	actors:              {}
	documentedRelations: []
	claims:              {}
	theses:              {}
}
