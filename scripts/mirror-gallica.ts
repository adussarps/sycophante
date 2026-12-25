#!/usr/bin/env bun
/**
 * scripts/mirror-gallica.ts
 *
 * Miroir local résilient des planches Gallica (BnF) et de leurs éditions
 * publiques vérifiées (Internet Archive, Persée) en WebP optimisé + vignette 480 px
 * sous `archives/facsimiles/` (suivis par Git LFS conformément à `.gitattributes`).
 *
 * Usage (depuis `app/` ou la racine) :
 *   bun scripts/mirror-gallica.ts
 *   bun scripts/mirror-gallica.ts --only=BF-010,BF-011,BF-024 --update-pieces
 *   bun scripts/mirror-gallica.ts --source=gallica --force
 *   bun scripts/mirror-gallica.ts --dry-run
 */

import { spawnSync } from "node:child_process"
import {
  existsSync,
  mkdirSync,
  readFileSync,
  renameSync,
  rmSync,
  statSync,
  writeFileSync
} from "node:fs"
import { tmpdir } from "node:os"
import { join, resolve } from "node:path"

const ROOT = resolve(import.meta.dir, "..")
const ARCHIVES_DIR = join(ROOT, "archives")
const FACSIMILES_DIR = join(ARCHIVES_DIR, "facsimiles")
const THUMBS_DIR = join(FACSIMILES_DIR, "thumbs")
const PIECES_DIR = join(ARCHIVES_DIR, "pieces")

const USER_AGENT =
  "Mozilla/5.0 (compatible; SycophanteArchiveMirror/1.0; +https://github.com/adussarps/sycophante)"
const FULL_MAX_WIDTH = 1400
const THUMB_MAX_WIDTH = 480
const MIN_IMAGE_BYTES = 8 * 1024
const MAX_IMAGE_BYTES = 25 * 1024 * 1024
const REQUEST_TIMEOUT_MS = 25_000
const POLITE_DELAY_MS = 750

export interface GallicaTarget {
  readonly ark: string
  readonly folio: number
  readonly pageUrl: string
}

export interface PublicMirrorTarget {
  readonly provider: "archive" | "persee" | "erara" | "wikimedia"
  readonly label: string
  readonly imageUrl: string
  readonly pageUrl: string
}

export interface MirrorPlateSpec {
  readonly pieceId: string
  readonly mediaId: string
  readonly slug: string
  readonly label: string
  readonly caption: string
  readonly page: number
  readonly gallica: GallicaTarget
  readonly fallbackMirror?: PublicMirrorTarget
}

const humanite = ({ pieceId, ark, page, label }: {
  readonly pieceId: string
  readonly ark: string
  readonly page: number
  readonly label: string
}): MirrorPlateSpec => ({
  pieceId,
  mediaId: `scan-humanite-${ark}`,
  slug: `${pieceId.toLowerCase()}-humanite-${ark}`,
  label,
  caption: `${label} (BnF Gallica, ark:/12148/${ark}, vue ${page}).`,
  page,
  gallica: {
    ark: `ark:/12148/${ark}`,
    folio: page,
    pageUrl: `https://gallica.bnf.fr/ark:/12148/${ark}/f${page}.item`
  }
})

/**
 * Manifeste exhaustif des planches Gallica du corpus.
 *
 * - L'endpoint prioritaire est l'API officielle IIIF v3 de la BnF (`openapi.bnf.fr`,
 *   sans filtrage Cloudflare), suivi en repli de `gallica.bnf.fr/iiif/` puis, pour
 *   les éditions domaine public disponibles hors BnF, d'un miroir public vérifié
 *   (Internet Archive ou Persée).
 */
