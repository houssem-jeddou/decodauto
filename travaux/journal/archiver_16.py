#!/usr/bin/env python3
"""Seizième allègement du journal (02/12/2026, matin), après celui de la PR #132 (archive 04zd) : déplace dans une
nouvelle archive 04ze, sans réécrire une ligne, la ligne de l'étape 12 du tableau « État des étapes » et celle de la
prévision au 02/12 (matin), la ligne des séances de validation n° 17 à 23, les décisions du 01/12 (21 h 36 à 22 h 58) et
du 02/12 vers 0 h 17 et de 10 h 02 à 10 h 31 (étude du lot 2, fusionnée) avec leurs « Fait : », et la revue de la politique de confidentialité (PR #131), pour faire place au
journal du 02/12 (matin) sous 45 000 caractères. Les trois lignes du tableau et des séances sont ensuite réécrites en
court dans le journal (hors de ce script, comme après l'archiver_14).
Usage : python3 travaux/journal/archiver_16.py <journal d'origine> <dossier de sortie>
Vérification : python3 travaux/journal/verifier.py <journal d'origine> <dossier de sortie>"""
import sys
from pathlib import Path

lignes = Path(sys.argv[1]).read_text(encoding="utf-8").split("\n")
sortie = Path(sys.argv[2])
ZE = "04ze_archives_etape_12_et_decisions_du_01_12_nuit.md"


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
prevision12 = ligne("| 12. Boucle mensuelle | ensuite | ")
seances = ligne("Séances 17 à 21 (du 20/11 au 01/12, toutes faites)")
decisions = [
    *suite("- **02/12, vers 0 h 17** —"),
    *suite("- **01/12, 22 h 58** —"),
    *suite("- **01/12, 21 h 39** —"),
    *suite("- **01/12, 21 h 36** —"),
    *suite("- **02/12, vers 10 h 31** —"),
    *suite("- **02/12, 10 h 02** —"),
]
revues = [ligne("- **Politique de confidentialité** (PR #131, 01/12) : une revue")]
archive = [
    "# Archives du journal : étape 12 au 02/12 (matin) et décisions de la nuit du 01/12 (déplacées du journal le 02/12/2026, sans réécriture : script `travaux/journal/archiver_16.py`, vérifié par `travaux/journal/verifier.py`)",
    "",
    "## Ligne de l'étape 12 du tableau « État des étapes », au 02/12/2026 (matin)",
    etape12,
    "",
    "## Ligne de l'étape 12 de la prévision, au 02/12/2026 (matin)",
    prevision12,
    "",
    "## Séances de validation n° 17 à 23 (du 20/11 au 02/12 ; la séance 23 est reprise au journal)",
    seances,
    "",
    "## Historique des décisions (01/12, de 21 h 36 à 22 h 58, et 02/12 vers 0 h 17 : demande n° 48 appliquée, `docs/03` v23, politique de confidentialité, journal #132 ; 02/12 de 10 h 02 à 10 h 31 : étude du lot 2)",
    *decisions,
    "",
    "## Revue indépendante (politique de confidentialité, PR #131, 01/12)",
    *revues,
    "",
]
for l in [etape12, prevision12, seances, *decisions, *revues]:
    lignes.remove(l)
index = "- `04ze_archives_etape_12_et_decisions_du_01_12_nuit.md` : déplacées du journal le 02/12/2026 (matin), sans réécriture : les lignes de l'étape 12 de l'état des étapes et de la prévision au 02/12 (matin), les séances de validation n° 17 à 23, les décisions du 01/12 de 21 h 36 à 22 h 58, du 02/12 vers 0 h 17 et de 10 h 02 à 10 h 31 (étude du lot 2) et leurs suites, et la revue de la politique de confidentialité (PR #131)."
derniere = max(i for i, l in enumerate(lignes) if l.startswith("- `04"))
lignes.insert(derniere + 1, index)
sortie.mkdir(parents=True, exist_ok=True)
(sortie / "04_journal_avancement.md").write_text("\n".join(lignes), encoding="utf-8")
(sortie / ZE).write_text("\n".join(archive), encoding="utf-8")
print("Écrit :", sortie / "04_journal_avancement.md", sortie / ZE)
