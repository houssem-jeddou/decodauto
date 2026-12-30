---
# Validé par Houssem le 17/11/2026 à 22 h 44, mot pour mot : « Je valide tout ! Goo » (ligne de validation de la page, paquet du lot C5,
# §6). Étape 11 (vague C), lot C5 : page « huile 5W40 » (modèle fluide, format 2), enfant de la page « huile moteur ».
# Empreinte posée après la validation.
# - Lot P1 de l'audit n° 2 (30/11/2026) : notices Fiat Panda p. 204, 500 p. 182, 500L p. 226 et Punto p. 252 ajoutées
#   (lues dans les PDF officiels le 30/11/2026) ; ligne 1 ajoutée, réponse directe changée : encadré à revalider par
#   Houssem (paquet travaux/etape-12/lot-p1-grades-huile/paquet-p1.md) ; tableau des voitures, explications communes
#   renvoyées à la page « huile moteur ».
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
# - Illustration : `huile-5w40-bidon`, dessinée pour cette page (travaux/etape-11/generer-illustrations.py).
id: huile-5w40
title: "Huile 5W40 : que veut dire ce grade, et pour quel moteur ?"
h1: "Huile 5W40 : que veut dire 5W40, et puis-je en mettre dans ma voiture ?"
description: "Une 5W40 convient si la notice de votre voiture la cite, comme celles des Fiat Panda, 500, 500L et Punto essence. Sens de 5W et 40, classe C3, bidon."
libelle_court: Huile 5W40
question_decision: "Puis-je mettre de l'huile 5W40 dans ma voiture ?"
reponse_directe: "Oui, si la notice ou le plan d'entretien de votre voiture la cite : des Fiat Panda, 500, 500L et Punto essence la demandent, en ACEA C3. Sinon, n'en versez pas. Le bidon doit aussi porter la norme demandée."
situations:
  - situation: "La notice ou le plan d'entretien de votre voiture cite la 5W40 (5W-40) pour son moteur"
    verdict: oui
    urgence: aucune
    action: "Vous pouvez rouler. Pour l'appoint ou la vidange, une 5W40 convient si elle porte aussi la norme que demande la notice : pour les Fiat essence citées, ACEA C3 et la qualification FIAT 9.55535-S2 (9.55535-T2 pour les versions GPL ou méthane des 500 et 500L)."
    citations:
      - source: notice-fiat-panda
        emplacement: "p. 204, « Fluides et lubrifiants »"
        extrait: "Lubrifiants pour moteurs à essence […] Lubrifiants synthétique de degré SAE 5W-40 ACEA C3 Qualification FIAT 9.55535-S2"
        verdict: oui
        urgence: aucune
      - source: notice-fiat-500
        emplacement: "p. 182, « Fluides et lubrifiants », « Caractéristiques des produits »"
        extrait: "Lubrifiants pour moteurs a essence (versions 1.2 8v et 1.4 16V) […] SAE 5W-40 ACEA C3 / API SN. 9.55535-S2"
        verdict: oui
        urgence: aucune
  - situation: "Ni la notice ni le plan d'entretien de votre voiture ne citent la 5W40"
    verdict: oui avec précautions
    urgence: aucune
    action: "Vous pouvez rouler. Pour l'appoint ou la vidange, ne versez pas de 5W40 : prenez l'huile que demande votre notice ou votre plan d'entretien, et demandez au réseau de la marque en cas de doute."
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
  fichier: huile-5w40-bidon
  alt: "L'étiquette d'un bidon d'huile sans marque : le grade SAE 5W-40, une classe ACEA, le symbole API et une norme ; à côté, ce que dit chaque partie du grade : 5W pour le démarrage à froid, 40 pour la viscosité à chaud, et la norme à comparer avec la notice"
  legende: "Sur le bidon, le grade (5W-40) ne suffit pas : cherchez aussi la norme que demande la notice de votre voiture. Sens du grade selon la notice Toyota Yaris."
normes:
  - "Celles que demande la notice ou le plan d'entretien de votre voiture"
  - "Fiat Panda 2e génération (1.2), Punto essence, 500 (1.2 8V, 1.4 16V) et 500L (1.4 16V) : SAE 5W-40, ACEA C3, qualification FIAT 9.55535-S2"
  - "Fiat 500 et 500L en versions essence et GPL ou méthane : SAE 5W-40, ACEA C3, qualification FIAT 9.55535-T2"
  - "Toyota Yaris non hybride : 0W-16 de préférence, 0W-20 ou 5W-30 ; pas de 5W-40"
  - "Seat Ibiza : huile conforme aux normes VW."
