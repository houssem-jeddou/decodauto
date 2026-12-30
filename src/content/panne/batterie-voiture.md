---
# Page de la vague B, étape 10, lot B2 (rédaction ouverte par la validation de la porte 10 le 16/11/2026, 19 h 26).
# Validée par Houssem le 17/11/2026 à 7 h 39 (« Je valide tout ! Fais le necessaire », sur la ligne de validation de
# travaux/etape-10/paquet-lot-b2-fin.md) ; empreinte posée et passage de exemples/ à src/content par la pull request
# du lot B2 (règle de passage).
# - Extraits et pages citées relus mot pour mot le 16/11/2026 (pdf.js dans Chrome) :
#   travaux/etape-10/textes/batterie-b2-verification.md, demarrage-batterie-verification.md et
#   autres-pannes-verification.md. Ligne 1 reprise mot pour mot de la page validée « voiture ne démarre pas ».
# - Source nouvelle au registre avec le lot : varta-interpretation-tests (document technique, demande n° 31).
# - Illustration dessinée pour le site : batterie-etiquette (générée par travaux/etape-10/generer-illustrations-b2.py).
# - Corrigé après la revue indépendante du 16/11/2026 (rapport « à corriger ») : question du gel en tête de l'arbre,
#   faits absents des relevés retirés, tension en tête de page ; corrections non relues par la revue.
# Format 3 le 30/12/2026 (demande de changement n° 51, lot 2) : mêmes title et H1 ; situations, arbre, pannes et textes
#   récrits, jamais validés : à valider par Houssem avec le lot 2.
id: batterie-voiture
title: "Voltage batterie voiture : batterie faible, que faire ?"
h1: "Batterie de voiture faible : comment le savoir, et que faire ?"
description: "Combien de volts, que veut dire « Batterie faible », pourquoi elle se vide, quand la changer : les bons gestes, avec les consignes des notices et les prix."
libelle_court: Batterie de voiture
question_decision: "Ma batterie de voiture est-elle faible, et faut-il la changer ?"
situations:
  - situation: "Les voyants du tableau de bord faiblissent ou ne s'allument pas, et le démarreur ne tourne pas"
    verdict: oui avec précautions
    urgence: sous quelques jours
    action: "Resserrez ou nettoyez les cosses de la batterie, puis démarrez avec une autre batterie (câbles ou booster) en suivant la notice de votre voiture. Sinon, faites contrôler la batterie et le circuit électrique par un garage, qui remplacera la batterie si nécessaire."
    citations:
      - source: notice-renault-clio-5
        emplacement: "p. 384, « Anomalies de fonctionnement », « Vous actionnez le démarreur » : témoins qui faiblissent ou ne s'allument pas, démarreur qui ne tourne pas"
        extrait: "Cosses de batterie mal serrées, débranchées ou oxydées. Resserrez-les, rebranchez-les ou nettoyez-les si elles sont oxydées. Batterie déchargée ou hors d'usage. Branchez une autre batterie sur la batterie défaillante. […] ou remplacez la batterie si nécessaire. […] Circuit défectueux. Consultez un Représentant de la marque."
        verdict: oui avec précautions
        urgence: sous quelques jours
      - source: notice-dacia-sandero-3
        emplacement: "p. 347, « Anomalies de fonctionnement », « Vous actionnez le démarreur » : témoins qui faiblissent ou ne s'allument pas, démarreur qui ne tourne pas"
        extrait: "Cosses de batterie mal serrées, débranchées ou oxydées. Resserrez-les, rebranchez-les ou nettoyez-les si elles sont oxydées. Batterie déchargée ou hors d'usage. Branchez une autre batterie sur la batterie défaillante […] ou remplacez la batterie si nécessaire. […] Circuit défectueux. Consultez un Représentant de la marque."
        verdict: oui avec précautions
        urgence: sous quelques jours
      - source: notice-seat-ibiza
        emplacement: "p. 303, « Charger ou changer la batterie »"
        extrait: "Si des problèmes de démarrage subsistent en raison de la charge insuffisante de la batterie, ils peuvent indiquer que la batterie du véhicule est défectueuse. Dans ce cas, nous vous conseillons de faire contrôler, recharger ou remplacer la batterie du véhicule par un Service Technique."
        verdict: oui avec précautions
        urgence: sous quelques jours
      - source: notice-toyota-yaris
        emplacement: "p. 319, 7.2.8 « Si le moteur ne démarre pas »"
        extrait: "Le moteur du système de démarrage ne tourne pas, les éclairages intérieurs et les phares ne s'allument pas, ou l'avertisseur sonore ne retentit pas. […] Contactez un concessionnaire ou un réparateur Toyota agréé, ou tout autre réparateur qualifié si vous ne pouvez pas résoudre le problème ou si vous ne connaissez pas les procédures de réparation."
        verdict: oui avec précautions
        urgence: sous quelques jours
  - situation: "Le message « Mode sauvegarde batterie », puis « Batterie faible Démarrer moteur », s'affiche au tableau de bord"
    verdict: oui avec précautions
    urgence: immédiate
    action: "Démarrez le moteur, hors d'un endroit fermé, et laissez-le tourner, ou roulez, jusqu'à ce que le message disparaisse."
    citations:
      - source: notice-renault-clio-5
        emplacement: "p. 339, « Batterie »"
        extrait: "Suivant véhicule, un système vérifie en continu l'état de charge de la batterie. Si celle-ci diminue, le message « Mode sauvegarde batterie » puis « Batterie faible Démarrer moteur » s'affiche au tableau de bord. Dans ce cas, démarrez le moteur et le message au tableau de bord disparaît."
        verdict: oui avec précautions
        urgence: immédiate
      - source: notice-dacia-sandero-3
        emplacement: "p. 301, « Batterie »"
        extrait: "Suivant véhicule, un système vérifie en continu l'état de charge de la batterie. Si celle-ci diminue, le message « Mode sauvegarde batterie 12V » puis « Batterie faible Démarrer moteur » s'affiche au tableau de bord. Dans ce cas, démarrez le moteur, roulez ou attendez jusqu'au le message au tableau de bord disparaît."
        verdict: oui avec précautions
        urgence: immédiate
  - situation: "L'indicateur coloré de la batterie (« œil magique ») signale un niveau d'électrolyte trop bas"
    verdict: oui avec précautions
    urgence: sous quelques jours
    action: "Faites réviser la batterie par un garage, qui la remplacera si nécessaire. N'ouvrez pas la batterie et n'ajoutez pas de liquide."
    citations:
      - source: notice-seat-ibiza
        emplacement: "p. 302-303, « Vérification du niveau d'électrolyte de la batterie »"
        extrait: "L'indicateur du regard circulaire (« œil magique ») change de couleur en fonction de l'état de charge et du niveau d'électrolyte de la batterie. On distingue deux couleurs : Jaune clair ou incolore : Le niveau d'électrolyte de la batterie est trop bas. Adressez-vous à un atelier spécialisé, faites réviser la batterie et si nécessaire, faites-la remplacer."
        verdict: oui avec précautions
        urgence: sous quelques jours
  - situation: "La batterie a gelé (une batterie déchargée peut geler vers 0 °C)"
    verdict: non, arrêt dès que possible
    urgence: immédiate
    action: "Ne la rechargez pas et ne démarrez pas avec des câbles : risque d'explosion. Faites appel à un garage ou à l'assistance, qui la contrôlera ou la remplacera."
    ecart_marques: "La notice Seat Ibiza interdit de démarrer avec des câbles et demande de remplacer toute batterie qui a gelé ; les notices Peugeot 208 et Citroën C3 interdisent la recharge et demandent de la faire contrôler."
    ecart_court: "Plus strict : Seat (remplacer la batterie, jamais de câbles). Moins stricts : Peugeot et Citroën (la faire contrôler)."
    citations:
      - source: notice-seat-ibiza
        emplacement: "p. 57, « Aide au démarrage »"
        extrait: "N'effectuez jamais un démarrage avec des câbles si l'une des batteries est gelée – risque d'explosion !"
        verdict: non, arrêt dès que possible
        urgence: immédiate
      - source: notice-seat-ibiza
        emplacement: "p. 302, « Batterie de 12 volts », avertissement"
        extrait: "Ne rechargez jamais une batterie gelée ou récemment dégelée – risque d'explosion et de blessures ! Toute batterie qui a gelé doit être remplacée. Une batterie déchargée peut geler à des températures proches de 0°C (+32°F)."
        verdict: non, arrêt dès que possible
        urgence: immédiate
      - source: notice-peugeot-208
        emplacement: "p. 189, « Recharger la batterie avec un chargeur de batterie »"
        extrait: "Ne jamais essayer de recharger une batterie gelée - Risque d'explosion ! Si la batterie a gelé, la faire contrôler par le réseau PEUGEOT ou par un atelier qualifié qui vérifiera que les composants internes n'ont pas été endommagés et que le conteneur ne s'est pas fissuré, ce qui impliquerait un risque de fuite d'acide toxique et corrosif."
        verdict: oui avec précautions
        urgence: sous quelques jours
      - source: notice-citroen-c3
        emplacement: "p. 138, « Recharger la batterie avec un chargeur de batterie »"
        extrait: "N'essayez jamais de recharger une batterie gelée - Risque d'explosion ! Si la batterie a gelé, faites-la contrôler par le réseau CITROËN ou par un atelier qualifié qui vérifiera que les composants internes n'ont pas été endommagés et que le conteneur ne s'est pas fissuré, ce qui impliquerait un risque de fuite d'acide toxique et corrosif."
        verdict: oui avec précautions
        urgence: sous quelques jours
  - voyant: batterie-rouge
