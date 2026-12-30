---
# Page « moteur PureTech » (modèle dossier) de la vague B, rédigée pour la porte 10 le 15 et le 16/11/2026, sources relues à l'écran
# (travaux/etape-10/textes/), validée par Houssem le 16/11/2026 à 19 h 26 (« Je valide les exemples de la porte 10 »,
# journal, PR n° 72) dans la version de preparation/etape-10 à b9b0835. Empreinte posée par la pull request du lot B1,
# sur la base du lot F2 fusionnée. Passée de exemples/ à src/content par cette pull request (règle de passage).
# Format 3 le 30/12/2026 (demande de changement n° 51, lot 2) : mêmes title et H1 ; situations, tableau des rappels, prix et textes
#   récrits, jamais validés : à valider par Houssem avec le lot 2.
# - Fiche RappelConso SR/00887/25 (Citroën C3, risque d'incendie) lue à l'écran le 30/12/2026 ; aucun niveau n'en est tiré.
# - Page de Peugeot et communiqué de Stellantis relus le 30/12/2026 : conditions inchangées depuis le 16/11/2026.
id: moteur-puretech
title: "Moteurs PureTech : courroie, huile, rappels et prise en charge"
h1: "Moteur 1.2 PureTech : votre voiture est-elle concernée, et que faire ?"
description: "Courroie, huile, pompe à vide : les voitures visées par un rappel officiel, quand vous arrêter, ce que ça coûte et ce que le constructeur paie."
libelle_court: Moteur PureTech
question_decision: "Moteur PureTech : puis-je continuer à rouler si une alerte s'allume ou si un rappel me concerne ?"
situations:
  - voyant: huile-pression-rouge
  - voyant: huile-niveau
  - situation: "À la jauge, le niveau d'huile est sous le repère mini"
    verdict: non, arrêt immédiat
    urgence: immédiate
    action: "Ne démarrez pas le moteur : complétez d'abord le niveau avec une huile conforme au plan d'entretien, par petites quantités, puis revérifiez à la jauge quelques minutes après."
    citations:
      - source: notice-peugeot-208
        emplacement: "p. 166, « Huile moteur », « Vérification avec la jauge manuelle »"
        extrait: "Ne pas démarrer le moteur si le niveau est : […] – Inférieur au repère B : effectuer impérativement un complément d'huile moteur."
        verdict: non, arrêt immédiat
        urgence: immédiate
      - source: notice-citroen-c3
        emplacement: "p. 112-113, « Huile moteur », « Vérification avec la jauge manuelle »"
        extrait: "Ne pas démarrer le moteur, si le niveau est : […] – Inférieur au repère B : effectuer impérativement un complément d'huile moteur."
        verdict: non, arrêt immédiat
        urgence: immédiate
  - situation: "À la jauge, le niveau d'huile est au-dessus du repère maxi"
    verdict: non, arrêt immédiat
    urgence: immédiate
    action: "Ne démarrez pas le moteur : faites appel au réseau de la marque ou à un atelier qualifié."
    citations:
      - source: notice-peugeot-208
        emplacement: "p. 166, « Huile moteur », « Vérification avec la jauge manuelle »"
        extrait: "Ne pas démarrer le moteur si le niveau est : – Supérieur au repère A : faire appel au réseau PEUGEOT ou à un atelier qualifié."
        verdict: non, arrêt immédiat
        urgence: immédiate
      - source: notice-citroen-c3
        emplacement: "p. 112-113, « Huile moteur », « Vérification avec la jauge manuelle »"
        extrait: "Ne pas démarrer le moteur, si le niveau est : – Supérieur au repère A : faire appel au réseau CITROËN ou à un atelier qualifié."
        verdict: non, arrêt immédiat
        urgence: immédiate
  - voyant: entretien-vidange
  - situation: "Votre voiture fait partie d'un rappel officiel de la pompe à vide (assistance de freinage) qui n'a pas encore été réalisé"
    verdict: non, arrêt dès que possible
    urgence: immédiate
    action: "Contactez un concessionnaire de la marque, comme le demande la fiche de rappel, et faites réaliser l'opération avant de reprendre la route : la fiche signale un risque de perte d'assistance de freinage."
    citations:
      - source: rappelconso-48835
        emplacement: "fiche A12/01504/20 (Citroën et DS) du 20/11/2020, « Motif du rappel » et « Conduite à tenir par le consommateur »"
        extrait: "La pompe à vide peut être endommagée par l’abrasion du matériau de la courroie de cog. Par conséquent, l’assistance au freinage pourrait être réduite ou perdue, augmentant ainsi le risque d’accident. […] contacter le concessionnaire"
        verdict: non, arrêt dès que possible
        urgence: immédiate
      - source: rappelconso-48836
        emplacement: "fiche A12/01505/20 (Peugeot) du 20/11/2020, « Motif du rappel » et « Conduite à tenir par le consommateur »"
        extrait: "La pompe à vide peut être endommagée par l’abrasion du matériau de la courroie de cog. Par conséquent, l’assistance au freinage pourrait être réduite ou perdue, augmentant ainsi le risque d’accident. […] contacter le concessionnaire"
        verdict: non, arrêt dès que possible
        urgence: immédiate
      - source: rappelconso-48204
        emplacement: "fiche A11/00077/23 (Opel et Peugeot), « Motif du rappel » et « Conduite à tenir par le consommateur »"
        extrait: "La lubrification de la pompe à vide peut être insuffisante, ce qui peut provoquer une rupture […] ce qui peut entraîner une réduction de l’assistance au freinage, créant ainsi un risque d’accident. […] contacter le concessionnaire"
        verdict: non, arrêt dès que possible
        urgence: immédiate