comment_verifier: "Le niveau se lit à la jauge, entre les repères mini et maxi, au moment que donne votre notice. Sur une Fiat 500 ou 500L, faute de l'huile prévue, l'appoint se fait avec un produit aux caractéristiques indiquées par la notice."
quand_changer:
  texte: "Les notices Fiat citées renvoient la vidange au plan d'entretien programmé ; Peugeot, Renault et Dacia, à leur plan ou document d'entretien, dont le combiné rappelle l'échéance."
  sources:
    - notice-fiat-500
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
  - notice-opel-corsa-2012
auteur: houssem-jeddou
date_publication: 2026-11-17
date_modification: 2026-12-30
date_revue: 2026-11-17
prochaine_revue: 2027-11-17
# Encadré de décision (question, réponse directe, lignes, coût probable) validé par Houssem le 17/11/2026 à 22 h 44
# (lot C5, travaux/etape-11/lot-c5/paquet-lot-c5.md, §6).
# Encadré revalidé par Houssem le 30/11/2026 à 16 h 10 (lot P1, point V1 du paquet travaux/etape-12/lot-p1-grades-huile/paquet-p1.md).
validation: f297323fe51eb00034bbd1581b0f423e6e1af0f4d588c8cefc5474dbcbc77564
---

## Que veut dire 5W40 ?

Deux nombres de viscosité SAE : 5W pour le démarrage à froid, 40 pour la viscosité à chaud. La notice Toyota Yaris (génération 2020, non hybride) en donne le sens : un premier nombre plus petit facilite le démarrage par temps froid, un second plus grand convient à des vitesses élevées ou à des charges extrêmes ({{cite:notice-toyota-yaris|p. 330}}).

Le grade ne suffit pas à choisir une huile : la notice de votre voiture demande aussi une norme, que le bidon doit porter. La page [huile moteur](/huile-moteur/) explique ces codes et chaque mention d'un bidon.

## Huile 5W40 : pour quel moteur ?

{{repere:ligne-1}}

Pour celui dont la notice ou le plan d'entretien la cite. Les notices Fiat lues la donnent pour des moteurs essence : Panda de 2e génération (1.2) et Punto, 500 en 1.2 8V et 1.4 16V, 500L en 1.4 16V, avec la classe ACEA C3 et la qualification FIAT 9.55535-S2. Les versions essence et GPL ou méthane des 500 et 500L demandent une 5W-40 de qualification 9.55535-T2 ({{cite:notice-fiat-panda|p. 204}} ; {{cite:notice-fiat-500|p. 182}} ; {{cite:notice-fiat-500l|p. 226}} ; {{cite:notice-fiat-punto|p. 252}}).

{{verdict:ligne-1}}, selon l'encadré. Un même modèle ne demande pas toujours la même huile : les 500 et 500L TwinAir demandent une 0W-30, leurs diesels une 5W-30 ou une 0W-30 ; la notice Punto, elle, donne la 5W-40 à toutes ses versions essence. Sur un moteur essence MultiAir, elle prévient qu'une huile de classe inférieure à ACEA A3 et de grade autre que 5W-40 risque de causer des dommages au moteur, non couverts par la garantie.

Le tableau en bas de page reprend les voitures dont la notice cite la 5W-40, et la phrase qui le suit celles dont la notice ne la cite pas : aucune liste ne remplace la notice de la vôtre.

## Ni ma notice ni mon plan d'entretien ne citent la 5W40 : puis-je en mettre ?

{{repere:ligne-2}}

N'en versez pas : prenez l'huile que nomme votre notice ou votre plan d'entretien, même si une 5W-40 convient à une autre version du même modèle. Peugeot et Citroën demandent de vérifier, avant tout appoint, que l'huile corresponde à la motorisation ; chez Peugeot, une huile non recommandée peut coûter la garantie contractuelle ({{cite:notice-peugeot-208|p. 166}} ; {{cite:notice-citroen-c3|p. 113}}). {{verdict:ligne-2}}, selon l'encadré : la consigne porte sur l'huile à verser, pas sur la conduite.

Si vous avez déjà versé une autre huile que celle de la notice, voyez la page [huile moteur](/huile-moteur/).

## Huile 5W40 et température

La notice Opel Corsa de janvier 2012 admet la 5W-30 ou la 5W-40 jusqu'à -25 °C, et une 0W-30 ou une 0W-40 en dessous ({{cite:notice-opel-corsa-2012|p. 205}}). Le graphique Toyota s'arrête à la 5W-30 ({{cite:notice-toyota-yaris|p. 330}}). Selon le document de l'ACEA, en anglais (traduction decodauto), un constructeur peut indiquer des exigences de viscosité selon la température ambiante : c'est la notice de votre voiture qui le dit ({{cite:acea-oil-sequences-2023|p. 6-7}}).