voyants:
  - batterie-rouge
element_unique: arbre-de-decision
format: 3
format3:
  cas:
    - place: haut
      ligne: 1
      dessin: cle
      titre: "Ça ne démarre pas, les voyants faiblissent"
      consigne: "Resserrez les cosses, puis démarrez avec une autre batterie."
      suite: "Contact coupé et yeux protégés, nettoyez-les si elles sont oxydées. Pour les câbles ou le booster, suivez votre notice. Rien n'y fait ? Faites contrôler la batterie et le circuit électrique par un garage."
      lien:
        vers: "Les cosses : peut-on les resserrer soi-même ?"
        libelle: "Les cosses : vous, ou un garage ?"
    - place: haut
      ligne: 2
      dessin: batterie
      titre: "« Mode sauvegarde batterie » ou « Batterie faible » s'affiche"
      consigne: "Démarrez le moteur et laissez-le tourner, ou roulez."
      suite: "Faites-le sans attendre, hors d'un endroit fermé, jusqu'à ce que le message disparaisse."
      lien:
        vers: "« Mode sauvegarde batterie » ou « Batterie faible » : que veut dire ce message ?"
        libelle: Pourquoi ce message
    - place: haut
      ligne: 4
      dessin: froid
      titre: Elle a gelé
      consigne: "Ne la rechargez pas et ne démarrez pas avec des câbles."
      suite: "Elle peut exploser. Appelez un garage ou l'assistance pour la faire contrôler ou remplacer. À plat, une batterie peut geler vers 0 °C."
    - place: haut
      ligne: 5
      titre: "Le voyant batterie est allumé, moteur en marche"
      consigne: "Arrêtez-vous dès que c'est sans danger et coupez le contact."
      suite: "La batterie ne se recharge plus. Ne repartez que si votre notice le permet : éteignez alors tout ce qui n'est pas indispensable et allez droit à l'atelier le plus proche. Sinon, appelez un garage ou l'assistance."
      lien:
        page: voyant-batterie
        libelle: Choisir ma voiture
    - place: question
      ligne: 3
      titre: Il est jaune clair ou incolore
      consigne: "Le liquide est trop bas. Faites réviser la batterie par un garage, qui la remplacera si nécessaire."
      suite: "N'ouvrez pas la batterie et n'ajoutez rien dedans."
  note_prix: "Montants relevés en décembre 2026 chez deux éditeurs au moins. Pour la recharge, c'est le prix d'un chargeur ; pour le remplacement, celui de la batterie et de la pose. « Selon la panne » : demandez un devis."
  sommaire:
    - vers: Cinq questions pour savoir quoi faire
      libelle: Cinq questions pour décider
    - vers: "Combien de volts, et combien d'Ah ?"
      libelle: Volts et ampères-heures
    - vers: "« Mode sauvegarde batterie » ou « Batterie faible » : que veut dire ce message ?"
      libelle: Le message « Mode sauvegarde batterie »
    - vers: Le rond de couleur sur la batterie
      libelle: Le rond de couleur
    - vers: Pourquoi se décharge-t-elle ?
      libelle: Pourquoi elle se vide
    - vers: "Les cosses : peut-on les resserrer soi-même ?"
      libelle: Resserrer les cosses
    - vers: "Les pannes possibles, et ce qu'elles coûtent"
      libelle: Les pannes et leur prix
  ensuite:
    batterie-recharger: "La recharger : chargeur ou câbles"
    batterie-changer: "La changer : vous, ou un garage ?"
    voiture-ne-demarre-pas: "La voiture ne démarre pas : toutes les causes"
