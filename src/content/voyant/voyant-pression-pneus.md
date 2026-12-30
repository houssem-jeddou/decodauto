---
# Page « voyant de pression des pneus » de la vague A (étape 8, lot 3), rédigée le 14/11/2026 et validée par Houssem le 14/11/2026.
# Passée de exemples/ à src/content par la pull request du lot 3 (règle de passage, travaux/etape-8/regle-de-passage.md).
# Les lignes de l'encadré viennent de la base voyants validée (ligne pression-pneus : demande de changement n° 22).
# Format 3 le 30/12/2026 (demande de changement n° 51, travaux/etape-12/demande-changement-51.md) : mêmes title, H1, situations et
# verdicts ; textes, causes et consignes par voiture réécrits, jamais validés : à valider par Houssem avec le lot 1 des voyants.
id: voyant-pression-pneus
title: "Voyant pression pneu allumé : peut-on rouler, que faire ?"
h1: "Voyant de pression des pneus : que faire quand il s'allume ?"
description: "Voyant de pression des pneus allumé : ralentissez et arrêtez-vous dès que c'est sans danger. Puis regonflez et réinitialisez : comment faire par voiture."
libelle_court: Voyant pression des pneus
question_decision: Puis-je continuer à rouler avec le voyant de pression des pneus allumé ?
situations:
  - voyant: pression-pneus
  - voyant: pression-pneus-systeme
voyants:
  - pression-pneus
  - pression-pneus-systeme
cout_probable:
  base_de_calcul: "Chaque cause est classée d'après la pièce ou l'opération la plus lourde qu'elle peut toucher (liste des pièces du site) : du regonflage, que vous faites vous-même, au capteur de pression à remplacer au garage."
  sources:
    - notice-dacia-sandero-3
    - notice-peugeot-208
sources:
  - notice-dacia-sandero-3
  - notice-peugeot-208
  - notice-renault-clio-5
  - notice-seat-ibiza
  - notice-toyota-yaris
  - arrete-1991-06-18-controle-technique
  - notice-citroen-c3
element_unique: tableau
auteur: houssem-jeddou
date_publication: 2026-11-14
date_modification: 2026-12-30
date_revue: 2026-11-14
prochaine_revue: 2027-11-14
# Encadré de décision (question, lignes, coût probable et pièces des causes) validé par Houssem le 14/11/2026 (13 h 08),
# avec les faits du texte (paquet travaux/etape-8/paquet-lot-3.md).
validation: e039e6de8ba2c1613145afbb1b8878aa01e590821752fe3d6ba264f8adc0c1a8
causes:
  - cause: "Pneu dégonflé"
    explication: "Regonflez les quatre pneus à la bonne pression, puis réinitialisez le système."
    pieces:
      - regonflage
    prix: gratuit ou presque
  - cause: "Pneu crevé, qui se répare"
    explication: "Le garage regarde si le pneu peut être réparé. Prix pour un pneu."
    pieces:
      - reparation-crevaison
  - cause: "Pneu à remplacer"
    explication: "Trop abîmé pour être réparé. Le prix dépend de la taille du pneu."
    pieces:
      - pneus
    prix: selon la voiture
  - cause: "Capteur en panne, ou roue sans capteur"
    explication: "Le voyant clignote, puis reste allumé. Une roue de secours peut suffire à l'allumer."
    pieces:
      - capteur-de-pression-des-pneus
    prix: selon la voiture
