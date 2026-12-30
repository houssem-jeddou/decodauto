#!/usr/bin/env python3
"""Vingt-deuxième allègement du journal (31/12/2026), après celui de la PR #142 (archive 04zj) : déplace dans une nouvelle
archive 04zk, sans réécrire une ligne, les lignes de l'étape 12 de l'état des étapes et de la prévision et celle des séances de
validation au 30/12 (midi), les décisions du 29/12 et celles du 30/12 au matin avec leurs suites, la revue de la campagne N1, les
points « Essai du format 3 » et « Indexation et visites » dans leur rédaction du 29/12 (réécrits au journal du 31/12), le point sur
les arrêtés de la loi montagne et deux idées, clos, et les lignes des demandes n° 49 et 50 au 30/12 (midi), pour faire place au journal du
31/12 sous 45 000 caractères.
Usage : python3 travaux/journal/archiver_22.py <journal d'origine> <dossier de sortie>
Vérification : python3 travaux/journal/verifier.py <journal d'origine> <dossier de sortie>"""
import sys
from pathlib import Path

lignes = Path(sys.argv[1]).read_text(encoding="utf-8").split("\n")
sortie = Path(sys.argv[2])
ZK = "04zk_archives_etape_12_decisions_et_revues_du_29_au_30_12.md"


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
seances = [ligne("Séances 17 à 25 (du 20/11 au 25/12, toutes faites)")]
decisions = [
    *suite("- **30/12, 12 h 11** —"),
    *suite("- **30/12, 9 h 18** —"),
    *suite("- **29/12, 15 h 30** —"),
    *suite("- **29/12, 11 h 25** —"),
    *suite("- **29/12, 10 h 34** —"),
]
revues = [ligne("- **Campagne N1** (fiche 5")]
points = [
    ligne("- **Essai du format 3** (demande n° 49)"),
    ligne("- **Indexation et visites, relevé du 29/12**"),
]
clos = [ligne("- **Loi montagne** : les arrêtés préfectoraux listant les communes")]
idees = [
    ligne("- Libellés courts des codes défaut plus parlants"),
    ligne("- Réglages SEO et Cloudflare : robots d'IA"),
]
demandes = [ligne("- **N° 49** (format 3"), ligne("- **N° 50** (titre et texte")]
archive = [
    "# Archives du journal : étape 12 au 30/12 (midi), décisions des 29 et 30/12, revue de la campagne N1 (déplacées du journal le 31/12/2026, sans réécriture : script `travaux/journal/archiver_22.py`, vérifié par `travaux/journal/verifier.py`)",
    "",
    "## Ligne de l'étape 12 de l'état des étapes, au 30/12/2026 (midi)",
    *etat,
    "",
    "## Ligne de l'étape 12 de la prévision, au 30/12/2026 (midi)",
    *prevision,
    "",
    "## Séances de validation, au 30/12/2026 (midi)",
    *seances,
    "",
    "## Historique des décisions (29/12, et 30/12 jusqu'à 12 h 11)",
    *decisions,
    "",
    "## Revue indépendante de la campagne N1 (29/12)",
    *revues,
    "",
    "## Points ouverts, dans leur rédaction du 29/12 (réécrits au journal du 31/12)",
    *points,
    "",
    "## Point ouvert clos : arrêtés de la loi montagne (au registre, et en ligne depuis le 30/11, PR #122)",
    *clos,
    "",
    "## Idées closes (libellés courts : non retenus le 26/11 ; outil lisible sans JavaScript et dates du plan du site : faits aux étapes 7 et 8)",
    *idees,
    "",
    "## Demandes de changement n° 49 et 50, dans leur rédaction du 30/12 (midi)",
    *demandes,
    "",
]
for l in etat + prevision + seances + decisions + revues + points + clos + idees + demandes:
    lignes.remove(l)
index = f"- `{ZK}` : déplacés du journal le 31/12/2026, sans réécriture : les lignes de l'étape 12 de l'état des étapes et de la prévision et celle des séances de validation au 30/12 (midi), les décisions du 29/12 et du 30/12 (9 h 18 et 12 h 11), la revue de la campagne N1, et, dans leur rédaction d'avant le 31/12, les points sur l'essai du format 3 et sur l'indexation, le point sur les arrêtés de la loi montagne et deux idées, clos, et les lignes des demandes n° 49 et 50."
derniere = max(i for i, l in enumerate(lignes) if l.startswith("- `04"))
lignes.insert(derniere + 1, index)
sortie.mkdir(parents=True, exist_ok=True)
(sortie / "04_journal_avancement.md").write_text("\n".join(lignes), encoding="utf-8")
(sortie / ZK).write_text("\n".join(archive), encoding="utf-8")
print("Écrit :", sortie / "04_journal_avancement.md", sortie / ZK)
