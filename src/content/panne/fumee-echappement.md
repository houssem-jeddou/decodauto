---
# Page de la vague B, étape 10, lot B4 (rédaction ouverte par la validation de la porte 10 le 16/11/2026, 19 h 26).
# Validée par Houssem le 17/11/2026 à 7 h 39 (« Je valide tout ! Fais le necessaire », sur la ligne de validation de
# travaux/etape-10/paquet-lot-b4-fin.md) ; empreinte posée et passage de exemples/ à src/content par la pull request
# du lot B4 (règle de passage).
# - Extraits relus mot pour mot le 16/11/2026 : travaux/etape-10/textes/autres-pannes-verification.md (Renault p. 186
#   et 386, Dacia p. 160 et 348-349, Peugeot p. 168, Citroën p. 115, Seat p. 213 et 290). Ligne 4 au même niveau que la
#   ligne 2 de « moteur qui surchauffe », sans la phrase sur le capot (Seat p. 290, citée dans le texte). Contrôle
#   technique : annexe I, points 8.2.12 et 8.2.22, et article 7 (relevé du 16/11).
# - Corrigée après la revue indépendante du 16/11/2026 (non relue depuis) : ligne 1 en urgence « tout de suite »
#   (réduire le régime : geste de conduite) ; ligne 2 limitée au diesel avec filtre à particules (rubrique Peugeot et
#   Citroën) ; risque d'emballement signalé par MAHLE cité dans le texte ; légende de l'illustration revue.
# - Fumée noire ou bleue : aucune consigne de conduite de première main ; causes par un document technique admis
#   (MAHLE, demande n° 31), inscrit au registre avec le lot ; aucun verdict n'en est tiré.
# - Requête principale « fumée blanche voiture » : demande de changement du plan proposée avec le lot
#   (travaux/etape-10/demande-changement-fumee.md), appliquée au plan sur cette branche seulement, en attente de
#   l'accord de Houssem.
# - Illustration dessinée pour le site : fumee-couleurs (travaux/etape-10/generer-illustrations-b4.py).
# Format 3 le 30/12/2026 (demande de changement n° 51, lot 2) : mêmes title et H1 ; situations, questions, pannes et textes
#   récrits, jamais validés : à valider par Houssem avec le lot 2.
id: fumee-echappement
title: "Fumée blanche voiture, fumée noire diesel : que faire ?"
h1: "Fumée blanche à l'échappement, fumée noire ou bleue : faut-il s'inquiéter ?"
description: "Fumée blanche, noire ou bleue, essence ou diesel, au démarrage ou en roulant : ce qui est normal, ce qui ne l'est pas, et quand vous arrêter."
libelle_court: Fumée à l'échappement
question_decision: "Ma voiture fume à l'échappement : puis-je continuer à rouler ?"
situations:
  - situation: "Fumée blanche à l'échappement, sans voyant allumé"
    verdict: oui avec précautions
    urgence: immédiate
    action: "Réduisez le régime moteur et évitez les accélérations brutales : la fumée doit disparaître peu à peu. Sinon, faites contrôler la voiture."
    citations:
      - source: notice-renault-clio-5
        emplacement: "p. 386, « Anomalies de fonctionnement », « Sur route », « Fumée blanche à l'échappement »"
        extrait: "Version Diesel, ceci n'est pas obligatoirement une anomalie, la fumée peut provenir de la régénération du filtre à particules. […] Réduisez le régime moteur et évitez les accélérations brutales pour faire disparaître progressivement la fumée. Si ce n'est pas le cas, cela peut provenir d'une autre cause. Consultez un Représentant de la marque."
        verdict: oui avec précautions
        urgence: immédiate
      - source: notice-dacia-sandero-3
        emplacement: "p. 348-349, « Anomalies de fonctionnement », « Sur route », « Fumée blanche à l'échappement »"
        extrait: "Version Diesel, ceci n'est pas obligatoirement une anomalie, la fumée peut provenir de la régénération du filtre à particules. […] Réduisez le régime moteur et évitez les accélérations brutales pour faire disparaître progressivement la fumée. Si ce n'est pas le cas, cela peut provenir d'une autre cause. Consultez un Représentant de la marque."
        verdict: oui avec précautions
        urgence: immédiate
  - situation: "Diesel avec filtre à particules : vapeur d'eau à l'échappement en accélérant, après un long moment au ralenti ou à très basse vitesse"
    verdict: oui
    urgence: aucune
    action: "Selon les notices Peugeot 208 et Citroën C3, ces émissions sont sans conséquence."
    citations:
      - source: notice-peugeot-208
        emplacement: "p. 168, « Filtre à particules (Diesel) »"
        extrait: "Après un fonctionnement prolongé du véhicule à très basse vitesse ou au ralenti, il est possible de constater exceptionnellement des émissions de vapeur d'eau à l'échappement, lors d'accélérations. Ces émissions sont sans conséquence"
        verdict: oui
        urgence: aucune
      - source: notice-citroen-c3
        emplacement: "p. 115, « Filtre à particules (Diesel) »"
        extrait: "Après un fonctionnement prolongé du véhicule à très basse vitesse ou au ralenti, il est possible de constater exceptionnellement des émissions de vapeur d'eau à l'échappement, lors d'accélérations. Ces émissions sont sans conséquence"
        verdict: oui
        urgence: aucune
  - situation: "Diesel, par temps froid : un peu de fumée sous la voiture, chauffage d'appoint en marche"
    verdict: oui
    urgence: aucune
    action: "C'est normal sous +5 °C quand le chauffage d'appoint à carburant fonctionne, selon la notice Seat Ibiza."
    citations:
      - source: notice-seat-ibiza
        emplacement: "p. 213, « Démarrer le moteur », Nota"
        extrait: "À des températures inférieures à +5 °C (+41 °F), un peu de fumée peut s'échapper du dessous des véhicules diesel lorsque le chauffage d'appoint supplémentaire à carburant est activé."
        verdict: oui
        urgence: aucune
  - situation: "De la fumée ou de la vapeur sort de sous le capot"
    verdict: non, arrêt immédiat
    urgence: immédiate
    action: "Arrêtez-vous dès que vous pouvez le faire sans danger, coupez le contact et éloignez-vous de la voiture. Faites appel à un garage ou à l'assistance."
    citations:
      - source: notice-renault-clio-5
        emplacement: "p. 386, « Anomalies de fonctionnement », « Sur route », « Fumée sous capot moteur »"
        extrait: "Court-circuit ou fuite du circuit de refroidissement. Arrêtez-vous, coupez le contact, éloignez-vous du véhicule et faites appel à un Représentant de la marque."
        verdict: non, arrêt immédiat
        urgence: immédiate
      - source: notice-dacia-sandero-3
        emplacement: "p. 348-349, « Anomalies de fonctionnement », « Sur route », « Fumée sous capot moteur »"
        extrait: "Court-circuit ou fuite du circuit de refroidissement. Arrêtez-vous, coupez le contact, éloignez-vous du véhicule et faites appel à un Représentant de la marque."
        verdict: non, arrêt immédiat
        urgence: immédiate
