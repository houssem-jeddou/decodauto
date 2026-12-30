---
# Page outil voyants (étape 8, livrable 8.1 ; demande de changement n° 11), variante du type voyant. Texte mis à jour avec
# la ligne STOP de la base (demande de changement n° 23, lot 3b), encadré inchangé alors (il l'est depuis par la demande n° 41,
# plus bas) ; passée de exemples/ à src/content par
# la pull request du lot 3b (règle de passage, travaux/etape-8/regle-de-passage.md). Les lignes de l'encadré et toute la
# liste viennent de la base voyants validée.
id: voyants
title: "Voyant orange voiture : signification et liste des voyants"
h1: "Voyants du tableau de bord : lequel est allumé, et pouvez-vous rouler ?"
description: "Un voyant orange peut imposer l'arrêt : trouvez le vôtre par couleur et lisez si vous pouvez rouler, quand agir et que faire, d'après les notices."
libelle_court: Identifier un voyant
question_decision: "Quel voyant s'est allumé, et pouvez-vous continuer à rouler ?"
situations:
  - voyant: moteur-orange-fixe
voyants:
  - moteur-orange-fixe
cout_probable:
  base_de_calcul: "Le coût dépend du voyant et de sa cause : chaque page de voyant donne sa plage."
  sources:
    - notice-dacia-sandero-3
    - notice-peugeot-208
    - notice-renault-clio-5
    - notice-seat-ibiza
    - notice-toyota-yaris
sources:
  - notice-citroen-c3
  - notice-dacia-sandero-3
  - notice-peugeot-208
  - notice-renault-clio-5
  - notice-seat-ibiza
  - notice-toyota-yaris
  - reglement-onu-121
