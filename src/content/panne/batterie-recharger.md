---
# Page de la vague B, étape 10, lot B2 (rédaction ouverte par la validation de la porte 10 le 16/11/2026, 19 h 26).
# Validée par Houssem le 17/11/2026 à 7 h 39 (« Je valide tout ! Fais le necessaire », sur la ligne de validation de
# travaux/etape-10/paquet-lot-b2-fin.md) ; empreinte posée et passage de exemples/ à src/content par la pull request
# du lot B2 (règle de passage).
# - Extraits et pages citées relus mot pour mot le 16/11/2026 (pdf.js dans Chrome) :
#   travaux/etape-10/textes/batterie-b2-verification.md et les relevés de la page « voiture ne démarre pas ».
#   Ligne 2 reprise mot pour mot de la page validée « voiture ne démarre pas » ; ligne 3 identique à la ligne 4 de « batterie-voiture ».
# - Illustration dessinée pour le site : batterie-chargeur (travaux/etape-10/generer-illustrations-b2.py).
# - Corrigé après la revue indépendante du 16/11/2026 (rapport « à corriger ») : ordre des câbles Peugeot 208 et Seat
#   Ibiza d'après les relevés, débranchement réservé à un professionnel chez Renault et Dacia, faits absents des relevés
#   retirés ; corrections non relues par la revue.
# Format 3 le 30/12/2026 (demande de changement n° 51, lot 2) : mêmes title et H1 ; situations, étapes, tableau, pannes et textes
#   récrits, jamais validés : à valider par Houssem avec le lot 2.
id: batterie-recharger
title: "Recharger une batterie de voiture : chargeur, câbles, étapes"
h1: "Recharger la batterie de sa voiture : comment faire, et quand rouler ?"
description: "Recharger sa batterie avec un chargeur, ou démarrer avec les câbles d'une autre voiture : ce que permet votre voiture, les étapes et les dangers."
libelle_court: Recharger la batterie
question_decision: "Comment recharger la batterie de ma voiture, et puis-je rouler ensuite ?"
situations:
  - situation: "La batterie est déchargée et vous voulez la recharger avec un chargeur"
    verdict: oui avec précautions
    urgence: sous quelques jours
    action: "Utilisez un chargeur prévu pour une batterie au plomb de 12 volts, dans un endroit aéré, en suivant votre notice, ou faites-la recharger par un garage. La notice Seat Ibiza réserve la recharge à un atelier spécialisé."
    citations:
      - source: notice-peugeot-208
        emplacement: "p. 188, « Recharger la batterie avec un chargeur de batterie »"
        extrait: "Dans certains cas, il peut être nécessaire de charger la batterie […]. Consulter le réseau PEUGEOT ou un atelier qualifié. Pour recharger soi-même la batterie du véhicule, utiliser uniquement un chargeur compatible avec les batteries au plomb, d'une tension nominale de 12 V."
        verdict: oui avec précautions
        urgence: sous quelques jours
      - source: notice-renault-clio-5
        emplacement: "p. 363, « Branchement d'un chargeur »"
        extrait: "Le chargeur doit être compatible avec une batterie de tension nominale de 12 volts. […] Certaines batteries peuvent présenter des spécificités en terme de recharge, prenez conseil auprès de votre Représentant de la marque."
        verdict: oui avec précautions
        urgence: sous quelques jours
      - source: notice-seat-ibiza
        emplacement: "p. 303, « Recharge de la batterie du véhicule »"
        extrait: "La recharge de la batterie du véhicule doit être effectuée par un atelier spécialisé ; en effet, les batteries utilisées sont dotées d'une technologie particulière qui nécessite une limitation de la tension de charge."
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
  - situation: "La batterie a gelé (une batterie déchargée peut geler vers 0 °C)"
    verdict: non, arrêt dès que possible
    urgence: immédiate
    action: "Ne la rechargez pas et ne démarrez pas avec des câbles : risque d'explosion. Faites appel à un garage ou à l'assistance, qui la contrôlera ou la remplacera."
    ecart_marques: "La notice Seat Ibiza interdit de démarrer avec des câbles et demande de remplacer toute batterie qui a gelé ; les notices Peugeot 208 et Citroën C3 interdisent la recharge et demandent de la faire contrôler."
    ecart_court: "Plus strict : Seat (remplacer la batterie, jamais de câbles). Moins stricts : Peugeot et Citroën (la faire contrôler)."
    citations:
      - source: notice-seat-ibiza
        emplacement: "p. 57, « Aide au démarrage »"
        extrait: "N'effectuez jamais un démarrage avec des câbles si l'une des batteries est gelée – risque d'explosion !"
        verdict: non, arrêt dès que possible
        urgence: immédiate
      - source: notice-seat-ibiza
        emplacement: "p. 302, « Batterie de 12 volts », avertissement"
        extrait: "Ne rechargez jamais une batterie gelée ou récemment dégelée – risque d'explosion et de blessures ! Toute batterie qui a gelé doit être remplacée. Une batterie déchargée peut geler à des températures proches de 0°C (+32°F)."
        verdict: non, arrêt dès que possible
        urgence: immédiate
      - source: notice-peugeot-208
        emplacement: "p. 189, « Recharger la batterie avec un chargeur de batterie »"
        extrait: "Ne jamais essayer de recharger une batterie gelée - Risque d'explosion ! Si la batterie a gelé, la faire contrôler par le réseau PEUGEOT ou par un atelier qualifié qui vérifiera que les composants internes n'ont pas été endommagés et que le conteneur ne s'est pas fissuré, ce qui impliquerait un risque de fuite d'acide toxique et corrosif."
        verdict: oui avec précautions
        urgence: sous quelques jours
      - source: notice-citroen-c3
        emplacement: "p. 138, « Recharger la batterie avec un chargeur de batterie »"
        extrait: "N'essayez jamais de recharger une batterie gelée - Risque d'explosion ! Si la batterie a gelé, faites-la contrôler par le réseau CITROËN ou par un atelier qualifié qui vérifiera que les composants internes n'ont pas été endommagés et que le conteneur ne s'est pas fissuré, ce qui impliquerait un risque de fuite d'acide toxique et corrosif."
        verdict: oui avec précautions
        urgence: sous quelques jours