element_unique: arbre-de-decision
format: 3
format3:
  cas:
    - place: haut
      ligne: 1
      dessin: echappement
      titre: "Fumée blanche à l'échappement, sans voyant allumé"
      consigne: "Baissez le régime et accélérez en douceur : elle doit disparaître peu à peu."
      suite: "Elle reste ? Faites contrôler la voiture sans attendre. Ce n'est pas toujours une panne : le froid, l'humidité ou le nettoyage du filtre à particules en donnent aussi."
      lien:
        vers: "Fumée blanche : ce n'est pas toujours une panne"
        libelle: Essence, diesel, au démarrage
    - place: haut
      ligne: 4
      dessin: capot
      titre: "De la vapeur ou de la fumée sort du capot"
      consigne: "Arrêtez-vous dès que c'est sans danger, coupez le contact et éloignez-vous de la voiture."
      suite: "N'ouvrez pas le capot tant que ça fume. Appelez un garage ou l'assistance."
    - place: haut
      ligne: 2
      dessin: carburant
      titre: "Diesel : de la vapeur d'eau en accélérant, après un long ralenti"
      consigne: "Vous pouvez rouler : c'est sans conséquence."
      suite: "Les notices des Peugeot 208 et Citroën C3 le disent pour un diesel qui a un filtre à particules. Elle continue ? Suivez la consigne de la fumée blanche."
    - place: question
      ligne: 3
      titre: "Diesel : un peu de fumée sous la voiture, par temps froid"
      consigne: "C'est normal quand le chauffage d'appoint fonctionne."
      suite: "La notice de la Seat Ibiza le dit pour un diesel, sous 5 °C. Ce chauffage brûle un peu de carburant."
  note_prix: "Aucun montant ici : le prix d'un turbo change trop d'une voiture à l'autre. Demandez un devis avant d'accepter."
  sommaire:
    - vers: Trois questions pour savoir quoi faire
      libelle: Trois questions pour décider
    - vers: "Fumée blanche : ce n'est pas toujours une panne"
      libelle: "Fumée blanche : essence, diesel"
    - vers: "Fumée noire ou bleue"
      libelle: Fumée noire ou bleue
    - vers: De la fumée sous la voiture
      libelle: De la fumée sous la voiture
    - vers: "Les pannes possibles, et ce qu'elles coûtent"
      libelle: Les pannes possibles
    - vers: "Au contrôle technique"
      libelle: Au contrôle technique
  ensuite:
    voyant-fap: "Le voyant du filtre à particules est allumé"
