---
# Page « voyant huile » de la vague A (modèle de page voyant ; lot 2, étape 8), rédigée le 14/11/2026 et validée par
# Houssem le 14/11/2026. Passée de exemples/ à src/content par la pull request du lot 2 (règle de passage,
# travaux/etape-8/regle-de-passage.md). Les lignes de l'encadré viennent de la base voyants validée.
# Format 3 le 30/12/2026 (demande de changement n° 51, travaux/etape-12/demande-changement-51.md) : mêmes title, H1, situations et
# verdicts ; textes, causes et consignes par voiture réécrits, jamais validés : à valider par Houssem avec le lot 1 des voyants.
id: voyant-huile
title: "Voyant huile moteur allumé : rouge ou orange, peut-on rouler ?"
h1: "Voyant d'huile moteur rouge, orange ou clé : que faire ?"
description: "Voyant d'huile rouge : arrêtez-vous et coupez le moteur, même si le niveau est bon. Orange : vérifiez le niveau sans attendre. Consigne par voiture, prix."
libelle_court: Voyant huile moteur
question_decision: Puis-je continuer à rouler avec le voyant d'huile allumé ?
situations:
  - voyant: huile-pression-rouge
  - voyant: huile-niveau
  - voyant: entretien-vidange
voyants:
  - huile-pression-rouge
  - huile-niveau
  - entretien-vidange
cout_probable:
  base_de_calcul: "Chaque cause est classée d'après la pièce la plus lourde qu'elle peut toucher (liste des pièces du site). Le risque si l'on continue vient de la notice Peugeot 208 : un manque d'huile qu'on ne complète pas peut détériorer le moteur."
  sources:
    - notice-peugeot-208
  si_vous_continuez:
    tranche: organe
    citations:
      - voyant: huile-niveau
        source: notice-peugeot-208
        emplacement: "p. 20, « Indicateur de niveau d'huile moteur », Manque d'huile"
sources:
  - notice-dacia-sandero-3
  - notice-peugeot-208
  - notice-renault-clio-5
  - notice-seat-ibiza
  - notice-toyota-yaris
  - reglement-onu-121
  - notice-citroen-c3
  - hella-manocontact-huile
  - motorservice-capteurs-huile
element_unique: tableau
auteur: houssem-jeddou
date_publication: 2026-11-14
date_modification: 2026-12-30
date_revue: 2026-11-14
prochaine_revue: 2027-11-14
# Encadré de décision (question, lignes, coût probable et pièces des causes) validé par Houssem le 14/11/2026 (12 h 13),
# avec les faits du texte (paquet travaux/etape-8/paquet-lot-2.md).
validation: a0f454bfb7c306fe3f12acf77d88a86f3b9cce0a278743a8093cf7079f36684f
causes:
  - cause: "Il manque de l'huile"
    explication: "C'est la première chose à vérifier, à la jauge. Si le niveau rebaisse vite, montrez la voiture à un garage : le moteur fuit ou brûle de l'huile."
    pieces:
      - appoint-huile
    prix: le prix du bidon
  - cause: "Vidange ou révision à faire"
    explication: "C'est ce qu'annonce la clé. Prix d'une vidange simple, filtre à huile compris : une révision complète coûte plus cher."
    pieces:
      - vidange
  - cause: "Capteur d'huile, ou son branchement"
    explication: "L'huile va bien, mais l'alerte reste. Seul un garage peut le confirmer : si le voyant est rouge, arrêtez-vous quand même."
    pieces:
      - capteur-d-huile
  - cause: "Pompe à huile"
    explication: "Elle envoie l'huile dans le moteur. Quand elle fatigue, la pression baisse alors que le niveau est bon."
    pieces:
      - pompe-a-huile
  - cause: "Moteur abîmé par le manque d'huile"
    explication: "C'est ce que vous risquez en continuant à rouler sans remettre d'huile."
    pieces:
      - moteur
    prix: selon la panne