element_unique: tableau
format: 3
format3:
  cas:
    - place: haut
      ligne: 1
      dessin: batterie
      titre: Elle est à plat, vous avez un chargeur
      consigne: "Rechargez-la avec un chargeur de 12 volts, dans un endroit aéré."
      suite: "Il doit être prévu pour les batteries au plomb. Suivez votre notice, ou laissez faire un garage : certaines voitures ne se rechargent qu'en atelier."
      lien:
        vers: Votre voiture se recharge-t-elle à la maison ?
        libelle: Voir par voiture
    - place: haut
      ligne: 2
      dessin: cables
      titre: Vous avez démarré avec des câbles
      consigne: "Laissez tourner le moteur au moins 30 minutes avant de rouler."
      suite: "Restez à l'arrêt, hors d'un endroit fermé. Faites ensuite vérifier la voiture et la batterie dès que possible par un garage. Même consigne avec un booster."
    - place: haut
      ligne: 3
      dessin: froid
      titre: Elle a gelé
      consigne: "Ne la rechargez pas et ne démarrez pas avec des câbles."
      suite: "Elle peut exploser. Appelez un garage ou l'assistance pour la faire contrôler ou remplacer. À plat, une batterie peut geler vers 0 °C."
  note_prix: "Montants relevés en décembre 2026 chez deux éditeurs au moins. Pour la recharge, c'est le prix d'un chargeur ; pour le remplacement, celui de la batterie et de la pose."
  sommaire:
    - vers: Votre voiture se recharge-t-elle à la maison ?
      libelle: À la maison, ou en atelier ?
    - vers: "Recharger avec un chargeur, étape par étape"
      libelle: Avec un chargeur
    - vers: "Démarrer avec les câbles d'une autre voiture"
      libelle: Avec les câbles d'une autre voiture
    - vers: Se recharge-t-elle en roulant ?
      libelle: En roulant
    - vers: "La recharger ou la changer, et à quel prix ?"
      libelle: Le prix
  ensuite:
    batterie-changer: "La changer : vous, ou un garage ?"
    voiture-ne-demarre-pas: La voiture ne démarre toujours pas
    voyant-direction: "Un voyant de direction s'est allumé"
illustration:
  fichier: batterie-chargeur
  alt: "Un chargeur branché : pince rouge sur la borne positive de la batterie, pince noire sur un point de masse de la voiture"
  legende: "Pince rouge (+) sur la borne (+) de la batterie, pince noire (-) sur le point de masse que donne votre notice. Le chargeur reste éteint pendant le branchement."
