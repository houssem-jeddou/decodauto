---
# Page « voyant AdBlue » de la vague A (étape 8, lot 5c), rédigée le 14/11/2026 et validée par Houssem le 14/11/2026 (19 h 53) ;
# mise à jour par la demande de changement n° 25 (lignes AdBlue de la base), validée par Houssem le 14/11/2026 (22 h 45).
# Format 3 le 30/12/2026 (demande de changement n° 51, travaux/etape-12/demande-changement-51.md) : mêmes title, H1, situations et
# verdicts ; textes, causes et consignes par voiture réécrits, jamais validés : à valider par Houssem avec le lot 1 des voyants.
id: voyant-adblue
title: "Voyant AdBlue allumé : peut-on rouler, que faire ?"
h1: "Voyant AdBlue : réserve basse, défaut antipollution ou démarrage impossible"
description: "Voyant AdBlue : ajoutez-en avant 0 km, sinon la voiture ne redémarre plus. Défaut : garage au plus tôt. Avec le voyant moteur : arrêtez-vous."
libelle_court: Voyant AdBlue
question_decision: Puis-je continuer à rouler avec le voyant AdBlue allumé ?
situations:
  - voyant: adblue-reserve
  - voyant: adblue-defaut
  - voyant: moteur-orange-fixe
  - voyant: adblue-demarrage-impossible
voyants:
  - adblue-reserve
  - adblue-defaut
  - moteur-orange-fixe
  - adblue-demarrage-impossible
cout_probable:
  base_de_calcul: "Chaque cause est classée d'après la pièce la plus lourde qu'elle peut toucher (liste des pièces du site) : du plein d'AdBlue, que vous pouvez faire vous-même, à la panne du système (réservoir, pompe ou injecteur)."
  prise_en_charge:
    - couverture-reservoir-adblue
  sources:
    - notice-dacia-sandero-3
    - notice-peugeot-208
    - notice-renault-clio-5
    - notice-seat-ibiza
sources:
  - notice-citroen-c3
  - notice-dacia-sandero-3
  - notice-peugeot-208
  - notice-renault-clio-5
  - notice-seat-ibiza
  - stellantis-reservoir-adblue
  - commission-ue-reservoir-adblue
element_unique: tableau
auteur: houssem-jeddou
date_publication: 2026-11-14
date_modification: 2026-12-30
date_revue: 2026-11-14
prochaine_revue: 2027-11-14
# Encadré de décision (question, lignes, coût probable et pièces des causes) revalidé par Houssem le 14/11/2026 (22 h 45),
# avec les faits du texte (paquet travaux/etape-8/paquet-demande-25.md).
# Encadré revalidé par Houssem le 24/12/2026 à 8 h 10 : seule la ligne d'écart du voyant moteur change (Citroën ajoutée, Seat
#   alignée sur sa notice ; paquet travaux/etape-12/format-3/paquet-format-3.md, §7).
validation: af0ecb4190ad215598cbfe68f927a4ad613e2fe71a57f1d05f6bc344a730c994
causes:
  - cause: "Le réservoir d'AdBlue est presque vide"
    explication: "C'est le cas quand des kilomètres s'affichent sans message de défaut. Mettez au moins 5 litres : en dessous, certaines voitures ne comptent pas le remplissage."
    pieces:
      - appoint-adblue
    prix: le prix du bidon
  - cause: "Le plein est fait, la voiture ne l'a pas encore vu"
    explication: "Elle a besoin d'un peu de temps : de 10 secondes à 5 minutes, selon la notice. La marche à suivre est plus bas."
    pieces:
      - fonctionnement-normal
    prix: rien à payer
  - cause: "D'abord : lire le code au garage"
    explication: "C'est la première étape quand un message de défaut s'affiche. Un diagnostic plus poussé peut coûter davantage : demandez le prix avant."
    pieces:
      - lecture-du-code
  - cause: "Réservoir, pompe ou injecteur en panne, ou mauvais liquide"
    explication: "Les notices parlent d'un défaut du système, sans dire quelle pièce lâche. C'est le garage qui la trouve : demandez un devis."
    pieces:
      - systeme-adblue
    prix: selon la panne
