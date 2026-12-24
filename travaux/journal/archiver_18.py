#!/usr/bin/env python3
"""Dix-huitième allègement du journal (03/12/2026, soir), après celui de la PR #135 (archive 04zf) : déplace dans une
nouvelle archive 04zg, sans réécrire une ligne, les lignes de l'étape 12 de l'état des étapes et de la prévision au
02/12 (soir) et la ligne des séances de validation (remplacées au journal du 03/12), les décisions du 02/12 de
l'après-midi au soir (20 h 43, vers 17 h 00, faits de la préparation du lot 2) avec leurs suites, et le point ouvert
« Relecture en ligne des lots du 21/11 », clos le 03/12 par les trois vérifications de Houssem au téléphone (séance 23),
pour faire place au journal du 03/12 (soir) sous 45 000 caractères.
Usage : python3 travaux/journal/archiver_18.py <journal d'origine> <dossier de sortie>
Vérification : python3 travaux/journal/verifier.py <journal d'origine> <dossier de sortie>"""
import sys
from pathlib import Path

lignes = Path(sys.argv[1]).read_text(encoding="utf-8").split("\n")
sortie = Path(sys.argv[2])
ZG = "04zg_archives_etape_12_et_decisions_du_02_12_apres_midi.md"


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
    *suite("- **02/12, 20 h 43** —"),
    *suite("- **02/12, vers 17 h 00** —"),
    *suite("- **02/12, après-midi — faits**"),
]
points = [ligne("- **Relecture en ligne des lots du 21/11**")]
archive = [
    "# Archives du journal : étape 12 au 02/12 (soir) et décisions du 02/12 (après-midi et soir) (déplacées du journal le 03/12/2026 au soir, sans réécriture : script `travaux/journal/archiver_18.py`, vérifié par `travaux/journal/verifier.py`)",
    "",
    "## Ligne de l'étape 12 de l'état des étapes, au 02/12/2026 (soir)",
    *etat,
    "",
    "## Ligne de l'étape 12 de la prévision, au 02/12/2026 (soir)",
    *prevision,
    "",
    "## Séances de validation, au 02/12/2026 (soir) ; la séance 23 est faite le 03/12",
    *seances,
    "",
    "## Historique des décisions (02/12, de l'après-midi à 20 h 43 : préparation du lot 2, hôtes des notices, journal #135)",
    *decisions,
    "",
    "## Point ouvert clos le 03/12 (vérifications au téléphone faites par Houssem, séance 23)",
    *points,
    "",
]
for l in etat + prevision + seances + decisions + points:
    lignes.remove(l)
index = "- `04zg_archives_etape_12_et_decisions_du_02_12_apres_midi.md` : déplacés du journal le 03/12/2026 au soir, sans réécriture : les lignes de l'étape 12 de l'état des étapes et de la prévision et celle des séances de validation au 02/12 (soir), les décisions du 02/12 de l'après-midi à 20 h 43 et leurs suites (préparation du lot 2, hôtes des notices, journal #135), et le point ouvert « Relecture en ligne des lots du 21/11 », clos le 03/12."
derniere = max(i for i, l in enumerate(lignes) if l.startswith("- `04"))
lignes.insert(derniere + 1, index)
sortie.mkdir(parents=True, exist_ok=True)
(sortie / "04_journal_avancement.md").write_text("\n".join(lignes), encoding="utf-8")
(sortie / ZG).write_text("\n".join(archive), encoding="utf-8")
print("Écrit :", sortie / "04_journal_avancement.md", sortie / ZG)