illustration:
  fichier: batterie-etiquette
  alt: "Le dessus d'une batterie de 12 volts : l'étiquette donne la tension et la capacité, un petit rond de couleur montre l'état"
  legende: "L'étiquette donne la tension (12 V) et la capacité (Ah). Le petit rond de couleur n'existe pas sur toutes les batteries."
symptome: "Démarrages difficiles, voyants faibles quand vous mettez le contact, message « Batterie faible » ou voyant batterie allumé."
carburant: essence et diesel
contexte:
  - au démarrage
  - par grand froid
  - après de petits parcours
  - après une longue immobilisation
cout_probable:
  base_de_calcul: "Chaque cause est classée d'après la pièce la plus lourde qu'elle peut toucher (liste des pièces du site). Les causes viennent des notices lues : leurs rubriques sur la batterie, sa recharge et son remplacement."
  sources:
    - notice-renault-clio-5
    - notice-dacia-sandero-3
    - notice-seat-ibiza
    - notice-peugeot-208
    - notice-citroen-c3
sources:
  - notice-renault-clio-5
  - notice-dacia-sandero-3
  - notice-seat-ibiza
  - notice-peugeot-208
  - notice-citroen-c3
  - notice-toyota-yaris
  - varta-interpretation-tests
auteur: houssem-jeddou
date_publication: 2026-11-16
date_modification: 2026-11-21
date_revue: 2026-11-16
prochaine_revue: 2027-11-16
validation: 7f5936e91a5b9ceabe928bc73dd845dcdc0863927e225b257598432b77daa5ea
causes:
  - cause: Elle est à plat
    explication: "Les petits trajets, la ville, le froid et la radio moteur arrêté la vident. Rechargez-la."
    pieces:
      - recharge-batterie
  - cause: Des cosses sales ou mal serrées
    explication: "Le courant passe mal et le démarreur ne tourne pas. Nettoyez-les et resserrez-les."
    prix: gratuit ou presque
    pieces:
      - cosses-de-batterie
  - cause: Elle est en fin de vie
    explication: "La voiture démarre mal même après une recharge. Faites contrôler la batterie avant d'en acheter une."
    pieces:
      - batterie
  - cause: Le liquide est trop bas
    explication: "Le rond de couleur le signale, sur les batteries qui en ont un. Faites-la réviser."
    pieces:
      - batterie
  - cause: Elle a gelé
    explication: "Ne la rechargez pas : elle peut exploser. Faites-la contrôler ou remplacer."
    pieces:
      - batterie
  - cause: Elle ne se recharge plus en roulant
    explication: "Le voyant batterie s'allume moteur en marche. La courroie de l'alternateur peut être détendue ou cassée."
    prix: selon la panne
    pieces:
      - courroie-d-alternateur
      - alternateur
