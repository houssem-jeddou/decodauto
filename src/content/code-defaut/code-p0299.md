---
# Page « code P0299 » de la vague A (étape 8, lot 4a), rédigée le 14/11/2026 et validée par Houssem le 14/11/2026.
# Passée de exemples/ à src/content par la pull request du lot 4a (règle de passage, travaux/etape-8/regle-de-passage.md).
# Les lignes de l'encadré viennent de la base voyants validée (voyant moteur orange fixe, cité avec le code par les bulletins ; clignotant,
# ajouté au format 3).
# Lot P4 de l'audit n° 2 (30/11/2026) : cas Opel Insignia (deux fiches Hella), lus le 30/11/2026 (cas Ford retiré à la
# validation de Houssem du 30/11, 16 h 10 : modèles non vendus en France) ;
# encadré inchangé ; faits nouveaux à valider par Houssem (paquet travaux/etape-12/lot-p4-p5/paquet-p4-p5.md).
# Format 3 le 30/12/2026 (demande de changement n° 51, lot 2) : mêmes title et H1 ; situation « clignote », textes, causes et cas par marque
#   récrits, jamais validés : à valider par Houssem avec le lot 2.
id: code-p0299
title: "Code P0299 : pression de turbo trop faible, peut-on rouler ?"
h1: "Code défaut P0299 : pression de suralimentation du turbo trop faible"
description: "Code P0299 : le turbo n'envoie pas assez d'air. Voyant moteur allumé, arrêtez-vous dès que c'est sans danger. Pannes possibles, prix, cas par marque."
libelle_court: Code P0299
question_decision: Puis-je continuer à rouler avec le code P0299 ?
situations:
  - voyant: moteur-orange-fixe
  - voyant: moteur-orange-clignotant
voyants:
  - moteur-orange-fixe
  - moteur-orange-clignotant
element_unique: tableau
code: P0299
libelle: Pression de suralimentation trop faible (turbocompresseur ou compresseur)
libelle_sources:
  - bulletin-audi-2013060-p0299
  - bulletin-vw-2036110-p0299
portee: generique
carburant: essence et diesel
precisions_par_marque:
  - marque: Opel Insignia 2.0 CDTI
    precision: "À partir de 2008 : perte de puissance soudaine, parfois avec le voyant moteur. Hella met en cause une fissure de la durite d'admission du turbo, à remplacer."
    sources:
      - hella-opel-insignia-2-0-cdti-p0299
  - marque: Opel Insignia 1.6
    precision: "2012 et 2013, moteur A16LET : perte de puissance, voyant allumé. Une électrovanne du turbo peut être gênée par un résidu collant ; Hella la fait remplacer."
    sources:
      - hella-opel-insignia-1-6-p0299
  - marque: Audi A3 et A4
    precision: "De 2005 à 2007, moteur 2.0 TFSI : une vanne du turbo (N249) peut être en cause. Audi la fait remplacer si sa membrane en caoutchouc est déchirée."
    sources:
      - bulletin-audi-2013060-p0299
  - marque: Audi A4, A5, A6, Q5 et TT
    precision: "2013 et 2014, moteur 2.0 TFSI : un clip qui relie la commande au turbo peut tomber. Audi en remet un neuf, sans changer le turbo."
    sources:
      - bulletin-audi-2039006-p0299
  - marque: Volkswagen Jetta et Golf
    precision: "De 2009 à 2014, moteur 2.0 TDI : manque de puissance. Volkswagen cite une durite pliée ou qui fuit, une membrane qui fuit, un tuyau d'air fissuré, un raccord qui fuit, et le logiciel. Le turbo n'est changé que si son goujon de réglage est cassé ou absent, ou si son carter a tourné."
    sources:
      - bulletin-vw-2026771-p0299
  - marque: Volkswagen Passat
    precision: "De 2012 à 2014, moteur 2.0 TDI : manque de puissance ou bruit du turbo, dont l'axe est cassé ou grippé. Volkswagen change le turbo et la pompe à huile, et fait rincer tout le circuit d'huile, pour que la panne ne revienne pas."
    sources:
      - bulletin-vw-2036110-p0299
  - marque: Buick Encore GX et Chevrolet Trailblazer
    precision: "Encore GX de 2020 à 2023, Trailblazer à partir de 2021, moteur 1.2 : bruit de ferraille au démarrage à froid. General Motors fait vérifier la commande du turbo, et remplacer le turbo si sa tringlerie est usée."
    sources:
      - bulletin-gm-23-na-058-p0299
