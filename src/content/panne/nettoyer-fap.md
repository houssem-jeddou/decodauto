---
# Page de la vague B, étape 10, lot B3 (rédaction ouverte par la validation de la porte 10 le 16/11/2026, 19 h 26).
# Validée par Houssem le 17/11/2026 à 7 h 39 (« Je valide tout ! Fais le necessaire », sur la ligne de validation de
# travaux/etape-10/paquet-lot-b3-fin.md) ; empreinte posée et passage de exemples/ à src/content par la pull request
# du lot B3 (règle de passage).
# - Extraits relus mot pour mot : Peugeot p. 15 et p. 13 (relevé de l'étape 5, notices-etape-5/peugeot-208.txt),
#   Citroën p. 113-115, Seat p. 290, Peugeot p. 168, Dacia p. 162, Renault p. 188 (autres-pannes-verification.md),
#   Renault p. 186 et Dacia p. 160 (relevés de l'étape 5), Dacia p. 161 (travaux/etape-8/textes/pneus-fap-releve.md).
#   Lignes `fap`, `moteur-orange-fixe` et `moteur-rouge` reprises de la base (comme la page du voyant FAP).
# - Corrigée le 16/11/2026 après la revue indépendante (travaux/etape-10/paquet-lot-b3-fin.md, encadré « Revue indépendante »).
# - Consigne du brief : les nettoyages proposés en ligne (sans démontage, hydrogène, karcher) n'ont aucune source
#   admise ; la page le dit, sans les décrire ni les recommander.
# - Illustration dessinée pour le site : fap-regeneration (travaux/etape-10/generer-illustrations-b3.py).
# Format 3 le 30/12/2026 (demande de changement n° 51, lot 2) : mêmes title et H1 ; situations, tableau, étapes, pannes et textes
#   récrits, jamais validés : à valider par Houssem avec le lot 2.
id: nettoyer-fap
title: "Nettoyer FAP : régénérer le filtre à particules en roulant"
h1: "Nettoyer le filtre à particules (FAP) : que faire soi-même ?"
description: "Nettoyer un filtre à particules soi-même : roulez une vingtaine de minutes à bonne allure. La vitesse pour votre voiture, et quand aller au garage."
libelle_court: Nettoyer le FAP
question_decision: "Puis-je nettoyer moi-même le filtre à particules, et comment ?"
situations:
  - voyant: fap
  - voyant: moteur-orange-fixe
  - voyant: moteur-rouge
  - situation: "Niveau d'additif du filtre à particules au minimum : message avec le témoin (Peugeot), ou témoin du filtre qui reste affiché (Citroën)"
    verdict: oui avec précautions
    urgence: immédiate
    action: "Faites faire l'appoint d'additif par le réseau de la marque ou par un atelier qualifié."
    ecart_marques: "La notice Citroën C3 demande l'appoint impérativement et rapidement ; la notice Peugeot 208, rapidement."
    ecart_court: "Plus strict : Citroën (appoint impératif et rapide). Moins strict : Peugeot (appoint rapide)."
    citations:
      - source: notice-citroen-c3
        emplacement: "p. 113-114, additif du filtre à particules"
        extrait: "La mise à niveau de cet additif doit impérativement et rapidement être effectuée par le réseau CITROËN ou par un atelier qualifié."
        verdict: oui avec précautions
        urgence: immédiate
      - source: notice-peugeot-208
        emplacement: "p. 15, « Filtre à particules (Diesel) » ; renvoi (3) de la p. 13"
        extrait: "Fixe, accompagné d'un signal sonore et d'un message signalant le niveau insuffisant de l'additif du filtre à particules. Le niveau minimum du réservoir d'additif est atteint. Faire rapidement réaliser l'appoint : effectuer (3). […] (3) : Se rendre dans le réseau PEUGEOT ou dans un atelier qualifié."
        verdict: oui avec précautions
        urgence: sous quelques jours
voyants:
  - fap
  - moteur-orange-fixe
  - moteur-rouge
