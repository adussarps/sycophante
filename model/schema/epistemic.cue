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

// Pattern scalaire sourcé (embedded scalar + champs de définition `#source` / `#locator` / `#prev`).
// Les définitions `#*` sont exportées entre packages (contrairement aux hidden fields `_*`
// privés au package) tout en restant exclues de `cue export --out json` et en s'unifiant
// directement avec `string` ou `#IsoDate` (`start <= end` fonctionne nativement).
#Sourced: {
	_
	#source:   string & !=""
	#locator?: string
	#prev?:    #Sourced
}

// Variante optionnelle pour rester rétro-compatible sur les scalaires existants
// tout en permettant d'attacher `#source` / `#locator` / `#prev` sans disjonction.
#MaybeSourced: {
	_
	#source?:  string & !=""
	#locator?: string
	#prev?:    #Sourced
}

// Phase temporelle d'un acteur (évite d'aplatir une trajectoire sur une étiquette fixe).
#ActorPhase: {
	role:     string & #Sourced
	camp:     string & !=""
	since:    #IsoDate
	expired?: #IsoDate

	if expired != _|_ {
		_validPhaseRange: true & (since <= expired)
	}
}

#ArchiveRole:
	"primary_record" |
	"law" |
	"court_decision" |
	"financial_statement" |
	"statistical_study" |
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
	ownerSlug?:     string & =~"^[0-9]{2}-[a-z0-9-]+$"
	title:          string & !=""
	cote:           string & !=""
	depot:          string & !=""
	date:           string & !=""
	layer:          #Layer
	status:         #Status
	role:           #ArchiveRole
	country:        #Country
	excerptCount:   int & >=0
	numericNoteCount?: int & >=0
	hasLocalMirror: bool
	cites:          [...string]

	// Les fiches migrées distinguent relevé et transcription. Une copie seule ne suffit pas.
	if status == "lu" || status == "confronte" {
		// Seul un relevé comptable contrôlé peut tenir lieu d'extrait sans copie locale.
		if numericNoteCount == _|_ || role != "financial_statement" || status == "lu" {
			_hasEvidence: true & ((excerptCount >= 1) || hasLocalMirror)
		}
		if numericNoteCount != _|_ {
			_hasObservation: true & (excerptCount + numericNoteCount > 0)
		}
	}
}

#Event: {
	id:               string & =~"^[a-z0-9_]+$"
	label:            string & !=""
	// Accepte une #IsoDate simple ou une #IsoDate enrichie en #Sourced (_source / _prev).
	start:            #IsoDate & #MaybeSourced
	end:              #IsoDate & #MaybeSourced
	certainty:        "established" | "probable" | "alleged"
	evidencePieceIds: [...string]
	evidencePages?: [string]: int & >0
	actorIds?:        [...string]
	reading?: {
		title: string & !=""
		date: string & !=""
		limit: string & !=""
		passages: [string]: string & !=""
		_hasPassage: true & (len(passages) > 0)
	}

	// Invariant CUE 2 : un intervalle daté doit être ordonné (start <= end).
	_validRange: true & (start <= end)
}

#Actor: {
	id:      string & =~"^[a-z0-9_]+$"
	label:   string & !=""
	kind:    "person" | "group" | "organisation" | "state_service"
	camp:    string & !=""
	phases?: [...#ActorPhase]
}

#RelationKind:
	"assistant_to" |
	"targets_for_arrest" |
	"hunts" |
	"finances" |
	"recruits" |
	"opposes" |
	"protects" |
	"collaborates_with"

#DocumentedRelation: {
	eventId?: string & !=""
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

#LegalLink: {
	pieceId:   string & !=""
	direction: "appuie" | "contredit" | "nuance" | "contexte"
	focus:     string & !=""
	reason:    string & !=""
	sha256:    string & =~"^[0-9a-f]{64}$"
}

#LegalProof: {
	scope:    string & !=""
	limit:    string & !=""
	reopenIf: string & !=""
	links: [string]: #LegalLink
}

