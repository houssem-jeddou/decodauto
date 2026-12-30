---
# Page « voyant préchauffage » de la vague A (étape 8, lot 5c), rédigée le 14/11/2026 et validée par Houssem le 14/11/2026.
# Passée de exemples/ à src/content par la pull request du lot 5c (règle de passage, travaux/etape-8/regle-de-passage.md).
# Format 3 le 30/12/2026 (demande de changement n° 51, travaux/etape-12/demande-changement-51.md) : mêmes title, H1, situations et
# verdicts ; textes, causes et consignes par voiture réécrits, jamais validés : à valider par Houssem avec le lot 1 des voyants.
id: voyant-prechauffage
title: "Voyant préchauffage allumé ou qui clignote : peut-on rouler ?"
h1: "Voyant de préchauffage (diesel) : normal au démarrage, défaut s'il clignote"
description: "Voyant de préchauffage au contact d'un diesel : attendez qu'il s'éteigne pour démarrer. S'il clignote, faites contrôler le moteur sans attendre."
libelle_court: Voyant de préchauffage
question_decision: Puis-je continuer à rouler avec le voyant de préchauffage allumé ou qui clignote ?
situations:
  - voyant: prechauffage
  - voyant_lie: prechauffage
    situation: "Le voyant de préchauffage (spirale) clignote : la gestion du moteur diesel est en défaut ; le moteur peut perdre de la puissance et consommer davantage."
    verdict: oui avec précautions
    urgence: immédiate
    action: "Faites contrôler le moteur sans attendre par un atelier. Si le voyant moteur s'allume aussi, c'est sa consigne, plus prudente, qui s'applique."
    citations:
      - source: notice-seat-ibiza
        emplacement: "p. 289, « Gestion du moteur et système d'épuration des gaz d'échappement », Témoins et Nota"
        extrait: "Clignote. Dysfonctionnement de la gestion du moteur diesel. Faites immédiatement contrôler le moteur par un atelier spécialisé. […] Tant que les voyants […] restent allumés, il est possible que le moteur présente un dysfonctionnement, que la consommation de carburant augmente et que le moteur perde de la puissance."
        verdict: oui avec précautions
        urgence: immédiate
  - voyant: moteur-orange-fixe
voyants:
  - prechauffage
  - moteur-orange-fixe
cout_probable:
  base_de_calcul: "Chaque cause est classée d'après la pièce la plus lourde qu'elle peut toucher (liste des pièces du site) : du préchauffage normal au démarrage, sans dépense, à la réparation de la commande électronique du moteur au garage."
  sources:
    - notice-dacia-sandero-3
    - notice-peugeot-208
    - notice-renault-clio-5
    - notice-seat-ibiza
sources:
  - notice-dacia-sandero-3
  - notice-peugeot-208
  - notice-renault-clio-5
  - notice-seat-ibiza
  - notice-citroen-c3
  - hella-bougies-prechauffage
  - hella-relais-prechauffage
