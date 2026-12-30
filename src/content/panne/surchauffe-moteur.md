---
# Page de la vague B, étape 10, lot B3 (rédaction ouverte par la validation de la porte 10 le 16/11/2026, 19 h 26).
# Validée par Houssem le 17/11/2026 à 7 h 39 (« Je valide tout ! Fais le necessaire », sur la ligne de validation de
# travaux/etape-10/paquet-lot-b3-fin.md) ; empreinte posée et passage de exemples/ à src/content par la pull request
# du lot B3 (règle de passage).
# - Extraits relus mot pour mot le 16/11/2026 (pdf.js dans Chrome) : travaux/etape-10/textes/autres-pannes-verification.md
#   (Renault p. 386-387, Dacia p. 348-349 : même tableau mot pour mot, Seat p. 298 et 290, Peugeot p. 165 et 167,
#   Citroën p. 113, Toyota p. 242 et 291). Toyota p. 291 : le relevé ne donne la liste des symptômes qu'en résumé ;
#   l'extrait mot pour mot du symptôme est celui de la p. 242 (lecture des pages Toyota à confirmer : voir le paquet).
# - Corrigée le 16/11/2026 après la revue indépendante (travaux/etape-10/paquet-lot-b3-fin.md, encadré « Revue indépendante »).
# - Pièces à créer dans data/couts.json avec le lot : motoventilateur (réparation), joint-de-culasse (organe).
# - Illustration dessinée pour le site : refroidissement-bocal (travaux/etape-10/generer-illustrations-b3.py).
# Format 3 le 30/12/2026 (demande de changement n° 51, lot 2) : mêmes title et H1 ; situations, questions, tableau, pannes et textes
#   récrits, jamais validés : à valider par Houssem avec le lot 2.
id: surchauffe-moteur
title: "Moteur qui surchauffe : que faire, et peut-on rouler ?"
h1: "Mon moteur surchauffe : faut-il s'arrêter, et que vérifier ?"
description: "Moteur qui surchauffe, voyant de température rouge ou vapeur : arrêtez-vous. Couper le moteur ou non selon la voiture, vérifier le bocal, les causes."
libelle_court: Moteur qui surchauffe
question_decision: "Mon moteur surchauffe : puis-je continuer à rouler ?"
situations:
  - voyant: temperature-rouge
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
  - situation: "Le liquide de refroidissement bouillonne dans le bocal"
    verdict: non, arrêt immédiat
    urgence: immédiate
    action: "Arrêtez le moteur. Faites appel à un garage ou à l'assistance."
    citations:
      - source: notice-renault-clio-5
        emplacement: "p. 387, « Anomalies de fonctionnement », « Sur route », « Bouillonnement dans le bocal de liquide de refroidissement »"
        extrait: "Panne mécanique : joint de culasse détérioré. Arrêtez le moteur. Faites appel à un Représentant de la marque."
        verdict: non, arrêt immédiat
        urgence: immédiate
      - source: notice-dacia-sandero-3
        emplacement: "p. 348-349, « Anomalies de fonctionnement », « Sur route », « Bouillonnement dans le bocal de liquide de refroidissement »"
        extrait: "Panne mécanique : joint de culasse détérioré. Arrêtez le moteur. Faites appel à un Représentant de la marque."
        verdict: non, arrêt immédiat
        urgence: immédiate
  - situation: "Moteur froid, le bocal du liquide de refroidissement est vide"
    verdict: non, arrêt immédiat
    urgence: immédiate
    action: "Ne roulez pas et ne faites pas l'appoint : faites appel à un garage ou à l'assistance pour vous dépanner."
    citations:
      - source: notice-seat-ibiza
        emplacement: "p. 298, « Liquide de refroidissement », appoint"
        extrait: "Faites l'appoint de liquide de refroidissement uniquement s'il en reste encore dans le vase d'expansion, sinon vous pourriez endommager le moteur. S'il n'y a plus de liquide de refroidissement dans le vase d'expansion, arrêtez-vous. Faites appel à un spécialiste en mesure de vous dépanner"
        verdict: non, arrêt immédiat
        urgence: immédiate
  - situation: "Moteur froid, le niveau du liquide de refroidissement est proche du repère mini ou en dessous"
    verdict: oui avec précautions
    urgence: immédiate
    action: "Faites l'appoint moteur froid, avec le liquide préconisé par votre notice, sans dépasser le repère maxi."
    citations:
      - source: notice-peugeot-208
        emplacement: "p. 167, « Liquide de refroidissement moteur »"
        extrait: "Un appoint de ce liquide entre deux révisions est normal. Le contrôle et l'appoint doivent être faits moteur froid. Un niveau insuffisant présente des risques de dommages importants pour le moteur […] Si le niveau est proche ou en-dessous du repère \"MINI\", il est impératif de faire un appoint."
        verdict: oui avec précautions
        urgence: immédiate
      - source: notice-citroen-c3
        emplacement: "p. 113, « Liquide de refroidissement moteur »"
        extrait: "Un appoint de ce liquide entre deux révisions est normal. Le contrôle et l'appoint doivent être faits moteur froid. Un niveau insuffisant présente des risques de dommages importants pour le moteur […] Si le niveau est proche ou en-dessous du repère \"MINI\", il est impératif de faire un appoint."
        verdict: oui avec précautions
        urgence: immédiate
  - situation: "La température du liquide de refroidissement reste au-dessus de la normale, sans alerte rouge"
    verdict: oui avec précautions
    urgence: immédiate
    action: "Faites vérifier la voiture dès que possible par un garage."
    ecart_marques: "La notice Toyota Yaris donne deux délais pour ce signe : dès que possible dans sa rubrique « Si vous pensez qu'il y a un problème » (p. 291) ; sans délai écrit dans « Votre véhicule nécessite-t-il des réparations ? » (p. 242)."
    ecart_court: "Plus strict : Toyota p. 291 (réparateur dès que possible). Moins strict : Toyota p. 242 (réparation, sans délai écrit)."
    citations:
      - source: notice-toyota-yaris
        emplacement: "p. 291, 7.2.2 « Si vous pensez qu'il y a un problème »"
        extrait: "Si vous remarquez l'un des symptômes suivants, votre véhicule a probablement besoin d'un réglage ou d'une réparation. Contactez dès que possible un concessionnaire ou un réparateur Toyota agréé, ou tout autre réparateur qualifié."
        verdict: oui avec précautions
        urgence: immédiate
      - source: notice-toyota-yaris
        emplacement: "p. 242, « Votre véhicule nécessite-t-il des réparations ? »"
        extrait: "Soyez attentif aux variations de performances et aux signaux sonores, ainsi qu'aux indications informant qu'une réparation s'avère nécessaire. Voici quelques indices importants : […] Température du liquide de refroidissement du moteur continuellement supérieure à la normale"
        verdict: oui avec précautions
        urgence: sous quelques jours
