#!/usr/bin/env python3
"""Quatorzième allègement du journal (01/12/2026, soir), après celui de la PR #126 (archive 04zb) : déplace dans une
nouvelle archive 04zc, sans réécrire une ligne, la ligne de l'étape 12 du tableau « État des étapes » au 01/12 (soir),
la ligne des séances de validation n° 17 à 22, les décisions du 01/12 de 0 h 21 à 17 h 13 avec leurs « Fait : », les
revues du petit lot V6 et de la note du représentant, le point ouvert « Documents du projet Claude (01/12) », clos à
18 h 20, et trois décisions ouvertes closes (auteur, dépôt public, instructions du projet Claude), pour faire place au
journal du 01/12 au soir sous 45 000 caractères. La ligne de l'étape 12 et celle des séances sont ensuite réécrites en
court dans le journal (hors de ce script, comme après l'archiver_10).
Usage : python3 travaux/journal/archiver_14.py <journal d'origine> <dossier de sortie>
Vérification : python3 travaux/journal/verifier.py <journal d'origine> <dossier de sortie>"""
import sys
from pathlib import Path

lignes = Path(sys.argv[1]).read_text(encoding="utf-8").split("\n")
sortie = Path(sys.argv[2])
ZC = "04zc_archives_decisions_et_revues_du_01_12.md"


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


etape12 = ligne("| 12 | Boucle mensuelle | ")
seances = ligne("Séance 17 (20/11, 20 h 47, faite)")
decisions = [
    *suite("- **01/12, vers 17 h 13** —"),
    *suite("- **01/12, 17 h 11** —"),
    *suite("- **01/12, 11 h 01** —"),
    *suite("- **01/12, 10 h 46** —"),
    *suite("- **01/12, vers 9 h 45** —"),
    *suite("- **01/12, 0 h 21** —"),
]
revues = [
    ligne("- **Petit lot V6** (PR #125, 01/12) : une revue"),
    ligne("- **Note et projet de mandat du représentant** (document Claude, 01/12) : une revue"),
]
points = [ligne("- **Documents du projet Claude** (01/12) :")]
ouvertes = [
    ligne("- **Auteur** : nom réel acté le 23/10"),
    ligne("- **Dépôt public** : gardé public"),
    ligne("- **Instructions du projet Claude** : version complète"),
]
archive = [
    "# Archives du journal : décisions, revues et points clos du 01/12 (déplacés du journal le 01/12/2026 au soir, sans réécriture : script `travaux/journal/archiver_14.py`, vérifié par `travaux/journal/verifier.py`)",
    "",
    "## Ligne de l'étape 12 du tableau « État des étapes », au 01/12/2026 (soir), déplacée le 01/12",
    etape12,
    "",
    "## Séances de validation n° 17 à 22 (du 20/11 au 01/12 ; la séance 22 est reprise au journal)",
    seances,
    "",
    "## Historique des décisions (01/12, de 0 h 21 à 17 h 13 : PR #124, synchronisation du projet, lot V6, indexation, représentant, journal #126, Bing, lots registre et communes)",
    *decisions,
    "",
    "## Revues indépendantes (petit lot V6, note et projet de mandat du représentant, 01/12)",
    *revues,
    "",
    "## Point ouvert clos le 01/12 (documents du projet Claude, copiés de 18 h 16 à 18 h 20)",
    *points,
    "",
    "## Décisions ouvertes closes (auteur, dépôt public, instructions du projet Claude)",
    *ouvertes,
    "",
]
for l in [etape12, seances, *decisions, *revues, *points, *ouvertes]:
    lignes.remove(l)
index = "- `04zc_archives_decisions_et_revues_du_01_12.md` : déplacés du journal le 01/12/2026 au soir, sans réécriture : la ligne de l'étape 12 du tableau des étapes au 01/12 (soir), les séances de validation n° 17 à 22, les décisions du 01/12 de 0 h 21 à 17 h 13 et leurs suites, les revues du petit lot V6 et de la note du représentant, le point « Documents du projet Claude (01/12) », clos à 18 h 20, et trois décisions ouvertes closes (auteur, dépôt public, instructions du projet Claude)."
derniere = max(i for i, l in enumerate(lignes) if l.startswith("- `04"))
lignes.insert(derniere + 1, index)
sortie.mkdir(parents=True, exist_ok=True)
(sortie / "04_journal_avancement.md").write_text("\n".join(lignes), encoding="utf-8")
(sortie / ZC).write_text("\n".join(archive), encoding="utf-8")
print("Écrit :", sortie / "04_journal_avancement.md", sortie / ZC)