element_unique: tableau
format: 3
format3:
  cas:
    - place: haut
      ligne: 1
      titre: "Voyant FAP orange, allumé seul"
      consigne: "Vous pouvez rouler. Dès que la circulation le permet, faites une vingtaine de minutes à plus de 60 km/h, sans couper le moteur : le filtre se nettoie."
      suite: "Gardez une allure régulière, régime moteur pas trop bas, jusqu'à ce que le voyant s'éteigne. Il reste allumé, le voyant Service s'allume, ou un message parle d'additif ? Allez au garage."
      lien:
        vers: "À quelle vitesse, et combien de temps ?"
        libelle: "La vitesse pour ma voiture"
    - place: haut
      ligne: 4
      dessin: bocal
      titre: "Un message parle d'additif"
      consigne: "Vous pouvez rouler, mais faites faire l'appoint sans attendre."
      suite: "Allez dans le réseau de la marque ou un atelier qualifié. Rouler vite n'y changera rien."
    - place: haut
      ligne: 2
      lampes:
        - voyant: fap
        - voyant: moteur-orange-fixe
      titre: "Voyant FAP et voyant moteur ensemble"
      consigne: "Arrêtez-vous dès que c'est sans danger. La suite dépend de votre voiture."
      suite: "Ne repartez que si votre notice le permet, prudemment et droit au garage ; sinon, appelez un garage ou l'assistance."
      lien:
        page: voyant-fap
        libelle: "Choisir ma voiture"
    - place: haut
      ligne: 3
      titre: "Voyant moteur rouge, ou STOP affiché"
      consigne: "Arrêtez-vous dès que c'est sans danger, coupez le moteur, ne redémarrez pas."
      suite: "Appelez un garage ou l'assistance. Même consigne si la voiture affiche « Risque casse moteur »."
  note_prix: "Montants relevés en décembre 2026 chez deux éditeurs au moins, pièce et main-d'œuvre comprises. « Selon la panne » et « selon la voiture » : les prix varient trop pour donner un chiffre, demandez un devis. Faites aussi chercher pourquoi le filtre se bouche."
  sommaire:
    - vers: "Peut-on nettoyer un FAP soi-même ?"
      libelle: "Peut-on le faire soi-même ?"
    - vers: "À quelle vitesse, et combien de temps ?"
      libelle: "La vitesse pour votre voiture"
    - vers: "La régénération en roulant, étape par étape"
      libelle: "La régénération, étape par étape"
    - vers: "Quand rouler ne suffit pas"
      libelle: "Quand rouler ne suffit pas"
    - vers: "Les pannes possibles, et ce qu'elles coûtent"
      libelle: "Les pannes et leur prix"
    - vers: "Comment éviter qu'il se bouche ?"
      libelle: "Éviter qu'il se bouche"
  ensuite:
    voyant-moteur: "Voyant moteur allumé : que faire"
    code-p0420: "Code P0420 : le catalyseur en cause ?"
illustration:
  fichier: fap-regeneration
  alt: "Un compteur de vitesse sans chiffres, l'aiguille à une allure soutenue et régulière"
  legende: "Gardez une allure régulière, à la vitesse ou au régime que demande votre notice, jusqu'à ce que le voyant s'éteigne."
symptome: "Le voyant du filtre à particules s'allume, ou un message signale un risque de colmatage du filtre."
tutoriel:
  outils:
    - "une route où vous pouvez garder une allure régulière, comme une voie rapide"
  duree: "20 minutes environ ; 30 au plus"
  difficulte: facile
  quand_ne_pas_le_faire_soi_meme: "Le voyant moteur ou le voyant Service est allumé aussi, ou un message parle d'additif."
carburant: essence et diesel
contexte:
  - après des trajets toujours courts
cout_probable:
  base_de_calcul: "Chaque cause est classée d'après la pièce la plus lourde qu'elle peut toucher (liste des pièces du site). Les causes viennent des notices lues : leurs rubriques sur le filtre à particules et son additif."
  sources:
    - notice-peugeot-208
    - notice-citroen-c3
    - notice-seat-ibiza
sources:
  - notice-peugeot-208
  - notice-citroen-c3
  - notice-renault-clio-5
  - notice-dacia-sandero-3
  - notice-seat-ibiza
auteur: houssem-jeddou
date_publication: 2026-11-16
date_modification: 2026-11-21
date_revue: 2026-11-16
prochaine_revue: 2027-11-16
# Encadré revalidé par Houssem le 24/12/2026 à 8 h 10 : seule la ligne d'écart du voyant moteur change (Citroën ajoutée, Seat
#   alignée sur sa notice ; paquet travaux/etape-12/format-3/paquet-format-3.md, §7).
validation: dd4ee2c92d0fdb3f82d6bd2a132c18020c186f8970c73e1a427fb86d9aa3da65
causes:
  - cause: "Le filtre commence à se boucher"
    explication: "Le voyant est allumé seul. Vous nettoyez le filtre vous-même, en roulant."
    pieces:
      - regeneration-fap
    prix: rien à payer
  - cause: "Il manque de l'additif"
    explication: "Certains diesels en ont un réservoir, comme la Peugeot 208 et la Citroën C3. C'est un garage qui fait l'appoint."
    pieces:
      - appoint-additif-fap
  - cause: "Filtre bouché, à nettoyer au garage"
    explication: "Rouler ne suffit plus. Demandez si un nettoyage suffit avant d'accepter un filtre neuf."
    pieces:
      - nettoyage-fap
    prix: selon la panne
  - cause: "Filtre à remplacer"
    explication: "C'est la réparation la plus chère de cette page. Demandez deux devis, et le prix d'un nettoyage à côté."
    pieces:
      - filtre-a-particules
    prix: selon la voiture
---

## Peut-on nettoyer un FAP soi-même ?

Oui, en roulant. À bonne allure, l'échappement chauffe et brûle la suie qui bouche le filtre : c'est la régénération ({{cite:notice-seat-ibiza|p. 289}}).

En conduite normale, il se nettoie même tout seul. Ce sont les petits trajets répétés qui l'encrassent : la suie s'accumule, puis le voyant s'allume ({{cite:notice-seat-ibiza|p. 289}}).

