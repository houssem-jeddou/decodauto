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
# Format 3 le 30/12/2026 (demande de changement n° 51, lot 3) : mêmes title et H1 ; réponse directe, situations, texte et prix
#   récrits, jamais validés : à valider par Houssem avec le lot 3.
id: huile-5w40
title: "Huile 5W40 : que veut dire ce grade, et pour quel moteur ?"
h1: "Huile 5W40 : que veut dire 5W40, et puis-je en mettre dans ma voiture ?"
description: "Quelles voitures prennent de la 5W40 : des Fiat Panda, 500, 500L et Punto à essence, avec la norme à lire sur le bidon. 5W40 ou 5W30, C3, grand froid."
libelle_court: Huile 5W40
question_decision: "Puis-je mettre de l'huile 5W40 dans ma voiture ?"
reponse_directe: "Les deux chiffres disent comment l'huile coule : 5W au démarrage à froid, 40 à chaud. Mettez-en seulement si votre notice ou votre carnet d'entretien cite la 5W40, et si le bidon porte aussi la norme demandée."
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
format: 3
format3:
  cas:
    - place: haut
      ligne: 1
      dessin: notice
      titre: "Ma notice ou mon carnet d'entretien cite la 5W40"
      consigne: "Vous pouvez en mettre si le bidon porte aussi la norme demandée."
      suite: "Cette norme est écrite dans la notice, avec le grade. Pour les Fiat Panda, Punto, 500 et 500L du tableau : ACEA C3 et 9.55535-S2, ou 9.55535-T2 au GPL ou au méthane."
      lien:
        vers: "Huile 5W40 : pour quelles voitures ?"
        libelle: Voir pour ma voiture
    - place: haut
      ligne: 2
      dessin: notice-non
      titre: "Ni ma notice ni mon carnet d'entretien ne la citent"
      consigne: "N'en versez pas."
      suite: "Prenez l'huile que demande votre notice ou votre carnet d'entretien, même si la 5W40 convient à une autre version du même modèle. Un doute ? Demandez à un garage de la marque."
  note_prix: "Montant relevé en décembre 2026 chez deux éditeurs, pièce et main-d'œuvre comprises."
  sommaire:
    - vers: "Huile 5W40 : pour quelles voitures ?"
      libelle: Pour quelles voitures
    - vers: "5W40 ou 5W30 : quelle différence ?"
      libelle: 5W40 ou 5W30
    - vers: Que lire sur un bidon de 5W40 ?
      libelle: Que lire sur le bidon
    - vers: Rajouter de la 5W40
      libelle: En rajouter
    - vers: Ce que ça coûte
      libelle: Ce que ça coûte
    - vers: Vous vous demandez aussi
      libelle: "Diesel, grand froid"
  ensuite:
    huile-5w30: "Huile 5W30 : pour quelles voitures ?"
    huile-10w40: "Huile 10W40 : pour quelles voitures ?"
illustration:
  fichier: huile-5w40-bidon
  alt: "L'étiquette d'un bidon d'huile sans marque : le grade SAE 5W-40, une classe ACEA, le symbole API et une norme ; à côté, ce que dit chaque partie du grade : 5W pour le démarrage à froid, 40 pour la viscosité à chaud, et la norme à comparer avec la notice"
  legende: "Sur le bidon, cherchez le grade, puis la norme : votre notice demande les deux."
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
  - notice-ford-fiesta-2009
  - notice-ford-fusion-2011
  - notice-ford-kuga-2009
auteur: houssem-jeddou
date_publication: 2026-11-17
date_modification: 2026-12-30
date_revue: 2026-11-17
prochaine_revue: 2027-11-17
# Encadré de décision (question, réponse directe, lignes, coût probable) validé par Houssem le 17/11/2026 à 22 h 44
# (lot C5, travaux/etape-11/lot-c5/paquet-lot-c5.md, §6).
# Encadré revalidé par Houssem le 30/11/2026 à 16 h 10 (lot P1, point V1 du paquet travaux/etape-12/lot-p1-grades-huile/paquet-p1.md).
validation: f297323fe51eb00034bbd1581b0f423e6e1af0f4d588c8cefc5474dbcbc77564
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

## Huile 5W40 : pour quelles voitures ?

Pour celles dont la notice la cite. Parmi les notices lues, ce sont surtout des Fiat Panda, 500, 500L et Punto à essence ({{cite:notice-fiat-panda|p. 204}} ; {{cite:notice-fiat-500|p. 182}} ; {{cite:notice-fiat-500l|p. 226}} ; {{cite:notice-fiat-punto|p. 252}}).

{{tableau}}

| Votre voiture | La norme à chercher sur le bidon |
|---|---|
| Fiat Panda essence 1.2 (2e génération) | 9.55535-S2 et ACEA C3 |
| Fiat Punto essence (notice de 2011) | 9.55535-S2 et ACEA C3 |
| Fiat 500 essence 1.2 8V ou 1.4 16V (notice de 2017) | 9.55535-S2 et ACEA C3 / API SN |
| Fiat 500 essence et GPL (notice de 2017) | 9.55535-T2 et ACEA C3 / API SN |
| Fiat 500L essence 1.4 16V (notice de 2018) | 9.55535-S2 et ACEA C3 |
| Fiat 500L essence et GPL, ou méthane (notice de 2018) | 9.55535-T2 et ACEA C3 |

