---
# Page de la vague B, étape 10, lot B4 (rédaction ouverte par la validation de la porte 10 le 16/11/2026, 19 h 26).
# Validée par Houssem le 17/11/2026 à 7 h 39 (« Je valide tout ! Fais le necessaire », sur la ligne de validation de
# travaux/etape-10/paquet-lot-b4-fin.md) ; empreinte posée et passage de exemples/ à src/content par la pull request
# du lot B4 (règle de passage).
# - Extraits relus mot pour mot le 16/11/2026 : travaux/etape-10/textes/autres-pannes-verification.md (Toyota p. 36,
#   242, 291 et 335 ; Seat p. 213, 290 et 297-298 ; Peugeot p. 165). Ligne de pression d'huile reprise de la base.
# - Corrigée après la revue indépendante du 16/11/2026 (non relue depuis) : ligne 2 au niveau « Non, ne poursuivez pas
#   votre trajet » (fuite dangereuse de monoxyde de carbone, Toyota p. 242 ; grille, principe 3), avec la consigne propre
#   à l'odeur (Toyota p. 36) et son écart ; actions des lignes 4 et 6 ramenées à leurs citations ; cause « carburant
#   inapproprié » à la tranche du moteur ; pièce existante « tuyau ou joint d'échappement » ; ventilateur moteur coupé.
# - Claquement, sifflement du turbo, poussoirs, injecteurs : aucune source de première main n'en donne la cause ni la
#   conduite à tenir propre ; la page applique la consigne générale (Toyota p. 291) et le dit.
# - Illustration dessinée pour le site : bruit-normal-ou-pas (travaux/etape-10/generer-illustrations-b4.py).
# Format 3 le 30/12/2026 (demande de changement n° 51, lot 2) : mêmes title et H1 ; situations, questions, pannes et textes
#   récrits, jamais validés : à valider par Houssem avec le lot 2.
id: bruit-moteur
title: "Bruit moteur anormal : claquement, cliquetis, que faire ?"
h1: "Mon moteur fait un bruit : normal, ou faut-il s'arrêter ?"
description: "Bruit moteur au démarrage, claquement, cliquetis, sifflement : les bruits normaux, ceux qui demandent un garage, et quand vous arrêter tout de suite."
libelle_court: Bruit moteur
question_decision: "Mon moteur fait un bruit anormal : puis-je continuer à rouler ?"
situations:
  - voyant: huile-pression-rouge
  - situation: "Le bruit de l'échappement change, ou une odeur de gaz d'échappement entre dans l'habitacle"
    verdict: non, arrêt dès que possible
    urgence: immédiate
    action: "Ouvrez les vitres, puis arrêtez-vous dans un endroit sûr : le bruit peut signaler une fuite dangereuse de monoxyde de carbone. Ne repartez, vitres ouvertes, que jusqu'au garage le plus proche, pour faire vérifier l'échappement immédiatement."
    ecart_marques: "La notice Toyota Yaris signale, pour un bruit d'échappement qui change, une fuite dangereuse possible de monoxyde de carbone ; pour une odeur de gaz d'échappement dans l'habitacle, elle demande d'ouvrir les vitres et de faire vérifier la voiture dès que possible."
    ecart_court: "Plus strict : Toyota, bruit d'échappement (monoxyde de carbone). Moins strict : Toyota, odeur dans l'habitacle (vérifier dès que possible)."
    citations:
      - source: notice-toyota-yaris
        emplacement: "p. 242, « Votre véhicule nécessite-t-il des réparations ? »"
        extrait: "Modification du bruit d'échappement (cela peut indiquer une fuite dangereuse de monoxyde de carbone. Conduisez avec les vitres ouvertes et faites vérifier le système d'échappement immédiatement.)"
        verdict: non, arrêt dès que possible
        urgence: immédiate
      - source: notice-toyota-yaris
        emplacement: "p. 36, gaz d'échappement : odeur de gaz d'échappement dans le véhicule"
        extrait: "[…] ouvrez les vitres et faites vérifier le véhicule dès que possible"
        verdict: oui avec précautions
        urgence: immédiate
  - situation: "Le moteur fait un cliquetis ou un autre bruit anormal"
    verdict: oui avec précautions
    urgence: immédiate
    action: "Faites vérifier la voiture dès que possible par un garage. Si un voyant s'allume, c'est sa consigne qui s'applique."
    citations:
      - source: notice-toyota-yaris
        emplacement: "p. 291, 7.2.2 « Si vous pensez qu'il y a un problème », symptômes audibles : « Cliquetis ou autres bruits anormaux du moteur »"
        extrait: "Si vous remarquez l'un des symptômes suivants, votre véhicule a probablement besoin d'un réglage ou d'une réparation. Contactez dès que possible un concessionnaire ou un réparateur Toyota agréé, ou tout autre réparateur qualifié."
        verdict: oui avec précautions
        urgence: immédiate
  - situation: "Au démarrage à froid, le moteur est un peu plus bruyant pendant un court moment"
    verdict: oui
    urgence: aucune
    action: "C'est normal, s'il ne dure qu'un court moment."
    citations:
      - source: notice-seat-ibiza
        emplacement: "p. 213, « Démarrer le moteur », Nota"
        extrait: "Lors du démarrage du moteur à froid, les bruits peuvent brièvement augmenter. Ce phénomène est normal et il n'y a donc pas lieu de s'inquiéter."
        verdict: oui
        urgence: aucune
  - situation: "De légers cliquetis, très brefs, en accélérant ou en montée"
    verdict: oui
    urgence: aucune
    action: "C'est normal s'ils restent légers et brefs. S'ils durent ou reviennent souvent, voyez la ligne du cliquetis anormal."
    citations:
      - source: notice-toyota-yaris
        emplacement: "p. 335, « Informations relatives au carburant »"
        extrait: "Vous pouvez occasionnellement entendre de légers cliquetis pendant un temps très court lorsque vous accélérez ou conduisez dans une montée. Cela est normal et il n'y a aucune raison de s'inquiéter."
        verdict: oui
        urgence: aucune
  - situation: "Pendant la régénération du filtre à particules : bruit, odeur et ralenti plus élevé"
    verdict: oui
    urgence: aucune
    action: "C'est normal pendant la régénération. Si le voyant du filtre à particules est allumé, suivez sa consigne."
    citations:
      - source: notice-seat-ibiza
        emplacement: "p. 290, « Filtre à particules »"
        extrait: "Pendant la régénération, du bruit, des odeurs et un régime de ralenti élevé peuvent se produire."
        verdict: oui
        urgence: aucune
