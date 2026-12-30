---
# BROUILLON, jamais validé. Page « voiture qui tremble » (demande de changement n° 50, lot 3), au format 3 (demandes n° 49 et 51).
# - Notices relues à l'écran le 30/12/2026 (pages imprimées) ; fiche Hella lue le même jour (cause seulement, charte §2.2).
# - Ligne 1 au niveau et à l'action de la page « usure des pneus » (même citation Seat). Aucune notice ne parle d'un volant qui
#   tremble au freinage : la ligne l'inclut, car la notice Seat vise toute vibration inhabituelle « en cours de route ».
# - Ligne 2 au niveau de « voiture qui broute » (mêmes citations Seat p. 289 et Toyota p. 291).
id: voiture-qui-tremble
title: "Voiture qui tremble, volant qui vibre : peut-on rouler ?"
h1: "Voiture qui tremble ou volant qui vibre : que faire ?"
description: "Voiture ou volant qui tremble en roulant, au freinage ou à l'arrêt : quand s'arrêter, ce qui est normal, et les causes à faire vérifier."
libelle_court: Voiture qui tremble
question_decision: "Ma voiture tremble : puis-je continuer à rouler ?"
situations:
  - situation: "En roulant, la voiture ou le volant se met à trembler, même seulement au freinage, ou la pédale de frein tremble à chaque freinage"
    verdict: non, arrêt immédiat
    urgence: immédiate
    action: "Arrêtez-vous dès que vous pouvez le faire sans danger et vérifiez l'état des pneus. Si l'un d'eux est endommagé, ne repartez pas avec. Si cela tremble quand vous freinez, faites contrôler les freins avant de reprendre la route."
    ecart_marques: "La notice Seat Ibiza demande de s'arrêter immédiatement et de vérifier l'état des pneus ; les notices Renault Clio 5 et Dacia Sandero 3 demandent de vérifier la pression, puis de faire vérifier l'état des pneus par un représentant de la marque, sans délai écrit."
    ecart_court: "Plus stricte : Seat (arrêt immédiat). Moins strictes : Renault et Dacia (vérifier la pression, puis l'état des pneus)."
    citations:
      - source: notice-seat-ibiza
        emplacement: "p. 305, « Pneus », AVERTISSEMENT"
        extrait: "Si, en cours de route, vous constatez des vibrations inhabituelles ou un tirage latéral de la direction, arrêtez-vous immédiatement et vérifiez l'état des pneus."
        verdict: non, arrêt immédiat
        urgence: immédiate
      - source: notice-seat-ibiza
        emplacement: "p. 304, « Dégâts non apparents »"
        extrait: "Si vous supposez qu'une roue est endommagée, réduisez immédiatement votre vitesse. Vérifiez si les pneus sont endommagés. Si aucun endommagement extérieur ne peut être décelé, rendez-vous à l'atelier spécialisé le plus proche en roulant lentement et prudemment pour faire contrôler le véhicule."
        verdict: oui avec précautions
        urgence: immédiate
      - source: notice-renault-clio-5
        emplacement: "p. 386, « Anomalies de fonctionnement », « Sur route », « Vibrations »"
        extrait: "Vérifiez la pression des pneumatiques ; si ce n'est pas la cause, faites vérifier leur état par un Représentant de la marque."
        verdict: oui avec précautions
        urgence: sous quelques jours
      - source: notice-dacia-sandero-3
        emplacement: "p. 348, « Anomalies de fonctionnement », « Sur route », « Vibrations »"
        extrait: "Vérifiez la pression des pneumatiques ; si ce n'est pas la cause, faites vérifier leur état par un Représentant de la marque."
        verdict: oui avec précautions
        urgence: sous quelques jours
  - situation: "Le moteur tremble ou tourne de façon irrégulière, sans voyant moteur allumé"
    verdict: non, arrêt dès que possible
    urgence: immédiate
    action: "Arrêtez-vous dans un endroit sûr et faites contrôler la voiture par un garage avant de reprendre la route : selon la notice Seat Ibiza, le catalyseur risquerait d'être endommagé."
    ecart_marques: "La notice Seat Ibiza annonce un catalyseur endommagé par surchauffe ; la notice Toyota Yaris demande de contacter un réparateur dès que possible, sans annoncer de dégât."
    ecart_court: "Plus stricte : Seat (catalyseur menacé). Moins stricte : Toyota (réparateur dès que possible)."
    citations:
      - source: notice-seat-ibiza
        emplacement: "p. 289, « Catalyseur »"
        extrait: "Si vous constatez une panne de combustion, une baisse de puissance ou un fonctionnement irrégulier du moteur, contactez un atelier spécialisé pour faire réviser le véhicule. En règle générale, le témoin de gaz d'échappement s'allume lorsque les symptômes décrits se produisent. […] Par ailleurs, le catalyseur risquerait d'être endommagé par surchauffe."
        verdict: non, arrêt dès que possible
        urgence: immédiate
      - source: notice-toyota-yaris
        emplacement: "p. 291, 7.2.2 « Si vous pensez qu'il y a un problème », symptômes de fonctionnement : « Ratés d'allumage, à-coups ou fonctionnement irrégulier du moteur »"
        extrait: "Si vous remarquez l'un des symptômes suivants, votre véhicule a probablement besoin d'un réglage ou d'une réparation. Contactez dès que possible un concessionnaire ou un réparateur Toyota agréé, ou tout autre réparateur qualifié."
        verdict: oui avec précautions
        urgence: immédiate
  - voyant: moteur-orange-clignotant
  - situation: "Seule la pédale de frein tremble, pendant un freinage d'urgence ou sur sol glissant"
    verdict: oui
    urgence: aucune
    action: "C'est le fonctionnement normal de l'ABS."
    citations:
      - source: notice-peugeot-208
        emplacement: "p. 72, système antiblocage des roues (ABS)"
        extrait: "Le fonctionnement normal du système ABS peut se manifester par de légères vibrations sur la pédale de frein."
        verdict: oui
        urgence: aucune
      - source: notice-citroen-c3
        emplacement: "p. 60, système antiblocage des roues (ABS)"
        extrait: "Le fonctionnement normal de l'ABS peut se manifester par de légères vibrations sur la pédale de frein."
        verdict: oui
        urgence: aucune
      - source: notice-renault-clio-5
        emplacement: "p. 212, ABS (antiblocage des roues)"
        extrait: "Chaque mise en œuvre du dispositif se manifeste par un tremblement de la pédale de frein."
        verdict: oui
        urgence: aucune
      - source: notice-dacia-sandero-3
        emplacement: "p. 184, ABS (antiblocage des roues)"
        extrait: "Chaque mise en œuvre du dispositif se manifeste par un tremblement de la pédale de frein."
        verdict: oui
        urgence: aucune
      - source: notice-toyota-yaris
        emplacement: "p. 207, « Sons et vibrations provoqués par les systèmes ABS, d'assistance au freinage, VSC […] »"
        extrait: "Aucune de ces conditions n'indique qu'un dysfonctionnement s'est produit. […] La pédale de frein peut vibrer légèrement une fois l'ABS activé."
        verdict: oui
        urgence: aucune
  - situation: "Moteur essence d'une Peugeot 208 de 2e génération ou d'une Citroën C3 de 3e génération, juste après un démarrage à froid : il vibre au ralenti, deux minutes au plus"
    verdict: oui
    urgence: aucune
    action: "C'est un fonctionnement normal : le catalyseur se préchauffe."
    citations:
      - source: notice-peugeot-208
        emplacement: "p. 93, « Motorisations essence »"
        extrait: "Après un démarrage à froid, le préchauffage du catalyseur peut provoquer des vibrations du moteur perceptibles pendant une durée qui peut atteindre 2 minutes (régime de ralenti accéléré)."
        verdict: oui
        urgence: aucune
      - source: notice-citroen-c3
        emplacement: "p. 78, « Démarrage du moteur »"
        extrait: "Avec les motorisations essence, après un démarrage à froid, le préchauffage du catalyseur peut provoquer des vibrations du moteur perceptibles à l'arrêt, moteur tournant, pendant une durée qui peut atteindre 2 minutes (régime de ralenti accéléré)."
        verdict: oui
        urgence: aucune
  - voyant: moteur-orange-fixe