voyants:
  - huile-pression-rouge
  - huile-niveau
  - entretien-vidange
element_unique: tableau
format: 3
format3:
  cas:
    - place: haut
      ligne: 6
      dessin: rappel
      titre: "Le rappel de la pompe à vide n'est pas fait"
      consigne: "Ne démarrez pas : appelez un concessionnaire de la marque."
      suite: "Faites faire la réparation avant de reprendre la route : la voiture peut perdre son assistance de freinage."
      lien:
        vers: "Votre voiture est-elle visée par un rappel ?"
        libelle: "Suis-je concerné ?"
    - place: haut
      ligne: 1
      titre: "Le voyant d'huile rouge est allumé"
      consigne: "Arrêtez-vous dès que c'est sans danger et coupez le moteur."
      suite: "Vérifiez le niveau d'huile. Même s'il est bon, ne repartez pas : appelez un garage ou l'assistance."
      lien:
        page: voyant-huile
        libelle: Choisir ma voiture
    - place: haut
      ligne: 2
      titre: "Un voyant ou un message dit que l'huile est basse"
      consigne: "Vérifiez sans attendre le niveau à la jauge, et ajoutez de l'huile s'il en manque."
      suite: "Voiture à plat, moteur arrêté, avec l'huile que demande votre notice. Le niveau est bon et l'alerte reste ? Faites contrôler la jauge électrique par un garage."
      lien:
        vers: "Huile : regardez le niveau tous les 5 000 km"
        libelle: Lire la jauge
    - place: haut
      ligne: 5
      titre: "Un message demande la révision ou la vidange"
      consigne: "Vous pouvez rouler. Faites la révision ou la vidange dans les jours qui viennent."
      suite: "Le voyant Service est allumé aussi ? Roulez prudemment et allez-y au plus tôt. Après l'entretien, faites remettre l'indicateur à zéro."
    - place: question
      ligne: 3
      titre: "L'huile est sous le repère mini"
      consigne: "Ne démarrez pas. Ajoutez d'abord de l'huile."
      suite: "Versez-en peu à la fois, attendez quelques minutes, puis relisez la jauge. Prenez l'huile que demande votre plan d'entretien."
    - place: question
      ligne: 4
      titre: "L'huile est au-dessus du repère maxi"
      consigne: "Ne démarrez pas. Appelez un garage."
      suite: "Le réseau de la marque ou un atelier qualifié, disent les notices des Peugeot 208 et Citroën C3."
  note_prix: "Montants relevés en décembre 2026 chez deux éditeurs au moins, pour toutes les voitures et pas seulement les PureTech. « Selon la panne » : demandez un devis."
  sommaire:
    - vers: "Votre voiture est-elle visée par un rappel ?"
      libelle: "Rappels : suis-je concerné ?"
    - vers: "Huile : regardez le niveau tous les 5 000 km"
      libelle: Surveiller l'huile
    - vers: "Courroie : quand la changer ?"
      libelle: Changer la courroie
    - vers: "Combien ça coûte, et qui paie ?"
      libelle: "Les prix, et qui paie"
    - vers: Vous vous demandez aussi
      libelle: "Diesel, crépine, occasion"
    - vers: Ce qui a changé dans ce dossier
      libelle: Ce qui a changé
  ensuite:
    bruit-moteur: "Un bruit de moteur : normal ou pas ?"
    huile-moteur: "Quelle huile moteur choisir"
    code-p0420: "Code P0420 : le catalyseur en cause"
illustration:
  fichier: jauge-huile
  alt: "La jauge d'huile du moteur, à lire sur un sol plat, moteur arrêté depuis 30 minutes : le niveau doit se situer entre les repères mini et maxi"
  legende: "La jauge d'huile : voiture à plat, moteur arrêté depuis 30 minutes, le niveau est entre les deux repères."