format: 3
format3:
  cas:
    - place: haut
      ligne: 1
      titre: "Voyant AdBlue, avec des kilomètres, sans message de défaut"
      consigne: "Ajoutez de l'AdBlue sans attendre, avant d'arriver à 0 km."
      suite: "À la pompe ou avec un bidon, au moins la quantité minimale indiquée par votre notice. À zéro, le moteur ne redémarre plus."
      lien:
        vers: "Peut-on rouler avec le voyant AdBlue allumé ?"
        libelle: "Voir pour ma voiture"
    - place: haut
      ligne: 2
      titre: "Voyant AdBlue, avec un message de défaut"
      consigne: "Allez au garage au plus tôt, avant d'arriver à 0 km."
      suite: "Par exemple « Antipollution à contrôler » ou « … KM blocage antipollution ». Le voyant moteur est allumé aussi ? Suivez le cas suivant. Vous venez d'ajouter de l'AdBlue ? Dites-le au garage : un mauvais liquide peut déclencher l'alerte."
    - place: haut
      ligne: 3
      lampes:
        - voyant: adblue-defaut
        - voyant: moteur-orange-fixe
      titre: "Voyant AdBlue et voyant moteur ensemble"
      consigne: "Arrêtez-vous dès que c'est sans danger. La suite dépend de votre voiture."
      suite: "Ne repartez que si votre notice le permet, prudemment et droit au garage ; sinon, appelez un garage ou l'assistance. Les cinq notices lues ici le permettent."
    - place: haut
      ligne: 4
      titre: "« 0 km », ou « démarrage impossible »"
      consigne: "Arrêtez-vous dans un endroit sûr et plat, et ajoutez de l'AdBlue avant de repartir."
      suite: "Au moins la quantité minimale indiquée par votre notice. Ce n'est pas un réservoir vide, mais une panne ? Appelez un garage ou l'assistance."
  voitures:
    titre: "Peut-on rouler avec le voyant AdBlue allumé ?"
    introduction: "Des kilomètres affichés, sans message de défaut : oui, le temps d'ajouter de l'AdBlue. Un message de défaut : oui, jusqu'au garage. Avec le voyant moteur : arrêtez-vous d'abord. À 0 km : non. Touchez votre voiture, si c'est un diesel."
    liste:
      - id: peugeot
        notice: notice-peugeot-208
        marque: Peugeot
        modele: "208"
        releve: pages 13, 15, 16 et 22
        consignes:
          - ligne: 1
            libelle: "Réserve"
            texte: "Entre 2 400 et 800 km : ajoutez de l'AdBlue. Sous 800 km : faites-le rapidement. Sous 100 km : c'est impératif, sinon la voiture ne redémarre plus."
          - ligne: 2
            libelle: "Défaut"
            voir: 3
          - ligne: 3
            libelle: "Avec le voyant moteur"
            texte: "Allez au plus tôt dans le réseau Peugeot ou un atelier qualifié. Avec le message « Défaut antipollution », il vous reste 1 100 km au plus : ensuite, la voiture ne redémarre plus."
          - ligne: 4
            libelle: "À 0 km"
            texte: "Réservoir vide : ajoutez au moins 5 litres d'AdBlue pour redémarrer. Si c'est une panne, appelez le réseau Peugeot ou un atelier qualifié."
      - id: citroen
        notice: notice-citroen-c3
        marque: Citroën
        modele: C3
        releve: pages 9, 11, 12 et 13
        consignes:
          - ligne: 1
            libelle: "Réserve"
            texte: "Moteur 1.5 BlueHDi : ajoutez de l'AdBlue dès 2 400 km, rapidement sous 800 km, impérativement sous 100 km. Moteur 1.6 BlueHDi : rapidement dès 2 400 km, impérativement sous 600 km."
          - ligne: 2
            libelle: "Défaut"
            voir: 3
          - ligne: 3
            libelle: "Avec le voyant moteur"
            texte: "Allez au plus tôt dans le réseau Citroën ou un atelier qualifié. Avec le message « Défaut antipollution », il vous reste 1 100 km au plus : ensuite, la voiture ne redémarre plus."
          - ligne: 4
            libelle: "À 0 km"
            texte: "Réservoir vide : ajoutez au moins 5 litres d'AdBlue pour redémarrer. Si c'est une panne, appelez le réseau Citroën ou un atelier qualifié."
      - id: renault
        notice: notice-renault-clio-5
        marque: Renault
        modele: Clio 5
        releve: pages 139, 166 et 167
        consignes:
          - ligne: 1
            libelle: "Réserve"
            texte: "« Remplir AdBlue avant 1200 km » : prévoyez le plein d'AdBlue. « … KM blocage remplir AdBlue » : faites-le dès que possible."
          - ligne: 2
            libelle: "Défaut"
            texte: "« Antipollution », « Qualité AdBlue » ou « Injection AdBlue à contrôler » : allez chez un représentant de la marque le plus tôt possible. « … KM blocage antipollution » : il reste moins de 800 km avant le blocage."
          - ligne: 3
            libelle: "Avec le voyant moteur"
            texte: "Consultez au plus tôt un représentant de la marque."
          - ligne: 4
            libelle: "À 0 km"
            texte: "« 0 KM blocage remplir AdBlue » : faites vous-même le plein d'AdBlue pour pouvoir redémarrer. « 0 KM blocage antipollution » : c'est une panne, appelez un représentant de la marque."
      - id: dacia
        notice: notice-dacia-sandero-3
        marque: Dacia
        modele: Sandero 3
        releve: pages 113, 138 et 139
        consignes:
          - ligne: 1
            libelle: "Réserve"
            texte: "« Remplir AdBlue avant 1200 km » : prévoyez le plein d'AdBlue. « … KM blocage remplir AdBlue » : faites-le dès que possible."
          - ligne: 2
            libelle: "Défaut"
            texte: "« Antipollution », « Qualité AdBlue » ou « Injection AdBlue à contrôler » : allez chez un représentant de la marque le plus tôt possible. « … KM blocage antipollution » : il reste moins de 800 km avant le blocage."
          - ligne: 3
            libelle: "Avec le voyant moteur"
            texte: "Consultez au plus tôt un représentant de la marque."
          - ligne: 4
            libelle: "À 0 km"
            texte: "« 0 KM blocage remplir AdBlue » : faites vous-même le plein d'AdBlue pour pouvoir redémarrer. « 0 KM blocage antipollution » : c'est une panne, appelez un représentant de la marque."
      - id: seat
        notice: notice-seat-ibiza
        marque: Seat
        modele: Ibiza
        releve: pages 286, 287 et 288
        consignes:
          - ligne: 1
            libelle: "Réserve"
            texte: "Le voyant est jaune. Ajoutez de l'AdBlue dans les kilomètres indiqués ; la notice recommande de le faire faire dans un atelier spécialisé."
          - ligne: 2
            libelle: "Défaut"
            texte: "Le voyant AdBlue et la clé sont jaunes. Allez dans un atelier spécialisé et faites réviser le système."
          - ligne: 3
            libelle: "Avec le voyant moteur"
            texte: "Levez le pied et roulez prudemment jusqu'à l'atelier spécialisé le plus proche."
          - ligne: 4
            libelle: "À 0 km"
            texte: "Le voyant est rouge. Arrêtez-vous dans un endroit sûr et plat, et ajoutez environ 5 litres d'AdBlue. Avec la clé, rouge aussi, c'est une panne : appelez un atelier spécialisé."
    autre:
      introduction: "Une 308, une 3008, une C4, une DS3, une Clio 4, une Mégane, une 208 plus ancienne : leur notice n'est pas encore relevée ici. Voici la consigne la plus prudente."
      consignes:
        - ligne: 1
          libelle: "Réserve"
          texte: "Ajoutez de l'AdBlue sans attendre, à la pompe ou avec un bidon, au moins la quantité minimale indiquée par votre notice, avant d'arriver à 0 km."
        - ligne: 2
          libelle: "Défaut"
          texte: "Allez au garage au plus tôt, avant d'arriver à 0 km. Vous venez d'ajouter de l'AdBlue ? Dites-le au garage."
        - ligne: 3
          libelle: "Avec le voyant moteur"
          texte: "Arrêtez-vous dès que c'est sans danger. Ne repartez que si votre notice le permet, prudemment et droit au garage ; sinon, appelez un garage ou l'assistance."
        - ligne: 4
          libelle: "À 0 km"
          texte: "Arrêtez-vous dans un endroit sûr et plat. Ajoutez de l'AdBlue, au moins la quantité minimale indiquée par votre notice, avant de repartir. Si c'est une panne, appelez un garage ou l'assistance."
      fin: "Le compteur arrive à zéro et vous n'avez pas la notice ? Ajoutez de l'AdBlue ou allez au garage avant, tant que la voiture démarre."
  note_prix: "Montant relevé en décembre 2026 chez deux éditeurs. « Selon la panne » : tout dépend de la pièce, demandez un devis avant d'accepter."
  sommaire:
    - vers: "Peut-on rouler avec le voyant AdBlue allumé ?"
      libelle: "Peut-on rouler ?"
    - vers: "Ce que le voyant veut dire"
      libelle: "Ce que le voyant veut dire"
    - vers: "Les pannes possibles, et ce qu'elles coûtent"
      libelle: "Les pannes et leur prix"
    - vers: "À dire au garage"
      libelle: "À dire au garage"
    - vers: "Vous vous demandez aussi"
      libelle: "1 100 km, remplissage, messages"
  ensuite:
    voyant-moteur: "Voyant moteur allumé : que faire"
    voiture-ne-demarre-pas: "La voiture ne démarre pas : trouver pourquoi"
