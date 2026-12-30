---
# Page « code P0087 » de la vague A (modèle de page code défaut ; exemple du livrable 6.6b, publié sans changement,
# validé par Houssem le 14/11/2026). Passée de exemples/ à src/content par la pull request du lot 2 (règle de passage,
# travaux/etape-8/regle-de-passage.md). Les lignes de l'encadré viennent de la base voyants validée (voyant moteur ; clignotant,
# ajouté au format 3).
# Lot P4 de l'audit n° 2 (30/11/2026) : aucun document nouveau pour les 1.4 et 1.6 HDi ni pour Mercedes ; section raccourcie.
# Format 3 le 30/12/2026 (demande de changement n° 51, lot 2) : mêmes title et H1 ; situation « clignote », textes, causes et cas par marque
#   récrits, jamais validés : à valider par Houssem avec le lot 2.
id: code-p0087
title: "Code P0087 : pression de carburant trop basse, peut-on rouler ?"
h1: "Code défaut P0087 : pression de la rampe de carburant trop basse"
description: "Code P0087 : le carburant manque de pression. Voyant moteur allumé, arrêtez-vous dès que c'est sans danger. Pannes possibles, prix, cas par marque."
libelle_court: Code P0087
question_decision: Puis-je continuer à rouler avec le code P0087 ?
situations:
  - voyant: moteur-orange-fixe
  - voyant: moteur-orange-clignotant
voyants:
  - moteur-orange-fixe
  - moteur-orange-clignotant
element_unique: tableau
code: P0087
libelle: Pression de la rampe ou du circuit de carburant trop basse
libelle_sources:
  - ross-tech-p0087
  - bulletin-kia-ti017-p0087
portee: generique
carburant: essence et diesel
precisions_par_marque:
  - marque: Peugeot et Citroën, moteur 2,2 HDi
    precision: "Peugeot 4007, 407 et 807, Citroën C5, C6, C8 et C-Crosser avec filtre à particules, à partir de 2006 : la voiture démarre mal et manque de puissance. Cause possible : le filtre à carburant, bouché par l'additif Eolys 176. Il est à remplacer."
    sources:
      - hella-peugeot-2-2-hdi-p0087
      - hella-citroen-2-2-hdi-p0087
  - marque: Audi A4, A5, A6 et Q5
    precision: "2013, moteur 2.0 TFSI : perte de puissance après de longs ralentis ou des bouchons. La chaleur forme des bulles dans le carburant. Audi ne fait remplacer aucune pièce ; la climatisation atténue le défaut."
    sources:
      - bulletin-audi-2033211-p0087
  - marque: Kia Optima
    precision: "2011 et 2012, moteurs 2.0 et 2.4 : puissance réduite. Kia conseille de remplacer la pompe haute pression et son tuyau métallique."
    sources:
      - bulletin-kia-ti017-p0087
  - marque: Volkswagen et Audi
    precision: "Selon Ross-Tech, éditeur d'un logiciel de diagnostic : sur des moteurs 2.0 TFSI, un capteur de pression amélioré existe en Amérique du Nord, et l'arbre à cames d'admission peut être usé. Sur des diesels TDI, un carburant sale ou mal adapté au froid peut être en cause. Les bulletins du constructeur qu'il cite n'ont pas été lus."
    sources:
      - ross-tech-p0087
cout_probable:
  base_de_calcul: "Chaque cause est classée d'après la pièce la plus lourde qu'elle peut toucher (liste des pièces du site). Les causes viennent des documents techniques cités : aucun des passages lus des notices d'utilisation ne parle de ce code."
  sources:
    - ross-tech-p0087
    - bulletin-kia-ti017-p0087
    - hella-peugeot-2-2-hdi-p0087
    - hella-citroen-2-2-hdi-p0087
sources:
  - notice-dacia-sandero-3
  - notice-peugeot-208
  - notice-renault-clio-5
  - notice-seat-ibiza
  - notice-toyota-yaris
  - notice-citroen-c3
  - ross-tech-p0087
  - bulletin-kia-ti017-p0087
  - bulletin-audi-2033211-p0087
  - hella-peugeot-2-2-hdi-p0087
  - hella-citroen-2-2-hdi-p0087
  - bosch-rampe-common-rail
auteur: houssem-jeddou
date_publication: 2026-11-03
date_modification: 2026-11-30
date_revue: 2026-11-03
prochaine_revue: 2027-11-03
# Encadré de décision (question, ligne, coût probable et pièces des causes) validé par Houssem le 03/11/2026 (20 h 06),
# avec les sources, la fiche, les cas par marque, les faits du texte et les cinq décisions du paquet
# (travaux/etape-6/paquet-6.6b-code-p0087.md).
# Encadré revalidé par Houssem le 24/12/2026 à 8 h 10 : seule la ligne d'écart du voyant moteur change (Citroën ajoutée, Seat
#   alignée sur sa notice ; paquet travaux/etape-12/format-3/paquet-format-3.md, §7).
validation: 08cef64abb394c40da38ba69eff278c575dea883be0c5d9216f4bd68b6410a96
causes:
  - cause: "D'abord : le diagnostic au garage"
    explication: "Le code ne dit pas quelle pièce est en cause : le garage la cherche. Un diagnostic plus poussé peut coûter davantage, demandez le prix avant."
    pieces:
      - lecture-du-code
  - cause: Pompe à carburant qui ne débite pas assez
    explication: "Elle envoie le carburant du réservoir vers le moteur. Le garage mesure ce qu'elle fournit."
    pieces:
      - pompe-a-carburant
    prix: selon la voiture
  - cause: Tuyau de carburant qui fuit, ou écrasé
    explication: "Le carburant se perd, ou passe mal, avant la pompe haute pression."
    pieces:
      - durites-et-colliers
    prix: selon la voiture
  - cause: Filtre à carburant bouché
    explication: "Le carburant passe mal. C'est la pièce que Hella met en cause sur des diesels 2,2 HDi."
    pieces:
      - filtre-a-carburant
    prix: selon la voiture
  - cause: Pompe haute pression
    explication: "Elle met le carburant sous pression. Kia la fait remplacer sur un modèle vendu aux États-Unis."
    pieces:
      - pompe-haute-pression
    prix: selon la voiture
  - cause: Capteur de pression
    explication: "Il mesure la pression du carburant. Sur des moteurs essence vendus en Amérique du Nord, un capteur amélioré existe, selon Ross-Tech."
    pieces:
      - capteur-ou-sonde
    prix: selon la voiture
  - cause: Injecteur qui fuit
    explication: "Il laisse tomber la pression."
    pieces:
      - injecteurs
    prix: selon la voiture
