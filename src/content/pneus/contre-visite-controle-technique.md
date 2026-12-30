---
# Validé par Houssem le 17/11/2026 à 15 h 05 (heure de Tunis). Étape 11 (vague C), lot C4 : page « contre-visite du contrôle technique » (modèle pneus et
# obligations, sujet contrôle technique, format 2). Empreinte posée après la validation.
# - Sources : arrêté du 18 juin 1991, articles 7 et 8 et annexe I, 5.2.3 (Légifrance relu à l'écran le 17/11/2026 vers
#   13 h 15 ; travaux/etape-11/textes/releve-sources.md, §14) et « C. Fonctions contrôlées » (vers 14 h 40, §16) ;
#   définitions des défaillances (article 7) et points de l'annexe I liés aux voyants : relevé de l'étape 8 (Légifrance lu
#   par Houssem le 14/11, travaux/etape-8/textes/controle-technique-releve.md) ; code de la route R323-1 (relu en entier
#   vers 13 h 50, §15).
# - Niveaux des lignes : demande de changement n° 36 (proposée), réécrite après la revue indépendante du lot C4 : règle 1
#   (gravité de l'article 7 : majeure → Non, ne poursuivez pas votre trajet ; critique → Non, arrêtez-vous
#   immédiatement), règle 2 (un délai légal n'est pas une autorisation de rouler), règle 3 (plus de contrôle valable :
#   R323-1).
# - Aucun texte relu ne dit comment rejoindre un garage après un résultat défavorable : la page ne l'affirme pas.
# - Le bloc « Dépannage sur autoroute » s'affiche selon la demande de changement n° 10 (pages à verdict d'arrêt) : inchangé.
# - Illustration : `contre-visite-delais`, dessinée pour cette page (travaux/etape-11/generer-illustrations.py).
# Format 3 le 30/12/2026 (demande de changement n° 51, lot 3) : mêmes title et H1 ; réponse directe, situations, texte et prix
#   récrits, jamais validés : à valider par Houssem avec le lot 3.
# - Points vérifiés, contre-visite, validité après une contre-visite favorable, rappel « stop drive » : Service-Public, fiche F2878 (relue le 30/12/2026).
id: contre-visite-controle-technique
title: "Contre-visite contrôle technique : délai de deux mois, validité"
h1: "Contrôle technique défavorable : peut-on rouler, et quel délai pour la contre-visite ?"
description: "Vous avez deux mois pour faire réparer et passer la contre-visite, sans rouler avec le défaut. Résultats S et R, délai dépassé, points vérifiés et prix."
libelle_court: Contre-visite
question_decision: "Contrôle technique défavorable : puis-je encore rouler, et dans quel délai faire la contre-visite ?"
reponse_directe: "Vous avez deux mois pour faire réparer et passer la contre-visite. Ce délai n'autorise pas à rouler avec le défaut : ne démarrez pas avant la réparation."
situations:
  - situation: "Résultat défavorable pour défaillances majeures (S), sans défaillance critique"
    verdict: non, arrêt dès que possible
    urgence: immédiate
    action: "Ne poursuivez pas votre trajet avec ces défaillances : faites-les réparer, puis passez la contre-visite dans les deux mois qui suivent le contrôle."
    citations:
      - source: arrete-1991-06-18-controle-technique
        emplacement: "article 7, définition des défaillances majeures"
        extrait: "susceptibles de compromettre la sécurité du véhicule, d'avoir une incidence négative sur l'environnement, ou de mettre en danger les autres usagers de la route"
        verdict: non, arrêt dès que possible
        urgence: immédiate
      - source: arrete-1991-06-18-controle-technique
        emplacement: "article 7, résultats du contrôle"
        extrait: "un résultat défavorable pour défaillances majeures (S), en l'absence de défaillance critique et lorsqu'il est constaté au moins une défaillance majeure. Dans ce cas, la validité du contrôle est de deux mois à compter de la date du contrôle technique périodique"
        verdict: non, arrêt dès que possible
        urgence: immédiate
  - situation: "Résultat défavorable pour défaillances critiques (R)"
    verdict: non, arrêt immédiat
    urgence: immédiate
    action: "Ne roulez pas avec ces défaillances : faites appel à un garage ou à l'assistance pour les faire réparer, puis passez la contre-visite dans les deux mois qui suivent le contrôle."
    citations:
      - source: arrete-1991-06-18-controle-technique
        emplacement: "article 7, définition des défaillances critiques"
        extrait: "un danger direct et immédiat pour la sécurité routière ou ayant une incidence grave sur l'environnement"
        verdict: non, arrêt immédiat
        urgence: immédiate
      - source: arrete-1991-06-18-controle-technique
        emplacement: "article 7, résultats du contrôle"
        extrait: "un résultat défavorable pour défaillances critiques (R) lorsqu'il est constaté au moins une défaillance critique. Dans ce cas, la validité du contrôle est limitée au jour du contrôle."
        verdict: non, arrêt immédiat
        urgence: immédiate
  - situation: "Les deux mois sont passés sans contre-visite"
    verdict: non, arrêt dès que possible
    urgence: immédiate
    action: "Le contrôle n'est plus valable : ne roulez pas avec la voiture. Il faut repasser un contrôle technique complet, et non plus une contre-visite."
    citations:
      - source: arrete-1991-06-18-controle-technique
        emplacement: "article 7"
        extrait: "Tout résultat défavorable entraîne l'obligation de réalisation d'une contre-visite, qui ne peut être réalisée que dans le délai de deux mois après le contrôle technique périodique tel que défini à l'article 5, faute de quoi un nouveau contrôle technique périodique est à réaliser."
        verdict: non, arrêt dès que possible
        urgence: immédiate
      - source: code-de-la-route-r323-1
        emplacement: "article R323-1"
        extrait: "Tout propriétaire d'un véhicule mentionné au présent chapitre n'est autorisé à le mettre ou le maintenir en circulation qu'après un contrôle technique ayant vérifié qu'il est en bon état de marche et en état satisfaisant d'entretien."
        verdict: non, arrêt dès que possible
        urgence: immédiate
