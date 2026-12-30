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
# Format 3 le 30/12/2026 (demande de changement n° 51, lot 3) : mêmes title et H1 ; réponse directe, situations, texte et prix
#   récrits, jamais validés : à valider par Houssem avec le lot 3.
id: huile-10w40
title: "Huile 10W40 : pour quelle voiture, essence ou diesel ?"
h1: "Huile 10W40 : que veut dire 10W40, et puis-je en mettre dans ma voiture ?"
description: "Pour quelle voiture, l'huile 10W40 ? Celles dont la notice la cite, essence ou diesel : trois Ford l'admettent pour l'appoint. Ce que veut dire 10W40."
libelle_court: Huile 10W40
question_decision: "Puis-je mettre de l'huile 10W40 dans ma voiture ?"
reponse_directe: "Le 10W dit comment l'huile coule à froid, le 40 à chaud. Mettez-en seulement si votre notice ou votre carnet d'entretien la cite. Les Ford Fiesta et Kuga de 2009 et Fusion de 2011 l'admettent pour dépanner, essence et diesel."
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
format: 3
format3:
  cas:
    - place: haut
      ligne: 1
      dessin: notice-non
      titre: "Ni ma notice ni mon carnet d'entretien ne citent la 10W40"
      consigne: "N'en versez pas."
      suite: "Prenez l'huile que demande votre notice ou votre carnet d'entretien. Un doute ? Demandez à un garage de la marque."
    - place: haut
      ligne: 2
      dessin: bidon
      titre: "Ma notice ne la cite que pour un appoint"
      consigne: "Elle ne sert qu'à dépanner, et jamais s'il fait moins de -20 °C."
      suite: "C'est le cas des Ford Fiesta et Kuga de 2009 et Fusion de 2011. Prenez d'abord l'huile prévue, sinon une 5W30, et la 10W40 en dernier, toujours à la norme ACEA que cite la notice."
  note_prix: "Montant relevé en décembre 2026 chez deux éditeurs, pièce et main-d'œuvre comprises."
  sommaire:
    - vers: "Huile 10W40 : pour quelle voiture ?"
      libelle: Pour quelle voiture
    - vers: Que veut dire 10W40 ?
      libelle: Que veut dire 10W40
    - vers: "10W40 ou 5W40 : quelle différence ?"
      libelle: 10W40 ou 5W40
    - vers: "Quand utiliser de l'huile 10W40 ?"
      libelle: Quand l'utiliser
    - vers: Ce que ça coûte
      libelle: Ce que ça coûte
    - vers: Vous vous demandez aussi
      libelle: "Diesel, froid, ACEA C3"
  ensuite:
    huile-5w30: "Huile 5W30 : pour quelles voitures ?"
    huile-5w40: "Huile 5W40 : pour quelles voitures ?"
illustration:
  fichier: huile-10w40-bidon
  alt: "L'étiquette d'un bidon d'huile sans marque : le grade SAE 10W-40, une classe ACEA, le symbole API et une norme ; à côté, ce que dit chaque partie du grade : 10W pour le démarrage à froid, 40 pour la viscosité à chaud, et la norme à comparer avec la notice"
  legende: "Sur le bidon, cherchez le grade, puis la norme ACEA : comparez les deux avec votre notice."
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
causes:
  - cause: "Rajouter de l'huile vous-même"
    explication: "Vous ne payez que l'huile : pas de main-d'œuvre."
    pieces:
      - appoint-huile
    prix: le prix du bidon
  - cause: "Une vidange au garage"
    explication: "Prix d'une vidange simple, filtre à huile compris : une révision complète coûte plus cher."
    pieces:
      - vidange
---

## Huile 10W40 : pour quelle voiture ?

Aucune notice lue ne fait de la 10W40 l'huile normale d'une voiture vendue en France. Les Ford Fiesta, Kuga et Fusion ci-dessous l'acceptent, en essence comme en diesel, mais seulement en dépannage ({{cite:notice-ford-fiesta-2009|p. 138}} ; {{cite:notice-ford-kuga-2009|p. 159}} ; {{cite:notice-ford-fusion-2011|p. 117}} ; {{cite:notice-opel-corsa-2012|p. 204-207}} ; {{cite:notice-toyota-yaris|p. 330}} ; {{cite:notice-fiat-panda|p. 204}} ; {{cite:notice-fiat-500|p. 182}} ; {{cite:notice-fiat-500l|p. 226}} ; {{cite:notice-fiat-punto|p. 252}}).

{{tableau}}

