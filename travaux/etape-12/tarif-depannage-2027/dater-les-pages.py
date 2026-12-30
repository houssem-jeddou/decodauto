# Le jour de la mise en ligne : « Mis à jour le » sur les 32 pages qui affichent le tarif (règle 14 b : un chiffre et une source changent),
# et l'entrée du même jour dans l'historique du dossier PureTech (DATES-HISTORIQUE).
# Usage : python3 travaux/etape-12/tarif-depannage-2027/dater-les-pages.py AAAA-MM-JJ
import re
import sys
from pathlib import Path

ICI = Path(__file__).resolve().parent
RACINE = ICI.parents[2]
HISTORIQUE = "Tarif 2027 du dépannage sur autoroute, fixé par l'arrêté du 23 décembre 2026."

jour = sys.argv[1]
assert re.fullmatch(r'2027-\d{2}-\d{2}', jour), 'le tarif 2027 entre en vigueur le 1er janvier 2027 : date de 2027 attendue'
pages = set((ICI / 'pages.txt').read_text(encoding='utf-8').split())
faites = set()
for fichier in sorted((RACINE / 'src/content').rglob('*.md')):
    texte = fichier.read_text(encoding='utf-8')
    identifiant = re.search(r'^id: (\S+)$', texte, re.M).group(1)
    if identifiant not in pages:
        continue
    texte, n = re.subn(r'^date_modification: .*$', f'date_modification: {jour}', texte, flags=re.M)
    assert n == 1, fichier
    if identifiant == 'moteur-puretech':
        assert texte.count('journal_modifications:\n') == 1
        texte = texte.replace('journal_modifications:\n', f'journal_modifications:\n  - date: {jour}\n    resume: "{HISTORIQUE}"\n')
    fichier.write_text(texte, encoding='utf-8')
    faites.add(identifiant)
assert faites == pages, pages - faites
print(f'{len(faites)} pages datées du {jour}')