cout_probable:
  base_de_calcul: "Chaque cause est classée d'après la pièce la plus lourde qu'elle peut toucher (liste des pièces du site). Les causes viennent des documents techniques cités : aucun des passages lus des notices d'utilisation ne parle de ce code."
  sources:
    - hella-commande-turbo
    - bulletin-audi-2013060-p0299
    - bulletin-audi-2039006-p0299
    - bulletin-vw-2026771-p0299
    - bulletin-vw-2036110-p0299
    - bulletin-gm-23-na-058-p0299
sources:
  - notice-dacia-sandero-3
  - notice-peugeot-208
  - notice-renault-clio-5
  - notice-seat-ibiza
  - notice-toyota-yaris
  - notice-citroen-c3
  - hella-commande-turbo
  - bulletin-audi-2013060-p0299
  - bulletin-audi-2039006-p0299
  - bulletin-vw-2026771-p0299
  - bulletin-vw-2036110-p0299
  - bulletin-gm-23-na-058-p0299
  - hella-opel-insignia-2-0-cdti-p0299
  - hella-opel-insignia-1-6-p0299
auteur: houssem-jeddou
date_publication: 2026-11-15
date_modification: 2026-11-30
date_revue: 2026-11-14
prochaine_revue: 2027-11-14
# Encadré de décision (question, lignes, coût probable et pièces des causes) validé par Houssem le 14/11/2026 (22 h 45),
# avec les faits du texte (paquet travaux/etape-8/paquet-lot-4a.md).
# Encadré revalidé par Houssem le 24/12/2026 à 8 h 10 : seule la ligne d'écart du voyant moteur change (Citroën ajoutée, Seat
#   alignée sur sa notice ; paquet travaux/etape-12/format-3/paquet-format-3.md, §7).
validation: 369723ae87b3da0a8b268df2282e6ea461aa16be50bedc391684ad999020ce99
causes:
  - cause: "D'abord : le diagnostic au garage"
    explication: "Le code ne dit pas quelle pièce est en cause : le garage la cherche. Un diagnostic plus poussé peut coûter davantage, demandez le prix avant."
    pieces:
      - lecture-du-code
  - cause: Fuite sur le circuit d'air
    explication: "Un tuyau fissuré ou un raccord qui fuit, entre le turbo et le moteur : l'air s'échappe."
    pieces:
      - durites-et-colliers
    prix: selon la voiture
  - cause: Commande du turbo
    explication: "Une durite, une membrane ou une électrovanne qui fuit ou se bloque : le turbo reçoit mal l'ordre de souffler plus fort."
    pieces:
      - durites-et-colliers
      - commande-de-turbo
    prix: selon la panne
  - cause: Vanne ou tringlerie du turbo
    explication: "Sur des modèles vendus aux États-Unis, Audi change une vanne ou remet un clip, sans changer le turbo."
    pieces:
      - commande-de-turbo
    prix: selon la panne
  - cause: Version du logiciel à vérifier
    explication: "Volkswagen le demande sur des diesels 2.0 TDI vendus aux États-Unis."
    pieces:
      - calculateur
    prix: selon la voiture
  - cause: Turbo usé ou cassé
    explication: "Son axe casse ou se grippe, ou sa tringlerie s'use. C'est la réparation la plus lourde de cette liste."
    pieces:
      - turbo
    prix: selon la voiture