voyants:
  - moteur-orange-clignotant
  - moteur-orange-fixe
element_unique: arbre-de-decision
format: 3
illustration:
  fichier: tremble-ou-regarder
  alt: "Où ça tremble : le volant (pneus et roues), la pédale de frein (ABS, lors d'un freinage d'urgence) ou, à l'arrêt, le moteur"
  legende: "L'endroit où vous sentez le tremblement dit par où commencer : les pneus et les roues, l'ABS lors d'un freinage d'urgence, ou le moteur."
symptome: "La voiture, le volant ou la pédale de frein tremble, en roulant, au freinage ou à l'arrêt."
carburant: essence et diesel
contexte:
  - en roulant
  - au freinage
  - à l'arrêt
  - au démarrage
cout_probable:
  base_de_calcul: "Chaque cause est classée d'après la pièce la plus lourde qu'elle peut toucher (liste des pièces du site). Les causes viennent des notices lues et, pour les disques de frein, d'une fiche technique de Hella. Le risque si l'on continue vient de la notice Seat Ibiza : le catalyseur peut être endommagé quand le moteur tourne mal."
  sources:
    - notice-seat-ibiza
    - notice-renault-clio-5
    - notice-dacia-sandero-3
    - hella-disque-de-frein
  si_vous_continuez:
    tranche: organe
    citations:
      - source: notice-seat-ibiza
        emplacement: "p. 289, « Catalyseur »"
        extrait: "Si vous constatez une panne de combustion, une baisse de puissance ou un fonctionnement irrégulier du moteur, contactez un atelier spécialisé pour faire réviser le véhicule. En règle générale, le témoin de gaz d'échappement s'allume lorsque les symptômes décrits se produisent. […] Par ailleurs, le catalyseur risquerait d'être endommagé par surchauffe."
        verdict: non, arrêt dès que possible
        urgence: immédiate