element_unique: tableau
auteur: houssem-jeddou
date_publication: 2026-11-14
date_modification: 2026-12-30
date_revue: 2026-11-14
prochaine_revue: 2027-11-14
# Encadré de décision (question, lignes, coût probable et pièces des causes) validé par Houssem le 14/11/2026 (19 h 53),
# avec les faits du texte (paquet travaux/etape-8/paquet-lot-5c.md).
# Encadré revalidé par Houssem le 24/12/2026 à 8 h 10 : seule la ligne d'écart du voyant moteur change (Citroën ajoutée, Seat
#   alignée sur sa notice ; paquet travaux/etape-12/format-3/paquet-format-3.md, §7).
validation: 958dd269b8597e4585efbffd364c10ed88a7ae6c7328f6437fbb1adf8b6c4d52
causes:
  - cause: "Le moteur se réchauffe avant de démarrer"
    explication: "C'est normal sur un diesel. Il n'y a rien à faire, sinon attendre que le voyant s'éteigne."
    pieces:
      - fonctionnement-normal
    prix: rien à payer
  - cause: "D'abord : lire le code au garage"
    explication: "C'est la première étape quand le voyant clignote. Un diagnostic plus poussé peut coûter davantage : demandez le prix avant."
    pieces:
      - lecture-du-code
  - cause: "Bougies de préchauffage usées"
    explication: "Moteur froid, la voiture démarre mal, fume beaucoup ou ne tourne pas rond."
    pieces:
      - bougies-de-prechauffage
  - cause: "Relais de préchauffage"
    explication: "C'est lui qui commande les bougies et le voyant. En panne, il laisse le voyant éteint, ou allumé plus longtemps que d'habitude."
    pieces:
      - boitier-de-prechauffage
    prix: selon la voiture
  - cause: "Capteur, câblage ou calculateur du moteur"
    explication: "C'est ce que peut annoncer un voyant qui clignote. Seul le garage peut dire quelle pièce est en cause."
    pieces:
      - calculateur
      - capteur-ou-sonde
      - faisceau-et-connecteurs
    prix: selon la panne
