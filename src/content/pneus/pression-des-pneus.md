---
# Page « pression des pneus » de la vague A (étape 8, lot 3), rédigée le 14/11/2026 et validée par Houssem le 14/11/2026.
# Passée de exemples/ à src/content par la pull request du lot 3 (règle de passage, travaux/etape-8/regle-de-passage.md).
# La ligne de l'encadré vient de la base voyants validée (demande de changement n° 22) ; texte de référence : annexe I de l'arrêté du 18 juin 1991 (Légifrance), relevé dans travaux/etape-8/textes/controle-technique-releve.md.
# Format 3 le 30/12/2026 (demande de changement n° 51, lot 3) : mêmes title et H1 ; réponse directe, situation, texte et prix
#   récrits, jamais validés : à valider par Houssem avec le lot 3.
id: pression-des-pneus
title: "Pression des pneus : où la lire, comment gonfler ses pneus"
h1: "Pression des pneus : la valeur du constructeur, pneus froids, au moins une fois par mois"
description: "La bonne pression est celle de l'étiquette, sur la porte du conducteur : où la lire, comment gonfler, et quoi faire si les pneus sont chauds."
libelle_court: Pression des pneus
question_decision: À quelle pression gonfler mes pneus, et puis-je rouler s'ils sont sous-gonflés ?
situations:
  - voyant: pression-pneus
voyants:
  - pression-pneus
sujet: pression
texte_reference:
  nature: legifrance
  reference: "Arrêté du 18 juin 1991 relatif à la mise en place et à l'organisation du contrôle technique des véhicules dont le poids n'excède pas 3,5 tonnes, annexe I, point 5.2.3 « Pneumatiques » (version en vigueur depuis le 01/01/2026)"
  source: arrete-1991-06-18-controle-technique
defaillances:
  - niveau: mineure
    signification: "Système de contrôle de la pression des pneus qui fonctionne mal, pneu manifestement sous-gonflé, ou pression anormale ou incontrôlable (points 5.2.3.h.1 et 5.2.3.i.1)"
  - niveau: majeure
    signification: "Système de contrôle de la pression des pneus manifestement inopérant (point 5.2.3.h.2)"
contre_visite:
  delai: "Dans les deux mois qui suivent le contrôle"
  demarche: "Elle est à faire si le résultat est défavorable, donc avec une défaillance majeure. Passé les deux mois, un nouveau contrôle complet est à refaire (article 7)."
cout_probable:
  base_de_calcul: "La dépense va du regonflage, que vous faites vous-même, au pneu à remplacer s'il est crevé ou endommagé (liste des pièces du site)."
  sources:
    - notice-dacia-sandero-3
    - notice-peugeot-208
sources:
  - notice-dacia-sandero-3
  - notice-peugeot-208
  - notice-renault-clio-5
  - notice-seat-ibiza
  - notice-toyota-yaris
  - arrete-1991-06-18-controle-technique
element_unique: tableau
auteur: houssem-jeddou
date_publication: 2026-11-14
date_modification: 2026-11-21
date_revue: 2026-11-14
prochaine_revue: 2027-05-14
# Encadré de décision (question, lignes, coût probable et pièces des causes) validé par Houssem le 14/11/2026 (13 h 08),
# avec les faits du texte (paquet travaux/etape-8/paquet-lot-3.md).
validation: 9b87c34327545248a9ff6000b9481fc67df3099282e4fd40c2b88f98da927fc0
format: 3
format3:
  cas:
    - place: haut
      ligne: 1
      titre: "Le voyant de pression s'allume"
      consigne: "Ralentissez sans à-coup et arrêtez-vous dès que c'est sans danger."
      suite: "Regardez les pneus. Crevé ou à plat : ne roulez pas avec, changez la roue ou utilisez le kit de réparation. Sinon, regonflez à la bonne pression, puis réinitialisez le système."
      lien:
        page: voyant-pression-pneus
        libelle: Voir pour ma voiture
  note_prix: "Montants relevés en décembre 2026 chez deux éditeurs au moins, main-d'œuvre comprise."
  sommaire:
    - vers: Quelle pression mettre dans ses pneus ?
      libelle: Quelle pression mettre
    - vers: Comment gonfler ses pneus
      libelle: Comment gonfler
    - vers: "Pneus sous-gonflés : ce que vous risquez"
      libelle: Ce que vous risquez
    - vers: Ce que ça coûte
      libelle: Ce que ça coûte
    - vers: Vous vous demandez aussi
      libelle: "Remorque, contrôle technique"
  ensuite:
    usure-des-pneus: "Vos pneus sont-ils trop usés ?"
    loi-montagne: "Loi montagne : pneus hiver ou chaînes"
reponse_directe: "La bonne pression est écrite sur une étiquette, collée sur la porte du conducteur ou sur son cadre. Contrôlez pneus froids, au moins une fois par mois. Le voyant s'allume en roulant ? Arrêtez-vous dès que c'est sans danger."
illustration:
  fichier: pression-etiquette-porte
  alt: "Où lire la pression : l'étiquette sur le chant de la porte du conducteur (1) ou sur le cadre de la porte (2), valeurs à vide et en charge propres à chaque voiture"
  legende: "L'étiquette est sur la tranche de la porte du conducteur (1) ou sur le cadre de la porte (2). Ses valeurs sont propres à chaque voiture."
causes:
  - cause: "Remettre de l'air"
    explication: "Vous le faites vous-même."
    pieces:
      - regonflage
    prix: gratuit ou presque
  - cause: "Réparer une crevaison"
    explication: "Le garage regarde si le pneu peut être réparé. Prix pour un pneu."
    pieces:
      - reparation-crevaison
  - cause: "Changer deux pneus"
    explication: "S'ils sont trop abîmés pour être réparés. Prix de deux pneus, posés ; sur une grosse voiture, comptez plus."
    pieces:
      - pneus
