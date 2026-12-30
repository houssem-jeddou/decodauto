---
# Page « code P0420 » de la vague A (étape 8, lot 4a), rédigée le 14/11/2026 et validée par Houssem le 14/11/2026.
# Passée de exemples/ à src/content par la pull request du lot 4a (règle de passage, travaux/etape-8/regle-de-passage.md).
# Les lignes de l'encadré viennent de la base voyants validée (voyant moteur orange fixe, cité avec le code par les bulletins ; clignotant, ajouté au format 3).
# Format 3 le 30/12/2026 (demande de changement n° 51, lot 2) : mêmes title et H1 ; situation « clignote », textes, causes et cas par marque
#   récrits, jamais validés : à valider par Houssem avec le lot 2.
id: code-p0420
title: "Code P0420 : rendement du catalyseur trop bas, peut-on rouler ?"
h1: "Code défaut P0420 : rendement du catalyseur inférieur au seuil (ligne 1)"
description: "Code P0420 : le catalyseur nettoie mal les gaz. Voyant allumé, arrêtez-vous dès que c'est sans danger. Pannes possibles, prix, contrôle technique."
libelle_court: Code P0420
question_decision: Puis-je continuer à rouler avec le code P0420 ?
situations:
  - voyant: moteur-orange-fixe
  - voyant: moteur-orange-clignotant
voyants:
  - moteur-orange-fixe
  - moteur-orange-clignotant
element_unique: tableau
code: P0420
libelle: Rendement du catalyseur inférieur au seuil (ligne 1)
libelle_sources:
  - ross-tech-p0420
  - bulletin-audi-2038434-p0420
portee: generique
carburant: essence
precisions_par_marque:
  - marque: Audi Q7
    precision: "De 2007 à 2011, moteur 3.6 FSI : Audi met en cause le logiciel du calculateur, à mettre à jour."
    sources:
      - bulletin-audi-2038434-p0420
  - marque: Volkswagen Atlas
    precision: "2018 et 2019, moteur 3.6 : Volkswagen remplace le catalyseur par une pièce plus durable et met le logiciel à jour, avant toute autre recherche."
    sources:
      - bulletin-vw-2058261-p0420
  - marque: Kia Optima, Sorento et Sportage
    precision: "De 2011 à 2016 selon le modèle, moteur 2.4 GDI : le code apparaît surtout dans une longue descente, en frein moteur. Kia met le logiciel à jour, et remplace aussi le collecteur d'échappement si le pré-catalyseur qu'il contient fonctionne mal."
    sources:
      - bulletin-kia-eng160-p0420
  - marque: Toyota Tacoma
    precision: "2010, moteur 2TR-FE : bruit de ferraille à l'accélération, voyant moteur allumé. Toyota remplace le tuyau d'échappement avant, qui porte le catalyseur."
    sources:
      - bulletin-toyota-t-sb-0161-13-p0420
  - marque: Ford Police Interceptor
    precision: "De 2016 à 2019 (voiture de police), moteur 3.7 : Ford remplace le catalyseur abîmé et reprogramme le calculateur."
    sources:
      - bulletin-ford-19-2366-p0420
cout_probable:
  base_de_calcul: "Chaque cause est classée d'après la pièce la plus lourde qu'elle peut toucher (liste des pièces du site). Les causes viennent des documents techniques cités : aucun des passages lus des notices d'utilisation ne parle de ce code."
  sources:
    - ross-tech-p0420
    - hella-sonde-lambda
    - bulletin-toyota-t-sb-0161-13-p0420
    - bulletin-kia-eng160-p0420
    - bulletin-audi-2038434-p0420
    - bulletin-vw-2058261-p0420
    - bulletin-ford-19-2366-p0420
sources:
  - notice-dacia-sandero-3
  - notice-peugeot-208
  - notice-renault-clio-5
  - notice-seat-ibiza
  - notice-toyota-yaris
  - notice-citroen-c3
  - ross-tech-p0420
  - hella-sonde-lambda
  - bulletin-toyota-t-sb-0161-13-p0420
  - bulletin-kia-eng160-p0420
  - bulletin-audi-2038434-p0420
  - bulletin-vw-2058261-p0420
  - bulletin-ford-19-2366-p0420
  - arrete-1991-06-18-controle-technique
