---
# Validé par Houssem le 17/11/2026 à 22 h 44, mot pour mot : « Je valide tout ! Goo » (ligne de validation de la page, paquet du lot C5,
# §6). Étape 11 (vague C), lot C5 : page « huile 5W30 » (modèle fluide, format 2), enfant de la page « huile moteur ».
# Empreinte posée après la validation.
# - Sources : notice Toyota Yaris (génération 2020, non hybride) p. 247, 248, 330 et 331 (relevé des sources, §18, lue dans
#   le PDF officiel le 17/11/2026 vers 21 h 35) ; notices Peugeot 208 p. 166, Citroën C3 p. 113, Renault Clio 5 p. 333,
#   Dacia Sandero 3 p. 296, Seat Ibiza p. 293 et 316 (§11, relues à l'écran le 17/11 vers 11 h 50) ; document ACEA 2023
#   p. 4, 6 et 7 (§17, relu à l'écran vers 15 h 20 ; source secondaire, document technique, en anglais : traduction
#   signalée sur la page).
# - Revue indépendante du 17/11 (« à corriger ») : corrections B1, I1 à I5, I7 et mineurs (paquet du lot C5) ; la page mère
#   « huile moteur » n'est pas modifiée (I6, point à trancher du paquet).
# - Pas de ligne de la base `huile-niveau` : son écart renvoie au tableau des notices de la page « voyant huile », que le
#   plan ne lie pas à cette page (FORMAT2-ECART) ; l'appoint est traité dans le texte (point à trancher du paquet). Pas de
#   ligne « autre huile versée » : elle vit sur la page « huile moteur ».
# - Tableau des viscosités et 85W140 : report de la demande de changement n° 35 maintenu.
# - Illustration : `huile-5w30-bidon`, dessinée pour cette page (travaux/etape-11/generer-illustrations.py).
# - Lot P1 de l'audit n° 2 (30/11/2026) : notices Fiat Panda p. 204, 500 p. 182, 500L p. 226 et Punto p. 252 ajoutées
#   (lues dans les PDF officiels le 30/11/2026) ; citation Fiat ajoutée à la ligne 1, réponse directe changée : encadré à
#   revalider par Houssem (paquet travaux/etape-12/lot-p1-grades-huile/paquet-p1.md) ; tableau des voitures.
id: huile-5w30
title: "Huile 5W30 : que veut dire ce grade, et pour quel moteur ?"
h1: "Huile 5W30 : que veut dire 5W30, et puis-je en mettre dans ma voiture ?"
description: "Une 5W30 ne convient que si la notice de votre voiture la cite, avec la norme qu'elle demande. Sens de 5W et 30, classes C2, C3 et C4, étiquette du bidon."
libelle_court: Huile 5W30
question_decision: "Puis-je mettre de l'huile 5W30 dans ma voiture ?"
reponse_directe: "Oui, si la notice ou le plan d'entretien de votre voiture la cite : la Toyota Yaris non hybride l'admet, des Fiat diesel la demandent. Sinon, n'en versez pas. Le bidon doit aussi porter la norme demandée."
situations:
  - situation: "La notice ou le plan d'entretien de votre voiture cite la 5W30 (5W-30) pour son moteur"
    verdict: oui
    urgence: aucune
    action: "Vous pouvez rouler. Pour l'appoint ou la vidange, une 5W30 convient si elle porte aussi la norme que demande la notice : pour la Toyota Yaris non hybride, API SM « Energy-Conserving », SN, SN PLUS ou SP « Resource-Conserving », ou ILSAC GF-6A ; pour les Fiat diesel citées, la qualification FIAT 9.55535-S1."
    citations:
      - source: notice-toyota-yaris
        emplacement: "p. 330, 8.1 « Caractéristiques », « Choix de l'huile moteur »"
        extrait: "Grade d'huile : 0W-16 : Huile moteur multigrade API SN “Resource-Conserving”, SN PLUS “Resource-Conserving” ou SP “Resource-Conserving” ou ILSAC GF-6B 0W-20 et 5W-30 : Huile moteur multigrade API grade SM “Energy-Conserving”, SN “Resource-Conserving”, SN PLUS “Resource-Conserving” or SP “Resource-Conserving” ou ILSAC GF-6A"
        verdict: oui
        urgence: aucune
      - source: notice-fiat-panda
        emplacement: "p. 204, « Fluides et lubrifiants »"
        extrait: "Lubrifiants pour moteurs à gazole (versions 1.3 Multijet 75Ch) […] Lubrifiant synthétique de gradation SAE 5W-30 Qualification FIAT 9.55535-S1"
        verdict: oui
        urgence: aucune
  - situation: "Ni la notice ni le plan d'entretien de votre voiture ne citent la 5W30"
    verdict: oui avec précautions
    urgence: aucune
    action: "Vous pouvez rouler. Pour l'appoint ou la vidange, ne versez pas de 5W30 : prenez l'huile que demande votre notice ou votre plan d'entretien, et demandez au réseau de la marque en cas de doute."
    citations:
      - source: notice-peugeot-208
        emplacement: "p. 166, « Huile moteur », « Caractéristiques de l'huile »"
        extrait: "Avant d'effectuer un complément d'huile ou une vidange du moteur, vérifier que l'huile corresponde à la motorisation et soit conforme aux recommandations indiquées dans le plan d'entretien fourni avec le véhicule […]. L'utilisation d'une huile non recommandée peut entraîner la perte de la garantie contractuelle en cas de défaillance du moteur."
        verdict: oui avec précautions
        urgence: aucune
      - source: notice-citroen-c3
        emplacement: "p. 113, « Huile moteur », « Caractéristiques de l'huile »"
        extrait: "Avant d'effectuer un complément d'huile ou une vidange du moteur, vérifier que l'huile correspond à la motorisation et est conforme aux recommandations du constructeur."
        verdict: oui avec précautions
        urgence: aucune