## Huile 5W40 diesel ou essence ?

Rien dans « 5W40 » ne désigne un carburant. Sur les Fiat lues, c'est pourtant l'huile de moteurs essence, leurs diesels en ayant une autre, détaillée sur la page [huile 5W30](/huile-moteur/5w30/). Selon le document de l'ACEA, en anglais (traduction decodauto), les huiles de la classe C sont prévues pour les moteurs essence et diesel ({{cite:acea-oil-sequences-2023|p. 4}}).

## 5W40 C3 : que veut dire C3 ?

C3 est une classe du document « Oil Sequences » 2023 de l'ACEA, en anglais (traduction decodauto) : une huile compatible avec le catalyseur et le filtre à particules, à niveau de SAPS moyen, prévue pour des intervalles de vidange allongés ({{cite:acea-oil-sequences-2023|p. 4}}). La page [huile moteur](/huile-moteur/) présente les classes C.

Les notices Fiat lues demandent une 5W-40 ACEA C3 pour les moteurs essence qu'elles citent ; chez Seat Ibiza, ACEA C3 est l'une des normes admises pour un appoint d'urgence ({{cite:notice-seat-ibiza|p. 293}}). La notice Citroën C3 ne cite aucune classe ACEA : « C3 » sur un bidon désigne la classe, pas la voiture.

## Faire l'appoint : quelle huile verser ?

Sur une Fiat 500 ou 500L dont la notice demande une 5W-40, si cette huile manque, l'appoint peut se faire avec un produit aux caractéristiques du tableau de la notice ; les performances optimales du moteur ne sont alors plus garanties ({{cite:notice-fiat-500|p. 182}} ; {{cite:notice-fiat-500l|p. 226}}). La vérification du niveau est expliquée depuis la page [huile moteur](/huile-moteur/).

## 5W40 ou 5W30 : quelle différence ?

Le nombre après le W : 40 au lieu de 30, une viscosité à température élevée plus grande, selon le sens que donne la notice Toyota Yaris ({{cite:notice-toyota-yaris|p. 330}}). Ce n'est pas un choix à faire : sur les Fiat lues, la notice donne la 5W-40 à des moteurs essence et la 5W-30 à certains diesels. La page [huile 5W30](/huile-moteur/5w30/) dit quelles notices citent ce grade.

## Ce qu'on lit sur un bidon de 5W40

Sur un bidon de 5W40 destiné à l'une des Fiat essence citées, cherchez « ACEA C3 » et la qualification « 9.55535-S2 » (ou « T2 » pour une version GPL ou méthane) : sans elles, le grade seul ne suffit pas. Les autres mentions, symboles API et ILSAC compris, sont expliquées sur la page [huile moteur](/huile-moteur/).

## Quelles voitures demandent de la 5W40 ?

{{tableau}}

| Voiture (notice) | Moteur | Huile demandée |
|---|---|---|
| Fiat Panda 2e génération (notice de septembre 2011) | Essence 1.2 | SAE 5W-40, ACEA C3, qualification FIAT 9.55535-S2 |
| Fiat 500 (notice de juillet 2017) | Essence 1.2 8V et 1.4 16V | SAE 5W-40, ACEA C3 / API SN, 9.55535-S2 |
| Fiat 500 (notice de juillet 2017) | Essence et GPL | SAE 5W-40, ACEA C3 / API SN, 9.55535-T2 |
| Fiat 500L (notice de janvier 2018) | Essence 1.4 16V | SAE 5W-40, ACEA C3, 9.55535-S2 |
| Fiat 500L (notice de janvier 2018) | Essence et méthane, essence et GPL | SAE 5W-40, ACEA C3, 9.55535-T2 |
| Fiat Punto (notice de novembre 2011) | Essence | SAE 5W-40, ACEA C3, qualification FIAT 9.55535-S2 |

Le tableau reprend les notices lues ({{cite:notice-fiat-panda|p. 204}} ; {{cite:notice-fiat-500|p. 182}} ; {{cite:notice-fiat-500l|p. 226}} ; {{cite:notice-fiat-punto|p. 252}}). Ne citent pas la 5W-40 : la notice Toyota Yaris non hybride (0W-16, 0W-20 ou 5W-30) et les notices Peugeot 208, Citroën C3, Renault Clio 5, Dacia Sandero 3 et Seat Ibiza (aucun grade). Pour votre voiture, sa notice fait foi.