format: 3
format3:
  cas:
    - place: haut
      ligne: 1
      titre: "Voyant allumé fixe"
      consigne: "Ralentissez sans à-coup et arrêtez-vous dès que c'est sans danger."
      suite: "Regardez les pneus. Crevé ou à plat : ne roulez pas avec, changez la roue ou utilisez le kit de réparation. Sinon, regonflez à la bonne pression, puis réinitialisez le système."
      lien:
        vers: "Comment enlever le voyant de pression des pneus ?"
        libelle: "Voir comment réinitialiser"
    - place: haut
      ligne: 2
      titre: "Voyant qui clignote, puis reste allumé"
      consigne: "Vérifiez vous-même la pression des quatre pneus dès que possible."
      suite: "La surveillance ne marche plus : elle ne vous préviendra plus d'un pneu dégonflé. Faites-la contrôler au garage sans attendre."
  voitures:
    titre: "Peut-on rouler avec le voyant de pression des pneus allumé ?"
    introduction: "Pas avant d'avoir regardé les pneus. Touchez votre voiture pour lire ce que demande sa notice."
    liste:
      - id: peugeot
        notice: notice-peugeot-208
        marque: Peugeot
        modele: "208"
        releve: pages 13, 18 et 110
        consignes:
          - ligne: 1
            libelle: "Fixe"
            texte: "Réduisez tout de suite la vitesse, sans coup de volant ni freinage brusque, et arrêtez-vous dès que la circulation le permet. Contrôlez la pression des quatre pneus, puis réinitialisez le système."
          - ligne: 2
            libelle: "Clignote, puis fixe"
            texte: "La surveillance ne marche plus. Vérifiez la pression des pneus dès que possible, puis allez dans le réseau Peugeot ou un atelier qualifié."
      - id: citroen
        notice: notice-citroen-c3
        marque: Citroën
        modele: C3
        releve: pages 9, 11, 87 et 88
        consignes:
          - ligne: 1
            libelle: "Fixe"
            texte: "Réduisez tout de suite la vitesse, sans coup de volant ni freinage brusque, et arrêtez-vous dès que la circulation le permet. Contrôlez la pression des quatre pneus, puis réinitialisez le système."
          - ligne: 2
            libelle: "Clignote, puis fixe"
            texte: "La surveillance ne marche plus. Vérifiez la pression des pneus dès que possible, puis allez dans le réseau Citroën ou un atelier qualifié."
      - id: renault
        notice: notice-renault-clio-5
        marque: Renault
        modele: Clio 5
        releve: pages 125, 136 et 211
        consignes:
          - ligne: 1
            libelle: "Fixe"
            texte: "« Crevaison » s'affiche avec STOP : arrêtez-vous tout de suite, dès que la circulation le permet. « Gonfler pneus et init. » : un pneu manque d'air, ou il est crevé. Par prudence, arrêtez-vous pour regarder les pneus, même si la notice ne le demande pas. Puis vérifiez et ajustez la pression des quatre pneus à froid, et réinitialisez le système."
          - ligne: 2
            libelle: "Clignote, puis fixe"
            texte: "« TPW à contrôler » : allez au plus tôt chez un représentant de la marque, en conduisant avec ménagement. « Ajuster pression pneus et init. » : refaites la pression, puis la réinitialisation."
      - id: dacia
        notice: notice-dacia-sandero-3
        marque: Dacia
        modele: Sandero 3
        releve: pages 102, 110 et 177
        consignes:
          - ligne: 1
            libelle: "Fixe"
            texte: "« Crevaison » s'affiche avec STOP : arrêtez-vous tout de suite, dès que la circulation le permet. « Pression pneus à réajuster » : un pneu manque d'air. Par prudence, arrêtez-vous pour regarder les pneus, même si la notice ne le demande pas. Puis vérifiez et ajustez la pression des quatre pneus à froid, et réinitialisez le système."
          - ligne: 2
            libelle: "Clignote, puis fixe"
            texte: "« Capteurs pneus à contrôler » : une roue n'a pas de capteur, ou un capteur est en panne. Allez au plus tôt chez un représentant de la marque, en conduisant avec ménagement."
      - id: seat
        notice: notice-seat-ibiza
        marque: Seat
        modele: Ibiza
        releve: pages 311 et 312
        consignes:
          - ligne: 1
            libelle: "Fixe"
            texte: "Réduisez tout de suite la vitesse, sans virage ni freinage brusque. Arrêtez-vous le plus vite possible et contrôlez la pression et l'état de tous les pneus. Tout est bon ? Le système est peut-être en panne : faites-le vérifier."
          - ligne: 2
            libelle: "Clignote, puis fixe"
      - id: toyota
        notice: notice-toyota-yaris
        marque: Toyota
        modele: Yaris
        releve: pages 295, 297 et 298
        consignes:
          - ligne: 1
            libelle: "Fixe"
            texte: "Arrêtez-vous immédiatement dans un endroit sûr et regardez si un pneu est crevé. Réglez la pression une fois les pneus refroidis."
          - ligne: 2
            libelle: "Clignote, puis fixe"
            texte: "Il clignote environ une minute, puis reste allumé. Faites immédiatement vérifier la voiture par un réparateur Toyota ou un autre réparateur qualifié."
    autre:
      introduction: "Une 308, une 3008, une C4, une DS3, une Clio 4, une Mégane, une 208 plus ancienne : leur notice n'est pas encore relevée ici. Voici la consigne la plus prudente."
      consignes:
        - ligne: 1
          libelle: "Fixe"
          texte: "Ralentissez sans à-coup et arrêtez-vous dès que c'est sans danger pour regarder les pneus. Crevé ou à plat : ne roulez pas avec, changez la roue ou utilisez le kit de réparation. Sinon, regonflez à la bonne pression, puis réinitialisez le système."
        - ligne: 2
          libelle: "Clignote, puis fixe"
          texte: "Vérifiez vous-même la pression des quatre pneus dès que possible : la surveillance ne vous préviendra plus. Puis faites-la contrôler au garage sans attendre."
      fin: "Vous ne savez pas quelle pression mettre ? Cherchez l'étiquette sur le bord de la portière du conducteur, ou regardez dans la notice."
  note_prix: "Montant relevé en décembre 2026 chez deux éditeurs. « Selon la voiture » : les prix varient trop pour donner un chiffre, demandez un devis."
  sommaire:
    - vers: "Peut-on rouler avec le voyant de pression des pneus allumé ?"
      libelle: "Peut-on rouler ?"
    - vers: "Ce que le voyant veut dire"
      libelle: "Ce que le voyant veut dire"
    - vers: "Comment enlever le voyant de pression des pneus ?"
      libelle: "Enlever le voyant"
    - vers: "Les pannes possibles, et ce qu'elles coûtent"
      libelle: "Les pannes et leur prix"
    - vers: "À dire au garage"
      libelle: "À dire au garage"
    - vers: "Vous vous demandez aussi"
      libelle: "Bonne pression, contrôle technique"
  ensuite:
    pression-des-pneus: "Quelle pression mettre, et où la lire"
    usure-des-pneus: "Vérifier l'usure des pneus"
