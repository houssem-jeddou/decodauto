---
# Page « voyant frein » de la vague A (étape 8, lot 5d), rédigée le 14/11/2026 et validée par Houssem le 15/11/2026.
# Passée de exemples/ à src/content par la pull request du lot 5d (règle de passage, travaux/etape-8/regle-de-passage.md).
# Format 3 le 30/12/2026 (demande de changement n° 51, travaux/etape-12/demande-changement-51.md) : mêmes title, H1, situations et
# verdicts ; textes, causes et consignes par voiture réécrits, jamais validés : à valider par Houssem avec le lot 1 des voyants.
id: voyant-frein
title: "Voyant frein : liquide, plaquettes, frein à main, peut-on rouler ?"
h1: "Voyant frein : liquide de frein bas, plaquettes usées ou frein à main serré ?"
description: "Voyant de freinage rouge, frein à main desserré : arrêtez-vous. Voyant des plaquettes : au garage sans attendre. Consignes par voiture, pannes et prix."
libelle_court: Voyant de frein
question_decision: Puis-je continuer à rouler avec le voyant de frein allumé ?
situations:
  - voyant: frein-rouge
  - situation: "Le témoin d'usure des plaquettes de frein s'allume, sur les voitures qui en ont un : les plaquettes sont usées."
    verdict: oui avec précautions
    urgence: immédiate
    action: "Allez sans attendre dans un garage pour faire contrôler les plaquettes et remplacer celles qui sont usées. Si le voyant de freinage rouge s'allume aussi, c'est sa consigne, plus prudente, qui s'applique."
    citations:
      - source: notice-seat-leon
        emplacement: "p. 297-298, « Système de freinage », Témoins et AVERTISSEMENT"
        extrait: "S'allume en jaune. Plaquettes de frein avant usées. Adressez-vous immédiatement à un garage spécialisé. […] Si le témoin […] s'allume, seul ou en combinaison avec un message à l'écran du combiné d'instruments, rendez-vous immédiatement dans […] un atelier spécialisé pour qu'il contrôle les plaquettes de frein et qu'il remplace celles qui sont usées."
        verdict: oui avec précautions
        urgence: immédiate
  - voyant: frein-stationnement
voyants:
  - frein-rouge
  - frein-stationnement
cout_probable:
  base_de_calcul: "Chaque cause est classée d'après la pièce la plus lourde qu'elle peut toucher (liste des pièces du site) : du frein de stationnement resté serré, sans dépense, au remplacement du servofrein."
  sources:
    - notice-dacia-sandero-3
    - notice-peugeot-208
    - notice-renault-clio-5
    - notice-seat-ibiza
    - notice-seat-leon
    - notice-toyota-yaris
sources:
  - notice-dacia-sandero-3
  - notice-peugeot-208
  - notice-renault-clio-5
  - notice-seat-ibiza
  - notice-seat-leon
  - notice-toyota-yaris
  - arrete-1991-06-18-controle-technique
  - notice-citroen-c3
element_unique: tableau
auteur: houssem-jeddou
date_publication: 2026-11-15
date_modification: 2026-12-30
date_revue: 2026-11-15
prochaine_revue: 2027-11-15
# Encadré de décision (question, lignes, coût probable et pièces des causes) validé par Houssem le 15/11/2026 (vers 0 h 05),
# avec les faits du texte (paquet travaux/etape-8/paquet-lot-5d.md ; consigne propre au témoin d'usure retenue).
validation: 740100a502da89de695ae7bd6cf1aa65339d38f956758caa3f23989f96b2c1e3
causes:
  - cause: "Frein à main serré, ou mal desserré"
    explication: "Desserrez-le à fond : c'est la première chose à vérifier."
    pieces:
      - frein-de-stationnement-serre
    prix: rien à payer
  - cause: "Plaquettes usées"
    explication: "Prix pour les deux roues avant, disques compris. Des plaquettes seules coûtent moins cher ; sur une grosse voiture, comptez plus."
    pieces:
      - plaquettes-et-disques
  - cause: "Fuite de liquide de frein"
    explication: "Le niveau baisse vite, ou passe sous le repère du réservoir. Rajouter du liquide ne répare pas la fuite."
    pieces:
      - circuit-de-freinage
    prix: selon la panne
  - cause: "Servofrein en panne"
    explication: "C'est lui qui vous aide à freiner. En panne, il faut appuyer bien plus fort, et la voiture s'arrête plus loin."
    pieces:
      - servofrein
    prix: selon la voiture
