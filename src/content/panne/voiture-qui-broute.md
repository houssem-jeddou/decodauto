---
# Page de la vague B, étape 10, lot B4 (rédaction ouverte par la validation de la porte 10 le 16/11/2026, 19 h 26).
# Validée par Houssem le 17/11/2026 à 7 h 39 (« Je valide tout ! Fais le necessaire », sur la ligne de validation de
# travaux/etape-10/paquet-lot-b4-fin.md) ; empreinte posée et passage de exemples/ à src/content par la pull request
# du lot B4 (règle de passage).
# - Extraits relus mot pour mot le 16/11/2026 : travaux/etape-10/textes/autres-pannes-verification.md (Dacia p. 162,
#   Renault p. 188, Seat p. 289, Toyota p. 291 ; Peugeot p. 15). Lignes du voyant moteur reprises de la base.
#   Lignes 3 et 4 au même niveau que les lignes 5 et 6 de « perte de puissance » (mêmes sources), situation élargie
#   aux à-coups.
# - Corrigée après la revue indépendante du 16/11/2026 (non relue depuis) : ligne « sans voyant » coupée en deux (essence,
#   diesel) au niveau « Non, ne poursuivez pas votre trajet » (risque pour le catalyseur annoncé par Renault, Dacia et
#   Seat) ; question du réservoir retirée de l'arbre (sa réponse redit la ligne du moteur essence) ; risque « si vous
#   continuez » déclaré ; définition non sourcée de « brouter » retirée.
# - Illustration dessinée pour le site : broute-voyant-moteur (travaux/etape-10/generer-illustrations-b4.py).
# - Lot P5 de l'audit n° 2 (30/11/2026) : section sur la fonction SPORT de la Fiat 500 (notice p. 47, lue dans le PDF
#   officiel le 30/11/2026) ; textes propres au « broute » reformulés (proximité avec « perte de puissance »). Encadré inchangé.
# Format 3 le 30/12/2026 (demande de changement n° 51, lot 2) : mêmes title et H1 ; situations, questions, pannes et textes
#   récrits, jamais validés : à valider par Houssem avec le lot 2.
id: voiture-qui-broute
title: "Voiture qui broute : causes, et peut-on encore rouler ?"
h1: "Ma voiture broute ou donne des à-coups : que faire ?"
description: "Voiture qui broute ou qui donne des à-coups, essence ou diesel : quand vous arrêter, ce que dit le voyant moteur, les pannes et leur prix."
libelle_court: Voiture qui broute
question_decision: "Ma voiture broute : puis-je continuer à rouler ?"
situations:
  - voyant: moteur-orange-clignotant
  - voyant: moteur-orange-fixe
  - situation: "Moteur essence : la voiture broute (ratés, à-coups) ou perd de la puissance, sans voyant moteur allumé"
    verdict: non, arrêt dès que possible
    urgence: immédiate
    action: "Arrêtez-vous dans un endroit sûr et faites contrôler la voiture par un garage avant de reprendre la route : le catalyseur peut être endommagé."
    ecart_marques: "Les notices Renault Clio 5 et Dacia Sandero 3 (versions essence) annoncent la destruction possible du pot catalytique, la notice Seat Ibiza un catalyseur endommagé par surchauffe ; la notice Toyota Yaris demande de contacter un réparateur dès que possible, sans annoncer de dégât."
    ecart_court: "Plus stricts : Renault, Dacia et Seat (catalyseur menacé). Moins strict : Toyota (réparateur dès que possible)."
    citations:
      - source: notice-toyota-yaris
        emplacement: "p. 291, 7.2.2 « Si vous pensez qu'il y a un problème », symptômes de fonctionnement : « Ratés d'allumage, à-coups ou fonctionnement irrégulier du moteur »"
        extrait: "Si vous remarquez l'un des symptômes suivants, votre véhicule a probablement besoin d'un réglage ou d'une réparation. Contactez dès que possible un concessionnaire ou un réparateur Toyota agréé, ou tout autre réparateur qualifié."
        verdict: oui avec précautions
        urgence: immédiate
      - source: notice-dacia-sandero-3
        emplacement: "p. 162, « Particularités des versions essence »"
        extrait: "[…] des ratés d'allumage et des à-coups au cours de la conduite ; – perte de puissance, provoquent un échauffement excessif du pot catalytique, […] peuvent amener sa destruction et entraîner des dommages thermiques sur le véhicule. Si vous constatez les anomalies de fonctionnement ci-dessus, faites effectuer par un Représentant de la marque les réparations nécessaires au plus vite."
        verdict: non, arrêt dès que possible
        urgence: immédiate
      - source: notice-renault-clio-5
        emplacement: "p. 188, « Particularités des versions essence »"
        extrait: "[…] des ratés d'allumage et des à-coups au cours de la conduite ; – perte de puissance, provoquent un échauffement excessif du pot catalytique, […] peuvent amener sa destruction et entraîner des dommages thermiques sur le véhicule. Si vous constatez les anomalies de fonctionnement ci-dessus, faites effectuer par un Représentant de la marque les réparations nécessaires au plus vite."
        verdict: non, arrêt dès que possible
        urgence: immédiate
      - source: notice-seat-ibiza
        emplacement: "p. 289, « Catalyseur »"
        extrait: "Si vous constatez une panne de combustion, une baisse de puissance ou un fonctionnement irrégulier du moteur, contactez un atelier spécialisé pour faire réviser le véhicule. En règle générale, le témoin de gaz d'échappement s'allume lorsque les symptômes décrits se produisent. […] Par ailleurs, le catalyseur risquerait d'être endommagé par surchauffe."
        verdict: non, arrêt dès que possible
        urgence: immédiate
  - situation: "Moteur diesel : la voiture broute (à-coups) ou perd de la puissance, sans voyant moteur allumé"
    verdict: non, arrêt dès que possible
    urgence: immédiate
    action: "Arrêtez-vous dans un endroit sûr et faites contrôler la voiture par un garage avant de reprendre la route : selon la notice Seat Ibiza, le catalyseur risquerait d'être endommagé."
    citations:
      - source: notice-seat-ibiza
        emplacement: "p. 289, « Catalyseur »"
        extrait: "Si vous constatez une panne de combustion, une baisse de puissance ou un fonctionnement irrégulier du moteur, contactez un atelier spécialisé pour faire réviser le véhicule. En règle générale, le témoin de gaz d'échappement s'allume lorsque les symptômes décrits se produisent. […] Par ailleurs, le catalyseur risquerait d'être endommagé par surchauffe."
        verdict: non, arrêt dès que possible
        urgence: immédiate
  - voyant: moteur-rouge