| Votre voiture | La 10W40 convient-elle ? |
|---|---|
| Ford Fiesta (notice de 2009) | En dépannage, à la norme ACEA A1/B1 de préférence, sinon A3/B3 |
| Ford Kuga (notice de 2009) | En dépannage, à la norme ACEA A1/B1 ou A3/B3 |
| Ford Fusion (notice de 2011) | En dépannage, à la norme ACEA A5/B5 ou A3/B3 |
| Opel Corsa (notice de 2012) | Non en France : 5W-30, 5W-40, 0W-30 ou 0W-40 |
| Toyota Yaris non hybride (depuis 2020) | Non : 0W-16 de préférence, 0W-20 ou 5W-30 |
| Fiat Panda (2e génération) et Fiat Punto (notice de 2011) | Non : 5W-40 en essence, 5W-30 en diesel |
| Fiat 500 (notice de 2017) | Non : 5W-40, 5W-30 ou 0W-30, selon le moteur |
| Fiat 500L (notice de 2018) | Non : 5W-40 ou 0W-30, selon le moteur |
| Peugeot 208, Citroën C3, Renault Clio 5, Dacia Sandero 3, Seat Ibiza | La notice ne donne pas de grade : voyez le carnet d'entretien, ou la norme VW pour la Seat Ibiza |

Votre voiture n'est pas dans la liste ? Aucun tableau ne remplace sa notice : c'est elle qui dit si la 10W40 convient.

## Que veut dire 10W40 ?

C'est le grade de l'huile, en deux chiffres ({{cite:notice-toyota-yaris|p. 330}}).

- **10W, pour le froid.** Plus ce chiffre est petit, plus le moteur démarre facilement par temps froid.
- **40, pour le chaud.** Plus ce chiffre est grand, mieux l'huile convient à la vitesse et aux grosses charges.

Un bidon de 10W40 n'en dit pas assez pour décider : votre notice exige aussi une norme. La page [huile moteur](/huile-moteur/) montre où la lire sur l'étiquette.

## 10W40 ou 5W40 : quelle différence ?

Le démarrage à froid. La 5W40 le facilite plus que la 10W40, puisque son premier chiffre est plus petit ; à chaud, les deux portent le même chiffre ({{cite:notice-toyota-yaris|p. 330}}).

Cela ne permet pas de passer de l'une à l'autre. Les Fiat Panda, 500, 500L et Punto à essence demandent une 5W-40, jamais une 10W-40 : la page [huile 5W40](/huile-moteur/5w40/) dit lesquelles.

## Quand utiliser de l'huile 10W40 ?

Seulement quand votre notice la cite. Une huile de mauvaise viscosité peut faire consommer plus d'huile au moteur, prévient la notice de la Toyota Yaris, qui demande de rajouter une huile du même type que celle qui s'y trouve ({{cite:notice-toyota-yaris|p. 247-248}}).

Sur les Ford Fiesta et Kuga de 2009 et Fusion de 2011, elle sert à un appoint, après l'huile prévue. Si celle-ci est introuvable, la notice préfère une 5W-30 ; elle admet aussi une 5W-40, sauf pour une voiture qui roule à l'E85, ou une 10W-40 ({{cite:notice-ford-fiesta-2009|p. 138}} ; {{cite:notice-ford-kuga-2009|p. 159}} ; {{cite:notice-ford-fusion-2011|p. 117}}). Ces huiles peuvent rendre le démarrage plus long, faire baisser les performances, et augmenter la consommation et la pollution.

Une huile qui ne convient pas peut abîmer le moteur, et la garantie ne joue pas, ajoute la notice de la Ford Fusion ({{cite:notice-ford-fusion-2011|p. 117}}). Vous en avez déjà versé ? La page [huile moteur](/huile-moteur/) dit si vous pouvez rouler.

## Ce que ça coûte

{{pannes}}

## Vous vous demandez aussi

### Ni ma notice ni mon carnet ne citent la 10W40 : que faire du bidon ?

Gardez-le pour une voiture dont la notice la cite. Les notices des Peugeot 208 et Citroën C3 demandent de vérifier, avant un appoint ou une vidange, que l'huile est bien celle prévue pour le moteur ({{cite:notice-peugeot-208|p. 166}} ; {{cite:notice-citroen-c3|p. 113}}). Sur la Peugeot 208, une huile non recommandée peut faire perdre la garantie.

### La 10W40, c'est pour l'essence ou pour le diesel ?

Le grade ne le dit pas. Les Ford Fiesta, Kuga et Fusion l'admettent pour les deux : c'est la norme ACEA du bidon qui compte.

### Peut-on s'en servir par grand froid ?

Non, pas sous -20 °C : les notices des Ford Fiesta, Fusion et Kuga l'interdisent ({{cite:notice-ford-fiesta-2009|p. 138}} ; {{cite:notice-ford-fusion-2011|p. 117}} ; {{cite:notice-ford-kuga-2009|p. 159}}). Un constructeur peut fixer une autre limite : regardez votre notice.

### ACEA C2, C3 ou C4 sur le bidon : qu'est-ce que c'est ?

Des huiles faites pour les voitures à catalyseur et à filtre à particules, dit l'ACEA, l'association des constructeurs européens, dans un document en anglais ({{cite:acea-oil-sequences-2023|p. 4}}). Seule votre notice dit laquelle il vous faut. Et « C3 » ne veut pas dire Citroën C3.