illustration:
  fichier: voyant-pression-pneus-tableau-de-bord
  alt: "Le voyant de pression des pneus allumé en orange au tableau de bord"
  legende: "Un fer à cheval avec un point d’exclamation. Fixe : un pneu manque d’air. S’il clignote d’abord, la surveillance ne marche plus."
---

## Ce que le voyant veut dire

Le dessin ressemble à un fer à cheval avec un point d'exclamation, en orange ou en jaune.

- **Il est fixe** : un ou plusieurs pneus ne sont pas assez gonflés, ou sont crevés ({{cite:notice-renault-clio-5|p. 211}}).
- **Il clignote, puis reste allumé** : la surveillance ne marche plus. Elle ne vous préviendra plus si un pneu se dégonfle ({{cite:notice-peugeot-208|p. 18}} ; {{cite:notice-citroen-c3|p. 11}}).

## Comment enlever le voyant de pression des pneus ?

1. **Regonflez les quatre pneus, à froid** : voiture à l'arrêt depuis une heure, ou après moins de 10 km à vitesse modérée ({{cite:notice-peugeot-208|p. 110}}). La page [pression des pneus](/pression-des-pneus/) montre où lire la bonne pression.
2. **Réinitialisez le système**, voiture à l'arrêt. Il ne sait pas si votre pression est bonne : vérifiez-la avant ({{cite:notice-peugeot-208|p. 111}}).

La manipulation change d'une voiture à l'autre :

- **Peugeot 208, Citroën C3** : par le menu Conduite / Véhicule de l'écran tactile. Sur une C3 sans écran, c'est par le bouton de la planche de bord ou l'afficheur du compteur ({{cite:notice-peugeot-208|p. 111}} ; {{cite:notice-citroen-c3|p. 88}}).
- **Renault Clio 5, Dacia Sandero 3** : contact mis, allez avec les commandes au volant jusqu'à « Pression pneus init. appui long », puis faites un appui long sur OK, jusqu'à « Opération terminée ». Avec un écran multimédia, passez par l'écran ({{cite:notice-renault-clio-5|p. 207-208}} ; {{cite:notice-dacia-sandero-3|p. 180}}).
- **Seat Ibiza** : contact mis, par le menu Réglages, puis Pneus. Sans écran, appuyez sur la touche du système jusqu'au signal sonore ({{cite:notice-seat-ibiza|p. 312}}).
- **Toyota Yaris** : seulement dans certains cas, comme un changement de taille de pneus. Moteur coupé depuis 15 minutes, contact mis, par le menu des réglages ({{cite:notice-toyota-yaris|p. 261-262}}).

