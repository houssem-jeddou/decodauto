---
# Validé par Houssem le 17/11/2026 à 22 h 44, mot pour mot : « Je valide tout ! Goo » (ligne de validation de la page, paquet du lot C5,
# §6). Étape 11 (vague C), lot C5 : page « huile 10W40 » (modèle fluide, format 2), enfant de la page « huile moteur ».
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
# - Illustration : `huile-10w40-bidon`, dessinée pour cette page (travaux/etape-11/generer-illustrations.py).
# - Lot P1 de l'audit n° 2 (30/11/2026) : notices Fiat Panda, 500, 500L et Punto lues (aucune ne cite la 10W-40) ;
#   encadré inchangé ; explications communes raccourcies, renvoyées à la page « huile moteur ».
# - Demande de changement n° 50, lot 1 (29/12/2026) : notices Ford Fiesta (08/2009) p. 138, Fusion (03/2011) p. 117 et
#   Kuga (12/2009) p. 159, et Opel Corsa (01/2012) p. 204, 205 et 207, en français, lues à l'écran le 29/12 ; title changé
#   (config/changements-de-titre.json) ; encadré (réponse directe, ligne 2) validé par Houssem le 30/12/2026.
id: huile-10w40
title: "Huile 10W40 : pour quelle voiture, essence ou diesel ?"
h1: "Huile 10W40 : que veut dire 10W40, et puis-je en mettre dans ma voiture ?"
description: "Pour quelle voiture, l'huile 10W40 ? Celles dont la notice la cite, essence ou diesel : trois Ford l'admettent pour l'appoint. Ce que veut dire 10W40."
libelle_court: Huile 10W40
question_decision: "Puis-je mettre de l'huile 10W40 dans ma voiture ?"
reponse_directe: "Seulement si la notice ou le plan d'entretien de votre voiture la cite. Parmi les notices lues, trois Ford (Fiesta, Fusion, Kuga, 2009 à 2011) l'admettent, essence et diesel, pour un appoint si l'huile prévue est introuvable."
situations:
  - situation: "Ni la notice ni le plan d'entretien de votre voiture ne citent la 10W40"
    verdict: oui avec précautions
    urgence: aucune
    action: "Vous pouvez rouler. Pour l'appoint ou la vidange, ne versez pas de 10W40 : prenez l'huile que demande votre notice ou votre plan d'entretien, et demandez au réseau de la marque en cas de doute."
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
  - situation: "Votre notice cite la 10W40 seulement pour l'appoint, si l'huile prévue est introuvable (Ford Fiesta et Kuga de 2009, Fusion de 2011)"
    verdict: oui avec précautions
    urgence: aucune
    action: "Vous pouvez rouler. Si un appoint est nécessaire, prenez d'abord l'huile prévue, sinon une 5W30 à la norme ACEA que cite votre notice. À défaut, une 10W40 à cette norme convient, jamais s'il fait moins de -20 °C."
    citations:
      - source: notice-ford-fiesta-2009
        emplacement: "p. 138, « Spécifications techniques », « Appoint d'huile »"
        extrait: "S'il vous est difficile de trouver une huile qui réponde à la spécification définie par WSS-M2C913-B, vous devez utiliser l'huile SAE 5W-30 (de préférence), SAE 5W-40 (sauf sur les véhicules avec carburant E85) ou SAE 10W-40 répondant à la spécification définie par ACEA A1/B1 (de préférence) ou ACEA A3/B3."
        verdict: oui avec précautions
        urgence: aucune
      - source: notice-ford-fusion-2011
        emplacement: "p. 117, « Spécifications techniques », « Note »"
        extrait: "Si le véhicule est utilisé dans des températures inférieures à -20°C, ne pas utiliser l'huile moteur SAE 10W-40."
        verdict: oui avec précautions
        urgence: aucune
      - source: notice-ford-kuga-2009
        emplacement: "p. 159, « Spécifications techniques », « Appoint d'huile »"
        extrait: "L'utilisation de ces huiles peut entraîner des périodes de démarrage plus longues, une baisse de performances du moteur, une augmentation de la consommation de carburant et du niveau des rejets polluants."
        verdict: oui avec précautions
        urgence: aucune
