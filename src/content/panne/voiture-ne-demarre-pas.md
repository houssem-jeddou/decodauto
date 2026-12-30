---
# Page « voiture ne démarre pas » (modèle panne, arbre de décision) de la vague B, rédigée pour la porte 10 le 15 et le 16/11/2026, sources relues à l'écran
# (travaux/etape-10/textes/), validée par Houssem le 16/11/2026 à 19 h 26 (« Je valide les exemples de la porte 10 »,
# journal, PR n° 72) dans la version de preparation/etape-10 à b9b0835. Empreinte posée par la pull request du lot B1,
# sur la base du lot F2 fusionnée. Passée de exemples/ à src/content par cette pull request (règle de passage).
# Format 3 le 30/12/2026 (demande de changement n° 51, lot 2) : mêmes title et H1 ; situations, questions, tableaux, pannes et textes
#   récrits, jamais validés : à valider par Houssem avec le lot 2.
id: voiture-ne-demarre-pas
title: "Voiture ne démarre pas : que faire, cas par cas"
h1: "Ma voiture ne démarre pas : que vérifier, et quand faire appel à un garage ?"
description: "Voiture qui ne démarre pas : voyants faibles, démarreur qui tourne pour rien, panne sèche, clé non reconnue. Six questions pour trouver la panne."
libelle_court: Voiture qui ne démarre pas
question_decision: "Ma voiture ne démarre pas : que faire, et puis-je repartir ensuite ?"
situations:
  - situation: "Les voyants du tableau de bord faiblissent ou ne s'allument pas, et le démarreur ne tourne pas"
    verdict: oui avec précautions
    urgence: sous quelques jours
    action: "Resserrez ou nettoyez les cosses de la batterie, puis démarrez avec une autre batterie (câbles ou booster) en suivant la notice de votre voiture. Sinon, faites contrôler la batterie et le circuit électrique par un garage, qui remplacera la batterie si nécessaire."
    citations:
      - source: notice-renault-clio-5
        emplacement: "p. 384, « Anomalies de fonctionnement », « Vous actionnez le démarreur » : témoins qui faiblissent ou ne s'allument pas, démarreur qui ne tourne pas"
        extrait: "Cosses de batterie mal serrées, débranchées ou oxydées. Resserrez-les, rebranchez-les ou nettoyez-les si elles sont oxydées. Batterie déchargée ou hors d'usage. Branchez une autre batterie sur la batterie défaillante. […] ou remplacez la batterie si nécessaire. […] Circuit défectueux. Consultez un Représentant de la marque."
        verdict: oui avec précautions
        urgence: sous quelques jours
      - source: notice-dacia-sandero-3
        emplacement: "p. 347, « Anomalies de fonctionnement », « Vous actionnez le démarreur » : témoins qui faiblissent ou ne s'allument pas, démarreur qui ne tourne pas"
        extrait: "Cosses de batterie mal serrées, débranchées ou oxydées. Resserrez-les, rebranchez-les ou nettoyez-les si elles sont oxydées. Batterie déchargée ou hors d'usage. Branchez une autre batterie sur la batterie défaillante […] ou remplacez la batterie si nécessaire. […] Circuit défectueux. Consultez un Représentant de la marque."
        verdict: oui avec précautions
        urgence: sous quelques jours
      - source: notice-seat-ibiza
        emplacement: "p. 303, « Charger ou changer la batterie »"
        extrait: "Si des problèmes de démarrage subsistent en raison de la charge insuffisante de la batterie, ils peuvent indiquer que la batterie du véhicule est défectueuse. Dans ce cas, nous vous conseillons de faire contrôler, recharger ou remplacer la batterie du véhicule par un Service Technique."
        verdict: oui avec précautions
        urgence: sous quelques jours
      - source: notice-toyota-yaris
        emplacement: "p. 319, 7.2.8 « Si le moteur ne démarre pas »"
        extrait: "Le moteur du système de démarrage ne tourne pas, les éclairages intérieurs et les phares ne s'allument pas, ou l'avertisseur sonore ne retentit pas. […] Contactez un concessionnaire ou un réparateur Toyota agréé, ou tout autre réparateur qualifié si vous ne pouvez pas résoudre le problème ou si vous ne connaissez pas les procédures de réparation."
        verdict: oui avec précautions
        urgence: sous quelques jours
  - situation: "Le moteur a démarré grâce à une autre batterie (câbles ou booster)"
    verdict: oui avec précautions
    urgence: immédiate
    action: "Avant de rouler, laissez tourner le moteur, voiture à l'arrêt, au moins 30 minutes pour recharger la batterie. Faites ensuite vérifier la voiture et la batterie dès que possible par un garage, qui remplacera la batterie si nécessaire."
    citations:
      - source: notice-peugeot-208
        emplacement: "p. 188, démarrage à partir d'une autre batterie"
        extrait: "Laisser tourner le moteur, à l'arrêt, au minimum 30 minutes afin de permettre à la batterie d'atteindre un niveau de charge suffisant. Rouler immédiatement sans avoir atteint un niveau de charge suffisant peut altérer certaines fonctionnalités du véhicule."
        verdict: oui avec précautions
        urgence: immédiate
      - source: notice-citroen-c3
        emplacement: "p. 137, démarrage à partir d'une autre batterie"
        extrait: "Laisser tourner le moteur, à l'arrêt, au minimum 30 minutes afin de permettre à la batterie d'atteindre un niveau de charge suffisant. Rouler immédiatement sans avoir atteint un niveau de charge suffisant peut altérer certaines fonctionnalités du véhicule."
        verdict: oui avec précautions
        urgence: immédiate
      - source: notice-toyota-yaris
        emplacement: "p. 320, 7.2.10 « Si la batterie du véhicule est déchargée »"
        extrait: "Une fois que le moteur démarre, faites vérifier le véhicule dès que possible par un concessionnaire ou réparateur Toyota agréé, ou par tout autre réparateur qualifié."
        verdict: oui avec précautions
        urgence: immédiate
  - voyant: prechauffage
  - situation: "Le démarreur tourne, mais le moteur ne démarre pas après quelques essais"
    verdict: non, arrêt dès que possible
    urgence: immédiate
    action: "N'insistez pas : coupez le contact entre deux essais et attendez quelques instants. Après quelques essais, faites appel à un garage ou à l'assistance."
    citations:
      - source: notice-peugeot-208
        emplacement: "p. 93, « Démarrage / Arrêt du moteur avec la clé »"
        extrait: "Si après quelques tentatives le moteur ne démarre pas, ne pas insister - Risque d'endommagement du démarreur et du moteur ! Faire appel au réseau PEUGEOT ou à un atelier qualifié."
        verdict: non, arrêt dès que possible
        urgence: immédiate
      - source: notice-renault-clio-5
        emplacement: "p. 188, « Particularités des versions essence », « Problème de démarrage »"
        extrait: "Pour éviter d'endommager le pot catalytique, le démarreur ou bien, de provoquer une usure prématurée de la batterie, n'insistez pas dans la tentative de démarrage […] sans avoir identifié et traité la cause de la défaillance. Dans le cas contraire, ne tentez plus de démarrer le moteur et faites appel à un Représentant de la marque."
        verdict: non, arrêt dès que possible
        urgence: immédiate
      - source: notice-dacia-sandero-3
        emplacement: "p. 162, « Particularités des versions essence », « Problème de démarrage »"
        extrait: "Pour éviter d'endommager le pot catalytique, le démarreur ou bien, de provoquer une usure prématurée de la batterie, n'insistez pas dans la tentative de démarrage […] sans avoir identifié et traité la cause de la défaillance. Dans le cas contraire, ne tentez plus de démarrer le moteur et faites appel à un Représentant de la marque."
        verdict: non, arrêt dès que possible
        urgence: immédiate
      - source: notice-renault-clio-5
        emplacement: "p. 161, « Réservoir carburant », « Panne de carburant version Diesel »"
        extrait: "si le moteur ne démarre toujours pas après plusieurs tentatives, faites appel à un Représentant de la marque."
        verdict: non, arrêt dès que possible
        urgence: immédiate
  - situation: "Diesel tombé en panne sèche"
    verdict: oui avec précautions
    urgence: immédiate
    action: "Mettez au moins 5 litres de gazole, puis suivez la procédure de votre notice avant de démarrer : réamorçage du circuit, attente de quelques minutes contact mis, ou lancement plus long selon la voiture. Si le moteur ne démarre toujours pas après plusieurs essais, voyez la ligne précédente."
    citations:
      - source: notice-peugeot-208
        emplacement: "p. 175, « Panne de carburant (Diesel) »"
        extrait: "Avant de commencer le réamorçage, il est impératif de mettre au moins 5 litres de gazole dans le réservoir de carburant."
        verdict: oui avec précautions
        urgence: immédiate
      - source: notice-citroen-c3
        emplacement: "p. 120, « Panne de carburant (Diesel) »"
        extrait: "Avant de commencer le réamorçage, il est impératif de mettre au moins 5 litres de gazole dans le réservoir de carburant."
        verdict: oui avec précautions
        urgence: immédiate
      - source: notice-dacia-sandero-3
        emplacement: "p. 160, « Particularités des versions Diesel », « Panne de carburant »"
        extrait: "Après remplissage effectué à la suite de l'épuisement complet du carburant, il est nécessaire de réamorcer le circuit à carburant […] avant de redémarrer le moteur."
        verdict: oui avec précautions
        urgence: immédiate
      - source: notice-renault-clio-5
        emplacement: "p. 161, « Réservoir carburant », « Panne de carburant version Diesel »"
        extrait: "Mettez la clé de contact en position « Marche » M […] et attendez quelques minutes avant de démarrer pour permettre le réamorçage du circuit de carburant ; – tournez la clé en position D. Si le moteur ne démarre pas, répétez la procédure […]"
        verdict: oui avec précautions
        urgence: immédiate
  - voyant: batterie-rouge
