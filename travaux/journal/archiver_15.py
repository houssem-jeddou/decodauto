#!/usr/bin/env python3
"""Quinzième allègement du journal (02/12/2026, nuit), après celui de la PR #130 (archive 04zc) : déplace dans une
nouvelle archive 04zd, sans réécrire une ligne, les décisions du 01/12 de 17 h 26 à 19 h avec leurs « Fait : » (sauf la
règle de méthode de 18 h 35, gardée au journal) et les revues closes des PR #127, #128 et #129, pour faire place au
dernier journal du 01/12 sous 45 000 caractères.
Usage : python3 travaux/journal/archiver_15.py <journal d'origine> <dossier de sortie>
Vérification : python3 travaux/journal/verifier.py <journal d'origine> <dossier de sortie>"""
import sys
from pathlib import Path

lignes = Path(sys.argv[1]).read_text(encoding="utf-8").split("\n")
sortie = Path(sys.argv[2])
ZD = "04zd_archives_decisions_et_revues_du_01_12_soir.md"


def ligne(motif):
    trouves = [l for l in lignes if l.startswith(motif)]
    if len(trouves) != 1:
        sys.exit(f"Repère « {motif} » : {len(trouves)} lignes, 1 attendue")
    return trouves[0]


def suite(debut):
    """La ligne qui commence par `debut` et la ligne « Fait : » qui la suit, si elle existe."""
    l = ligne(debut)
    i = lignes.index(l)
    return [l] + ([lignes[i + 1]] if lignes[i + 1].startswith("  Fait :") else [])


decisions = [
    *suite("- **01/12, vers 19 h** —"),
    *suite("- **01/12, 18 h 58** —"),
    *suite("- **01/12, 18 h 36** —"),
    *suite("- **01/12, vers 18 h 19** —"),
    *suite("- **01/12, vers 18 h 14** —"),
    *suite("- **01/12, soir — choix du chat de pilotage**"),
    *suite("- **01/12, de 17 h 26 à 17 h 28** —"),
]
revues = [
    ligne("- **Demande n° 48** (PR #129, 01/12) : une revue"),
    ligne("- **Registre des traitements** (PR #127, 01/12) : une revue"),
    ligne("- **Étude des communes** (PR #128, 01/12) : une revue"),
]
archive = [
    "# Archives du journal : décisions et revues du 01/12 au soir (déplacées du journal le 02/12/2026, sans réécriture : script `travaux/journal/archiver_15.py`, vérifié par `travaux/journal/verifier.py`)",
    "",
    "## Historique des décisions (01/12, de 17 h 26 à 19 h : résultats enrichis, Bing, représentant T1-b, étude des communes, boîte des lecteurs, registre 1.1, demande n° 48, journal #130 ; la règle de méthode de 18 h 35 reste au journal)",
    *decisions,
    "",
    "## Revues indépendantes (demande n° 48, registre des traitements, étude des communes, 01/12)",
    *revues,
    "",
]
for l in decisions + revues:
    lignes.remove(l)
index = "- `04zd_archives_decisions_et_revues_du_01_12_soir.md` : déplacées du journal le 02/12/2026, sans réécriture : les décisions du 01/12 de 17 h 26 à 19 h et leurs suites (sauf la règle de méthode de 18 h 35) et les revues de la demande n° 48, du registre des traitements et de l'étude des communes."
derniere = max(i for i, l in enumerate(lignes) if l.startswith("- `04"))
lignes.insert(derniere + 1, index)
sortie.mkdir(parents=True, exist_ok=True)
(sortie / "04_journal_avancement.md").write_text("\n".join(lignes), encoding="utf-8")
(sortie / ZD).write_text("\n".join(archive), encoding="utf-8")
print("Écrit :", sortie / "04_journal_avancement.md", sortie / ZD)
