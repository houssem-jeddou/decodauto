---
# Page de la vague B, étape 10, lot B2 (rédaction ouverte par la validation de la porte 10 le 16/11/2026, 19 h 26).
# Validée par Houssem le 17/11/2026 à 7 h 39 (« Je valide tout ! Fais le necessaire », sur la ligne de validation de
# travaux/etape-10/paquet-lot-b2-fin.md) ; empreinte posée et passage de exemples/ à src/content par la pull request
# du lot B2 (règle de passage).
# - Extraits et pages citées relus mot pour mot le 16/11/2026 (pdf.js dans Chrome) :
#   travaux/etape-10/textes/batterie-b2-verification.md et autres-pannes-verification.md (Dacia p. 302, Peugeot
#   p. 168, Citroën p. 114, Toyota p. 321 : résumé relu à l'écran, cité par renvoi de page seulement).
# - Consigne du brief : les étapes ne décrivent que ce que décrivent les notices ; la décision en tête renvoie au
#   professionnel quand la notice le demande (proposition du 16/11, à valider avec le lot).
# - Illustration dessinée pour le site : batterie-ordre-bornes (travaux/etape-10/generer-illustrations-b2.py).
# - Corrigé après la revue indépendante du 16/11/2026 (rapport « à corriger ») : extrait Seat de la ligne 2 ramené à ce
#   texte relu mot pour mot à l'écran le 16/11/2026 vers 23 h 15 (PDF 304 → p. 302), niveau tiré de la grille ; Seat p. 301 citée à la ligne 1 ; étapes rattachées aux notices Seat Ibiza et Toyota Yaris ; borne (+) seule
#   ramenée à la longue immobilisation ; faits absents des relevés retirés ; corrections non relues par la revue.
# Format 3 le 30/12/2026 (demande de changement n° 51, lot 2) : mêmes title et H1 ; situations, étapes, tableau, pannes et textes
#   récrits, jamais validés : à valider par Houssem avec le lot 2.
id: batterie-changer
title: "Comment changer une batterie de voiture : ce que disent les notices"
h1: "Changer la batterie de sa voiture : soi-même ou au garage ?"
description: "Changer sa batterie soi-même ou au garage ? Ce que permet votre voiture, la bonne batterie, l'ordre des câbles, les réglages à refaire et le prix."
libelle_court: Changer la batterie
question_decision: "Puis-je changer moi-même la batterie de ma voiture ?"
situations:
  - situation: "La batterie est hors d'usage et doit être remplacée"
    verdict: oui avec précautions
    urgence: sous quelques jours
    action: "Faites-la remplacer par un garage, par une batterie équivalente à celle d'origine. Ne la changez vous-même que si la notice de votre voiture le permet."
    citations:
      - source: notice-renault-clio-5
        emplacement: "p. 341, « Batterie »"
        extrait: "toutes interventions sur la batterie (démontage, débranchement...) doivent impérativement être effectuées par un professionnel spécialisé. […] La batterie étant spécifique, veillez à la faire remplacer par une batterie équivalente. Faites appel à un Représentant de la marque."
        verdict: oui avec précautions
        urgence: sous quelques jours
      - source: notice-dacia-sandero-3
        emplacement: "p. 302, « Batterie »"
        extrait: "toutes interventions sur la batterie (démontage, débranchement...) doivent impérativement être effectuées par un professionnel spécialisé. […] La batterie étant spécifique, veillez à la faire remplacer par une batterie équivalente. Faites appel à un Représentant de la marque."
        verdict: oui avec précautions
        urgence: sous quelques jours
      - source: notice-peugeot-208
        emplacement: "p. 168, « Batterie 12 V »"
        extrait: "Les versions équipées du Stop & Start comportent une batterie au plomb 12 V de technologie et de caractéristiques spécifiques. Son remplacement doit être effectué exclusivement dans le réseau PEUGEOT ou dans un atelier qualifié."
        verdict: oui avec précautions
        urgence: sous quelques jours
      - source: notice-seat-ibiza
        emplacement: "p. 301, « Batterie de 12 volts »"
        extrait: "Tous travaux sur la batterie requièrent des connaissances spécialisées. Nous vous prions de vous rendre chez un partenaire SEAT ou un atelier spécialisé pour les problèmes liés à la batterie : risque de brûlures et d'explosion de la batterie !"
        verdict: oui avec précautions
        urgence: sous quelques jours
      - source: notice-seat-ibiza
        emplacement: "p. 303, « Remplacement de la batterie »"
        extrait: "S'il est nécessaire de remplacer la batterie du véhicule, adressez-vous à un Service Technique avant de l'acheter afin de vous informer sur la compatibilité électromagnétique, les dimensions et les exigences en matière d'entretien, de rendement et de sécurité de la nouvelle batterie."
        verdict: oui avec précautions
        urgence: sous quelques jours
  - situation: "La batterie est endommagée"
    verdict: non, arrêt dès que possible
    urgence: immédiate
    action: "Ne l'utilisez pas, ni pour démarrer ni pour rouler : faites appel à un garage ou à l'assistance pour la remplacer."
    citations:
      - source: notice-seat-ibiza
        emplacement: "p. 302, « Batterie de 12 volts »"
        extrait: "N'utilisez pas de batteries endommagées. Risque d'explosion ! Remplacez immédiatement les batteries endommagées."
        verdict: non, arrêt dès que possible
        urgence: immédiate
  - situation: "Vous venez de rebrancher la batterie, ou d'en poser une neuve"
    verdict: oui
    urgence: aucune
    action: "Mettez le contact et attendez 1 minute avant de démarrer, le temps que les systèmes électroniques s'initialisent."
    citations:
      - source: notice-peugeot-208
        emplacement: "p. 190, « Après rebranchement »"
        extrait: "Après rebranchement de la batterie, mettre le contact et attendre 1 minute avant de démarrer, afin de permettre l'initialisation des systèmes électroniques."
        verdict: oui
        urgence: aucune
      - source: notice-citroen-c3
        emplacement: "p. 139, « Après rebranchement »"
        extrait: "Après rebranchement de la batterie, mettre le contact et attendre 1 minute avant de démarrer, afin de permettre l'initialisation des systèmes électroniques."
        verdict: oui
        urgence: aucune
  - situation: "Après le rebranchement, le Stop & Start ne fonctionne pas au trajet suivant"
    verdict: oui
    urgence: aucune
    action: "C'est normal : il redevient disponible après une immobilisation de la voiture, jusqu'à environ 8 heures selon la température et la charge de la batterie."
    citations:
      - source: notice-peugeot-208
        emplacement: "p. 190, « Après rebranchement »"
        extrait: "Lors du trajet suivant le premier démarrage du moteur, le Stop & Start pourrait ne pas être opérationnel. Dans ce cas, la fonction ne sera de nouveau disponible qu'après une immobilisation continue du véhicule, dont la durée dépendra de la température ambiante et de l'état de charge de la batterie (jusqu'à environ 8 heures)."
        verdict: oui
        urgence: aucune
      - source: notice-citroen-c3
        emplacement: "p. 139, « Après rebranchement »"
        extrait: "Lors du trajet suivant le premier démarrage du moteur, le Stop & Start pourrait ne pas être opérationnel. Dans ce cas, la fonction ne sera de nouveau disponible qu'après une immobilisation continue du véhicule, dont la durée dépendra de la température ambiante et de l'état de charge de la batterie (jusqu'à environ 8 heures)."
        verdict: oui
        urgence: aucune