#Claim: {
	id:       string & !=""
	author:   string & !=""
	text:     string & !=""
	verdict:  #Verdict
	pieceIds: [string, ...string]
	note:     string & !=""
	legalProof?: #LegalProof
	influence?: #Influence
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
	genealogy?:               #Genealogy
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

// Projection publique générée automatiquement par CUE à partir des hidden fields
// `_source` / `_locator` / `_prev` pour `cue export --out json` et l'Explorateur sémantique.
#ExportedActorPhase: {
	actorId:        string
	role:           string
	camp:           string
	since:          string
	expired?:       string
	sourcePieceId:  string
	locator?:       string
	previousRole?:  string
	previousSource?: string
}

#ExportedFieldRevision: {
	entityKind:     "event" | "actor"
	entityId:       string
	field:          string
	currentValue:   string
	currentSource:  string
	locator?:       string
	previousValue:  string
	previousSource: string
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
	conversions?: [string]: #MetalConversion
	power?: #PowerInquiry
	theses: [string]~(ID, _): #Thesis & {id: ID}

	// Projections automatiques des définitions `#Sourced` pour export JSON
	exportedActorPhases: [...#ExportedActorPhase]
	exportedActorPhases: [
		for aid, ac in actors if ac.phases != _|_ for ph in ac.phases {
			actorId:       aid
			role:          ph.role
			camp:          ph.camp
			since:         ph.since
			if ph.expired != _|_ {
				expired: ph.expired
			}
			sourcePieceId: ph.role.#source
			if ph.role.#locator != _|_ {
				locator: ph.role.#locator
			}
			if ph.role.#prev != _|_ {
				previousRole:   ph.role.#prev
				previousSource: ph.role.#prev.#source
			}
		},
	]

	exportedRevisions: [...#ExportedFieldRevision]
	exportedRevisions: [
		for eid, ev in events if ev.start.#source != _|_ if ev.start.#prev != _|_ {
			entityKind:     "event"
			entityId:       eid
			field:          "start"
			currentValue:   ev.start
			currentSource:  ev.start.#source
			if ev.start.#locator != _|_ {
				locator: ev.start.#locator
			}
			previousValue:  ev.start.#prev
			previousSource: ev.start.#prev.#source
		},
		for eid, ev in events if ev.end.#source != _|_ if ev.end.#prev != _|_ {
			entityKind:     "event"
			entityId:       eid
			field:          "end"
			currentValue:   ev.end
			currentSource:  ev.end.#source
			if ev.end.#locator != _|_ {
				locator: ev.end.#locator
			}
			previousValue:  ev.end.#prev
			previousSource: ev.end.#prev.#source
		},
		for aid, ac in actors if ac.phases != _|_ for ph in ac.phases if ph.role.#prev != _|_ {
			entityKind:     "actor"
			entityId:       aid
			field:          "role"
			currentValue:   ph.role
			currentSource:  ph.role.#source
			if ph.role.#locator != _|_ {
				locator: ph.role.#locator
			}
			previousValue:  ph.role.#prev
			previousSource: ph.role.#prev.#source
		},
	]

	// Intégrité référentielle CUE : toute référence doit exister dans le dossier.
	if power != _|_ {
		_checkPower: {
			atlas: [for entry in power.atlas {
				_event: events[entry.eventId]
				known: true & list.Contains([for id, _ in events {id}], entry.eventId)
				linked: true & list.Contains(_event.evidencePieceIds, entry.pieceId)
				dated: true & (entry.start >= _event.start && entry.end <= _event.end)
				distinct: true & list.UniqueItems([for p in entry.participants {p.name}])
				source: pieces[entry.pieceId]
				if entry.kind == "titres_rapportes" {
					source: {role: "member_register", layer: "interpretation", status: "localise"}
				}
				if entry.kind != "titres_rapportes" {
					source: {layer: "trace", status: "lu" | "confronte"}
					if entry.kind == "nomination" {
						source: {role: "founding_act", hasLocalMirror: true}
					}
					if entry.kind == "association" {
						source: role: "police_report"
					}
					if entry.kind == "vote" || entry.kind == "audience" || entry.kind == "correspondance" {
						source: role: "minutes"
					}
				}
			}]
			listed: true & list.Contains(_pieceIdsSorted, power.estimate.pieceId)
			estimate: pieces[power.estimate.pieceId] & {
				role:   "statistical_study"
				status: "lu" | "confronte"
				numericNoteCount: >0
			}
			for id, q in power.cases {
				(id): [for link in q.links {
					listed: true & list.Contains(_pieceIdsSorted, link.pieceId)
					dated: true & (link.locator =~ "\(link.year)")
					if link.through != _|_ {
						dated: true & (link.locator =~ "\(link.year)–\(link.through)")
					}
					source: pieces[link.pieceId]
					if link.role == "estimation" {
						source: {id: power.estimate.pieceId, layer: "interpretation"}
					}
					if link.role == "piste" {
						source: status: "localise" | "a_localiser"
					}
					if link.role != "piste" {
						source: status: "lu" | "confronte"
						if link.role != "mention" && link.role != "estimation" {
							source: layer: "trace"
						}
					}
					if link.role == "regle" {
						source: {role: "founding_act" | "law", hasLocalMirror: true}
					}
					if link.role == "mention" {
						source: {role: "historiography", hasLocalMirror: true}
					}
					if link.role == "vote" {
						source: role: "minutes"
					}
					if link.role == "compte" {
						source: role: "financial_statement"
					}
					if link.role == "registre" || link.role == "presence" {
						source: role: "member_register"
					}
					if link.role == "paiement" {
						source: role: "financial_statement" | "primary_record"
					}
					if link.role == "parente" {
						source: role: "primary_record"
					}
					if link.role == "concertation" {
						source: role: "minutes" | "primary_record"
					}
				}]
			}
		}
	}
	if conversions != _|_ {
		_checkConversions: {
			for id, calc in conversions {
				(id): {
					for kind, input in calc.inputs {
						(kind): {
							listed: true & list.Contains([for pid, _ in pieces if pieces[pid].numericNoteCount != _|_ {pid}], input.pieceId)
							if input.status == "lu" || input.status == "confronte" {
								read: pieces[input.pieceId].status & ("lu" | "confronte")
							}
						}
					}
				}
			}
		}
	}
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
				if ev.evidencePages != _|_ {
					pagesCheck: {
						for pid, _ in ev.evidencePages {
							(pid): true & list.Contains(ev.evidencePieceIds, pid)
						}
					}
				}
				if ev.reading != _|_ {
					passagesCheck: {
						for pid, _ in ev.reading.passages {
							(pid): {
								linked: true & list.Contains(ev.evidencePieceIds, pid)
								status: pieces[pid].status & ("lu" | "confronte")
							}
						}
					}
				}
				if ev.actorIds != _|_ {
					actorsCheck: [for aid in ev.actorIds {actors[aid].id}]
				}
				if ev.start.#source != _|_ {
					startSource: pieces[ev.start.#source].id
				}
				if ev.start.#prev != _|_ {
					startPrevSource: pieces[ev.start.#prev.#source].id
				}
				if ev.end.#source != _|_ {
					endSource: pieces[ev.end.#source].id
				}
				if ev.end.#prev != _|_ {
					endPrevSource: pieces[ev.end.#prev.#source].id
				}
			}
		}
	}

	_checkActors: {
		for aid, ac in actors if ac.phases != _|_ {
			(aid): [for ph in ac.phases {
				src: pieces[ph.role.#source].id
				if ph.role.#prev != _|_ {
					prevSrc: pieces[ph.role.#prev.#source].id
				}
			}]
		}
	}

	_checkRelations: {
		for idx, rel in documentedRelations {
			"\(idx)": {
				if rel.eventId != _|_ {
					_event: events[rel.eventId]
					matches: true & (rel.start == _event.start && rel.end == _event.end)
					fromPresent: true & list.Contains(_event.actorIds, rel.fromActor)
					toPresent: true & list.Contains(_event.actorIds, rel.toActor)
					passage: _event.reading.passages[rel.pieceId]
				}
				if rel.kind == "assistant_to" {
					assistant: actors[rel.fromActor].kind & "person"
					principal: actors[rel.toActor].kind & "person"
					distinct: true & (rel.fromActor != rel.toActor)
					event: rel.eventId
				}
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
				if cl.influence != _|_ {
					_obs: cl.influence.observations
					_ids: [for _, obs in _obs {obs.pieceId}]
					_covered: [for pid in cl.pieceIds {true & list.Contains(_ids, pid)}]
					for key, obs in _obs {
						"influence:\(key)": {
							listed: true & list.Contains(cl.pieceIds, obs.pieceId)
							found:  true & list.Contains(_pieceIdsSorted, obs.pieceId)
							if pieces[obs.pieceId].layer == "trace" && (pieces[obs.pieceId].status == "lu" || pieces[obs.pieceId].status == "confronte") {
								transcribed: true & (pieces[obs.pieceId].excerptCount > 0)
							}
						}
					}
				}
				// Le contexte ne remplace pas un passage décisif du texte lu.
				if cl.legalProof != _|_ {
					for oid, link in cl.legalProof.links {
						"observation:\(oid)": {
							listed: true & list.Contains(cl.pieceIds, link.pieceId)
							source: pieces[link.pieceId] & {
								layer:          "trace"
								role:           "law"
								status:         "lu" | "confronte"
								excerptCount:   >=1
								hasLocalMirror: true
							}
						}
					}
					_decisive: [for _, link in cl.legalProof.links
						if (cl.verdict == "refute" && link.direction == "contredit") ||
						   (cl.verdict == "confirme" && link.direction == "appuie") {link.pieceId}]
					_required: true & (len(_decisive) > 0)
				}
				// Invariant CUE 3 : un verdict "confirme" ou "refute" doit s'appuyer
				// sur au moins une pièce au palier "lu" ou "confronte" et ne peut pas
				// reposer uniquement sur l'étage "memoire".
				if cl.verdict == "confirme" || cl.verdict == "refute" {
					_readPieces: [for pid in cl.pieceIds if pieces[pid].status == "lu" || pieces[pid].status == "confronte" {pid}]
					_nonMemoire: [for pid in cl.pieceIds if pieces[pid].layer != "memoire" {pid}]
					_mustHaveRead:        true & (len(_readPieces) >= 1)
					_mustNotBeOnlyMemory: true & (len(_nonMemoire) >= 1)
				}
			}
		}
	}

	_checkTheses: {
		for tid, th in theses {
			(tid): {
				supports: [for pid in th.supportingPieceIds {pieces[pid].id}]
				if th.genealogy != _|_ {
					_obs: th.genealogy.observations
					_supports: [for _, o in _obs {o.pieceId}]
					_covered: [for pid in th.supportingPieceIds {true & list.Contains(_supports, pid)}]
					_anchor: true & list.Contains(th.supportingPieceIds, _obs[th.genealogy.exclude].pieceId)
					_sources: {
						for oid, o in _obs {
							(oid): {
								found: true & list.Contains(_pieceIdsSorted, o.pieceId)
								if o.account != _|_ {
									_linkedEvents: [for e, ev in events if list.Contains(ev.evidencePieceIds, o.pieceId) {e}]
									record:  true & list.Contains(_linkedEvents, o.account.recordEvent)
									subject: true & list.Contains(_linkedEvents, o.account.subjectEvent)
								}
							}
						}
					}
				}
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

	_pieceIdsSorted: list.SortStrings([for pid, _ in pieces {pid}])
}
