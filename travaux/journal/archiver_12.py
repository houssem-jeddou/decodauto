#!/usr/bin/env python3
"""Douzième allègement du journal (30/11/2026, nuit), après celui de la PR #123 : déplace dans une nouvelle archive 04za,
sans réécrire une ligne, les décisions du 30/11 de 12 h 20 à 14 h 19 (demande n° 47 et lot N3, compte AdSense, relevé
J+14, fusions des PR #114 à #118 : toutes faites) et la revue du lot N3, pour faire place au lot loi montagne (PR #122)
sous 45 000 caractères.
Usage : python3 travaux/journal/archiver_12.py <journal d'origine> <dossier de sortie>
Vérification : python3 travaux/journal/verifier.py <journal d'origine> <dossier de sortie>"""
import sys
from pathlib import Path

lignes = Path(sys.argv[1]).read_text(encoding="utf-8").split("\n")
sortie = Path(sys.argv[2])
ZA = "04za_archives_decisions_et_revues_du_30_11_midi.md"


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
    *suite("- **30/11, vers 13 h 35** —"),
    *suite("- **30/11, 14 h 19** —"),
    *suite("- **30/11, 14 h 13** —"),
    *suite("- **30/11, 13 h 24** —"),
    *suite("- **30/11, 13 h 13** —"),
    *suite("- **30/11, 12 h 29 et 12 h 43** —"),
    *suite("- **30/11, 12 h 24** —"),
    *suite("- **30/11, vers 12 h 20** —"),
]
revues = [ligne("- **Lot N3** (PR #115, 30/11) : une revue")]
archive = [
    "# Archives du journal : décisions et revue du 30/11 à midi (déplacées du journal le 30/11/2026, nuit, sans réécriture : script `travaux/journal/archiver_12.py`, vérifié par `travaux/journal/verifier.py`)",
    "",
    "## Historique des décisions (30/11, de 12 h 20 à 14 h 19 : demande n° 47 et lot N3, compte AdSense, relevé J+14, fusions des PR #114 à #118)",
    *decisions,
    "",
    "## Revues indépendantes (lot N3, PR #115, 30/11)",
    *revues,
    "",
]
for l in decisions + revues:
    lignes.remove(l)
index = "- `04za_archives_decisions_et_revues_du_30_11_midi.md` : déplacés du journal le 30/11/2026 (nuit), sans réécriture : les décisions du 30/11 de 12 h 20 à 14 h 19 (demande n° 47 et lot N3, compte AdSense, relevé J+14, fusions des PR #114 à #118) et la revue du lot N3."
derniere = max(i for i, l in enumerate(lignes) if l.startswith("- `04"))
lignes.insert(derniere + 1, index)
sortie.mkdir(parents=True, exist_ok=True)
(sortie / "04_journal_avancement.md").write_text("\n".join(lignes), encoding="utf-8")
(sortie / ZA).write_text("\n".join(archive), encoding="utf-8")
print("Écrit :", sortie / "04_journal_avancement.md", sortie / ZA)