element_unique: tableau
format: 3
format3:
  cas:
    - place: haut
      ligne: 1
      dessin: pv-s
      titre: "Résultat S : défaillance majeure"
      consigne: "Ne démarrez pas avec ce défaut : faites-le réparer."
      suite: "Passez ensuite la contre-visite, dans les deux mois qui suivent le contrôle."
      lien:
        vers: "Défaillances majeures (S) : peut-on rouler pendant les deux mois ?"
        libelle: Pourquoi ne pas rouler
    - place: haut
      ligne: 2
      dessin: pv-r
      titre: "Résultat R : défaillance critique"
      consigne: "Ne démarrez pas : appelez un garage ou l'assistance."
      suite: "Ne roulez pas avec ce défaut, le danger est immédiat. Faites réparer, puis passez la contre-visite dans les deux mois qui suivent le contrôle."
    - place: haut
      ligne: 3
      dessin: calendrier-passe
      titre: "Les deux mois sont passés sans contre-visite"
      consigne: "Ne démarrez pas : le contrôle n'est plus valable."
      suite: "Ne roulez pas avec la voiture avant d'avoir refait un contrôle complet. Une contre-visite ne suffit plus."
  note_prix: "Montants relevés en décembre 2026 chez deux éditeurs au moins. Pour la réparation, demandez un devis à partir du procès-verbal."
  sommaire:
    - vers: "Résultat du contrôle : ce que vous pouvez faire"
      libelle: "A, S ou R : que faire"
    - vers: "Défaillances majeures (S) : peut-on rouler pendant les deux mois ?"
      libelle: Rouler avec un S
    - vers: "Défaillance critique (R) : peut-on encore rouler ?"
      libelle: Rouler avec un R
    - vers: Délai de contre-visite dépassé
      libelle: Délai dépassé
    - vers: "Contre-visite refusée : peut-on en faire plusieurs ?"
      libelle: Contre-visite refusée
    - vers: "Que contrôle la contre-visite, et où la faire ?"
      libelle: Où aller, avec quels papiers
    - vers: Ce que ça coûte
      libelle: Ce que ça coûte
    - vers: Les points de contrôle
      libelle: Les points de contrôle
    - vers: "Défaillance mineure, majeure ou critique : quelle différence ?"
      libelle: Mineure, majeure, critique
    - vers: Rouler sans contrôle technique valable
      libelle: L'amende
  ensuite:
    controle-technique-voiture-neuve: "Contrôle technique : quand passer le prochain ?"
    usure-des-pneus: "Vos pneus sont-ils trop usés ?"
sujet: controle-technique
texte_reference:
  nature: legifrance
  reference: "Arrêté du 18 juin 1991 relatif à la mise en place et à l'organisation du contrôle technique des véhicules dont le poids n'excède pas 3,5 tonnes, articles 7 et 8 (versions en vigueur depuis le 20/05/2018 et le 27/03/2022)"
  source: arrete-1991-06-18-controle-technique
defaillances:
  - niveau: mineure
    signification: "Rien de notable pour la sécurité ou l'environnement. S'il n'y a que cela, le résultat reste favorable (A)."
  - niveau: majeure
    signification: "Elle peut compromettre la sécurité de la voiture, nuire à l'environnement ou mettre les autres en danger. Résultat S."
  - niveau: critique
    signification: "Un danger direct et immédiat sur la route, ou une atteinte grave à l'environnement. Résultat R : le contrôle ne vaut que le jour même."