element_unique: tableau
format: 2
illustration:
  fichier: huile-5w30-bidon
  alt: "L'étiquette d'un bidon d'huile sans marque : le grade SAE 5W-30, une classe ACEA, le symbole API et une norme ; à côté, ce que dit chaque partie du grade : 5W pour le démarrage à froid, 30 pour la viscosité à chaud, et la norme à comparer avec la notice"
  legende: "Sur le bidon, le grade (5W-30) ne suffit pas : cherchez aussi la norme que demande la notice de votre voiture. Sens du grade selon la notice Toyota Yaris."
normes:
  - "Celles que demande la notice ou le plan d'entretien de votre voiture"
  - "Toyota Yaris non hybride : 0W-16 de préférence ; 0W-20 faute de 0W-16, jusqu'à la vidange suivante ; 5W-30 citée, en API SM « Energy-Conserving », SN, SN PLUS ou SP « Resource-Conserving », ou ILSAC GF-6A"
  - "Fiat Panda (diesel 1.3 Multijet 75 ch) et Punto (diesel) : SAE 5W-30, qualification FIAT 9.55535-S1 ; Fiat 500 (diesel Euro 5) : SAE 5W-30, ACEA C2, 9.55535-S1"
  - "Seat Ibiza : huile conforme aux normes VW."
comment_verifier: "Le niveau se lit à la jauge, entre les repères mini et maxi, au moment que donne votre notice. Pour un appoint, la notice Toyota Yaris demande une huile du même type que celle qui se trouve déjà dans le moteur."
quand_changer:
  texte: "À l'échéance du plan ou du document d'entretien de votre voiture, que rappelle le combiné : la page « huile moteur » donne ce que disent les notices sur la vidange."
  sources:
    - notice-peugeot-208
    - notice-renault-clio-5
    - notice-dacia-sandero-3
cout_probable:
  pieces:
    - appoint-huile
    - vidange
  base_de_calcul: "La dépense va de l'appoint d'huile, que vous faites vous-même, à la vidange (entretien) : le grade ne change pas la nature de la dépense."
  sources:
    - notice-peugeot-208
    - notice-toyota-yaris
sources:
  - notice-toyota-yaris
  - notice-peugeot-208
  - notice-citroen-c3
  - notice-renault-clio-5
  - notice-dacia-sandero-3
  - notice-seat-ibiza
  - acea-oil-sequences-2023
  - notice-fiat-panda
  - notice-fiat-500
  - notice-fiat-500l
  - notice-fiat-punto
auteur: houssem-jeddou
date_publication: 2026-11-17
date_modification: 2026-11-30
date_revue: 2026-11-17
prochaine_revue: 2027-11-17
# Encadré de décision (question, réponse directe, lignes, coût probable) validé par Houssem le 17/11/2026 à 22 h 44
# (lot C5, travaux/etape-11/lot-c5/paquet-lot-c5.md, §6).
# Encadré revalidé par Houssem le 30/11/2026 à 16 h 10 (lot P1, point V2 du paquet travaux/etape-12/lot-p1-grades-huile/paquet-p1.md).
validation: 668ccdc155d8213076de67cda7d5384a6c423e8781d4628d6fdf52925168a54b
---

