---
# Validé par Houssem le 17/11/2026 à 15 h 05 (heure de Tunis). Étape 11 (vague C), lot C3 : page « liquide de refroidissement » (modèle fluide, format 2).
# Empreinte posée après la validation.
# Lot P1 de l'audit n° 2 : réponse directe précisée (« parmi les notices lues pour cette page »), formulation validée par
#   Houssem le 30/11/2026 (16 h 10, point V7 du paquet travaux/etape-12/lot-p1-grades-huile/paquet-p1.md) ; empreinte reposée.
# - Sources : relevé à l'écran du 17/11/2026 vers 12 h 30 (pdf.js dans Chrome ; travaux/etape-11/textes/releve-sources.md,
#   §12) : Seat Ibiza p. 297-298 ; Peugeot 208 p. 167 ; Citroën C3 p. 113 ; Renault Clio 5 phase 2 p. 334-335 et 387 ;
#   Dacia Sandero 3 p. 298, 349 et 350. Toyota Yaris : seulement la ligne de base (p. 292, 322-323).
# - Décisions du pilotage (règle 6, 17/11) : ligne de base `temperature-rouge` reprise ; liquide marron (Seat seule)
#   classé par la grille ; aucune périodicité chiffrée ; aucune couleur ni norme générale hors Seat. Après la revue
#   indépendante du 17/11 (I1 à I4) : vase vide sur la seule notice Seat, sans écart (comme la page « moteur qui
#   surchauffe ») ; Renault et Dacia classées selon le sens à la ligne 1 ; extrait Citroën C3 p. 113 relu ; durites (Toyota
#   p. 322-323, ligne de base) ; rien sur la couleur hors ce que dit Seat. Dacia : « Le moteur chauffe » en bas de p. 349
#   (PDF 351), radiateur p. 350 (PDF 352).
# - Requête principale « liquide de refroidissement » : demande de changement n° 37 (travaux/etape-11/lot-c3), proposée.
# - Le bouillonnement dans le bocal reste sur la page « moteur qui surchauffe » (une intention, une page) : le texte y
#   renvoie par la paire du plan.
# - Illustration : `liquide-refroidissement-vase`, dessinée pour cette page (travaux/etape-11/generer-illustrations.py).
# Format 3 le 30/12/2026 (demande de changement n° 51, lot 3) : mêmes title et H1 ; réponse directe, situations, texte et prix
#   récrits, jamais validés : à valider par Houssem avec le lot 3.
id: liquide-de-refroidissement
title: "Liquide de refroidissement : lequel mettre, niveau et appoint"
h1: "Liquide de refroidissement : quel liquide mettre, comment lire le niveau, que faire s'il baisse ?"
description: "Quel liquide de refroidissement mettre, où lire le niveau et comment en rajouter sans se brûler. Bocal vide, niveau qui baisse, liquide marron : que faire."
libelle_court: Liquide de refroidissement
question_decision: "Quel liquide de refroidissement mettre, et puis-je rouler s'il en manque ?"
reponse_directe: "Mettez le liquide indiqué dans votre notice, sinon demandez à un garage de la marque. Le niveau se lit moteur froid, entre MIN et MAX : s'il est bas, complétez. Bocal vide : ne démarrez pas et faites-vous dépanner."
situations:
  - situation: "Moteur froid, le niveau est proche du repère mini ou en dessous, et il reste du liquide dans le vase d'expansion"
    verdict: oui avec précautions
    urgence: immédiate
    action: "Moteur froid, faites l'appoint sans attendre jusqu'au repère maxi, sans le dépasser, avec le liquide que demande votre notice. N'ouvrez jamais le bouchon moteur chaud."
    ecart_marques: "Les notices Peugeot 208 et Citroën C3 jugent l'appoint impératif quand le niveau est proche du repère mini ou en dessous, et les notices Renault Clio 5 et Dacia Sandero 3 le demandent avant qu'il n'atteigne le mini ; la notice Seat Ibiza demande l'appoint sous le mini, sans donner de délai."
    ecart_court: "Plus stricts : Peugeot, Citroën (appoint impératif), Renault et Dacia (avant le mini). Moins strict : Seat (appoint, sans délai écrit)."
    citations:
      - source: notice-peugeot-208
        emplacement: "p. 167, « Liquide de refroidissement »"
        extrait: "Un niveau insuffisant présente des risques de dommages importants pour le moteur, il doit se situer proche du repère \"MAXI\" sans jamais le dépasser. Si le niveau est proche ou en-dessous du repère \"MINI\", il est impératif de faire un appoint."
        verdict: oui avec précautions
        urgence: immédiate
      - source: notice-citroen-c3
        emplacement: "p. 113, « Liquide de refroidissement »"
        extrait: "Le niveau de ce liquide doit se situer proche du repère \" MAXI \" sans jamais le dépasser. Si le niveau est proche ou en-dessous du repère \" MINI \", il est impératif de faire un appoint."
        verdict: oui avec précautions
        urgence: immédiate
      - source: notice-renault-clio-5
        emplacement: "p. 334-335, « Niveau liquide de refroidissement »"
        extrait: "Contact coupé et sur sol horizontal, le niveau à froid doit se situer entre les repères \"MINI\" et \"MAXI\" indiqués sur le bocal de liquide de refroidissement. Complétez ce niveau à froid avant qu'il n'atteigne le repère \"MINI\"."
        verdict: oui avec précautions
        urgence: immédiate
      - source: notice-dacia-sandero-3
        emplacement: "p. 298, « Niveau liquide de refroidissement »"
        extrait: "Contact coupé et sur sol horizontal, le niveau à froid doit se situer entre les repères \"MINI\" et \"MAXI\" indiqués sur le bocal de liquide de refroidissement. Complétez ce niveau à froid avant qu'il n'atteigne le repère \"MINI\"."
        verdict: oui avec précautions
        urgence: immédiate
      - source: notice-seat-ibiza
        emplacement: "p. 298, « Liquide de refroidissement »"
        extrait: "Faites l'appoint de liquide de refroidissement lorsque son niveau descend en dessous de la marque [min] (minimum)."
        verdict: oui avec précautions
        urgence: sous quelques jours
  - situation: "Le vase d'expansion est vide : il n'y reste plus de liquide de refroidissement"
    verdict: non, arrêt immédiat
    urgence: immédiate
    action: "Arrêtez-vous dès que vous pouvez le faire sans danger et coupez le moteur. Ne faites pas l'appoint vous-même : faites appel à un garage ou à l'assistance pour un dépannage."
    citations:
      - source: notice-seat-ibiza
        emplacement: "p. 298, « Liquide de refroidissement », appoint"
        extrait: "Faites l'appoint de liquide de refroidissement uniquement s'il en reste encore dans le vase d'expansion, sinon vous pourriez endommager le moteur. S'il n'y a plus de liquide de refroidissement dans le vase d'expansion, arrêtez-vous. Faites appel à un spécialiste en mesure de vous dépanner."
        verdict: non, arrêt immédiat
        urgence: immédiate
      - source: notice-seat-ibiza
        emplacement: "p. 298, « Liquide de refroidissement », ATTENTION"
        extrait: "Si vous manquez de liquide de refroidissement dans le vase d'expansion, garez la voiture dans un endroit sûr et arrêtez-vous. Demandez de l'aide à un technicien."
        verdict: non, arrêt immédiat
        urgence: immédiate
  - situation: "Le niveau baisse de façon anormale ou répétée, ou la voiture perd du liquide de refroidissement"
    verdict: oui avec précautions
    urgence: sous quelques jours
    action: "Vous pouvez rouler en surveillant le niveau, moteur froid, et en faisant l'appoint s'il le faut. Faites vérifier le circuit de refroidissement par le réseau de la marque ou un atelier spécialisé dans les jours qui viennent."
    citations:
      - source: notice-renault-clio-5
        emplacement: "p. 334-335, « Niveau liquide de refroidissement »"
        extrait: "En cas de baisse anormale ou répétée du niveau, consultez un Représentant de la marque."
        verdict: oui avec précautions
        urgence: sous quelques jours
      - source: notice-dacia-sandero-3
        emplacement: "p. 298, « Niveau liquide de refroidissement »"
        extrait: "En cas de baisse anormale ou répétée du niveau, consultez un Représentant de la marque."
        verdict: oui avec précautions
        urgence: sous quelques jours
      - source: notice-seat-ibiza
        emplacement: "p. 298, « Liquide de refroidissement », appoint"
        extrait: "Si vous perdez du liquide de refroidissement, rendez-vous dans un atelier spécialisé pour inspecter le système de refroidissement."
        verdict: oui avec précautions
        urgence: sous quelques jours
  - situation: "Le liquide du vase d'expansion est marron, et non lilas comme le décrit la notice Seat Ibiza"
    verdict: oui avec précautions
    urgence: immédiate
    action: "Selon la notice Seat Ibiza, le liquide a été mélangé avec un liquide inadapté : faites-le remplacer sans attendre par le réseau de la marque ou un atelier."
    citations:
      - source: notice-seat-ibiza
        emplacement: "p. 297, « Spécification du liquide de refroidissement », ATTENTION"
        extrait: "Si le liquide du vase d'expansion n'est pas de couleur lilas mais marron, par exemple, cela signifie que l'additif G12evo a été mélangé avec un liquide de refroidissement inadapté. Dans ce cas, le liquide de refroidissement devra immédiatement être remplacé."
        verdict: oui avec précautions
        urgence: immédiate
  - voyant: temperature-rouge