export const GALLICA_MIRROR_MANIFEST: ReadonlyArray<MirrorPlateSpec> = [
  // PRE-001 — Lettres patentes du 2 mai 1716 (Banque générale de John Law)
  {
    pieceId: "PRE-001",
    mediaId: "scan-law-1716-p100",
    slug: "pre-001-law-1716-p100",
    label: "Lettres patentes du 2 mai 1716 — intitulé (Isambert t. XXI, p. 100)",
    caption:
      "Lettres patentes du 2 mai 1716 (N° 57) portant privilège au sieur Law d'établir une banque générale — Recueil général des anciennes lois françaises (Isambert, t. XXI, p. 100). Original BnF Gallica : ark:/12148/bd6t54204102p.",
    page: 100,
    gallica: {
      ark: "ark:/12148/bd6t54204102p",
      folio: 1,
      pageUrl: "https://gallica.bnf.fr/ark:/12148/bd6t54204102p/f1.item"
    },
    fallbackMirror: {
      provider: "archive",
      label: "Internet Archive — Isambert t. XXI (1716–1737), p. 100",
      imageUrl: "https://archive.org/download/recueilgnral21fran/page/leaf112_w1400.jpg",
      pageUrl: "https://archive.org/details/recueilgnral21fran/page/100/mode/1up"
    }
  },
  {
    pieceId: "PRE-001",
    mediaId: "scan-law-1716-p101",
    slug: "pre-001-law-1716-p101",
    label: "Lettres patentes du 2 mai 1716 — préambule (Isambert t. XXI, p. 101)",
    caption:
      "Préambule des Lettres patentes du 2 mai 1716 exposant le projet de banque privée du sieur Law (Isambert, t. XXI, p. 101). Original BnF Gallica : ark:/12148/bd6t54204102p.",
    page: 101,
    gallica: {
      ark: "ark:/12148/bd6t54204102p",
      folio: 2,
      pageUrl: "https://gallica.bnf.fr/ark:/12148/bd6t54204102p/f2.item"
    },
    fallbackMirror: {
      provider: "archive",
      label: "Internet Archive — Isambert t. XXI (1716–1737), p. 101",
      imageUrl: "https://archive.org/download/recueilgnral21fran/page/leaf113_w1400.jpg",
      pageUrl: "https://archive.org/details/recueilgnral21fran/page/101/mode/1up"
    }
  },
  {
    pieceId: "PRE-001",
    mediaId: "scan-law-1716-p102",
    slug: "pre-001-law-1716-p102",
    label: "Lettres patentes du 2 mai 1716 — écus de banque invariables (p. 102)",
    caption:
      "Dispositif des Lettres patentes du 2 mai 1716 autorisant les billets en « écus d'espèces du poids et titre de ce jour » (Isambert, t. XXI, p. 102). Original BnF Gallica : ark:/12148/bd6t54204102p.",
    page: 102,
    gallica: {
      ark: "ark:/12148/bd6t54204102p",
      folio: 3,
      pageUrl: "https://gallica.bnf.fr/ark:/12148/bd6t54204102p/f3.item"
    },
    fallbackMirror: {
      provider: "archive",
      label: "Internet Archive — Isambert t. XXI (1716–1737), p. 102",
      imageUrl: "https://archive.org/download/recueilgnral21fran/page/leaf114_w1400.jpg",
      pageUrl: "https://archive.org/details/recueilgnral21fran/page/102/mode/1up"
    }
  },

  // PRE-003 — Journal d'E.-J.-F. Barbier, Chronique de la Régence, t. I (1857)
  {
    pieceId: "PRE-003",
    mediaId: "scan-barbier-titre",
    slug: "pre-003-barbier-titre",
    label: "Journal de Barbier, t. I (1857) — page de titre",
    caption:
      "E.-J.-F. Barbier, Chronique de la Régence et du règne de Louis XV (1718–1763), t. I, Paris, Charpentier, 1857, page de titre. Référence Gallica : ark:/12148/bpt6k3048400j.",
    page: 1,
    gallica: {
      ark: "ark:/12148/bpt6k3048400j",
      folio: 1,
      pageUrl: "https://gallica.bnf.fr/ark:/12148/bpt6k3048400j/f1.item"
    },
    fallbackMirror: {
      provider: "archive",
      label: "Internet Archive — Barbier, Chronique de la Régence, t. I (1857)",
      imageUrl: "https://archive.org/download/chroniquedelar01barbuoft/page/leaf7_w1400.jpg",
      pageUrl: "https://archive.org/details/chroniquedelar01barbuoft/page/n7/mode/1up"
    }
  },
  {
    pieceId: "PRE-003",
    mediaId: "scan-barbier-p48",
    slug: "pre-003-barbier-p48",
    label: "Journal de Barbier, t. I — p. 48 (émeute du 17 juillet 1720)",
    caption:
      "Journal de Barbier, t. I (1857), p. 48 : « Hier, mercredi 17, la rue Vivienne fut remplie de quinze mille âmes… seize personnes d'étouffées avant cinq heures ». Référence Gallica : ark:/12148/bpt6k3048400j.",
    page: 48,
    gallica: {
      ark: "ark:/12148/bpt6k3048400j",
      folio: 48,
      pageUrl: "https://gallica.bnf.fr/ark:/12148/bpt6k3048400j/f48.item"
    },
    fallbackMirror: {
      provider: "archive",
      label: "Internet Archive — Barbier, Chronique de la Régence, t. I, p. 48",
      imageUrl: "https://archive.org/download/chroniquedelar01barbuoft/page/leaf64_w1400.jpg",
      pageUrl: "https://archive.org/details/chroniquedelar01barbuoft/page/48/mode/1up"
    }
  },
  {
    pieceId: "PRE-003",
    mediaId: "scan-barbier-p49",
    slug: "pre-003-barbier-p49",
    label: "Journal de Barbier, t. I — p. 49 (suite, Palais-Royal et Law)",
    caption:
      "Journal de Barbier, t. I (1857), p. 49 : suite de la journée du 17 juillet 1720 au Palais-Royal et attaque du carrosse de Law. Référence Gallica : ark:/12148/bpt6k3048400j.",
    page: 49,
    gallica: {
      ark: "ark:/12148/bpt6k3048400j",
      folio: 49,
      pageUrl: "https://gallica.bnf.fr/ark:/12148/bpt6k3048400j/f49.item"
    },
    fallbackMirror: {
      provider: "archive",
      label: "Internet Archive — Barbier, Chronique de la Régence, t. I, p. 49",
      imageUrl: "https://archive.org/download/chroniquedelar01barbuoft/page/leaf65_w1400.jpg",
      pageUrl: "https://archive.org/details/chroniquedelar01barbuoft/page/49/mode/1up"
    }
  },

  // PRE-005 — Caisse d'Escompte : Arrêt du 24 mars 1776 (Mirabeau 1785) & AP t. LXXII p. 701 (24 août 1793)
  {
    pieceId: "PRE-005",
    mediaId: "scan-arret-1776-p127",
    slug: "pre-005-arret-1776-p127",
    label: "Arrêt du 24 mars 1776 — intitulé (Mirabeau 1785, p. 127)",
    caption:
      "Arrêt du Conseil d'État du Roi portant établissement d'une Caisse d'Escompte, du 24 mars 1776 (in Mirabeau, De la Caisse d'escompte, 1785, Pièces justificatives, p. 127). Original BnF Gallica : ark:/12148/btv1b86150360.",
    page: 127,
    gallica: {
      ark: "ark:/12148/btv1b86150360",
      folio: 1,
      pageUrl: "https://gallica.bnf.fr/ark:/12148/btv1b86150360/f1.item"
    },
    fallbackMirror: {
      provider: "archive",
      label: "Internet Archive — Mirabeau, De la Caisse d'escompte (1785), p. 127",
      imageUrl: "https://archive.org/download/delacaissedescom00mira/page/leaf151_w1400.jpg",
      pageUrl: "https://archive.org/details/delacaissedescom00mira/page/127/mode/1up"
    }
  },
  {
    pieceId: "PRE-005",
    mediaId: "scan-arret-1776-p128",
    slug: "pre-005-arret-1776-p128",
    label: "Arrêt du 24 mars 1776 — art. Ier et II (Mirabeau 1785, p. 128)",
    caption:
      "Arrêt du Conseil du 24 mars 1776, art. Ier et II : société en commandite « Caisse d'Escompte » et escompte plafonné à 4 % l'an (Mirabeau, 1785, p. 128). Original BnF Gallica : ark:/12148/btv1b86150360.",
    page: 128,
    gallica: {
      ark: "ark:/12148/btv1b86150360",
      folio: 2,
      pageUrl: "https://gallica.bnf.fr/ark:/12148/btv1b86150360/f2.item"
    },
    fallbackMirror: {
      provider: "archive",
      label: "Internet Archive — Mirabeau, De la Caisse d'escompte (1785), p. 128",
      imageUrl: "https://archive.org/download/delacaissedescom00mira/page/leaf152_w1400.jpg",
      pageUrl: "https://archive.org/details/delacaissedescom00mira/page/128/mode/1up"
    }
  },
  {
    pieceId: "PRE-005",
    mediaId: "scan-ap-1793-p701",
    slug: "pre-005-ap-1793-p701",
    label: "Archives parlementaires t. LXXII, p. 701 — Décret du 24 août 1793",
    caption:
      "Archives parlementaires, t. LXXII (séance du 24 août 1793), p. 701 : rapport de Cambon et décret supprimant la Caisse d'escompte (art. 1er). Numérisation Persée / Référence Gallica : ark:/12148/bpt6k495339.",
    page: 701,
    gallica: {
      ark: "ark:/12148/bpt6k495339",
      folio: 701,
      pageUrl: "https://gallica.bnf.fr/ark:/12148/bpt6k495339/f701.item"
    },
    fallbackMirror: {
      provider: "persee",
      label: "Persée — Archives parlementaires, t. LXXII (1907), p. 701",
      imageUrl:
        "https://www.persee.fr/renderPage/arcpa_0000-0000_1907_num_72_1_47486_t1_0701_0000_3/arcpa_0000-0000_1907_num_72_1_T1_0701_0000_710.jpg",
      pageUrl:
        "https://www.persee.fr/doc/arcpa_0000-0000_1907_num_72_1_47486_t1_0701_0000_3"
    }
  },

  // BF-008 — Mollien, Mémoires d'un ministre du Trésor public, éd. Ch. Gomel, 1898, t. I
  {
    pieceId: "BF-008",
    mediaId: "scan-mollien-t1-titre",
    slug: "bf-008-mollien-t1-titre",
    label: "Mollien, Mémoires t. I (éd. Gomel, 1898) — page de titre",
    caption:
      "Nicolas-François Mollien, Mémoires d'un ministre du Trésor public (1780–1815), éd. Ch. Gomel, t. I, Paris, Guillaumin, 1898, page de titre. Référence Gallica : ark:/12148/bpt6k39650z.",
    page: 1,
    gallica: {
      ark: "ark:/12148/bpt6k39650z",
      folio: 1,
      pageUrl: "https://gallica.bnf.fr/ark:/12148/bpt6k39650z/f1.item"
    },
    fallbackMirror: {
      provider: "archive",
      label: "Internet Archive — Mollien, Mémoires t. I (Guillaumin, 1898)",
      imageUrl: "https://archive.org/download/mmoiresdunmini01molluoft/page/leaf9_w1400.jpg",
      pageUrl: "https://archive.org/details/mmoiresdunmini01molluoft/page/n9/mode/1up"
    }
  },
  {
    pieceId: "BF-008",
    mediaId: "scan-mollien-t1-p1",
    slug: "bf-008-mollien-t1-p1",
    label: "Mollien, Mémoires t. I (1898) — p. 1 (ouverture)",
    caption:
      "Mollien, Mémoires d'un ministre du Trésor public, t. I (éd. Ch. Gomel, 1898), p. 1. Référence Gallica : ark:/12148/bpt6k39650z.",
    page: 1,
    gallica: {
      ark: "ark:/12148/bpt6k39650z",
      folio: 33,
      pageUrl: "https://gallica.bnf.fr/ark:/12148/bpt6k39650z/f33.item"
    },
    fallbackMirror: {
      provider: "archive",
      label: "Internet Archive — Mollien, Mémoires t. I (1898), p. 1",
      imageUrl: "https://archive.org/download/mmoiresdunmini01molluoft/page/leaf33_w1400.jpg",
      pageUrl: "https://archive.org/details/mmoiresdunmini01molluoft/page/1/mode/1up"
    }
  },

  // BF-010 — Gabriel Ramon, Histoire de la Banque de France (Grasset, 1929)
  {
    pieceId: "BF-010",
    mediaId: "scan-ramon-titre",
    slug: "bf-010-ramon-1929-titre",
    label: "Gabriel Ramon (1929) — page de titre (Gallica f° 25)",
    caption:
      "Gabriel Ramon, Histoire de la Banque de France d'après les sources originales, Paris, Bernard Grasset, 1929, page de titre (BnF Gallica ark:/12148/bpt6k10021998, f° 25).",
    page: 1,
    gallica: {
      ark: "ark:/12148/bpt6k10021998",
      folio: 25,
      pageUrl: "https://gallica.bnf.fr/ark:/12148/bpt6k10021998/f25.item"
    }
  },

  // BF-011 — Émile Moreau, Souvenirs d'un gouverneur (1954)
  {
    pieceId: "BF-011",
    mediaId: "scan-moreau-titre",
    slug: "bf-011-moreau-1954-titre",
    label: "Émile Moreau (1954) — page de titre (Gallica f° 5)",
    caption:
      "Émile Moreau, Souvenirs d'un gouverneur de la Banque de France : histoire de la stabilisation du franc (1926–1928), préface de Jacques Rueff, Paris, M.-Th. Génin, 1954, page de titre (BnF Gallica ark:/12148/bpt6k922465, f° 5).",
    page: 1,
    gallica: {
      ark: "ark:/12148/bpt6k922465",
      folio: 5,
      pageUrl: "https://gallica.bnf.fr/ark:/12148/bpt6k922465/f5.item"
    }
  },
  {
    pieceId: "BF-011",
    mediaId: "scan-moreau-p1",
    slug: "bf-011-moreau-1954-p1",
    label: "Émile Moreau (1954) — p. 1 (Chapitre I, 24 juin 1926)",
    caption:
      "Émile Moreau, Souvenirs d'un gouverneur de la Banque de France (1954), Chapitre premier « Prise de contact (24 juin au 22 juillet 1926) », p. 1 (BnF Gallica ark:/12148/bpt6k922465, f° 21).",
    page: 1,
    gallica: {
      ark: "ark:/12148/bpt6k922465",
      folio: 21,
      pageUrl: "https://gallica.bnf.fr/ark:/12148/bpt6k922465/f21.item"
    }
  },

  // BF-024 — Gabriel Ramon (1929), chap. I, pp. 9–11 (f° 29–31)
  {
    pieceId: "BF-024",
    mediaId: "scan-ramon-p9",
    slug: "bf-024-ramon-1929-p9",
    label: "Gabriel Ramon (1929), chap. I — p. 9 (Law, f° 29)",
    caption:
      "Gabriel Ramon, Histoire de la Banque de France (Grasset, 1929), Chapitre premier « Établissements ayant précédé la Banque de France — Le Système de Law », p. 9 (BnF Gallica ark:/12148/bpt6k10021998/f29).",
    page: 9,
    gallica: {
      ark: "ark:/12148/bpt6k10021998",
      folio: 29,
      pageUrl: "https://gallica.bnf.fr/ark:/12148/bpt6k10021998/f29.item"
    }
  },
  {
    pieceId: "BF-024",
    mediaId: "scan-ramon-p10",
    slug: "bf-024-ramon-1929-p10",
    label: "Gabriel Ramon (1929), chap. I — p. 10 (Caisse d'Escompte 1776–1783, f° 30)",
    caption:
      "Gabriel Ramon, Histoire de la Banque de France (Grasset, 1929), chap. I, p. 10 : circulation de la Caisse d'Escompte (1 M en janv. 1778 à >40 M en 1783) et panique d'août 1783 (BnF Gallica ark:/12148/bpt6k10021998/f30).",
    page: 10,
    gallica: {
      ark: "ark:/12148/bpt6k10021998",
      folio: 30,
      pageUrl: "https://gallica.bnf.fr/ark:/12148/bpt6k10021998/f30.item"
    }
  },
  {
    pieceId: "BF-024",
    mediaId: "scan-ramon-p11",
    slug: "bf-024-ramon-1929-p11",
    label: "Gabriel Ramon (1929), chap. I — p. 11 (bilan 265 M prêtés, f° 31)",
    caption:
      "Gabriel Ramon, Histoire de la Banque de France (Grasset, 1929), chap. I, p. 11 : liquidation sous la Révolution et bilan de 265 M prêtés au Gouvernement (BnF Gallica ark:/12148/bpt6k10021998/f31).",
    page: 11,
    gallica: {
      ark: "ark:/12148/bpt6k10021998",
      folio: 31,
      pageUrl: "https://gallica.bnf.fr/ark:/12148/bpt6k10021998/f31.item"
    }
  },
  humanite({ pieceId: "FUS-033", ark: "bpt6k407917h", page: 2, label: "L’Humanité, 22 août 1944 — Le Parti dans sa maison ! et bulletin d’adhésion" }),
  humanite({ pieceId: "FUS-047", ark: "bpt6k407927v", page: 1, label: "L’Humanité, 1er septembre 1944 — les morts du comité central, en haut à gauche" }),
  humanite({ pieceId: "FUS-048", ark: "bpt6k407927v", page: 2, label: "L’Humanité, 1er septembre 1944 — Georges Cogniot, conclusion du compte rendu" }),
  humanite({ pieceId: "FUS-031", ark: "bpt6k407929m", page: 2, label: "L’Humanité, 3 septembre 1944 — intervention de Bossus, sous la photo à gauche" }),
  humanite({ pieceId: "FUS-032", ark: "bpt6k4079342", page: 2, label: "L’Humanité, 8 septembre 1944 — conclusion du rapport de Duclos, au centre" }),
  humanite({ pieceId: "FUS-018", ark: "bpt6k407938k", page: 2, label: "L’Humanité, 12 septembre 1944 — bulletin en bas à gauche" }),
  humanite({ pieceId: "FUS-019", ark: "bpt6k4079499", page: 2, label: "L’Humanité, 24–25 septembre 1944 — André Marty à Belleville et bulletin d’adhésion" }),
  humanite({ pieceId: "FUS-020", ark: "bpt6k4079520", page: 1, label: "L’Humanité, 28 septembre 1944 — éditorial de Marcel Cachin à gauche" }),
  humanite({ pieceId: "FUS-028", ark: "bpt6k407962b", page: 2, label: "L’Humanité, 10 octobre 1944 — L’émouvant cortège, troisième colonne" }),
  humanite({ pieceId: "FUS-029", ark: "bpt6k407963q", page: 2, label: "L’Humanité, 11 octobre 1944 — revue de presse, cinquième colonne" }),
  humanite({ pieceId: "FUS-030", ark: "bpt6k4079808", page: 2, label: "L’Humanité, 31 octobre 1944 — déclaration d’André Tollet, sixième colonne" }),
  humanite({ pieceId: "FUS-021", ark: "bpt6k4079821", page: 2, label: "L’Humanité, 2 novembre 1944 — Au Cimetière d’Ivry, cinquième colonne" }),
  humanite({ pieceId: "FUS-027", ark: "bpt6k407989p", page: 1, label: "L’Humanité, 10 novembre 1944 — les deux articles voisins, à droite" })
]