## Que veut dire 5W30 ?

C'est un grade de viscosité SAE, inscrit sur le bidon. Selon la notice Toyota Yaris (génération 2020, non hybride), qui l'explique sur l'exemple de la 0W-16, le nombre avant le W dit l'aptitude de l'huile au démarrage à froid : plus il est petit, plus le moteur démarre facilement par temps froid. Le nombre après le W dit sa viscosité à température élevée : une valeur plus grande convient mieux à des vitesses élevées ou à des charges extrêmes ({{cite:notice-toyota-yaris|p. 330}}).

Pour une 5W30, 5W porte donc sur le démarrage à froid, et 30 sur la viscosité à chaud. Le grade ne suffit pas à choisir une huile : la notice de votre voiture demande aussi une norme, que le bidon doit porter.

## Huile 5W30 : pour quel moteur ?

{{repere:ligne-1}}

Pour celui dont la notice ou le plan d'entretien la cite. La notice Toyota Yaris (génération 2020, non hybride) cite la 5W-30 pour son moteur essence, avec la 0W-16 et la 0W-20 ; elle recommande « de préférence » la 0W-16, montée en usine, pour l'économie de carburant et le démarrage par temps froid. Elle n'admet la 0W-20 que faute de 0W-16, jusqu'à la vidange suivante, et ne dit pas cela de la 5W-30 ({{cite:notice-toyota-yaris|p. 330}}).

Les notices Fiat lues la demandent pour des moteurs diesel : Panda de 2e génération en 1.3 Multijet 75 ch et Punto, en qualification FIAT 9.55535-S1, 500 diesel Euro 5, en ACEA C2. Leurs moteurs essence demandent une 5W-40 ou, pour les 500 et 500L TwinAir, une 0W-30 ; la 500 diesel Euro 6 et la 500L diesel, une 0W-30 ({{cite:notice-fiat-panda|p. 204}} ; {{cite:notice-fiat-500|p. 182}} ; {{cite:notice-fiat-500l|p. 226}} ; {{cite:notice-fiat-punto|p. 252}}).

{{verdict:ligne-1}}, selon l'encadré : une 5W30 convient si elle porte aussi la norme demandée. Les notices Peugeot 208, Citroën C3, Renault Clio 5, Dacia Sandero 3 et Seat Ibiza ne citent aucun grade. Le tableau en bas de page reprend les voitures dont la notice cite la 5W-30 : aucune liste ne remplace la notice de la vôtre.

## Ni ma notice ni mon plan d'entretien ne citent la 5W30 : puis-je en mettre ?

{{repere:ligne-2}}

N'en versez pas : les notices Peugeot 208 et Citroën C3 demandent, avant un appoint ou une vidange, de vérifier que l'huile corresponde à la motorisation et soit conforme au plan d'entretien ou aux recommandations du constructeur. Chez Peugeot, une huile non recommandée peut faire perdre la garantie contractuelle en cas de défaillance du moteur ({{cite:notice-peugeot-208|p. 166}} ; {{cite:notice-citroen-c3|p. 113}}). {{verdict:ligne-2}}, selon l'encadré : la consigne porte sur l'huile à verser, pas sur la conduite.

Si vous avez déjà versé une autre huile que celle de la notice, voyez la page [huile moteur](/huile-moteur/).

## Huile 5W30 et température

Sur le graphique de la notice Toyota Yaris, la 5W-30 couvre, comme la 0W-16 et la 0W-20, toute la plage graduée, de -18 °C à 27 °C, prolongée aux deux extrémités : c'est la plage des températures prévues avant la prochaine vidange ({{cite:notice-toyota-yaris|p. 330}}). Selon le document de l'ACEA, en anglais (traduction decodauto), un constructeur peut indiquer des exigences de viscosité selon la température ambiante ({{cite:acea-oil-sequences-2023|p. 6-7}}).

## Huile 5W30 diesel ou essence ?

Le grade ne le dit pas : la notice Toyota Yaris la cite pour un moteur essence, les notices Fiat lues pour des diesels ({{cite:notice-toyota-yaris|p. 330}} ; {{cite:notice-fiat-panda|p. 204}}). Sur un diesel, quand l'huile d'origine manque, les notices Fiat Panda et Punto admettent en urgence une huile ACEA C2 au moins, à remplacer dès que possible ({{cite:notice-fiat-panda|p. 204}} ; {{cite:notice-fiat-punto|p. 252}}).

Selon le document de l'ACEA (association des constructeurs européens d'automobiles), en anglais (traduction decodauto), les huiles de la classe C sont prévues pour les moteurs essence et diesel ({{cite:acea-oil-sequences-2023|p. 4}}).