format: 3
format3:
  cas:
    - place: haut
      ligne: 1
      titre: "Voyant de freinage rouge, frein à main desserré"
      consigne: "Arrêtez-vous dès que c'est sans danger, et ne repartez pas."
      suite: "Appelez un garage ou l'assistance. Même si vous rajoutez du liquide de frein, la voiture ne doit pas rouler tant que ce voyant reste allumé."
    - place: haut
      ligne: 2
      lampes:
        - pictogramme: plaquettes
          couleur: orange
      titre: "Voyant des plaquettes, jaune ou orange"
      consigne: "Allez au garage sans attendre : les plaquettes sont usées."
      suite: "Faites-les contrôler et remplacer. Toutes les voitures n'ont pas ce voyant. Si le voyant rouge s'allume aussi, arrêtez-vous."
    - place: haut
      ligne: 3
      titre: "Voyant du frein à main"
      consigne: "Desserrez complètement le frein à main avant de rouler."
      suite: "Le voyant doit s'éteindre. S'il reste allumé, faites comme pour le voyant de freinage rouge : arrêtez-vous et appelez un garage."
  voitures:
    titre: "Peut-on rouler avec le voyant frein allumé ?"
    introduction: "Voyant de freinage rouge : non, sur aucune des six voitures lues ici. Touchez la vôtre."
    liste:
      - id: peugeot
        notice: notice-peugeot-208
        marque: Peugeot
        modele: "208"
        releve: pages 13 et 14
        consignes:
          - ligne: 1
            libelle: "Rouge"
            texte: "Arrêt impératif : garez-vous en sécurité et coupez le contact. Ajoutez le liquide de frein que demande la notice. Si le voyant reste allumé, ne repartez pas : appelez le réseau Peugeot ou un atelier qualifié."
          - ligne: 2
            libelle: "Plaquettes"
          - ligne: 3
            libelle: "Frein à main"
            texte: "Le frein à main est serré, ou mal desserré. Desserrez-le à fond."
      - id: citroen
        notice: notice-citroen-c3
        marque: Citroën
        modele: C3
        releve: pages 9 et 10
        consignes:
          - ligne: 1
            libelle: "Rouge"
            texte: "Arrêt impératif : garez-vous en sécurité et coupez le contact. Ajoutez le liquide de frein que demande la notice. Si le voyant reste allumé, ne repartez pas : appelez le réseau Citroën ou un atelier qualifié."
          - ligne: 2
            libelle: "Plaquettes"
          - ligne: 3
            libelle: "Frein à main"
            texte: "Le frein à main est serré, ou mal desserré. Desserrez-le à fond."
      - id: renault
        notice: notice-renault-clio-5
        marque: Renault
        modele: Clio 5
        releve: pages 137 et 190
        consignes:
          - ligne: 1
            libelle: "STOP"
            texte: "Il s'allume quand vous freinez, avec STOP et un signal sonore. Arrêtez-vous dès que c'est sans danger, coupez le moteur, ne redémarrez pas et appelez un représentant de la marque."
          - ligne: 2
            libelle: "Plaquettes"
          - ligne: 3
            libelle: "Frein à main"
            texte: "« Frein de parking serré » s'affiche avec le voyant. Desserrez-le avant de rouler."
      - id: dacia
        notice: notice-dacia-sandero-3
        marque: Dacia
        modele: Sandero 3
        releve: pages 110, 111 et 155
        consignes:
          - ligne: 1
            libelle: "STOP"
            texte: "Il s'allume quand vous freinez, avec STOP et un signal sonore. Arrêtez-vous dès que c'est sans danger, coupez le moteur, ne redémarrez pas et appelez un représentant de la marque."
          - ligne: 2
            libelle: "Plaquettes"
          - ligne: 3
            libelle: "Frein à main"
            texte: "« Frein de parking serré » s'affiche avec le voyant. Desserrez-le avant de rouler."
      - id: seat
        notice: notice-seat-ibiza
        marque: Seat
        modele: Ibiza
        releve: page 251
        consignes:
          - ligne: 1
            libelle: "Rouge"
            texte: "Arrêtez-vous et ne continuez pas de rouler : le liquide de frein est trop bas, ou le circuit de freinage a un défaut. Demandez l'aide d'un professionnel."
          - ligne: 2
            libelle: "Plaquettes"
          - ligne: 3
            libelle: "Frein à main"
            texte: "Le frein à main est serré. Le voyant s'éteint quand vous le desserrez."
      - id: toyota
        notice: notice-toyota-yaris
        marque: Toyota
        modele: Yaris
        releve: pages 118 et 292
        consignes:
          - ligne: 1
            libelle: "Rouge"
            texte: "Arrêtez-vous immédiatement dans un endroit sûr et contactez un réparateur Toyota ou un autre réparateur qualifié. Continuer à conduire pourrait être dangereux."
          - ligne: 2
            libelle: "Plaquettes"
          - ligne: 3
            libelle: "Frein à main"
            texte: "Le frein est serré : desserrez-le. Si vous roulez ainsi, un signal sonore retentit."
    autre:
      introduction: "Une 308, une 3008, une C4, une DS3, une Clio 4, une Mégane, une 208 plus ancienne : leur notice n'est pas encore relevée ici. Voici la consigne la plus prudente."
      consignes:
        - ligne: 1
          libelle: "Rouge"
          texte: "Arrêtez-vous dès que c'est sans danger et ne repartez pas : appelez un garage ou l'assistance. Même avec du liquide rajouté, la voiture ne doit pas rouler tant que le voyant reste allumé."
        - ligne: 2
          libelle: "Plaquettes"
          texte: "Allez au garage sans attendre pour faire contrôler les plaquettes et remplacer celles qui sont usées. Si le voyant rouge s'allume aussi, arrêtez-vous."
        - ligne: 3
          libelle: "Frein à main"
          texte: "Desserrez complètement le frein à main avant de rouler. Si le voyant reste allumé, arrêtez-vous et appelez un garage."
      fin: "Le voyant est rouge et vous n'avez pas la notice ? Ne repartez pas : appelez un garage ou l'assistance."
  note_prix: "Montants relevés en décembre 2026 chez deux éditeurs au moins, pièce et main-d'œuvre comprises. « Selon la panne » et « selon la voiture » : les prix varient trop pour donner un chiffre, demandez un devis."
  sommaire:
    - vers: "Peut-on rouler avec le voyant frein allumé ?"
      libelle: "Peut-on rouler ?"
    - vers: "Ce que le voyant veut dire"
      libelle: "Ce que le voyant veut dire"
    - vers: "Les pannes possibles, et ce qu'elles coûtent"
      libelle: "Les pannes et leur prix"
    - vers: "À dire au garage"
      libelle: "À dire au garage"
    - vers: "Vous vous demandez aussi"
      libelle: "Liquide, plaquettes, contrôle technique"
  ensuite:
    liquide-de-frein: "Vérifier le liquide de frein"
    voyant-abs-esp: "Le voyant ABS s'est allumé aussi"
