package schema

import (
	"list"
	"strings"
)

#Input: {
	pieceId: string & !=""
	locator: string & !=""
	status:  #Status
}

// Le dénominateur est le nominal en livres papier, jamais une valeur de marché.
#MetalConversion: {
	kind:           "simulation"
	rowId:          int & >0
	date:           #IsoDate
	department:     string & =~"^[0-9]{2}$"
	rateDepartment: string & =~"^[0-9]{2}$"
	reference:      "nominal"
	nominalLivres:  int & >0
	inputs: {
		acte:          #Input
		bareme:        #Input
		versements?:   #Input
		comparable?:   #Input
		cessionNette?: #Input
	}
	periods: [=~"^[0-9]{4}-(0[1-9]|1[0-2])$"]: {
		label:   string & !=""
		lowBps:  int & >0 & <=10000
		highBps: int & >=lowBps & <=10000
		// Calcul exact en points de base. Arrondi à la livre la plus proche, demi vers le haut.
		bounds: [for rate in [lowBps, highBps] {
			bps:     rate
			metal:   nominalLivres * rate / 10000
			rounded: div(nominalLivres*rate+5000, 10000)
			gapBps:  10000 - rate
		}]
	}
	mainPeriod: string & =~"^[0-9]{4}-(0[1-9]|1[0-2])$"
	_main:      true & list.Contains([for month, _ in periods {month}], mainPeriod)
	_sameMonth: true & strings.HasPrefix(date, mainPeriod)
	limit:      string & !=""
}
