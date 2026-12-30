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
# Format 3 le 30/12/2026 (demande de changement n° 51, lot 3) : mêmes title et H1 ; réponse directe, situations, texte et prix
#   récrits, jamais validés : à valider par Houssem avec le lot 3.
id: huile-5w30
title: "Huile 5W30 : que veut dire ce grade, et pour quel moteur ?"
h1: "Huile 5W30 : que veut dire 5W30, et puis-je en mettre dans ma voiture ?"
description: "Puis-je mettre de l'huile 5W30 dans ma voiture ? Oui, si sa notice la cite. Les voitures qui la prennent, la norme à lire sur le bidon, C2, C3 et C4."
libelle_court: Huile 5W30
question_decision: "Puis-je mettre de l'huile 5W30 dans ma voiture ?"
reponse_directe: "Les deux chiffres disent comment l'huile coule : 5W au démarrage à froid, 30 à chaud. Mettez-en seulement si votre notice ou votre carnet d'entretien cite la 5W30, et si le bidon porte aussi la norme demandée."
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
format: 3
format3:
  cas:
    - place: haut
      ligne: 1
      dessin: notice
      titre: "Ma notice ou mon carnet d'entretien cite la 5W30"
      consigne: "Vous pouvez en mettre si le bidon porte aussi la norme demandée."
      suite: "Cette norme est écrite dans la notice, avec le grade."
      lien:
        vers: "Huile 5W30 : pour quelles voitures ?"
        libelle: Voir pour ma voiture
    - place: haut
      ligne: 2
      dessin: notice-non
      titre: "Ni ma notice ni mon carnet d'entretien ne la citent"
      consigne: "N'en versez pas."
      suite: "Prenez l'huile que demande votre notice ou votre carnet d'entretien. Un doute ? Demandez à un garage de la marque."
  note_prix: "Montant relevé en décembre 2026 chez deux éditeurs, pièce et main-d'œuvre comprises."
  sommaire:
    - vers: "Huile 5W30 : pour quelles voitures ?"
      libelle: Pour quelles voitures
    - vers: Que veut dire 5W30 ?
      libelle: Que veut dire 5W30
    - vers: Peut-on mettre de la 5W40 au lieu de la 5W30 ?
      libelle: De la 5W40 à la place
    - vers: "C2, C3 ou C4 sur un bidon de 5W30 : quelle différence ?"
      libelle: C2, C3 ou C4
    - vers: Rajouter de la 5W30
      libelle: En rajouter
    - vers: Ce que ça coûte
      libelle: Ce que ça coûte
    - vers: Vous vous demandez aussi
      libelle: "Diesel, froid, Long Life"
  ensuite:
    huile-5w40: "Huile 5W40 : pour quelles voitures ?"
    huile-10w40: "Huile 10W40 : pour quelles voitures ?"
illustration:
  fichier: huile-5w30-bidon
  alt: "L'étiquette d'un bidon d'huile sans marque : le grade SAE 5W-30, une classe ACEA, le symbole API et une norme ; à côté, ce que dit chaque partie du grade : 5W pour le démarrage à froid, 30 pour la viscosité à chaud, et la norme à comparer avec la notice"
  legende: "Sur le bidon, le grade ne suffit pas : cherchez aussi la norme que demande votre notice."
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
date_modification: 2026-11-30
date_revue: 2026-11-17
prochaine_revue: 2027-11-17
# Encadré de décision (question, réponse directe, lignes, coût probable) validé par Houssem le 17/11/2026 à 22 h 44
# (lot C5, travaux/etape-11/lot-c5/paquet-lot-c5.md, §6).
# Encadré revalidé par Houssem le 30/11/2026 à 16 h 10 (lot P1, point V2 du paquet travaux/etape-12/lot-p1-grades-huile/paquet-p1.md).
validation: 668ccdc155d8213076de67cda7d5384a6c423e8781d4628d6fdf52925168a54b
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

## Huile 5W30 : pour quelles voitures ?

Pour celles dont la notice la cite. En voici cinq, avec la norme que le bidon doit porter ({{cite:notice-toyota-yaris|p. 330}} ; {{cite:notice-ford-fiesta-2009|p. 138}} ; {{cite:notice-fiat-panda|p. 204}} ; {{cite:notice-fiat-500|p. 182}} ; {{cite:notice-fiat-punto|p. 252}}).

{{tableau}}

| Votre voiture | La norme à chercher sur le bidon |
|---|---|
| Toyota Yaris essence, non hybride (depuis 2020) | API SN, SN PLUS ou SP « Resource-Conserving », API SM « Energy-Conserving » ou ILSAC GF-6A |
| Ford Fiesta, essence ou diesel (notice de 2009) | WSS-M2C913-B |
| Fiat Panda diesel 1.3 Multijet 75 ch (2e génération) | 9.55535-S1 |
| Fiat 500 diesel Euro 5 (notice de 2017) | 9.55535-S1 et ACEA C2 |
| Fiat Punto diesel (notice de 2011) | 9.55535-S1 |

- **Toyota Yaris** : la 0W-16, mise en usine, reste préférable. Elle fait moins consommer et démarrer plus facilement par temps froid ({{cite:notice-toyota-yaris|p. 330}}).
- **Opel Corsa de 2012** : la 5W-30 convient jusqu'à -25 °C dehors ({{cite:notice-opel-corsa-2012|p. 205}}).
- **Peugeot 208, Citroën C3, Renault Clio 5, Dacia Sandero 3, Seat Ibiza** : la notice ne donne pas de grade. Regardez le carnet d'entretien, ou la norme VW pour la Seat Ibiza.