illustration:
  fichier: voyant-frein-tableau-de-bord
  alt: "Deux voyants rouges au tableau de bord : le point d’exclamation dans un cercle et la lettre P dans un cercle"
  legende: "Un point d’exclamation : le liquide ou le circuit de freinage. Un P : le frein à main est serré."
---

## Ce que le voyant veut dire

On appelle « voyant frein » trois symboles différents :

- **Un point d'exclamation dans un cercle, en rouge** : le liquide de frein est trop bas, ou le circuit de freinage a un défaut. C'est l'alerte grave ({{cite:notice-seat-ibiza|p. 251}} ; {{cite:notice-toyota-yaris|p. 292}}).
- **Un cercle entre deux arcs en pointillés** : les plaquettes sont usées. Il est jaune sur une Seat Leon ({{cite:notice-seat-leon|p. 297-298}}).
- **Un P dans un cercle, en rouge** : le frein à main est serré ({{cite:notice-seat-ibiza|p. 251}}).

Dans le doute, desserrez d'abord le frein à main. Si un voyant de frein rouge reste allumé, arrêtez-vous.

## Les pannes possibles, et ce qu'elles coûtent

{{pannes}}

## À dire au garage

- Le voyant allumé : sa couleur et son dessin.
- Quand il s'allume : dès le démarrage, en freinant, dans les virages.
- La pédale : dure, molle, ou plus basse que d'habitude.
- Le niveau du liquide de frein, et ce que vous avez rajouté.

## Vous vous demandez aussi

### Voyant de liquide de frein : peut-on rouler ?

Non. C'est le voyant de freinage rouge. Une fois arrêté, vous pouvez rajouter le liquide que demande la notice ; si le voyant reste allumé, la voiture ne doit pas rouler ({{cite:notice-peugeot-208|p. 14}} ; {{cite:notice-citroen-c3|p. 10}}).

Un niveau qui baisse vite peut venir d'une fuite ({{cite:notice-seat-leon|p. 370}}). La page [liquide de frein](/liquide-de-frein/) montre où lire le niveau.