format: 3
format3:
  cas:
    - place: haut
      ligne: 1
      titre: "Il s'allume au contact, puis s'éteint"
      consigne: "C'est normal : attendez qu'il s'éteigne avant de démarrer."
      suite: "Quelques secondes suffisent. Par grand froid, comptez jusqu'à 30 secondes."
    - place: haut
      ligne: 2
      lampes:
        - pictogramme: prechauffage
          couleur: orange
          clignote: true
      titre: "Il clignote"
      consigne: "Faites contrôler le moteur sans attendre par un atelier."
      suite: "D'ici là, roulez prudemment : le moteur peut perdre de la puissance. Le voyant moteur s'allume aussi ? Suivez la consigne d'après, plus prudente."
      lien:
        vers: "Peut-on rouler avec le voyant de préchauffage allumé ?"
        libelle: "Voir pour ma voiture"
    - place: haut
      ligne: 3
      lampes:
        - voyant: prechauffage
        - voyant: moteur-orange-fixe
      titre: "Voyant de préchauffage et voyant moteur ensemble"
      consigne: "Arrêtez-vous dès que c'est sans danger. La suite dépend de votre voiture."
      suite: "Ne repartez que si votre notice le permet, prudemment et droit au garage ; sinon, appelez un garage ou l'assistance. Les cinq notices lues ici le permettent."
  voitures:
    titre: "Peut-on rouler avec le voyant de préchauffage allumé ?"
    introduction: "Éteint après quelques secondes : oui, tout va bien. S'il clignote : seulement pour rejoindre un atelier. Touchez votre voiture, si c'est un diesel."
    liste:
      - id: peugeot
        notice: notice-peugeot-208
        marque: Peugeot
        modele: "208"
        releve: pages 13, 14 et 15
        consignes:
          - ligne: 1
            libelle: "S'éteint"
            texte: "Attendez qu'il s'éteigne avant de démarrer. Par grand froid, cela peut prendre une trentaine de secondes."
          - ligne: 2
            libelle: "Clignote"
          - ligne: 3
            libelle: "Avec le voyant moteur"
            texte: "Allez rapidement dans le réseau Peugeot ou un atelier qualifié."
      - id: citroen
        notice: notice-citroen-c3
        marque: Citroën
        modele: C3
        releve: pages 9, 11 et 13
        consignes:
          - ligne: 1
            libelle: "S'éteint"
            texte: "Attendez qu'il s'éteigne avant de démarrer. Par grand froid, cela peut prendre une trentaine de secondes."
          - ligne: 2
            libelle: "Clignote"
          - ligne: 3
            libelle: "Avec le voyant moteur"
            texte: "Allez rapidement dans le réseau Citroën ou un atelier qualifié."
      - id: renault
        notice: notice-renault-clio-5
        marque: Renault
        modele: Clio 5
        releve: page 139
        consignes:
          - ligne: 1
            libelle: "S'éteint"
            texte: "Il doit s'allumer quand vous mettez le contact. Attendez qu'il s'éteigne : le moteur est prêt à démarrer."
          - ligne: 2
            libelle: "Clignote"
          - ligne: 3
            libelle: "Avec le voyant moteur"
            texte: "Consultez au plus tôt un représentant de la marque."
      - id: dacia
        notice: notice-dacia-sandero-3
        marque: Dacia
        modele: Sandero 3
        releve: page 113
        consignes:
          - ligne: 1
            libelle: "S'éteint"
            texte: "Il doit s'allumer quand vous mettez le contact. Attendez qu'il s'éteigne : le moteur est prêt à démarrer."
          - ligne: 2
            libelle: "Clignote"
          - ligne: 3
            libelle: "Avec le voyant moteur"
            texte: "Consultez au plus tôt un représentant de la marque."
      - id: seat
        notice: notice-seat-ibiza
        marque: Seat
        modele: Ibiza
        releve: pages 288 et 289
        consignes:
          - ligne: 1
            libelle: "S'éteint"
            texte: "Démarrez dès qu'il s'éteint."
          - ligne: 2
            libelle: "Clignote"
            texte: "La gestion du moteur est en défaut. Faites immédiatement contrôler le moteur par un atelier spécialisé."
          - ligne: 3
            libelle: "Avec le voyant moteur"
            texte: "Levez le pied et roulez prudemment jusqu'à l'atelier spécialisé le plus proche."
    autre:
      introduction: "Une 308, une 3008, une C4, une DS3, une Clio 4, une Mégane, une 208 plus ancienne : leur notice n'est pas encore relevée ici. Voici la consigne la plus prudente."
      consignes:
        - ligne: 1
          libelle: "S'éteint"
          texte: "C'est normal : attendez qu'il s'éteigne avant de démarrer."
        - ligne: 2
          libelle: "Clignote"
          texte: "Faites contrôler le moteur sans attendre par un atelier. Le voyant moteur s'allume aussi ? Suivez sa consigne, plus prudente."
        - ligne: 3
          libelle: "Avec le voyant moteur"
          texte: "Arrêtez-vous dès que c'est sans danger. Ne repartez que si votre notice le permet, prudemment et droit au garage ; sinon, appelez un garage ou l'assistance."
      fin: "Le voyant s'allume en roulant et vous n'avez pas la notice ? Par prudence, faites contrôler la voiture sans attendre."
  note_prix: "Montants relevés en décembre 2026 chez deux éditeurs au moins, pièce et main-d'œuvre comprises. « Selon la voiture » et « selon la panne » : demandez un devis avant d'accepter."
  sommaire:
    - vers: "Peut-on rouler avec le voyant de préchauffage allumé ?"
      libelle: "Peut-on rouler ?"
    - vers: "Ce que le voyant veut dire"
      libelle: "Ce que le voyant veut dire"
    - vers: "Les pannes possibles, et ce qu'elles coûtent"
      libelle: "Les pannes et leur prix"
    - vers: "À dire au garage"
      libelle: "À dire au garage"
    - vers: "Vous vous demandez aussi"
      libelle: "Il clignote, il reste allumé"
  ensuite:
    voyant-moteur: "Voyant moteur allumé : que faire"
    voiture-ne-demarre-pas: "La voiture ne démarre pas : trouver pourquoi"
    perte-de-puissance: "La voiture n'avance plus : perte de puissance"
illustration:
  fichier: voyant-prechauffage-tableau-de-bord
  alt: "Le voyant de préchauffage, en forme de spirale, allumé en orange au tableau de bord"
  legende: "Une spirale, comme un ressort couché. Elle s’allume quand vous mettez le contact, puis s’éteint."
---

