---
# Page « voyants ABS et ESP » de la vague A (étape 8, lot 5a), rédigée le 14/11/2026 et validée par Houssem le 14/11/2026.
# Passée de exemples/ à src/content par la pull request du lot 5a (règle de passage, travaux/etape-8/regle-de-passage.md).
# Format 3 le 30/12/2026 (demande de changement n° 51, travaux/etape-12/demande-changement-51.md) : mêmes title, H1, situations et
# verdicts ; textes, causes et consignes par voiture réécrits, jamais validés : à valider par Houssem avec le lot 1 des voyants.
id: voyant-abs-esp
title: "Voyant ABS ou ESP allumé : peut-on rouler, que faire ?"
h1: "Voyants ABS et ESP : que faire quand ils s'allument ?"
description: "Voyant ABS seul : roulez prudemment, au garage sans attendre. Avec le voyant de freinage rouge : arrêtez-vous. Voyant ESP fixe ou qui clignote : que faire."
libelle_court: Voyants ABS et ESP
question_decision: Puis-je continuer à rouler avec le voyant ABS ou ESP allumé ?
situations:
  - voyant: abs-et-frein
  - voyant: abs
  - voyant: esp-defaut
  - voyant: esp-clignotant
voyants:
  - abs-et-frein
  - abs
  - esp-defaut
  - esp-clignotant
cout_probable:
  base_de_calcul: "Chaque cause est classée d'après la pièce la plus lourde qu'elle peut toucher (liste des pièces du site) : du système en action ou désactivé, sans dépense, au remplacement du bloc ABS."
  sources:
    - notice-dacia-sandero-3
    - notice-peugeot-208
    - notice-renault-clio-5
    - notice-seat-ibiza
    - arrete-1991-06-18-controle-technique
sources:
  - notice-dacia-sandero-3
  - notice-peugeot-208
  - notice-renault-clio-5
  - notice-seat-ibiza
  - notice-toyota-yaris
  - arrete-1991-06-18-controle-technique
  - reglement-onu-121
  - notice-citroen-c3
element_unique: tableau
auteur: houssem-jeddou
date_publication: 2026-11-14
date_modification: 2026-12-30
date_revue: 2026-11-14
prochaine_revue: 2027-11-14
# Encadré de décision (question, lignes, coût probable et pièces des causes) validé par Houssem le 14/11/2026 (18 h 23),
# avec les faits du texte (paquet travaux/etape-8/paquet-lot-5a.md).
validation: ecf2522880932e0d44ac2431af895cd5d1af720557378cafa10f05caac952d73
causes:
  - cause: "La route glisse"
    explication: "L'ESP clignote parce qu'il travaille. Ce n'est pas une panne."
    pieces:
      - fonctionnement-normal
    prix: rien à payer
  - cause: "L'ESP est désactivé"
    explication: "C'est ce que dit le voyant marqué OFF. Réactivez-le avec le bouton ou le menu de la voiture."
    pieces:
      - systeme-desactive
    prix: rien à payer
  - cause: "D'abord : lire le code au garage"
    explication: "C'est la première étape quand le voyant ABS ou ESP reste allumé. Un diagnostic plus poussé peut coûter davantage : demandez le prix avant."
    pieces:
      - lecture-du-code
  - cause: "Capteur ABS d'une roue"
    explication: "Il mesure la vitesse de la roue."
    pieces:
      - capteur-abs
  - cause: "Fil ou connecteur abîmé"
    explication: "Le garage le voit en cherchant la panne du capteur."
    pieces:
      - faisceau-et-connecteurs
    prix: selon la panne
  - cause: "Bloc ABS"
    explication: "C'est la partie hydraulique de l'ABS et son calculateur : la réparation la plus lourde de cette liste."
    pieces:
      - bloc-abs
    prix: selon la voiture
