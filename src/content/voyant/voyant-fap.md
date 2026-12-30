---
# Page « voyant FAP » de la vague A (étape 8, lot 3), rédigée le 14/11/2026 et validée par Houssem le 14/11/2026.
# Passée de exemples/ à src/content par la pull request du lot 3 (règle de passage, travaux/etape-8/regle-de-passage.md).
# Les lignes de l'encadré viennent de la base voyants validée.
# Format 3 le 30/12/2026 (demande de changement n° 51, travaux/etape-12/demande-changement-51.md) : mêmes title, H1, situations et
# verdicts ; textes, causes et consignes par voiture réécrits, jamais validés : à valider par Houssem avec le lot 1 des voyants.
id: voyant-fap
title: "Voyant FAP (filtre à particules) allumé : peut-on rouler ?"
h1: "Voyant du filtre à particules (FAP) : que faire quand il s'allume ?"
description: "Voyant FAP seul : roulez 20 minutes à plus de 60 km/h, sans couper le moteur, jusqu'à ce qu'il s'éteigne. Avec le voyant moteur : arrêtez-vous."
libelle_court: Voyant FAP
question_decision: Puis-je continuer à rouler avec le voyant du filtre à particules allumé ?
situations:
  - voyant: fap
  - voyant: moteur-orange-fixe
  - voyant: moteur-rouge
voyants:
  - fap
  - moteur-orange-fixe
  - moteur-rouge
cout_probable:
  base_de_calcul: "Chaque cause est classée d'après la pièce ou l'opération la plus lourde qu'elle peut toucher (liste des pièces du site) : du nettoyage en roulant, que vous faites vous-même, au filtre à remplacer."
  sources:
    - notice-dacia-sandero-3
    - notice-peugeot-208
    - notice-renault-clio-5
    - notice-seat-ibiza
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
# Encadré de décision (question, lignes, coût probable et pièces des causes) validé par Houssem le 14/11/2026 (13 h 08),
# avec les faits du texte (paquet travaux/etape-8/paquet-lot-3.md).
# Encadré revalidé par Houssem le 24/12/2026 à 8 h 10 : seule la ligne d'écart du voyant moteur change (Citroën ajoutée, Seat
#   alignée sur sa notice ; paquet travaux/etape-12/format-3/paquet-format-3.md, §7).
validation: 2983a9d4f233029976649e5b0bdf7bff886361b3b35f42bc53d906f39bd40e65
causes:
  - cause: "Le filtre commence à se boucher"
    explication: "C'est le cas quand le voyant est allumé seul. Vous nettoyez le filtre vous-même, en roulant."
    pieces:
      - regeneration-fap
    prix: rien à payer
  - cause: "D'abord : lire le code au garage"
    explication: "C'est la première étape quand le voyant ne s'éteint pas. Un diagnostic plus poussé peut coûter davantage : demandez le prix avant."
    pieces:
      - lecture-du-code
  - cause: "Il manque de l'additif"
    explication: "Certains diesels en ont un réservoir, comme la Peugeot 208 et la Citroën C3. Le message affiché parle alors d'additif, et c'est un garage qui fait l'appoint."
    pieces:
      - appoint-additif-fap
  - cause: "Filtre bouché, à nettoyer au garage"
    explication: "Le voyant reste allumé après 30 minutes de route, ou il s'allume avec le voyant Service. Demandez si un nettoyage suffit avant d'accepter un filtre neuf."
    pieces:
      - nettoyage-fap
    prix: selon la panne
  - cause: "Filtre à remplacer"
    explication: "C'est la réparation la plus chère de cette page, et son prix change beaucoup d'une voiture à l'autre. Demandez deux devis, et le prix d'un nettoyage à côté."
    pieces:
      - filtre-a-particules
    prix: selon la voiture