voyants:
  - prechauffage
  - batterie-rouge
element_unique: arbre-de-decision
format: 3
format3:
  cas:
    - place: haut
      ligne: 1
      dessin: cle
      titre: "Voyants faibles ou éteints, démarreur muet"
      consigne: "Resserrez les cosses, puis démarrez avec une autre batterie."
      suite: "Contact coupé et yeux protégés, nettoyez-les si elles sont oxydées. Câbles ou booster : suivez votre notice, et n'en branchez pas si la batterie a pu geler, elle peut exploser. Rien n'y fait ? Faites contrôler la batterie et le circuit électrique par un garage."
      lien:
        vers: "Voyants faibles ou éteints : pensez à la batterie"
        libelle: Comment faire
    - place: haut
      ligne: 4
      dessin: moteur
      titre: "Le démarreur tourne, le moteur ne part pas"
      consigne: "Après quelques essais, arrêtez-vous : vous pourriez abîmer le démarreur et le moteur."
      suite: "Entre deux essais, coupez le contact et attendez quelques instants. Toujours rien ? Appelez un garage ou l'assistance."
      lien:
        vers: "Le démarreur tourne, mais le moteur ne part pas"
        libelle: Quoi vérifier
    - place: haut
      ligne: 3
      titre: "Diesel : le voyant de préchauffage est allumé"
      consigne: "C'est normal : attendez qu'il s'éteigne avant de démarrer."
      suite: "Quelques secondes suffisent. Par grand froid, comptez jusqu'à 30 secondes."
    - place: haut
      ligne: 6
      titre: "Elle a démarré, mais le voyant batterie reste allumé"
      consigne: "Arrêtez-vous dès que c'est sans danger et coupez le contact."
      suite: "La batterie ne se recharge plus. Ne repartez que si votre notice le permet : éteignez alors tout ce qui n'est pas indispensable et allez droit à l'atelier le plus proche. Sinon, appelez un garage ou l'assistance."
      lien:
        page: voyant-batterie
        libelle: Choisir ma voiture
    - place: question
      ligne: 2
      titre: "Vous avez démarré avec des câbles"
      consigne: "Laissez tourner le moteur au moins 30 minutes avant de rouler."
      suite: "Restez à l'arrêt, hors d'un endroit fermé. Faites ensuite vérifier la voiture et la batterie dès que possible par un garage. Même consigne avec un booster."
    - place: question
      ligne: 5
      titre: "Un diesel tombé en panne sèche"
      consigne: "Mettez au moins 5 litres de gazole, et ne démarrez pas tout de suite."
      suite: "Suivez d'abord la procédure de votre notice, pour chasser l'air du circuit. Toujours rien après plusieurs essais ? N'insistez pas : appelez un garage ou l'assistance."
  note_prix: "Montants relevés en décembre 2026 chez deux éditeurs au moins. Pour la recharge, c'est le prix d'un chargeur ; pour le remplacement, celui de la batterie et de la pose. « Selon la panne » : demandez un devis."
  sommaire:
    - vers: Six questions pour trouver la panne
      libelle: Six questions pour trouver
    - vers: "Voyants faibles ou éteints : pensez à la batterie"
      libelle: La batterie est à plat
    - vers: "Le démarreur tourne, mais le moteur ne part pas"
      libelle: Le démarreur tourne pour rien
    - vers: "Clé non reconnue : le démarrage de secours"
      libelle: La clé n'est pas reconnue
    - vers: "Les pannes possibles, et ce qu'elles coûtent"
      libelle: Les pannes et leur prix
    - vers: Vous vous demandez aussi
      libelle: Volant bloqué, batterie neuve
  ensuite:
    batterie-voiture: "Batterie faible : comment le savoir"
    batterie-changer: "Changer la batterie, étape par étape"
    code-p0087: "Code P0087 : le carburant manque de pression"
