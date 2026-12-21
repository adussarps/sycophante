package schema

import "list"

// Le repère et le fragment portent sur la fiche locale, pas nécessairement sur l’original.
#Transmission: {
	pieceId: string & !=""
	label:   string & !=""
	locator: string & !=""
	marker:  string & !=""
	kind:    "origine_inconnue" | "repere" | "copie" | "traduction" | "citation" | "transmission"
	if kind != "origine_inconnue" && kind != "repere" {
		parent: string & !=""
	}
	account?: {
		recordEvent:  string & !=""
		subjectEvent: string & !="" & !=recordEvent
	}
}

#Genealogy: {
	exclude: string & !=""
	observations: [string]: #Transmission
	_ids: [for id, _ in observations {id}]
	_target: true & list.Contains(_ids, exclude)
	_edges: {
		for id, obs in observations if obs.parent != _|_ {
			(id): true & (obs.parent != id) & list.Contains(_ids, obs.parent)
		}
	}
}