sources:
  - notice-seat-ibiza
  - notice-renault-clio-5
  - notice-dacia-sandero-3
  - notice-toyota-yaris
  - notice-peugeot-208
  - notice-citroen-c3
  - notice-ford-fiesta-2009
  - hella-disque-de-frein
auteur: houssem-jeddou
date_publication: 2026-12-30
date_modification: 2026-12-30
date_revue: 2026-12-30
prochaine_revue: 2027-12-30
causes:
  - cause: Pneu mal gonflé ou abîmé
    explication: "C'est la première chose à regarder. Un pneu peut être abîmé sans que cela se voie."
    pieces:
      - pneus
    prix: selon la voiture
  - cause: Roue mal équilibrée
    explication: "Le volant vibre. Une roue se rééquilibre après la pose d'un pneu neuf ou une réparation. Le prix s'entend pour les quatre roues."
    pieces:
      - equilibrage-des-roues
  - cause: Disque de frein usé de façon irrégulière
    explication: "Le volant vibre et la pédale pulse quand vous freinez. Prix pour les deux roues avant, disques compris."
    pieces:
      - plaquettes-et-disques
  - cause: Ratés d'allumage
    explication: "Le moteur tourne mal. L'essence qui ne brûle pas peut faire surchauffer le catalyseur."
    pieces:
      - bougies-d-allumage
    prix: selon la panne