illustration:
  fichier: batterie-cosses
  alt: "Une batterie de 12 volts et ses deux cosses, négative et positive, entourées : c'est là qu'il faut regarder"
  legende: "Regardez d'abord ces deux pinces, les cosses : elles doivent être propres et bien serrées."
symptome: "Le moteur ne démarre pas quand vous tournez la clé ou appuyez sur le bouton de démarrage."
carburant: essence et diesel
contexte:
  - au démarrage
  - par grand froid
  - après une longue immobilisation
cout_probable:
  base_de_calcul: "Chaque cause est classée d'après la pièce la plus lourde qu'elle peut toucher (liste des pièces du site). Les causes viennent des notices lues : leur tableau des anomalies, leurs rubriques sur la batterie, le démarrage et le carburant."
  sources:
    - notice-renault-clio-5
    - notice-dacia-sandero-3
    - notice-peugeot-208
    - notice-seat-ibiza
    - notice-toyota-yaris
sources:
  - notice-peugeot-208
  - notice-citroen-c3
  - notice-renault-clio-5
  - notice-seat-ibiza
  - notice-dacia-sandero-3
  - notice-toyota-yaris
auteur: houssem-jeddou
date_publication: 2026-11-15
date_modification: 2026-11-21
date_revue: 2026-11-16
prochaine_revue: 2027-11-16
validation: 23847e5321ab708e7826a64af70ed68deead02f6671676b646f13e5e426e2318
causes:
  - cause: Batterie à plat
    explication: "Les voyants faiblissent et le démarreur ne tourne pas, ou tourne lentement. Rechargez-la."
    pieces:
      - recharge-batterie
  - cause: Batterie en fin de vie
    explication: "La voiture démarre mal même après une recharge. Faites contrôler la batterie avant d'en acheter une."
    pieces:
      - batterie
  - cause: Cosses desserrées ou oxydées
    explication: "Le courant passe mal et le démarreur ne tourne pas. Resserrez-les, ou nettoyez-les."
    pieces:
      - cosses-de-batterie
    prix: gratuit ou presque
  - cause: Batterie qui ne se recharge plus en roulant
    explication: "Le voyant batterie s'allume, moteur en marche. La courroie de l'alternateur peut être détendue ou cassée."
    pieces:
      - courroie-d-alternateur
      - alternateur
    prix: selon la panne
  - cause: Plus assez de carburant
    explication: "Faites le plein. Sur un diesel tombé en panne sèche, il faut aussi chasser l'air du circuit."
    pieces:
      - carburant-et-reamorcage
    prix: le plein
  - cause: Clé non reconnue
    explication: "Sa pile est usée, ou la clé est trop loin. Un démarrage de secours existe."
    pieces:
      - pile-de-cle
    prix: gratuit ou presque
  - cause: Un geste oublié
    explication: "Pied sur le frein ou l'embrayage, levier sur P ou N avec une boîte automatique, volant débloqué : un message le dit sur certaines voitures."
    pieces:
      - fonctionnement-normal
    prix: rien à payer
  - cause: Un défaut du circuit électrique
    explication: "Les voyants faiblissent ou restent éteints, alors que la batterie et ses cosses sont bonnes."
    pieces:
      - faisceau-et-connecteurs
    prix: selon la panne
