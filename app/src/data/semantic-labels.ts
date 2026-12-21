import type { SemanticEvent } from "../generated/semanticIndex.ts"

export const RELATION_KIND_LABELS: Readonly<Record<string, string>> = {
  all: "Toutes",
  assistant_to: "Assistant de",
  targets_for_arrest: "Cible d'arrestation",
  hunts: "Traque",
  finances: "Finance",
  recruits: "Recrute",
  protects: "Protège",
  opposes: "S'oppose à",
  collaborates_with: "Collabore avec"
}

export const CERTAINTY_LABELS: Readonly<Record<SemanticEvent["certainty"], string>> = {
  established: "Établi",
  probable: "Probable",
  alleged: "Allégué"
}