format: 3
format3:
  en_clair: "En clair : le turbo n'envoie pas assez d'air au moteur."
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
  note_prix: "Montant relevé en décembre 2026 chez deux éditeurs. « Selon la voiture » et « selon la panne » : les prix varient trop pour donner un chiffre, demandez un devis."
  sommaire:
    - vers: Que veut dire le code P0299 ?
      libelle: Ce qu'il veut dire
    - vers: Les pannes possibles, et ce qu'elles coûtent
      libelle: Les pannes et leur prix
    - vers: Que faire avec le code P0299 ?
      libelle: Que faire, dans l'ordre
    - vers: Vous vous demandez aussi
      libelle: Symptômes, P029900
    - vers: P0299 selon la marque
      libelle: Selon la marque
  ensuite:
    perte-de-puissance: Ma voiture manque de puissance
    code-p0087: "Code P0087 : le carburant manque de pression"
illustration:
  fichier: code-p0299-circuit-turbo
  alt: "Schéma de la suralimentation : filtre à air, turbo et sa commande, échangeur, moteur et calculateur"
  legende: "Le turbo envoie l'air comprimé au moteur par l'échangeur ; sa commande règle la pression. En orange, ce que citent les causes de cette page."
---

## Que veut dire le code P0299 ?

Son nom complet : « pression de suralimentation trop faible (turbocompresseur ou compresseur) ». Le turbo pousse de l'air dans le moteur. L'ordinateur de la voiture lui demande une pression, et enregistre un défaut quand quelque chose ne suit pas ({{cite:hella-commande-turbo|« Electronic boost pressure control »}}).

C'est un code défaut générique, « DTC » en anglais : il veut dire la même chose sur toutes les marques. Il existe sur des moteurs essence comme sur des diesels.

## Les pannes possibles, et ce qu'elles coûtent

{{pannes}}

## Que faire avec le code P0299 ?

1. Le voyant moteur est allumé ? Suivez d'abord la consigne en haut de la page.
2. Au garage, demandez de regarder le turbo et sa commande après la lecture des codes ({{cite:hella-commande-turbo|section 5}}), puis de chercher une fuite sur les tuyaux d'air et les durites.
3. N'acceptez pas un turbo neuf sur la seule foi du code. Sur plusieurs modèles vendus aux États-Unis, une vanne, un clip ou une durite a suffi ({{cite:bulletin-audi-2039006-p0299|p. 2}} ; {{cite:bulletin-vw-2026771-p0299|p. 5, 6 et 11}}).
4. Si le turbo est vraiment cassé, demandez ce qui est prévu pour le circuit d'huile. Sur un modèle vendu aux États-Unis, Volkswagen le fait rincer en entier, pour que la panne ne revienne pas ({{cite:bulletin-vw-2036110-p0299|p. 3 à 5}}).

## Vous vous demandez aussi

### Quels sont les symptômes du code P0299 ?

Le voyant moteur s'allume, et la voiture manque de puissance : elle accélère mal, ou limite sa vitesse d'elle-même ({{cite:hella-commande-turbo|section 3}}).

Sur une Volkswagen Passat, le turbo peut aussi faire du bruit. Sur les Buick Encore GX et Chevrolet Trailblazer, c'est un bruit de ferraille au démarrage à froid. Ces cas viennent d'Amérique du Nord ({{cite:bulletin-vw-2036110-p0299|p. 1}} ; {{cite:bulletin-gm-23-na-058-p0299|p. 1}}).

### P0299 ou P029900 : est-ce le même code ?

Oui. Un document d'Audi écrit P029900, d'autres P0299 : c'est le même défaut, et la même marche à suivre ({{cite:bulletin-audi-2039006-p0299|p. 1}} ; {{cite:bulletin-audi-2013060-p0299|p. 1}}).

## P0299 selon la marque

Aucun document lu ne décrit de cas sur une Peugeot (1.6 HDi compris), une Citroën, une Renault (1.5 dCi compris), une Ford, une Mercedes, une Hyundai ou une Mazda. Sur votre voiture, seul le diagnostic dit d'où vient la panne.

Voici les cas que des documents techniques décrivent. Ils ne valent que pour ces modèles ; les Audi, Volkswagen, Buick et Chevrolet citées ont été vendues en Amérique du Nord.

{{marques}}
