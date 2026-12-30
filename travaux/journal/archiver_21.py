#!/usr/bin/env python3
"""Vingt et unième allègement du journal (29/12/2026), après celui de la PR #140 (archive 04zi) : déplace dans une nouvelle
archive 04zj, sans réécrire une ligne, les lignes de l'étape 12 de l'état des étapes et de la prévision et celle des
séances de validation au 25/12 (soir), les décisions des 24/12 (11 h 36) et 25/12 avec leurs suites, les revues du 25/12,
les points « Représentant », « Campagne N1 », « Registre des traitements », « Indexation » et « Bing Webmaster Tools » et les
deux décisions ouvertes sur le représentant et le registre dans leur rédaction du 25/12 (réécrits au journal du 29/12), le
point « Lots P1 et P4-P5, suites », clos, et la ligne de la demande n° 49 au 25/12, pour faire place au journal du 29/12 sous 45 000 caractères.
Usage : python3 travaux/journal/archiver_21.py <journal d'origine> <dossier de sortie>
Vérification : python3 travaux/journal/verifier.py <journal d'origine> <dossier de sortie>"""
import sys
from pathlib import Path

lignes = Path(sys.argv[1]).read_text(encoding="utf-8").split("\n")
sortie = Path(sys.argv[2])
ZJ = "04zj_archives_etape_12_decisions_et_revues_du_24_au_25_12.md"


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
seances = [ligne("Séances 17 à 24 (du 20/11 au 24/12, toutes faites)")]
ouvertes = [
    ligne("- **Représentant dans l'Union** (demande n° 38, §6)"),
    ligne("- **Registre des traitements** (RGPD, article 30"),
]
decisions = [
    *suite("- **25/12, 20 h 11** —"),
    *suite("- **24/12, 11 h 36** —"),
]
revues = [
    ligne("- Aucune revue pour le journal du 25/12"),
    ligne("- **Correction de la page loi montagne**"),
]
points = [
    ligne("- **Registre des traitements, faits à vérifier** (version 1.2)"),
    ligne("- **Représentant** : accord et mandat signé le 03/12"),
    ligne("- **Campagne N1 (notoriété, audit n° 2)**"),
    ligne("- **Indexation, relevé J+14 du 30/11**"),
    ligne("- **Bing Webmaster Tools** : site déjà vérifié"),
]
clos = [ligne("- **Lots P1 et P4-P5, suites**")]
demandes = [ligne("- **N° 49** (format 3")]
archive = [
    "# Archives du journal : étape 12 au 25/12 (soir), décisions des 24 et 25/12, revues du 25/12 (déplacées du journal le 29/12/2026, sans réécriture : script `travaux/journal/archiver_21.py`, vérifié par `travaux/journal/verifier.py`)",
    "",
    "## Ligne de l'étape 12 de l'état des étapes, au 25/12/2026 (soir)",
    *etat,
    "",
    "## Ligne de l'étape 12 de la prévision, au 25/12/2026 (soir)",
    *prevision,
    "",
    "## Séances de validation, au 25/12/2026 (soir)",
    *seances,
    "",
    "## Décisions ouvertes, dans leur rédaction du 25/12 (réécrites au journal du 29/12)",
    *ouvertes,
    "",
    "## Historique des décisions (24/12, 11 h 36, et 25/12 : correction de la page loi montagne)",
    *decisions,
    "",
    "## Revues indépendantes (24 et 25/12)",
    *revues,
    "",
    "## Points ouverts, dans leur rédaction du 25/12 (réécrits au journal du 29/12)",
    *points,
    "",
    "## Point ouvert clos : suites des lots P1 et P4-P5 (en ligne depuis le 30/11 et le 01/12)",
    *clos,
    "",
    "## Demande de changement n° 49, dans sa rédaction du 25/12",
    *demandes,
    "",
]
for l in etat + prevision + seances + ouvertes + decisions + revues + points + clos + demandes:
    lignes.remove(l)
index = f"- `{ZJ}` : déplacés du journal le 29/12/2026, sans réécriture : les lignes de l'étape 12 de l'état des étapes et de la prévision et celle des séances de validation au 25/12 (soir), les décisions des 24/12 (11 h 36) et 25/12, les revues de la correction de la page loi montagne, et, dans leur rédaction du 25/12, les décisions ouvertes et les points sur le représentant, le registre, la campagne N1, l'indexation et Bing, le point sur les suites des lots P1 et P4-P5, clos, et la ligne de la demande n° 49."
derniere = max(i for i, l in enumerate(lignes) if l.startswith("- `04"))
lignes.insert(derniere + 1, index)
sortie.mkdir(parents=True, exist_ok=True)
(sortie / "04_journal_avancement.md").write_text("\n".join(lignes), encoding="utf-8")
(sortie / ZJ).write_text("\n".join(archive), encoding="utf-8")
print("Écrit :", sortie / "04_journal_avancement.md", sortie / ZJ)