element_unique: outil
outil: true
auteur: houssem-jeddou
date_publication: 2026-11-04
date_modification: 2026-11-21
date_revue: 2026-11-14
prochaine_revue: 2027-11-14
# Encadré de décision (question, renvoi, lignes, coût probable) et textes fixes de l'outil validés par Houssem le 04/11/2026
# (13 h 48), avec les faits du texte (paquet travaux/etape-8/paquet-8.1-outil-voyants.md).
# Texte mis à jour validé par Houssem le 14/11/2026 (15 h 27), avec la demande n° 23 (paquet travaux/etape-8/paquet-lot-3b.md).
# Encadré au format 2 réduit à une ligne d'exemple, suivie de la grille des dessins (demande de changement n° 41, lot U2) :
# validé par Houssem le 21/11/2026 (7 h 11) sur la maquette (paquet travaux/etape-12/lot-u2/paquet-u2.md).
# Format 3 (demande de changement n° 51, lot 2) : page à tous les voyants, dessins à toucher puis liste ; jamais validée : à valider par
# Houssem avec le lot 2. Remplace l'encadré d'une ligne, la grille des dessins, le filtre et les cartes des formats 1 et 2.
# Encadré revalidé par Houssem le 24/12/2026 à 8 h 10 : seule la ligne d'écart du voyant moteur change (Citroën ajoutée, Seat
#   alignée sur sa notice ; paquet travaux/etape-12/format-3/paquet-format-3.md, §7).
validation: 6f8c426f3b917baa128ef2db21f2427c4df746c150dfa199c1f14af71fcdc987
format: 3
format3:
  cas: []
  liste:
    aide: "Touchez le dessin qui s'est allumé : vous arrivez sur sa consigne, plus bas dans la page."
    groupes:
      - couleur: rouge
        titre: "Voyants rouges : signification et quoi faire"
        voyants:
          - voyant: stop
            titre: Voyant STOP
            sens: "La voiture a détecté un défaut grave. L'autre voyant allumé, ou le message affiché, dit lequel."
            consigne: "Arrêtez-vous dès que c'est sans danger, coupez le moteur, ne redémarrez pas."
            suite: "Appelez un garage ou l'assistance. Le défaut peut venir du moteur, des freins, de la direction ou du circuit électrique."
          - voyant: moteur-rouge
            titre: Voyant moteur rouge
            sens: Le moteur a une panne grave.
          - voyant: huile-pression-rouge
            titre: Voyant d'huile rouge
            sens: "La pression d'huile est trop basse : le moteur n'est plus graissé comme il faut."
          - voyant: temperature-rouge
            titre: Voyant de température rouge
            sens: "Le moteur chauffe trop, ou il manque du liquide de refroidissement."
          - voyant: batterie-rouge
            titre: Voyant batterie
            sens: "Le circuit qui recharge la batterie est en panne : alternateur, courroie ou cosses."
          - voyant: frein-rouge
            titre: Voyant de freinage rouge
            sens: "Il manque du liquide de frein, ou le circuit de freinage a une panne."
          - voyant: abs-et-frein
            titre: Voyants ABS et freinage rouge ensemble
            sens: Une partie du freinage est en panne.
          - voyant: direction-rouge
            titre: Voyant volant rouge
            sens: "La direction n'est plus assistée."
          - voyant: adblue-demarrage-impossible
            titre: "AdBlue à zéro : « 0 km », ou « démarrage impossible »"
            sens: "Le réservoir d'AdBlue est vide, ou le système est en panne : une fois coupé, le moteur ne redémarre plus."
          - voyant: frein-stationnement
            titre: Voyant du frein à main
            sens: "Le frein à main est serré, ou mal desserré."
      - couleur: orange
        titre: "Voyants orange : signification et quoi faire"
        voyants:
          - voyant: moteur-orange-fixe
            titre: Voyant moteur orange, fixe
            sens: "L'antipollution ou la gestion du moteur a un défaut."
          - voyant: moteur-orange-clignotant
            titre: Voyant moteur orange, qui clignote
            sens: "Le moteur a des ratés : il brûle mal son carburant."
          - voyant: huile-niveau
            titre: "Voyant orange, ou message de niveau d'huile"
            sens: "La voiture a mesuré un niveau d'huile trop bas."
          - voyant: pression-pneus
            titre: Voyant de pression des pneus, fixe
            sens: "Un ou plusieurs pneus sont sous-gonflés, peut-être crevés."
          - voyant: pression-pneus-systeme
            titre: "Voyant de pression des pneus, qui clignote puis reste allumé"
            sens: "La panne vient du système qui surveille les pneus."
          - voyant: airbag-defaut
            titre: "Voyant airbag allumé, ou qui clignote"
            sens: "Un airbag, ou une ceinture, a un défaut."
          - voyant: abs
            titre: Voyant ABS seul
            sens: "L'antiblocage des roues ne marche plus. Les freins, eux, marchent toujours."
          - voyant: esp-defaut
            titre: Voyant ESP, fixe
            sens: "Le contrôle de stabilité est en panne."
          - voyant: esp-clignotant
            titre: Voyant ESP, qui clignote
            sens: "L'ESP est en train de corriger une perte d'adhérence."
          - voyant: fap
            titre: Voyant FAP
            sens: "Le filtre à particules commence à se boucher."
          - voyant: adblue-reserve
            titre: "Voyant AdBlue, avec des kilomètres"
            sens: "Le réservoir d'AdBlue sera bientôt vide."
          - voyant: adblue-defaut
            titre: "Voyant AdBlue, avec un message de défaut"
            sens: "Le système antipollution a un défaut, ou l'AdBlue ajouté ne convient pas."
            suite: "Par exemple « Antipollution à contrôler » ou « … KM blocage antipollution ». Le voyant moteur est allumé aussi ? Suivez sa consigne, plus prudente. Vous venez d'ajouter de l'AdBlue ? Dites-le au garage : un mauvais liquide peut déclencher l'alerte."
          - voyant: prechauffage
            titre: "Voyant de préchauffage, au démarrage"
            sens: "Les bougies d'un moteur diesel chauffent. Le voyant clignote ? C'est une panne : voyez sa page."
          - voyant: direction-orange
            titre: Voyant volant orange ou jaune
            sens: "La direction assistée a un défaut."
          - voyant: entretien-vidange
            titre: "Clé, ou message de révision"
            sens: "La révision ou la vidange est à faire bientôt, ou elle est en retard."
          - voyant: airbag-passager-desactive
            titre: "Témoin « airbag passager OFF »"
            sens: "L'airbag du passager avant est coupé."
  sommaire:
    - vers: Comment lire un voyant
      libelle: Lire un voyant
    - vers: "Un voyant s'allume quand on met le contact, puis s'éteint"
      libelle: Allumé au démarrage
    - vers: "Que veut dire la couleur d'un voyant ?"
      libelle: Rouge ou orange
    - vers: "Un voyant orange permet-il toujours de rouler ?"
      libelle: "Orange : peut-on rouler ?"
    - vers: "Est-ce dangereux de rouler avec le voyant moteur orange allumé ?"
      libelle: Voyant moteur orange
    - vers: "Point d'exclamation, zigzag, clé, triangle : quel voyant est-ce ?"
      libelle: Reconnaître un dessin
    - vers: "Dacia Sandero 3, Renault Clio 5… et sur votre voiture ?"
      libelle: Et sur votre voiture ?
  ensuite: {}