illustration:
  fichier: voyant-adblue-autonomie
  alt: "Le voyant AdBlue allumé avec un message d’autonomie"
  legende: "Exemple d’écran d’une Renault Clio 5 ou d’une Dacia Sandero 3 : il reste 750 km avant le blocage."
---

## Ce que le voyant veut dire

L'AdBlue est un liquide à base d'urée. Les diesels récents s'en servent pour nettoyer leurs gaz d'échappement ({{cite:notice-peugeot-208|p. 170}}).

Quand le réservoir est vide, ou quand le système est en panne trop longtemps, un dispositif réglementaire empêche le moteur de redémarrer ({{cite:notice-peugeot-208|p. 170}}). La voiture vous prévient avant, en comptant les kilomètres qui restent. Le blocage se fait quand vous coupez le contact, pas en roulant ({{cite:notice-renault-clio-5|p. 167}}).

Regardez donc le message, pas seulement le dessin :

- **Des kilomètres, et rien d'autre** : le réservoir se vide. Il suffit de le remplir à temps.
- **« Antipollution à contrôler » ou « Défaut antipollution »**, même avec des kilomètres : quelque chose ne marche pas. Remplir le réservoir ne suffira pas.
- **« 0 km » ou « démarrage impossible »** : si vous coupez le moteur, il ne redémarrera pas.