voyants:
  - temperature-rouge
element_unique: tableau
format: 3
format3:
  cas:
    - place: haut
      ligne: 1
      dessin: bocal-bas
      titre: "Le niveau est près du MIN, ou en dessous"
      consigne: "Moteur froid, complétez sans attendre jusqu'au MAX."
      suite: "Il doit rester un peu de liquide dans le bocal. Prenez celui qu'indique votre notice, ne dépassez pas le MAX, et n'ouvrez jamais le bouchon moteur chaud."
      lien:
        vers: Rajouter du liquide de refroidissement
        libelle: Comment en rajouter
    - place: haut
      ligne: 2
      dessin: bocal-vide
      titre: "Le bocal est vide"
      consigne: "Ne démarrez pas : faites-vous dépanner."
      suite: "Vous roulez ? Arrêtez-vous dès que c'est sans danger et coupez le moteur. N'ajoutez pas de liquide vous-même : le moteur pourrait s'abîmer. Appelez un garage ou l'assistance."
    - place: haut
      ligne: 5
      titre: "Voyant de température rouge"
      consigne: "Arrêtez-vous dès que c'est sans danger, et laissez refroidir le moteur."
      suite: "Coupez-le, sauf si votre notice dit de le laisser d'abord tourner au ralenti. Une fois froid, vérifiez le bocal. Le voyant reste allumé ou se rallume ? Ne repartez pas : appelez un garage ou l'assistance."
      lien:
        page: surchauffe-moteur
        libelle: Voir pour ma voiture
    - place: haut
      ligne: 3
      dessin: bocal-baisse
      titre: "Le niveau baisse souvent, ou la voiture perd du liquide"
      consigne: "Vous pouvez rouler. Faites vérifier le circuit au garage dans les jours qui viennent."
      suite: "D'ici là, surveillez le niveau moteur froid, et complétez-le s'il le faut. Une grosse fuite ? Ne repartez pas : appelez un garage ou l'assistance."
    - place: question
      ligne: 4
      titre: "Le liquide est devenu marron"
      consigne: "Faites-le remplacer sans attendre par un garage."
      suite: "Sur une Seat Ibiza, il est lilas à l'origine. S'il a viré au marron, c'est qu'il a été mélangé avec un liquide qui ne convient pas."
  note_prix: "Aucun montant ici : d'une voiture à l'autre, les prix varient trop pour donner un chiffre. Demandez un devis."
  sommaire:
    - vers: Quel liquide de refroidissement pour votre voiture ?
      libelle: Quel liquide mettre
    - vers: Où lire le niveau ?
      libelle: Où lire le niveau
    - vers: Rajouter du liquide de refroidissement
      libelle: En rajouter
    - vers: "Le niveau baisse : est-ce normal ?"
      libelle: Le niveau baisse
    - vers: "Rose, lilas, bleu, G12 : peut-on les mélanger ?"
      libelle: Peut-on les mélanger
    - vers: Ce que ça coûte
      libelle: Ce que ça coûte
    - vers: Vous vous demandez aussi
      libelle: "Antigel, eau, quand le changer"
  ensuite:
    surchauffe-moteur: "Le moteur surchauffe : les gestes, un par un"
    liquide-de-frein: "Vérifier le liquide de frein"
    niveau-huile: "Vérifier le niveau d'huile"