symptome: "La batterie est à plat, ou la voiture sert surtout pour de petits trajets ou reste longtemps immobilisée."
tutoriel:
  outils:
    - un chargeur de 12 volts pour batterie au plomb
    - des gants et des lunettes de protection
  duree: "Quelques minutes pour brancher, puis le temps de charge indiqué par le chargeur"
  difficulte: facile
  quand_ne_pas_le_faire_soi_meme: "Votre notice réserve la recharge à un atelier, ou la batterie est abîmée ou a gelé."
carburant: essence et diesel
contexte:
  - après de petits parcours
  - après une longue immobilisation
  - par grand froid
cout_probable:
  base_de_calcul: "Chaque cause est classée d'après la pièce la plus lourde qu'elle peut toucher (liste des pièces du site). Les causes viennent des notices lues : leurs rubriques sur la batterie et sa recharge."
  sources:
    - notice-renault-clio-5
    - notice-dacia-sandero-3
    - notice-peugeot-208
    - notice-citroen-c3
    - notice-seat-ibiza
sources:
  - notice-peugeot-208
  - notice-citroen-c3
  - notice-renault-clio-5
  - notice-dacia-sandero-3
  - notice-seat-ibiza
  - notice-toyota-yaris
auteur: houssem-jeddou
date_publication: 2026-11-16
date_modification: 2026-11-21
date_revue: 2026-11-16
prochaine_revue: 2027-11-16
validation: 83a229f4280524714f9216e1b371ed59474032b9d30d86257d4515921baf6de3
causes:
  - cause: Elle est à plat
    explication: "Les petits trajets, la ville, le froid et la radio moteur arrêté la vident. Rechargez-la."
    pieces:
      - recharge-batterie
  - cause: Elle est en fin de vie
    explication: "La voiture démarre mal même après une recharge. Faites contrôler la batterie avant d'en acheter une."
    pieces:
      - batterie
  - cause: Elle a gelé
    explication: "Ne la rechargez pas : elle peut exploser. Faites-la contrôler ou remplacer."
    pieces:
      - batterie
---

## Votre voiture se recharge-t-elle à la maison ?

Pas toujours. Voici ce que disent cinq notices ({{cite:notice-peugeot-208|p. 188}} ; {{cite:notice-citroen-c3|p. 137}} ; {{cite:notice-renault-clio-5|p. 341 et 363}} ; {{cite:notice-dacia-sandero-3|p. 302 et 326}} ; {{cite:notice-seat-ibiza|p. 303}}).

{{tableau}}

| Votre voiture | Recharger soi-même ? |
|---|---|
| Peugeot 208 (2e génération) | Oui, sans débrancher la batterie |
| Citroën C3 (3e génération) | Oui, sans débrancher la batterie |
| Renault Clio 5 (phase 2) | Oui, mais demandez d'abord conseil au réseau : certaines batteries se rechargent autrement |
| Dacia Sandero 3 (depuis octobre 2025) | Oui, mais demandez d'abord conseil au réseau : certaines batteries se rechargent autrement |
| Seat Ibiza (5e génération) | Non, seulement dans un atelier spécialisé |

Votre voiture n'est pas dans la liste ? Cherchez « batterie » dans sa notice avant de brancher le chargeur.

## Recharger avec un chargeur, étape par étape

{{tutoriel}}

{{etapes}}

1. Installez-vous dans un endroit aéré, loin des flammes. Protégez vos yeux et votre visage.
2. Coupez le contact et éteignez tout ce qui est électrique.
3. Vérifiez que le chargeur est prévu pour une batterie au plomb de 12 volts, et qu'il est éteint.
4. Branchez la pince rouge (+) sur la borne (+) de la batterie, puis la pince noire (-) sur le point de masse indiqué par votre notice.
5. Allumez le chargeur.
6. À la fin de la charge, éteignez le chargeur, puis enlevez les pinces.

Ces étapes sont celles des Peugeot 208 et Citroën C3 ({{cite:notice-peugeot-208|p. 187-189}} ; {{cite:notice-citroen-c3|p. 137-138}}). Sur une autre voiture, la pince noire peut se brancher ailleurs : suivez sa notice.

N'inversez jamais les pinces, et n'essayez jamais de démarrer en branchant un chargeur ({{cite:notice-peugeot-208|p. 187-188}}).

### Peut-on la recharger sans la débrancher ?

Oui sur les Peugeot 208 et Citroën C3 ({{cite:notice-peugeot-208|p. 188}} ; {{cite:notice-citroen-c3|p. 137}}).

