package schema

// Une relation n'implique pas la suivante. Le rôle est celui du passage,
// pas une qualification globale de la pièce.
#InfluenceObservation: {
	pieceId: string & !=""
	role:    "contact" | "convergence" | "financement" | "dependance" | "coordination" | "instruction" | "controle" | "objection" |
		"versement" | "budget" | "attribution" | "demande" | "decision" | "effet"
	locator: string & !=""
	page?:   int & >=1
	marker:  string & !=""
	reading: string & !=""
}

#Influence: {
	kind:        "part_budget" | "influence"
	question:    string & !=""
	limit:       string & !=""
	alternative: string & !=""
	test:        string & !=""
	observations: [string]: #InfluenceObservation
	if kind == "part_budget" {
		rebattet?: #Rebattet
		if rebattet != _|_ {
			observations: rebattet: {role: "budget"}
		}
		observations: [string]: {role: !="demande" & !="decision" & !="effet"}
	}
	if kind == "influence" {
		observations: [string]: {role: !="versement" & !="budget" & !="attribution"}
	}
}

// Reconstitution du changement de périmètre chez Aldrich, pas de la part CIA.
#Rebattet: {
	unit:             "GBP"
	usFunds:          int & >0 & <=adjustedSpending
	spending:         int & >0
	priorFunds:       int & >0 & <spending
	adjustedSpending: spending - priorFunds
	// Dixième de point le plus proche, sur des montants déjà approximatifs.
	shareTenths:         div(2000*usFunds + spending, 2*spending)
	adjustedShareTenths: div(2000*usFunds + adjustedSpending, 2*adjustedSpending)
}