type SourceMode = "auto" | "gallica" | "mirror"

interface CliOptions {
  readonly only: ReadonlySet<string> | null
  readonly source: SourceMode
  readonly force: boolean
  readonly dryRun: boolean
  readonly updatePieces: boolean
}

const parseCli = (argv: ReadonlyArray<string>): CliOptions => {
  let only: Set<string> | null = null
  let source: SourceMode = "auto"
  let force = false
  let dryRun = false
  let updatePieces = false

  for (const arg of argv) {
    if (arg.startsWith("--only=")) {
      only = new Set(
        arg
          .slice("--only=".length)
          .split(",")
          .map((s) => s.trim().toUpperCase())
          .filter(Boolean)
      )
    } else if (arg.startsWith("--source=")) {
      const val = arg.slice("--source=".length)
      if (val === "auto" || val === "gallica" || val === "mirror") {
        source = val
      } else {
        throw new Error(`Option --source invalide : "${val}" (attendu : auto|gallica|mirror)`)
      }
    } else if (arg === "--force") {
      force = true
    } else if (arg === "--dry-run") {
      dryRun = true
    } else if (arg === "--update-pieces") {
      updatePieces = true
    } else if (arg === "--help" || arg === "-h") {
      console.log(`Usage: bun scripts/mirror-gallica.ts [options]
  --only=ID1,ID2     Limiter à certains identifiants de pièces (ex. --only=BF-010,BF-011,BF-024)
  --source=MODE      auto (défaut : Gallica puis miroir public vérifié) | gallica | mirror
  --force            Retélécharger même si le WebP local existe déjà
  --dry-run          Afficher le plan sans rien télécharger ni modifier
  --update-pieces    Injecter les planches téléchargées en tête de media: dans archives/pieces/<ID>.md`)
      process.exit(0)
    }
  }

  return { only, source, force, dryRun, updatePieces }
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))