## 5W30 C2, C3 ou C4 : quelle différence ?

Ce sont des classes du document « Oil Sequences » 2023 de l'ACEA, en anglais (traduction decodauto) : C2 et C3 sont des huiles à niveau de SAPS moyen, C4 à niveau faible, toutes prévues pour des intervalles de vidange allongés ; C2 vise des moteurs conçus pour des huiles de faible viscosité ({{cite:acea-oil-sequences-2023|p. 4}}). La page [huile moteur](/huile-moteur/) présente les classes C.

Seule la notice de votre voiture dit quelle classe elle demande : la Fiat 500 diesel Euro 5, une 5W-30 ACEA C2 ; la Seat Ibiza admet ACEA C3 pour un appoint d'urgence ({{cite:notice-fiat-500|p. 182}} ; {{cite:notice-seat-ibiza|p. 293}}). La notice Citroën C3 ne cite aucune classe ACEA : « C3 » sur un bidon désigne la classe, pas la voiture.

## Huile Long Life, RN17 : ce que disent les notices

Selon la notice Seat Ibiza, l'entretien flexible utilise une huile longue durée (LongLife) au lieu de l'huile moteur conventionnelle ({{cite:notice-seat-ibiza|p. 316}}). Aucune notice lue n'explique la norme RN17 : les notices Renault Clio 5 et Dacia Sandero 3 renvoient la qualité d'huile au document d'entretien du véhicule ({{cite:notice-renault-clio-5|p. 333}} ; {{cite:notice-dacia-sandero-3|p. 296}}).

## Faire l'appoint : quelle huile verser ?

Pour un appoint, la notice Toyota Yaris demande une huile du même type que celle qui se trouve déjà dans le moteur ({{cite:notice-toyota-yaris|p. 248}}). Sur un diesel Fiat Panda ou Punto, quand l'huile prévue manque, voyez plus haut l'appoint d'urgence en ACEA C2. Pour vérifier le niveau, voyez la page [huile moteur](/huile-moteur/), qui renvoie au niveau d'huile.

## Peut-on mettre de la 5W40 au lieu de la 5W30 ?

Seulement si la notice de votre voiture la cite. La notice Toyota Yaris ne cite que la 0W-16, la 0W-20 et la 5W-30 ; elle cite une huile de viscosité inadéquate parmi les causes d'une consommation d'huile plus forte ({{cite:notice-toyota-yaris|p. 247 et 330}}).

Sur les Fiat lues, la 5W-40 est l'huile de moteurs essence ; leurs diesels demandent une 5W-30 ou une 0W-30 selon la version. La page [huile 5W40](/huile-moteur/5w40/) dit ce que les notices disent de ce grade.

## Ce qu'on lit sur un bidon de 5W30

Le grade, puis ce que votre notice exige en plus : pour la Toyota Yaris, un classement API ou ILSAC ; pour les diesels Fiat cités dans le tableau, la qualification « 9.55535-S1 » (et ACEA C2 sur la 500 Euro 5). La page [huile moteur](/huile-moteur/) explique chaque mention d'un bidon.

## Quelles voitures demandent de la 5W30 ?

{{tableau}}

| Voiture (notice) | Moteur | Huile demandée |
|---|---|---|
| Toyota Yaris (génération 2020, non hybride) | Essence | 5W-30 admise, à côté de la 0W-16 recommandée et de la 0W-20 ; API SM « Energy-Conserving », SN, SN PLUS ou SP « Resource-Conserving », ou ILSAC GF-6A |
| Fiat Panda 2e génération (notice de septembre 2011) | Diesel 1.3 Multijet 75 ch | SAE 5W-30, qualification FIAT 9.55535-S1 |
| Fiat 500 (notice de juillet 2017) | Diesel Euro 5 | SAE 5W-30, ACEA C2, 9.55535-S1 |
| Fiat Punto (notice de novembre 2011) | Diesel | SAE 5W-30, qualification FIAT 9.55535-S1 |

Le tableau reprend les notices lues ({{cite:notice-toyota-yaris|p. 330}} ; {{cite:notice-fiat-panda|p. 204}} ; {{cite:notice-fiat-500|p. 182}} ; {{cite:notice-fiat-punto|p. 252}}). Ne citent pas la 5W-30 : les notices Peugeot 208, Citroën C3, Renault Clio 5, Dacia Sandero 3 et Seat Ibiza (aucun grade). Pour votre voiture, sa notice fait foi.