format: 3
format3:
  cas:
    - place: haut
      ligne: 1
      titre: "Voyant d'huile rouge"
      consigne: "Arrêtez-vous dès que c'est sans danger et coupez le moteur."
      suite: "Vérifiez le niveau d'huile. Même s'il est bon, ne repartez pas : appelez un garage ou l'assistance."
    - place: haut
      ligne: 2
      titre: "Voyant orange, ou message de niveau d'huile"
      consigne: "Vérifiez sans attendre le niveau à la jauge, et ajoutez de l'huile s'il en manque."
      suite: "Voiture à plat, moteur arrêté, avec l'huile que demande votre notice. Le niveau est bon et l'alerte reste ? Faites contrôler la jauge électrique par un garage."
      lien:
        vers: "Peut-on rouler avec le voyant d'huile allumé ?"
        libelle: "Voir pour ma voiture"
    - place: haut
      ligne: 3
      titre: "Clé, ou message de révision"
      consigne: "Vous pouvez rouler. Faites la révision ou la vidange dans les jours qui viennent."
      suite: "Le voyant Service est allumé aussi ? Roulez prudemment et allez-y au plus tôt. Après l'entretien, faites remettre l'indicateur à zéro."
  voitures:
    titre: "Peut-on rouler avec le voyant d'huile allumé ?"
    introduction: "Rouge : non, sur aucune des six voitures lues ici. Orange ou clé : oui, avec des précautions. Touchez votre voiture."
    liste:
      - id: peugeot
        notice: notice-peugeot-208
        marque: Peugeot
        modele: "208"
        releve: pages 13, 19 et 20
        consignes:
          - ligne: 1
            libelle: "Rouge"
            texte: "Arrêt impératif. Garez-vous en sécurité, coupez le contact et appelez le réseau Peugeot ou un atelier qualifié."
          - ligne: 2
            libelle: "Niveau bas"
            texte: "« OIL » ou « Niveau d'huile incorrect » s'affiche. Contrôlez à la jauge manuelle ; s'il manque de l'huile, ajoutez-en impérativement avant de repartir, sinon le moteur peut s'abîmer."
          - ligne: 3
            libelle: "Révision"
            texte: "Clé fixe : la révision est dans moins de 1 000 km, faites-la très prochainement. Clé qui clignote : la date est passée, faites-la dès que possible."
      - id: citroen
        notice: notice-citroen-c3
        marque: Citroën
        modele: C3
        releve: pages 9, 10, 15 et 16
        consignes:
          - ligne: 1
            libelle: "Rouge"
            texte: "Arrêt impératif. Garez-vous en sécurité, coupez le contact et appelez le réseau Citroën ou un atelier qualifié."
          - ligne: 2
            libelle: "Niveau bas"
            texte: "« OIL » ou « Niveau d'huile incorrect » s'affiche. Contrôlez à la jauge manuelle ; s'il manque de l'huile, ajoutez-en impérativement avant de repartir, sinon le moteur peut s'abîmer."
          - ligne: 3
            libelle: "Révision"
            texte: "Clé fixe : la révision est dans moins de 1 000 km, faites-la très prochainement. Clé qui clignote : la date est passée, faites-la dès que possible."
      - id: renault
        notice: notice-renault-clio-5
        marque: Renault
        modele: Clio 5
        releve: pages 122, 131, 136, 137, 138 et 331
        consignes:
          - ligne: 1
            libelle: "STOP"
            texte: "Le voyant d'huile s'allume avec STOP et un signal sonore. Arrêtez-vous impérativement, coupez le contact et ne redémarrez pas. Vérifiez le niveau d'huile : s'il est normal, la panne vient d'ailleurs. Appelez un représentant de la marque."
          - ligne: 2
            libelle: "Niveau bas"
            texte: "L'alerte s'affiche au démarrage. Lisez le niveau à la jauge : il ne doit jamais descendre sous le repère « MINI »."
          - ligne: 3
            libelle: "Révision"
            texte: "« Faire révision » s'affiche avec le voyant Service. Faites-la le plus rapidement possible, et roulez avec ménagement d'ici là."
      - id: dacia
        notice: notice-dacia-sandero-3
        marque: Dacia
        modele: Sandero 3
        releve: pages 98, 105, 110, 111 et 294
        consignes:
          - ligne: 1
            libelle: "STOP"
            texte: "Le voyant d'huile s'allume avec STOP et un signal sonore. Arrêtez-vous impérativement, coupez le contact et ne redémarrez pas. Vérifiez le niveau d'huile : s'il est normal, la panne vient d'ailleurs. Appelez rapidement un représentant de la marque."
          - ligne: 2
            libelle: "Niveau bas"
            texte: "L'alerte s'affiche au démarrage. Lisez le niveau à la jauge : il ne doit jamais descendre sous le repère « MINI »."
          - ligne: 3
            libelle: "Révision"
            texte: "« Faire révision » s'affiche avec le voyant Service. Faites-la le plus rapidement possible, et roulez avec ménagement d'ici là."
      - id: seat
        notice: notice-seat-ibiza
        marque: Seat
        modele: Ibiza
        releve: pages 90 et 294
        consignes:
          - ligne: 1
            libelle: "Rouge"
            texte: "Arrêtez-vous immédiatement, éteignez le moteur et vérifiez le niveau d'huile. Le niveau est bon, mais le voyant clignote ? Ne repartez pas, ne laissez pas tourner le moteur et appelez un professionnel. S'il est fixe, faites de même par prudence, même si la notice ne le demande pas."
          - ligne: 2
            libelle: "Niveau bas"
            texte: "Le voyant est jaune. Contrôlez immédiatement le niveau, et ajoutez de l'huile dès que possible."
          - ligne: 3
            libelle: "Révision"
            texte: "La clé s'affiche avec « Entretien maintenant ! » ou « Service de vidange d'huile nécessaire ! » : faites faire l'entretien demandé."
      - id: toyota
        notice: notice-toyota-yaris
        marque: Toyota
        modele: Yaris
        releve: pages 292, 299 et 300
        consignes:
          - ligne: 1
            libelle: "Rouge"
            texte: "Arrêtez-vous immédiatement dans un endroit sûr et contactez un réparateur Toyota ou un autre réparateur qualifié."
          - ligne: 2
            libelle: "Niveau bas"
            texte: "« Niveau d'huile moteur faible » s'affiche. Vérifiez le niveau, et ajoutez de l'huile si nécessaire."
          - ligne: 3
            libelle: "Révision"
            texte: "« Entretien d'huile requis » s'affiche. Faites changer l'huile et le filtre à huile chez un réparateur Toyota ou un autre réparateur qualifié."
    autre:
      introduction: "Une 308, une 3008, une C4, une DS3, une Clio 4, une Mégane, une 208 plus ancienne : leur notice n'est pas encore relevée ici. Voici la consigne la plus prudente."
      consignes:
        - ligne: 1
          libelle: "Rouge"
          texte: "Arrêtez-vous dès que c'est sans danger, coupez le moteur et vérifiez le niveau d'huile. Même s'il est bon, ne repartez pas : appelez un garage ou l'assistance."
        - ligne: 2
          libelle: "Niveau bas"
          texte: "Vérifiez sans attendre le niveau à la jauge, voiture à plat et moteur arrêté, et ajoutez l'huile que demande votre notice. Le niveau est bon et l'alerte reste ? Faites contrôler la jauge électrique par un garage."
        - ligne: 3
          libelle: "Révision"
          texte: "Vous pouvez rouler, prudemment si le voyant Service est allumé aussi. Faites la révision ou la vidange dans les jours qui viennent, puis faites remettre l'indicateur à zéro."
      fin: "Le voyant est rouge et vous n'avez pas la notice ? Ne repartez pas : appelez un garage ou l'assistance."
  note_prix: "Montants relevés en décembre 2026 chez deux éditeurs au moins, pièce et main-d'œuvre comprises. « Selon la panne » : tout dépend des pièces touchées, demandez un devis. D'autres pannes sont possibles, comme une fuite d'huile."
  sommaire:
    - vers: "Peut-on rouler avec le voyant d'huile allumé ?"
      libelle: "Peut-on rouler ?"
    - vers: "Ce que le voyant veut dire"
      libelle: "Ce que le voyant veut dire"
    - vers: "Les pannes possibles, et ce qu'elles coûtent"
      libelle: "Les pannes et leur prix"
    - vers: "À dire au garage"
      libelle: "À dire au garage"
    - vers: "Vous vous demandez aussi"
      libelle: "Niveau bon, kilomètres, vidange"
  ensuite:
    niveau-huile: "Vérifier le niveau d'huile, étape par étape"
    huile-moteur: "Quelle huile mettre dans ma voiture"
    moteur-puretech: "Moteur PureTech : huile et courroie à surveiller"