format: 3
format3:
  cas:
    - place: haut
      ligne: 1
      titre: "Voyant FAP orange, allumé seul"
      consigne: "Vous pouvez rouler. Dès que la circulation le permet, faites une vingtaine de minutes à plus de 60 km/h, sans couper le moteur."
      suite: "Gardez une allure régulière, régime moteur pas trop bas, jusqu'à ce que le voyant s'éteigne : le filtre se nettoie en roulant. Il reste allumé, le voyant Service s'allume aussi, ou un message parle d'additif ? Allez au garage."
      lien:
        vers: "Peut-on rouler avec le voyant FAP allumé ?"
        libelle: "Voir pour ma voiture"
    - place: haut
      ligne: 2
      lampes:
        - voyant: fap
        - voyant: moteur-orange-fixe
      titre: "Voyant FAP et voyant moteur ensemble"
      consigne: "Arrêtez-vous dès que c'est sans danger. La suite dépend de votre voiture."
      suite: "Ne repartez que si votre notice le permet, prudemment et droit au garage ; sinon, appelez un garage ou l'assistance. Les cinq notices lues ici le permettent."
    - place: haut
      ligne: 3
      titre: "Voyant moteur rouge, ou STOP affiché"
      consigne: "Arrêtez-vous dès que c'est sans danger, coupez le moteur, ne redémarrez pas."
      suite: "Appelez un garage ou l'assistance. Même consigne si la voiture affiche « Risque casse moteur »."
  voitures:
    titre: "Peut-on rouler avec le voyant FAP allumé ?"
    introduction: "Allumé seul : oui, et c'est en roulant qu'il s'éteint. Avec le voyant moteur, arrêtez-vous d'abord. Touchez votre voiture."
    liste:
      - id: peugeot
        notice: notice-peugeot-208
        marque: Peugeot
        modele: "208"
        releve: pages 13 à 15
        consignes:
          - ligne: 1
            libelle: "Seul"
            texte: "Dès que la circulation le permet, roulez à au moins 60 km/h jusqu'à ce qu'il s'éteigne. Le message parle d'additif ? Rouler n'y changera rien : faites faire l'appoint rapidement, dans le réseau Peugeot ou un atelier qualifié."
          - ligne: 2
            libelle: "Avec le voyant moteur"
            texte: "Allez rapidement dans le réseau Peugeot ou un atelier qualifié."
          - ligne: 3
            libelle: "Rouge"
            texte: "Arrêt impératif. Garez-vous en sécurité, coupez le contact et appelez le réseau Peugeot ou un atelier qualifié."
      - id: citroen
        notice: notice-citroen-c3
        marque: Citroën
        modele: C3
        releve: pages 9 à 12
        consignes:
          - ligne: 1
            libelle: "Seul"
            texte: "Dès que la circulation le permet, roulez à au moins 60 km/h jusqu'à ce qu'il s'éteigne. Le message parle d'additif ? Rouler n'y changera rien : faites faire l'appoint rapidement, dans le réseau Citroën ou un atelier qualifié."
          - ligne: 2
            libelle: "Avec le voyant moteur"
            texte: "Allez rapidement dans le réseau Citroën ou un atelier qualifié."
          - ligne: 3
            libelle: "Rouge"
            texte: "Arrêt impératif. Garez-vous en sécurité, coupez le contact et appelez le réseau Citroën ou un atelier qualifié."
      - id: renault
        notice: notice-renault-clio-5
        marque: Renault
        modele: Clio 5
        releve: pages 125, 137, 139, 186, 187 et 188
        consignes:
          - ligne: 1
            libelle: "Seul"
            texte: "Diesel : continuez à rouler jusqu'à ce qu'il s'éteigne, si possible sans descendre sous 2 000 tours par minute. Essence : dès que possible, roulez entre 50 et 110 km/h jusqu'à ce qu'il s'éteigne. Comptez jusqu'à 20 minutes."
          - ligne: 2
            libelle: "Avec le voyant moteur"
            texte: "Consultez au plus tôt un représentant de la marque."
          - ligne: 3
            libelle: "STOP"
            texte: "Arrêtez-vous dès que c'est sans danger, coupez le moteur, ne redémarrez pas et appelez un représentant de la marque. Même chose avec le message « Risque casse moteur »."
      - id: dacia
        notice: notice-dacia-sandero-3
        marque: Dacia
        modele: Sandero 3
        releve: pages 102, 110, 113, 160, 161 et 162
        consignes:
          - ligne: 1
            libelle: "Seul"
            texte: "Diesel : continuez à rouler jusqu'à ce qu'il s'éteigne, si possible sans descendre sous 2 000 tours par minute. Essence : dès que possible, roulez entre 50 et 110 km/h jusqu'à ce qu'il s'éteigne. Comptez jusqu'à 20 minutes."
          - ligne: 2
            libelle: "Avec le voyant moteur"
            texte: "Consultez au plus tôt un représentant de la marque."
          - ligne: 3
            libelle: "STOP"
            texte: "Arrêtez-vous dès que c'est sans danger, coupez le moteur, ne redémarrez pas et appelez un représentant de la marque. Même chose avec le message « Risque casse moteur »."
      - id: seat
        notice: notice-seat-ibiza
        marque: Seat
        modele: Ibiza
        releve: pages 288 à 290
        consignes:
          - ligne: 1
            libelle: "Seul"
            texte: "Moteur chaud, roulez entre 50 et 120 km/h jusqu'à ce qu'il s'éteigne. Encore allumé après 30 minutes ? Faites réparer dans un atelier spécialisé."
          - ligne: 2
            libelle: "Avec le voyant moteur"
            texte: "Levez le pied et roulez prudemment jusqu'à l'atelier spécialisé le plus proche."
          - ligne: 3
            libelle: "Rouge"
    autre:
      introduction: "Une 308, une 3008, une C4, une DS3, une Clio 4, une Mégane, une 208 plus ancienne : leur notice n'est pas encore relevée ici. Voici la consigne la plus prudente."
      consignes:
        - ligne: 1
          libelle: "Seul"
          texte: "Vous pouvez rouler. Dès que la circulation le permet, faites une vingtaine de minutes à allure soutenue et régulière, à plus de 60 km/h par exemple, régime moteur pas trop bas, sans couper le moteur, jusqu'à ce qu'il s'éteigne. Il reste allumé, le voyant Service s'allume aussi, ou un message parle d'additif ? Allez au garage."
        - ligne: 2
          libelle: "Avec le voyant moteur"
          texte: "Arrêtez-vous dès que c'est sans danger. Ne repartez que si votre notice le permet, prudemment et droit au garage ; sinon, appelez un garage ou l'assistance."
        - ligne: 3
          libelle: "Rouge ou STOP"
          texte: "Arrêtez-vous dès que c'est sans danger, coupez le moteur, ne redémarrez pas. Appelez un garage ou l'assistance."
      fin: "Deux voyants sont allumés en même temps ? Suivez la consigne la plus prudente des deux."
  note_prix: "Montants relevés en décembre 2026 chez deux éditeurs au moins, pièce et main-d'œuvre comprises. « Selon la panne » et « selon la voiture » : les prix varient trop pour donner un chiffre, demandez un devis. Faites aussi chercher pourquoi le filtre se bouche."
  sommaire:
    - vers: "Peut-on rouler avec le voyant FAP allumé ?"
      libelle: "Peut-on rouler ?"
    - vers: "Ce que le voyant veut dire"
      libelle: "Ce que le voyant veut dire"
    - vers: "Les pannes possibles, et ce qu'elles coûtent"
      libelle: "Les pannes et leur prix"
    - vers: "À dire au garage"
      libelle: "À dire au garage"
    - vers: "Vous vous demandez aussi"
      libelle: "Additif, essence, contrôle technique"
  ensuite:
    voyant-moteur: "Voyant moteur allumé : que faire"
    nettoyer-fap: "Nettoyer le filtre à particules en roulant, étape par étape"
    perte-de-puissance: "La voiture n'avance plus : perte de puissance"
    fumee-echappement: "Fumée à l'échappement : ce que dit sa couleur"
    code-p0420: "Code P0420 : le catalyseur en cause ?"
