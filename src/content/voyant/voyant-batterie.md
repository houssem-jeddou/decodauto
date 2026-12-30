---
# Page « voyant batterie » de la vague A (étape 8, lot 5b), rédigée le 14/11/2026 et validée par Houssem le 14/11/2026.
# Passée de exemples/ à src/content par la pull request du lot 5b (règle de passage, travaux/etape-8/regle-de-passage.md).
# Format 3 le 30/12/2026 (demande de changement n° 51, travaux/etape-12/demande-changement-51.md) : mêmes title, H1, situations et
# verdicts ; textes, causes et consignes par voiture réécrits, jamais validés : à valider par Houssem avec le lot 1 des voyants.
id: voyant-batterie
title: "Voyant batterie allumé : peut-on rouler, que faire ?"
h1: "Voyant de batterie rouge : que faire quand il s'allume en roulant ?"
description: "Voyant batterie allumé moteur en marche : arrêtez-vous dès que c'est sans danger. La suite pour une 208, C3, Clio 5, Ibiza ou Yaris, les pannes, leur prix."
libelle_court: Voyant batterie
question_decision: Puis-je continuer à rouler avec le voyant de batterie allumé ?
situations:
  - voyant: batterie-rouge
voyants:
  - batterie-rouge
cout_probable:
  base_de_calcul: "Chaque cause est classée d'après la pièce la plus lourde qu'elle peut toucher (liste des pièces du site) : des cosses de batterie à nettoyer et resserrer vous-même, comme le demande la notice Peugeot 208, à la réparation du circuit de charge au garage."
  sources:
    - notice-peugeot-208
    - notice-seat-ibiza
    - notice-renault-clio-5
sources:
  - notice-dacia-sandero-3
  - notice-peugeot-208
  - notice-renault-clio-5
  - notice-seat-ibiza
  - notice-toyota-yaris
  - notice-citroen-c3
element_unique: tableau
auteur: houssem-jeddou
date_publication: 2026-11-14
date_modification: 2026-12-30
date_revue: 2026-11-14
prochaine_revue: 2027-11-14
# Encadré de décision (question, lignes, coût probable et pièces des causes) validé par Houssem le 14/11/2026 (18 h 23),
# avec les faits du texte (paquet travaux/etape-8/paquet-lot-5b.md).
validation: 5aaa19ffa8eb6296036db3bc2465c026971af9b1265da091c87a698411570cf9
causes:
  - cause: "Cosses de la batterie sales ou desserrées"
    explication: "Ce sont les deux pinces fixées sur la batterie. Sales ou desserrées, elles coupent la charge. Peut-on y toucher soi-même ? La réponse est plus bas."
    pieces:
      - cosses-de-batterie
    prix: gratuit ou presque
  - cause: "Courroie d'alternateur détendue ou cassée"
    explication: "Elle fait tourner l'alternateur. Si les galets qui la guident sont usés aussi, comptez plus."
    pieces:
      - courroie-d-alternateur
    prix: selon la voiture
  - cause: "Alternateur en panne"
    explication: "C'est lui qui recharge la batterie quand le moteur tourne. Changer la batterie n'y fait rien : elle se videra aussi."
    pieces:
      - alternateur