format: 3
format3:
  enseigne: abs
  cas:
    - place: haut
      ligne: 1
      lampes:
        - voyant: abs
        - voyant: frein-rouge
      titre: "Voyants ABS et frein rouge ensemble"
      consigne: "Arrêtez-vous dès que c'est sans danger, en freinant doucement."
      suite: "La voiture peut devenir instable au freinage. Ne repartez pas : appelez un garage ou l'assistance."
    - place: haut
      ligne: 2
      titre: "Voyant ABS seul"
      consigne: "Vous pouvez rouler prudemment, mais faites vérifier l'ABS sans attendre."
      suite: "Restez à allure modérée : les roues peuvent se bloquer si vous freinez fort. Si le voyant de freinage rouge s'allume aussi, arrêtez-vous."
      lien:
        vers: "Peut-on rouler avec le voyant ABS ou ESP allumé ?"
        libelle: "Voir pour ma voiture"
    - place: haut
      ligne: 3
      titre: "Voyant ESP allumé fixe"
      consigne: "Vous pouvez rouler prudemment, mais faites vérifier l'ESP sans attendre."
      suite: "La voiture ne corrige plus les dérapages : méfiez-vous des routes mouillées ou glissantes."
    - place: haut
      ligne: 4
      titre: "Voyant ESP qui clignote"
      consigne: "Levez le pied et adaptez tout de suite votre vitesse à la route."
      suite: "Ce n'est pas une panne : la route glisse, et l'ESP vous aide à garder la trajectoire."
  voitures:
    titre: "Peut-on rouler avec le voyant ABS ou ESP allumé ?"
    introduction: "Oui pour l'un ou l'autre, prudemment. Non si le voyant de freinage rouge est allumé aussi. Touchez votre voiture."
    liste:
      - id: peugeot
        notice: notice-peugeot-208
        marque: Peugeot
        modele: "208"
        releve: pages 13, 14 et 17
        consignes:
          - ligne: 1
            libelle: "ABS et frein"
            texte: "Arrêt impératif. Garez-vous en sécurité, coupez le contact et appelez le réseau Peugeot ou un atelier qualifié."
          - ligne: 2
            libelle: "ABS seul"
            texte: "La voiture freine toujours, sans l'ABS. Roulez prudemment, à allure modérée, jusqu'au réseau Peugeot ou à un atelier qualifié."
          - ligne: 3
            libelle: "ESP fixe"
            texte: "Allez dans le réseau Peugeot ou un atelier qualifié. La notice ne donne pas de délai ; par prudence, faites-le sans attendre."
          - ligne: 4
            libelle: "ESP clignote"
            texte: "L'ESP corrige une perte d'adhérence, ce n'est pas une panne. Par prudence, levez le pied, même si la notice ne le demande pas."
      - id: citroen
        notice: notice-citroen-c3
        marque: Citroën
        modele: C3
        releve: pages 9, 10 et 11
        consignes:
          - ligne: 1
            libelle: "ABS et frein"
            texte: "Arrêt impératif. Garez-vous en sécurité, coupez le contact et appelez le réseau Citroën ou un atelier qualifié."
          - ligne: 2
            libelle: "ABS seul"
            texte: "La voiture freine toujours, sans l'ABS. Roulez prudemment, à allure modérée, jusqu'au réseau Citroën ou à un atelier qualifié."
          - ligne: 3
            libelle: "ESP fixe"
            texte: "Allez dans le réseau Citroën ou un atelier qualifié. La notice ne donne pas de délai ; par prudence, faites-le sans attendre."
          - ligne: 4
            libelle: "ESP clignote"
            texte: "L'ESP corrige une perte d'adhérence, ce n'est pas une panne. Par prudence, levez le pied, même si la notice ne le demande pas."
      - id: renault
        notice: notice-renault-clio-5
        marque: Renault
        modele: Clio 5
        releve: pages 125, 136, 138, 212 et 213
        consignes:
          - ligne: 1
            libelle: "ABS et frein"
            texte: "« Panne du système de freinage » s'affiche. Arrêtez-vous tout de suite, dès que la circulation le permet, sans freiner brusquement. Coupez le moteur, ne redémarrez pas et appelez un représentant de la marque."
          - ligne: 2
            libelle: "ABS seul"
            texte: "Consultez rapidement un représentant de la marque. Si le voyant Service est allumé aussi, allez-y au plus tôt, en conduisant avec ménagement."
          - ligne: 3
            libelle: "ESP fixe"
            texte: "« ESC à contrôler » s'affiche. Allez au plus tôt chez un représentant de la marque, en conduisant avec ménagement."
          - ligne: 4
            libelle: "ESP clignote"
            texte: "L'ESP corrige une perte d'adhérence, ce n'est pas une panne. Par prudence, levez le pied, même si la notice ne le demande pas."
      - id: dacia
        notice: notice-dacia-sandero-3
        marque: Dacia
        modele: Sandero 3
        releve: pages 102, 110, 112, 184 et 185
        consignes:
          - ligne: 1
            libelle: "ABS et frein"
            texte: "« Panne du système de freinage » s'affiche. Arrêtez-vous tout de suite, dès que la circulation le permet, sans freiner brusquement. Coupez le moteur, serrez le frein à main et calez une roue. Ne redémarrez pas : appelez un représentant de la marque."
          - ligne: 2
            libelle: "ABS seul"
            texte: "Consultez rapidement un représentant de la marque. Si le voyant Service est allumé aussi, allez-y au plus tôt, en conduisant avec ménagement."
          - ligne: 3
            libelle: "ESP fixe"
            texte: "« ESC à contrôler » s'affiche. Allez au plus tôt chez un représentant de la marque, en conduisant avec ménagement."
          - ligne: 4
            libelle: "ESP clignote"
            texte: "L'ESP corrige une perte d'adhérence, ce n'est pas une panne. Par prudence, levez le pied, même si la notice ne le demande pas."
      - id: seat
        notice: notice-seat-ibiza
        marque: Seat
        modele: Ibiza
        releve: pages 84, 251, 254 et 255
        consignes:
          - ligne: 1
            libelle: "ABS et frein"
            texte: "Arrêtez-vous et demandez l'aide d'un technicien : les roues arrière peuvent se bloquer, et la voiture déraper."
          - ligne: 2
            libelle: "ABS seul"
            texte: "Faites vérifier l'ABS dès que possible, par un spécialiste s'il le faut."
          - ligne: 3
            libelle: "ESP fixe"
            texte: "Faites vérifier l'ESP dès que possible, par un spécialiste s'il le faut. Un ABS en panne allume aussi ce voyant."
          - ligne: 4
            libelle: "ESP clignote"
            texte: "L'ESP est en train d'agir. Adaptez tout de suite votre vitesse à l'état de la route et à la circulation."
      - id: toyota
        notice: notice-toyota-yaris
        marque: Toyota
        modele: Yaris
        releve: pages 205, 293, 297 et 298
        consignes:
          - ligne: 1
            libelle: "ABS et frein"
            texte: "Arrêtez-vous immédiatement dans un endroit sûr et contactez un réparateur Toyota ou un autre réparateur qualifié. La voiture devient très instable au freinage."
          - ligne: 2
            libelle: "ABS seul"
            texte: "Faites immédiatement vérifier la voiture par un réparateur Toyota ou un autre réparateur qualifié."
          - ligne: 3
            libelle: "ESP fixe"
            texte: "Faites immédiatement vérifier la voiture par un réparateur Toyota ou un autre réparateur qualifié."
          - ligne: 4
            libelle: "ESP clignote"
            texte: "L'ESP corrige une perte d'adhérence, ce n'est pas une panne. Par prudence, levez le pied, même si la notice ne le demande pas."
    autre:
      introduction: "Une 308, une 3008, une C4, une DS3, une Clio 4, une Mégane, une 208 plus ancienne : leur notice n'est pas encore relevée ici. Voici la consigne la plus prudente."
      consignes:
        - ligne: 1
          libelle: "ABS et frein"
          texte: "Arrêtez-vous dès que c'est sans danger, en freinant progressivement : la voiture peut devenir instable. Ne repartez pas : appelez un garage ou l'assistance."
        - ligne: 2
          libelle: "ABS seul"
          texte: "Roulez prudemment, à allure modérée, et faites vérifier l'ABS sans attendre : les roues peuvent se bloquer si vous freinez fort. Si le voyant de freinage rouge s'allume aussi, arrêtez-vous."
        - ligne: 3
          libelle: "ESP fixe"
          texte: "Roulez prudemment, surtout sur route mouillée ou glissante : la voiture ne corrige plus les dérapages. Faites vérifier l'ESP sans attendre."
        - ligne: 4
          libelle: "ESP clignote"
          texte: "Levez le pied et adaptez tout de suite votre vitesse à la route : elle glisse. Ce n'est pas une panne."
      fin: "Un voyant de freinage rouge est allumé avec l'ABS ? Ne repartez pas : appelez un garage ou l'assistance."
  note_prix: "Montants relevés en décembre 2026 chez deux éditeurs au moins, pièce et main-d'œuvre comprises. « Selon la panne » et « selon la voiture » : les prix varient trop pour donner un chiffre, demandez un devis."
  sommaire:
    - vers: "Peut-on rouler avec le voyant ABS ou ESP allumé ?"
      libelle: "Peut-on rouler ?"
    - vers: "Ce que le voyant veut dire"
      libelle: "Ce que le voyant veut dire"
    - vers: "Les pannes possibles, et ce qu'elles coûtent"
      libelle: "Les pannes et leur prix"
    - vers: "À dire au garage"
      libelle: "À dire au garage"
    - vers: "Vous vous demandez aussi"
      libelle: "Effacer le voyant, ESP OFF, contrôle technique"
  ensuite:
    voyant-frein: "Le voyant de freinage rouge est allumé aussi"
    contre-visite-controle-technique: "Contre-visite du contrôle technique : délai et prix"