illustration:
  fichier: voyant-fap-tableau-de-bord
  alt: "Le voyant du filtre à particules allumé en orange au tableau de bord"
  legende: "Le dessin montre le filtre sur le tuyau d’échappement, avec ses grains de suie."
---

## Ce que le voyant veut dire

Le filtre à particules, ou FAP, retient la suie de l'échappement. En temps normal, il la brûle tout seul quand vous roulez assez vite, moteur chaud ({{cite:notice-seat-ibiza|p. 289}}).

Avec beaucoup de petits trajets, il n'y arrive plus. La suie s'accumule, et le voyant vous demande de l'aider ({{cite:notice-seat-ibiza|p. 289}} ; {{cite:notice-toyota-yaris|p. 204}}). Ce nettoyage en roulant s'appelle une régénération : c'est le mot que vous entendrez au garage.

Quatre cas à ne pas confondre :

- **Le voyant est seul** : le filtre commence à se boucher, et vous pouvez le nettoyer en roulant.
- **Un message parle d'additif** : rouler n'y changera rien, il faut un appoint au garage.
- **Le voyant Service s'allume aussi** : le filtre est peut-être déjà bouché, et c'est au garage de le dire ({{cite:notice-renault-clio-5|p. 187}} ; {{cite:notice-dacia-sandero-3|p. 161}}).
- **Le voyant moteur s'allume aussi** : arrêtez-vous d'abord. La suite dépend de votre voiture, et elle est plus haut.