voyants:
  - moteur-orange-clignotant
  - moteur-orange-fixe
  - moteur-rouge
element_unique: arbre-de-decision
format: 3
format3:
  cas:
    - place: haut
      ligne: 1
      titre: "Le voyant moteur clignote"
      consigne: "Levez le pied et arrêtez-vous dès que c'est sans danger."
      suite: "Le catalyseur peut être détruit. Ne repartez que si votre notice le permet, à bas régime et jusqu'au garage le plus proche ; sinon, appelez un garage ou l'assistance."
      lien:
        page: voyant-moteur
        libelle: Choisir ma voiture
    - place: haut
      ligne: 2
      titre: "Le voyant moteur orange est allumé, sans clignoter"
      consigne: "Arrêtez-vous dès que c'est sans danger. La suite dépend de votre voiture."
      suite: "Ne repartez que si votre notice le permet, prudemment et droit au garage ; sinon, appelez un garage ou l'assistance."
      lien:
        page: voyant-moteur
        libelle: Choisir ma voiture
    - place: haut
      ligne: 3
      dessin: moteur
      titre: "Essence, sans voyant moteur"
      consigne: "Arrêtez-vous dans un endroit sûr."
      suite: "Faites contrôler la voiture par un garage avant de reprendre la route : le catalyseur peut s'abîmer. Le réservoir est presque vide ? Dites-le, c'est une cause possible."
      lien:
        vers: "Pourquoi ne pas continuer comme ça ?"
        libelle: Pourquoi
    - place: haut
      ligne: 4
      dessin: moteur
      titre: "Diesel, sans voyant moteur"
      consigne: "Arrêtez-vous dans un endroit sûr."
      suite: "Faites contrôler la voiture par un garage avant de reprendre la route : le catalyseur peut s'abîmer, là aussi."
    - place: question
      ligne: 5
      titre: "Voyant moteur rouge"
      consigne: "Arrêtez-vous dès que c'est sans danger, coupez le moteur, ne redémarrez pas."
      suite: "Appelez un garage ou l'assistance. Même consigne si la voiture affiche « Risque casse moteur »."
  note_prix: "Montant relevé en décembre 2026 chez deux éditeurs au moins, pièce et main-d'œuvre comprises. « Selon la panne » : demandez un devis. D'autres causes sont possibles."
  sommaire:
    - vers: Deux questions pour savoir quoi faire
      libelle: Deux questions pour décider
    - vers: "Pourquoi ne pas continuer comme ça ?"
      libelle: Pourquoi s'arrêter
    - vers: Ça broute à quel moment ?
      libelle: Au démarrage, en accélérant
    - vers: "Les pannes possibles, et ce qu'elles coûtent"
      libelle: Les pannes et leur prix
    - vers: "À dire au garage"
      libelle: À dire au garage
  ensuite: {}