illustration:
  fichier: fumee-couleurs
  alt: "Trois fumées à l'échappement : blanche, parfois normale, puis noire et bleue, pour lesquelles il faut l'avis d'un professionnel"
  legende: "Blanche : pas toujours une panne. Noire ou bleue : demandez l'avis d'un professionnel."
symptome: "De la fumée blanche, noire ou bleue sort de l'échappement, au démarrage ou en roulant, ou de la fumée sort de sous le capot."
carburant: essence et diesel
contexte:
  - au démarrage
  - par temps froid ou humide
  - à l'accélération
cout_probable:
  base_de_calcul: "Chaque cause est classée d'après la pièce la plus lourde qu'elle peut toucher (liste des pièces du site). Les causes viennent des notices lues et, pour la fumée noire ou bleue, d'un document technique d'équipementier (MAHLE)."
  sources:
    - notice-renault-clio-5
    - notice-dacia-sandero-3
    - mahle-turbo-dommages-2024
sources:
  - notice-renault-clio-5
  - notice-dacia-sandero-3
  - notice-peugeot-208
  - notice-citroen-c3
  - notice-seat-ibiza
  - arrete-1991-06-18-controle-technique
  - mahle-turbo-dommages-2024
  - elring-joint-de-culasse-2024
auteur: houssem-jeddou
date_publication: 2026-11-16
date_modification: 2026-11-21
date_revue: 2026-11-16
prochaine_revue: 2027-11-16
validation: d9e1dc2f264f42ae72eeafa5cc37de6c95d5dd7f16e3d3218fa02d55189293f7
causes:
  - cause: Nettoyage du filtre à particules (diesel)
    explication: "Le filtre brûle ses suies en roulant. De la fumée blanche peut alors sortir, ce n'est pas courant."
    pieces:
      - regeneration-fap
    prix: rien à payer
  - cause: Froid ou humidité (essence)
    explication: "Une fumée blanche peut sortir quand vous accélérez fort."
    pieces:
      - fonctionnement-normal
    prix: rien à payer
  - cause: Turbo abîmé (fumée noire ou bleue)
    explication: "Le moteur manque d'air, ou de l'huile passe dedans."
    pieces:
      - turbo
    prix: selon la voiture
  - cause: Fuite de liquide ou court-circuit (fumée sous le capot)
    explication: "Le liquide de refroidissement s'échappe, ou un fil électrique chauffe."
    pieces:
      - faisceau-et-connecteurs
      - durites-et-colliers
    prix: selon la panne
---

## Trois questions pour savoir quoi faire

{{arbre}}