---

## Six questions pour trouver la panne

{{arbre}}

1. Vous mettez le contact : les voyants s'allument-ils normalement ?
   - Non, ou ils faiblissent : resserrez les cosses si votre notice le permet, puis démarrez avec une autre batterie, sauf si la vôtre a pu geler. Une fois le moteur lancé, passez à la question 6. {{verdict:ligne-1}}
   - Oui : passez à la question 2.
2. Un message s'affiche-t-il ?
   - Oui : faites ce qu'il demande, comme appuyer sur le frein ou l'embrayage, mettre le levier sur P ou tourner le volant. Pour une clé non détectée, voyez le démarrage de secours, plus bas.
   - Non : passez à la question 3.
3. Diesel : le voyant de préchauffage est-il encore allumé ?
   - Oui : attendez qu'il s'éteigne avant de démarrer. Le moteur ne part toujours pas ? Passez à la question 4. {{verdict:prechauffage}}
   - Non, ou c'est une essence : passez à la question 4.
4. Le démarreur tourne-t-il ?
   - Oui, mais le moteur ne part pas : passez à la question 5.
   - Non, alors que les voyants sont normaux et qu'aucun message ne s'affiche : aucune notice lue ne donne de consigne pour ce cas. Demandez l'avis d'un professionnel.
