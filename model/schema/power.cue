package schema

// Deux rapports de grandeurs homogènes, ni taux de présence ni part des voix.
#AssemblyEstimate: {
	pieceId:      string & !=""
	holders:      int & >0
	members:      int & >0 & <=holders
	shares:       int & >=holders
	represented:  int & >=members & <=shares
	memberTenths: div(2000*members + holders, 2*holders)
	shareTenths:  div(2000*represented + shares, 2*shares)
}

#PowerLink: {
	// Année du repère documentaire ; la date précise reste dans le localisateur.
	year: int & >=1000 & <=9999
	through?: int & >=year & <=9999
	pieceId: string & !=""
	role:    "regle" | "compte" | "vote" | "mention" | "piste" | "registre" | "presence" | "paiement" | "parente" | "concertation" | "estimation"
	marker:  string & !=""
	locator: string & !=""
	reading: string & !=""
	if role == "regle" || role == "mention" {
		page: int & >0
	}
}

#PowerQuestion: {
	question: string & !=""
	answer:   string & !=""
	next:     string & !=""
	links:    [#PowerLink, ...#PowerLink]
}

// Une participation relie une personne à un acte, pas à tous les autres noms de la pièce.
#Participation: {
	name: string & !=""
	role: string & !=""
	marker: string & !=""
	occupation?: "banquier" | "négociant" | "ancien négociant" | "notaire"
}

#AtlasEntry: {
	eventId: string & !=""
	start: #IsoDate
	end: #IsoDate
	_order: true & (start <= end)
	kind: "nomination" | "correspondance" | "association" | "titres_rapportes" | "audience" | "vote"
	title: string & !=""
	limit: string & !=""
	pieceId: string & !=""
	locator: string & !=""
	participants: [#Participation, ...#Participation]
	if kind == "nomination" {
		page: int & >0
		participants: [...{
			role: "régent" | "censeur"
			occupation: string
		}]
	}
}

#PowerInquiry: {
	atlas: [#AtlasEntry, ...#AtlasEntry]
	estimate: #AssemblyEstimate
	cases: {
		capital: #PowerQuestion & {links: [...{role: "compte" | "piste" | "registre" | "estimation"}]}
		scrutin: #PowerQuestion & {links: [...{role: "regle" | "presence"}]}
		conseil: #PowerQuestion & {links: [...{role: "regle" | "vote"}]}
		tresor: #PowerQuestion & {links: [...{role: "vote" | "regle" | "paiement"}]}
		familles: #PowerQuestion & {links: [...{role: "mention" | "piste" | "parente" | "concertation"}]}
	}
}
