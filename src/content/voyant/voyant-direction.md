---
# Page « voyant direction » de la vague A (étape 8, lot 5b), rédigée le 14/11/2026 et validée par Houssem le 14/11/2026.
# Passée de exemples/ à src/content par la pull request du lot 5b (règle de passage, travaux/etape-8/regle-de-passage.md).
# Format 3 le 30/12/2026 (demande de changement n° 51, travaux/etape-12/demande-changement-51.md) : mêmes title, H1, situations et
# verdicts ; textes, causes et consignes par voiture réécrits, jamais validés : à valider par Houssem avec le lot 1 des voyants.
id: voyant-direction
title: "Voyant volant orange ou rouge : peut-on rouler, que faire ?"
h1: "Voyant de direction assistée (volant) : que faire quand il s'allume ?"
description: "Voyant volant orange : roulez prudemment et faites vérifier la direction sans attendre. Rouge, ou avec STOP : arrêtez-vous. La consigne de votre voiture."
libelle_court: Voyant de direction assistée
question_decision: Puis-je continuer à rouler avec le voyant de direction assistée allumé ?
situations:
  - voyant: direction-orange
  - voyant: direction-rouge
voyants:
  - direction-orange
  - direction-rouge
cout_probable:
  base_de_calcul: "Chaque cause est classée d'après la pièce la plus lourde qu'elle peut toucher (liste des pièces du site) : de la réinitialisation que demandent les notices Seat Ibiza et Dacia Sandero 3 après une intervention sur la batterie, à la réparation de la direction assistée."
  sources:
    - notice-peugeot-208
    - notice-seat-ibiza
    - notice-toyota-yaris
sources:
  - notice-dacia-sandero-3
  - notice-peugeot-208
  - notice-renault-clio-5
  - notice-seat-ibiza
  - notice-toyota-yaris
  - arrete-1991-06-18-controle-technique
  - notice-citroen-c3
element_unique: tableau
auteur: houssem-jeddou
date_publication: 2026-11-14
date_modification: 2026-12-30
date_revue: 2026-11-14
prochaine_revue: 2027-11-14
# Encadré de décision (question, lignes, coût probable et pièces des causes) validé par Houssem le 14/11/2026 (18 h 23),
# avec les faits du texte (paquet travaux/etape-8/paquet-lot-5b.md).
validation: 76de9636e7f3b4eba51bdc578d0145877e495dc97be503af6100bf87fb4f632c
causes:
  - cause: "La batterie vient d'être débranchée ou dépannée"
    explication: "Un court trajet, ou une manœuvre du volant, suffit selon la voiture."
    pieces:
      - reinitialisation-demandee-par-la-notice
    prix: rien à payer
  - cause: "Batterie trop faible"
    explication: "La direction assistée électrique a besoin d'une batterie bien chargée."
    pieces:
      - recharge-batterie
      - batterie
    prix: selon la voiture
  - cause: "D'abord : lire le code au garage"
    explication: "C'est la première étape quand le voyant reste allumé. Un diagnostic plus poussé peut coûter davantage : demandez le prix avant."
    pieces:
      - lecture-du-code
  - cause: "Direction assistée en panne"
    explication: "Le moteur ou la crémaillère qui vous aide à tourner le volant. Le garage dit lequel est en cause."
    pieces:
      - direction-assistee
    prix: selon la panne