5. Le réservoir est-il vide ?
   - Oui, sur un diesel : mettez au moins 5 litres de gazole, puis suivez la procédure de votre notice. {{verdict:ligne-5}}
   - Oui, sur une essence : faites le plein, puis redémarrez.
   - Non : après quelques essais, n'insistez pas. {{verdict:ligne-4}}
6. Le moteur tourne : le voyant batterie est-il allumé ?
   - Oui : la batterie ne se recharge plus. {{verdict:batterie-rouge}}
   - Non : si vous avez démarré avec des câbles, laissez tourner le moteur avant de rouler, puis faites vérifier la voiture. {{verdict:ligne-2}}

## Voyants faibles ou éteints : pensez à la batterie

Un tableau de bord éteint ou très faible, c'est une batterie à plat ou en fin de vie, ou des cosses desserrées, débranchées ou oxydées. Un circuit électrique en panne donne les mêmes signes ({{cite:notice-renault-clio-5|p. 384}} ; {{cite:notice-dacia-sandero-3|p. 347}}).

Le démarreur tourne lentement et les phares sont faibles ? Regardez aussi la batterie et ses cosses ({{cite:notice-toyota-yaris|p. 319}}).

**Avant de toucher aux cosses**, coupez le contact, protégez-vous les yeux et le visage, et restez loin de toute flamme : une batterie peut exploser ({{cite:notice-peugeot-208|p. 187}} ; {{cite:notice-renault-clio-5|p. 339}}).