illustration:
  fichier: liquide-refroidissement-vase
  alt: "Le vase d'expansion, grand bocal translucide relié aux durites, bouchon à visser fermé, avec ses repères MAX et MIN sur la paroi : le niveau se lit moteur froid, entre les deux ; le bouchon ne s'ouvre jamais moteur chaud"
  legende: "Moteur froid, le niveau se lit sur le côté du bocal, entre MIN et MAX. Leur emplacement varie selon la voiture : voyez votre notice."
normes:
  - "Celui que demande la notice ou le réseau de votre marque : un produit agréé par les services techniques de la marque chez Renault et Dacia, un liquide homologué par Seat chez Seat"
  - "chez Seat Ibiza, de l'eau et au moins 40 % d'additif G12evo (TL-VW 774 L), sans dépasser 60 %"
  - "jamais de mélange avec un liquide non homologué (Seat Ibiza)."
comment_verifier: "Moteur froid, contact coupé et voiture à plat, dans le vase d'expansion : le niveau se situe entre les repères mini et maxi, proche du maxi sans le dépasser selon les notices Peugeot 208 et Citroën C3. N'ouvrez jamais le bouchon moteur chaud."
quand_changer:
  texte: "À l'échéance du document d'entretien de votre voiture, selon les notices Renault Clio 5 et Dacia Sandero 3 : les notices lues ne donnent aucune durée. Selon la notice Seat Ibiza, un liquide devenu marron se remplace sans attendre."
  sources:
    - notice-renault-clio-5
    - notice-dacia-sandero-3
    - notice-seat-ibiza