1. La fumée sort-elle du capot ?
   - Oui : arrêtez-vous, coupez le contact et éloignez-vous de la voiture. {{verdict:ligne-4}}
   - Non, elle sort de l'échappement : passez à la question 2.
2. De quelle couleur est-elle ?
   - Blanche : passez à la question 3.
   - Noire ou bleue : demandez l'avis d'un professionnel. Les causes possibles sont plus bas.
3. Votre voiture est-elle un diesel avec filtre à particules, et la fumée sort-elle en accélérant, après un long ralenti ?
   - Oui : c'est peut-être de la vapeur d'eau, sans conséquence. Elle continue ? Suivez la réponse « Non ». {{verdict:ligne-2}}
   - Non, ou vous ne savez pas : baissez le régime et accélérez en douceur. Si la fumée reste, faites contrôler la voiture. {{verdict:ligne-1}}

## Fumée blanche : ce n'est pas toujours une panne

### Sur une essence

Par temps froid ou humide, une fumée blanche peut sortir quand vous accélérez fort ({{cite:notice-renault-clio-5|p. 386}} ; {{cite:notice-dacia-sandero-3|p. 348-349}}). Accélérez en douceur : elle doit disparaître.

### Sur un diesel

Elle peut venir du nettoyage du filtre à particules, qui se fait tout seul en roulant. C'est exceptionnel, et sans conséquence sur la conduite ({{cite:notice-renault-clio-5|p. 186}} ; {{cite:notice-dacia-sandero-3|p. 160}}).

### Avec une odeur de brûlé

Pendant ce nettoyage, une odeur peut aussi apparaître, avec du bruit et un ralenti plus élevé ({{cite:notice-seat-ibiza|p. 290}}). Sur une voiture neuve, une odeur de brûlé est normale les premières fois ({{cite:notice-peugeot-208|p. 168}} ; {{cite:notice-citroen-c3|p. 115}}).

### Au démarrage

Les notices lues n'ont pas de consigne propre au démarrage : suivez celle de la fumée blanche. Accélérez en douceur ; si la fumée reste, faites contrôler la voiture.

### Est-ce le joint de culasse ?

Les notices lues ne font pas ce lien. D'après Elring, qui en fabrique, trois signes doivent alerter : un moteur trop chaud, du liquide de refroidissement qui baisse, ou de l'huile dedans ({{cite:elring-joint-de-culasse-2024|p. 12 et p. 14}}).

Moteur froid, regardez donc le bocal. Le niveau baisse, ou l'aiguille de température monte ? Voyez la page [moteur qui surchauffe](/moteur-qui-surchauffe/).

## Fumée noire ou bleue

Aucune notice lue ne dit quoi faire. L'équipementier MAHLE, qui fabrique des turbos, donne des causes possibles :

- **Noire** : le moteur reçoit trop peu d'air, par exemple avec un turbo abîmé ({{cite:mahle-turbo-dommages-2024|p. 6-7}}).
- **Bleue** : de l'huile passe dans le moteur, par exemple quand le retour d'huile du turbo est bouché ({{cite:mahle-turbo-dommages-2024|p. 10-11}}).

De l'huile accumulée avant le moteur peut même le faire s'emballer, sans que vous accélériez ({{cite:mahle-turbo-dommages-2024|p. 10-11}}). Par prudence, montrez donc la voiture à un professionnel sans attendre, même si les notices ne le demandent pas. Ne versez aucun produit sans l'avis d'un garage.

La voiture manque aussi de puissance ? Voyez la page [perte de puissance](/perte-de-puissance-voiture/).

## De la fumée sous la voiture

{{cas:3}}

La notice ne le dit que pour un diesel, par temps froid ({{cite:notice-seat-ibiza|p. 213}}). Dans un autre cas, demandez l'avis d'un garage.

## Les pannes possibles, et ce qu'elles coûtent

{{pannes}}

## Au contrôle technique

Une essence qui fume trop, ou un diesel dont la fumée est trop opaque : c'est une défaillance majeure. Il faut réparer, puis passer une contre-visite ({{cite:arrete-1991-06-18-controle-technique|annexe I, points 8.2.12 et 8.2.22 ; article 7}}).
