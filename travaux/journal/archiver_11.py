#!/usr/bin/env python3
"""Onzième allègement du journal (30/11/2026, soir), après celui de la PR #119 : ajoute à l'archive 04z, sans réécrire
une ligne, quatre points ouverts clos ou dépassés (relevés P1, P4 et P5 bloqués, clos par les lots fusionnés le 30/11 ;
photos du lot U4 ; notices des marques de référence ; requêtes absentes de 06), pour faire place aux validations et aux
fusions du 30/11 (lots P1 et P4-P5) sous 45 000 caractères.
Usage : python3 travaux/journal/archiver_11.py <journal d'origine> <archive 04z d'origine> <dossier de sortie>
Vérification : python3 travaux/journal/verifier.py <journal et 04z d'origine, mis bout à bout> <dossier>"""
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


points = [
    ligne("- **Relevés des lots P1, P4 et P5** (décision du 30/11) : bloqués le 30/11"),
    ligne("- **Photos sous licence libre, lot U4** : Wikimedia Commons répond 429"),
    ligne("- **Notices des marques de référence** : 6 marques lues sur 7"),
    ligne("- **Requêtes absentes de 06** : demande de changement n° 16 acceptée"),
]
partie = [
    "## Points ouverts clos ou dépassés au 30/11 au soir (relevés P1, P4 et P5 ; photos du lot U4 ; notices des marques de référence ; requêtes absentes de 06), déplacés le 30/11",
    *points, "",
]
for l in points:
    lignes.remove(l)
sortie.mkdir(parents=True, exist_ok=True)
(sortie / "04_journal_avancement.md").write_text("\n".join(lignes), encoding="utf-8")
(sortie / Z).write_text(archive_origine.rstrip("\n") + "\n\n" + "\n".join(partie), encoding="utf-8")
print("Écrit :", sortie / "04_journal_avancement.md", sortie / Z)
