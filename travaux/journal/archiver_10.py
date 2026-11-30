#!/usr/bin/env python3
"""Dixième allègement du journal (30/11/2026, après-midi), après celui de l'archive 04z (même jour) : ajoute à
l'archive 04z, sans réécrire une ligne, la ligne de l'étape 12 du tableau « État des étapes » (avant la demande AdSense),
la décision du 26/11 vers 4 h 55 et deux points ouverts repris par le relevé J+14 du 30/11 (indexation au 20/11 et au
24/11, Search Console du 25/11), pour faire place aux décisions du 30/11 (demande AdSense) sous 45 000 caractères.
Usage : python3 travaux/journal/archiver_10.py <journal d'origine> <archive 04z d'origine> <dossier de sortie>
Vérification : python3 travaux/journal/verifier.py <journal d'origine> <dossier> où <dossier> contient le nouveau journal
et la seule partie ajoutée à l'archive (fichier 04z_partie_30_11.md, écrit aussi par ce script)."""
import sys
from pathlib import Path

lignes = Path(sys.argv[1]).read_text(encoding="utf-8").split("\n")
archive_origine = Path(sys.argv[2]).read_text(encoding="utf-8")
sortie = Path(sys.argv[3])
Z = "04z_archives_decisions_et_revues_du_25_au_26_11.md"


def ligne(motif):
    trouves = [l for l in lignes if l.startswith(motif)]
    if len(trouves) != 1:
        sys.exit(f"Repère « {motif} » : {len(trouves)} lignes, 1 attendue")
    return trouves[0]


etape12 = ligne("| 12 | Boucle mensuelle | ")
decision = ligne("- **26/11, vers 4 h 55** — Retouche décidée par Claude")
points = [ligne("- **Indexation** (relevé J+7 du 20/11)"), ligne("- **Search Console du 25/11**")]
partie = [
    "## Ligne de l'étape 12 du tableau « État des étapes », au 30/11/2026 (avant la demande AdSense), déplacée le 30/11", etape12, "",
    "## Décision du 26/11 vers 4 h 55, déplacée le 30/11", decision, "",
    "## Points ouverts repris par le relevé J+14 du 30/11 (indexation au 20/11 et au 24/11, Search Console du 25/11)", *points, "",
]
for l in [etape12, decision, *points]:
    lignes.remove(l)
sortie.mkdir(parents=True, exist_ok=True)
(sortie / "04_journal_avancement.md").write_text("\n".join(lignes), encoding="utf-8")
(sortie / "04z_partie_30_11.md").write_text("\n".join(partie), encoding="utf-8")
(sortie / Z).write_text(archive_origine.rstrip("\n") + "\n\n" + "\n".join(partie), encoding="utf-8")
print("Écrit :", sortie / "04_journal_avancement.md", sortie / Z)