- **Fiat 500 et 500L TwinAir** : pas de 5W40, mais une 0W-30.
- **Fiat Punto MultiAir** : une huile d'un autre grade que la 5W-40 et d'une classe inférieure à ACEA A3 peut abîmer le moteur, sans que la garantie joue ({{cite:notice-fiat-punto|p. 252}}).
- **Opel Corsa de 2012** : la 5W-40 convient jusqu'à -25 °C dehors ({{cite:notice-opel-corsa-2012|p. 205}}).
- **Toyota Yaris non hybride** : pas de 5W40. Sa notice cite la 0W-16, la 0W-20 et la 5W-30 ({{cite:notice-toyota-yaris|p. 330}}).
- **Peugeot 208, Citroën C3, Renault Clio 5, Dacia Sandero 3, Seat Ibiza** : la notice ne donne pas de grade. Regardez le carnet d'entretien, ou la norme VW pour la Seat Ibiza.

## 5W40 ou 5W30 : quelle différence ?

À froid, aucune : les deux commencent par 5W. À chaud, la 5W40 reste plus visqueuse que la 5W30, et convient mieux à la vitesse et aux grosses charges, selon ce que la notice de la Toyota Yaris dit de ces chiffres ({{cite:notice-toyota-yaris|p. 330}}).

Mais ce n'est pas à vous de choisir. Sur les Fiat Panda, 500 et Punto, la 5W-40 va dans des moteurs essence et la 5W-30 dans des diesels : la page [huile 5W30](/huile-moteur/5w30/) donne la liste.

## Que lire sur un bidon de 5W40 ?

Trois choses, dans cet ordre.

1. **Le grade** : SAE 5W-40. Le 5W compte pour le démarrage à froid, le 40 pour la tenue à chaud.
2. **La norme du constructeur** : pour les voitures du tableau, 9.55535-S2, ou 9.55535-T2 pour une 500 ou une 500L au GPL ou au méthane. Sans elle, le grade ne suffit pas.
3. **La classe ACEA** : C3 pour ces mêmes voitures. C'est une huile faite pour le catalyseur et le filtre à particules, dit l'ACEA, l'association des constructeurs européens, dans un document en anglais ({{cite:acea-oil-sequences-2023|p. 4}}).

« C3 » n'a rien à voir avec la Citroën C3. Les autres mentions, comme API ou ILSAC, sont expliquées sur la page [huile moteur](/huile-moteur/).

## Rajouter de la 5W40

Sur une Fiat 500 ou 500L, si la bonne 5W-40 manque, vous pouvez compléter avec une huile qui a les caractéristiques écrites dans la notice. Le moteur risque alors de ne plus donner le meilleur de lui-même ({{cite:notice-fiat-500|p. 182}} ; {{cite:notice-fiat-500l|p. 226}}).

Les Ford Fiesta et Kuga de 2009 et Fusion de 2011 admettent une 5W-40 en dépannage, à la norme ACEA que cite la notice, sauf si elles roulent à l'E85. Leur notice préfère toutefois une 5W-30 ({{cite:notice-ford-fiesta-2009|p. 138}} ; {{cite:notice-ford-kuga-2009|p. 159}} ; {{cite:notice-ford-fusion-2011|p. 117}}). La Seat Ibiza, elle, admet une huile ACEA C3 en dépannage, un demi-litre au plus ({{cite:notice-seat-ibiza|p. 293}}).

Vous avez déjà versé une huile que votre notice ne cite pas ? La page [huile moteur](/huile-moteur/) dit si vous pouvez rouler, et mène à la vérification du niveau.

## Ce que ça coûte

{{pannes}}

## Vous vous demandez aussi

### Ni ma notice ni mon carnet ne citent la 5W40 : puis-je en mettre quand même ?

Non, même si une autre version de votre voiture en prend. Les notices des Peugeot 208 et Citroën C3 demandent de vérifier, avant chaque appoint, que l'huile est bien celle prévue pour le moteur ({{cite:notice-peugeot-208|p. 166}} ; {{cite:notice-citroen-c3|p. 113}}). Sur la Peugeot 208, une huile non recommandée peut faire perdre la garantie.

### La 5W40, c'est pour l'essence ou pour le diesel ?

Rien dans « 5W40 » ne le dit. Sur les Fiat Panda, 500, 500L et Punto, elle va dans des moteurs essence. Une huile de classe C est pourtant prévue pour les deux carburants, dit l'ACEA : seule votre notice tranche ({{cite:acea-oil-sequences-2023|p. 4}}).

### Convient-elle quand il fait très froid ?

Cela dépend de la voiture. Sur l'Opel Corsa de 2012, la 5W-40 va jusqu'à -25 °C ; en dessous, il faut une 0W-30 ou une 0W-40 ({{cite:notice-opel-corsa-2012|p. 205}}). Votre notice peut fixer une autre limite.
