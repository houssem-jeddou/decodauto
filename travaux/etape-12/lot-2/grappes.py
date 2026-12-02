# Grappes de l'étude du lot 2 (étape 12). Lecture seule de 06 ; écrit l'annexe CSV.
# Usage : python3 -I grappes.py <chemin de 06_base_mots_cles_complete_v2.csv> grappes-lot-2.csv
import csv, re, sys
geo={'10–100':31.6,'100–1k':316,'1k–10k':3160,'10k–100k':31600,'100k–1M':316000}
src, out = sys.argv[1], sys.argv[2]
rows=[r for r in csv.DictReader(open(src,encoding='utf-8-sig')) if r['perimetre']=='Hors' and r['compte_dans_totaux']=='1']
B='Après le lot 1 (à réévaluer)'
ELIG={'Signification (voyant, code)','Symptôme ou panne','Tutoriel (faire soi-même)','Information générale'}
def k(r): return r['mot_cle'].lower()
G=[
 ('G1','Codes défaut, un code par page', lambda r: r['bloc']==B and r['intention'] in ELIG and re.search(r'\bp[02-9][0-9a-f]{3}\b',k(r))),
 ('G2','Codes défaut, requêtes générales', lambda r: r['bloc']==B and k(r) in {'code défaut','prise diag','diag voiture','diagnostic pour voiture'}),
 ('G3','Contrôle technique : quand le faire', lambda r: r['bloc']==B and k(r) in {'controle technique voiture neuve','controle technique tous les combien','premier controle technique'}),
 ('G4','Liquide de frein : changer, purge', lambda r: r['bloc']==B and r['intention'] in ELIG and re.search(r'purg|liquide de frein',k(r)) and not re.search(r'purgeur|automatique|norauto|speedy|moto|prix|tarif',k(r))),
 ('G5','Vérifier l\'huile moteur', lambda r: r['bloc']==B and r['intention'] in ELIG and re.search(r'v[ée]rif.*huile|contr[oô]le huile',k(r)) and 'boite' not in k(r)),
 ('G6','Recharger la batterie avec un chargeur', lambda r: r['bloc']==B and r['intention'] in ELIG and re.search(r'chargeur',k(r)) and re.search(r'recharg|charger|branchement',k(r)) and not re.search(r'electrique|solaire',k(r))),
 ('G7','AdBlue : à quoi il sert', lambda r: r['bloc']==B and k(r)=='a quoi sert adblue'),
 ('G8','Pression des pneus par modèle', lambda r: r['bloc']==B and r['intention'] in ELIG and 'pression' in k(r)),
 ('G9','Voiture qui tremble, volant qui vibre', lambda r: r['bloc']==B and r['intention'] in ELIG and re.search(r'trembl|vibr',k(r))),
 ('G10','Embrayage qui patine', lambda r: r['bloc']==B and r['intention'] in ELIG and 'patine' in k(r)),
 ('G11','Bruit de courroie', lambda r: r['bloc']==B and r['intention'] in ELIG and 'courroie' in k(r) and 'bruit' in k(r)),
 ('G12','Message « antipollution à contrôler »', lambda r: k(r)=='antipollution à contrôler'),
 ('G13','Boîte de vitesses : problème, passage', lambda r: r['bloc']=='Fiabilité par modèle' and r['intention'] in ELIG|{"Fiabilité d'un modèle"} and re.search(r'bo[iî]te',k(r)) and not re.search(r'edc|tucson',k(r))),
 ('G14','Lignes mal étiquetées vers une page existante', lambda r: k(r) in {'voyant adblue combien de km','problème adblue peugeot'} or (r['bloc']==B and 'contre visite' in k(r) and 'autre centre' in k(r))),
]
res=[]; seen=set()
for gid,name,f in G:
    for i,r in enumerate(rows):
        if i in seen: continue
        if f(r): seen.add(i); res.append((gid,name,r))
w=csv.writer(open(out,'w',encoding='utf-8',newline=''))
w.writerow(['grappe','nom','mot_cle','volume_fourchette','volume_indicatif','bloc','intention_06'])
tot={}
for gid,name,r in res:
    v=geo[r['volume_fourchette']]; w.writerow([gid,name,r['mot_cle'],r['volume_fourchette'],round(v),r['bloc'],r['intention']])
    t=tot.setdefault(gid,[name,0,0.0,0,0.0]); t[1]+=1; t[2]+=v
    if r['bloc']==B: t[3]+=1; t[4]+=v
for gid,(name,n,v,nb,vb) in tot.items(): print(f'{gid:4} {n:3} {v:>9,.0f}  {name}')
nb=sum(t[3] for t in tot.values()); vb=sum(t[4] for t in tot.values())
bloc=[r for r in rows if r['bloc']==B]; NB=len(bloc); VB=sum(geo.get(r['volume_fourchette'],0) for r in bloc)
print(f'total {len(res)} {sum(t[2] for t in tot.values()):,.0f} ; dans le bloc : {nb}/{NB} ({100*nb/NB:.1f} %), {vb:,.0f}/{VB:,.0f} ({100*vb/VB:.1f} %)')
