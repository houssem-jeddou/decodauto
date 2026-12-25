#!/usr/bin/env python3
"""Vingtième allègement du journal (25/12/2026), après celui de la PR #138 (archive 04zh) : déplace dans une nouvelle
archive 04zi, sans réécrire une ligne, les lignes de l'étape 12 de l'état des étapes et de la prévision au 24/12 (matin) et
la ligne des séances de validation (remplacées au journal du 25/12), les décisions des 23 et 24/12 avec leurs suites, les
lignes de revues des 23 et 24/12, le point ouvert sur l'amende de la loi montagne, clos par la correction du 25/12, et la
demande de changement n° 48, acceptée et appliquée, pour faire place au journal du 25/12 sous 45 000 caractères.
Usage : python3 travaux/journal/archiver_20.py <journal d'origine> <dossier de sortie>
Vérification : python3 travaux/journal/verifier.py <journal d'origine> <dossier de sortie>"""
import sys
from pathlib import Path

lignes = Path(sys.argv[1]).read_text(encoding="utf-8").split("\n")
sortie = Path(sys.argv[2])
ZI = "04zi_archives_etape_12_decisions_et_revues_du_23_au_24_12.md"


def ligne(motif):
    trouves = [l for l in lignes if l.startswith(motif)]
    if len(trouves) != 1:
        sys.exit(f"Repère « {motif} » : {len(trouves)} lignes, 1 attendue")
    return trouves[0]


def suite(debut):
    """La ligne qui commence par `debut` et les lignes en retrait (deux espaces) qui la suivent."""
    l = ligne(debut)
    i = lignes.index(l) + 1
    bloc = [l]
    while i < len(lignes) and lignes[i].startswith("  ") and not lignes[i].startswith("  - "):
        bloc.append(lignes[i])
        i += 1
    return bloc


etat = [ligne("| 12 | Boucle mensuelle |")]
prevision = [ligne("| 12. Boucle mensuelle |")]
seances = [ligne("Séances 17 à 23 (du 20/11 au 03/12, toutes faites)")]
decisions = [
    *suite("- **24/12, 8 h 10** —"),
    *suite("- **23/12, 15 h 49** —"),
    *suite("- **23/12, vers 11 h** —"),
]
revues = [
    ligne("- Aucune revue pour le journal du 24/12"),
    ligne("- **Demande n° 49 et ses maquettes**"),
    ligne("- **Lot du format 3**"),
]
points = [ligne("  - loi montagne : aucune amende nationale")]
demandes = [ligne("- **N° 48** (IndexNow direct")]
archive = [
    "# Archives du journal : étape 12 au 24/12 (matin), décisions et revues des 23 et 24/12 (déplacées du journal le 25/12/2026, sans réécriture : script `travaux/journal/archiver_20.py`, vérifié par `travaux/journal/verifier.py`)",
    "",
    "## Ligne de l'étape 12 de l'état des étapes, au 24/12/2026 (matin)",
    *etat,
    "",
    "## Ligne de l'étape 12 de la prévision, au 24/12/2026 (matin)",
    *prevision,
    "",
    "## Séances de validation, au 24/12/2026 (matin)",
    *seances,
    "",
    "## Historique des décisions (23/12 et 24/12, 8 h 10 : essai du format 3)",
    *decisions,
    "",
    "## Revues indépendantes (23 et 24/12)",
    *revues,
    "",
    "## Point ouvert clos par la correction de la page loi montagne (25/12 ; sous « Coût probable, points à suivre »)",
    *points,
    "",
    "## Demande de changement n° 48 (acceptée et appliquée le 01/12)",
    *demandes,
    "",
]
for l in etat + prevision + seances + decisions + revues + points + demandes:
    lignes.remove(l)
index = f"- `{ZI}` : déplacés du journal le 25/12/2026, sans réécriture : les lignes de l'étape 12 de l'état des étapes et de la prévision et celle des séances de validation au 24/12 (matin), les décisions et les revues des 23 et 24/12 (essai du format 3), le point ouvert sur l'amende de la loi montagne, clos par la correction du 25/12, et la demande de changement n° 48 (appliquée)."
derniere = max(i for i, l in enumerate(lignes) if l.startswith("- `04"))
lignes.insert(derniere + 1, index)
sortie.mkdir(parents=True, exist_ok=True)
(sortie / "04_journal_avancement.md").write_text("\n".join(lignes), encoding="utf-8")
(sortie / ZI).write_text("\n".join(archive), encoding="utf-8")
print("Écrit :", sortie / "04_journal_avancement.md", sortie / ZI)
