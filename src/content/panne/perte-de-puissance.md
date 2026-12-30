---
# Page de la vague B, étape 10, lot B4 (rédaction ouverte par la validation de la porte 10 le 16/11/2026, 19 h 26).
# Validée par Houssem le 17/11/2026 à 7 h 39 (« Je valide tout ! Fais le necessaire », sur la ligne de validation de
# travaux/etape-10/paquet-lot-b4-fin.md) ; empreinte posée et passage de exemples/ à src/content par la pull request
# du lot B4 (règle de passage).
# - Extraits relus mot pour mot le 16/11/2026 : travaux/etape-10/textes/autres-pannes-verification.md (Dacia p. 162,
#   Renault p. 188, Seat p. 283, 288 et 289, Toyota p. 291 et 322-323). Lignes du voyant moteur et de la température
#   reprises de la base.
# - Corrigée après la revue indépendante du 16/11/2026 (non relue depuis) : ligne « sans voyant » coupée en deux (essence,
#   diesel) au niveau « Non, ne poursuivez pas votre trajet » (risque pour le catalyseur annoncé par Renault, Dacia et Seat) ;
#   ligne de la base `temperature-rouge` ajoutée (Toyota p. 322-323 : la perte de puissance est un signe possible de
#   surchauffe) ; risque « si vous continuez » déclaré ; causes du turbo (MAHLE, source secondaire, sans verdict).
# - Aucune notice lue ne décrit de « mode dégradé » sous ce nom : la page n'en parle pas comme d'un mode du constructeur.
# - Illustration dessinée pour le site : puissance-voyants (travaux/etape-10/generer-illustrations-b4.py).
# Format 3 le 30/12/2026 (demande de changement n° 51, lot 2) : mêmes title et H1 ; situations, questions, pannes et textes
#   récrits, jamais validés : à valider par Houssem avec le lot 2.
id: perte-de-puissance
title: "Perte de puissance voiture : que faire, et peut-on rouler ?"
h1: "Ma voiture perd de la puissance : que vérifier, et quand s'arrêter ?"
description: "Perte de puissance, ou voiture qui n'avance plus, essence ou diesel : quand vous arrêter, quoi regarder, les pannes possibles et ce qu'elles coûtent."
libelle_court: Perte de puissance
question_decision: "Ma voiture perd de la puissance : puis-je continuer à rouler ?"
situations:
  - voyant: moteur-orange-clignotant
  - voyant: moteur-orange-fixe
  - voyant: temperature-rouge
  - situation: "Le voyant EPC (gestion du moteur essence) s'allume, sur une voiture dont la notice le décrit (Seat Ibiza)"
    verdict: oui avec précautions
    urgence: immédiate
    action: "Faites contrôler le moteur sans attendre par un atelier. Si la voiture perd de la puissance, suivez la ligne « Moteur essence », plus prudente."
    citations:
      - source: notice-seat-ibiza
        emplacement: "p. 288, « Gestion du moteur et système d'épuration des gaz d'échappement », témoin EPC"
        extrait: "Témoin allumé — Dysfonctionnement de la gestion du moteur essence. Faites immédiatement contrôler le moteur par un atelier spécialisé."
        verdict: oui avec précautions
        urgence: immédiate
  - situation: "Moteur essence : ratés, à-coups ou perte de puissance, sans voyant moteur allumé"
    verdict: non, arrêt dès que possible
    urgence: immédiate
    action: "Arrêtez-vous dans un endroit sûr et faites contrôler la voiture par un garage avant de reprendre la route : le catalyseur peut être endommagé."
    ecart_marques: "Les notices Renault Clio 5 et Dacia Sandero 3 (versions essence) annoncent la destruction possible du pot catalytique, la notice Seat Ibiza un catalyseur endommagé par surchauffe ; la notice Toyota Yaris demande de contacter un réparateur dès que possible, sans annoncer de dégât."
    ecart_court: "Plus stricts : Renault, Dacia et Seat (catalyseur menacé). Moins strict : Toyota (réparateur dès que possible)."
    citations:
      - source: notice-toyota-yaris
        emplacement: "p. 291, 7.2.2 « Si vous pensez qu'il y a un problème », symptômes de fonctionnement : « Perte de puissance importante »"
        extrait: "Si vous remarquez l'un des symptômes suivants, votre véhicule a probablement besoin d'un réglage ou d'une réparation. Contactez dès que possible un concessionnaire ou un réparateur Toyota agréé, ou tout autre réparateur qualifié."
        verdict: oui avec précautions
        urgence: immédiate
      - source: notice-dacia-sandero-3
        emplacement: "p. 162, « Particularités des versions essence »"
        extrait: "[…] des ratés d'allumage et des à-coups au cours de la conduite ; – perte de puissance, provoquent un échauffement excessif du pot catalytique, […] peuvent amener sa destruction et entraîner des dommages thermiques sur le véhicule. Si vous constatez les anomalies de fonctionnement ci-dessus, faites effectuer par un Représentant de la marque les réparations nécessaires au plus vite."
        verdict: non, arrêt dès que possible
        urgence: immédiate
      - source: notice-renault-clio-5
        emplacement: "p. 188, « Particularités des versions essence »"
        extrait: "[…] des ratés d'allumage et des à-coups au cours de la conduite ; – perte de puissance, provoquent un échauffement excessif du pot catalytique, […] peuvent amener sa destruction et entraîner des dommages thermiques sur le véhicule. Si vous constatez les anomalies de fonctionnement ci-dessus, faites effectuer par un Représentant de la marque les réparations nécessaires au plus vite."
        verdict: non, arrêt dès que possible
        urgence: immédiate
      - source: notice-seat-ibiza
        emplacement: "p. 289, « Catalyseur »"
        extrait: "Si vous constatez une panne de combustion, une baisse de puissance ou un fonctionnement irrégulier du moteur, contactez un atelier spécialisé pour faire réviser le véhicule. En règle générale, le témoin de gaz d'échappement s'allume lorsque les symptômes décrits se produisent. […] Par ailleurs, le catalyseur risquerait d'être endommagé par surchauffe."
        verdict: non, arrêt dès que possible
        urgence: immédiate
  - situation: "Moteur diesel : perte de puissance ou à-coups, sans voyant moteur allumé"
    verdict: non, arrêt dès que possible
    urgence: immédiate
    action: "Arrêtez-vous dans un endroit sûr et faites contrôler la voiture par un garage avant de reprendre la route : selon la notice Seat Ibiza, le catalyseur risquerait d'être endommagé."
    citations:
      - source: notice-seat-ibiza
        emplacement: "p. 289, « Catalyseur »"
        extrait: "Si vous constatez une panne de combustion, une baisse de puissance ou un fonctionnement irrégulier du moteur, contactez un atelier spécialisé pour faire réviser le véhicule. En règle générale, le témoin de gaz d'échappement s'allume lorsque les symptômes décrits se produisent. […] Par ailleurs, le catalyseur risquerait d'être endommagé par surchauffe."
        verdict: non, arrêt dès que possible
        urgence: immédiate
  - situation: "Légère perte de puissance après un plein d'essence d'indice d'octane plus bas que celui conseillé, faute de supercarburant"
    verdict: oui avec précautions
    urgence: immédiate
    action: "Roulez à régime moyen, en sollicitant peu le moteur, et rajoutez dès que possible le carburant conseillé par votre notice."
    citations:
      - source: notice-seat-ibiza
        emplacement: "p. 283, « Essence »"
        extrait: "Vous ne devez alors faire tourner le moteur qu'à régime moyen et ne le solliciter que faiblement. Rajoutez dès que possible du supercarburant."
        verdict: oui avec précautions
        urgence: immédiate
  - voyant: moteur-rouge