illustration:
  fichier: voyant-huile-tableau-de-bord
  alt: "Trois voyants allumés au tableau de bord : pression d’huile en rouge, niveau d’huile et clé d’entretien en orange"
  legende: "La burette rouge : pression d’huile trop basse. La burette orange sur des vagues : niveau bas. La clé : vidange ou révision."
---

## Ce que le voyant veut dire

L'huile graisse les pièces du moteur. Quand elle manque, ou qu'elle n'arrive plus avec assez de pression, le moteur s'abîme ({{cite:notice-peugeot-208|p. 13 et p. 20}}).

Trois dessins se ressemblent, mais ne disent pas la même chose :

- **La burette rouge** : la pression d'huile est trop basse. C'est l'alerte grave, celle qui arrête la voiture ({{cite:notice-seat-ibiza|p. 294}} ; {{cite:notice-toyota-yaris|p. 292}}).
- **La burette orange ou jaune** : il manque de l'huile. Certaines voitures affichent un message à la place, comme « OIL » ou « Niveau d'huile incorrect ».
- **La clé** : la révision ou la vidange approche, ou la date est passée.

La burette rouge s'allume quand vous mettez le contact, puis s'éteint au bout de quelques secondes ? C'est normal ({{cite:notice-renault-clio-5|p. 137-138}} ; {{cite:notice-dacia-sandero-3|p. 111}}). Si elle s'allume en roulant, même un instant, arrêtez-vous.