Vous ne savez pas faire ? Laissez faire un garage. C'est aussi ce que demande la notice de la Seat Ibiza, et le plus prudent sur une Renault Clio 5 ou une Dacia Sandero 3 ({{cite:notice-seat-ibiza|p. 301}} ; {{cite:notice-renault-clio-5|p. 341}} ; {{cite:notice-dacia-sandero-3|p. 302}}).

Pour démarrer avec des câbles, suivez votre notice : ils ne se branchent pas partout au même endroit. Sur une Peugeot 208, le câble noir va sur un point de masse, à l'écart de la batterie ({{cite:notice-peugeot-208|p. 187-188}}). Sur une Renault Clio 5, les câbles vont sur un bornier du compartiment moteur ({{cite:notice-renault-clio-5|p. 363-364}}).

Les étapes, une par une, sont sur la page [recharger la batterie](/batterie-voiture/recharger/).

{{cas:2}}

### Ce qu'il ne faut pas faire

- Brancher des câbles sur une batterie gelée : elle peut exploser ({{cite:notice-seat-ibiza|p. 57}}).
- Démarrer en branchant un chargeur, ou avec un booster de 24 volts ou plus ({{cite:notice-peugeot-208|p. 187}} ; {{cite:notice-citroen-c3|p. 137}}).
- Laisser tourner le moteur dans un endroit fermé : ses gaz intoxiquent ({{cite:notice-seat-ibiza|p. 213}}).
- Utiliser une bombe d'aide au démarrage : elle peut exploser ou emballer le moteur ({{cite:notice-seat-ibiza|p. 213}}).

## Le démarreur tourne, mais le moteur ne part pas

Pensez à trois choses ({{cite:notice-toyota-yaris|p. 318}}) :

- **Le carburant.** Il n'en reste presque plus ? Faites le plein.
- **Un moteur noyé.** Il a reçu trop de carburant. Redémarrez en suivant la procédure de votre notice.
- **L'antidémarrage.** Il bloque le moteur quand il ne reconnaît pas la clé. Un message peut s'afficher ({{cite:notice-peugeot-208|p. 92}}).

Sur une Seat Ibiza, attendez une minute environ entre deux essais ({{cite:notice-seat-ibiza|p. 212}}). Sur une essence, insister peut aussi abîmer le pot catalytique et user la batterie ({{cite:notice-renault-clio-5|p. 188}} ; {{cite:notice-dacia-sandero-3|p. 162}}).

### Diesel : le moteur se lance, mais ne démarre pas

Laissez d'abord le voyant de préchauffage s'éteindre. Par temps froid, il reste allumé plus longtemps ({{cite:notice-peugeot-208|p. 93}}).

Il clignote, ou reste allumé moteur en marche ? La réponse est sur la page [voyant de préchauffage](/voyants/prechauffage/).

{{cas:5}}

| Votre diesel | Comment redémarrer, une fois le gazole versé |
|---|---|
| Peugeot 208 (2e génération), moteur 1.5 BlueHDi | Mettez le contact sans démarrer. Attendez une minute environ, coupez, puis démarrez |
| Citroën C3 (3e génération), moteur 1.5 BlueHDi | Mettez le contact sans démarrer. Attendez une minute environ, coupez, puis démarrez |
| Renault Clio 5 (phase 2) | Mettez le contact, attendez quelques minutes, puis démarrez. Recommencez si besoin |
| Dacia Sandero 3 (depuis octobre 2025) | Réamorcez le circuit avant de démarrer : sa notice le demande |
| Seat Ibiza (5e génération) | Démarrez : le lancement peut durer une minute environ |

Un autre moteur ? La marche à suivre change : ouvrez votre notice à la page « Panne de carburant » ({{cite:notice-peugeot-208|p. 175}} ; {{cite:notice-citroen-c3|p. 120}} ; {{cite:notice-renault-clio-5|p. 161}} ; {{cite:notice-dacia-sandero-3|p. 160}} ; {{cite:notice-seat-ibiza|p. 212-213}}).

## Clé non reconnue : le démarrage de secours