format: 3
format3:
  cas:
    - place: haut
      ligne: 1
      titre: "Voyant batterie allumé, moteur en marche"
      consigne: "Arrêtez-vous dès que c'est sans danger et coupez le contact."
      suite: "La batterie ne se recharge plus. Ne repartez que si votre notice le permet : éteignez alors tout ce qui n'est pas indispensable et allez droit à l'atelier le plus proche. Sinon, appelez un garage ou l'assistance. Sur les six notices lues ici, seule celle de la Seat Ibiza le permet."
      lien:
        vers: "Peut-on rouler avec le voyant batterie allumé ?"
        libelle: "Choisir ma voiture"
  voitures:
    titre: "Peut-on rouler avec le voyant batterie allumé ?"
    introduction: "D'abord, arrêtez-vous dès que c'est sans danger. La suite dépend de la voiture : touchez la vôtre."
    liste:
      - id: peugeot
        notice: notice-peugeot-208
        marque: Peugeot
        modele: "208"
        releve: page 13
        consignes:
          - ligne: 1
            libelle: "Rouge"
            texte: "Arrêt impératif : garez-vous en sécurité et coupez le contact. Loin de la circulation, yeux et visage protégés, nettoyez et resserrez les cosses de la batterie. Vous ne savez pas faire, ou le voyant reste allumé quand vous redémarrez ? Appelez le réseau Peugeot ou un atelier qualifié. Le frein à main électrique ne marche plus ? Engagez une vitesse ou le mode P ; avec la boîte EAT8, calez une roue."
      - id: citroen
        notice: notice-citroen-c3
        marque: Citroën
        modele: C3
        releve: pages 9 et 10
        consignes:
          - ligne: 1
            libelle: "Rouge"
            texte: "Par prudence, arrêtez-vous dès que c'est sans danger et coupez le contact, même si la notice ne le demande pas. Loin de la circulation, yeux et visage protégés, nettoyez et resserrez les cosses de la batterie. Vous ne savez pas faire, ou le voyant reste allumé quand vous redémarrez ? Appelez le réseau Citroën ou un atelier qualifié."
      - id: renault
        notice: notice-renault-clio-5
        marque: Renault
        modele: Clio 5
        releve: page 137
        consignes:
          - ligne: 1
            libelle: "STOP"
            texte: "Le voyant batterie s'allume avec STOP et un signal sonore. Arrêtez-vous dès que c'est sans danger, coupez le moteur, ne redémarrez pas et appelez un représentant de la marque."
      - id: dacia
        notice: notice-dacia-sandero-3
        marque: Dacia
        modele: Sandero 3
        releve: pages 110 et 112
        consignes:
          - ligne: 1
            libelle: "STOP"
            texte: "Le voyant batterie s'allume avec STOP et un signal sonore. Arrêtez-vous dès que c'est sans danger, coupez le moteur, ne redémarrez pas et appelez un représentant de la marque."
      - id: seat
        notice: notice-seat-ibiza
        marque: Seat
        modele: Ibiza
        releve: page 302
        consignes:
          - ligne: 1
            libelle: "Rouge"
            texte: "Allez immédiatement à l'atelier spécialisé le plus proche. La batterie se vide : éteignez tout ce qui n'est pas indispensable."
      - id: toyota
        notice: notice-toyota-yaris
        marque: Toyota
        modele: Yaris
        releve: page 292
        consignes:
          - ligne: 1
            libelle: "Rouge"
            texte: "Arrêtez-vous immédiatement dans un endroit sûr et contactez un réparateur Toyota ou un autre réparateur qualifié."
    autre:
      introduction: "Une 308, une 3008, une C4, une DS3, une Clio 4, une Mégane, une 208 plus ancienne : leur notice n'est pas encore relevée ici. Voici la consigne la plus prudente."
      consignes:
        - ligne: 1
          libelle: "Rouge"
          texte: "Arrêtez-vous dès que c'est sans danger et coupez le contact. Ne repartez que si votre notice le permet : éteignez alors tout ce qui n'est pas indispensable et allez droit à l'atelier le plus proche. Sinon, appelez un garage ou l'assistance."
      fin: "Pas de notice sous la main ? Appelez un garage ou l'assistance avant de repartir."
  note_prix: "Montant relevé en décembre 2026 chez deux éditeurs, pièce et main-d'œuvre comprises. « Selon la voiture » : les prix varient trop pour donner un chiffre, demandez un devis. D'autres pannes sont possibles, comme un câble abîmé : faites mesurer la charge avant de changer une pièce."
  sommaire:
    - vers: "Peut-on rouler avec le voyant batterie allumé ?"
      libelle: "Peut-on rouler ?"
    - vers: "Ce que le voyant veut dire"
      libelle: "Ce que le voyant veut dire"
    - vers: "Les pannes possibles, et ce qu'elles coûtent"
      libelle: "Les pannes et leur prix"
    - vers: "À dire au garage"
      libelle: "À dire au garage"
    - vers: "Vous vous demandez aussi"
      libelle: "Batterie neuve, cosses, clignotement"
  ensuite:
    batterie-voiture: "La batterie est faible, ou se vide vite"
    voiture-ne-demarre-pas: "La voiture ne démarre plus"
    voyant-direction: "Le voyant de direction s'est allumé aussi"
illustration:
  fichier: voyant-batterie-tableau-de-bord
  alt: "Le voyant de charge de la batterie allumé en rouge au tableau de bord"
  legende: "Il a la forme d’une batterie, avec ses bornes + et −. Moteur en marche, il doit être éteint."