const isLfsPointer = (filePath: string): boolean => {
  if (!existsSync(filePath)) return false
  const st = statSync(filePath)
  if (st.size > 512) return false
  return readFileSync(filePath, "utf8").startsWith("version https://git-lfs.github.com/spec/v1")
}

const isValidExistingBinary = (filePath: string): boolean =>
  existsSync(filePath) && !isLfsPointer(filePath) && statSync(filePath).size >= 4096

type ImageMagic = "jpeg" | "png" | "webp" | "invalid"

const detectImageMagic = (buf: Uint8Array): ImageMagic => {
  if (buf.length < 12) return "invalid"
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return "jpeg"
  if (buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) return "png"
  if (
    buf[0] === 0x52 &&
    buf[1] === 0x49 &&
    buf[2] === 0x46 &&
    buf[3] === 0x46 &&
    buf[8] === 0x57 &&
    buf[9] === 0x45 &&
    buf[10] === 0x42 &&
    buf[11] === 0x50
  ) {
    return "webp"
  }
  return "invalid"
}

const looksLikeHtmlOrError = (buf: Uint8Array): string | null => {
  const head = new TextDecoder("utf-8", { fatal: false }).decode(buf.subarray(0, 600)).toLowerCase()
  if (head.includes("attention required") && head.includes("cloudflare")) {
    return "Cloudflare WAF 403 (IP bloquée)"
  }
  if (head.includes("sorry, you have been blocked")) {
    return "Cloudflare WAF 403 (Sorry, you have been blocked)"
  }
  if (head.includes("captcha") || head.includes("cf-challenge")) {
    return "Défi anti-robot / captcha"
  }
  if (head.includes("<!doctype html") || head.includes("<html") || head.includes("<?xml")) {
    return "Réponse HTML/XML au lieu d'une image binaire"
  }
  return null
}