format: 3
format3:
  en_clair: "En clair : le carburant n'arrive pas au moteur avec assez de pression."
  cas:
    - place: haut
      ligne: 1
      titre: Voyant moteur orange, fixe
      consigne: "Arrêtez-vous dès que c'est sans danger. La suite dépend de votre voiture."
      suite: "Ne repartez que si votre notice le permet, prudemment et droit au garage ; sinon, appelez un garage ou l'assistance."
      lien:
        page: voyant-moteur
        libelle: Choisir ma voiture
    - place: haut
      ligne: 2
      titre: Voyant moteur qui clignote
      consigne: "Levez le pied et arrêtez-vous dès que c'est sans danger."
      suite: "Le catalyseur peut être détruit. Ne repartez que si votre notice le permet, à bas régime et jusqu'au garage le plus proche ; sinon, appelez un garage ou l'assistance."
  note_prix: "Montant relevé en décembre 2026 chez deux éditeurs. « Selon la voiture » : les prix varient trop pour donner un chiffre, demandez un devis."
  sommaire:
    - vers: Que veut dire le code P0087 ?
      libelle: Ce qu'il veut dire
    - vers: Les pannes possibles, et ce qu'elles coûtent
      libelle: Les pannes et leur prix
    - vers: Que faire avec le code P0087 ?
      libelle: Que faire, dans l'ordre
    - vers: Vous vous demandez aussi
      libelle: Symptômes, régulateur
    - vers: P0087 selon la marque
      libelle: Selon la marque
  ensuite:
    voiture-ne-demarre-pas: Ma voiture ne démarre pas
    perte-de-puissance: Ma voiture manque de puissance
    code-p0299: "Code P0299 : le turbo manque de pression"
illustration:
  fichier: code-p0087-circuit-carburant
  alt: "Schéma du circuit de carburant : réservoir et pompe, filtre, pompe haute pression, rampe avec son capteur de pression, injecteurs"
  legende: "Le carburant va du réservoir à la rampe, où un capteur mesure la pression que le calculateur surveille. En orange, les pièces que citent les causes de cette page."
---

## Que veut dire le code P0087 ?

Son nom complet : « pression de la rampe ou du circuit de carburant trop basse ». La rampe est le tuyau qui nourrit les injecteurs. Un capteur y mesure la pression, et l'ordinateur de la voiture s'en sert pour la régler ({{cite:bosch-rampe-common-rail|page entière}}).

C'est un code défaut générique, « DTC » en anglais : il veut dire la même chose sur toutes les marques. Il existe sur des moteurs essence comme sur des diesels.

## Les pannes possibles, et ce qu'elles coûtent

{{pannes}}

## Que faire avec le code P0087 ?

1. Le voyant moteur est allumé ? Suivez d'abord la consigne en haut de la page.
2. Au garage, demandez de mesurer la pression du carburant avant de changer quoi que ce soit ({{cite:ross-tech-p0087|rubrique « Possible Solutions »}}).
3. Faites ensuite vérifier la pompe, les tuyaux, le filtre et les injecteurs.
4. N'acceptez pas une pièce neuve sur la seule foi du code. Pour un cas précis, Audi demande même de n'en remplacer aucune ({{cite:bulletin-audi-2033211-p0087|rubrique « Service »}}).

## Vous vous demandez aussi

### Quels sont les symptômes du code P0087 ?

Une perte de puissance, une voiture qui démarre mal, le voyant moteur allumé : ce sont les signes que décrivent les documents lus.

### Régulateur de pression : comment savoir s'il est en cause ?

Aucun document lu ne donne de test à faire soi-même : c'est la lecture des valeurs, au garage, qui le dit. Sur un diesel à rampe commune, une vanne règle la pression que demande l'ordinateur, ou un limiteur la fait baisser quand elle monte trop ({{cite:bosch-rampe-common-rail|page entière}}).

### P0087 ou P008700 : est-ce le même code ?

Oui. Audi écrit P0087 dans le titre de son bulletin et P008700 dans le texte, pour le même défaut ({{cite:bulletin-audi-2033211-p0087|rubrique « Technical Background »}}).

## P0087 selon la marque

Aucun document lu ne décrit de cas sur un moteur 1.4 HDi ou 1.6 HDi, ni sur une Mercedes. Sur votre voiture, seul le diagnostic dit d'où vient la panne.

Voici les cas que des documents techniques décrivent. Ils ne valent que pour ces modèles ; les Audi de 2013 et les Kia citées ont été vendues aux États-Unis.

{{marques}}