---

## Cinq questions pour savoir quoi faire

{{arbre}}

1. Fait-il autour de 0 °C ou moins, et la batterie a-t-elle pu geler ?
   - Oui, ou vous n'en êtes pas sûr : ne la rechargez pas, et pas de câbles. {{verdict:ligne-4}}
   - Non : passez à la question 2.
2. Contact mis, les voyants sont-ils faibles ou éteints, et le démarreur muet ?
   - Oui : resserrez ou nettoyez les cosses si votre notice le permet, puis démarrez avec une autre batterie. Rien n'y fait ? Appelez un garage. {{verdict:ligne-1}}
   - Non : passez à la question 3.
3. Le message « Batterie faible » ou « Mode sauvegarde batterie » s'affiche-t-il ?
   - Oui : démarrez le moteur, hors d'un endroit fermé, jusqu'à ce qu'il disparaisse. {{verdict:ligne-2}}
   - Non : passez à la question 4.
4. Moteur en marche, le voyant batterie rouge est-il allumé ?
   - Oui : la batterie ne se recharge plus. {{verdict:batterie-rouge}}
   - Non : passez à la question 5.
5. Le rond de couleur, sur la batterie, est-il jaune clair ou incolore ?
   - Oui : faites réviser la batterie. {{verdict:ligne-3}}
   - Non, ou il n'y en a pas : si la voiture démarre encore mal, faites contrôler la batterie. {{verdict:ligne-1}}