format: 3
format3:
  enseigne: direction-orange
  cas:
    - place: haut
      ligne: 1
      titre: "Voyant volant orange ou jaune"
      consigne: "Vous pouvez rouler prudemment, mais faites vérifier la direction sans attendre."
      suite: "Restez à allure modérée : le volant peut devenir plus dur. S'il passe au rouge, ou si STOP s'allume, arrêtez-vous."
      lien:
        vers: "Peut-on rouler avec le voyant volant allumé ?"
        libelle: "Voir pour ma voiture"
    - place: haut
      ligne: 2
      titre: "Voyant volant rouge, ou STOP avec le voyant"
      consigne: "Tenez bien le volant et arrêtez-vous dès que c'est sans danger."
      suite: "La direction peut devenir très dure. Ne repartez pas : appelez un garage ou l'assistance."
  voitures:
    titre: "Peut-on rouler avec le voyant volant allumé ?"
    introduction: "En orange, oui, prudemment et jusqu'au garage. En rouge ou avec STOP, non. Touchez votre voiture."
    liste:
      - id: peugeot
        notice: notice-peugeot-208
        marque: Peugeot
        modele: "208"
        releve: pages 13 et 17
        consignes:
          - ligne: 1
            libelle: "Orange"
            texte: "Roulez prudemment, à allure modérée, puis allez dans le réseau Peugeot ou un atelier qualifié."
          - ligne: 2
            libelle: "STOP"
            texte: "STOP s'allume avec le voyant volant : arrêt impératif. Garez-vous en sécurité, coupez le contact et appelez le réseau Peugeot ou un atelier qualifié."
      - id: citroen
        notice: notice-citroen-c3
        marque: Citroën
        modele: C3
        releve: pages 9 et 10
        consignes:
          - ligne: 1
            libelle: "Orange"
          - ligne: 2
            libelle: "Rouge"
            texte: "Le voyant rouge seul : la notice laisse rouler prudemment, à allure modérée, jusqu'au garage ; par prudence, arrêtez-vous et appelez, même si elle ne le demande pas. Avec STOP, l'arrêt est impératif : coupez le contact et appelez le réseau Citroën ou un atelier qualifié."
      - id: renault
        notice: notice-renault-clio-5
        marque: Renault
        modele: Clio 5
        releve: pages 125, 136, 137 et 138
        consignes:
          - ligne: 1
            libelle: "Orange"
          - ligne: 2
            libelle: "STOP"
            texte: "STOP avec le voyant volant, ou « Panne de la direction » : arrêtez-vous tout de suite, dès que la circulation le permet. Coupez le moteur, ne redémarrez pas et appelez un représentant de la marque."
      - id: dacia
        notice: notice-dacia-sandero-3
        marque: Dacia
        modele: Sandero 3
        releve: pages 102, 110, 111 et 113
        consignes:
          - ligne: 1
            libelle: "Orange"
          - ligne: 2
            libelle: "STOP"
            texte: "STOP avec le voyant volant, ou « Panne de la direction » : arrêtez-vous tout de suite, dès que la circulation le permet. Coupez le moteur, ne redémarrez pas et appelez un représentant de la marque."
      - id: seat
        notice: notice-seat-ibiza
        marque: Seat
        modele: Ibiza
        releve: page 227
        consignes:
          - ligne: 1
            libelle: "Orange"
            texte: "La direction marche moins bien. Allez avec prudence dans un atelier spécialisé pour la faire vérifier."
          - ligne: 2
            libelle: "Rouge"
            texte: "La direction est endommagée. Arrêtez-vous dès que possible, en toute sécurité, et faites-la réparer sans attendre par un atelier spécialisé. Par prudence, ne repartez pas : appelez-le, même si la notice ne le demande pas."
      - id: toyota
        notice: notice-toyota-yaris
        marque: Toyota
        modele: Yaris
        releve: pages 294 et 298
        consignes:
          - ligne: 1
            libelle: "Orange"
            texte: "Faites immédiatement vérifier la voiture par un réparateur Toyota ou un autre réparateur qualifié. L'aide au volant est limitée."
          - ligne: 2
            libelle: "Rouge"
            texte: "L'aide au volant est perdue. Tenez-le fermement et tournez-le avec plus de force. La notice demande une vérification immédiate ; par prudence, arrêtez-vous, même si elle ne le demande pas."
    autre:
      introduction: "Une 308, une 3008, une C4, une DS3, une Clio 4, une Mégane, une 208 plus ancienne : leur notice n'est pas encore relevée ici. Voici la consigne la plus prudente."
      consignes:
        - ligne: 1
          libelle: "Orange"
          texte: "Roulez prudemment, à allure modérée : le volant peut être plus dur. Faites vérifier la direction sans attendre. Si le voyant passe au rouge, ou si STOP s'allume, arrêtez-vous."
        - ligne: 2
          libelle: "Rouge ou STOP"
          texte: "Tenez bien le volant et arrêtez-vous dès que c'est sans danger. Ne repartez pas : appelez un garage ou l'assistance."
      fin: "Le volant devient dur d'un coup ? Tenez-le fermement et arrêtez-vous dès que c'est sans danger."
  note_prix: "Montant relevé en décembre 2026 chez deux éditeurs. « Selon la voiture » et « selon la panne » : les prix varient trop pour donner un chiffre, demandez un devis."
  sommaire:
    - vers: "Peut-on rouler avec le voyant volant allumé ?"
      libelle: "Peut-on rouler ?"
    - vers: "Ce que le voyant veut dire"
      libelle: "Ce que le voyant veut dire"
    - vers: "Les pannes possibles, et ce qu'elles coûtent"
      libelle: "Les pannes et leur prix"
    - vers: "À dire au garage"
      libelle: "À dire au garage"
    - vers: "Vous vous demandez aussi"
      libelle: "Éteindre le voyant, clignote, contrôle technique"
  ensuite:
    voyant-batterie: "Le voyant batterie est allumé aussi"
    batterie-recharger: "Recharger la batterie"
    batterie-changer: "Changer la batterie"
    contre-visite-controle-technique: "Contre-visite du contrôle technique : délai et prix"