voyants:
  - temperature-rouge
element_unique: arbre-de-decision
format: 3
format3:
  cas:
    - place: haut
      ligne: 1
      titre: "Voyant de température rouge, ou aiguille dans le rouge"
      consigne: "Arrêtez-vous dès que c'est sans danger, et laissez refroidir le moteur."
      suite: "Faut-il le couper tout de suite ? Cela dépend de la voiture. Une fois froid, vérifiez le bocal. Le voyant reste allumé ou se rallume ? Ne repartez pas : appelez un garage ou l'assistance."
      lien:
        vers: "Couper le moteur, ou le laisser tourner ?"
        libelle: Voir pour ma voiture
    - place: haut
      ligne: 2
      dessin: capot
      titre: "De la vapeur ou de la fumée sort du capot"
      consigne: "Arrêtez-vous dès que c'est sans danger, coupez le contact et éloignez-vous de la voiture."
      suite: "N'ouvrez pas le capot tant que ça fume. Appelez un garage ou l'assistance."
    - place: haut
      ligne: 6
      dessin: cadran
      titre: "L'aiguille reste plus haut que d'habitude, sans voyant"
      consigne: "Faites vérifier la voiture dès que possible par un garage."
      suite: "En attendant, surveillez-la. Elle entre dans le rouge, ou le voyant s'allume ? Arrêtez-vous dès que c'est sans danger."
    - place: question
      ligne: 4
      titre: "Il est vide"
      consigne: "Ne démarrez pas, et n'ajoutez pas de liquide."
      suite: "Remplir un bocal vide peut abîmer le moteur. Appelez un garage ou l'assistance pour vous dépanner."
    - place: question
      ligne: 5
      titre: "Le niveau est bas, mais il reste du liquide"
      consigne: "Faites l'appoint sans attendre, moteur froid."
      suite: "Prenez le liquide que demande votre notice, et ne dépassez pas le repère maxi."
    - place: question
      ligne: 3
      titre: "Le liquide bouillonne"
      consigne: "Arrêtez-vous, coupez le moteur et ne repartez pas."
      suite: "Le joint de culasse est peut-être abîmé : c'est une grosse panne. Appelez un garage ou l'assistance."
  note_prix: "Aucun montant ici : d'une voiture à l'autre, les prix varient trop pour donner un chiffre. Demandez un devis avant d'accepter, et un second pour un joint de culasse."
  sommaire:
    - vers: Quatre questions pour savoir quoi faire
      libelle: Quatre questions pour décider
    - vers: "Couper le moteur, ou le laisser tourner ?"
      libelle: Couper le moteur, ou non
    - vers: "Moteur froid : que montre le bocal ?"
      libelle: Vérifier le bocal
    - vers: Peut-on repartir ?
      libelle: Peut-on repartir ?
    - vers: "Voyant bleu, rouge, ou qui clignote"
      libelle: Ce que dit le voyant
    - vers: "Les pannes possibles, et ce qu'elles coûtent"
      libelle: Les pannes possibles
  ensuite:
    fumee-echappement: "Fumée à l'échappement : ce que dit sa couleur"
    perte-de-puissance: "La voiture n'avance plus : perte de puissance"
    voyants: "Tous les voyants du tableau de bord"