element_unique: tableau
format: 3
format3:
  cas:
    - place: haut
      ligne: 1
      dessin: batterie
      titre: Elle est hors d'usage
      consigne: "Faites-la remplacer par un garage."
      suite: "Demandez une batterie équivalente à celle d'origine. Ne la changez vous-même que si votre notice le permet."
      lien:
        vers: Qui peut changer la batterie ?
        libelle: Voir par voiture
    - place: haut
      ligne: 2
      dessin: batterie-abimee
      titre: Elle est abîmée
      consigne: "Ne démarrez pas et ne roulez pas avec."
      suite: "Elle peut exploser. Appelez un garage ou l'assistance pour la faire remplacer."
    - place: haut
      ligne: 3
      dessin: cle
      titre: Vous venez de la rebrancher
      consigne: "Mettez le contact, puis attendez 1 minute avant de démarrer."
      suite: "C'est le temps qu'il faut aux systèmes électroniques. Faites pareil après la pose d'une batterie neuve."
    - place: question
      ligne: 4
      titre: Le Stop & Start ne marche plus après le changement
      consigne: "C'est normal sur le trajet qui suit le premier démarrage."
      suite: "Il revient après une immobilisation de la voiture, jusqu'à environ 8 heures selon la température et la charge de la batterie."
  note_prix: "Montants relevés en décembre 2026 chez deux éditeurs au moins. Pour la recharge, c'est le prix d'un chargeur ; pour le remplacement, celui de la batterie et de la pose."
  sommaire:
    - vers: Qui peut changer la batterie ?
      libelle: Vous, ou un garage ?
    - vers: "Les étapes, si votre notice vous laisse faire"
      libelle: Les étapes
    - vers: "Après : les réglages à refaire"
      libelle: Les réglages à refaire
    - vers: "Faut-il vraiment la changer, et à quel prix ?"
      libelle: La changer ou la recharger, et le prix
  ensuite:
    batterie-recharger: La recharger au lieu de la changer
    voiture-ne-demarre-pas: La voiture ne démarre toujours pas