contre_visite:
  delai: "Dans les deux mois qui suivent le contrôle"
  demarche: "Faites réparer, puis présentez de nouveau la voiture. Il reste une défaillance majeure ou critique ? Une autre contre-visite se fait dans les mêmes deux mois. Ce délai n'autorise pas à rouler avec le défaut."
illustration:
  fichier: contre-visite-delais
  alt: "Frise du jour du contrôle à deux mois après : avec des défaillances majeures (S), deux mois pour réparer et passer la contre-visite ; avec une défaillance critique (R), le contrôle ne vaut que le jour même. Après deux mois, c'est un contrôle complet"
  legende: "Les deux mois se comptent depuis le jour du contrôle, avec un S comme avec un R. Ils servent à réparer et à repasser, pas à rouler avec le défaut."
cout_probable:
  base_de_calcul: "La dépense est la contre-visite, dont chaque centre fixe le prix, et la réparation des défaillances que liste le procès-verbal, de la plus légère à la plus lourde. Exemples de défaillances majeures de l'annexe I : des pneus usés jusqu'à l'indicateur d'usure, des plaquettes usées jusqu'à la marque minimale, un airbag ou un ABS signalé en défaut."
  sources:
    - arrete-1991-06-18-controle-technique
  montants:
    - amende-controle-technique
sources:
  - arrete-1991-06-18-controle-technique
  - code-de-la-route-r323-1
  - code-de-la-route-r323-22
  - code-de-procedure-penale-r49
  - service-public-controle-technique
auteur: houssem-jeddou
date_publication: 2026-11-17
date_modification: 2026-12-30
date_revue: 2026-11-17
prochaine_revue: 2027-05-17
# Encadré de décision (question, réponse directe, lignes, coût probable) validé par Houssem le 17/11/2026 à 15 h 05
# (heure de Tunis), avec les faits du texte (lot C4, travaux/etape-11/lot-c4/paquet-contre-visite-controle-technique.md).
validation: 70cef562289e036bcb503b4c70fb171fb175ecf315603146a3c5a92c914a94ac
causes:
  - cause: "La contre-visite"
    explication: "Chaque centre fixe ses prix et doit les afficher à l'entrée."
    pieces:
      - contre-visite
  - cause: "Des pneus usés"
    explication: "Prix de deux pneus, posés : les deux d'un même essieu. Sur une grosse voiture, comptez plus."
    pieces:
      - pneus
  - cause: "Des plaquettes de frein usées"
    explication: "Prix pour les deux roues avant, disques compris. Des plaquettes seules coûtent moins cher ; sur une grosse voiture, comptez plus."
    pieces:
      - plaquettes-et-disques
  - cause: "Un voyant ABS ou airbag allumé"
    explication: "Le garage cherche d'abord la panne avec son appareil de diagnostic."
    pieces:
      - bloc-abs
      - module-d-airbag
    prix: selon la panne
---

## Résultat du contrôle : ce que vous pouvez faire

Regardez la lettre du résultat sur le procès-verbal, la feuille que le centre vous a remise.

{{tableau}}

| Résultat | Ce que vous pouvez faire | Le contrôle vaut |
|---|---|---|
| A, favorable | Rouler. Pas de contre-visite, même avec des défaillances mineures | Deux ans |
| S, défaillance majeure | Faire réparer avant de reprendre la route, puis passer la contre-visite | Deux mois |
| R, défaillance critique | Ne pas rouler. Faire réparer, puis passer la contre-visite dans les deux mois | Le jour même |
| S à la contre-visite | Faire réparer avant de reprendre la route, puis repasser une contre-visite | Les mêmes deux mois |
| R à la contre-visite | Ne pas rouler. Faire réparer, puis repasser une contre-visite dans les mêmes deux mois | Le jour même |
| Les deux mois sont passés | Ne plus rouler. Refaire un contrôle complet | Plus rien |

Les deux mois se comptent depuis le premier contrôle ({{cite:arrete-1991-06-18-controle-technique|articles 7 et 8}}). Les deux ans aussi, même si la voiture n'est acceptée qu'à la contre-visite ({{cite:code-de-la-route-r323-22|article R323-22, I}} ; {{cite:service-public-controle-technique|contre-visite}}).

## Défaillances majeures (S) : peut-on rouler pendant les deux mois ?

Non. Une défaillance majeure peut compromettre la sécurité de la voiture, nuire à l'environnement ou mettre les autres en danger ({{cite:arrete-1991-06-18-controle-technique|article 7}}). Le contrôle reste valable deux mois, mais ce délai sert à réparer et à repasser, pas à rouler avec le défaut.