illustration:
  fichier: broute-voyant-moteur
  alt: "Le voyant moteur orange, fixe ou clignotant : quand la voiture broute, c'est le premier voyant à regarder"
  legende: "Regardez d'abord ce voyant. Il clignote : le moteur a des ratés. Il reste fixe : le moteur a un défaut."
symptome: "La voiture avance par saccades, hoquette ou donne des à-coups, à l'accélération, à bas régime ou en roulant."
carburant: essence et diesel
contexte:
  - à l'accélération
  - à bas régime
  - en roulant
cout_probable:
  base_de_calcul: "Chaque cause est classée d'après la pièce la plus lourde qu'elle peut toucher (liste des pièces du site). Les causes viennent des notices lues : leurs rubriques sur la gestion du moteur, l'allumage et le carburant. Le risque si l'on continue vient des notices Renault Clio 5 et Dacia Sandero 3 (versions essence) et Seat Ibiza : le catalyseur peut être endommagé, voire détruit."
  sources:
    - notice-dacia-sandero-3
    - notice-renault-clio-5
    - notice-seat-ibiza
  si_vous_continuez:
    tranche: organe
    citations:
      - source: notice-dacia-sandero-3
        emplacement: "p. 162, « Particularités des versions essence »"
        extrait: "[…] des ratés d'allumage et des à-coups au cours de la conduite ; – perte de puissance, provoquent un échauffement excessif du pot catalytique, […] peuvent amener sa destruction et entraîner des dommages thermiques sur le véhicule. Si vous constatez les anomalies de fonctionnement ci-dessus, faites effectuer par un Représentant de la marque les réparations nécessaires au plus vite."
        verdict: non, arrêt dès que possible
        urgence: immédiate
      - source: notice-renault-clio-5
        emplacement: "p. 188, « Particularités des versions essence »"
        extrait: "[…] des ratés d'allumage et des à-coups au cours de la conduite ; – perte de puissance, provoquent un échauffement excessif du pot catalytique, […] peuvent amener sa destruction et entraîner des dommages thermiques sur le véhicule. Si vous constatez les anomalies de fonctionnement ci-dessus, faites effectuer par un Représentant de la marque les réparations nécessaires au plus vite."
        verdict: non, arrêt dès que possible
        urgence: immédiate
      - source: notice-seat-ibiza
        emplacement: "p. 289, « Catalyseur »"
        extrait: "Si vous constatez une panne de combustion, une baisse de puissance ou un fonctionnement irrégulier du moteur, contactez un atelier spécialisé pour faire réviser le véhicule. En règle générale, le témoin de gaz d'échappement s'allume lorsque les symptômes décrits se produisent. […] Par ailleurs, le catalyseur risquerait d'être endommagé par surchauffe."
        verdict: non, arrêt dès que possible
        urgence: immédiate
sources:
  - notice-toyota-yaris
  - notice-dacia-sandero-3
  - notice-renault-clio-5
  - notice-seat-ibiza
  - notice-peugeot-208
  - notice-citroen-c3
  - notice-fiat-500
  - luk-diagnostic-embrayage-2017
auteur: houssem-jeddou
date_publication: 2026-11-16
date_modification: 2026-11-30
date_revue: 2026-11-16
prochaine_revue: 2027-11-16
# Encadré revalidé par Houssem le 24/12/2026 à 8 h 10 : seule la ligne d'écart du voyant moteur change (Citroën ajoutée, Seat
#   alignée sur sa notice ; paquet travaux/etape-12/format-3/paquet-format-3.md, §7).
validation: 361146e9438585b8c72f891fb99a2f507bcc0488d546c59f62cd0e343b957500
causes:
  - cause: Allumage en panne ou bougie débranchée (essence)
    explication: "Le moteur a des ratés. Le pot catalytique chauffe trop."
    pieces:
      - bougies-d-allumage
    prix: selon la panne
  - cause: Embrayage qui broute
    explication: "La voiture vibre quand vous relâchez la pédale pour partir. S'il faut aussi changer le volant moteur, comptez plus."
    pieces:
      - embrayage
  - cause: Réservoir presque vide
    explication: "Le carburant arrive mal et le moteur a des ratés. Faites le plein, puis faites contrôler la voiture."
    pieces:
      - carburant-et-reamorcage
    prix: le plein
  - cause: Défaut de la gestion du moteur
    explication: "Le voyant moteur est allumé. Le garage lit le code gardé par la voiture pour trouver la pièce en cause."
    pieces:
      - capteur-ou-sonde
      - calculateur
    prix: selon la panne