Quand la pile est usée, la voiture ne détecte plus la clé. Un bouton de démarrage ? Vous pouvez quand même partir :

| Votre voiture | Où poser la clé |
|---|---|
| Peugeot 208 (2e génération) | Contre le lecteur de secours, sur la colonne de direction. Gardez-la là et appuyez sur START/STOP |
| Renault Clio 5 (phase 2) | Sur la zone que montre le message, pied sur le frein ou l'embrayage. Appuyez ensuite sur le bouton |
| Seat Ibiza (5e génération) | Appuyez sur le bouton, puis tenez aussitôt la clé à droite de la colonne de direction, près du logo Kessy |

Changez ensuite la pile ({{cite:notice-peugeot-208|p. 95}} ; {{cite:notice-renault-clio-5|p. 175}} ; {{cite:notice-seat-ibiza|p. 215}}).

## Les pannes possibles, et ce qu'elles coûtent

{{pannes}}

## Vous vous demandez aussi

### La radio fonctionne, mais la voiture ne démarre pas

Regardez les phares et essayez le klaxon. S'ils sont faibles ou muets, la batterie est peut-être à plat, ou ses cosses desserrées ou oxydées ({{cite:notice-toyota-yaris|p. 319}}).

S'ils sont normaux, reprenez les questions à partir de la deuxième.

### Elle a du mal à démarrer, ou pas du premier coup

Coupez le contact et attendez quelques instants avant de recommencer ({{cite:notice-peugeot-208|p. 93}}). Si cela revient, faites contrôler la batterie : elle est peut-être en fin de vie ({{cite:notice-seat-ibiza|p. 303}}).

### Elle ne démarre pas malgré une batterie neuve

La batterie neuve se vide peut-être à son tour, parce qu'elle ne se recharge pas en roulant. Des cosses sales ou une courroie d'alternateur détendue ou cassée suffisent ({{cite:notice-peugeot-208|p. 13}}). Le [voyant batterie](/voyants/batterie/) s'allume alors, moteur en marche.

### Le volant est bloqué, la clé ne tourne pas

C'est l'antivol. Tournez le volant en même temps que la clé, ou en appuyant sur le bouton de démarrage. Il faut parfois forcer un peu ({{cite:notice-peugeot-208|p. 92 et p. 94}} ; {{cite:notice-renault-clio-5|p. 384}}).

### Avec une boîte automatique, où mettre le levier ?

Sur P ou N : c'est ce que demandent les notices de la Peugeot 208 et de la Seat Ibiza. Par grand froid, sous -10 °C, la Seat Ibiza ne démarre que sur P ({{cite:notice-peugeot-208|p. 92}} ; {{cite:notice-seat-ibiza|p. 222}}).

### Peut-on la pousser pour la démarrer ?

Mieux vaut éviter. Cela ne marche pas sur une Toyota Yaris, et la notice de la Peugeot 208 l'interdit avec une boîte automatique ({{cite:notice-toyota-yaris|p. 320}} ; {{cite:notice-peugeot-208|p. 188}}). Ne poussez jamais une voiture dont le volant est bloqué ({{cite:notice-renault-clio-5|p. 384}} ; {{cite:notice-dacia-sandero-3|p. 347}}).

La remorquer pour la lancer ? La notice de la Seat Ibiza le déconseille, et l'interdit avec une boîte automatique ou une batterie à plat ({{cite:notice-seat-ibiza|p. 57-58}}).

### Un message parle d'AdBlue

Sur un diesel, le moteur ne redémarre plus quand le compteur d'AdBlue arrive à zéro kilomètre ({{cite:notice-peugeot-208|p. 15-16}} ; {{cite:notice-renault-clio-5|p. 166-167}}). Quelle quantité verser, et que faire si c'est une panne : tout est sur la page [voyant AdBlue](/voyants/adblue/).

### Le démarreur claque, ou fait un drôle de bruit

Les notices lues ne décrivent pas ces bruits. N'insistez pas, et racontez au garage ce que vous entendez : un seul claquement, plusieurs à la suite, un grincement.