illustration:
  fichier: batterie-ordre-bornes
  alt: "Une batterie et ses deux câbles : le négatif se débranche en premier et se rebranche en dernier"
  legende: "Débranchez d'abord le câble négatif (-). Rebranchez d'abord le positif (+)."
symptome: "La batterie est en fin de vie, endommagée, ou ne tient plus la charge malgré les recharges."
tutoriel:
  outils:
    - une batterie qui convient à votre voiture
    - des outils pour les bornes et la fixation
    - des gants et des lunettes de protection
  duree: "Selon la voiture et la place de la batterie"
  difficulte: difficile
  quand_ne_pas_le_faire_soi_meme: "Votre notice réserve la batterie à un professionnel, votre voiture a le Stop & Start, ou la batterie est abîmée ou a gelé."
carburant: essence et diesel
contexte:
  - après plusieurs démarrages difficiles
  - par grand froid
cout_probable:
  base_de_calcul: "Chaque cause est classée d'après la pièce la plus lourde qu'elle peut toucher (liste des pièces du site). Les causes viennent des notices lues : leurs rubriques sur la batterie et son remplacement."
  sources:
    - notice-renault-clio-5
    - notice-dacia-sandero-3
    - notice-peugeot-208
    - notice-citroen-c3
    - notice-seat-ibiza
sources:
  - notice-renault-clio-5
  - notice-dacia-sandero-3
  - notice-peugeot-208
  - notice-citroen-c3
  - notice-seat-ibiza
  - notice-toyota-yaris
auteur: houssem-jeddou
date_publication: 2026-11-16
date_modification: 2026-11-21
date_revue: 2026-11-16
prochaine_revue: 2027-11-16
validation: 28814eb8aea24870ff104a5d7001407d5b835b252c32f35e9a6463a877cfdaac
causes:
  - cause: "Elle est à plat, mais encore bonne"
    explication: "Les petits trajets et les longues immobilisations la vident. Rechargez-la d'abord."
    pieces:
      - recharge-batterie
  - cause: Elle est en fin de vie
    explication: "La voiture démarre mal même après une recharge. Faites contrôler la batterie avant d'en acheter une."
    pieces:
      - batterie
  - cause: "Elle est abîmée, ou elle a gelé"
    explication: "Elle peut exploser. Ne la rechargez pas, faites-la remplacer."
    pieces:
      - batterie
---

## Qui peut changer la batterie ?

Tout dépend de la voiture. Voici ce que demandent six notices ({{cite:notice-renault-clio-5|p. 341}} ; {{cite:notice-dacia-sandero-3|p. 302}} ; {{cite:notice-peugeot-208|p. 168}} ; {{cite:notice-citroen-c3|p. 114}} ; {{cite:notice-seat-ibiza|p. 301-303}} ; {{cite:notice-toyota-yaris|p. 321}}).