## Les pannes possibles, et ce qu'elles coûtent

{{pannes}}

## À dire au garage

- Le message exact, et les kilomètres affichés.
- La date du dernier plein d'AdBlue, la quantité versée et la marque du bidon ou de la station.
- Les autres voyants allumés : moteur, Service, clé.
- Si le message a disparu au trajet suivant, puis est revenu.

## Vous vous demandez aussi

### Défaut antipollution, démarrage impossible dans 1 100 km : que faire ?

C'est une panne du système, pas un manque d'AdBlue. Sur une Peugeot 208 ou une Citroën C3, le voyant AdBlue et le voyant moteur s'allument alors ensemble ({{cite:notice-peugeot-208|p. 16}} ; {{cite:notice-citroen-c3|p. 13}}).

Si le défaut était passager, l'alerte disparaît au trajet suivant. S'il dure 50 km, il est confirmé, et la voiture ne redémarrera plus après 1 100 km au plus ({{cite:notice-peugeot-208|p. 22}}).

N'attendez pas la fin du compteur. La consigne est celle du [voyant moteur](/voyants/moteur/) : arrêtez-vous dès que c'est sans danger. La notice de ces deux voitures laisse ensuite rejoindre un garage : allez-y tout de suite.

Sur une Renault Clio 5 ou une Dacia Sandero 3, le compteur part de 800 km. Le message est « … KM blocage antipollution » ({{cite:notice-renault-clio-5|p. 167}} ; {{cite:notice-dacia-sandero-3|p. 139}}).

### Le voyant AdBlue reste allumé après le remplissage

Avez-vous mis assez de liquide ? Sur une Peugeot 208 ou une Seat Ibiza, moins de 5 litres ne comptent pas ({{cite:notice-peugeot-208|p. 171}} ; {{cite:notice-seat-ibiza|p. 287}}).

La voiture a aussi besoin d'un peu de temps :