## Les pannes possibles, et ce qu'elles coûtent

{{pannes}}

## À dire au garage

- Le message affiché, et les autres voyants allumés.
- Vos trajets : courts et en ville, ou longs et sur route.
- Si vous avez déjà roulé 20 ou 30 minutes à bonne allure, et ce qui s'est passé.
- Si le voyant est déjà revenu, et au bout de combien de temps.

## Vous vous demandez aussi

### Comment éteindre le voyant FAP en roulant ?

Prenez une route où vous pouvez garder une allure régulière, moteur chaud, dans le respect des limitations. Ne vous arrêtez pas avant que le voyant s'éteigne : sinon, il faut parfois recommencer ({{cite:notice-renault-clio-5|p. 187}} ; {{cite:notice-dacia-sandero-3|p. 161}}).

Pendant ce temps, un bruit, une odeur ou un ralenti plus élevé sont normaux ({{cite:notice-seat-ibiza|p. 290}}). L'échappement est très chaud : ne vous garez pas sur de l'herbe ou des feuilles sèches ({{cite:notice-renault-clio-5|p. 186}}).

### Le voyant FAP ne s'éteint pas

Au bout de 30 minutes à la bonne allure, n'insistez pas : faites réparer la voiture ({{cite:notice-seat-ibiza|p. 290}}). Sur une Renault Clio 5 ou une Dacia Sandero 3, un filtre bouché allume le voyant Service, avec le message « Injection à contrôler » : allez chez un représentant de la marque ({{cite:notice-renault-clio-5|p. 187}} ; {{cite:notice-dacia-sandero-3|p. 161}}).

Tant qu'il reste allumé, la voiture peut consommer davantage et avoir une [perte de puissance](/perte-de-puissance-voiture/) ({{cite:notice-seat-ibiza|p. 289}}).

### Voyant FAP et additif : comment l'éteindre ?

Lisez le message. S'il parle du niveau d'additif, rouler vite ne sert à rien : il faut faire l'appoint, rapidement, dans le réseau de la marque ou un atelier qualifié ({{cite:notice-peugeot-208|p. 15}} ; {{cite:notice-citroen-c3|p. 12}}).

Une 308, une BMW ou une autre voiture ? Sa notice dit si elle a un réservoir d'additif.

### FAP bouché : nettoyer ou remplacer ?

Commencez par ce qui ne coûte rien, [le nettoyage en roulant](/nettoyer-fap/). Si le voyant reste allumé, demandez au garage un prix pour les deux : le nettoyage du filtre, et le filtre neuf.

Aucune des notices lues ne décrit de nettoyage à faire soi-même en dehors de la route, ni de produit à verser.

### Un filtre à particules sur un moteur essence ?

Oui, certaines voitures à essence en ont un. Sur une Renault Clio 5 ou une Dacia Sandero 3, roulez entre 50 et 110 km/h : le voyant s'éteint au bout de 5 à 20 minutes environ ({{cite:notice-renault-clio-5|p. 188}} ; {{cite:notice-dacia-sandero-3|p. 162}}).

La Toyota Yaris n'a pas de voyant FAP, mais un message : « Filtre d'échappement plein ». Vous pouvez conduire, sauf si le voyant moteur s'allume ou si « Entretien du moteur requis » s'affiche : la voiture est alors à faire vérifier immédiatement ({{cite:notice-toyota-yaris|p. 204}}).

### Voyant FAP allumé : contrôle technique refusé ?

Le texte du contrôle technique ne cite pas ce voyant. Mais deux défauts donnent une contre-visite : un filtre retiré, modifié ou manifestement en panne, et un dysfonctionnement important lu sur la prise de diagnostic ({{cite:arrete-1991-06-18-controle-technique|annexe I, points 8.2.21 et 8.2.22 en diesel, 8.2.11 et 8.2.12 en essence}}).

Vous avez alors deux mois pour repasser ({{cite:arrete-1991-06-18-controle-technique|article 7}}). Le plus sûr est de régler le problème avant le rendez-vous.

### Comment éviter que le voyant revienne ?

- Faites de temps en temps un long trajet sur route : plus de 20 minutes tous les 200 km, pour une Renault Clio 5 ou une Dacia Sandero 3 diesel ({{cite:notice-renault-clio-5|p. 187}} ; {{cite:notice-dacia-sandero-3|p. 161}}).
- Évitez de ne faire que des petits trajets.
- Utilisez l'huile et le carburant que demande votre notice ({{cite:notice-seat-ibiza|p. 290}}).