## À quelle vitesse, et combien de temps ?

L'allure change d'une voiture à l'autre. Roulez ainsi jusqu'à ce que le voyant s'éteigne, dans le respect des limitations.

{{tableau}}

| Votre voiture | Comment rouler |
|---|---|
| Peugeot 208 diesel (2e génération) | À 60 km/h au moins |
| Citroën C3 diesel (3e génération) | À 60 km/h au moins |
| Renault Clio 5 diesel (phase 2) | Si possible au-dessus de 2 000 tours par minute, 10 à 20 minutes environ |
| Renault Clio 5 essence (phase 2) | Entre 50 et 110 km/h, 5 à 20 minutes environ |
| Dacia Sandero 3 diesel (depuis octobre 2025) | Si possible au-dessus de 2 000 tours par minute, 10 à 20 minutes environ |
| Dacia Sandero 3 essence (depuis octobre 2025) | Entre 50 et 110 km/h, 5 à 20 minutes environ |
| Seat Ibiza, essence ou diesel (5e génération) | Entre 50 et 120 km/h, 30 minutes au plus |

Ces allures viennent des notices ({{cite:notice-peugeot-208|p. 14-15 et 168}} ; {{cite:notice-citroen-c3|p. 114}} ; {{cite:notice-renault-clio-5|p. 186 et 188}} ; {{cite:notice-dacia-sandero-3|p. 160 et 162}} ; {{cite:notice-seat-ibiza|p. 289-290}}).

Votre voiture n'est pas dans la liste ? Cherchez « filtre à particules » dans sa notice.

## La régénération en roulant, étape par étape

{{tutoriel}}

{{etapes}}

1. Choisissez une route où vous pourrez rouler sans vous arrêter.
2. Moteur chaud, prenez l'allure du tableau et gardez-la, sans couper le moteur.
3. Continuez jusqu'à ce que le voyant s'éteigne. Si vous vous arrêtez avant, il faut parfois recommencer.
4. Il est encore allumé au bout de 30 minutes, ou le voyant Service s'allume ? Allez au garage.
5. Le voyant moteur s'allume ? Arrêtez-vous dès que c'est sans danger, et suivez sa consigne en haut de la page.

Pendant ce trajet, un bruit, une odeur ou un ralenti plus élevé sont normaux ({{cite:notice-seat-ibiza|p. 290}}). Sur une voiture neuve, une odeur de brûlé l'est aussi les premières fois ({{cite:notice-peugeot-208|p. 168}} ; {{cite:notice-citroen-c3|p. 115}}).

L'échappement est alors très chaud. Ne vous garez pas sur de l'herbe ou des feuilles sèches ({{cite:notice-renault-clio-5|p. 186}} ; {{cite:notice-dacia-sandero-3|p. 160}}).

### Peut-on faire une régénération à l'arrêt ?

Aucune des cinq notices lues ne le propose : elles demandent toutes de rouler. Sur la Renault Clio 5 et la Dacia Sandero 3, s'arrêter avant que le voyant s'éteigne peut même obliger à recommencer ({{cite:notice-renault-clio-5|p. 187-188}} ; {{cite:notice-dacia-sandero-3|p. 161-162}}).

## Quand rouler ne suffit pas

### Le voyant reste allumé

N'insistez pas : le filtre est peut-être trop bouché. La notice de la Seat Ibiza demande de faire réparer la voiture s'il est encore allumé après 30 minutes ({{cite:notice-seat-ibiza|p. 290}}).

Sur une Renault Clio 5 ou une Dacia Sandero 3, un filtre saturé allume aussi le voyant Service, avec le message « Injection à contrôler ». Allez chez un représentant de la marque ({{cite:notice-renault-clio-5|p. 187}} ; {{cite:notice-dacia-sandero-3|p. 161}}).

### Un message parle d'additif

Certains diesels ajoutent un additif au gazole pour nettoyer le filtre. Quand le réservoir d'additif est presque vide, il faut faire l'appoint, dans le réseau de la marque ou un atelier qualifié ({{cite:notice-peugeot-208|p. 15}} ; {{cite:notice-citroen-c3|p. 113-114}}).

### Nettoyage sans démontage, hydrogène, karcher : ça marche ?

Aucune des cinq notices lues ne parle de ces nettoyages, ni d'un produit à verser, ni d'un filtre à démonter soi-même. Rien ne permet donc de les recommander ici.

Un garage vous en propose un ? Demandez ce qui se passe si le voyant revient, et le prix d'un filtre neuf à côté.

## Les pannes possibles, et ce qu'elles coûtent

{{pannes}}

## Comment éviter qu'il se bouche ?

- Faites de temps en temps un long trajet sur route : plus de 20 minutes tous les 200 km, pour une Renault Clio 5 ou une Dacia Sandero 3 diesel ({{cite:notice-renault-clio-5|p. 187}} ; {{cite:notice-dacia-sandero-3|p. 161}}).
- Évitez de ne faire que des petits trajets.
- Utilisez l'huile et le carburant que demande votre notice ({{cite:notice-seat-ibiza|p. 290}}).