voyants:
  - moteur-orange-clignotant
  - moteur-orange-fixe
  - temperature-rouge
  - moteur-rouge
element_unique: arbre-de-decision
format: 3
format3:
  cas:
    - place: haut
      ligne: 1
      titre: "Le voyant moteur clignote"
      consigne: "Levez le pied et arrêtez-vous dès que c'est sans danger."
      suite: "Le catalyseur peut être détruit. Ne repartez que si votre notice le permet, à bas régime et jusqu'au garage le plus proche ; sinon, appelez un garage ou l'assistance."
      lien:
        page: voyant-moteur
        libelle: Choisir ma voiture
    - place: haut
      ligne: 2
      titre: "Le voyant moteur orange est allumé, sans clignoter"
      consigne: "Arrêtez-vous dès que c'est sans danger. La suite dépend de votre voiture."
      suite: "Ne repartez que si votre notice le permet, prudemment et droit au garage ; sinon, appelez un garage ou l'assistance."
      lien:
        page: voyant-moteur
        libelle: Choisir ma voiture
    - place: haut
      ligne: 5
      dessin: moteur
      titre: "Essence, sans voyant moteur"
      consigne: "Arrêtez-vous dans un endroit sûr."
      suite: "Faites contrôler la voiture par un garage avant de reprendre la route : le catalyseur peut s'abîmer. Le réservoir est presque vide ? Dites-le, c'est une cause possible."
    - place: haut
      ligne: 6
      dessin: moteur
      titre: "Diesel, sans voyant moteur"
      consigne: "Arrêtez-vous dans un endroit sûr."
      suite: "Faites contrôler la voiture par un garage avant de reprendre la route : le catalyseur peut s'abîmer, là aussi."
    - place: question
      ligne: 3
      titre: "Voyant de température rouge, ou aiguille dans le rouge"
      consigne: "Arrêtez-vous dès que c'est sans danger, et laissez refroidir le moteur."
      suite: "Une fois froid, vérifiez le bocal. Si le voyant reste allumé ou se rallume, ne repartez pas : appelez un garage ou l'assistance."
    - place: question
      ligne: 4
      titre: "Le voyant EPC est allumé, sur une essence"
      consigne: "Faites contrôler le moteur sans attendre par un atelier."
      suite: "Elle perd aussi de la puissance ? Arrêtez-vous dans un endroit sûr, et faites-la contrôler avant de reprendre la route."
    - place: question
      ligne: 7
      titre: "La perte est légère, après un plein d'essence d'indice trop bas"
      consigne: "Roulez à régime moyen, sans forcer le moteur."
      suite: "Rajoutez dès que possible l'essence que conseille votre notice."
    - place: question
      ligne: 8
      titre: "Voyant moteur rouge"
      consigne: "Arrêtez-vous dès que c'est sans danger, coupez le moteur, ne redémarrez pas."
      suite: "Appelez un garage ou l'assistance. Même consigne si la voiture affiche « Risque casse moteur »."
  note_prix: "Aucun montant ici : tant qu'on ne sait pas quelle pièce est en cause, un chiffre ne voudrait rien dire. Demandez un devis avant d'accepter."
  sommaire:
    - vers: Quatre questions pour savoir quoi faire
      libelle: Quatre questions pour décider
    - vers: Aucun voyant ne s'allume
      libelle: Sans voyant, essence ou diesel
    - vers: Un voyant est allumé
      libelle: Voyant moteur, EPC, préchauffage
    - vers: "Le moteur chauffe trop : voyant rouge, aiguille ou vapeur"
      libelle: Le moteur chauffe trop
    - vers: "Vous avez changé d'essence"
      libelle: Vous avez changé d'essence
    - vers: "Les pannes possibles, et ce qu'elles coûtent"
      libelle: Les pannes et leur prix
    - vers: "À dire au garage"
      libelle: À dire au garage
  ensuite:
    voyant-fap: "Voyant du filtre à particules allumé"