illustration:
  fichier: accueil-tableau-de-bord
  alt: "Le combiné d'instruments, avec cinq voyants allumés : quatre sur l'écran entre les compteurs, le voyant ABS juste en dessous"
  legende: "Les voyants s'allument au combiné, entre les compteurs ou sur l'écran : repérez le dessin, sa couleur, et s'il reste fixe ou clignote."
---

## Comment lire un voyant

{{visuel}}

Regardez le symbole, puis sa couleur, puis la façon dont il s'allume : fixe, ou clignotant. Certaines notices disent « témoin » : c'est la même chose.

Un même symbole peut annoncer des problèmes différents. Le voyant moteur a trois sens : orange fixe, orange qui clignote, rouge. Lisez aussi le message affiché à côté : « Risque casse moteur », sur une Renault Clio 5 ou une Dacia Sandero 3, demande de s'arrêter tout de suite et de couper le moteur ({{cite:notice-renault-clio-5|p. 125}}, {{cite:notice-dacia-sandero-3|p. 102}}).

## Un voyant s'allume quand on met le contact, puis s'éteint

C'est normal. Sur la Peugeot 208, par exemple, certains voyants rouges ou orange s'allument quelques secondes quand on met le contact, et doivent s'éteindre dès que le moteur démarre ({{cite:notice-peugeot-208|p. 12}}).

S'il reste allumé moteur en marche, ou s'il s'allume en roulant, cherchez-le dans la liste.

## Que veut dire la couleur d'un voyant ?

Rouge : arrêtez-vous. Orange : cela dépend du voyant, la couleur ne suffit pas.

