---
# Page « voyant airbag » de la vague A (étape 8, lot 5a), rédigée le 14/11/2026 et validée par Houssem le 14/11/2026.
# Passée de exemples/ à src/content par la pull request du lot 5a (règle de passage, travaux/etape-8/regle-de-passage.md).
# Format 3 le 30/12/2026 (demande de changement n° 51, travaux/etape-12/demande-changement-51.md) : mêmes title, H1, situations et
# verdicts ; textes, causes et consignes par voiture réécrits, jamais validés : à valider par Houssem avec le lot 1 des voyants.
id: voyant-airbag
title: "Voyant airbag allumé : peut-on rouler, que faire ?"
h1: "Voyant airbag allumé ou « airbag OFF » : que faire ?"
description: "Voyant airbag allumé : vous pouvez rouler, mais faites contrôler les airbags sans attendre, et pas de siège enfant à l'avant. Témoin OFF : que faire."
libelle_court: Voyant airbag
question_decision: Puis-je continuer à rouler avec le voyant airbag allumé ?
situations:
  - voyant: airbag-defaut
  - voyant: airbag-passager-desactive
voyants:
  - airbag-defaut
  - airbag-passager-desactive
cout_probable:
  base_de_calcul: "Chaque cause est classée d'après la pièce la plus lourde qu'elle peut toucher (liste des pièces du site) : de l'airbag passager désactivé avec sa commande, sans dépense, à la réparation du système d'airbag au garage."
  sources:
    - notice-peugeot-208
    - notice-seat-ibiza
    - notice-toyota-yaris
sources:
  - notice-dacia-sandero-3
  - notice-peugeot-208
  - notice-renault-clio-5
  - notice-seat-ibiza
  - notice-toyota-yaris
  - arrete-1991-06-18-controle-technique
  - reglement-onu-121
  - notice-citroen-c3
element_unique: tableau
auteur: houssem-jeddou
date_publication: 2026-11-14
date_modification: 2026-12-30
date_revue: 2026-11-14
prochaine_revue: 2027-11-14
# Encadré de décision (question, lignes, coût probable et pièces des causes) validé par Houssem le 14/11/2026 (18 h 23),
# avec les faits du texte (paquet travaux/etape-8/paquet-lot-5a.md).
validation: 4401820456b7baa47fdfe03cf04eb09f0aaf4a35a1bccaac878489035b95f8f1
causes:
  - cause: "L'airbag du passager est désactivé"
    explication: "C'est ce que dit le témoin OFF. La commande a été tournée, pour un siège enfant par exemple. Remettez-la sur ON dès que le siège enfant n'est plus là."
    pieces:
      - systeme-desactive
    prix: rien à payer
  - cause: "D'abord : lire le code au garage"
    explication: "C'est la première étape quand le voyant airbag est allumé. Un diagnostic plus poussé peut coûter davantage : demandez le prix avant."
    pieces:
      - lecture-du-code
  - cause: "Airbag ou prétensionneur de ceinture en défaut"
    explication: "Le prétensionneur tend la ceinture au moment du choc. Seul le garage peut dire quelle pièce est en cause : n'y touchez pas vous-même."
    pieces:
      - module-d-airbag
    prix: selon la panne