illustration:
  fichier: voyant-abs-esp-tableau-de-bord
  alt: "Les voyants ABS et ESP allumés en orange, avec le voyant de freinage rouge"
  legende: "ABS : les lettres dans un cercle. ESP : une voiture qui dérape. En rouge, le voyant de freinage : avec l’ABS, arrêtez-vous."
---

## Ce que le voyant veut dire

- **Les lettres ABS dans un cercle** : l'ABS est en panne. Il empêche les roues de se bloquer quand vous freinez fort, et vous laisse diriger la voiture ({{cite:notice-renault-clio-5|p. 212}}). Sans lui, elle freine toujours, mais comme une voiture sans ABS ({{cite:notice-renault-clio-5|p. 138}} ; {{cite:notice-peugeot-208|p. 17}}).
- **Une voiture qui glisse, avec deux traces en zigzag** : c'est l'ESP. Il freine une roue ou réduit la puissance du moteur pour garder la trajectoire ({{cite:notice-renault-clio-5|p. 213}}).

L'ESP change de nom selon la notice : CDS sur une Peugeot 208 ou une Citroën C3, ESC sur une Renault Clio 5, une Dacia Sandero 3 ou une Seat Ibiza, VSC sur une Toyota Yaris. Les deux voyants sont orange ou jaunes.