## Que veut dire 5W30 ?

C'est le grade de l'huile : sa fluidité à froid, puis à chaud. La notice de la Toyota Yaris l'explique ({{cite:notice-toyota-yaris|p. 330}}).

- **5W, pour le froid.** Plus ce chiffre est petit, plus le moteur démarre facilement par temps froid.
- **30, pour le chaud.** Plus ce chiffre est grand, mieux l'huile convient à la vitesse et aux grosses charges.

Le grade ne dit pas tout. Deux bidons de 5W30 peuvent porter des normes différentes, et la page [huile moteur](/huile-moteur/) explique chaque mention de l'étiquette.

## Peut-on mettre de la 5W40 au lieu de la 5W30 ?

Seulement si votre notice cite aussi la 5W40. Celle de la Toyota Yaris ne l'admet pas, et prévient qu'une huile de mauvaise viscosité peut faire consommer plus d'huile au moteur ({{cite:notice-toyota-yaris|p. 247 et 330}}).

Sur les Fiat Panda, 500 et Punto, ce n'est pas le même moteur : la 5W40 va dans des moteurs essence, la 5W30 dans des diesels. La page [huile 5W40](/huile-moteur/5w40/) dit lesquels.

## C2, C3 ou C4 sur un bidon de 5W30 : quelle différence ?

Ce sont trois classes d'huiles faites pour les voitures à catalyseur et à filtre à particules. Prenez celle que cite votre notice : l'ACEA, l'association des constructeurs européens qui les a définies, prévient que certaines ne conviennent pas à certains moteurs ({{cite:acea-oil-sequences-2023|p. 4}}).

Ce qui les distingue, c'est leur teneur en cendres sulfatées, phosphore et soufre (« SAPS » dans ce document en anglais) : moyenne pour C2 et C3, faible pour C4. La C2 vise aussi des moteurs conçus pour une huile de faible viscosité.

Deux exemples : la Fiat 500 diesel Euro 5 demande une C2, et la Seat Ibiza n'admet une C3 que pour un dépannage ({{cite:notice-fiat-500|p. 182}} ; {{cite:notice-seat-ibiza|p. 293}}). Et « C3 » n'a rien à voir avec la Citroën C3.

## Rajouter de la 5W30

Versez une huile du même type que celle qui est déjà dans le moteur, demande la notice de la Toyota Yaris ({{cite:notice-toyota-yaris|p. 248}}). La page [huile moteur](/huile-moteur/) mène à la vérification du niveau, et dit quoi faire si vous avez déjà versé une autre huile.

L'huile prévue est introuvable ? Plusieurs notices prévoient un dépannage.

- **Fiat Panda et Fiat Punto diesel** : une huile ACEA C2 au moins, à remplacer dès que possible ({{cite:notice-fiat-panda|p. 204}} ; {{cite:notice-fiat-punto|p. 252}}).
- **Ford Fiesta et Kuga de 2009, Fusion de 2011** : de préférence une 5W-30, à la norme ACEA que cite la notice ({{cite:notice-ford-fiesta-2009|p. 138}} ; {{cite:notice-ford-kuga-2009|p. 159}} ; {{cite:notice-ford-fusion-2011|p. 117}}).

## Ce que ça coûte

{{pannes}}

## Vous vous demandez aussi

### Ni ma notice ni mon carnet ne citent la 5W30 : puis-je en mettre quand même ?

Non. Avant chaque appoint et chaque vidange, les notices des Peugeot 208 et Citroën C3 demandent de vérifier que l'huile est bien celle prévue pour le moteur ({{cite:notice-peugeot-208|p. 166}} ; {{cite:notice-citroen-c3|p. 113}}). Sur la Peugeot 208, une huile non recommandée peut faire perdre la garantie si le moteur casse.

### La 5W30, c'est pour l'essence ou pour le diesel ?

Pour les deux. La Toyota Yaris la prend en essence, les Fiat Panda, 500 et Punto en diesel : c'est la norme du bidon qui fait la différence. Les huiles de classe C sont prévues pour les deux carburants, dit aussi l'ACEA ({{cite:acea-oil-sequences-2023|p. 4}}).

### Convient-elle quand il fait très froid ?

Sur la Toyota Yaris, oui : le graphique de la notice va de -18 °C à 27 °C, et la 5W-30 continue au-delà des deux côtés ({{cite:notice-toyota-yaris|p. 330}}). Sur l'Opel Corsa de 2012, sous -25 °C, il faut une 0W-30 ou une 0W-40 ({{cite:notice-opel-corsa-2012|p. 205}}). Un constructeur peut donc fixer sa limite : regardez votre notice.

### « Long Life », « RN17 » : qu'est-ce que c'est ?

Sur la Seat Ibiza, « LongLife » désigne une huile longue durée, utilisée avec l'entretien flexible ({{cite:notice-seat-ibiza|p. 316}}). La norme RN17, elle, n'est expliquée dans aucune notice lue : celles des Renault Clio 5 et Dacia Sandero 3 renvoient au carnet d'entretien ({{cite:notice-renault-clio-5|p. 333}} ; {{cite:notice-dacia-sandero-3|p. 296}}).
