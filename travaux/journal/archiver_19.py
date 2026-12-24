#!/usr/bin/env python3
"""Dix-neuvième allègement du journal (24/12/2026), après celui de la PR #136 (archive 04zg) : déplace dans une nouvelle
archive 04zh, sans réécrire une ligne, les lignes de l'étape 12 de l'état des étapes et de la prévision au 03/12 (soir) et
la ligne des séances de validation (remplacées au journal du 24/12), les décisions du 03/12 avec leurs suites, les deux
lignes de revues du 03/12, les demandes n° 39 à 42 et 45 à 47 (appliquées et en ligne), et l'idée reportée « Source de prix
pour les fourchettes en euros », close par la demande n° 49, pour faire place au journal du 24/12 sous 45 000 caractères.
Usage : python3 travaux/journal/archiver_19.py <journal d'origine> <dossier de sortie>
Vérification : python3 travaux/journal/verifier.py <journal d'origine> <dossier de sortie>"""
import sys
from pathlib import Path

lignes = Path(sys.argv[1]).read_text(encoding="utf-8").split("\n")
sortie = Path(sys.argv[2])
ZH = "04zh_archives_etape_12_decisions_du_03_12_et_demandes_39_a_47.md"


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
seances = [ligne("Séances 17 à 22 (du 20/11 au 02/12, toutes faites)")]
decisions = [
    *suite("- **03/12, vers 20 h 10** —"),
    *suite("- **03/12, vers 19 h 40** —"),
    *suite("- **03/12, vers 19 h 30** —"),
]
revues = [ligne("- Aucune revue pour les journaux du 01/12"), ligne("- **Kit de la campagne N1**")]
demandes = [ligne(f"- **N° {n}**") for n in (39, 40, 41, 42, 45, 46, 47)]
idees = [ligne("- Source de prix pour les fourchettes en euros")]
archive = [
    "# Archives du journal : étape 12 au 03/12 (soir), décisions et revues du 03/12, demandes n° 39 à 42 et 45 à 47 (déplacées du journal le 24/12/2026, sans réécriture : script `travaux/journal/archiver_19.py`, vérifié par `travaux/journal/verifier.py`)",
    "",
    "## Ligne de l'étape 12 de l'état des étapes, au 03/12/2026 (soir)",
    *etat,
    "",
    "## Ligne de l'étape 12 de la prévision, au 03/12/2026 (soir)",
    *prevision,
    "",
    "## Séances de validation, au 03/12/2026 (soir)",
    *seances,
    "",
    "## Historique des décisions (03/12, de 19 h 30 à 20 h 10 : représentant, séance 23, campagne N1)",
    *decisions,
    "",
    "## Revues indépendantes (03/12)",
    *revues,
    "",
    "## Demandes de changement n° 39 à 42 et 45 à 47 (acceptées du 21/11 au 30/11, appliquées et en ligne)",
    *demandes,
    "",
    "## Idée reportée close le 24/12 par la demande n° 49 (nature de source « relevé de prix », contrôle SOURCE-PRIX)",
    *idees,
    "",
]
for l in etat + prevision + seances + decisions + revues + demandes + idees:
    lignes.remove(l)
index = f"- `{ZH}` : déplacés du journal le 24/12/2026, sans réécriture : les lignes de l'étape 12 de l'état des étapes et de la prévision et celle des séances de validation au 03/12 (soir), les décisions du 03/12 (représentant, séance 23, campagne N1), les revues du 03/12, les demandes n° 39 à 42 et 45 à 47, et l'idée reportée « Source de prix », close par la demande n° 49."
derniere = max(i for i, l in enumerate(lignes) if l.startswith("- `04"))
lignes.insert(derniere + 1, index)
sortie.mkdir(parents=True, exist_ok=True)
(sortie / "04_journal_avancement.md").write_text("\n".join(lignes), encoding="utf-8")
(sortie / ZH).write_text("\n".join(archive), encoding="utf-8")
print("Écrit :", sortie / "04_journal_avancement.md", sortie / ZH)