journal_modifications:
  - date: 2026-12-30
    resume: "Page récrite plus simplement. Ajoutés : les prix, et des rappels de 2025 pour un risque d'incendie. Conditions du constructeur relues : inchangées."
  - date: 2026-11-21
    resume: "Consigne de sécurité ajoutée sous le tarif du dépannage sur autoroute : feux de détresse et gilet, selon l'article R416-19 du code de la route."
  - date: 2026-11-16
    resume: "Première version du dossier : rappels publiés par RappelConso en 2020 et 2023, alertes et contrôle du niveau d'huile, couverture spéciale et plateforme d'indemnisation du constructeur."
causes:
  - cause: Courroie de distribution, à l'échéance
    explication: "C'est de l'entretien, à votre charge. Demandez un devis pour votre voiture."
    pieces:
      - courroie-de-distribution-a-l-echeance
  - cause: Courroie abîmée trop tôt, ou moteur qui consomme trop d'huile
    explication: "Le constructeur peut tout payer, sous conditions : voyez juste après."
    pieces:
      - distribution-cassee-ou-usee
    prix: selon la panne
  - cause: Vidange
    explication: "Faites-la à l'heure et gardez la facture : la prise en charge en dépend."
    pieces:
      - vidange
  - cause: Huile à ajouter entre deux vidanges
    explication: "Vous le faites vous-même, voiture à plat et moteur arrêté."
    pieces:
      - appoint-huile
    prix: le prix du bidon
cout_probable:
  base_de_calcul: "La dépense va de l'appoint d'huile, que vous faites vous-même, à la distribution usée ou cassée avant l'échéance (liste des pièces du site). La couverture spéciale du constructeur peut la prendre en charge, sous conditions."
  prise_en_charge:
    - couverture-speciale-puretech
  sources:
    - peugeot-puretech-solutions
    - rappelconso-48835
sources:
  - rappelconso-48835
  - rappelconso-48836
  - rappelconso-48204
  - rappelconso-47839
  - rappelconso-47837
  - rappelconso-47769
  - rappelconso-49960
  - peugeot-puretech-solutions
  - stellantis-puretech-indemnisation-2025
  - notice-peugeot-208
  - notice-citroen-c3
  - notice-seat-ibiza
  - notice-renault-clio-5
  - notice-dacia-sandero-3
  - notice-toyota-yaris
auteur: houssem-jeddou
date_publication: 2026-11-15
date_modification: 2026-12-30
date_revue: 2026-11-16
prochaine_revue: 2027-02-16
validation: e663cb5dc67cd375fdb2cc38574590fbedfefd03f5d10f6e0bd7d7b662a7dd31
---

## Votre voiture est-elle visée par un rappel ?

Trois fiches officielles visent la pompe à vide, une pièce de l'assistance de freinage. Cherchez votre voiture :

{{tableau}}

| Votre voiture | Ce que dit la fiche |
|---|---|
| Peugeot 208, 2008, 308, 3008, 5008 et Partner, 1.2 turbo essence, fabriquées de mars 2013 à avril 2017 | La courroie s'use, et sa matière peut abîmer la pompe à vide (A12/01505/20, novembre 2020) |
| Citroën C3, C3 Picasso, C4, C4 Cactus, C4 Picasso et Berlingo, DS3 et DS4 : même moteur, mêmes dates | Même défaut (A12/01504/20, novembre 2020) |
| Peugeot 208, 2008, 308, 3008, 5008 et Partner, du 03/04/2017 au 11/12/2020 | La pompe à vide peut manquer d'huile et casser (A11/00077/23, mise à jour en juin 2026) |
| Opel Crossland X et Grandland X, du 12/04/2017 au 28/08/2018 | Même défaut, même fiche |

La fiche A11/00077/23 ne nomme pas le moteur, et ne dit pas à quoi correspondent ses dates ({{cite:rappelconso-48204|fiche A11/00077/23}}).

### D'autres rappels en 2025 : un risque d'incendie

Ils visent des voitures plus récentes. Les fiches ne nomment pas le moteur, et ne disent pas à quoi correspondent leurs dates :

- **une fuite d'huile** : Peugeot 208, du 07/10/2022 au 03/12/2024 ({{cite:rappelconso-47839|fiche SR/00882/25}}), et Citroën C3, du 07/10/2022 au 20/06/2024 ({{cite:rappelconso-47837|fiche SR/00887/25}}) ;
- **une fuite de carburant** : Peugeot 208, 308, 408, 2008, 3008 et 5008, d'octobre 2022 à avril 2025 selon le modèle ({{cite:rappelconso-47769|fiche SR/02936/25}}).