### Les symptômes d'une batterie faible

Le démarreur tourne lentement ou ne tourne pas, les phares éclairent peu, le klaxon est faible ou muet ({{cite:notice-toyota-yaris|p. 319}}). Des cosses desserrées ou oxydées donnent les mêmes signes : regardez-les d'abord.

## Combien de volts, et combien d'Ah ?

### 12 volts, et 12,8 quand elle est bien chargée

Une batterie de voiture est une batterie de 12 volts. Mesurée au repos, sans rien d'allumé, elle affiche 12,8 volts quand elle est pleine, selon le fabricant VARTA. En dessous de 12,4 volts, il faut la recharger ({{cite:varta-interpretation-tests|« Interprétation des tests de batteries »}}).

Les notices lues ne donnent aucune tension à mesurer. Pour les batteries AGM et EFB, deux technologies récentes, VARTA demande un test plus poussé, en atelier.

N'utilisez jamais un booster de 24 volts ou plus : les notices des Peugeot 208 et Citroën C3 l'interdisent ({{cite:notice-peugeot-208|p. 187}} ; {{cite:notice-citroen-c3|p. 137}}).

### Les ampères-heures (Ah) : autant que l'ancienne

La bonne capacité dépend de la version de la voiture. Lisez l'étiquette de la batterie d'origine, ou la notice, et prenez au moins autant d'Ah et de courant de démarrage à froid ({{cite:notice-toyota-yaris|p. 321}}).

Avec le Stop & Start, il faut une batterie spéciale, aux mêmes caractéristiques que l'ancienne ({{cite:notice-seat-ibiza|p. 303}}). Avant d'en acheter une, regardez [qui peut la changer](/batterie-voiture/changer/) sur votre voiture.

## « Mode sauvegarde batterie » ou « Batterie faible » : que veut dire ce message ?