voyants:
  - huile-pression-rouge
element_unique: arbre-de-decision
format: 3
format3:
  cas:
    - place: haut
      ligne: 1
      titre: "Un bruit, et le voyant d'huile rouge allumé"
      consigne: "Arrêtez-vous dès que c'est sans danger et coupez le moteur."
      suite: "Vérifiez le niveau d'huile. Même s'il est bon, ne repartez pas : appelez un garage ou l'assistance."
    - place: haut
      ligne: 2
      dessin: echappement
      titre: "Le bruit de l'échappement change, ou ça sent les gaz à bord"
      consigne: "Ouvrez les vitres, puis arrêtez-vous dans un endroit sûr."
      suite: "Du monoxyde de carbone, un gaz dangereux, fuit peut-être. Ne repartez que jusqu'au garage le plus proche, vitres ouvertes, pour faire vérifier l'échappement immédiatement."
    - place: haut
      ligne: 3
      dessin: moteur
      titre: "Un cliquetis, un claquement, un sifflement"
      consigne: "Faites vérifier la voiture dès que possible par un garage."
      suite: "D'ici là, surveillez le tableau de bord. Un voyant s'allume ? Suivez sa consigne."
      lien:
        vers: "Cliquetis, claquement, sifflement : que dire au garage ?"
        libelle: Quoi lui dire
    - place: haut
      ligne: 4
      dessin: froid
      titre: "Un peu plus de bruit au démarrage à froid, un court moment"
      consigne: "C'est normal."
      suite: "Un claquement, un cliquetis ou un bruit qui dure n'en fait pas partie : faites vérifier la voiture dès que possible."
    - place: question
      ligne: 5
      titre: "Un léger cliquetis, très bref, en accélérant ou en côte"
      consigne: "C'est normal s'il reste léger et bref."
      suite: "Il dure, ou revient souvent ? Faites vérifier la voiture dès que possible par un garage."
    - place: question
      ligne: 6
      titre: "Du bruit pendant que le filtre à particules se nettoie"
      consigne: "C'est normal."
      suite: "Il peut aussi y avoir une odeur, et un ralenti plus élevé. Le voyant du filtre est allumé ? Suivez sa consigne."
  note_prix: "Aucun montant ici : tant qu'on ne sait pas d'où vient le bruit, un chiffre ne voudrait rien dire. Demandez un devis avant d'accepter."
  sommaire:
    - vers: Quatre questions pour savoir quoi faire
      libelle: Quatre questions pour décider
    - vers: "Cliquetis, claquement, sifflement : que dire au garage ?"
      libelle: Que dire au garage
    - vers: Les bruits normaux
      libelle: Les bruits normaux
    - vers: "Les pannes possibles, et ce qu'elles coûtent"
      libelle: Les pannes possibles
    - vers: Vous vous demandez aussi
      libelle: Moteur froid, ventilateur, essence
  ensuite:
    niveau-huile: "Vérifier le niveau d'huile"
    moteur-puretech: "Moteur PureTech : rappels et courroie"