format3:
  cas:
    - place: haut
      ligne: 1
      dessin: volant
      titre: En roulant, ou quand vous freinez
      consigne: "Arrêtez-vous dès que c'est sans danger et regardez les pneus."
      suite: "Un pneu est abîmé ? Ne repartez pas avec. Rien à voir ? Allez lentement au garage. Mais si ça tremble au freinage, faites contrôler les freins avant de repartir."
      lien:
        vers: "Ça tremble en roulant : regardez les pneus"
        libelle: Quoi regarder
    - place: haut
      ligne: 2
      dessin: moteur
      titre: C'est le moteur, sans voyant allumé
      consigne: "Arrêtez-vous dans un endroit sûr."
      suite: "Faites contrôler la voiture avant de reprendre la route : le catalyseur peut s'abîmer. Juste après un démarrage à froid, c'est normal sur certains moteurs à essence."
      lien:
        vers: Le moteur tremble à l'arrêt ou au démarrage
        libelle: Dans quel cas
    - place: haut
      ligne: 3
      titre: Le voyant moteur clignote
      consigne: "Levez le pied et arrêtez-vous dès que c'est sans danger."
      suite: "Le catalyseur peut être détruit. Ne repartez que si votre notice le permet, à bas régime et jusqu'au garage le plus proche ; sinon, appelez un garage ou l'assistance."
    - place: haut
      ligne: 4
      dessin: pedale
      titre: Seule la pédale de frein tremble
      consigne: "C'est normal lors d'un freinage d'urgence ou sur sol glissant."
      suite: "C'est l'ABS qui travaille. Elle tremble aussi quand vous freinez normalement ? Arrêtez-vous et faites contrôler les freins avant de repartir."
    - place: question
      ligne: 5
      titre: "Le moteur vibre juste après un démarrage à froid"
      consigne: "C'est normal sur une Peugeot 208 de 2e génération ou une Citroën C3 de 3e génération, à essence, pendant deux minutes au plus."
      suite: "Le catalyseur se préchauffe et le ralenti est plus rapide."
    - place: question
      ligne: 6
      titre: Le voyant moteur est allumé, sans clignoter
      consigne: "Arrêtez-vous dès que c'est sans danger. La suite dépend de votre voiture."
      suite: "Ne repartez que si votre notice le permet, prudemment et droit au garage ; sinon, appelez un garage ou l'assistance."
  note_prix: "Montants relevés en décembre 2026 chez deux éditeurs au moins, pièce et main-d'œuvre comprises. « Selon la voiture » ou « selon la panne » : demandez un devis. D'autres causes sont possibles."
  sommaire:
    - vers: Trois questions pour savoir quoi faire
      libelle: Trois questions pour décider
    - vers: "Ça tremble en roulant : regardez les pneus"
      libelle: En roulant
    - vers: Le volant tremble à une certaine vitesse
      libelle: Le volant, à une certaine vitesse
    - vers: Ça tremble quand vous freinez
      libelle: Au freinage
    - vers: Le moteur tremble à l'arrêt ou au démarrage
      libelle: À l'arrêt et au démarrage
    - vers: Les causes possibles, et ce qu'elles coûtent
      libelle: Les causes et leur prix
    - vers: Vous vous demandez aussi
      libelle: Alerte du volant, kit de crevaison
  ensuite:
    voyant-moteur: "Le voyant moteur est allumé"
    voiture-qui-broute: La voiture donne aussi des à-coups
    usure-des-pneus: Savoir si un pneu est usé
    pression-des-pneus: Trouver la bonne pression
---

## Trois questions pour savoir quoi faire

{{arbre}}

1. Que montre le voyant moteur ?
   - Il clignote : levez le pied. {{verdict:moteur-orange-clignotant}}
   - Il est allumé, sans clignoter. {{verdict:moteur-orange-fixe}}
   - Il est éteint : passez à la question 2.
2. Qu'est-ce qui tremble ?
   - La voiture ou le volant, en roulant ou au freinage, ou la pédale à chaque freinage. {{verdict:ligne-1}}
   - Seulement la pédale, pendant un freinage d'urgence ou sur sol glissant. {{verdict:ligne-4}}
   - Le moteur, ou la voiture à l'arrêt : passez à la question 3.
3. Le moteur vient-il de démarrer à froid ?
   - Oui, sur une Peugeot 208 de 2e génération ou une Citroën C3 de 3e génération, à essence, et cela cesse en deux minutes au plus. {{verdict:ligne-5}}
   - Dans tous les autres cas. {{verdict:ligne-2}}

## Ça tremble en roulant : regardez les pneus