Une autre voiture, une Clio 4 par exemple ? Cherchez « sous-gonflage » ou « pression des pneus » dans sa notice : la manipulation peut être différente.

## Les pannes possibles, et ce qu'elles coûtent

{{pannes}}

## À dire au garage

- Si le voyant est fixe, ou s'il clignote d'abord, et le message affiché.
- La pression que vous avez mesurée, pneus froids ou chauds.
- La réinitialisation : faite ou non.
- Un changement récent de roue ou de pneu, ou la roue de secours montée.

## Vous vous demandez aussi

### Voyant allumé, mais la pression est bonne

Avez-vous réinitialisé le système après avoir regonflé ? Sans cela, le voyant d'une Peugeot 208 ou d'une Citroën C3 reste allumé ({{cite:notice-peugeot-208|p. 111}} ; {{cite:notice-citroen-c3|p. 88}}).

Le système peut aussi se tromper avec une voiture très chargée, un seul pneu neuf, une route enneigée ou des chaînes ({{cite:notice-renault-clio-5|p. 207}}). Avec des chaînes, ne réinitialisez pas ({{cite:notice-peugeot-208|p. 110}}).

Sur une Seat Ibiza, le voyant fixe peut aussi signaler une panne du système, qui ne marche plus si l'ABS ou l'ESP est en défaut ({{cite:notice-seat-ibiza|p. 311-312}}). La batterie a été débranchée ? Il s'allume, puis s'éteint après un court trajet ({{cite:notice-seat-ibiza|p. 312}}).

Le voyant revient après une réinitialisation bien faite : un pneu perd peut-être de l'air. Arrêtez-vous et regardez les pneus.

### Combien de temps peut-on rouler avec ce voyant ?

Aucune notice lue ne donne de distance. Il faut d'abord s'arrêter et regarder les pneus.

Aucun pneu n'est crevé ni à plat, mais vous ne pouvez pas mesurer la pression tout de suite ? Roulez prudemment, à vitesse réduite ({{cite:notice-peugeot-208|p. 110}}). Sur une Seat Ibiza, si le pneu n'est ni crevé ni à changer, allez à faible vitesse jusqu'à l'atelier le plus proche ({{cite:notice-seat-ibiza|p. 312}}).

### Le voyant est orange : pourquoi s'arrêter ?

Un pneu trop peu gonflé peut vous faire perdre le contrôle de la voiture ({{cite:notice-seat-ibiza|p. 312}}). Il allonge aussi la distance de freinage, et cela ne se voit pas toujours à l'œil ({{cite:notice-peugeot-208|p. 110}}).

### Voyant allumé avec la roue de secours

Une roue de secours étroite (la « galette »), ou d'une autre taille, peut couper la surveillance. Le voyant s'éteint une fois la bonne roue remontée, les pneus regonflés et le système réinitialisé ({{cite:notice-peugeot-208|p. 111}} ; {{cite:notice-renault-clio-5|p. 211}}).

### Comment la voiture sait-elle qu'un pneu est dégonflé ?

Il y a deux systèmes. Le premier compare la vitesse des roues : il ne mesure pas la pression, d'où la réinitialisation après chaque regonflage ({{cite:notice-peugeot-208|p. 110}} ; {{cite:notice-seat-ibiza|p. 311}}).

Le second a un capteur de pression dans chaque roue ({{cite:notice-dacia-sandero-3|p. 177}} ; {{cite:notice-toyota-yaris|p. 261}}).

### Voyant de pression allumé : contrôle technique refusé ?

Pas toujours. Un pneu visiblement dégonflé, ou un système qui fonctionne mal, est une défaillance mineure, sans contre-visite. Un système qui ne marche plus du tout est une défaillance majeure, avec une contre-visite dans les deux mois ({{cite:arrete-1991-06-18-controle-technique|annexe I, point 5.2.3, et article 7}}).
