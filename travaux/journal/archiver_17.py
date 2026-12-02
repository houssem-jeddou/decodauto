#!/usr/bin/env python3
"""Dix-septième allègement du journal (02/12/2026, soir), après celui de la PR #134 (archive 04ze) : déplace dans une
nouvelle archive 04zf, sans réécrire une ligne, les décisions du 02/12 de 10 h 41 à 11 h 10 avec leurs « Fait : »
(appel AdSense envoyé, journal #134 fusionné et copié ; l'état est repris dans la décision ouverte « Compte AdSense »),
les revues de l'étude du lot 2 et de l'appel AdSense, et deux points de « Reporté après la mise en ligne » clos par la
protection de `main` (posée le 16/11 : GitHub Pro, compte GitHub séparé pour Claude) et trois idées reportées closes (frais kilométriques,
décidés ; `lastmod` du plan du site, fait au livrable 7.5a ; `fetch-depth`, sans objet : `date_modification` est saisie
dans la page), pour faire place au journal du
02/12 (après-midi) sous 45 000 caractères.
Usage : python3 travaux/journal/archiver_17.py <journal d'origine> <dossier de sortie>
Vérification : python3 travaux/journal/verifier.py <journal d'origine> <dossier de sortie>"""
import sys
from pathlib import Path

lignes = Path(sys.argv[1]).read_text(encoding="utf-8").split("\n")
sortie = Path(sys.argv[2])
ZF = "04zf_archives_decisions_et_revues_du_02_12_matin.md"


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
    *suite("- **02/12, vers 11 h 10** — Houssem, mot pour mot : journal du 02/12 (matin)"),
    *suite("- **02/12, vers 11 h 10** — Houssem, mot pour mot, sur l'envoi de l'appel"),
    *suite("- **02/12, 11 h 08** —"),
    *suite("- **02/12, vers 10 h 52** —"),
    *suite("- **02/12, vers 10 h 47** —"),
    *suite("- **02/12, vers 10 h 41** —"),
]
revues = [
    ligne("- **Étude du lot 2** (PR #133, 02/12) : une revue"),
    ligne("- **Appel AdSense** (texte hors du dépôt, 02/12) : une revue"),
]
reportes = [
    ligne("- **GitHub Pro et branche `main` protégée**"),
    ligne("- **Compte GitHub séparé pour Claude**"),
]
idees = [
    ligne("- Frais kilométriques : hors périmètre, décision de Houssem du 01/12/2026"),
    ligne("- Étape 7 : `fetch-depth: 0` dans la CI"),
    ligne("- Étape 8 : `lastmod` dans `sitemap.xml`"),
]
archive = [
    "# Archives du journal : décisions et revues du 02/12 (matin), points reportés clos (déplacés du journal le 02/12/2026 au soir, sans réécriture : script `travaux/journal/archiver_17.py`, vérifié par `travaux/journal/verifier.py`)",
    "",
    "## Historique des décisions (02/12, de 10 h 41 à 11 h 10 : AdSense, Cloudflare, appel, promotion, journal #134)",
    *decisions,
    "",
    "## Revues indépendantes (étude du lot 2, appel AdSense, 02/12)",
    *revues,
    "",
    "## « Reporté après la mise en ligne » : deux points clos par la protection de `main` (posée le 16/11, constatée par l'API)",
    *reportes,
    "",
    "## Idées reportées closes (frais kilométriques décidés ; `lastmod` fait au livrable 7.5a ; `fetch-depth` sans objet)",
    *idees,
    "",
]
for l in decisions + revues + reportes + idees:
    lignes.remove(l)
index = "- `04zf_archives_decisions_et_revues_du_02_12_matin.md` : déplacés du journal le 02/12/2026 au soir, sans réécriture : les décisions du 02/12 de 10 h 41 à 11 h 10 et leurs suites (appel AdSense, journal #134), les revues de l'étude du lot 2 et de l'appel AdSense, et deux points de « Reporté après la mise en ligne » clos par la protection de `main` (GitHub Pro, compte GitHub séparé pour Claude), et trois idées reportées closes."
derniere = max(i for i, l in enumerate(lignes) if l.startswith("- `04"))
lignes.insert(derniere + 1, index)
sortie.mkdir(parents=True, exist_ok=True)
(sortie / "04_journal_avancement.md").write_text("\n".join(lignes), encoding="utf-8")
(sortie / ZF).write_text("\n".join(archive), encoding="utf-8")
print("Écrit :", sortie / "04_journal_avancement.md", sortie / ZF)