element_unique: tableau
format: 2
illustration:
  fichier: huile-10w40-bidon
  alt: "L'étiquette d'un bidon d'huile sans marque : le grade SAE 10W-40, une classe ACEA, le symbole API et une norme ; à côté, ce que dit chaque partie du grade : 10W pour le démarrage à froid, 40 pour la viscosité à chaud, et la norme à comparer avec la notice"
  legende: "Sur le bidon, le grade (10W-40) ne suffit pas : cherchez aussi la norme que demande la notice de votre voiture. Sens du grade selon la notice Toyota Yaris."
normes:
  - "Celles que demande la notice ou le plan d'entretien de votre voiture"
  - "Ford Fiesta (2009) et Kuga (2009), appoint en 10W-40 : ACEA A1/B1 de préférence, ou A3/B3"
  - "Ford Fusion (2011), appoint en 10W-40 : ACEA A5/B5 de préférence, ou A3/B3"
  - "Toyota Yaris non hybride : 0W-16, 0W-20 ou 5W-30"
  - "Fiat Panda, 500, 500L et Punto : 5W-40, 5W-30 ou 0W-30 selon le moteur"
  - "Seat Ibiza : huile conforme aux normes VW."
comment_verifier: "Jauge entre les repères mini et maxi, au moment que donne votre notice. Pour un appoint, la notice Toyota Yaris demande une huile du même type que celle du moteur, pas une 10W40 que la notice ne demande pas."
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
  - notice-ford-fiesta-2009
  - notice-ford-fusion-2011
  - notice-ford-kuga-2009
  - notice-opel-corsa-2012
auteur: houssem-jeddou
date_publication: 2026-11-17
date_modification: 2026-12-30
date_revue: 2026-11-17
prochaine_revue: 2027-11-17
# Encadré de décision (question, réponse directe, lignes, coût probable) validé par Houssem le 17/11/2026 à 22 h 44
# (lot C5, travaux/etape-11/lot-c5/paquet-lot-c5.md, §6).
# Réponse directe et ligne 2 validées par Houssem le 30/12/2026 à 9 h 18 (carte : « Oui, valider et publier » ; demande n° 50, lot 1,
# travaux/etape-12/demande-50/lot-1/paquet-lot-1.md).
validation: 3796855eb39c26b1b05c779c84eed4da045e07894c82e52d894d23d1121c4124
---

## Huile 10W40 : pour quelle voiture ?

Une voiture dont la notice cite ce grade. Parmi les notices de voitures lues, trois Ford l'admettent, en essence comme en diesel, pour l'appoint seulement : si l'huile prévue est difficile à trouver, Ford accepte une 5W-30 (de préférence), une 5W-40 (sauf véhicules E85) ou une 10W-40 à la norme ACEA citée ({{cite:notice-ford-fiesta-2009|p. 138}} ; {{cite:notice-ford-fusion-2011|p. 117}} ; {{cite:notice-ford-kuga-2009|p. 159}}).

Ford prévient que ces huiles peuvent allonger le démarrage, réduire les performances et augmenter la consommation de carburant et la pollution ; la notice Fusion ajoute que des huiles inappropriées risquent d'endommager le moteur, hors garantie Ford ({{cite:notice-ford-fusion-2011|p. 117}}). Aucune notice lue ne fait de la 10W-40 l'huile normale d'une voiture vendue en France.

{{tableau}}