illustration:
  fichier: refroidissement-bocal
  alt: "Le bocal du liquide de refroidissement, son bouchon et ses deux repères, mini et maxi"
  legende: "Lisez le niveau moteur froid, entre les deux repères. N'ouvrez jamais le bouchon à chaud."
symptome: "Le voyant de température s'allume en rouge, l'aiguille monte dans la zone rouge, ou de la vapeur sort du capot."
carburant: essence et diesel
contexte:
  - en roulant
  - moteur chaud
cout_probable:
  base_de_calcul: "Chaque cause est classée d'après la pièce la plus lourde qu'elle peut toucher (liste des pièces du site). Les causes viennent des notices lues : leur tableau des anomalies et leurs rubriques sur le liquide de refroidissement."
  sources:
    - notice-renault-clio-5
    - notice-dacia-sandero-3
    - notice-peugeot-208
    - notice-citroen-c3
    - notice-seat-ibiza
    - notice-toyota-yaris
sources:
  - notice-renault-clio-5
  - notice-dacia-sandero-3
  - notice-peugeot-208
  - notice-citroen-c3
  - notice-seat-ibiza
  - notice-toyota-yaris
auteur: houssem-jeddou
date_publication: 2026-11-16
date_modification: 2026-11-21
date_revue: 2026-11-16
prochaine_revue: 2027-11-16
validation: 949bba7c0c0ef41f809bff797235cb9743892660f0c76685f5acb394595c758c
causes:
  - cause: "Il manque du liquide"
    explication: "Un petit appoint entre deux révisions est normal. S'il en manque beaucoup, il y a peut-être une fuite."
    pieces:
      - appoint-liquide-de-refroidissement
    prix: le prix du bidon
  - cause: "Une fuite"
    explication: "Une durite ou le radiateur laisse partir le liquide. C'est au garage de la trouver."
    pieces:
      - durites-et-colliers
    prix: selon la panne
  - cause: "Le ventilateur ne tourne plus"
    explication: "C'est lui qui refroidit le liquide quand le moteur est chaud. S'il tombe en panne, le moteur chauffe."
    pieces:
      - motoventilateur
    prix: selon la voiture
  - cause: "Le joint de culasse est abîmé"
    explication: "Le liquide bouillonne dans le bocal. C'est la réparation la plus lourde de cette page."
    pieces:
      - joint-de-culasse
    prix: selon la voiture
  - cause: "Un court-circuit"
    explication: "Il peut faire sortir de la fumée du capot, même si le moteur ne chauffe pas."
    pieces:
      - faisceau-et-connecteurs
    prix: selon la panne
