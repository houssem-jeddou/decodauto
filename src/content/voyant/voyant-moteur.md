---
# Page « voyant moteur » de la vague A (modèle de page voyant ; exemple du livrable 6.6a, complété au lot 2 le
# 14/11/2026 et validé par Houssem le 14/11/2026). Passée de exemples/ à src/content par la pull request du lot 2
# (règle de passage, travaux/etape-8/regle-de-passage.md). Les lignes de l'encadré viennent de la base voyants validée.
# Format 3 le 23/12/2026 (essai de la demande de changement n° 49, travaux/etape-12/demande-changement-49.md) : mêmes title,
# H1, situations et verdicts ; textes, causes et consignes par voiture réécrits, validés par Houssem le 24/12/2026 à 8 h 10
# (paquet travaux/etape-12/format-3/paquet-format-3.md).
id: voyant-moteur
title: "Voyant moteur orange allumé : peut-on rouler ? Que faire ?"
h1: "Voyant moteur orange, fixe ou clignotant : que faire ?"
description: "Voyant moteur allumé : arrêtez-vous dès que c'est sans danger. La suite pour une 208, C3, Clio 5, Sandero 3, Ibiza ou Yaris, les pannes et leur prix."
libelle_court: Voyant moteur
question_decision: Puis-je continuer à rouler avec le voyant moteur allumé ?
situations:
  - voyant: moteur-orange-fixe
  - voyant: moteur-orange-clignotant
  - voyant: moteur-rouge
voyants:
  - moteur-orange-fixe
  - moteur-orange-clignotant
  - moteur-rouge
cout_probable:
  base_de_calcul: "Chaque cause est classée d'après la pièce la plus lourde qu'elle peut toucher (liste des pièces du site). Le risque si l'on continue vient des notices Peugeot 208 et Seat Ibiza : le catalyseur peut être endommagé quand le voyant clignote."
  sources:
    - notice-peugeot-208
    - notice-seat-ibiza
  si_vous_continuez:
    tranche: organe
    citations:
      - voyant: moteur-orange-clignotant
        source: notice-peugeot-208
        emplacement: "p. 15, « Système d'autodiagnostic moteur » ; renvoi (2) p. 13"
      - voyant: moteur-orange-clignotant
        source: notice-seat-ibiza
        emplacement: "p. 288, « Gestion du moteur et système d'épuration des gaz d'échappement », Témoins"
sources:
  - notice-dacia-sandero-3
  - notice-peugeot-208
  - notice-renault-clio-5
  - notice-seat-ibiza
  - notice-toyota-yaris
  - notice-citroen-c3
  - arrete-1991-06-18-controle-technique
  - hella-controle-sonde-lambda
  - hella-vanne-egr-electrique
element_unique: tableau
auteur: houssem-jeddou
date_publication: 2026-11-03
date_modification: 2026-12-24
date_revue: 2026-11-14
prochaine_revue: 2027-11-14
# Encadré de décision (question, lignes, coût probable et pièces des causes) validé par Houssem le 03/11/2026 (17 h 32),
# avec les faits du texte (paquet travaux/etape-6/paquet-6.6a-voyant-moteur.md).
# Encadré revalidé par Houssem le 24/12/2026 à 8 h 10 (paquet travaux/etape-12/format-3/paquet-format-3.md, §1 à §3 : consignes, causes et prix du format 3).
validation: 30522850ad94eac2a1afb53800894e613c044e8d64fbbb725dc4f03d6657e04a
causes:
  - cause: "D'abord : lire le code au garage"
    explication: "C'est la première étape. Un diagnostic plus poussé peut coûter davantage : demandez le prix avant."
    pieces:
      - lecture-du-code
  - cause: Sonde lambda, ou son câblage
    explication: "Elle mesure l'oxygène dans les gaz d'échappement. En panne, la voiture consomme plus ou manque de puissance."
    pieces:
      - sonde-lambda
      - faisceau-et-connecteurs
    prix: selon la voiture
  - cause: Vanne EGR encrassée ou bloquée
    explication: "Elle renvoie une partie des gaz d'échappement dans le moteur. Bloquée, elle donne un ralenti irrégulier, un manque de puissance ou, sur un diesel, de la fumée noire."
    pieces:
      - vanne-egr
    prix: selon la voiture
  - cause: Catalyseur
    explication: "Il nettoie les gaz d'échappement. C'est lui qui risque de casser si vous roulez avec le voyant qui clignote. Sur certaines voitures, c'est plus cher."
    pieces:
      - catalyseur
  - cause: Réservoir complètement vide
    explication: "Sur certaines Toyota Yaris. Une fois le plein fait, le voyant s'éteint après plusieurs trajets ; sinon, contactez un réparateur dès que possible."
    pieces:
      - carburant-et-reamorcage
    prix: le plein
  - cause: Injection, surchauffe ou moteur abîmé
    explication: "Voyant rouge, ou STOP avec « Risque casse moteur »."
    pieces:
      - injecteurs
      - moteur
    prix: selon la panne
