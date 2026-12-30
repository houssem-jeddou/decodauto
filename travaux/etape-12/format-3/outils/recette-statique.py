"""Recette de l'étape 9, partie statique : SEO, transparence, publicité, plan du site, titres H2 avant et après.
Usage : python3 -I recette-statique.py <dist en mode production> <dist de référence (main)>"""
import html, json, re, sys
from pathlib import Path

dist, ref = Path(sys.argv[1]), Path(sys.argv[2])
SITE = 'https://decodauto.com'


def pages(d):
    return {'/' + str(p.parent.relative_to(d)).replace('.', '', 1).strip('/') + ('/' if p.parent != d else ''): p
            for p in d.rglob('index.html')}


def texte(s):
    s = re.sub(r'</?(?:span|b|i|em|strong|abbr|sup|sub|a)\b[^>]*>', '', s)  # balises dans la ligne : aucun espace ajouté
    return re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', ' ', s))).strip()


def h2(s):
    return [texte(x) for x in re.findall(r'<h2[^>]*>(.*?)</h2>', s, re.S)]


avant, apres = pages(ref), pages(dist)
print('pages', len(avant), len(apres), 'mêmes adresses' if set(avant) == set(apres) else set(avant) ^ set(apres))
plan = (dist / 'sitemap.xml').read_text()
lastmod = dict(re.findall(r'<loc>([^<]+)</loc>(?:<lastmod>([^<]+)</lastmod>)?', plan))
plan_avant = dict(re.findall(r'<loc>([^<]+)</loc>(?:<lastmod>([^<]+)</lastmod>)?', (ref / 'sitemap.xml').read_text()))
print('plan du site', len(plan_avant), len(lastmod), 'mêmes adresses' if set(plan_avant) == set(lastmod) else 'ÉCART')

defauts, titres, descriptions = [], {}, {}
modifiees = []
for a, f in sorted(apres.items()):
    s = f.read_text()
    nouvelle = a not in avant
    s0 = s if nouvelle else avant[a].read_text()
    # la différence de mode (noindex) ne compte pas
    norm = lambda x: re.sub(r'<meta name="robots"[^>]*>', '', x)
    if norm(s) != norm(s0):
        modifiees.append(a)
    t = html.unescape(re.search(r'<title>(.*?)</title>', s, re.S).group(1))
    d = html.unescape(re.search(r'<meta name="description" content="([^"]*)"', s).group(1))
    titres.setdefault(t, []).append(a)
    descriptions.setdefault(d, []).append(a)
    can = re.search(r'<link rel="canonical" href="([^"]+)"', s).group(1)
    robots = re.findall(r'<meta name="robots" content="([^"]*)"', s)
    ld = []
    for bloc in re.findall(r'<script type="application/ld\+json">(.*?)</script>', s, re.S):
        j = json.loads(bloc)
        ld += [x['@type'] for x in (j.get('@graph') or [j])]
    pb = []
    if len(d) > 155:
        pb.append(f'description {len(d)}')
    if len(re.findall(r'<h1[\s>]', s)) != 1:
        pb.append('H1')
    if can != SITE + a:
        pb.append('canonical ' + can)
    if '<html lang="fr"' not in s:
        pb.append('lang')
    if robots != ['max-image-preview:large']:
        pb.append('robots ' + str(robots))
    if s.count('data-mention-ia') < 1:
        pb.append('mention IA')
    if s.count('data-signaler-erreur') < 1:
        pb.append('signaler')
    if SITE + a not in lastmod:
        pb.append('absente du plan')
    if re.search(r'<script(?![^>]*ld\+json)', s):
        pb.append('script')
    tiers = [u for u in re.findall(r'(?:src|srcset)="(https?://[^"]+)"', s)]
    if tiers:
        pb.append('ressource tierce ' + str(tiers[:2]))
    if pb:
        defauts.append((a, pb))
    if nouvelle:
        print(f'\n{a}\n  NOUVELLE PAGE · title {len(t)} · description {len(d)} · {"+".join(ld)} · lastmod {lastmod.get(SITE + a)}')
    if a in modifiees:
        corps = s.split('data-sources')[0]
        dit = texte(corps)
        print(f'\n{a}\n  title {len(t)} · {"inchangé" if t == html.unescape(re.search(r"<title>(.*?)</title>", s0, re.S).group(1)) else "CHANGÉ"} · description {len(d)} · {"+".join(ld)} · lastmod {lastmod.get(SITE + a)} (avant {plan_avant.get(SITE + a)}) · pub {s.count("data-emplacement-pub")}')
        h0, h1 = h2(s0), h2(s)
        print('  H1', 'inchangé' if texte(re.search(r'<h1[^>]*>(.*?)</h1>', s, re.S).group(1)) == texte(re.search(r'<h1[^>]*>(.*?)</h1>', s0, re.S).group(1)) else 'CHANGÉ')
        if h0 == h1:
            print(f'  H2 : {len(h1)}, inchangés')
        else:
            print('  H2 retirés :', [x for x in h0 if x not in h1])
            print('  H2 ajoutés :', [x for x in h1 if x not in h0])
        for m in ('verdict retenu', 'consigne retenue'):
            if m in dit.lower():
                print('  EXPRESSION', m)
print('\npages modifiées', len(modifiees), '· nouvelles', [a for a in apres if a not in avant])
print('titles en double', [v for v in titres.values() if len(v) > 1], 'descriptions en double', [v for v in descriptions.values() if len(v) > 1])
print('défauts', defauts or 'aucun')