cout_probable:
  base_de_calcul: "La dépense va de l'appoint, que vous faites vous-même, au remplacement du liquide (entretien). Elle peut aller jusqu'au moteur, la tranche la plus lourde : selon la notice Peugeot 208, un niveau insuffisant présente des risques de dommages importants pour le moteur. En cas de fuite, la notice Toyota Yaris fait vérifier les durites et le radiateur : une durite ou un collier à changer est une réparation au garage (liste des pièces du site)."
  sources:
    - notice-peugeot-208
    - notice-seat-ibiza
  si_vous_continuez:
    tranche: organe
    citations:
      - source: notice-peugeot-208
        emplacement: "p. 167, « Liquide de refroidissement »"
        extrait: "Un niveau insuffisant présente des risques de dommages importants pour le moteur, il doit se situer proche du repère \"MAXI\" sans jamais le dépasser. Si le niveau est proche ou en-dessous du repère \"MINI\", il est impératif de faire un appoint."
        verdict: oui avec précautions
        urgence: immédiate
sources:
  - notice-peugeot-208
  - notice-citroen-c3
  - notice-renault-clio-5
  - notice-dacia-sandero-3
  - notice-seat-ibiza
  - notice-toyota-yaris
auteur: houssem-jeddou
date_publication: 2026-11-17
date_modification: 2026-11-30
date_revue: 2026-11-17
prochaine_revue: 2027-11-17
# Encadré de décision (question, réponse directe, lignes, coût probable) validé par Houssem le 17/11/2026 à 15 h 05
# (heure de Tunis), avec les faits du texte (lot C3, travaux/etape-11/lot-c3/paquet-liquide-de-refroidissement.md).
# Encadré revalidé par Houssem le 30/11/2026 à 16 h 10 (lot P1, point V7 du paquet travaux/etape-12/lot-p1-grades-huile/paquet-p1.md).
validation: 23f94cb08630f07e4940ab9f08396fa27acab61100ec0df7e3f2db249c1fbb79
causes:
  - cause: "Rajouter du liquide"
    explication: "Vous le faites vous-même, moteur froid."
    pieces:
      - appoint-liquide-de-refroidissement
    prix: le prix du bidon
  - cause: "Remplacer tout le liquide"
    explication: "À la date que donne le carnet d'entretien, ou sans attendre s'il est devenu marron."
    pieces:
      - remplacement-liquide-de-refroidissement
    prix: selon la voiture
  - cause: "Réparer une fuite"
    explication: "Une durite ou un collier à changer, par exemple."
    pieces:
      - durites-et-colliers
    prix: selon la panne
  - cause: "Un moteur abîmé par le manque de liquide"
    explication: "C'est ce que vous risquez en roulant avec trop peu de liquide, dit la notice de la Peugeot 208."
    pieces:
      - moteur
    prix: selon la panne