- **Renault Clio 5, Dacia Sandero 3** : démarrez et attendez 10 secondes à l'arrêt. Sinon, le message reste plusieurs dizaines de minutes ({{cite:notice-renault-clio-5|p. 164}} ; {{cite:notice-dacia-sandero-3|p. 136}}).
- **Seat Ibiza** : mettez le contact et attendez au moins 30 secondes avant de démarrer ({{cite:notice-seat-ibiza|p. 287}}).
- **Peugeot 208, Citroën C3, si le réservoir était vide** : attendez 5 minutes sans ouvrir la porte du conducteur ni remettre le contact. Mettez ensuite le contact, patientez 10 secondes, puis démarrez ({{cite:notice-peugeot-208|p. 171}} ; {{cite:notice-citroen-c3|p. 117}}).

Un message de défaut est toujours là ? Allez au garage au plus tôt : le liquide versé n'est peut-être pas le bon ({{cite:notice-seat-ibiza|p. 286}}).

### À combien de kilomètres le voyant s'allume-t-il ?

- **Peugeot 208, et Citroën C3 à moteur 1.5** : dès 2 400 km, pendant 30 secondes à chaque démarrage. Sous 800 km, il reste allumé. Sous 100 km, il clignote ({{cite:notice-peugeot-208|p. 15}} ; {{cite:notice-citroen-c3|p. 12-13}}).
- **Citroën C3 à moteur 1.6** : il reste allumé dès 2 400 km et clignote sous 600 km. Le voyant Service s'allume alors aussi, sans que ce soit une panne ({{cite:notice-citroen-c3|p. 12}}).
- **Renault Clio 5, Dacia Sandero 3** : un message à 2 400 km, le voyant à 1 200 km. Sous 800 km, le message revient tous les 100 km, puis tous les 50 km ({{cite:notice-renault-clio-5|p. 166}} ; {{cite:notice-dacia-sandero-3|p. 138}}).
- **Seat Ibiza** : un message à 2 400 km, le voyant jaune à 1 000 km, puis rouge à 0 km ({{cite:notice-seat-ibiza|p. 286}}).

Sur une Peugeot 208, l'autonomie se lit aussi à l'écran tactile : menu Conduite / Véhicule, touche « Check » ({{cite:notice-peugeot-208|p. 21}}).

### Peut-on mettre de l'AdBlue soi-même ?

Oui. Garez-vous à plat, coupez le contact, et prenez un liquide à la norme ISO 22241, écrite sur le bidon ({{cite:notice-peugeot-208|p. 170-171}} ; {{cite:notice-renault-clio-5|p. 163}}).

- **Jamais dans le réservoir de gazole.** Le moteur peut être endommagé ({{cite:notice-seat-ibiza|p. 288}}).
- **Pas d'eau, pas de bidon de récupération** : le liquide doit rester pur ({{cite:notice-peugeot-208|p. 170}}).
- **À la pompe, arrêtez au premier déclic**, et n'utilisez pas celle des poids lourds ({{cite:notice-citroen-c3|p. 116 et p. 118}}).
- **Au bidon, 10 à 13 litres** suffisent sur une Peugeot 208 ou une Citroën C3 ({{cite:notice-peugeot-208|p. 171}} ; {{cite:notice-citroen-c3|p. 118}}). La Seat Ibiza n'en prend pas plus de 11 ({{cite:notice-seat-ibiza|p. 287}}).
- **Par grand froid** : l'AdBlue gèle vers -11 °C. Laissez la voiture quelques heures dans un endroit moins froid avant de remplir ({{cite:notice-peugeot-208|p. 171}}).
- **Sur la peau**, lavez à l'eau et au savon. **Dans les yeux**, rincez au moins 15 minutes et voyez un médecin si la brûlure persiste. **Avalé**, rincez la bouche et buvez beaucoup d'eau ({{cite:notice-peugeot-208|p. 171}}).
- **Sur la carrosserie**, rincez tout de suite à l'eau froide ({{cite:notice-peugeot-208|p. 171}}).

Gardez le bidon hors de portée des enfants, et pas dans la voiture ({{cite:notice-peugeot-208|p. 171}}).

### « Défaut de consommation du réactif » : c'est quoi ?

« Réactif », c'est l'AdBlue : les notices de la Renault Clio 5 et de la Dacia Sandero 3 l'appellent ainsi ({{cite:notice-renault-clio-5|p. 163}} ; {{cite:notice-dacia-sandero-3|p. 135}}). Ce message n'est dans aucune des cinq notices lues ici. Par prudence, traitez-le comme un défaut : allez au garage au plus tôt, avant d'arriver à 0 km.