illustration:
  fichier: bruit-normal-ou-pas
  alt: "Deux colonnes : les bruits que les notices jugent normaux, et ceux qui demandent une vérification"
  legende: "À gauche, les bruits que les notices jugent normaux. À droite, ceux à faire vérifier."
symptome: "Le moteur fait un bruit inhabituel : cliquetis, claquement, sifflement, ou bruit d'échappement qui change."
carburant: essence et diesel
contexte:
  - au démarrage
  - à l'accélération
  - au ralenti
cout_probable:
  base_de_calcul: "Chaque cause est classée d'après la pièce la plus lourde qu'elle peut toucher (liste des pièces du site). Les notices lues décrivent surtout les bruits normaux ; pour un bruit anormal, elles ne nomment pas la pièce en cause, et la tranche retenue est la plus lourde."
  sources:
    - notice-seat-ibiza
    - notice-toyota-yaris
sources:
  - notice-toyota-yaris
  - notice-seat-ibiza
  - notice-peugeot-208
auteur: houssem-jeddou
date_publication: 2026-11-16
date_modification: 2026-11-21
date_revue: 2026-11-16
prochaine_revue: 2027-11-16
validation: 9e0425ec7131c3306be33c028895a7d78610358ffad0cd79cb8b6690e6f2166c
causes:
  - cause: Rien d'anormal
    explication: "Le moteur est froid, ou le filtre à particules se nettoie."
    pieces:
      - fonctionnement-normal
    prix: rien à payer
  - cause: Échappement percé ou défait
    explication: "Le bruit change, et les gaz peuvent entrer dans la voiture. À faire vérifier immédiatement."
    pieces:
      - tuyau-ou-joint-d-echappement
    prix: selon la voiture
  - cause: Une pièce du moteur usée ou cassée
    explication: "Un cliquetis ou un claquement qui dure peut en être le signe. Seul le garage peut dire laquelle."
    pieces:
      - moteur
    prix: selon la panne
---

## Quatre questions pour savoir quoi faire

{{arbre}}