## Les pannes possibles, et ce qu'elles coûtent

{{pannes}}

## À dire au garage

- La couleur du voyant, et s'il était fixe ou s'il clignotait.
- Le niveau lu à la jauge, et la quantité d'huile que vous avez ajoutée.
- La date et le kilométrage de la dernière vidange.
- Une tache d'huile sous la voiture, ou un bruit nouveau dans le moteur.

## Vous vous demandez aussi

### Le voyant d'huile s'allume, mais le niveau est bon

**Voyant rouge** : ne repartez pas. La panne vient d'ailleurs ({{cite:notice-renault-clio-5|p. 137-138}} ; {{cite:notice-dacia-sandero-3|p. 111}}). Ce peut être la pompe à huile ({{cite:motorservice-capteurs-huile|« Capteurs de pression d'huile »}}), ou le capteur et son branchement ({{cite:hella-manocontact-huile|p. 1}}) : seul un garage peut le dire.

**Voyant orange, ou message** : c'est peut-être la mesure du niveau qui est en panne.

- **Peugeot 208, Citroën C3**, message « Mesure niveau d'huile invalide » : le niveau n'est plus surveillé. Contrôlez-le à la jauge manuelle jusqu'à la réparation ({{cite:notice-peugeot-208|p. 20}} ; {{cite:notice-citroen-c3|p. 16}}).
- **Seat Ibiza**, voyant jaune qui clignote : le capteur est en panne. Faites-le réviser, et d'ici là, contrôlez le niveau à chaque plein ({{cite:notice-seat-ibiza|p. 294}}).
- **Renault Clio 5, Dacia Sandero 3**, message « Véhicule à contrôler » : un capteur est en défaut, celui de l'huile, d'une pédale ou de la batterie. Allez au plus tôt chez un représentant de la marque, en conduisant avec ménagement ({{cite:notice-renault-clio-5|p. 124}} ; {{cite:notice-dacia-sandero-3|p. 101}}).

### Voyant d'huile rouge qui clignote, ou allumé avec STOP

C'est la même consigne que pour le voyant rouge fixe : arrêtez-vous et coupez le moteur. Sur une Seat Ibiza, s'il clignote alors que le niveau est bon, ne laissez même pas le moteur tourner au ralenti ({{cite:notice-seat-ibiza|p. 294}}).

### Quel voyant s'allume quand il manque de l'huile ?

Un voyant jaune sur une Seat Ibiza, un message sur une Peugeot 208, une Citroën C3 ou une Toyota Yaris. Sur une Renault Clio 5 ou une Dacia Sandero 3, l'alerte s'affiche au démarrage ({{cite:notice-renault-clio-5|p. 131}} ; {{cite:notice-dacia-sandero-3|p. 105}}).

Dans tous les cas, c'est la jauge qui tranche : voici comment [vérifier le niveau d'huile](/huile-moteur/verifier-niveau/). Sur une Peugeot 208, la mesure affichée au tableau de bord ne vaut que voiture à plat, moteur arrêté depuis plus de 30 minutes ({{cite:notice-peugeot-208|p. 20}}).

Le niveau est sous le repère mini ? Ajoutez de l'huile avant de démarrer : les notices de la Peugeot 208 et de la Citroën C3 interdisent de démarrer le moteur ainsi ({{cite:notice-peugeot-208|p. 166}} ; {{cite:notice-citroen-c3|p. 112-113}}).

### Combien de km peut-on faire avec le voyant d'huile allumé ?

Rouge : aucun, vous vous arrêtez. Orange : aucune des six notices ne donne de distance, elles demandent de vérifier le niveau.

Seule la clé se compte en kilomètres. Sur une Peugeot 208 ou une Citroën C3, la clé fixe annonce une révision dans moins de 1 000 km ({{cite:notice-peugeot-208|p. 19-20}} ; {{cite:notice-citroen-c3|p. 15}}).

### Voyant clé, vidange ou révision : c'est urgent ?

Pas au point de vous arrêter, mais prenez rendez-vous dans les jours qui viennent. Lisez aussi le message affiché : sur une Peugeot 208 ou une Citroën C3, le voyant Service accompagne aussi « Niveau d'huile incorrect ». Dans ce cas, vérifiez le niveau sans attendre ({{cite:notice-peugeot-208|p. 20}} ; {{cite:notice-citroen-c3|p. 16}}).

Après l'entretien, l'indicateur se remet à zéro. La manipulation est dans votre notice, ou demandez au garage de le faire.