illustration:
  fichier: puissance-voyants
  alt: "Deux voyants à regarder au tableau de bord quand la voiture perd de la puissance : le voyant moteur, fixe ou clignotant, et le voyant EPC"
  legende: "Regardez d'abord le tableau de bord : voyant moteur, fixe ou clignotant, puis voyant EPC sur les voitures qui en ont un."
symptome: "La voiture accélère moins bien, peine en côte ou ne dépasse plus une certaine vitesse, avec ou sans voyant."
carburant: essence et diesel
contexte:
  - en roulant
  - à l'accélération
cout_probable:
  base_de_calcul: "Chaque cause est classée d'après la pièce la plus lourde qu'elle peut toucher (liste des pièces du site). Les causes viennent des notices lues (gestion du moteur, carburant, surchauffe) et, pour le turbo, d'un document technique d'équipementier (MAHLE). Le risque si l'on continue vient des notices Renault Clio 5 et Dacia Sandero 3 (versions essence) et Seat Ibiza : le catalyseur peut être endommagé, voire détruit."
  sources:
    - notice-dacia-sandero-3
    - notice-renault-clio-5
    - notice-seat-ibiza
    - notice-toyota-yaris
    - mahle-turbo-dommages-2024
  si_vous_continuez:
    tranche: organe
    citations:
      - source: notice-dacia-sandero-3
        emplacement: "p. 162, « Particularités des versions essence »"
        extrait: "[…] des ratés d'allumage et des à-coups au cours de la conduite ; – perte de puissance, provoquent un échauffement excessif du pot catalytique, […] peuvent amener sa destruction et entraîner des dommages thermiques sur le véhicule. Si vous constatez les anomalies de fonctionnement ci-dessus, faites effectuer par un Représentant de la marque les réparations nécessaires au plus vite."
        verdict: non, arrêt dès que possible
        urgence: immédiate
      - source: notice-renault-clio-5
        emplacement: "p. 188, « Particularités des versions essence »"
        extrait: "[…] des ratés d'allumage et des à-coups au cours de la conduite ; – perte de puissance, provoquent un échauffement excessif du pot catalytique, […] peuvent amener sa destruction et entraîner des dommages thermiques sur le véhicule. Si vous constatez les anomalies de fonctionnement ci-dessus, faites effectuer par un Représentant de la marque les réparations nécessaires au plus vite."
        verdict: non, arrêt dès que possible
        urgence: immédiate
      - source: notice-seat-ibiza
        emplacement: "p. 289, « Catalyseur »"
        extrait: "Si vous constatez une panne de combustion, une baisse de puissance ou un fonctionnement irrégulier du moteur, contactez un atelier spécialisé pour faire réviser le véhicule. En règle générale, le témoin de gaz d'échappement s'allume lorsque les symptômes décrits se produisent. […] Par ailleurs, le catalyseur risquerait d'être endommagé par surchauffe."
        verdict: non, arrêt dès que possible
        urgence: immédiate