Au démarrage, ils s'allument quelques secondes puis s'éteignent : c'est un contrôle normal ({{cite:notice-seat-ibiza|p. 254}}).

## Les pannes possibles, et ce qu'elles coûtent

{{pannes}}

## À dire au garage

- Tous les voyants allumés : ABS, ESP, frein, Service, et le message affiché.
- Quand ils s'allument : dès le démarrage, en roulant, en freinant.
- Un travail récent sur les freins ou les roues.
- Un changement de pneus : l'ABS a besoin de quatre pneus identiques ({{cite:notice-seat-ibiza|p. 256}}).

## Vous vous demandez aussi

### Voyants ABS et ESP allumés en même temps

Les deux systèmes travaillent ensemble. Sur une Seat Ibiza, un ABS en panne allume aussi le voyant ESP ({{cite:notice-seat-ibiza|p. 254}}). Sur une Renault Clio 5 ou une Dacia Sandero 3, plusieurs messages s'affichent, mais la voiture freine toujours ({{cite:notice-renault-clio-5|p. 212}} ; {{cite:notice-dacia-sandero-3|p. 184}}).

Faites comme pour le voyant ABS seul : roulez prudemment et faites vérifier sans attendre. Si le [voyant de freinage rouge](/voyants/frein/) s'y ajoute, arrêtez-vous.