interface FetchImageResult {
  readonly ok: boolean
  readonly bytes?: Uint8Array
  readonly ext?: "jpg" | "png" | "webp"
  readonly status?: number
  readonly reason?: string
  readonly cloudflareBlocked?: boolean
}

const fetchImageWithRetry = async (url: string, maxAttempts = 5): Promise<FetchImageResult> => {
  let lastReason = "erreur inconnue"
  let lastStatus: number | undefined

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)
    try {
      const res = await fetch(url, {
        headers: {
          "User-Agent": USER_AGENT,
          Accept: "image/webp,image/jpeg,image/png,image/*;q=0.8,*/*;q=0.1",
          "Accept-Language": "fr-FR,fr;q=0.9"
        },
        redirect: "follow",
        signal: controller.signal
      })
      clearTimeout(timer)
      lastStatus = res.status

      const ct = (res.headers.get("content-type") ?? "").toLowerCase()
      const arrBuf = await res.arrayBuffer()
      const bytes = new Uint8Array(arrBuf)

      if (res.status === 403) {
        const htmlReason = looksLikeHtmlOrError(bytes)
        if (htmlReason || ct.includes("text/html")) {
          return {
            ok: false,
            status: 403,
            cloudflareBlocked: true,
            reason: htmlReason ?? "HTTP 403 HTML (filtrage anti-robot)"
          }
        }
      }

      if (res.status === 429 || res.status >= 500) {
        lastReason = `HTTP ${res.status} (${ct || "sans content-type"})`
        if (attempt < maxAttempts) {
          await sleep(2500 * attempt)
          continue
        }
        return { ok: false, status: res.status, reason: lastReason }
      }

      if (!res.ok) {
        return { ok: false, status: res.status, reason: `HTTP ${res.status}` }
      }

      const htmlErr = looksLikeHtmlOrError(bytes)
      if (htmlErr || ct.includes("text/html") || ct.includes("application/xml")) {
        return {
          ok: false,
          status: res.status,
          reason: htmlErr ?? `Content-Type non-image (${ct})`
        }
      }

      if (bytes.length < MIN_IMAGE_BYTES) {
        return {
          ok: false,
          status: res.status,
          reason: `Image trop petite (${bytes.length} octets < ${MIN_IMAGE_BYTES})`
        }
      }
      if (bytes.length > MAX_IMAGE_BYTES) {
        return {
          ok: false,
          status: res.status,
          reason: `Image trop volumineuse (${Math.round(bytes.length / 1024 / 1024)} Mo)`
        }
      }

      const magic = detectImageMagic(bytes)
      if (magic === "invalid") {
        return {
          ok: false,
          status: res.status,
          reason: "Signature binaire invalide (ni JPEG, ni PNG, ni WebP)"
        }
      }

      return {
        ok: true,
        bytes,
        ext: magic === "jpeg" ? "jpg" : magic,
        status: res.status
      }
    } catch (err) {
      clearTimeout(timer)
      lastReason = err instanceof Error ? err.message : String(err)
      if (attempt < maxAttempts) {
        await sleep(1500 * Math.pow(2, attempt - 1))
        continue
      }
    }
  }

  return { ok: false, status: lastStatus, reason: lastReason }
}