sources:
  - notice-toyota-yaris
  - notice-dacia-sandero-3
  - notice-renault-clio-5
  - notice-seat-ibiza
  - mahle-turbo-dommages-2024
auteur: houssem-jeddou
date_publication: 2026-11-16
date_modification: 2026-11-21
date_revue: 2026-11-16
prochaine_revue: 2027-11-16
# Encadré revalidé par Houssem le 24/12/2026 à 8 h 10 : seule la ligne d'écart du voyant moteur change (Citroën ajoutée, Seat
#   alignée sur sa notice ; paquet travaux/etape-12/format-3/paquet-format-3.md, §7).
validation: 50aaa147472ba6d5fe8177b0f1a749c85cd07b0885da8761d49ebaa9003b35cc
causes:
  - cause: Allumage en panne ou bougie débranchée (essence)
    explication: "Le moteur a des ratés et donne des à-coups. Le pot catalytique chauffe trop."
    pieces:
      - bougies-d-allumage
    prix: selon la panne
  - cause: Défaut de la gestion du moteur
    explication: "Le voyant moteur est allumé. Le garage lit le code gardé par la voiture pour trouver la pièce en cause."
    pieces:
      - capteur-ou-sonde
      - calculateur
    prix: selon la panne
  - cause: Réservoir presque vide
    explication: "Le carburant arrive mal et le moteur a des ratés. Faites le plein, puis faites contrôler la voiture."
    pieces:
      - carburant-et-reamorcage
    prix: le plein
  - cause: Essence d'indice trop bas
    explication: "La perte est légère. Le bon indice, 95 ou 98, est écrit dans votre notice."
    pieces:
      - carburant-et-reamorcage
    prix: le plein
  - cause: Moteur qui surchauffe
    explication: "Le voyant de température est rouge, l'aiguille est dans le rouge, ou de la vapeur sort du capot. Il manque peut-être du liquide de refroidissement."
    pieces:
      - appoint-liquide-de-refroidissement
      - motoventilateur
    prix: selon la panne
  - cause: Turbo qui ne souffle plus assez
    explication: "Le moteur manque d'air, donc de force. Un turbo abîmé peut en être la cause."
    pieces:
      - turbo
    prix: selon la voiture
---

## Quatre questions pour savoir quoi faire

{{arbre}}

1. Que montre le voyant moteur ?
   - Il clignote : levez le pied. {{verdict:moteur-orange-clignotant}}
   - Il est orange, sans clignoter. {{verdict:moteur-orange-fixe}}
   - Il est rouge : coupez le moteur, et ne redémarrez pas. {{verdict:moteur-rouge}}
   - Il est éteint : passez à la question 2.
2. Voyez-vous le voyant de température en rouge, l'aiguille dans le rouge, un message de température, ou de la vapeur sous le capot ?
   - Oui : arrêtez-vous dès que c'est sans danger. De la vapeur ? Coupez aussi le contact et éloignez-vous. {{verdict:temperature-rouge}}
   - Non : passez à la question 3.
3. La perte est-elle légère, juste après un plein d'essence d'un indice (95, 98) plus bas que celui de votre notice ?
   - Oui : roulez à régime moyen, et rajoutez la bonne essence dès que possible. {{verdict:ligne-7}}
   - Non : passez à la question 4.