auteur: houssem-jeddou
date_publication: 2026-11-15
date_modification: 2026-11-21
date_revue: 2026-11-14
prochaine_revue: 2027-11-14
# Encadré de décision (question, lignes, coût probable et pièces des causes) validé par Houssem le 14/11/2026 (22 h 45),
# avec les faits du texte (paquet travaux/etape-8/paquet-lot-4a.md).
# Encadré revalidé par Houssem le 24/12/2026 à 8 h 10 : seule la ligne d'écart du voyant moteur change (Citroën ajoutée, Seat
#   alignée sur sa notice ; paquet travaux/etape-12/format-3/paquet-format-3.md, §7).
validation: 5b2ac9c01813ab32f278c5733de07a836b6166fef6e138d4b2baf49ed1228809
causes:
  - cause: "D'abord : le diagnostic au garage"
    explication: "Le code ne dit pas quelle pièce est en cause : le garage la cherche. Un diagnostic plus poussé peut coûter davantage, demandez le prix avant."
    pieces:
      - lecture-du-code
  - cause: Fuite à l'admission ou à l'échappement
    explication: "Une durite ou un joint qui fuit peut suffire à déclencher le code. À faire vérifier avant de changer le catalyseur."
    pieces:
      - durites-et-colliers
      - tuyau-ou-joint-d-echappement
    prix: selon la voiture
  - cause: Sonde lambda, ou sa commande
    explication: "C'est elle qui surveille le catalyseur. Si elle vieillit, le code peut venir d'elle : le garage peut la tester."
    pieces:
      - sonde-lambda
      - faisceau-et-connecteurs
    prix: selon la voiture
  - cause: Logiciel à mettre à jour
    explication: "Audi et Kia ont réglé ainsi ce défaut sur certains modèles, d'après des documents publiés aux États-Unis. Demandez au réseau de votre marque si une mise à jour existe pour votre voiture."
    pieces:
      - calculateur
    prix: selon la voiture
  - cause: Catalyseur usé ou abîmé
    explication: "En vieillissant, il stocke moins bien l'oxygène, et nettoie moins bien les gaz. Sur certaines voitures, c'est plus cher."
    pieces:
      - catalyseur
format: 3
format3:
  en_clair: "En clair : le catalyseur, qui nettoie les gaz d'échappement, ne fait plus assez bien son travail."
  cas:
    - place: haut
      ligne: 1
      titre: Voyant moteur orange, fixe
      consigne: "Arrêtez-vous dès que c'est sans danger. La suite dépend de votre voiture."
      suite: "Ne repartez que si votre notice le permet, prudemment et droit au garage ; sinon, appelez un garage ou l'assistance."
      lien:
        page: voyant-moteur
        libelle: Choisir ma voiture
    - place: haut
      ligne: 2
      titre: Voyant moteur qui clignote
      consigne: "Levez le pied et arrêtez-vous dès que c'est sans danger."
      suite: "Le catalyseur peut être détruit. Ne repartez que si votre notice le permet, à bas régime et jusqu'au garage le plus proche ; sinon, appelez un garage ou l'assistance."
  note_prix: "Montants relevés en décembre 2026 chez deux éditeurs au moins, pièce et main-d'œuvre comprises. « Selon la voiture » : les prix varient trop pour donner un chiffre, demandez un devis."
  sommaire:
    - vers: Que veut dire le code P0420 ?
      libelle: Ce qu'il veut dire
    - vers: Les pannes possibles, et ce qu'elles coûtent
      libelle: Les pannes et leur prix
    - vers: Comment résoudre le code P0420 ?
      libelle: Comment le résoudre
    - vers: Vous vous demandez aussi
      libelle: Symptômes, contrôle technique
    - vers: P0420 selon la marque
      libelle: Selon la marque
  ensuite:
    moteur-puretech: "Moteur 1.2 PureTech : ce qu'il faut savoir"
    voyant-fap: Le voyant du filtre à particules s'est allumé
    nettoyer-fap: Nettoyer le filtre à particules