La vôtre est peut-être dans la liste ? Contactez un concessionnaire de la marque, comme le demandent ces fiches. D'autres voitures du groupe Stellantis ont eu un rappel semblable, comme des Opel Corsa ({{cite:rappelconso-49960|fiche SR/00881/25}}).

### Comment savoir si la réparation est faite ?

Appelez un concessionnaire de la marque, carte grise en main : chaque fiche demande de le contacter ({{cite:rappelconso-48835|fiche A12/01504/20}} ; {{cite:rappelconso-48836|fiche A12/01505/20}}).

Demandez-lui tous les rappels de votre voiture, pas seulement ceux-là. Vous pouvez aussi la chercher sur RappelConso, le site officiel des rappels.

## Huile : regardez le niveau tous les 5 000 km

Sur les générations précédentes, certains PureTech consomment trop d'huile. Le constructeur le reconnaît, et paie sous conditions ({{cite:stellantis-puretech-indemnisation-2025|communiqué du 7 mai 2025}}).

Les notices des Peugeot 208 et Citroën C3 demandent de regarder le niveau tous les 5 000 km. En ajouter un peu entre deux vidanges est normal, disent-elles ({{cite:notice-peugeot-208|p. 166}} ; {{cite:notice-citroen-c3|p. 112-113}}).

Voiture à plat, moteur arrêté depuis 30 minutes, lisez la jauge : l'huile doit être entre les deux repères.

{{cas:3}}

{{cas:4}}

N'ajoutez aucun additif dans l'huile ({{cite:notice-peugeot-208|p. 166}}). Les gestes, un par un, sont sur la page [vérifier le niveau d'huile](/huile-moteur/verifier-niveau/).

## Courroie : quand la changer ?

À l'échéance écrite dans le carnet d'entretien de votre voiture, répond le constructeur ({{cite:peugeot-puretech-solutions|« Questions fréquentes »}}). Il ne donne pas de chiffre valable pour tous les PureTech, et ce dossier non plus.

Sur les générations précédentes, elle peut s'abîmer trop tôt ({{cite:stellantis-puretech-indemnisation-2025|communiqué du 7 mai 2025}}). Par prudence, faites-la regarder à chaque révision, même si votre notice ne le demande pas.

## Combien ça coûte, et qui paie ?

{{pannes}}

### La prise en charge du constructeur

Elle dépend de la date de production de la voiture, et il faut avoir suivi le plan d'entretien. Les 10 ans partent du début de la garantie d'origine ({{cite:peugeot-puretech-solutions|« Couverture spéciale »}}).

Le certificat Check+ la confirme. Il vous manque des factures ? Un contrôle est possible, contre une participation réduite : demandez-le au concessionnaire ({{cite:peugeot-puretech-solutions|« Certificat Check+ »}}).

### Vous avez déjà payé une réparation

Une plateforme en ligne indemnise des réparations de la courroie, ou liées à une consommation d'huile trop forte. Il faut que la panne soit arrivée entre le 1er janvier 2022 et le 31 décembre 2024 ({{cite:peugeot-puretech-solutions|« Plateforme d'indemnisation »}}).

L'entretien doit avoir suivi le plan, chez n'importe quel professionnel. Le diagnostic et la réparation, eux, doivent avoir été faits dans le réseau agréé ({{cite:stellantis-puretech-indemnisation-2025|conditions d'indemnisation}}).

## Vous vous demandez aussi

### Le PureTech est-il un diesel ?

Non, c'est un moteur essence du groupe Stellantis ({{cite:rappelconso-48836|fiche A12/01505/20}}).

### Les PureTech récents ont-ils le même problème ?

Le constructeur dit les avoir revus, avec 70 % de pièces nouvelles ({{cite:stellantis-puretech-indemnisation-2025|communiqué du 7 mai 2025}}). Aucune source indépendante lue ici ne permet de le vérifier.

Des voitures récentes ont aussi été rappelées en 2025 pour un risque d'incendie, sans que les fiches nomment le moteur : voyez la liste, plus haut.

### Et le 1.2 VTi ?

Aucune source lue ici ne le nomme. Demandez au concessionnaire si les rappels et la prise en charge valent pour votre voiture.

### Faut-il nettoyer la crépine ?

La crépine est le filtre à l'entrée de la pompe à huile. Aucune source lue ici ne dit quand la nettoyer : demandez au garage s'il la contrôle en changeant la courroie.

### Que demander avant d'acheter un PureTech d'occasion ?

- Les factures d'entretien, avec leurs dates.
- La preuve que les rappels ont été faits.
- Le certificat Check+, si le vendeur l'a.

## Ce qui a changé dans ce dossier

{{historique}}