Sur les Renault Clio 5 et Dacia Sandero 3, ne la débranchez pas vous-même : c'est le travail d'un professionnel ({{cite:notice-renault-clio-5|p. 341}} ; {{cite:notice-dacia-sandero-3|p. 302}}). Sur la Seat Ibiza, on ne la débranche que dans des cas exceptionnels ({{cite:notice-seat-ibiza|p. 301}}).

## Démarrer avec les câbles d'une autre voiture

Les câbles ne rechargent pas votre batterie. Ils aident le moteur à démarrer, et c'est lui qui la recharge ensuite.

Avant de brancher, vérifiez cinq choses :

- aucune des deux batteries n'a gelé ({{cite:notice-seat-ibiza|p. 57}}) ;
- l'autre batterie est aussi de 12 volts, avec une capacité (en Ah) au moins égale à la vôtre ({{cite:notice-peugeot-208|p. 187}} ; {{cite:notice-dacia-sandero-3|p. 327}}) ;
- les deux voitures ne se touchent pas ({{cite:notice-peugeot-208|p. 187}} ; {{cite:notice-seat-ibiza|p. 55}} ; {{cite:notice-dacia-sandero-3|p. 327}}) ;
- tout ce qui est électrique est éteint dans les deux voitures ({{cite:notice-peugeot-208|p. 187}} ; {{cite:notice-citroen-c3|p. 137}}) ;
- les câbles passeront loin du ventilateur et de la courroie du moteur ({{cite:notice-peugeot-208|p. 188}} ; {{cite:notice-citroen-c3|p. 137}} ; {{cite:notice-seat-ibiza|p. 56}}).

Le câble noir ne se branche pas partout au même endroit. Voici l'ordre de deux notices ; sur une autre voiture, suivez la sienne.

### Sur une Peugeot 208 de 2e génération

1. Câble rouge : d'abord sur la borne (+) de votre batterie, puis sur la borne (+) de l'autre batterie ou du booster.
2. Câble noir ou vert : sur la borne (-) de l'autre batterie, puis sur le point de masse de votre 208.
3. Démarrez l'autre voiture et laissez-la tourner quelques minutes.
4. Démarrez la vôtre. Si elle ne part pas tout de suite, coupez le contact et attendez quelques instants.
5. Attendez que le moteur revienne au ralenti, puis débranchez les câbles dans l'ordre inverse ({{cite:notice-peugeot-208|p. 188}}).

### Sur une Seat Ibiza de 5e génération

1. Coupez le contact des deux voitures.
2. Câble rouge : de la borne (+) de votre voiture à la borne (+) de l'autre.
3. Câble noir : sur la borne (-) de l'autre voiture. Si elle a le Start-Stop, sur une borne de masse ou une pièce de métal massive vissée à son moteur.
4. L'autre bout du câble noir : sur une pièce de métal massive vissée au moteur de votre voiture, jamais directement sur la borne (-) de la batterie à plat.
5. Démarrez l'autre voiture et laissez-la tourner au ralenti.
6. Démarrez la vôtre. Si rien ne se passe au bout de 10 secondes, attendez une minute et recommencez.
7. Attendez deux à trois minutes. Éteignez les feux de croisement, puis mettez en marche la ventilation et le dégivrage de la lunette arrière de votre voiture.
8. Moteurs en marche, débranchez les câbles exactement dans l'ordre inverse ({{cite:notice-seat-ibiza|p. 56-57}}).

### Quels câbles choisir ?

La notice de la Seat Ibiza demande des câbles à la norme DIN 72553 : au moins 25 mm² pour un moteur essence, 35 mm² pour un diesel ({{cite:notice-seat-ibiza|p. 55}}).

## Se recharge-t-elle en roulant ?

Oui : moteur en marche, la batterie se recharge. Mais ne partez pas juste après un démarrage avec des câbles. Sans charge suffisante, certaines fonctions de la voiture peuvent mal marcher ({{cite:notice-peugeot-208|p. 188}} ; {{cite:notice-citroen-c3|p. 137}}).

Sur la Citroën C3, le Stop & Start ne revient que quand la batterie est assez chargée ({{cite:notice-citroen-c3|p. 137}}).

Un message « Batterie faible » s'affiche ? La réponse est sur la page [batterie de voiture](/batterie-voiture/).

## La recharger ou la changer, et à quel prix ?

{{pannes}}