| Notice | Grades cités | 10W-40 citée ? |
|---|---|---|
| Ford Fiesta (notice d'août 2009), essence et diesel | 5W-30 ; à défaut 5W-40 ou 10W-40 | Oui, pour l'appoint : ACEA A1/B1 ou A3/B3 |
| Ford Fusion (notice de mars 2011), essence et diesel | À défaut de l'huile prévue : 5W-30, 5W-40 ou 10W-40 | Oui, pour l'appoint : ACEA A5/B5 ou A3/B3 |
| Ford Kuga (notice de décembre 2009), essence et diesel | À défaut de l'huile prévue : 5W-30, 5W-40 ou 10W-40 | Oui, pour l'appoint : ACEA A1/B1 ou A3/B3 |
| Opel Corsa (notice de janvier 2012), essence et diesel | 5W-30, 5W-40, 0W-30 ou 0W-40 en France | Non en France ; seulement pour des pays hors d'Europe et cinq pays, dont la Turquie |
| Toyota Yaris (génération 2020, non hybride) | 0W-16 de préférence, 0W-20, 5W-30 | Non |
| Fiat Panda 2e génération (notice de septembre 2011) | 5W-40 (essence), 5W-30 (diesel 1.3 Multijet 75 ch) | Non |
| Fiat 500 (notice de juillet 2017) | 5W-40, 0W-30 (TwinAir, diesel Euro 6), 5W-30 (diesel Euro 5) | Non |
| Fiat 500L (notice de janvier 2018) | 5W-40, 0W-30 (TwinAir, diesel) | Non |
| Fiat Punto (notice de novembre 2011) | 5W-40 (essence), 5W-30 (diesel) | Non |
| Peugeot 208, Citroën C3, Renault Clio 5, Dacia Sandero 3, Seat Ibiza | Aucun grade : plan ou document d'entretien, normes VW pour Seat | Non |

Le tableau reprend les notices lues ({{cite:notice-opel-corsa-2012|p. 204-207}} ; {{cite:notice-toyota-yaris|p. 330}} ; {{cite:notice-fiat-panda|p. 204}} ; {{cite:notice-fiat-500|p. 182}} ; {{cite:notice-fiat-500l|p. 226}} ; {{cite:notice-fiat-punto|p. 252}}). Chaque ligne ne vaut que pour la notice citée : pour votre voiture, sa notice fait foi.

## Que veut dire 10W40 ?

10W40 se lit en deux temps : 10W, la tenue au démarrage à froid, et 40, la viscosité une fois le moteur chaud. Le sens de ces nombres vient de la notice Toyota Yaris (génération 2020, non hybride) : plus le premier est petit, plus le moteur démarre facilement par temps froid ({{cite:notice-toyota-yaris|p. 330}}).

Un bidon de 10W40 n'en dit pas assez pour décider : la notice exige aussi une norme précise, que la page [huile moteur](/huile-moteur/) apprend à repérer.

## Ma notice ne cite pas la 10W40 : que faire ?

{{repere:ligne-1}}

Suivre la notice, qui seule peut autoriser une 10W40. La plupart de celles lues ne le font pas : Toyota pour la Yaris non hybride s'en tient à 0W-16, 0W-20 et 5W-30 ; Fiat donne, selon le moteur des Panda, 500, 500L et Punto, de la 5W-40, de la 5W-30 ou de la 0W-30 ; Peugeot, Citroën, Renault, Dacia et Seat ne donnent aucun grade ({{cite:notice-toyota-yaris|p. 330}} ; {{cite:notice-fiat-panda|p. 204}} ; {{cite:notice-fiat-500|p. 182}} ; {{cite:notice-fiat-500l|p. 226}} ; {{cite:notice-fiat-punto|p. 252}}). Aucune liste de voitures ne remplace la notice de la vôtre.

Gardez le bidon de 10W40 pour une voiture dont la notice le demande. Peugeot et Citroën font vérifier, avant un appoint ou une vidange, la conformité de l'huile au moteur, et Peugeot lie la garantie contractuelle à l'huile recommandée ({{cite:notice-peugeot-208|p. 166}} ; {{cite:notice-citroen-c3|p. 113}}). {{verdict:ligne-1}}, selon l'encadré : vous pouvez continuer à rouler.

Si vous avez déjà versé une autre huile que celle de la notice, voyez la page [huile moteur](/huile-moteur/).

## Huile 10W40 et température

Ne l'utilisez pas s'il fait moins de -20 °C : les trois notices Ford qui admettent la 10W-40 le précisent ({{cite:notice-ford-fiesta-2009|p. 138}} ; {{cite:notice-ford-fusion-2011|p. 117}} ; {{cite:notice-ford-kuga-2009|p. 159}}). Le graphique de la notice Toyota Yaris, lui, ne montre pas ce grade ({{cite:notice-toyota-yaris|p. 330}}). Selon le document de l'ACEA, en anglais (traduction decodauto), un constructeur peut indiquer des exigences de viscosité selon la température ambiante : c'est la notice de votre voiture qui le dit ({{cite:acea-oil-sequences-2023|p. 6-7}}).

## Huile 10W40 diesel ou essence ?

Le grade ne le dit pas. Les notices Ford Fiesta, Fusion et Kuga admettent la 10W40 pour l'appoint sans distinguer l'essence du diesel : c'est la norme ACEA du bidon qui compte.

Selon le document de l'ACEA (association des constructeurs européens d'automobiles), en anglais (traduction decodauto), les huiles de la classe C sont prévues pour les moteurs essence et diesel ({{cite:acea-oil-sequences-2023|p. 4}}). La page [huile moteur](/huile-moteur/) dit ce que les notices demandent selon le moteur.

