package schema

import "list"

// Étages épistémiques de methode.md : jamais confondus.
#Layer: "trace" | "interpretation" | "memoire"

// Paliers de vérification : une pièce ne monte que sur lecture effective.
#Status: "a_localiser" | "localise" | "lu" | "confronte"

// Verdicts d'audit sur une affirmation ou une thèse.
#Verdict: "confirme" | "tronque" | "erreur_factuelle" | "refute"

// Date ISO stricte (YYYY-MM-DD) pour les comparaisons chronologiques Datalog.
#IsoDate: string & =~"^[0-9]{4}-[0-9]{2}-[0-9]{2}$"

#ArchiveRole:
	"primary_record" |
	"law" |
	"court_decision" |
	"financial_statement" |
	"diplomatic_cable" |
	"police_report" |
	"court_file" |
	"intelligence_report" |
	"press" |
	"memoir" |
	"historiography" |
	"inventory" |
	"official_inquiry" |
	"fiction" |
	"doctrine" |
	"founding_act" |
	"member_register" |
	"minutes"

#Country: "FR" | "DE" | "UK" | "US" | "CH" | "IT" | "VA" | "EU" | "INT"

#Piece: {
	id:             string & =~"^[A-Z0-9]+-[0-9]{3}$"
	title:          string & !=""
	cote:           string & !=""
	depot:          string & !=""
	date:           string & !=""
	layer:          #Layer
	status:         #Status
	role:           #ArchiveRole
	country:        #Country
	excerptCount:   int & >=0
	hasLocalMirror: bool
	cites:          [...string]

	// Invariant CUE 1 : impossible de déclarer une pièce "lu" ou "confronte"
	// sans au moins un extrait verbatim transcrit ou un miroir local archivé.
	if status == "lu" || status == "confronte" {
		_hasEvidence: true & ((excerptCount >= 1) || hasLocalMirror)
	}
}

#Event: {
	id:               string & =~"^[a-z0-9_]+$"
	label:            string & !=""
	start:            #IsoDate
	end:              #IsoDate
	certainty:        "established" | "probable" | "alleged"
	evidencePieceIds: [...string]

	// Invariant CUE 2 : un intervalle daté doit être ordonné (start <= end).
	_validRange: true & (start <= end)
}

#Actor: {
	id:    string & =~"^[a-z0-9_]+$"
	label: string & !=""
	kind:  "person" | "organisation" | "state_service"
	camp:  string & !=""
}

#RelationKind:
	"targets_for_arrest" |
	"hunts" |
	"finances" |
	"recruits" |
	"opposes" |
	"protects" |
	"collaborates_with"

#DocumentedRelation: {
	id:        string & =~"^[a-z0-9_]+$"
	kind:      #RelationKind
	fromActor: string & !=""
	toActor:   string & !=""
	start:     #IsoDate
	end:       #IsoDate
	pieceId:   string & !=""
	note:      string & !=""

	_validRange: true & (start <= end)
}

#Claim: {
	id:       string & !=""
	author:   string & !=""
	text:     string & !=""
	verdict:  #Verdict
	pieceIds: [string, ...string]
	note:     string & !=""
}

#AllegedCause: {
	causeEvent:  string & !=""
	effectEvent: string & !=""
	note:        string & !=""
}

#AllegedAlliance: {
	actorA: string & !=""
	actorB: string & !=""
	start:  #IsoDate
	end:    #IsoDate
	note:   string & !=""

	_validRange: true & (start <= end)
}

#Thesis: {
	id:                       string & =~"^TH-[0-9]{2}$"
	title:                    string & !=""
	authors:                  string & !=""
	status:                   "consensus" | "open_hypothesis" | "unproven" | "refuted"
	supportingPieceIds:       [...string]
	refutingPieceIds:         [...string]
	allegesCauses:            [...#AllegedCause]
	allegesAlliances:         [...#AllegedAlliance]
	requiresUnopenedPieceIds: [...string]
}

#DossierModel: {
	slug:     string & =~"^[0-9]{2}-[a-z0-9-]+$"
	title:    string & !=""
	question: string & !=""

	pieces: [string]~(ID, _): #Piece & {id: ID}
	events: [string]~(ID, _): #Event & {id: ID}
	actors: [string]~(ID, _): #Actor & {id: ID}
	documentedRelations: [...#DocumentedRelation]
	claims: [string]~(ID, _): #Claim & {id: ID}
	theses: [string]~(ID, _): #Thesis & {id: ID}

	// Intégrité référentielle CUE : toute référence doit exister dans le dossier.
	_checkPieces: {
		for pid, pc in pieces {
			(pid): {
				for idx, target in pc.cites {
					"\(idx)": pieces[target].id
				}
			}
		}
	}

	_checkEvents: {
		for eid, ev in events {
			(eid): {
				for idx, pid in ev.evidencePieceIds {
					"\(idx)": pieces[pid].id
				}
			}
		}
	}

	_checkRelations: {
		for idx, rel in documentedRelations {
			"\(idx)": {
				from:  actors[rel.fromActor].id
				to:    actors[rel.toActor].id
				piece: pieces[rel.pieceId].id
			}
		}
	}

	_checkClaims: {
		for cid, cl in claims {
			(cid): {
				for idx, pid in cl.pieceIds {
					"\(idx)": pieces[pid].id
				}
				// Invariant CUE 3 : un verdict "confirme" ou "refute" doit s'appuyer
				// sur au moins une pièce au palier "lu" ou "confronte" et ne peut pas
				// reposer uniquement sur l'étage "memoire".
				if cl.verdict == "confirme" || cl.verdict == "refute" {
					_readPieces: [for pid in cl.pieceIds if pieces[pid].status == "lu" || pieces[pid].status == "confronte" {pid}]
					_nonMemoire: [for pid in cl.pieceIds if pieces[pid].layer != "memoire" {pid}]
					_mustHaveRead:       true & (len(_readPieces) >= 1)
					_mustNotBeOnlyMemory: true & (len(_nonMemoire) >= 1)
				}
			}
		}
	}

	_checkTheses: {
		for tid, th in theses {
			(tid): {
				supports: [for pid in th.supportingPieceIds {pieces[pid].id}]
				refutes: [for pid in th.refutingPieceIds {pieces[pid].id}]
				unopened: [for pid in th.requiresUnopenedPieceIds {pieces[pid].id}]
				causes: [for ac in th.allegesCauses {
					cause:  events[ac.causeEvent].id
					effect: events[ac.effectEvent].id
				}]
				alliances: [for al in th.allegesAlliances {
					a: actors[al.actorA].id
					b: actors[al.actorB].id
				}]
				// Invariant CUE 4 : une thèse au statut "refuted" doit citer au moins
				// une pièce réfutante lue ou confrontée.
				if th.status == "refuted" {
					_refutingRead: [for pid in th.refutingPieceIds if pieces[pid].status == "lu" || pieces[pid].status == "confronte" {pid}]
					_mustHaveRefutation: true & (len(_refutingRead) >= 1)
				}
			}
		}
	}

	// Evite l'avertissement d'import inutilisé si list est réservé aux extensions futures.
	_pieceIdsSorted: list.SortStrings([for pid, _ in pieces {pid}])
}