format: 3
format3:
  cas:
    - place: haut
      ligne: 1
      titre: Voyant orange fixe
      consigne: "Arrêtez-vous dès que c'est sans danger. La suite dépend de votre voiture."
      suite: "Ne repartez que si votre notice le permet, prudemment et droit au garage ; sinon, appelez un garage ou l'assistance. Sur les six notices lues ici, seule celle de la Toyota Yaris ne le permet pas."
      lien:
        vers: Peut-on rouler avec le voyant moteur allumé ?
        libelle: Choisir ma voiture
    - place: haut
      ligne: 2
      titre: Voyant orange qui clignote
      consigne: "Levez le pied et arrêtez-vous dès que c'est sans danger."
      suite: "Le catalyseur peut être détruit. Ne repartez que si votre notice le permet, à bas régime et jusqu'au garage le plus proche ; sinon, appelez un garage ou l'assistance. Sur les six notices lues ici, celles des Renault Clio 5, Dacia Sandero 3 et Seat Ibiza le permettent."
    - place: haut
      ligne: 3
      titre: Voyant rouge, ou STOP affiché
      consigne: "Arrêtez-vous dès que c'est sans danger, coupez le moteur, ne redémarrez pas."
      suite: "Appelez un garage ou l'assistance. Même consigne si la voiture affiche « Risque casse moteur »."
  voitures:
    titre: Peut-on rouler avec le voyant moteur allumé ?
    introduction: "D'abord, arrêtez-vous dès que c'est sans danger. La suite dépend de la voiture : touchez la vôtre."
    liste:
      - id: peugeot
        notice: notice-peugeot-208
        marque: Peugeot
        modele: "208"
        releve: pages 13 et 15
        consignes:
          - ligne: 1
            libelle: Fixe
            texte: Allez rapidement dans le réseau Peugeot ou un atelier qualifié.
          - ligne: 2
            libelle: Clignote
            texte: "Par prudence, arrêtez-vous dès que c'est sans danger, même si la notice ne le demande pas : le catalyseur risque d'être détruit. Puis faites impérativement appel au réseau Peugeot ou à un atelier qualifié."
          - ligne: 3
            libelle: Rouge
            texte: "Arrêt impératif. Garez-vous en sécurité, coupez le contact et appelez le réseau Peugeot ou un atelier qualifié."
      - id: citroen
        notice: notice-citroen-c3
        marque: Citroën
        modele: C3
        releve: pages 9 à 11
        consignes:
          - ligne: 1
            libelle: Fixe
            texte: Allez rapidement dans le réseau Citroën ou un atelier qualifié.
          - ligne: 2
            libelle: Clignote
            texte: "Par prudence, arrêtez-vous dès que c'est sans danger, même si la notice ne le demande pas : le catalyseur risque d'être détruit. Puis faites impérativement appel au réseau Citroën ou à un atelier qualifié."
          - ligne: 3
            libelle: Rouge
            texte: "Arrêt impératif. Garez-vous en sécurité, coupez le contact et appelez le réseau Citroën ou un atelier qualifié."
      - id: renault
        notice: notice-renault-clio-5
        marque: Renault
        modele: Clio 5
        releve: pages 125, 137 et 139
        consignes:
          - ligne: 1
            libelle: Fixe
            texte: Consultez au plus tôt un représentant de la marque.
          - ligne: 2
            libelle: Clignote
            texte: Réduisez le régime jusqu'à ce qu'il cesse de clignoter, puis consultez au plus tôt un représentant de la marque.
          - ligne: 3
            libelle: STOP
            texte: "Arrêtez-vous dès que c'est sans danger, coupez le moteur, ne redémarrez pas et appelez un représentant de la marque. Même chose avec le message « Risque casse moteur »."
      - id: dacia
        notice: notice-dacia-sandero-3
        marque: Dacia
        modele: Sandero 3
        releve: pages 102, 110 et 113
        consignes:
          - ligne: 1
            libelle: Fixe
            texte: Consultez au plus tôt un représentant de la marque.
          - ligne: 2
            libelle: Clignote
            texte: Réduisez le régime jusqu'à ce qu'il cesse de clignoter, puis consultez au plus tôt un représentant de la marque.
          - ligne: 3
            libelle: STOP
            texte: "Arrêtez-vous dès que c'est sans danger, coupez le moteur, ne redémarrez pas et appelez un représentant de la marque. Même chose avec le message « Risque casse moteur »."
      - id: seat
        notice: notice-seat-ibiza
        marque: Seat
        modele: Ibiza
        releve: page 288
        consignes:
          - ligne: 1
            libelle: Fixe
            texte: Levez le pied et roulez prudemment jusqu'à l'atelier spécialisé le plus proche.
          - ligne: 2
            libelle: Clignote
            texte: "Le catalyseur peut être endommagé : levez le pied et roulez prudemment jusqu'à l'atelier spécialisé le plus proche."
          - ligne: 3
            libelle: Rouge
      - id: toyota
        notice: notice-toyota-yaris
        marque: Toyota
        modele: Yaris
        releve: pages 292 et 293
        consignes:
          - ligne: 1
            libelle: Fixe
            texte: Arrêtez-vous immédiatement dans un endroit sûr et contactez un réparateur Toyota ou un autre réparateur qualifié.
          - ligne: 2
            libelle: Clignote
            texte: Arrêtez-vous immédiatement dans un endroit sûr et contactez un réparateur Toyota ou un autre réparateur qualifié.
          - ligne: 3
            libelle: Rouge
    autre:
      introduction: "Une 308, une 3008, une C4, une DS3, une Clio 4, une Mégane, une 208 plus ancienne : leur notice n'est pas encore relevée ici. Voici la consigne la plus prudente."
      consignes:
        - ligne: 1
          libelle: Fixe
          texte: "Arrêtez-vous dès que c'est sans danger. Ne repartez que si votre notice le permet, prudemment et droit au garage ; sinon, appelez un garage ou l'assistance."
        - ligne: 2
          libelle: Clignote
          texte: "Levez le pied et arrêtez-vous dès que c'est sans danger. Ne repartez que si votre notice le permet, à bas régime et jusqu'au garage le plus proche ; sinon, appelez un garage ou l'assistance."
        - ligne: 3
          libelle: Rouge ou STOP
          texte: "Arrêtez-vous dès que c'est sans danger, coupez le moteur, ne redémarrez pas. Appelez un garage ou l'assistance."
      fin: "Pas de notice sous la main ? Appelez un garage ou l'assistance avant de repartir."
  note_prix: "Montants relevés en décembre 2026 chez deux éditeurs au moins, pièce et main-d'œuvre comprises. « Selon la voiture » : les prix publiés varient trop pour donner un chiffre, demandez un devis. D'autres pannes sont possibles, comme un câble abîmé."
  sommaire:
    - vers: Peut-on rouler avec le voyant moteur allumé ?
      libelle: Peut-on rouler ?
    - vers: Ce que le voyant veut dire
      libelle: Ce que le voyant veut dire
    - vers: Les pannes possibles, et ce qu'elles coûtent
      libelle: Les pannes et leur prix
    - vers: À dire au garage
      libelle: À dire au garage
    - vers: Vous vous demandez aussi
      libelle: Kilomètres, contrôle technique
  ensuite:
    code-p0420: Le garage a trouvé le code P0420
    voiture-qui-broute: La voiture broute ou donne des à-coups
    voiture-qui-tremble: La voiture ou le moteur tremble
    perte-de-puissance: Elle manque de puissance
    voyant-fap: "Diesel : le voyant FAP s'est allumé aussi"
    voyant-adblue: "Diesel : le voyant AdBlue s'est allumé aussi"
    voyant-prechauffage: "Diesel : le voyant de préchauffage"
    nettoyer-fap: Nettoyer le filtre à particules
  renvois:
    - source: notice-toyota-yaris
      page: p. 297