## Ce que le voyant veut dire

Un diesel froid a besoin de chaleur pour démarrer. Des bougies de préchauffage la lui donnent quand vous mettez le contact ({{cite:hella-bougies-prechauffage|p. 1}}). Le voyant, une spirale orange, vous demande d'attendre qu'elles aient fini ({{cite:notice-renault-clio-5|p. 139}} ; {{cite:notice-dacia-sandero-3|p. 113}}).

Il s'éteint ? Démarrez, tout va bien.

**S'il clignote, c'est autre chose** : la gestion du moteur est en défaut. Des cinq notices lues, seule celle de la Seat Ibiza décrit ce cas ({{cite:notice-seat-ibiza|p. 289}}).

## Les pannes possibles, et ce qu'elles coûtent

{{pannes}}

## À dire au garage

- Quand le voyant s'allume : au contact ou en roulant, fixe ou en clignotant.
- Si la voiture démarre mal à froid, et depuis quand.
- Une fumée au démarrage, ou un moteur qui tremble.
- Les autres voyants allumés, surtout le voyant moteur.

## Vous vous demandez aussi

### Voyant de préchauffage qui clignote et perte de puissance

Les deux peuvent aller ensemble. Tant que ce voyant reste allumé, le moteur peut avoir un défaut, consommer davantage et manquer de force ({{cite:notice-seat-ibiza|p. 289}}). Allez sans attendre dans un atelier, en roulant prudemment.

Une Audi ou une Volkswagen ? Leur notice n'est pas encore lue ici. Par prudence, suivez la même consigne.

La voiture n'avance vraiment plus ? Voici [quoi faire en cas de perte de puissance](/perte-de-puissance-voiture/).

### Le voyant reste allumé après le démarrage

Aucune des cinq notices lues ne donne de consigne pour ce cas. Le relais de préchauffage est peut-être en panne : il peut laisser le voyant allumé plus longtemps que d'habitude ({{cite:hella-relais-prechauffage|p. 1}}).

Par prudence, faites comme s'il clignotait : montrez la voiture à un atelier sans attendre.

### Bougie de préchauffage usée : quels signes ?

Par temps froid, le moteur démarre mal, ou pas du tout. Une fois lancé, il fume beaucoup et ne tourne pas rond ({{cite:hella-bougies-prechauffage|p. 1}}). Le garage le vérifie en mesurant le courant qui arrive aux bougies ({{cite:hella-bougies-prechauffage|p. 2}}).

### Quand démarrer, et que faire si le moteur ne part pas ?

Démarrez dès que le voyant s'éteint. Sur une Peugeot 208 ou une Citroën C3, gardez le pied sur l'embrayage, ou sur le frein avec une boîte automatique, et recommencez si le moteur ne part pas ({{cite:notice-peugeot-208|p. 14}} ; {{cite:notice-citroen-c3|p. 13}}).

Il refuse toujours ? Cherchez la cause : [la voiture ne démarre pas](/voiture-ne-demarre-pas/).

### Le voyant de préchauffage ne s'allume plus

Sur une Renault Clio 5 ou une Dacia Sandero 3, il doit s'allumer quand vous mettez le contact ({{cite:notice-renault-clio-5|p. 139}} ; {{cite:notice-dacia-sandero-3|p. 113}}). Sur une Peugeot 208 ou une Citroën C3, il ne s'allume que si le froid le demande ({{cite:notice-peugeot-208|p. 14}} ; {{cite:notice-citroen-c3|p. 13}}).

Il ne s'allume plus et la voiture démarre mal ? Parlez au garage du relais de préchauffage ({{cite:hella-relais-prechauffage|p. 1}}).

### Un voyant orange qui clignote : lequel ?

Celui du préchauffage est une spirale, comme un ressort couché. Plusieurs voyants orange peuvent clignoter, avec des consignes différentes : trouvez le bon dessin dans [la liste des voyants](/voyants/).