4. Essence ou diesel ?
   - Essence, voyant EPC allumé ou non : arrêtez-vous dans un endroit sûr et faites contrôler la voiture avant de repartir. {{verdict:ligne-5}}
   - Diesel : arrêtez-vous aussi dans un endroit sûr et faites contrôler la voiture avant de repartir. {{verdict:ligne-6}}

## Aucun voyant ne s'allume

### Sur une essence

Un allumage en panne, une bougie débranchée ou un réservoir vide donnent des ratés. Le pot catalytique chauffe alors trop, comme avec toute perte de puissance, et peut être détruit ({{cite:notice-renault-clio-5|p. 188}} ; {{cite:notice-dacia-sandero-3|p. 162}}). C'est pour cela qu'il ne faut pas continuer.

La notice de la Toyota Yaris est moins sévère : elle demande d'appeler un réparateur dès que possible ({{cite:notice-toyota-yaris|p. 291}}).

### Sur un diesel

Un diesel qui perd de la puissance en roulant, sans aucun voyant ? Parmi les notices lues, seule celle de la Seat Ibiza donne une consigne : montrer la voiture à un atelier, car le catalyseur peut surchauffer et s'abîmer ({{cite:notice-seat-ibiza|p. 289}}). Aucune ne parle d'un moteur en particulier, comme le 1.6 HDi 110 : suivez la consigne du diesel, en haut de la page.

### Votre moteur a un turbo

Un turbo abîmé peut souffler trop peu d'air, et le moteur manque de force. De l'huile qui s'accumule dans l'arrivée d'air peut aussi lui en faire perdre, selon le fabricant MAHLE ({{cite:mahle-turbo-dommages-2024|p. 6-7 et 10-11}}). D'autres causes sont possibles.

Au garage, le code gardé par la voiture met sur la piste : [P0299](/codes-defaut/p0299/) pour le turbo, [P0087](/codes-defaut/p0087/) pour la pression du carburant.

## Un voyant est allumé

Voyant moteur orange : la consigne de chaque marque est sur la page [voyant moteur](/voyants/moteur/). Sur un diesel, un voyant de préchauffage qui clignote signale lui aussi un défaut de la gestion du moteur ({{cite:notice-seat-ibiza|p. 289}}). Voyez alors la page [voyant de préchauffage](/voyants/prechauffage/).

{{cas:8}}

{{cas:4}}

Ces trois lettres veulent dire « Electronic Power Control ». Sur une Seat Ibiza, le voyant s'allume au contact, puis s'éteint quand le moteur tourne ({{cite:notice-seat-ibiza|p. 288}}). Les autres notices lues n'en parlent pas : sur une autre voiture, ouvrez la vôtre.

## Le moteur chauffe trop : voyant rouge, aiguille ou vapeur

Un moteur trop chaud peut perdre de la puissance ({{cite:notice-toyota-yaris|p. 322}}). Regardez le voyant et l'aiguille avant de chercher une autre panne.

{{cas:3}}

De la vapeur ou de la fumée sort du capot ? Coupez le contact, éloignez-vous de la voiture et appelez un garage ou l'assistance ({{cite:notice-renault-clio-5|p. 386}} ; {{cite:notice-dacia-sandero-3|p. 348-349}}).

Couper le moteur ou non, vérifier le bocal, repartir : tout est sur la page [moteur qui surchauffe](/moteur-qui-surchauffe/).

## Vous avez changé d'essence

{{cas:7}}

Sur une Seat Ibiza prévue pour du 98, un plein de 95 peut déjà donner une légère perte de puissance ({{cite:notice-seat-ibiza|p. 283}}). Le bon carburant est écrit dans votre notice.

## Les pannes possibles, et ce qu'elles coûtent

{{pannes}}

## À dire au garage

- Quand la voiture manque de force : en côte, à l'accélération, à froid ou à chaud.
- Si c'est venu d'un coup ou petit à petit.
- Les voyants et les messages, même ceux qui se sont éteints.
- Si elle donne aussi des à-coups : voyez la page [voiture qui broute](/voiture-qui-broute/).
- Si elle fume, et de quelle couleur : la page [fumée à l'échappement](/fumee-echappement/) dit pourquoi cela compte.

### Est-ce le « mode dégradé » ?

Aucune notice lue n'emploie ce nom. Que la voiture bride ou non son moteur, la consigne ne change pas : ce sont les voyants et l'aiguille qui décident.