---

## Deux questions pour savoir quoi faire

{{arbre}}

1. Que montre le voyant moteur ?
   - Il clignote : levez le pied. {{verdict:moteur-orange-clignotant}}
   - Il est orange, sans clignoter. {{verdict:moteur-orange-fixe}}
   - Il est rouge : coupez le moteur, et ne redémarrez pas. {{verdict:moteur-rouge}}
   - Il est éteint : passez à la question 2.
2. Essence ou diesel ?
   - Essence : arrêtez-vous dans un endroit sûr et faites contrôler la voiture avant de repartir. {{verdict:ligne-3}}
   - Diesel : arrêtez-vous aussi dans un endroit sûr et faites contrôler la voiture avant de repartir. {{verdict:ligne-4}}

{{cas:5}}

## Pourquoi ne pas continuer comme ça ?

Un à-coup peut être un raté : du carburant ne brûle pas et part dans l'échappement. Le catalyseur surchauffe alors, et peut s'abîmer ({{cite:notice-seat-ibiza|p. 289}}).

Sur une essence, les notices des Renault Clio 5 et Dacia Sandero 3 parlent même de destruction, et demandent une réparation au plus vite ({{cite:notice-renault-clio-5|p. 188}} ; {{cite:notice-dacia-sandero-3|p. 162}}). Celle de la Toyota Yaris est moins sévère : elle demande d'appeler un réparateur dès que possible ({{cite:notice-toyota-yaris|p. 291}}).

Sur un diesel, seule la notice de la Seat Ibiza donne une consigne : l'atelier, pour la même raison ({{cite:notice-seat-ibiza|p. 289}}).

## Ça broute à quel moment ?

C'est le volant, la pédale de frein ou toute la voiture qui tremble ? Voyez plutôt la page [voiture qui tremble](/voiture-qui-tremble/).

### Au démarrage, quand vous relâchez l'embrayage

La voiture vibre à chaque départ, puis roule bien ? C'est peut-être l'embrayage. LuK, un fabricant d'embrayages, cite une garniture salie par de l'huile ou de la graisse, une fourchette ou une butée usée ({{cite:luk-diagnostic-embrayage-2017|p. 16-22}}).

Faites-le contrôler par un garage. Dans le doute, suivez la consigne du haut de la page.

Avant d'accepter un volant moteur neuf, demandez ce qui est usé : d'après LuK, le broutage ne vient pas d'une panne du volant bimasse ({{cite:luk-diagnostic-embrayage-2017|p. 16}}).

### À l'accélération

Sur une Fiat 500, des à-coups sont prévus quand vous accélérez avec la fonction SPORT ({{cite:notice-fiat-500|p. 47}}). Ils continuent sans elle, ou un voyant s'allume ? Suivez la consigne du haut de la page.

La voiture ne broute pas, mais elle manque de reprise ? Voyez plutôt la page [perte de puissance](/perte-de-puissance-voiture/).

### Au ralenti

Juste après un démarrage à froid, le moteur essence d'une Peugeot 208 ou d'une Citroën C3 peut vibrer deux minutes au plus : c'est normal ({{cite:notice-peugeot-208|p. 93}} ; {{cite:notice-citroen-c3|p. 78}}). Ça dure plus longtemps, ou ça broute vraiment ? Suivez la consigne du haut de la page.

### À bas régime, ou en roulant

Aucune notice lue ne donne de cause propre à ces moments-là. Notez la vitesse et le régime du moteur, et dites-les au garage.

### Quand le réservoir est presque vide

Le carburant arrive mal, et le moteur a des ratés ({{cite:notice-seat-ibiza|p. 289}}). Ne roulez jamais jusqu'à la panne sèche : elle peut abîmer l'injection et l'antipollution ({{cite:notice-peugeot-208|p. 15}}).

## Les pannes possibles, et ce qu'elles coûtent

{{pannes}}

## À dire au garage

- Le moment où ça broute : au départ, à l'accélération, à vitesse stable.
- À froid, à chaud, ou tout le temps.
- Les voyants allumés, même s'ils se sont éteints depuis.
- Le niveau de carburant à ce moment-là, et le dernier plein.