---

## Quel liquide de refroidissement pour votre voiture ?

Celui qu'indique sa notice. Elle ne le nomme pas ? Demandez la référence à un garage de la marque ({{cite:notice-seat-ibiza|p. 297}} ; {{cite:notice-renault-clio-5|p. 334-335}} ; {{cite:notice-dacia-sandero-3|p. 298}} ; {{cite:notice-peugeot-208|p. 167}} ; {{cite:notice-citroen-c3|p. 113}}).

{{tableau}}

| Votre voiture | Le liquide à mettre |
|---|---|
| Seat Ibiza (5e génération) | De l'eau distillée et 40 à 60 % d'additif G12evo (TL-VW 774 L), de couleur lilas |
| Renault Clio 5 (phase 2) et Dacia Sandero 3 (depuis octobre 2025) | Un produit agréé par la marque, contre le gel et contre la corrosion |
| Peugeot 208 (2e génération) et Citroën C3 (3e génération) | La notice ne le nomme pas : demandez à un garage de la marque |

## Où lire le niveau ?

Sous le capot, sur un bocal transparent qu'on appelle aussi « vase d'expansion ». Pas besoin de l'ouvrir.

{{illustration}}

1. Garez-vous à plat, coupez le contact et laissez refroidir le moteur.
2. Ouvrez le capot et cherchez le bocal : votre notice montre où il est. Gardez les mains loin du ventilateur, qui peut démarrer même contact coupé ({{cite:notice-seat-ibiza|p. 298}} ; {{cite:notice-renault-clio-5|p. 334}} ; {{cite:notice-dacia-sandero-3|p. 298}}).
3. Lisez le niveau. Il doit être entre MIN et MAX, et même près du MAX sur une Peugeot 208 ou une Citroën C3 ({{cite:notice-peugeot-208|p. 167}} ; {{cite:notice-citroen-c3|p. 113}}).

Le moteur est encore chaud ? Le niveau monte : sur une Seat Ibiza, il peut dépasser un peu le MAX ({{cite:notice-seat-ibiza|p. 298}}). Attendez qu'il refroidisse pour en être sûr.

## Rajouter du liquide de refroidissement

Seulement s'il en reste dans le bocal. S'il est vide, n'ajoutez rien : la notice de la Seat Ibiza prévient que le moteur pourrait s'abîmer ({{cite:notice-seat-ibiza|p. 298}}).