format: 3
format3:
  cas:
    - place: haut
      ligne: 1
      titre: "Voyant airbag allumé, ou qui clignote"
      consigne: "Vous pouvez rouler, mais faites contrôler les airbags sans attendre."
      suite: "En cas de choc, ils risquent de ne pas se déclencher, ou de partir sans raison. D'ici là, pas de siège enfant à l'avant."
      lien:
        vers: "Peut-on rouler avec le voyant airbag allumé ?"
        libelle: "Voir pour ma voiture"
    - place: haut
      ligne: 2
      titre: "Témoin « airbag passager OFF » allumé"
      consigne: "C'est normal avec un siège enfant dos à la route à l'avant. Sinon, remettez l'airbag sur ON."
      suite: "Faites-le voiture à l'arrêt et contact coupé : sur OFF, l'airbag du passager ne se déclenche pas en cas de choc. Le témoin clignote, ou personne n'a désactivé l'airbag ? C'est peut-être une panne : faites contrôler les airbags sans attendre, et pas de siège enfant à l'avant."
  voitures:
    titre: "Peut-on rouler avec le voyant airbag allumé ?"
    introduction: "Oui, sur les six voitures lues ici, mais seulement le temps de le faire contrôler. Touchez la vôtre."
    liste:
      - id: peugeot
        notice: notice-peugeot-208
        marque: Peugeot
        modele: "208"
        releve: pages 13, 17 et 18
        consignes:
          - ligne: 1
            libelle: "Allumé"
            texte: "Allez dans le réseau Peugeot ou un atelier qualifié. La notice ne donne pas de délai ; par prudence, faites-le sans attendre."
          - ligne: 2
            libelle: "OFF"
            texte: "L'airbag du passager est désactivé, avec sa commande sur OFF. Un siège enfant dos à la route est possible à cette place, sauf si le voyant airbag est allumé aussi. Par prudence, remettez la commande sur ON dès que vous retirez le siège, même si la notice ne le demande pas."
      - id: citroen
        notice: notice-citroen-c3
        marque: Citroën
        modele: C3
        releve: pages 9 et 11
        consignes:
          - ligne: 1
            libelle: "Allumé"
            texte: "Allez dans le réseau Citroën ou un atelier qualifié. La notice ne donne pas de délai ; par prudence, faites-le sans attendre."
          - ligne: 2
            libelle: "OFF"
            texte: "L'airbag du passager est désactivé, avec sa commande sur OFF. Un siège enfant dos à la route est possible à cette place, sauf si le voyant airbag est allumé aussi. Par prudence, remettez la commande sur ON dès que vous retirez le siège, même si la notice ne le demande pas."
      - id: renault
        notice: notice-renault-clio-5
        marque: Renault
        modele: Clio 5
        releve: pages 106, 107 et 137
        consignes:
          - ligne: 1
            libelle: "Allumé"
            texte: "Consultez au plus tôt un représentant de la marque. Même consigne si le voyant ne s'allume pas du tout quand vous mettez le contact."
          - ligne: 2
            libelle: "OFF"
            texte: "L'airbag du passager est désactivé, et ce témoin vous le confirme : vous pouvez installer un siège enfant à cette place. Vérifiez impérativement qu'il est allumé quand vous mettez le contact. Dès que vous retirez le siège, remettez l'airbag sur ON."
      - id: dacia
        notice: notice-dacia-sandero-3
        marque: Dacia
        modele: Sandero 3
        releve: pages 84, 85, 101 et 111
        consignes:
          - ligne: 1
            libelle: "Allumé"
            texte: "Consultez rapidement un représentant de la marque. Si « Airbag à contrôler » s'affiche, allez-y au plus tôt, en conduisant avec ménagement."
          - ligne: 2
            libelle: "OFF"
            texte: "L'airbag du passager est désactivé, et ce témoin vous le confirme : vous pouvez installer un siège enfant à cette place. Vérifiez impérativement qu'il est allumé quand vous mettez le contact. Dès que vous retirez le siège, remettez l'airbag sur ON."
      - id: seat
        notice: notice-seat-ibiza
        marque: Seat
        modele: Ibiza
        releve: pages 26 et 27
        consignes:
          - ligne: 1
            libelle: "Allumé"
            texte: "Faites contrôler immédiatement les airbags par un atelier spécialisé. Pas de siège enfant sur le siège passager avant : retirez-le s'il y en a un."
          - ligne: 2
            libelle: "OFF"
            texte: "L'airbag du passager avant est désactivé : vérifiez s'il doit le rester. Le témoin clignote, ou personne n'a désactivé l'airbag ? C'est peut-être une panne : contrôle immédiat dans un atelier spécialisé, et pas de siège enfant à l'avant."
      - id: toyota
        notice: notice-toyota-yaris
        marque: Toyota
        modele: Yaris
        releve: pages 37 et 293
        consignes:
          - ligne: 1
            libelle: "Allumé"
            texte: "Faites immédiatement vérifier la voiture par un réparateur Toyota ou un autre réparateur qualifié."
          - ligne: 2
            libelle: "OFF"
            texte: "Pas de siège enfant à l'avant ? Vérifiez que l'airbag du passager est remis sur ON."
    autre:
      introduction: "Une 308, une 3008, une C4, une DS3, une Clio 4, une Mégane, une 208 plus ancienne : leur notice n'est pas encore relevée ici. Voici la consigne la plus prudente."
      consignes:
        - ligne: 1
          libelle: "Allumé"
          texte: "Vous pouvez rouler, mais faites contrôler les airbags sans attendre : en cas de choc, ils risquent de ne pas se déclencher, ou de partir sans raison. D'ici là, pas de siège enfant sur le siège passager avant."
        - ligne: 2
          libelle: "OFF"
          texte: "C'est normal avec un siège enfant dos à la route à l'avant. Sinon, remettez l'airbag sur ON, voiture à l'arrêt et contact coupé. Le témoin clignote, ou personne n'a désactivé l'airbag ? Faites contrôler les airbags sans attendre, et pas de siège enfant à l'avant."
      fin: "Un doute sur l'airbag du passager ? Installez l'enfant à l'arrière."
  note_prix: "Montant relevé en décembre 2026 chez deux éditeurs. « Selon la panne » : tout dépend de la pièce à changer, demandez un devis avant d'accepter."
  sommaire:
    - vers: "Peut-on rouler avec le voyant airbag allumé ?"
      libelle: "Peut-on rouler ?"
    - vers: "Ce que le voyant veut dire"
      libelle: "Ce que le voyant veut dire"
    - vers: "Les pannes possibles, et ce qu'elles coûtent"
      libelle: "Les pannes et leur prix"
    - vers: "À dire au garage"
      libelle: "À dire au garage"
    - vers: "Vous vous demandez aussi"
      libelle: "Siège enfant, contrôle technique"
  ensuite:
    contre-visite-controle-technique: "Contre-visite du contrôle technique : délai et prix"
