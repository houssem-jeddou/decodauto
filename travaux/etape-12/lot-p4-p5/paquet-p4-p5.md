# Paquet des lots P4 et P5 : codes P0087 et P0299, « voiture qui broute » (audit n° 2)

Lots lancés par la décision de Houssem du 30/11/2026 à 12 h 24 (« 4. Ok go » : sources d'abord, puis réécriture).
Branche `etape-12/lot-p4-p5-codes-broute`, partie du lot P1 (PR #120), dont elle reprend les notices Fiat du registre :
**à fusionner après #120**. Tant que #120 n'est pas validée, la construction échoue sur les trois R4-EMPREINTE de P1
(pages d'huile), pas sur les pages de ce lot. **Aucun encadré ne change ici** ; rien n'est fusionné sans l'accord de
Houssem.

## 1. Ce qui est à valider par Houssem

| # | Point | Recommandation de Claude |
|---|---|---|
| V1 | Faits nouveaux de P0299 (§2) : cas Opel Insignia 2.0 CDTI et 1.6 A16LET (fiches Hella), cas Ford F-150, Expedition et Navigator 3.5L EcoBoost (message SSM 54392) | valider |
| V2 | Section « À-coups à l'accélération : le cas de la fonction SPORT de la Fiat 500 » de « voiture qui broute » (§3), placée sous la section « Moteur essence », sans repère de verdict : elle renvoie à la consigne de l'encadré | valider |
| V3 | Phrases honnêtes raccourcies : P0087 (aucun document sur les 1.4 et 1.6 HDi ni Mercedes) et P0299 (aucun document sur Peugeot, Citroën, Renault, Mercedes, Hyundai, Mazda et les Ford vendues en Europe) | valider |

## 2. Faits nouveaux, code P0299 (documents lus le 30/11/2026)

Sources secondaires (documents techniques, charte §2.2) : elles ne fixent ni verdict, ni urgence, ni action ; l'encadré
reste celui du voyant moteur. Textes en anglais, traduction decodauto.

| Voiture | Ce que dit le document | Source |
|---|---|---|
| Opel Insignia 2.0 CDTI, à partir de 2008 | Message « Service Vehicle Soon », généralement avec une perte de puissance soudaine, parfois le voyant moteur ; P0299 (« air intake pressure too low ») ou P2282, ou les deux ; cause : fissure de la durite d'admission du turbo (« crack […] in the charger intake hose ») ; l'atelier contrôle le circuit d'air et remplace la pièce | Hella Tech World, fiche « Opel Insignia - Loss of engine power » |
| Opel Insignia 1.6 (LLU) A16LET, 2012-2013 | Perte de puissance, voyant moteur ; P0234 et P0299 possibles ; électrovanne de la soupape de décharge (« wastegate ») gênée par un résidu collant dans sa buse ; la fiche la fait remplacer | Hella Tech World, fiche « Opel Insignia - Engine warning light comes on » |
| Ford F-150, Expedition, Lincoln Navigator 2021-2025, 3.5L EcoBoost | P0299 enregistré, bruit de ferraille du turbo possible ; tige de l'actionneur de la soupape de décharge décrochée (« wastegate actuator rod being disconnected ») ; réparation sans remplacer tout l'actionneur | Message de service Ford SSM 54392, publié par la NHTSA (États-Unis), p. 1 |

Non trouvé : aucun document lu (constructeur ou équipementier) sur les Peugeot 1.6 HDi, Citroën, Renault 1.5 dCi ou
Mercedes, pour P0087 comme pour P0299. Les fiches Hella du 2,2 HDi (P0087) étaient déjà sur la page.

## 3. Fait nouveau, « voiture qui broute »

| Voiture (notice) | Page | Extrait court |
|---|---|---|
| Fiat 500 (réf. 603.91.268, 07/2017), fonction SPORT | 47 | « ATTENTION : Pendant l'accélération, des à-coups caractéristiques de la conduite sportive peuvent se vérifier lorsque cette fonction est activée. » |

Vérifié sur l'image de la page : l'avertissement suit la rubrique de la fonction SPORT (bouton SPORT C), pas celle du
mode ECO. Texte de la section : la remarque ne vaut que pendant l'accélération, fonction activée ; un voyant allumé ou
clignotant, ou des à-coups qui continuent sans la fonction ou hors des accélérations, renvoient à la consigne de
l'encadré. Aucune notice lue ne distingue les à-coups à l'accélération de ceux en roulant, ni l'essence du diesel :
pas de section sur ces angles (audit P5 : « sans réponse sourcée, pas de section »). La Toyota Yaris p. 291 n'est pas
reprise dans ce lot (passage non relu) ; ses p. 322-323 sont déjà citées par « perte de puissance » et « surchauffe ».

## 4. Mesures

- Captures avant (construction de `main`) et après, 375 × 667 et 1366 × 800, police chargée et de secours : `captures/`
  (dont la section SPORT et les cas par marque de P0299). FORMAT2-MESURES (`mesures/format2-mesures.txt`) : 0 erreur ;
  signalement déjà présent : l'illustration de « broute » à 2 515 px (encadré de 4 lignes).
- Texte propre commun « perte de puissance » / « voiture qui broute » (`mesures/proximite-apres.json`) : de 32 % et 52 %
  à 26 % et 38 %. **Objectif « sous 30 % » non atteint** pour « broute » : sur 395 suites de 5 mots communes, 119 viennent
  de l'encadré validé (mêmes lignes de la base voyants) ; le reste, du bloc « Notices » et des causes, validés aussi. Aller
  plus loin passerait par une revalidation des causes : non proposé.

## 5. Contrôles (30/11)

`npm run schemas` 0 erreur ; `npm test` 939 sur 939 (nombre de sources secondaires du registre mis à jour : 30, dont 25
documents techniques, 6 Hella, 13 NHTSA) ; `npm run build` : seules les 3 R4-EMPREINTE du lot P1 ; `npm run liens`
0 problème ; indexation durable 0 erreur ; title, H1 et adresses inchangés, « Mis à jour le » au 30/11 sur les trois
pages (vraie modification).

## 6. Revue indépendante (une seule)

Verdict : 1 bloquant, 3 importants, 7 mineurs. Corrigés : section SPORT qui pouvait se lire comme une permission de
rouler (bloquant : « qui ne sont pas une panne » retiré, limites de la notice reprises, renvoi explicite à l'encadré) ;
liste des marques sans document de P0299 ; comparaison sans source de P0087 (« le plus proche ») retirée ; fidélité des
traductions Hella (« généralement », « ou les deux », « peut gêner », réparation attribuée à la fiche) ; notice Fiat
nommée par le registre ; marché de Ford (« document publié aux États-Unis ») ; en-tête de l'outil de capture. Présentés
ici : proximité (§4) ; symptômes et causes de P0299 non complétés par les cas Opel et Ford (causes et coût validés,
encadré gardé) ; coupure « à- / coups » à 1 366 px dans un titre (typographie commune, hors lot). Non relu : ces
corrections.
