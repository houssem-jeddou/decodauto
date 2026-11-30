#!/usr/bin/env python3
"""Dixième allègement du journal (30/11/2026, après-midi) : déplace dans une archive 04z les décisions du 25/11
(23 h 58) et du 26/11 (2 h 30 et 4 h 55), les revues de l'audit n° 2 et des lots B1 et B2, et trois points ouverts
repris par le relevé J+14 du 30/11 (indexation au 20/11 et au 24/11, Search Console du 25/11, documents du projet
Claude), sans réécrire une ligne, pour faire place aux décisions du 30/11 (demande AdSense) sous 45 000 caractères.
Usage : python3 travaux/journal/archiver_10.py <journal d'origine> <dossier de sortie>
Vérification : python3 travaux/journal/verifier.py <journal d'origine> <dossier de sortie>"""
import sys
from pathlib import Path

lignes = Path(sys.argv[1]).read_text(encoding="utf-8").split("\n")
sortie = Path(sys.argv[2])
Z = "04z_archives_decisions_et_revues_du_25_au_26_11.md"
DECISIONS = [
    "- **26/11, vers 4 h 55** — Retouche décidée par Claude",
    "- **26/11, vers 2 h 30** — Décisions prises par Claude",
    "  Précision du même chat pendant le lot B1 :",
    "  Fait : PR #109, #110 et #111 fusionnées CI verte",
    "- **25/11, 23 h 58** — Houssem, mot pour mot :",
]
REVUES = [
    "- **Audit n° 2** (PR #109, 25-26/11)",
    "- **Lot B1** (PR #110, 26/11)",
    "- **Lot B2** (PR #111, 26/11)",
]
POINTS = [
    "- **Indexation** (relevé J+7 du 20/11)",
    "- **Search Console du 25/11**",
    "- **Documents du projet Claude** :",
]


def ligne(motif):
    trouves = [l for l in lignes if l.startswith(motif)]
    if len(trouves) != 1:
        sys.exit(f"Repère « {motif} » : {len(trouves)} lignes, 1 attendue")
    return trouves[0]


decisions = [ligne(r) for r in DECISIONS]
revues = [ligne(r) for r in REVUES]
points = [ligne(r) for r in POINTS]
archive = [
    "# Archives du journal : décisions et revues du 25 au 26/11/2026, points ouverts repris par le relevé J+14 (lignes déplacées du journal le 30/11/2026, inchangées)", "",
    "## Historique des décisions (25/11, 23 h 58, et 26/11, 2 h 30 et 4 h 55)", *decisions, "",
    "## Revues indépendantes (audit n° 2, lots B1 et B2, 25-26/11)", *revues, "",
    "## Points ouverts repris par le relevé J+14 du 30/11 (indexation, Search Console du 25/11, documents du projet Claude)", *points, "",
]
for l in [*decisions, *revues, *points]:
    lignes.remove(l)
repere = ligne("- `04y_archives_decisions_et_revues_du_21_au_25_11.md`")
lignes.insert(lignes.index(repere) + 1, f"- `{Z}` : déplacés du journal le 30/11/2026, sans réécriture : les décisions du 25/11 (23 h 58) et du 26/11 (2 h 30 et 4 h 55), les revues de l'audit n° 2 et des lots B1 et B2, et trois points ouverts repris par le relevé J+14 du 30/11 (indexation au 20/11 et au 24/11, Search Console du 25/11, documents du projet Claude).")
sortie.mkdir(parents=True, exist_ok=True)
(sortie / "04_journal_avancement.md").write_text("\n".join(lignes), encoding="utf-8")
(sortie / Z).write_text("\n".join(archive), encoding="utf-8")
print("Écrit :", sortie / "04_journal_avancement.md", sortie / Z)