---

## Quatre questions pour savoir quoi faire

{{arbre}}

1. De la vapeur ou de la fumée sort-elle du capot ?
   - Oui : arrêtez-vous, coupez le contact et éloignez-vous, sans ouvrir le capot. {{verdict:ligne-2}}
   - Non : passez à la question 2.
2. Le voyant de température est-il rouge, ou l'aiguille dans le rouge ?
   - Oui : arrêtez-vous et laissez refroidir le moteur, puis passez à la question 4. Le voyant reste allumé ou se rallume : ne repartez pas. {{verdict:temperature-rouge}}
   - Non : passez à la question 3.
3. Sans rien ouvrir, voyez-vous le liquide bouillonner dans le bocal ?
   - Oui : coupez le moteur. {{verdict:ligne-3}}
   - Non : passez à la question 4.
4. Moteur froid, que montre le bocal ?
   - Il est vide : ne démarrez pas. {{verdict:ligne-4}}
   - Le niveau est bas : faites l'appoint. {{verdict:ligne-5}}
   - Le niveau est bon, mais l'aiguille reste plus haut que d'habitude : faites vérifier la voiture. {{verdict:ligne-6}}
   - Tout est normal : surveillez le voyant et l'aiguille. S'ils signalent encore une surchauffe, reprenez à la question 1.

## Couper le moteur, ou le laisser tourner ?

Cela dépend de la voiture. Une fois garé :

| Votre voiture | Que faire du moteur |
|---|---|
| Peugeot 208 (2e génération) | Coupez le contact |
| Citroën C3 (3e génération) | Coupez le contact |
| Seat Ibiza (5e génération) | Coupez le moteur |
| Toyota Yaris (depuis 2020) | Coupez la climatisation, puis le moteur |
| Renault Clio 5 (phase 2) | L'aiguille est elle aussi dans le rouge ? Coupez-le. Sinon, laissez-le tourner au ralenti une ou deux minutes, puis coupez-le si le voyant ne redevient pas bleu |
| Dacia Sandero 3 (depuis octobre 2025) | L'aiguille est elle aussi dans le rouge ? Coupez-le. Sinon, laissez-le tourner au ralenti une ou deux minutes, puis coupez-le si le voyant ne s'éteint pas et ne redevient pas bleu |

Laissez-le ensuite refroidir ({{cite:notice-peugeot-208|p. 13}} ; {{cite:notice-citroen-c3|p. 9-10}} ; {{cite:notice-seat-ibiza|p. 89}} ; {{cite:notice-toyota-yaris|p. 323}} ; {{cite:notice-renault-clio-5|p. 139 et 387}} ; {{cite:notice-dacia-sandero-3|p. 111 et 349}}).

Dans trois cas, coupez toujours le moteur, quelle que soit la voiture :