## ACEA C sur le bidon : que veut dire cette classe ?

C2, C3 et C4 sont des classes du document « Oil Sequences » 2023 de l'ACEA, en anglais (traduction decodauto) : des huiles compatibles avec le catalyseur et le filtre à particules, prévues pour des intervalles de vidange allongés ({{cite:acea-oil-sequences-2023|p. 4}}). La page [huile moteur](/huile-moteur/) présente ces classes. Seule la notice de votre voiture dit laquelle elle demande ; « C3 » sur un bidon désigne la classe, pas la Citroën C3.

## Faire l'appoint : quelle huile verser ?

Pas une 10W40 prise au hasard : chez Toyota, l'appoint se fait avec une huile du même type que celle du moteur, et une viscosité inadéquate figure parmi les causes d'une consommation d'huile plus forte ({{cite:notice-toyota-yaris|p. 247-248}}). Le niveau se vérifie comme l'explique la page [huile moteur](/huile-moteur/).

## 10W40 ou 5W40 : quelle différence ?

Le nombre avant le W : 10 au lieu de 5. Selon le sens que donne la notice Toyota Yaris, plus ce nombre est petit, plus le démarrage par temps froid est facile ({{cite:notice-toyota-yaris|p. 330}}). Ce n'est pas une raison de changer de grade : seule la notice de votre voiture dit lequel convient.

Les notices Fiat lues citent la 5W-40 pour des moteurs essence, jamais la 10W-40 ; les notices Ford admettent les deux pour l'appoint. La page [huile 5W40](/huile-moteur/5w40/) présente les moteurs Fiat concernés.

## Ce qu'on lit sur un bidon de 10W40

Le grade SAE 10W-40, une classe ACEA, parfois les symboles API et ILSAC, et la norme d'un constructeur. Pour un appoint, les notices Ford Fiesta et Kuga demandent la norme ACEA A1/B1 ou A3/B3, la Fusion A5/B5 ou A3/B3 ({{cite:notice-ford-fiesta-2009|p. 138}} ; {{cite:notice-ford-fusion-2011|p. 117}} ; {{cite:notice-ford-kuga-2009|p. 159}}). La page [huile moteur](/huile-moteur/) explique chaque mention d'un bidon.