type ImageConverter = "ffmpeg" | "magick" | "cwebp" | "pillow"

const detectImageConverter = (): ImageConverter => {
  const encoders = spawnSync("ffmpeg", ["-hide_banner", "-encoders"], { encoding: "utf8" })
  if (encoders.status === 0 && /\blibwebp\b/.test(encoders.stdout)) return "ffmpeg"
  for (const bin of ["magick", "cwebp"] as const) {
    const res = spawnSync("which", [bin], { stdio: "ignore" })
    if (res.status === 0) return bin
  }
  const pillow = spawnSync("python3", ["-c", "from PIL import features; exit(not features.check('webp'))"], { stdio: "ignore" })
  if (pillow.status === 0) return "pillow"
  throw new Error("Encodeur WebP requis : ffmpeg avec libwebp, magick, cwebp ou Python avec Pillow.")
}

const convertToWebpPair = (
  converter: ImageConverter,
  rawBytes: Uint8Array,
  ext: "jpg" | "png" | "webp",
  fullDest: string,
  thumbDest: string
): { readonly fullKb: number; readonly thumbKb: number } => {
  const workDir = join(tmpdir(), `sycophante-mirror-${process.pid}-${Date.now()}`)
  mkdirSync(workDir, { recursive: true })
  const srcPath = join(workDir, `input.${ext}`)
  const fullTmp = join(workDir, "full.webp")
  const thumbTmp = join(workDir, "thumb.webp")

  try {
    writeFileSync(srcPath, rawBytes)

    const run = (cmd: string, args: Array<string>) => {
      const r = spawnSync(cmd, args, { encoding: "utf8" })
      if (r.status !== 0) {
        throw new Error(`${cmd} a échoué (code ${r.status}) : ${r.stderr.slice(0, 300)}`)
      }
    }

    if (converter === "ffmpeg") {
      run("ffmpeg", [
        "-y",
        "-loglevel",
        "error",
        "-i",
        srcPath,
        "-vf",
        `scale='min(${FULL_MAX_WIDTH},iw)':-1`,
        "-c:v",
        "libwebp",
        "-quality",
        "82",
        "-compression_level",
        "5",
        fullTmp
      ])
      run("ffmpeg", [
        "-y",
        "-loglevel",
        "error",
        "-i",
        srcPath,
        "-vf",
        `scale='min(${THUMB_MAX_WIDTH},iw)':-1`,
        "-c:v",
        "libwebp",
        "-quality",
        "76",
        "-compression_level",
        "5",
        thumbTmp
      ])
    } else if (converter === "pillow") {
      run("python3", ["-c", `import sys
from PIL import Image
with Image.open(sys.argv[1]) as image:
    for dest, width, quality in [(sys.argv[2], ${FULL_MAX_WIDTH}, 82), (sys.argv[3], ${THUMB_MAX_WIDTH}, 76)]:
        frame = image.copy()
        frame.thumbnail((width, image.height), Image.Resampling.LANCZOS)
        frame.save(dest, quality=quality, method=5)`, srcPath, fullTmp, thumbTmp])
    } else if (converter === "magick") {
      run("magick", [srcPath, "-resize", `${FULL_MAX_WIDTH}x>`, "-quality", "82", fullTmp])
      run("magick", [srcPath, "-resize", `${THUMB_MAX_WIDTH}x>`, "-quality", "76", thumbTmp])
    } else {
      run("cwebp", ["-quiet", "-q", "82", "-resize", String(FULL_MAX_WIDTH), "0", srcPath, "-o", fullTmp])
      run("cwebp", ["-quiet", "-q", "76", "-resize", String(THUMB_MAX_WIDTH), "0", srcPath, "-o", thumbTmp])
    }

    const fullSize = statSync(fullTmp).size
    const thumbSize = statSync(thumbTmp).size
    if (fullSize < 4096 || thumbSize < 1024) {
      throw new Error(`WebP généré anormalement petit (full=${fullSize} o, thumb=${thumbSize} o)`)
    }

    mkdirSync(FACSIMILES_DIR, { recursive: true })
    mkdirSync(THUMBS_DIR, { recursive: true })
    renameSync(fullTmp, fullDest)
    renameSync(thumbTmp, thumbDest)

    return {
      fullKb: Math.round(fullSize / 1024),
      thumbKb: Math.round(thumbSize / 1024)
    }
  } finally {
    rmSync(workDir, { recursive: true, force: true })
  }
}