### Voyant plaquette de frein : combien de kilomètres peut-on faire ?

Aucune notice lue ne donne de distance. Celle de la Seat Leon demande d'aller immédiatement au garage ({{cite:notice-seat-leon|p. 297-298}}).

Les notices des six voitures ci-dessus ne parlent pas de ce voyant. Une BMW, une Mini ou une autre voiture ? Sa notice dit si elle en a un, de quelle couleur, et ce qu'il demande.

Pas de voyant ? Regardez le liquide de frein. Sur une Peugeot 208 ou une Citroën C3, un niveau qui baisse sans fuite indique des plaquettes usées ({{cite:notice-peugeot-208|p. 169}} ; {{cite:notice-citroen-c3|p. 115}}).

### Le voyant des plaquettes reste allumé après leur changement

Retournez au garage qui les a changées, et faites vérifier le câble du voyant. Débranché ou abîmé, il compte d'ailleurs comme défaillance mineure au contrôle technique ({{cite:arrete-1991-06-18-controle-technique|annexe I, point 1.1.13}}).

### Le voyant du frein à main reste allumé, ou clignote

S'il reste allumé frein desserré, arrêtez-vous et appelez un garage.

Avec un frein à main électrique, le voyant peut aussi clignoter : le frein ne se serre plus, ou ne se desserre plus. Sur une Peugeot 208, arrêtez-vous sur un terrain plat, engagez une vitesse ou le mode P, coupez le contact et appelez le réseau Peugeot ou un atelier qualifié ({{cite:notice-peugeot-208|p. 14 ; renvois p. 13}}).

### Voyant frein orange ou jaune

Ce n'est pas l'alerte de freinage rouge. Selon la voiture, c'est l'un de ces trois défauts :

- **Des plaquettes usées** : allez au garage sans attendre ({{cite:notice-seat-leon|p. 97 et p. 297-298}}).
- **L'ABS en panne** : roulez prudemment et faites vérifier la voiture sans attendre ({{cite:notice-peugeot-208|p. 17}}).
- **Le frein à main électrique en panne** : sur une Peugeot 208, garez-vous sur un terrain plat, engagez une vitesse, ou le mode P avec la cale contre une roue, et appelez le réseau Peugeot ou un atelier qualifié ({{cite:notice-peugeot-208|p. 14 et p. 16 ; renvoi (2) p. 13}}).

La page [ABS et ESP](/voyants/abs-esp/) détaille les deux derniers cas. Si le voyant rouge s'allume aussi, arrêtez-vous.

### Pédale dure, ou message « système de freinage »

Une pédale devenue dure, avec le voyant rouge, peut venir du servofrein : la distance pour s'arrêter augmente ({{cite:notice-seat-leon|p. 304-305}}). Arrêtez-vous dès que c'est sans danger et ne repartez pas.

Sur une Renault Clio 5 ou une Dacia Sandero 3, « Panne du système de freinage » demande aussi de s'arrêter, sans freiner brusquement, et de ne pas redémarrer ({{cite:notice-renault-clio-5|p. 125 et p. 213}} ; {{cite:notice-dacia-sandero-3|p. 102 et p. 184-185}}). Sur la Sandero 3, serrez aussi le frein à main et calez une roue ({{cite:notice-dacia-sandero-3|p. 102}}).

« Système freinage à contrôler » s'affiche, lui, avec le [voyant ABS](/voyants/abs-esp/).

### Comment éteindre le voyant frein ?

En réglant sa cause : desserrer le frein à main, réparer la fuite, changer les plaquettes. Aucune notice lue ne donne de manipulation pour l'éteindre.

### Contrôle technique avec un voyant de frein allumé : ça passe ?

Le voyant du liquide de frein allumé est une défaillance mineure ({{cite:arrete-1991-06-18-controle-technique|annexe I, point 1.1.10}}). Un frein à main que son voyant signale en panne est une défaillance majeure ({{cite:arrete-1991-06-18-controle-technique|annexe I, point 1.1.6}}).

Pour les plaquettes, tout dépend de l'usure : mineure si elle est importante, majeure si la marque minimale est atteinte, critique si cette marque n'est plus visible ({{cite:arrete-1991-06-18-controle-technique|annexe I, point 1.1.13}}). Une défaillance majeure impose une contre-visite dans les deux mois ; avec une critique, le contrôle n'est valable que le jour même ({{cite:arrete-1991-06-18-controle-technique|article 7}}).