illustration:
  fichier: voyant-airbag-tableau-de-bord
  alt: "Le voyant airbag et le témoin « airbag passager OFF » allumés au tableau de bord"
  legende: "À gauche, le voyant des airbags. À droite, le témoin OFF : l’airbag du passager avant est désactivé."
---

## Ce que le voyant veut dire

Le dessin montre une personne assise devant un ballon. Il parle des airbags, mais aussi des ceintures : elles ont un système qui les tend au moment du choc, le prétensionneur ({{cite:notice-peugeot-208|p. 17}} ; {{cite:notice-toyota-yaris|p. 293}}).

Au démarrage, il s'allume quelques secondes puis s'éteint : c'est un contrôle normal ({{cite:notice-seat-ibiza|p. 26}}). S'il reste allumé, s'allume en roulant ou clignote, quelque chose est en panne.

**Le témoin OFF est différent.** Allumé fixe, il rappelle que l'airbag du passager avant est désactivé.

Il peut aussi signaler une panne : c'est le cas s'il clignote, et peut-être s'il s'allume alors que personne n'a désactivé l'airbag ({{cite:notice-seat-ibiza|p. 26-27}}). Faites alors contrôler les airbags sans attendre, et pas de siège enfant à l'avant.

## Les pannes possibles, et ce qu'elles coûtent

{{pannes}}

## À dire au garage

- Si le voyant est fixe ou s'il clignote, et s'il s'allume dès le contact ou en roulant.
- Ce qui a été fait sur la voiture juste avant : siège déplacé ou démonté, volant, autoradio.
- Un choc récent, même léger.
- La position de la commande de l'airbag passager : ON ou OFF.

## Vous vous demandez aussi

### Comment éteindre le voyant airbag ?