const yamlQuote = (s: string): string => JSON.stringify(s)

const injectLocalMediaIntoPiece = (
  pieceId: string,
  plates: ReadonlyArray<MirrorPlateSpec>
): boolean => {
  const mdPath = join(PIECES_DIR, `${pieceId}.md`)
  if (!existsSync(mdPath)) return false

  const raw = readFileSync(mdPath, "utf8")
  const fmMatch = raw.match(/^(---\r?\n)([\s\S]*?)(\r?\n---)/)
  if (!fmMatch) return false

  let fmBody = fmMatch[2]!
  const existingIds = new Set(
    [...fmBody.matchAll(/^\s{2}-\s+id:\s*["']?([^"'\r\n]+)["']?/gm)].map((m) => m[1]!)
  )

  const newPlates = plates.filter((p) => {
    const fullPath = join(FACSIMILES_DIR, `${p.slug}.webp`)
    return !existingIds.has(p.mediaId) && isValidExistingBinary(fullPath)
  })
  if (newPlates.length === 0) return false

  const blockLines: Array<string> = []
  for (const p of newPlates) {
    blockLines.push(`  - id: ${yamlQuote(p.mediaId)}`)
    blockLines.push(`    kind: "facsimile"`)
    blockLines.push(`    file: ${yamlQuote(`${p.slug}.webp`)}`)
    blockLines.push(`    thumb: ${yamlQuote(`thumbs/${p.slug}.webp`)}`)
    blockLines.push(`    label: ${yamlQuote(p.label)}`)
    blockLines.push(`    caption: ${yamlQuote(p.caption)}`)
    blockLines.push(`    page: ${p.page}`)
    blockLines.push(`    external_url: ${yamlQuote(p.gallica.pageUrl)}`)
  }
  const injected = blockLines.join("\n")

  if (/^media:\s*$/m.test(fmBody)) {
    fmBody = fmBody.replace(/^media:\s*$/m, `media:\n${injected}`)
  } else {
    fmBody = `${fmBody}\nmedia:\n${injected}`
  }

  const updated = `${fmMatch[1]}${fmBody}${fmMatch[3]}${raw.slice(fmMatch[0].length)}`
  writeFileSync(mdPath, updated, "utf8")
  return true
}