- **de la vapeur ou de la fumée sort du capot** : coupez le contact et éloignez-vous ({{cite:notice-renault-clio-5|p. 386}} ; {{cite:notice-dacia-sandero-3|p. 349}}) ;
- **le liquide bouillonne dans le bocal** : appelez un garage ou l'assistance ({{cite:notice-renault-clio-5|p. 387}} ; {{cite:notice-dacia-sandero-3|p. 349}}) ;
- **« Risque casse moteur » s'affiche** : ne redémarrez pas ({{cite:notice-renault-clio-5|p. 125}} ; {{cite:notice-dacia-sandero-3|p. 102}}).

Votre voiture n'est pas dans la liste ? Suivez sa notice. Si vous ne l'avez pas avec vous, coupez le moteur : quatre des six notices lues le demandent tout de suite.

## Moteur froid : que montre le bocal ?

Attendez au moins une heure après avoir coupé le moteur ({{cite:notice-peugeot-208|p. 167}} ; {{cite:notice-citroen-c3|p. 113}}). N'ouvrez jamais le bouchon à chaud : le circuit est sous pression, et vous pourriez vous brûler ({{cite:notice-seat-ibiza|p. 298}}).

Voiture à plat, contact coupé, le niveau se lit sur le côté du bocal, entre les repères mini et maxi ({{cite:notice-seat-ibiza|p. 298}}).

{{cas:4}}

{{cas:5}}

Quel liquide choisir ? La réponse est sur la page [liquide de refroidissement](/liquide-de-refroidissement/). Et ne versez jamais de liquide froid dans un moteur très chaud ({{cite:notice-renault-clio-5|p. 387}}).

{{cas:3}}

### Le niveau baisse d'une fois sur l'autre

Un petit appoint entre deux révisions est normal ({{cite:notice-peugeot-208|p. 167}} ; {{cite:notice-citroen-c3|p. 113}}). S'il baisse beaucoup, faites vérifier le circuit de refroidissement ({{cite:notice-peugeot-208|p. 165}} ; {{cite:notice-seat-ibiza|p. 298}}).

## Peut-on repartir ?

Seulement si le voyant est éteint, le moteur froid et le niveau bon. Il reste allumé ou se rallume ? Ne repartez pas.

Sur une Renault Clio 5 ou une Dacia Sandero 3, si vous avez dû couper le moteur, appelez un représentant de la marque, même quand il a refroidi ({{cite:notice-renault-clio-5|p. 139}} ; {{cite:notice-dacia-sandero-3|p. 111}}).

Sur une Toyota Yaris, regardez aussi si le ventilateur du radiateur tourne. Sinon, coupez aussitôt le moteur et appelez un réparateur ({{cite:notice-toyota-yaris|p. 323}}).

Par prudence, faites aussi chercher la cause, même si votre notice ne le demande pas.

## Voyant bleu, rouge, ou qui clignote

- **Bleu au démarrage** : c'est normal sur une Renault Clio 5 ou une Dacia Sandero 3 ({{cite:notice-renault-clio-5|p. 139}} ; {{cite:notice-dacia-sandero-3|p. 111}}).
- **Rouge** : le moteur est trop chaud, ou il manque du liquide ({{cite:notice-seat-ibiza|p. 89}}).
- **Rouge et clignotant**, sur une Seat Ibiza : le système de refroidissement est en panne ({{cite:notice-seat-ibiza|p. 89}}). La consigne est la même : arrêtez-vous.

### L'aiguille monte, puis redescend

Sur une Seat Ibiza, elle peut monter en roulant, quand il fait très chaud et que le moteur force. C'est normal tant que le voyant ne s'allume pas ({{cite:notice-seat-ibiza|p. 89}}).

Une perte de puissance peut aussi être un signe de surchauffe ({{cite:notice-toyota-yaris|p. 322}}).

## Les pannes possibles, et ce qu'elles coûtent

Essence ou diesel : les notices lues citent les mêmes causes.

{{pannes}}
