# Applique la validation du tarif 2027, puis date les 32 pages qui l'affichent. À lancer après la réponse de Houssem, jamais avant.
# Peut être relancé avec une autre date : rien n'est écrit deux fois.
# Usage : python3 travaux/etape-12/tarif-depannage-2027/mettre-en-ligne.py --lu AAAA-MM-JJ --jour AAAA-MM-JJ [--fiche AAAA-MM-JJ] [--arrondi-bas]
#   --lu     le jour où l'arrêté a été lu sur Légifrance par Houssem : date de consultation de l'arrêté et date de vérification du montant
#   --jour   le jour de la mise en ligne : « Mis à jour le » (règle 14 b : un chiffre et une source changent) et historique du dossier PureTech
#   --fiche  la date « Vérifié le » de la fiche F11056 de Service-Public, si elle donne déjà le tarif 2027, relue le jour même
#   --arrondi-bas  seulement si cette fiche écrit 288,61 € au lieu de 288,62 € : le texte prend son chiffre, couvert par la même validation
import argparse
import datetime
import re
from pathlib import Path

ICI = Path(__file__).resolve().parent
RACINE = ICI.parents[2]
EMPREINTE = 'ea946dc7bfb868d7f1d84412fb682c6b384c03a6a474efae0367914a533db1cd'
EMPREINTE_ARRONDI_BAS = '190608e6a7af8cfa2dc00a0e78c78747fa6ae56cfa8708424991e7a3c31c0607'
HISTORIQUE = "Tarif 2027 du dépannage sur autoroute, fixé par l'arrêté du 23 décembre 2026."
MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre']

options = argparse.ArgumentParser()
options.add_argument('--lu', type=datetime.date.fromisoformat, required=True)
options.add_argument('--jour', type=datetime.date.fromisoformat, required=True)
options.add_argument('--fiche', type=datetime.date.fromisoformat)
options.add_argument('--arrondi-bas', action='store_true')
o = options.parse_args()
assert o.jour >= datetime.date(2027, 1, 1), "le tarif 2027 entre en vigueur le 1er janvier 2027 : les pages ne l'annoncent pas avant"
assert o.lu >= datetime.date(2026, 12, 27), "l'arrêté est paru le 27 décembre 2026"


def bloc(texte: str, identifiant: str, champ: str, valeur: str) -> str:
    """Change un champ dans l'objet JSON qui porte cet identifiant, et seulement là."""
    ligne = re.search(rf'^( *)"id": "{re.escape(identifiant)}"', texte, re.M)
    assert ligne is not None, identifiant
    debut = ligne.start()
    fin = texte.index('\n' + ' ' * (len(ligne.group(1)) - 2) + '}', debut)  # l'accolade qui ferme cet objet, au retrait de son ouverture
    objet, n = re.subn(rf'"{champ}": "[^"]*"', lambda _: f'"{champ}": "{valeur}"', texte[debut:fin])
    assert n == 1, (identifiant, champ, n)
    return texte[:debut] + objet + texte[fin:]


couts = RACINE / 'data/couts.json'
texte = couts.read_text(encoding='utf-8')
texte = bloc(texte, 'depannage-autoroute', 'verifie_le', o.lu.isoformat())
haut, voulu = ('288,62 €', '288,61 €') if o.arrondi_bas else ('288,61 €', '288,62 €')
texte = texte.replace(haut, voulu)
assert texte.count(voulu) == 1
texte = bloc(texte, 'depannage-autoroute', 'validation', EMPREINTE_ARRONDI_BAS if o.arrondi_bas else EMPREINTE)
couts.write_text(texte, encoding='utf-8')

sources = RACINE / 'data/sources.json'
texte = bloc(sources.read_text(encoding='utf-8'), 'arrete-2026-12-23-depannage-autoroute', 'date_consultation', o.lu.isoformat())
if o.fiche is not None:
    verifiee = f"{'1er' if o.fiche.day == 1 else o.fiche.day} {MOIS[o.fiche.month - 1]} {o.fiche.year}"
    titre = f'Service-public.fr — Dépannage sur autoroute : quelles sont les règles et les tarifs ? (fiche F11056, vérifiée le {verifiee})'
    texte = bloc(texte, 'service-public-depannage-autoroute', 'titre', titre)
    texte = bloc(texte, 'service-public-depannage-autoroute', 'date_consultation', o.jour.isoformat())
sources.write_text(texte, encoding='utf-8')

pages = set((ICI / 'pages.txt').read_text(encoding='utf-8').split())
faites = set()
for fichier in sorted((RACINE / 'src/content').rglob('*.md')):
    texte = fichier.read_text(encoding='utf-8')
    identifiant = re.search(r'^id: (\S+)$', texte, re.M).group(1)
    if identifiant not in pages:
        continue
    texte, n = re.subn(r'^date_modification: .*$', f'date_modification: {o.jour}', texte, flags=re.M)
    assert n == 1, fichier
    if identifiant == 'moteur-puretech':
        texte = re.sub(r'  - date: \S+\n    resume: "' + re.escape(HISTORIQUE) + r'"\n', '', texte)
        assert texte.count('journal_modifications:\n') == 1
        texte = texte.replace('journal_modifications:\n', f'journal_modifications:\n  - date: {o.jour}\n    resume: "{HISTORIQUE}"\n')
    fichier.write_text(texte, encoding='utf-8')
    faites.add(identifiant)
assert faites == pages, pages - faites
print(f'{len(faites)} pages datées du {o.jour} ; arrêté lu le {o.lu}' + (f' ; fiche Service-Public vérifiée le {o.fiche}' if o.fiche else ''))