1. Attendez que le moteur soit froid, au moins une heure après l'avoir coupé ({{cite:notice-peugeot-208|p. 167}}). Le circuit est sous pression : ouvert à chaud, il peut vous brûler.
2. Couvrez le bouchon d'un chiffon, et dévissez-le doucement.
3. Versez le liquide indiqué dans votre notice, jusqu'au MAX, sans le dépasser.
4. Le niveau ne bouge plus ? Revissez bien le bouchon ({{cite:notice-seat-ibiza|p. 298}}).

N'attendez pas que le liquide passe sous le MIN : les notices des Renault Clio 5 et Dacia Sandero 3 demandent de compléter avant ({{cite:notice-renault-clio-5|p. 334}} ; {{cite:notice-dacia-sandero-3|p. 298}}). Et ne versez jamais de liquide froid dans un moteur très chaud ({{cite:notice-renault-clio-5|p. 387}} ; {{cite:notice-dacia-sandero-3|p. 350}}).

## Le niveau baisse : est-ce normal ?

Un appoint de temps en temps, oui. Sur une Peugeot 208, la notice trouve normal d'en faire un entre deux révisions ({{cite:notice-peugeot-208|p. 167}}).

S'il baisse encore et encore, ou si la voiture perd du liquide, montrez-la à un garage de la marque ou à un atelier spécialisé ({{cite:notice-renault-clio-5|p. 335}} ; {{cite:notice-dacia-sandero-3|p. 298}} ; {{cite:notice-seat-ibiza|p. 298}}). En attendant, moteur refroidi, regardez si les durites, ces tuyaux en caoutchouc, ou le radiateur fuient ({{cite:notice-toyota-yaris|p. 322-323}}).

Elle en perd beaucoup ? Par prudence, ne repartez pas : appelez un garage ou l'assistance. La notice de la Toyota Yaris demande, dans ce cas, de joindre tout de suite un concessionnaire ({{cite:notice-toyota-yaris|p. 323}}).

Le liquide bouillonne dans le bocal, ou le moteur chauffe ? Suivez la page [moteur qui surchauffe](/moteur-qui-surchauffe/), pas à pas.

## Rose, lilas, bleu, G12 : peut-on les mélanger ?

Non, pas sans savoir. Pour la Seat Ibiza, dont le liquide est lilas, la notice demande de ne pas mélanger le G12evo avec du G13, du G12++, du G12+, du G12 (rouge) ou du G11 (bleu-vert) : le circuit serait moins bien protégé contre la corrosion ({{cite:notice-seat-ibiza|p. 297}}).

Ne choisissez pas à la couleur. Parmi les notices lues, seule celle de la Seat Ibiza en parle ; les autres renvoient à la marque ou ne disent rien.

{{cas:4}}

## Ce que ça coûte

{{pannes}}

## Vous vous demandez aussi

### Antigel : jusqu'à quelle température protège-t-il ?

Cela dépend du mélange. Sur une Seat Ibiza, celui d'origine protège jusqu'à -25 °C, avec au moins 40 % d'additif. Par grand froid, on peut monter à 60 %, pas plus : au-delà, il protège et refroidit moins bien ({{cite:notice-seat-ibiza|p. 297}}).

### Peut-on mettre seulement de l'eau ?

Pas sur une Seat Ibiza : il faut au moins 40 % d'additif, même l'été. Sans assez d'antigel, le liquide peut geler par grand froid et immobiliser la voiture ({{cite:notice-seat-ibiza|p. 297}}). Pour une autre voiture, suivez sa notice.

### Quand faut-il changer le liquide de refroidissement ?

Quand votre carnet d'entretien le prévoit. Aucune notice lue ne donne de durée ni de kilométrage : celles des Renault Clio 5 et Dacia Sandero 3 renvoient à ce carnet ({{cite:notice-renault-clio-5|p. 335}} ; {{cite:notice-dacia-sandero-3|p. 298}}).