---

## Quelle pression mettre dans ses pneus ?

Celle que donne l'étiquette de votre voiture, et aucune autre : elle dépend du modèle, de la taille des pneus et du chargement. Cette page ne donne donc aucune valeur en bars, car une moyenne peut être fausse pour vous. Voici où cinq notices placent l'étiquette, et quand elles demandent de contrôler ({{cite:notice-peugeot-208|p. 110 et 198}} ; {{cite:notice-renault-clio-5|p. 207 et 348}} ; {{cite:notice-dacia-sandero-3|p. 179}} ; {{cite:notice-seat-ibiza|p. 306-307}} ; {{cite:notice-toyota-yaris|p. 266 et 333}}).

{{tableau:compact}}

| Votre voiture | Où est l'étiquette | Quand contrôler |
|---|---|---|
| Peugeot 208 (2e génération) | Au niveau de la porte du conducteur | Une fois par mois |
| Renault Clio 5 (phase 2) | Sur la tranche de la porte du conducteur | Au moins une fois par mois, et avant chaque grand voyage |
| Dacia Sandero 3 (depuis octobre 2025) | Sur la tranche de la porte du conducteur | Au moins une fois par mois, et avant chaque grand voyage, roue de secours comprise |
| Seat Ibiza (5e génération) | Sur le cadre de la porte avant gauche, face arrière | Au moins une fois par mois, et avant tout long trajet |
| Toyota Yaris (depuis 2020) | Sur le cadre de la porte du conducteur. La notice donne aussi les valeurs | Toutes les deux semaines de préférence, au moins une fois par mois |

Vous avez une autre voiture ? Cherchez l'étiquette au même endroit ; sinon, votre notice dit où elle est.

### Pression avant et arrière, à vide ou en charge

L'étiquette peut donner plusieurs valeurs. Prenez celle qui correspond à votre trajet : à vide, chargé, ou sur autoroute.

{{illustration}}

Celle de la Peugeot 208 distingue la voiture vide et la voiture chargée. Celle de la Renault Clio 5 donne l'avant, l'arrière et la roue de secours ({{cite:notice-peugeot-208|p. 198}} ; {{cite:notice-renault-clio-5|p. 207 et 348}}).

## Comment gonfler ses pneus

1. Contrôlez pneus froids. Pour une Peugeot 208, cela veut dire à l'arrêt depuis une heure, ou après moins de 10 km à vitesse modérée ({{cite:notice-peugeot-208|p. 110}}).
2. Lisez sur l'étiquette la valeur pour l'avant, puis celle pour l'arrière, selon le chargement.
3. Mesurez les quatre pneus avec un manomètre ou un compresseur, et la roue de secours si votre notice le demande. Celui du kit de dépannage convient, si votre voiture en a un ({{cite:notice-peugeot-208|p. 110}}).
4. Mettez chaque pneu à la valeur de l'étiquette.
5. Réinitialisez la surveillance de la pression, si votre voiture en a une. La page [voyant de pression des pneus](/voyants/pression-pneus/) donne la manœuvre, voiture par voiture.

Vous n'avez pas de quoi gonfler ? Un garage peut le faire.

### Pneus froids : et si on vérifie la pression à chaud ?

Vous venez de rouler ? Il faut viser un peu plus haut que l'étiquette. Deux notices disent de combien ({{cite:notice-peugeot-208|p. 110}} ; {{cite:notice-renault-clio-5|p. 348}}) :

- **Peugeot 208** : ajoutez 0,3 bar aux valeurs de l'étiquette ;
- **Renault Clio 5** : ajoutez 0,2 à 0,3 bar.

Pour une autre voiture, suivez sa notice, ou attendez que les pneus refroidissent. Et ne dégonflez jamais un pneu chaud, même si sa pression dépasse celle de l'étiquette ({{cite:notice-renault-clio-5|p. 348}} ; {{cite:notice-seat-ibiza|p. 306}}).

## Pneus sous-gonflés : ce que vous risquez

La voiture tient moins bien la route et s'arrête moins vite. Les pneus s'usent plus vite, et vous consommez plus. C'est pire si vous roulez chargé, vite ou longtemps, dit la notice de la Peugeot 208 ({{cite:notice-peugeot-208|p. 110}}).

Des pneus trop peu gonflés, ou gonflés différemment, peuvent aussi s'abîmer et vous faire perdre le contrôle, prévient celle de la Seat Ibiza ({{cite:notice-seat-ibiza|p. 312}}). Ne vous fiez pas à l'œil : un pneu peut manquer d'air sans que cela se voie. Seule la mesure le dit ({{cite:notice-peugeot-208|p. 110}}).

La voiture ou le volant tremble ? La page [voiture qui tremble](/voiture-qui-tremble/) dit quoi faire.

## Ce que ça coûte

{{pannes}}

## Vous vous demandez aussi

### Quelle pression des pneus avec une remorque ?

Pour la remorque, demandez à son constructeur ou à un garage : aucune notice lue ne le dit. Pour la voiture qui tire, la notice de la Renault Clio 5 demande, à pleine charge, d'ajouter 0,2 bar et de ne pas dépasser 100 km/h, car un pneu peut éclater ({{cite:notice-renault-clio-5|p. 349}}).

### La pression des pneus compte-t-elle au contrôle technique ?

Oui. Un pneu nettement sous-gonflé se corrige sans contre-visite. Une surveillance de la pression qui ne marche plus du tout en demande une ({{cite:arrete-1991-06-18-controle-technique|annexe I, point 5.2.3}}).

{{loi}}