const main = async () => {
  const opts = parseCli(process.argv.slice(2))
  const targets = opts.only
    ? GALLICA_MIRROR_MANIFEST.filter((p) => opts.only!.has(p.pieceId))
    : GALLICA_MIRROR_MANIFEST

  if (targets.length === 0) {
    console.error("Aucune planche ne correspond au filtre demandé.")
    process.exit(1)
  }

  if (opts.dryRun) {
    console.log(`Plan mirror-gallica (${targets.length} planches, source=${opts.source}) :`)
    for (const t of targets) {
      const fullPath = join(FACSIMILES_DIR, `${t.slug}.webp`)
      const state = isValidExistingBinary(fullPath) ? "EXISTE" : "À TÉLÉCHARGER"
      const mirrorInfo = t.fallbackMirror ? ` + miroir ${t.fallbackMirror.provider}` : " (Gallica seul)"
      console.log(
        `  [${state}] ${t.pieceId} · ${t.slug}.webp <- ${t.gallica.ark}/f${t.gallica.folio}${mirrorInfo}`
      )
    }
    return
  }

  const converter = detectImageConverter()
  console.log(
    `mirror-gallica : ${targets.length} planche(s) ciblée(s) · mode=${opts.source} · encodeur=${converter}`
  )

  let downloaded = 0
  let skipped = 0
  let blocked = 0
  let failed = 0
  let totalFullKb = 0
  let totalThumbKb = 0
  let gallicaCloudflareBlocked = false

  const succeededByPiece = new Map<string, Array<MirrorPlateSpec>>()

  for (const spec of targets) {
    const fullDest = join(FACSIMILES_DIR, `${spec.slug}.webp`)
    const thumbDest = join(THUMBS_DIR, `${spec.slug}.webp`)

    if (!opts.force && isValidExistingBinary(fullDest) && isValidExistingBinary(thumbDest)) {
      const fKb = Math.round(statSync(fullDest).size / 1024)
      const tKb = Math.round(statSync(thumbDest).size / 1024)
      console.log(`  [SKIP] ${spec.pieceId} · ${spec.slug}.webp déjà présent (${fKb} Ko + ${tKb} Ko)`)
      skipped++
      totalFullKb += fKb
      totalThumbKb += tKb
      continue
    }

    const cleanArk = spec.gallica.ark.replace(/^\/+/, "")
    const bnfOpenApiUrl = `https://openapi.bnf.fr/iiif/image/v3/${cleanArk}/f${spec.gallica.folio}/full/${FULL_MAX_WIDTH},/0/default.jpg`
    const gallicaUrl = `https://gallica.bnf.fr/iiif/${cleanArk}/f${spec.gallica.folio}/full/${FULL_MAX_WIDTH},/0/native.jpg`
    const candidates: Array<{ label: string; url: string; isGallicaLegacy: boolean }> = []

    if (opts.source === "gallica") {
      candidates.push({ label: "BnF OpenAPI IIIF v3", url: bnfOpenApiUrl, isGallicaLegacy: false })
      if (!gallicaCloudflareBlocked) {
        candidates.push({ label: "Gallica IIIF", url: gallicaUrl, isGallicaLegacy: true })
      }
    } else if (opts.source === "mirror") {
      if (spec.fallbackMirror) {
        candidates.push({
          label: spec.fallbackMirror.label,
          url: spec.fallbackMirror.imageUrl,
          isGallicaLegacy: false
        })
      }
    } else {
      candidates.push({ label: "BnF OpenAPI IIIF v3", url: bnfOpenApiUrl, isGallicaLegacy: false })
      if (!gallicaCloudflareBlocked) {
        candidates.push({ label: "Gallica IIIF", url: gallicaUrl, isGallicaLegacy: true })
      }
      if (spec.fallbackMirror) {
        candidates.push({
          label: spec.fallbackMirror.label,
          url: spec.fallbackMirror.imageUrl,
          isGallicaLegacy: false
        })
      }
    }

    let okResult: FetchImageResult | null = null
    let usedSource = ""
    let lastErr = "aucune source disponible"
    let wasBlocked = false

    for (const cand of candidates) {
      const res = await fetchImageWithRetry(cand.url)
      if (res.ok && res.bytes && res.ext) {
        okResult = res
        usedSource = cand.label
        break
      }
      lastErr = `${cand.label}: ${res.reason ?? "échec"}`
      if (cand.isGallicaLegacy && res.cloudflareBlocked) {
        gallicaCloudflareBlocked = true
        wasBlocked = true
      }
      await sleep(POLITE_DELAY_MS)
    }

    if (!okResult || !okResult.bytes || !okResult.ext) {
      if (wasBlocked || (gallicaCloudflareBlocked && !spec.fallbackMirror)) {
        console.warn(
          `  [BLOQUÉ] ${spec.pieceId} · ${spec.slug} — Gallica bloqué par Cloudflare 403 (aucun miroir public vérifié)`
        )
        blocked++
      } else {
        console.error(`  [ERREUR] ${spec.pieceId} · ${spec.slug} — ${lastErr}`)
        failed++
      }
      continue
    }

    try {
      const { fullKb, thumbKb } = convertToWebpPair(
        converter,
        okResult.bytes,
        okResult.ext,
        fullDest,
        thumbDest
      )
      console.log(
        `  [OK]   ${spec.pieceId} · ${spec.slug}.webp (${fullKb} Ko + vignette ${thumbKb} Ko) <- ${usedSource}`
      )
      downloaded++
      totalFullKb += fullKb
      totalThumbKb += thumbKb
      const arr = succeededByPiece.get(spec.pieceId) ?? []
      arr.push(spec)
      succeededByPiece.set(spec.pieceId, arr)
    } catch (err) {
      console.error(
        `  [ERREUR] ${spec.pieceId} · conversion WebP échouée : ${err instanceof Error ? err.message : String(err)}`
      )
      failed++
    }

    await sleep(POLITE_DELAY_MS)
  }

  if (opts.updatePieces && succeededByPiece.size > 0) {
    for (const [pieceId, plates] of succeededByPiece.entries()) {
      const changed = injectLocalMediaIntoPiece(pieceId, plates)
      if (changed) {
        console.log(`  [MD]   archives/pieces/${pieceId}.md mis à jour (${plates.length} planche(s))`)
      }
    }
  }

  console.log(
    `\nRésumé mirror-gallica : téléchargées=${downloaded}, existantes=${skipped}, bloquées_cloudflare=${blocked}, erreurs=${failed} · poids total local=${totalFullKb + totalThumbKb} Ko (${totalFullKb} Ko planches + ${totalThumbKb} Ko vignettes).`
  )
  if (failed > 0) process.exitCode = 1
  if (blocked > 0) {
    console.log(
      `Conseil : relancer depuis une machine résidentielle (hors IP datacenter) :\n  cd app && bun run mirror:gallica --only=BF-010,BF-011,BF-024 --update-pieces && bun run build:corpus`
    )
  }
}

await main()