La batterie se vide, et la voiture vous le dit. La Renault Clio 5 affiche « Mode sauvegarde batterie », puis « Batterie faible Démarrer moteur » ({{cite:notice-renault-clio-5|p. 339}}). La Dacia Sandero 3 fait pareil, avec « Mode sauvegarde batterie 12V » ({{cite:notice-dacia-sandero-3|p. 301}}).

Démarrez le moteur et laissez-le tourner, ou roulez, jusqu'à ce que le message disparaisse. Jamais dans un endroit fermé : les gaz d'échappement intoxiquent ({{cite:notice-seat-ibiza|p. 213}}).

Le premier message peut venir après 5 à 30 minutes passées à vous servir de la voiture, moteur arrêté. Il prévient que la radio, l'éclairage intérieur, la navigation, la ventilation ou la prise peuvent se couper tout seuls ({{cite:notice-renault-clio-5|p. 339}} ; {{cite:notice-dacia-sandero-3|p. 301}}).

## Le rond de couleur sur la batterie

Certaines batteries ont un petit rond de couleur sur le dessus, l'« œil magique ». Sur la Seat Ibiza, noir veut dire que le niveau du liquide est bon ({{cite:notice-seat-ibiza|p. 302-303}}).

{{cas:3}}

### Et s'il est vert ?

Aucune notice lue ne parle de vert. Lisez l'étiquette de la batterie : elle donne le sens de ses couleurs.

## Pourquoi se décharge-t-elle ?

Les petits trajets, la ville, le froid et la radio moteur arrêté la vident ({{cite:notice-renault-clio-5|p. 339}} ; {{cite:notice-dacia-sandero-3|p. 301}}). Une voiture qui ne roule pas se décharge aussi toute seule ({{cite:notice-toyota-yaris|p. 321}}).

Vous ne faites que de petits trajets, ou la voiture va rester longtemps sans rouler ? Les notices des Peugeot 208 et Citroën C3 conseillent de [recharger la batterie](/batterie-voiture/recharger/) ({{cite:notice-peugeot-208|p. 188}} ; {{cite:notice-citroen-c3|p. 137}}). Et l'hiver, protégez-la du froid ({{cite:notice-seat-ibiza|p. 302}}).

## Les cosses : peut-on les resserrer soi-même ?

Ce sont les deux pinces fixées sur les bornes de la batterie. Elles doivent être propres et bien serrées ({{cite:notice-seat-ibiza|p. 301}} ; {{cite:notice-citroen-c3|p. 114}}).

Sur une Peugeot 208 ou une Citroën C3, oui : leur notice le demande ({{cite:notice-peugeot-208|p. 13}} ; {{cite:notice-citroen-c3|p. 10}}). Coupez le contact, protégez-vous les yeux et le visage, et restez loin de toute flamme : une batterie peut exploser ({{cite:notice-peugeot-208|p. 187}} ; {{cite:notice-citroen-c3|p. 136}}). Par prudence, ne le faites jamais au bord d'une route, même si la notice ne le dit pas : appelez plutôt l'assistance.

Sur une Renault Clio 5 ou une Dacia Sandero 3, la notice se contredit. Elle demande de resserrer ou de nettoyer les cosses ({{cite:notice-renault-clio-5|p. 384}} ; {{cite:notice-dacia-sandero-3|p. 347}}), mais aussi de laisser à un professionnel tout travail sur la batterie, même la débrancher ({{cite:notice-renault-clio-5|p. 341}} ; {{cite:notice-dacia-sandero-3|p. 302}}). Par prudence, laissez faire un garage.

Sur une Seat Ibiza, laissez faire un atelier, comme le demande sa notice ({{cite:notice-seat-ibiza|p. 301}}). Avec une autre voiture, suivez la vôtre, ou appelez un garage.

## Les pannes possibles, et ce qu'elles coûtent

{{pannes}}