{{tableau}}

| Votre voiture | Qui peut la changer |
|---|---|
| Renault Clio 5 (phase 2) | Un professionnel, même pour la débrancher |
| Dacia Sandero 3 (depuis octobre 2025) | Un professionnel, même pour la débrancher |
| Peugeot 208 (2e génération) avec Stop & Start | Le réseau de la marque ou un atelier qualifié |
| Citroën C3 (3e génération) avec Stop & Start | Le réseau de la marque ou un atelier qualifié |
| Seat Ibiza (5e génération) | Un atelier spécialisé |
| Toyota Yaris (depuis 2020, non hybride) | Contactez un réparateur avant de la débrancher |

Votre voiture n'est pas dans la liste ? Cherchez « batterie » dans sa notice avant de toucher aux câbles.

## Les étapes, si votre notice vous laisse faire

{{tutoriel}}

{{etapes}}

1. Avant d'acheter, demandez à un garage quelle batterie convient. Il faut le même boîtier, et une capacité et un courant de démarrage à froid au moins égaux.
2. Coupez le moteur, le contact et tout ce qui est électrique. Déverrouillez la voiture, pour que l'alarme ne se déclenche pas.
3. Mettez les gants et les lunettes : le liquide de la batterie est très corrosif. Pas de cigarette ni de flamme à côté.
4. Débranchez d'abord le câble négatif (-), puis le câble positif (+).
5. Remplacez l'ancienne batterie par la neuve.
6. Rebranchez d'abord le câble positif (+), puis le câble négatif (-). Ne les inversez jamais : les câbles peuvent prendre feu.

La première étape vient de la notice de la Toyota Yaris ({{cite:notice-toyota-yaris|p. 321}}). Les autres viennent de celle de la Seat Ibiza, qui conseille pourtant de laisser faire un atelier ({{cite:notice-seat-ibiza|p. 301-303}}).

Ne jetez pas l'ancienne batterie à la poubelle : elle contient de l'acide et du plomb ({{cite:notice-seat-ibiza|p. 303}}).

### Dans quel ordre débrancher et rebrancher les câbles ?

Votre notice vous laisse faire ? Débranchez d'abord le négatif (-), puis le positif (+). Pour rebrancher, c'est l'inverse : le positif (+), puis le négatif (-).

C'est l'ordre de la notice de la Seat Ibiza ({{cite:notice-seat-ibiza|p. 302}}). Celle de la Toyota Yaris fait aussi commencer par le négatif ({{cite:notice-toyota-yaris|p. 321}}).

### Débrancher la batterie sans la changer

C'est pour une longue immobilisation, sur les Peugeot 208 et Citroën C3. Fermez d'abord les portes, le coffre et les vitres, et éteignez tout ce qui est électrique. Coupez le contact, attendez quatre minutes, puis débranchez seulement le câble positif (+) ({{cite:notice-peugeot-208|p. 189}} ; {{cite:notice-citroen-c3|p. 138}}).

## Après : les réglages à refaire

### Peut-on la changer sans perdre les réglages ?

Aucune notice lue ne dit comment faire. Sur les Peugeot 208 et Citroën C3, il faut régler de nouveau la clé, les vitres électriques, la date, l'heure et la radio ({{cite:notice-peugeot-208|p. 190}} ; {{cite:notice-citroen-c3|p. 139}}).

Quelque chose ne marche toujours pas ? Faites voir la voiture dans le réseau de la marque ou un atelier qualifié.

Sur la Toyota Yaris, débrancher la batterie peut effacer des données des calculateurs : c'est pour cela qu'il faut d'abord contacter un réparateur ({{cite:notice-toyota-yaris|p. 321}}).

### Un voyant de direction jaune s'est allumé

Sur la Seat Ibiza, cela arrive après un rebranchement. Faites un petit trajet à 15 ou 20 km/h ({{cite:notice-seat-ibiza|p. 227}}).

S'il reste allumé, allez prudemment au garage : c'est la consigne du [voyant de direction](/voyants/direction/).

{{cas:4}}

## Faut-il vraiment la changer, et à quel prix ?

{{pannes}}