---

## Ce que le voyant veut dire

Quand le moteur tourne, l'alternateur recharge la batterie. Ce voyant dit que ça ne se fait plus : la voiture roule sur la réserve de la batterie, et celle-ci se vide ({{cite:notice-seat-ibiza|p. 302}}). On l'appelle aussi voyant d'alternateur, ou témoin de charge.

Avant le démarrage, il s'allume en rouge et c'est normal. Il doit s'éteindre une fois le moteur en marche ({{cite:notice-peugeot-208|p. 12}} ; {{cite:notice-seat-ibiza|p. 302}} ; {{cite:notice-renault-clio-5|p. 137}}). S'il reste allumé, ou s'il s'allume en roulant, il y a une panne.

## Les pannes possibles, et ce qu'elles coûtent

{{pannes}}

## À dire au garage

- Quand il s'est allumé : au démarrage, en roulant, ou par moments.
- Les autres voyants allumés avec lui, comme STOP ou la direction.
- L'âge de la batterie, et si elle vient d'être changée.
- Un bruit nouveau sous le capot.

## Vous vous demandez aussi

### Voyant batterie allumé avec une batterie neuve

Une batterie neuve ne répare pas la charge. Une cosse est peut-être mal serrée depuis le changement : faites-la vérifier par le garage qui a posé la batterie. Si le voyant reste, faites contrôler la courroie et l'alternateur ({{cite:notice-peugeot-208|p. 13}} ; {{cite:notice-citroen-c3|p. 10}} ; {{cite:notice-seat-ibiza|p. 302}}).

### Le voyant batterie clignote, ou s'allume puis s'éteint

**S'il clignote ou se rallume moteur en marche**, arrêtez-vous, comme s'il était fixe.

**S'il s'est allumé, puis éteint aussitôt**, ce n'est pas forcément une panne. Si ça recommence, faites vérifier la voiture. La notice de la Toyota Yaris est la seule des six à en parler ({{cite:notice-toyota-yaris|p. 292}}).

### Peut-on resserrer les cosses soi-même ?

Sur une Peugeot 208, une Citroën C3, une Renault Clio 5 ou une Dacia Sandero 3, oui : leur notice le demande ({{cite:notice-peugeot-208|p. 13}} ; {{cite:notice-citroen-c3|p. 10}} ; {{cite:notice-renault-clio-5|p. 384}} ; {{cite:notice-dacia-sandero-3|p. 347}}). Coupez le contact, protégez-vous les yeux et le visage, et tenez-vous loin de toute flamme ou étincelle : une batterie peut exploser ({{cite:notice-peugeot-208|p. 187}} ; {{cite:notice-citroen-c3|p. 136}} ; {{cite:notice-renault-clio-5|p. 339}}). Lavez-vous les mains ensuite.

Sur une Seat Ibiza, non : la notice renvoie ces travaux à un atelier, à cause du risque de brûlure et d'explosion ({{cite:notice-seat-ibiza|p. 301}}). Avec une autre voiture, laissez faire un garage.

Dans tous les cas, jamais au bord d'une route : appelez plutôt l'assistance.

### Voyants STOP et batterie allumés ensemble

Arrêtez-vous dès que c'est sans danger, coupez le moteur et ne redémarrez pas. Le message « Panne électrique » veut dire la même chose sur une Renault Clio 5 ou une Dacia Sandero 3 ({{cite:notice-renault-clio-5|p. 125 et p. 136-137}} ; {{cite:notice-dacia-sandero-3|p. 102 et p. 110-112}}).

### Combien de temps peut-on rouler avec le voyant batterie allumé ?

Aucune des six notices ne donne de durée ni de distance. Celle de la Seat Ibiza laisse seulement rejoindre l'atelier le plus proche ; les autres demandent de s'arrêter, ou de ne pas continuer si le voyant reste allumé.

### La direction devient dure en même temps

Une batterie trop faible peut aussi allumer le [voyant de direction assistée](/voyants/direction/) ({{cite:notice-toyota-yaris|p. 297}}). Tenez bien le volant, et arrêtez-vous.

### La voiture ne démarre pas, alors que la batterie est bonne

Ce voyant ne parle que de la charge, moteur en marche. Pour une voiture qui refuse de partir, voyez [les causes d'une voiture qui ne démarre pas](/voiture-ne-demarre-pas/).