1. Le voyant d'huile rouge est-il allumé ?
   - Oui : arrêtez-vous et coupez le moteur. {{verdict:huile-pression-rouge}}
   - Non : passez à la question 2.
2. Le bruit vient-il de l'échappement, ou sentez-vous les gaz dans la voiture ?
   - Oui : ouvrez les vitres et arrêtez-vous dans un endroit sûr. Ne repartez que jusqu'au garage le plus proche, vitres ouvertes. {{verdict:ligne-2}}
   - Non : passez à la question 3.
3. Le moteur est-il seulement un peu plus bruyant au démarrage à froid, un court moment ?
   - Oui : c'est normal. {{verdict:ligne-4}}
   - Non, ou c'est un claquement : passez à la question 4.
4. Est-ce un léger cliquetis, très bref, en accélérant ou en côte ?
   - Oui : c'est normal. {{verdict:ligne-5}}
   - Non, ou il dure : faites vérifier la voiture dès que possible. {{verdict:ligne-3}}

## Cliquetis, claquement, sifflement : que dire au garage ?

Injecteur, poussoir, support moteur, turbo : essence ou diesel, les notices lues ne disent pas quelle pièce fait quel bruit. Celle de la Toyota Yaris demande, pour tout bruit anormal du moteur, d'appeler un réparateur dès que possible ({{cite:notice-toyota-yaris|p. 291 et p. 335}}).

Aidez-le à trouver plus vite :

- **Quand** : au ralenti, en accélérant, à froid, à chaud.
- **Comment** : une fois par tour de moteur, sans arrêt, ou de temps en temps.
- **Où** : sous le capot, sous la voiture, d'un seul côté.
- **Depuis quand**, et ce qui s'est passé avant : vidange, plein, choc.

Voiture à l'arrêt, enregistrez le bruit avec votre téléphone : il ne reviendra peut-être pas devant le garagiste.

Votre turbo siffle sans perte de puissance ? Même consigne : faites-le vérifier dès que possible.

### Le bruit vient de l'échappement

Un échappement qui change de bruit peut laisser fuir du monoxyde de carbone ({{cite:notice-toyota-yaris|p. 242}}). Ce gaz n'a ni couleur ni odeur, et peut tuer ({{cite:notice-seat-ibiza|p. 213}}). Même sans bruit, si vous sentez les gaz à bord, ouvrez les vitres et faites vérifier la voiture ({{cite:notice-toyota-yaris|p. 36}}).

## Les bruits normaux

{{cas:5}}

C'est la notice de la Toyota Yaris qui le dit ({{cite:notice-toyota-yaris|p. 335}}).

{{cas:6}}

La notice de la Seat Ibiza prévient de ces trois signes ({{cite:notice-seat-ibiza|p. 290}}).

### Le ventilateur tourne encore, moteur coupé

C'est prévu : il peut démarrer même contact coupé ({{cite:notice-peugeot-208|p. 165}} ; {{cite:notice-seat-ibiza|p. 297-298}}). Sur une Seat Ibiza, cela arrive aussi après un nettoyage du filtre à particules ({{cite:notice-seat-ibiza|p. 290}}). N'approchez pas les mains.

Il fait un bruit inhabituel ? Aucune notice lue ne décrit ce cas : demandez l'avis d'un professionnel.

## Les pannes possibles, et ce qu'elles coûtent

{{pannes}}

## Vous vous demandez aussi

### Comment rouler avec un moteur froid ?

Partez tout de suite, mais en douceur. Tant qu'il est froid, évitez les hauts régimes et les fortes accélérations : le moteur peut casser ({{cite:notice-seat-ibiza|p. 213}}).

### Est-ce que l'essence peut faire cliqueter le moteur ?

Aucune notice lue ne l'affirme. Celle de la Toyota Yaris demande une essence sans plomb d'indice 95 ou plus, et prévient qu'un mauvais carburant peut abîmer le moteur ({{cite:notice-toyota-yaris|p. 335}}). Le vôtre est écrit dans votre notice.