### Combien de kilomètres peut-on faire avec le voyant ABS allumé ?

Aucune notice lue ne donne de distance. Toutes demandent un contrôle : immédiat pour une Toyota Yaris, au garage en roulant prudemment pour une Peugeot 208 ({{cite:notice-toyota-yaris|p. 293}} ; {{cite:notice-peugeot-208|p. 17}}).

### Système ABS défaillant : d'où vient la panne ?

Les notices ne disent pas quelle pièce pose problème. Le contrôle technique, lui, regarde les capteurs des roues, les câbles et les autres composants de l'ABS ({{cite:arrete-1991-06-18-controle-technique|annexe I, point 1.6.1}}). Seul le diagnostic au garage peut dire lequel est en cause.

Le voyant de freinage rouge est allumé aussi ? Sur une Peugeot 208 ou une Citroën C3, c'est le répartiteur électronique de freinage qui est en panne ({{cite:notice-peugeot-208|p. 14}} ; {{cite:notice-citroen-c3|p. 10}}). Arrêtez-vous.

### Comment effacer le voyant ABS sans valise ?

Il s'éteint quand la panne est réparée. Aucune notice lue ne donne de manipulation pour l'effacer, avec ou sans la « valise », l'appareil de diagnostic du garage.

L'effacer sans réparer, c'est rouler sans ABS et sans rien pour vous prévenir.

### Voyant ESP OFF allumé : que veut-il dire ?

L'ESP, ou l'antipatinage qui va avec, est désactivé. Sur une Peugeot 208, il revient tout seul au démarrage, et à partir d'environ 50 km/h ({{cite:notice-peugeot-208|p. 17}}). Sur une Seat Ibiza, il se réactive par l'écran de la voiture ({{cite:notice-seat-ibiza|p. 254 et 256}}).

Vous n'avez rien désactivé ? Faites comme pour le voyant ESP fixe : roulez prudemment et faites vérifier sans attendre.

### « Défaut frein de parking » sur une Peugeot 208

Ce message s'affiche avec le frein à main électrique. Regardez quel voyant l'accompagne :

- **Voyants ESP et Service, fixes** : le freinage de secours est moins efficace. Roulez prudemment et faites vérifier sans attendre. Si le frein ne se desserre plus tout seul, desserrez-le avec sa commande ({{cite:notice-peugeot-208|p. 17}}).
- **Voyant Service seul, ou voyants du frein à main** : appelez le réseau Peugeot ou un atelier qualifié. Garez-vous sur un terrain plat ; si le frein ne se serre plus, engagez une vitesse, ou le mode P avec la cale contre une roue ({{cite:notice-peugeot-208|p. 14 et 16 ; renvoi (2) p. 13}}).
- **Voyant rouge du frein à main qui clignote** : arrêtez-vous sur un terrain plat, engagez une vitesse ou le mode P, coupez le contact et appelez le réseau Peugeot ou un atelier qualifié ({{cite:notice-peugeot-208|p. 14 ; renvois (1) et (2) p. 13}}).

Pour une autre voiture, cherchez « frein de stationnement » dans la notice.

### Voyant ABS ou ESP allumé : contrôle technique refusé ?

Oui. L'un comme l'autre est une défaillance majeure, et il faut une [contre-visite](/contre-visite-controle-technique/) dans les deux mois ({{cite:arrete-1991-06-18-controle-technique|annexe I, points 1.6.1 et 7.12.1}} ; {{cite:arrete-1991-06-18-controle-technique|article 7}}). Faites réparer avant le rendez-vous.