Il s'éteint quand le défaut est réparé. L'effacer sans réparer, c'est rouler avec des airbags qui ne partiront peut-être pas, et sans rien pour vous prévenir.

Méfiez-vous des astuces pour l'enlever. Sur une Renault Clio 5 ou une Dacia Sandero 3, un voyant qui ne s'allume plus du tout au contact est lui aussi le signe d'une panne ({{cite:notice-renault-clio-5|p. 137}} ; {{cite:notice-dacia-sandero-3|p. 111}}).

Une exception, sur deux des voitures lues ici : la commande de l'airbag passager.

- **Renault Clio 5** : la tourner en roulant allume le voyant airbag. Une fois à l'arrêt, coupez le contact, puis remettez-le ({{cite:notice-renault-clio-5|p. 106}}).
- **Dacia Sandero 3** : une anomalie de cette commande allume aussi le voyant airbag. À l'arrêt, coupez le contact et vérifiez la position du verrou, puis remettez le contact ({{cite:notice-dacia-sandero-3|p. 85-86}}).

Le voyant se rallume ? C'est une panne : consultez au plus tôt un représentant de la marque, et pas de siège enfant à l'avant. N'y installez personne d'autre non plus : la notice de la Sandero 3 l'interdit, celle de la Clio 5 le déconseille ({{cite:notice-dacia-sandero-3|p. 86}} ; {{cite:notice-renault-clio-5|p. 107-108}}).

### Connecteur sous le siège, contacteur du volant : est-ce la panne ?

Peut-être, mais aucune des notices lues ne nomme ces pièces. Seul le diagnostic au garage peut le dire.

N'y touchez pas vous-même : un airbag peut se déclencher sans prévenir. La notice de la Renault Clio 5 interdit toute intervention sur les airbags, leur boîtier et leurs câbles, sauf par le personnel qualifié de la marque ({{cite:notice-renault-clio-5|p. 81}}).

### Siège enfant à l'avant : airbag ON ou OFF ?

**Dos à la route : airbag du passager sur OFF, toujours.** S'il est activé, il peut tuer l'enfant ou le blesser gravement ({{cite:notice-renault-clio-5|p. 107}} ; {{cite:notice-citroen-c3|p. 68}}).

Le voyant airbag est allumé aussi ? Alors pas de siège enfant à l'avant, même sur OFF ({{cite:notice-peugeot-208|p. 18}} ; {{cite:notice-seat-ibiza|p. 27}}).

Le siège enfant n'est plus là ? Remettez l'airbag sur ON pour protéger le passager ({{cite:notice-renault-clio-5|p. 107}} ; {{cite:notice-dacia-sandero-3|p. 85}}).

### Où est la commande de l'airbag passager ?

- **Citroën C3** : dans la boîte à gants. Contact coupé, tournez la clé sur ON ou OFF ({{cite:notice-citroen-c3|p. 68}}).
- **Renault Clio 5, Dacia Sandero 3** : voiture à l'arrêt, contact coupé, poussez et tournez le verrou ({{cite:notice-renault-clio-5|p. 106}} ; {{cite:notice-dacia-sandero-3|p. 84}}).

Pour une autre voiture, cherchez « désactivation de l'airbag passager » dans la notice. Certaines n'ont pas de commande : le siège dos à la route est alors interdit à l'avant ({{cite:notice-citroen-c3|p. 68}}).

### Voyant airbag orange ou rouge : est-ce différent ?

Non, la consigne est la même. Le règlement international accepte le jaune ou le rouge pour ce voyant ({{cite:reglement-onu-121|tableau, n° 22}}).

### Voyant airbag allumé : contrôle technique refusé ?

Oui. Un voyant qui signale une panne des airbags est une défaillance majeure, et il faut une [contre-visite](/contre-visite-controle-technique/) dans les deux mois ({{cite:arrete-1991-06-18-controle-technique|annexe I, points 7.1.5 et 7.1.6}} ; {{cite:arrete-1991-06-18-controle-technique|article 7}}). Faites réparer avant le rendez-vous.