illustration:
  fichier: voyant-moteur-tableau-de-bord
  alt: "Le voyant moteur orange allumé au tableau de bord"
  legende: "Le voyant moteur ressemble à un bloc moteur vu de côté. Orange : fixe ou clignotant ; rouge sur certaines marques."
---

## Ce que le voyant veut dire

L'ordinateur de la voiture a repéré un défaut du moteur ou de la dépollution, c'est-à-dire de ce qui nettoie les gaz d'échappement. Il l'a noté sous forme de code, comme [P0420](/codes-defaut/p0420/), [P0299](/codes-defaut/p0299/) ou [P0087](/codes-defaut/p0087/). Le voyant ne dit pas quelle pièce est en cause : c'est ce code, lu au garage, qui met sur la piste.

Selon la voiture, on l'appelle aussi voyant antipollution, voyant de dysfonctionnement ou voyant OBD ({{cite:notice-renault-clio-5|p. 139}} ; {{cite:notice-toyota-yaris|p. 293}} ; {{cite:arrete-1991-06-18-controle-technique|annexe I, points 8.2.12 et 8.2.22}}). Orange ou jaune, c'est le même ({{cite:notice-seat-ibiza|p. 93-94}}).

S'il s'allume au démarrage puis s'éteint, c'est normal ({{cite:notice-renault-clio-5|p. 139}} ; {{cite:notice-dacia-sandero-3|p. 113}} ; {{cite:notice-peugeot-208|p. 15}} ; {{cite:notice-citroen-c3|p. 11}}).