Deux voyants rouges font exception : celui du [frein à main](#da-voyant-frein-stationnement), qu'il suffit de desserrer, et celui de l'[airbag](#da-voyant-airbag-defaut), orange ou rouge selon la voiture ({{cite:reglement-onu-121|tableau, n° 22}}). Avec ce dernier, vous pouvez rouler, mais faites contrôler les airbags sans attendre.

Une partie de ces couleurs est fixée par un règlement international, le n° 121 de l'ONU ({{cite:reglement-onu-121|§ 5.4.1 et tableau, colonne 5}}) :

- **rouge** : pression d'huile, température du moteur, charge de la batterie ;
- **jaune** : ABS, moteur, préchauffage du diesel, pneus sous-gonflés ;
- **vert** : feux de croisement, clignotants ;
- **bleu** : feux de route.

Pour les autres, le constructeur choisit en suivant une norme ({{cite:reglement-onu-121|§ 5.4.2}}). Orange ou jaune, c'est la même alerte : la notice de la Peugeot 208 dit « orange », celle de la Seat Ibiza dit « jaune » ({{cite:notice-peugeot-208|p. 14}}, {{cite:notice-seat-ibiza|p. 93-94}}).

Un voyant peut aussi changer de couleur. Sur la Dacia Sandero 3, celui de la température est bleu au démarrage, et devient rouge quand le moteur chauffe trop ({{cite:reglement-onu-121|note 20}}, {{cite:notice-dacia-sandero-3|p. 111}}).

## Un voyant orange permet-il toujours de rouler ?

Non. Dans cette liste, deux voyants orange demandent de s'arrêter : le [voyant moteur](#da-voyant-moteur-orange-fixe), fixe ou clignotant, et celui de la [pression des pneus](#da-voyant-pression-pneus) quand il reste fixe. Avec les autres voyants orange de la liste, vous pouvez rouler, à la condition écrite à côté.

L'AdBlue à zéro est un cas à part. Sur une Peugeot 208 ou une Citroën C3, son voyant est orange et clignote ({{cite:notice-peugeot-208|p. 15}} ; {{cite:notice-citroen-c3|p. 12}}) : arrêtez-vous dans un endroit sûr et plat, et [ajoutez-en avant de repartir](#da-voyant-adblue-demarrage-impossible).

Votre voyant orange n'est pas dans la liste ? Ne comptez pas sur sa couleur : cherchez-le dans votre notice, et dans le doute demandez l'avis d'un garage avant de rouler. Sur la Citroën C3, par exemple, l'eau dans le filtre à gazole allume un voyant orange, et il faut appeler un garage sans délai ({{cite:notice-citroen-c3|p. 12}}).

À l'inverse, le voyant rouge du [frein à main](#da-voyant-frein-stationnement) n'annonce pas de panne : desserrez complètement le frein, et il s'éteint. S'il reste allumé, faites comme pour le [voyant de freinage rouge](#da-voyant-frein-rouge) : arrêtez-vous et appelez un garage. S'il clignote, arrêtez-vous aussi : sur la Peugeot 208, cela veut dire que le frein électrique se serre ou se desserre mal ({{cite:notice-peugeot-208|p. 14}}).

## Est-ce dangereux de rouler avec le voyant moteur orange allumé ?

S'il clignote, oui : le catalyseur peut être détruit. Levez le pied et arrêtez-vous dès que c'est sans danger.

S'il est fixe, garez-vous d'abord : la suite dépend de votre voiture. La [page du voyant moteur](/voyants/moteur/) donne la consigne de six notices, les causes et les prix.

## Point d'exclamation, zigzag, clé, triangle : quel voyant est-ce ?

- **Point d'exclamation dans un cercle, rouge** : le [voyant de freinage](#da-voyant-frein-rouge). En orange, il n'est pas dans la liste : suivez votre notice, ou demandez l'avis d'un garage avant de rouler.
- **Point d'exclamation dans un fer à cheval, orange** : la [pression des pneus](#da-voyant-pression-pneus).
- **Point d'exclamation à côté d'un volant** : la direction assistée, [orange](#da-voyant-direction-orange) ou [rouge](#da-voyant-direction-rouge).
- **Voiture avec des zigzags, orange** : l'ESP, [fixe](#da-voyant-esp-defaut) ou [qui clignote](#da-voyant-esp-clignotant).
- **ABS** : [seul](#da-voyant-abs), c'est l'antiblocage des roues. Avec le voyant de freinage rouge, [arrêtez-vous](#da-voyant-abs-et-frein).
- **Clé** : la [révision ou la vidange](#da-voyant-entretien-vidange). Sur la Renault Clio 5 et la Dacia Sandero 3, c'est le voyant Service : roulez doucement et allez au garage au plus tôt ({{cite:notice-renault-clio-5|p. 136}}, {{cite:notice-dacia-sandero-3|p. 110}}).
- **Moteur vu de côté**, qui ressemble à un robinet : le voyant moteur, orange [fixe](#da-voyant-moteur-orange-fixe) ou [qui clignote](#da-voyant-moteur-orange-clignotant), ou [rouge](#da-voyant-moteur-rouge).
- **Burette d'huile** : la [pression d'huile](#da-voyant-huile-pression-rouge) en rouge, le [niveau d'huile](#da-voyant-huile-niveau) en orange.
- **STOP** : le [voyant STOP](#da-voyant-stop), rouge. Arrêtez-vous et coupez le moteur.
- **Spirale, comme un ressort** : le [préchauffage](#da-voyant-prechauffage) d'un moteur diesel. Si elle clignote, faites contrôler le moteur sans attendre : c'est ce que demande la notice de la Seat Ibiza ({{cite:notice-seat-ibiza|p. 289}}).

Le **triangle avec un point d'exclamation** annonce un autre problème : lisez le message affiché, il dit lequel. S'il est rouge avec STOP, arrêtez-vous et coupez le moteur.

S'il est jaune avec la clé, sur la Renault Clio 5 et la Dacia Sandero 3, roulez doucement et allez au garage au plus tôt ({{cite:notice-renault-clio-5|p. 138}}, {{cite:notice-dacia-sandero-3|p. 112}}). Sur la Seat Ibiza, suivez le message de l'écran ({{cite:notice-seat-ibiza|p. 93}}).

Le voyant de la **courroie de distribution** n'est pas dans la liste : decodauto n'a pas de consigne vérifiée à vous donner. Cherchez-le dans la notice de votre voiture ; dans le doute, demandez l'avis d'un garage avant de rouler.

## Dacia Sandero 3, Renault Clio 5… et sur votre voiture ?

Les dessins se ressemblent d'une voiture à l'autre, les consignes pas toujours. Cette liste donne la plus prudente de six notices : Citroën C3, Dacia Sandero 3, Peugeot 208, Renault Clio 5, Seat Ibiza et Toyota Yaris.

Sur la page d'un voyant, touchez votre voiture : vous lisez la consigne de sa notice. Si elle n'y est pas, ou si c'est une autre génération, c'est la notice rangée dans votre voiture qui fait foi.

Ce ne sont pas tous les voyants d'une voiture : la liste ne donne que ceux dont decodauto a une consigne vérifiée. Elle ne couvre ni les voitures hybrides ou électriques, ni les deux-roues.
