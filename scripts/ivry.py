"""Rejoue les contrôles du dossier 08. Python 3, bibliothèque standard."""

import csv
import hashlib
import io
import re
import sys
import urllib.request
import zipfile
from collections import Counter
from pathlib import Path


EXPORTS = {
    "M": ("38329/fichier/1457", "mont.csv", "be33b7db25fb5a7767a5787342dd09d3d37586de1b01441061e18f16b2a7254c"),
    "R": ("38334/fichier/1465", "rep.zip", "5300b4ef3419453ae4274b524d67cec4c2f2f05cb4bed931d7b7ec92003dbc7b"),
    "D": ("38341/fichier/1471", "dep.zip", "c94fce7a9016530e9d82dc911a1e176370877fa1d4e516de241cf5e89e9a10c4"),
    "C": ("38340/fichier/14461643", "civ.zip", "8fa403decaf8fe120154c0215378e2aec505bf1c4de6ba462371c1cc08439f14"),
}
BASE = "https://www.memoiredeshommes.defense.gouv.fr/_recherche-images/download/"
TABLE = Path(__file__).resolve().parents[1] / "enquetes/08-parti-des-fusilles/ivry.tsv"
DOMICILE = "bloc_lieu.liaison_liste_lieu_dernier_domicile:titre"
INHUMATION = "bloc_sepulture.liaison_liste_lieu_premiere_inhumation:titre"
IVRY = "Ivry-sur-Seine"
TOWNS = {IVRY, "Vitry-sur-Seine", "Villejuif", "Montreuil", "Bobigny", "Saint-Denis", "Gennevilliers", "Bagnolet"}


def _records(content, prefix):
    reader = csv.reader(io.StringIO(content.decode("utf-8-sig"), newline=""), delimiter=";", strict=True)
    header = next(reader)
    for index, row in enumerate(reader, 1):
        if len(row) != len(header):
            raise ValueError(f"{prefix}{index}: {len(row)} colonnes au lieu de {len(header)}")
        yield f"{prefix}{index}", dict(zip(header, row))


def _export(code, directory):
    route, name, digest = EXPORTS[code]
    if directory:
        data = (directory / name).read_bytes()
    else:
        with urllib.request.urlopen(f"{BASE}{route}/0", timeout=90) as response:
            data = response.read()
    if hashlib.sha256(data).hexdigest() != digest:
        raise ValueError(f"{name}: version différente de FUS-037, recontrôler les repères avant usage")
    if code == "M":
        yield from _records(data, code)
        return
    with zipfile.ZipFile(io.BytesIO(data)) as archive:
        for member in archive.namelist():
            if member.startswith("__MACOSX/"):
                continue  # AppleDouble, pas des données CSV.
            part = re.fullmatch(r"arko_default_\w+_s0_(\d+)\.csv", member)
            if not part:
                raise ValueError(member)
            yield from _records(archive.read(member), f"{code}{part[1]}:")


def _audit(directory):
    with TABLE.open(encoding="utf-8") as source:
        people = list(csv.DictReader(source, delimiter="\t"))
    article = TABLE.parent / "analyses/03-ivry.md"
    citations = TABLE.read_text(encoding="utf-8") + article.read_text(encoding="utf-8")
    refs = set(re.findall(r"\b(?:M|[RCD]\d+:)\d+\b", citations))
    print("Plaque :", Counter(p["parcours"] for p in people if p["inscription"] == "Fusillés"))
    towns = Counter()
    mentions = Counter()
    years = Counter()
    september = []
    masset = []
    for code in EXPORTS:
        counts = Counter()
        for key, row in _export(code, directory):
            home = row[DOMICILE]
            year = row["bloc_date.date_deces_1:anneeDebut"]
            counts["fiches"] += 1
            counts["sans domicile"] += not home
            counts["sans année de décès"] += not year
            if key in refs:
                refs.remove(key)
                print(key, row["bloc_etat_civil.nom"], row["bloc_etat_civil.prenom"],
                      row["bloc_date.date_naissance:anneeDebut"], year, row["bloc_deces.liaison_liste_lieu_deces:titre"])
            if code == "M":
                burial = row[INHUMATION]
                local = burial.startswith(IVRY + " (")
                counts["domicile Ivry"] += home == IVRY
                counts["inhumation Ivry"] += local
                counts["intersection"] += local and home == IVRY
                mentions[row["bloc_etat_civil.liaison_liste_mention:titre"]] += 1
                years[year, "Ivry" if local else "autre" if burial else "vide"] += 1
                town = "Montreuil" if home == "Montreuil-sous-Bois" else home
                if town in TOWNS:
                    towns[town] += 1
                date = year, row["bloc_date.date_deces_1:moisDebut"], row["bloc_date.date_deces_1:jourDebut"]
                name = row["bloc_etat_civil.nom"]
                if "MASSET" in name.upper():
                    masset.append((key, name))
                if date == ("1941", "9", "20"):
                    september.append((key, name))
                if date == ("1941", "10", "22"):
                    print(key, row["bloc_etat_civil.nom"], home, burial or "inhumation non renseignée")
        print(code, dict(counts))
    if refs:
        raise ValueError(f"Repères introuvables : {sorted(refs)}")
    print("M, 20 septembre 1941 :", len(september), september)
    print("M, Masset toutes dates :", masset)
    print("M :", mentions, towns, years)


if __name__ == "__main__":
    _audit(Path(sys.argv[1]) if len(sys.argv) > 1 else None)