## Les pannes possibles, et ce qu'elles coûtent

{{pannes}}

## À dire au garage

- Il est fixe ou il clignote, et depuis quand.
- Ce que fait la voiture : elle broute, manque de puissance, fume, consomme plus.
- Demandez le code qui a été lu, et le prix du diagnostic avant qu'il commence.

## Vous vous demandez aussi

### Combien de km peut-on faire avec le voyant moteur allumé ?

Pour le voyant moteur seul, aucune des six notices ne donne de distance. Selon la voiture, elles disent de s'arrêter, ou d'aller au garage sans attendre.

Sur un diesel, si le [voyant AdBlue](/voyants/adblue/) s'allume aussi, des kilomètres peuvent s'afficher. Ce n'est pas une distance permise : à zéro, le moteur ne redémarre plus ({{cite:notice-peugeot-208|p. 15-16}} ; {{cite:notice-renault-clio-5|p. 166-167}} ; {{cite:notice-dacia-sandero-3|p. 138-139}} ; {{cite:notice-seat-ibiza|p. 286}}).

### La voiture roule normalement, je peux attendre ?

Non. Aucune notice ne fait d'exception quand on ne sent rien.

### Voyant allumé et perte de puissance, ou moteur qui broute

Arrêtez-vous dès que c'est sans danger, comme pour le voyant seul. Puis faites contrôler la voiture : selon la notice de la Seat Ibiza, le catalyseur peut surchauffer et s'abîmer ({{cite:notice-seat-ibiza|p. 289, « Catalyseur »}}).

### Comment éteindre le voyant moteur ?

En réparant la panne. Aucune des six notices ne donne de manipulation pour l'éteindre.

### « Antipollution à contrôler », « Défaut moteur » ou « Système antipollution défaillant »

Arrêtez-vous dès que c'est sans danger : c'est la même alerte que le voyant orange, écrite en toutes lettres. Ensuite, avec une Renault Clio 5, passez au garage au plus tôt, en conduisant avec ménagement ; avec une Peugeot 208 ou une Citroën C3, allez-y rapidement ({{cite:notice-renault-clio-5|p. 124}} ; {{cite:notice-peugeot-208|p. 13 et p. 15}} ; {{cite:notice-citroen-c3|p. 9-11}}).

Le voyant est rouge, ou STOP s'affiche ? Coupez aussi le moteur, ne redémarrez pas et appelez un garage ou l'assistance.

### Contrôle technique avec le voyant moteur allumé : ça passe ?

Tout dépend de ce que le contrôleur lit dans l'ordinateur de la voiture (le système OBD). Une simple anomalie compte comme défaillance mineure ({{cite:arrete-1991-06-18-controle-technique|annexe I, points 8.2.12 et 8.2.22}}). Un dysfonctionnement important impose une [contre-visite](/contre-visite-controle-technique/) dans les deux mois ({{cite:arrete-1991-06-18-controle-technique|article 7}}).

Mieux vaut réparer avant le rendez-vous.