illustration:
  fichier: voyant-direction-tableau-de-bord
  alt: "Le voyant de direction assistée allumé en orange et en rouge"
  legende: "Un volant suivi d’un point d’exclamation. Orange ou jaune : l’aide est limitée ou en panne. Rouge : elle est perdue."
---

## Ce que le voyant veut dire

Le dessin montre un volant, avec un point d'exclamation. Il parle de la direction assistée, qui vous aide à tourner le volant.

- **Orange ou jaune** : cette aide est limitée ou en panne ({{cite:notice-toyota-yaris|p. 298}} ; {{cite:notice-peugeot-208|p. 17}}).
- **Rouge** : elle est perdue, et le volant devient très dur à tourner ({{cite:notice-toyota-yaris|p. 298}}).

Même en panne, il est toujours possible de tourner le volant, avec plus d'effort ({{cite:notice-renault-clio-5|p. 144}} ; {{cite:notice-dacia-sandero-3|p. 116}}).

Au démarrage, le voyant s'allume quelques secondes puis s'éteint : c'est un contrôle normal ({{cite:notice-seat-ibiza|p. 227}}).

## Les pannes possibles, et ce qu'elles coûtent

{{pannes}}

## À dire au garage

- La couleur du voyant, et s'il est fixe ou s'il clignote.
- Le volant : dur tout le temps, à l'arrêt seulement, ou par moments.
- Une batterie changée, débranchée ou à plat ces derniers jours.
- Les autres voyants allumés : batterie, STOP, Service.

## Vous vous demandez aussi

### Comment éteindre le voyant volant ?

**La batterie vient d'être débranchée ou dépannée ?** Voici ce que demandent les notices :

- **Seat Ibiza** : roulez un petit moment entre 15 et 20 km/h. Si le voyant ne revient pas, la direction n'a pas besoin d'être vérifiée ({{cite:notice-seat-ibiza|p. 227}}).
- **Dacia Sandero 3** : arrêtez-vous sur un sol plat, seul à bord, et démarrez. Tournez le volant à fond à gauche et gardez-le une seconde en butée. Faites de même à droite, puis remettez les roues droites ({{cite:notice-dacia-sandero-3|p. 115-116}}).

Dans les autres cas, le voyant s'éteint quand la panne est réparée.

### Voyant volant et batterie faible : quel rapport ?

La direction assistée est électrique. Sur une Toyota Yaris, une batterie trop faible peut allumer ce voyant ({{cite:notice-toyota-yaris|p. 297}}). Les notices de la Renault Clio 5 et de la Dacia Sandero 3 demandent de ne jamais rouler avec une batterie faiblement chargée ({{cite:notice-renault-clio-5|p. 143}} ; {{cite:notice-dacia-sandero-3|p. 115}}).

Si le [voyant batterie](/voyants/batterie/) est allumé aussi, suivez d'abord sa consigne.

### Voyant volant orange qui clignote

Sur une Seat Ibiza, c'est la colonne de direction qui est coincée. À l'arrêt, tournez le volant d'un côté et de l'autre, ou retirez la clé et remettez le contact. Si elle reste bloquée, ne roulez pas et appelez un spécialiste ({{cite:notice-seat-ibiza|p. 227}}).

Les autres notices lues ne parlent pas de ce clignotement.

### Voyant volant sur une Volkswagen, une Audi, une BMW

Leurs notices ne sont pas encore lues ici. Cherchez « direction » dans celle de votre voiture. En attendant, suivez la consigne la plus prudente : en orange, au garage sans attendre ; en rouge, arrêtez-vous.

### Voyant volant allumé : contrôle technique refusé ?

Oui. Un voyant qui signale une panne de la direction assistée est une défaillance majeure, et il faut une [contre-visite](/contre-visite-controle-technique/) dans les deux mois ({{cite:arrete-1991-06-18-controle-technique|annexe I, point 2.6.1}} ; {{cite:arrete-1991-06-18-controle-technique|article 7}}). Faites réparer avant le rendez-vous.