illustration:
  fichier: code-p0420-ligne-echappement
  alt: "Schéma de la ligne d'échappement : moteur, sonde avant, catalyseur, sonde après, les deux sondes reliées au calculateur"
  legende: "La sonde placée après le catalyseur mesure sa capacité à stocker l'oxygène ; le calculateur compare les deux sondes. En orange, ce que citent les causes de cette page."
---

## Que veut dire le code P0420 ?

Deux sondes entourent le catalyseur : une avant, une après. Quand elles mesurent presque la même chose, c'est que le catalyseur ne stocke plus assez d'oxygène, par exemple parce qu'il a vieilli. L'ordinateur de la voiture enregistre alors ce code ({{cite:hella-sonde-lambda|« Lambda sensor function »}}).

C'est un code défaut générique, « DTC » en anglais : il veut dire la même chose sur toutes les marques. Les documents lus parlent tous de moteurs essence ; ils ne disent pas s'il existe sur un diesel.

« Ligne 1 » désigne un côté du moteur, quand il a deux échappements. Pour l'autre côté, le même défaut s'appelle P0430 ({{cite:bulletin-ford-19-2366-p0420|titre et p. 1}}).

## Les pannes possibles, et ce qu'elles coûtent

{{pannes}}

## Comment résoudre le code P0420 ?

1. Le voyant moteur est allumé ? Suivez d'abord la consigne en haut de la page.
2. N'achetez pas un catalyseur tout de suite : le code ne dit pas quelle pièce est en cause. Demandez au garage de vérifier aussi les fuites et les sondes ({{cite:ross-tech-p0420|rubrique « Possible Solutions »}}).
3. Demandez aussi s'il existe un nouveau logiciel pour votre voiture. Plusieurs constructeurs ont corrigé ce défaut ainsi, seul ou avec un catalyseur neuf ({{cite:ross-tech-p0420|rubrique « Special Notes »}}).
4. Une fois la réparation faite, un essai sur route confirme que tout est rentré dans l'ordre ({{cite:bulletin-toyota-t-sb-0161-13-p0420|« Repair Procedure »}}).

## Vous vous demandez aussi

### Quels sont les symptômes du code P0420 ?

Le voyant moteur allumé, dans presque tous les cas décrits. Sur un modèle, il y a aussi un bruit de ferraille à l'accélération, qui vient du catalyseur.

### Catalyseur défectueux : quelles conséquences ?

Le voyant reste allumé, et le contrôle technique peut le relever. Si le voyant clignote, c'est plus pressant : selon les notices des Peugeot 208 et Seat Ibiza, le catalyseur risque alors d'être détruit ou abîmé ({{cite:notice-peugeot-208|p. 15}} ; {{cite:notice-seat-ibiza|p. 288}}).

### Code P0420 et contrôle technique : ça passe ?

Sur une voiture essence, le contrôleur lit l'ordinateur de bord. Une simple anomalie compte comme défaillance mineure. Un dysfonctionnement important, ou un catalyseur visiblement défectueux, est une défaillance majeure : il faut réparer, puis passer une contre-visite dans les deux mois ({{cite:arrete-1991-06-18-controle-technique|annexe I, points 8.2.11 et 8.2.12}} ; {{cite:arrete-1991-06-18-controle-technique|article 7}}).

Le texte ne dit pas dans quel cas se range le code P0420. Mieux vaut chercher la panne avant le rendez-vous.

## P0420 selon la marque

Aucun document lu ne décrit de cas sur une Peugeot, une Citroën, une Renault, une Nissan ou un moteur 1.2 PureTech. Sur votre voiture, seul le diagnostic dit d'où vient la panne.

Voici ceux que des constructeurs ont décrits, dans des documents publiés aux États-Unis. Ils ne valent que pour ces modèles, mais ils le montrent bien : le catalyseur n'est pas toujours en cause.

{{marques}}