Un voyant est allumé, ou la notice de votre voiture parle de ce défaut ? Suivez la consigne la plus prudente.

### Comment amener la voiture au garage ?

Aucun des textes relus ne le dit. Demandez-le au centre de contrôle, ou au garage qui fera la réparation.

## Défaillance critique (R) : peut-on encore rouler ?

Non. C'est un danger direct et immédiat sur la route, ou une atteinte grave à l'environnement ({{cite:arrete-1991-06-18-controle-technique|article 7}}).

Une seule suffit pour avoir un R, et le contrôle ne vaut alors que le jour même. La contre-visite, elle, se fait dans les deux mois.

Depuis le 1er janvier 2026, un rappel grave jamais fait donne aussi un R, par exemple pour un airbag Takata. C'est le cas quand le constructeur a classé la voiture « stop drive », ce qui veut dire « ne roulez plus ». Elle ne peut alors plus circuler dès le lendemain du contrôle, tant qu'elle n'est pas réparée ({{cite:service-public-controle-technique|points vérifiés}}).

## Délai de contre-visite dépassé

Il faut refaire un contrôle technique complet. L'arrêté ne prévoit aucune tolérance, même pour un jour ({{cite:arrete-1991-06-18-controle-technique|article 7}}).

Ce nouveau contrôle est défavorable lui aussi ? Vous avez de nouveau deux mois pour la contre-visite.

## Contre-visite refusée : peut-on en faire plusieurs ?

Oui, tant que les deux mois ne sont pas passés. Il reste une défaillance majeure ou critique ? Faites-la réparer avant de reprendre la route, puis présentez de nouveau la voiture ({{cite:arrete-1991-06-18-controle-technique|article 8}}).

## Que contrôle la contre-visite, et où la faire ?

Elle ne reprend pas tout le contrôle. Le contrôleur choisit les points d'après les défaillances déjà constatées, et vérifie qu'elles sont réparées ({{cite:service-public-controle-technique|contre-visite}}).

Vous pouvez changer de centre. Apportez l'original du procès-verbal et la carte grise ({{cite:arrete-1991-06-18-controle-technique|article 8}} ; {{cite:service-public-controle-technique|contre-visite}}). Sans l'original, si le centre ne peut pas non plus consulter les données du premier contrôle, il faut refaire un contrôle complet.

## Ce que ça coûte

{{pannes}}

## Les points de contrôle

Le contrôle porte sur 133 points, rangés en neuf familles : l'identification de la voiture, les freins, la direction, la visibilité, les feux et l'équipement électrique, les roues, les pneus et la suspension, le châssis, les autres équipements comme les ceintures, et les nuisances (pollution, bruit) ({{cite:service-public-controle-technique|points vérifiés}} ; {{cite:arrete-1991-06-18-controle-technique|annexe I, C}}).

Certains défauts se repèrent avant d'y aller :

| Ce que le contrôleur constate | Défaillance |
|---|---|
| Un voyant qui signale une panne : [ABS ou ESP](/voyants/abs-esp/), [airbag](/voyants/airbag/), [direction](/voyants/direction/) | Majeure |
| Un défaut important du moteur, lu sur la prise de diagnostic ([voyant moteur](/voyants/moteur/)) | Majeure |
| Un pneu usé jusqu'au [témoin d'usure](/usure-des-pneus/), ou gravement abîmé | Majeure |
| Un pneu plus usé que la limite légale, ou dont la corde se voit | Critique |
| Des plaquettes de frein usées jusqu'à la marque minimale | Majeure |
| Des plaquettes si usées que cette marque ne se voit plus | Critique |

Ces exemples viennent de l'annexe I de l'arrêté ({{cite:arrete-1991-06-18-controle-technique|annexe I, points 1.1.13, 1.6.1, 2.6.1, 5.2.3, 7.1.6, 7.12.1, 8.2.12 et 8.2.22}}).

## Défaillance mineure, majeure ou critique : quelle différence ?

Le contrôleur classe chaque défaut selon ses conséquences. Seules les défaillances majeures et critiques imposent une contre-visite ({{cite:arrete-1991-06-18-controle-technique|article 7}}).

{{loi}}

## Rouler sans contrôle technique valable

{{montant:amende-controle-technique}}. La voiture peut aussi être immobilisée. Elle peut même être mise en fourrière si vous ne la présentez pas au contrôle, ou si vous ne faites pas les réparations demandées ({{cite:code-de-la-route-r323-1|article R323-1}}).

Vous cherchez la date du prochain contrôle ? Voyez la page [date du contrôle technique](/controle-technique-voiture-neuve/).
