#!/usr/bin/env python3
"""Treizième allègement du journal (01/12/2026), après celui de la PR #124 : déplace dans une nouvelle archive 04zb, sans
réécrire une ligne, les décisions du 30/11 de 13 h 35 à 18 h 59 (lots P1 et P4-P5 ; lot loi montagne, validé, fusionné et
en ligne) avec leurs « Fait : », les revues de ces trois lots et le point ouvert « Documents du projet Claude (30/11) »,
clos le 01/12, pour faire place au journal du 01/12 sous 45 000 caractères.
Usage : python3 travaux/journal/archiver_13.py <journal d'origine> <dossier de sortie>
Vérification : python3 travaux/journal/verifier.py <journal d'origine> <dossier de sortie>"""
import sys
from pathlib import Path

lignes = Path(sys.argv[1]).read_text(encoding="utf-8").split("\n")
sortie = Path(sys.argv[2])
ZB = "04zb_archives_decisions_et_revues_du_30_11_apres_midi_et_soir.md"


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
    *suite("- **30/11, 18 h 57 et 18 h 59** —"),
    *suite("- **30/11, de 13 h 35 à 18 h 58** —"),
    *suite("- **30/11, 16 h 10** —"),
]
revues = [
    ligne("- **Lot loi montagne** (PR #122, 30/11) : une revue"),
    ligne("- **Lot P1** (PR #120, 30/11) : une revue"),
    ligne("- **Lots P4 et P5** (PR #121, 30/11) : une revue"),
]
points = [ligne("- **Documents du projet Claude** (30/11) :")]
archive = [
    "# Archives du journal : décisions, revues et point clos du 30/11 après-midi et soir (déplacés du journal le 01/12/2026, sans réécriture : script `travaux/journal/archiver_13.py`, vérifié par `travaux/journal/verifier.py`)",
    "",
    "## Historique des décisions (30/11, de 13 h 35 à 18 h 59 : lots P1 et P4-P5, lot loi montagne)",
    *decisions,
    "",
    "## Revues indépendantes (lots loi montagne, P1, P4 et P5, 30/11)",
    *revues,
    "",
    "## Point ouvert clos le 01/12 (documents du projet Claude, synchronisés vers 10 h 40)",
    *points,
    "",
]
for l in decisions + revues + points:
    lignes.remove(l)
index = "- `04zb_archives_decisions_et_revues_du_30_11_apres_midi_et_soir.md` : déplacés du journal le 01/12/2026, sans réécriture : les décisions du 30/11 de 13 h 35 à 18 h 59 (lots P1 et P4-P5 ; lot loi montagne) et leurs suites, les revues de ces lots et le point « Documents du projet Claude (30/11) », clos le 01/12."
derniere = max(i for i, l in enumerate(lignes) if l.startswith("- `04"))
lignes.insert(derniere + 1, index)
sortie.mkdir(parents=True, exist_ok=True)
(sortie / "04_journal_avancement.md").write_text("\n".join(lignes), encoding="utf-8")
(sortie / ZB).write_text("\n".join(archive), encoding="utf-8")
print("Écrit :", sortie / "04_journal_avancement.md", sortie / ZB)
