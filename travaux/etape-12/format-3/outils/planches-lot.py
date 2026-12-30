#!/usr/bin/env python3
"""Planches de synthèse d'un lot de pages au format 3, à partir des captures de capturer-lot.cjs.

  python3 planches-lot.py <captures avant> <captures après> <dossier de sortie> <page>…

Sorties (JPEG) : avant-apres-telephone, avant-apres-ordinateur (premiers écrans, page en ligne au-dessus de la nouvelle) ;
secours-telephone, secours-ordinateur (police du site bloquée) ; entieres-telephone (pages entières, de haut en bas) ;
voitures-telephone (la partie « votre voiture », chaque voiture choisie). Rien n'est retouché : images réduites et mises côte à côte.
"""
import sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

avant, apres, sortie, *pages = sys.argv[1:]
avant, apres, sortie = Path(avant), Path(apres), Path(sortie)
sortie.mkdir(parents=True, exist_ok=True)
FOND, ENCRE, MARGE = (120, 124, 132), (255, 255, 255), 14
def police(taille):
    for chemin in ('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', '/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf'):
        if Path(chemin).exists():
            return ImageFont.truetype(chemin, taille)
    return ImageFont.load_default()

def reduite(chemin, largeur, hauteur_max=None):
    im = Image.open(chemin).convert('RGB')
    im = im.resize((largeur, round(im.height * largeur / im.width)), Image.LANCZOS)
    return im if hauteur_max is None or im.height <= hauteur_max else im.crop((0, 0, largeur, hauteur_max))

def planche(nom, rangees, largeur, hauteur_max=None, qualite=80):
    """`rangees` : liste de (étiquette, liste de chemins)."""
    blocs = [(e, [reduite(c, largeur, hauteur_max) for c in cs if Path(c).exists()]) for e, cs in rangees]
    blocs = [(e, ims) for e, ims in blocs if ims]
    if not blocs:
        print(f'{nom} : aucune capture, planche non faite')
        return
    n = max(len(ims) for _, ims in blocs)
    titre = 34
    haut = MARGE + sum((titre if e else 0) + max(i.height for i in ims) + MARGE for e, ims in blocs)
    toile = Image.new('RGB', (MARGE + n * (largeur + MARGE), haut), FOND)
    d, f, y = ImageDraw.Draw(toile), police(20), MARGE
    for e, ims in blocs:
        if e:
            d.text((MARGE, y + 2), e, font=f, fill=ENCRE)
            y += titre
        for k, im in enumerate(ims):
            toile.paste(im, (MARGE + k * (largeur + MARGE), y))
        y += max(i.height for i in ims) + MARGE
    chemin = sortie / f'{nom}.jpg'
    toile.save(chemin, quality=qualite, optimize=True)
    print(f'{chemin} : {toile.width} × {toile.height}, {chemin.stat().st_size // 1024} Ko')

def par(liste, n):
    return [liste[i:i + n] for i in range(0, len(liste), n)]

# Téléphone : cinq pages par rangée, la page en ligne au-dessus de la nouvelle. Ordinateur : une page par rangée, l'une à côté de l'autre.
rangees = []
for groupe in par(pages, 5):
    rangees.append(('Aujourd’hui en ligne', [avant / f'{p}-telephone.jpg' for p in groupe]))
    rangees.append(('Nouvelle page', [apres / f'{p}-telephone.jpg' for p in groupe]))
planche('avant-apres-telephone', rangees, 375)
planche('avant-apres-ordinateur', [('À gauche, la page en ligne aujourd’hui ; à droite, la nouvelle' if k == 0 else '', [avant / f'{p}-ordinateur.jpg', apres / f'{p}-ordinateur.jpg']) for k, p in enumerate(pages)], 700)
planche('secours-telephone', [('', [apres / f'{p}-telephone-secours.jpg' for p in g]) for g in par(pages, 5)], 375)
planche('secours-ordinateur', [('', [apres / f'{p}-ordinateur-secours.jpg' for p in g]) for g in par(pages, 2)], 700)
planche('entieres-telephone', [('', [apres / f'{p}-telephone-entiere.jpg' for p in g]) for g in par(pages, 5)], 300, qualite=72)
planche('voitures-telephone', [('', sorted(apres.glob(f'{p}-telephone-voiture-*.jpg'))) for p in pages], 260, qualite=74)