Une fois arrêté à l'abri de la circulation, faites le tour de la voiture. Un pneu à plat, entaillé, déchiré ou avec une bosse ? Ne repartez pas avec ({{cite:notice-seat-ibiza|p. 304-305}}).

Regardez aussi le [témoin d'usure](/usure-des-pneus/), au fond des rainures.

Rien à voir ? Un pneu ou une jante peut être abîmé sans que cela se voie. La notice de la Seat Ibiza demande alors d'aller lentement et prudemment à l'atelier le plus proche ({{cite:notice-seat-ibiza|p. 304}}).

Celles des Renault Clio 5 et Dacia Sandero 3 font d'abord vérifier la [pression des pneus](/pression-des-pneus/) ({{cite:notice-renault-clio-5|p. 386}} ; {{cite:notice-dacia-sandero-3|p. 348}}).

Si un pneu se dégonfle pendant que vous roulez, tenez bien le volant et freinez doucement ({{cite:notice-toyota-yaris|p. 102}}).

## Le volant tremble à une certaine vitesse

Pensez à l'équilibrage des roues. Une roue mal équilibrée fait vibrer le volant, et use plus vite les pneus, la direction et la suspension ({{cite:notice-seat-ibiza|p. 307}}).

Dites au garage à quelle vitesse cela commence, et si un pneu vient d'être changé ou réparé.

À faible vitesse comme à 130, la consigne est la même : aucune notice lue ne donne de vitesse à laquelle ce tremblement serait sans danger.

## Ça tremble quand vous freinez

Si seule la pédale vibre pendant un freinage d'urgence, c'est l'ABS. Gardez le pied bien appuyé, sans relâcher ({{cite:notice-peugeot-208|p. 72}} ; {{cite:notice-citroen-c3|p. 60}}).

Si c'est le volant qui tremble, ou si la pédale pulse à chaque freinage, un disque de frein usé de façon irrégulière peut en être la cause, selon le fabricant Hella ({{cite:hella-disque-de-frein|« Broutage »}}). Aucune notice lue ne parle de ce cas.

Par prudence, arrêtez-vous dès que c'est sans danger et faites contrôler les freins avant de reprendre la route. Un garage ou l'assistance vous dira s'il faut remorquer la voiture.

## Le moteur tremble à l'arrêt ou au démarrage

{{cas:5}}

Si cela dure, ou si le moteur était déjà chaud, il tourne mal : faites-le contrôler avant de reprendre la route. S'il donne aussi des à-coups en roulant, voyez la page [voiture qui broute](/voiture-qui-broute/).

### La voiture tremble quand vous démarrez en première

Aucune notice lue ne décrit ce cas. Notez s'il revient à chaque départ et faites contrôler la voiture ; si elle tremble encore une fois lancée, arrêtez-vous dès que c'est sans danger.

{{cas:6}}

La consigne de chaque marque est sur la page [voyant moteur](/voyants/moteur/).

## Les causes possibles, et ce qu'elles coûtent

{{pannes}}

## Vous vous demandez aussi

### Le volant vibre quand je m'approche d'une ligne blanche

C'est une alerte : la voiture vous prévient que vous sortez de votre voie. Les Renault Clio 5, Dacia Sandero 3 et Toyota Yaris équipées de cette aide le font ({{cite:notice-renault-clio-5|p. 219}} ; {{cite:notice-dacia-sandero-3|p. 192}} ; {{cite:notice-toyota-yaris|p. 150}}).

### J'ai réparé un pneu avec le kit, et ça vibre

Une vibration peut venir du produit resté dans le pneu, disent les notices des Renault Clio 5 et Dacia Sandero 3 ({{cite:notice-renault-clio-5|p. 350}} ; {{cite:notice-dacia-sandero-3|p. 312}}).

Si elle est importante, ralentissez et arrêtez-vous dans un endroit sûr. Contrôlez de nouveau le pneu et sa pression, comme le demande la notice de la Ford Fiesta de 2009 ({{cite:notice-ford-fiesta-2009|p. 153}}).
