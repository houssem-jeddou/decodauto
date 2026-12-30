---
# Validé par Houssem le 30/12/2026 à 12 h 11 (carte : « Oui, valider et publier »). Demande de changement n° 50, lot 2 : page « contrôle technique : quand le faire » (modèle pneus
# et obligations, sujet contrôle technique, format 2).
# - Dates : code de la route R323-22 (Légifrance, lu le 30/12/2026 dans une copie datée du 12/12/2026, version en vigueur
#   depuis le 24/02/2017 : le site affichait une vérification anti-robot, l'article n'a pas été relu à l'écran).
# - Échéance dépassée : R323-1 (relu à l'écran le 17/11/2026), niveau fixé par la demande de changement n° 36, règle 3.
# - Amende : R323-1 (4e classe) et R49 du code de procédure pénale (135 €) ; Service-Public, fiche F2878.
# - Suites d'un contrôle défavorable : page « contre-visite », jamais détaillées ici.
# Format 3 le 30/12/2026 (demande de changement n° 51, lot 3) : mêmes title, H1 et description ; réponse directe, situations, texte
#   et prix récrits, jamais validés : à valider par Houssem avec le lot 3. Mêmes dates, mêmes règles, mêmes sources.
id: controle-technique-voiture-neuve
title: "Contrôle technique voiture neuve : à 4 ans, puis tous les 2 ans"
h1: "Contrôle technique d'une voiture neuve : quand passer le premier, puis tous les combien ?"
description: "Le premier contrôle technique se passe dans les six mois avant les quatre ans de la voiture, puis tous les deux ans. Date limite, retard, vente, amende."
libelle_court: Date du contrôle technique
question_decision: "Quand passer le contrôle technique, et puis-je rouler si la date est dépassée ?"
reponse_directe: "Passez le premier entre trois ans et demi et quatre ans après la mise en circulation de la voiture, puis un tous les deux ans. La date est dépassée ? Ne démarrez pas : appelez un centre."
situations:
  - situation: "La date limite est dépassée"
    verdict: non, arrêt dès que possible
    urgence: immédiate
    action: "Ne roulez plus avec la voiture avant un nouveau contrôle. Prenez rendez-vous dans un centre et demandez-lui comment l'y amener : aucun texte relu ne prévoit d'exception pour ce trajet."
    citations:
      - source: code-de-la-route-r323-1
        emplacement: "article R323-1"
        extrait: "Tout propriétaire d'un véhicule mentionné au présent chapitre n'est autorisé à le mettre ou le maintenir en circulation qu'après un contrôle technique ayant vérifié qu'il est en bon état de marche et en état satisfaisant d'entretien."
        verdict: non, arrêt dès que possible
        urgence: immédiate
  - situation: "La date limite approche"
    verdict: oui
    urgence: sous quelques semaines
    action: "Vous pouvez rouler jusqu'à cette date. Prenez rendez-vous sans attendre de courrier : personne ne vous convoque."
    citations:
      - source: code-de-la-route-r323-22
        emplacement: "article R323-22, I, 1°"
        extrait: "D'un contrôle technique dans les six mois précédant l'expiration d'un délai de quatre ans à compter de la date de leur première mise en circulation"
        verdict: oui
        urgence: sous quelques semaines
  - situation: "La voiture a moins de trois ans et demi, ou la date limite de son contrôle est encore loin"
    verdict: oui
    urgence: aucune
    action: "Vous pouvez rouler, sauf si un voyant ou un défaut de la voiture demande de s'arrêter."
    citations:
      - source: code-de-la-route-r323-22
        emplacement: "article R323-22, I, 2°"
        extrait: "Postérieurement à ce contrôle, d'un contrôle technique périodique, renouvelé tous les deux ans"
        verdict: oui
        urgence: aucune
element_unique: tableau
format: 3
format3:
  cas:
    - place: haut
      ligne: 1
      dessin: calendrier-passe
      titre: "La date limite est dépassée"
      consigne: "Ne démarrez pas : prenez rendez-vous dans un centre."
      suite: "Ne roulez plus avant ce contrôle. Demandez au centre comment y amener la voiture : aucun texte relu ne prévoit d'exception pour ce trajet."
      lien:
        vers: "Contrôle technique dépassé : peut-on rouler jusqu'au centre ?"
        libelle: Aller jusqu'au centre
    - place: haut
      ligne: 2
      dessin: sablier
      titre: "La date limite approche"
      consigne: "Vous pouvez rouler jusqu'à cette date."
      suite: "Prenez rendez-vous sans attendre de courrier : personne ne vous convoque."
      lien:
        vers: "Premier contrôle technique : trouvez votre date"
        libelle: Trouver ma date
    - place: haut
      ligne: 3
      dessin: calendrier
      titre: "La voiture a moins de trois ans et demi, ou la date est encore loin"
      consigne: "Vous pouvez rouler."
      suite: "Sauf si un voyant ou un défaut de la voiture demande de s'arrêter."
  note_prix: "Montants relevés en décembre 2026 chez deux éditeurs. Les réparations s'y ajoutent s'il y en a."
  sommaire:
    - vers: "Premier contrôle technique : trouvez votre date"
      libelle: Trouver ma date
    - vers: "Contrôle technique : tous les combien ensuite ?"
      libelle: "Et ensuite : tous les deux ans"
    - vers: "Contrôle technique dépassé : peut-on rouler jusqu'au centre ?"
      libelle: Date dépassée
    - vers: "Quelle amende sans contrôle technique ?"
      libelle: L'amende
    - vers: Ce que ça coûte
      libelle: Ce que ça coûte
    - vers: "Contrôle défavorable : que faire ?"
      libelle: Contrôle défavorable
    - vers: "Vendre sa voiture : quel contrôle technique ?"
      libelle: Vendre la voiture
    - vers: "Collection, camionnette, taxi : d'autres délais"
      libelle: "Collection, camionnette, taxi"
  ensuite:
    contre-visite-controle-technique: "La contre-visite : combien de temps, peut-on rouler ?"
    usure-des-pneus: "Vos pneus sont-ils trop usés ?"
sujet: controle-technique
texte_reference:
  nature: legifrance
  reference: "Code de la route, article R323-22 (version en vigueur depuis le 24/02/2017) : premier contrôle dans les six mois avant les quatre ans, puis tous les deux ans"
  source: code-de-la-route-r323-22
defaillances:
  - niveau: mineure
    signification: "Le résultat reste favorable s'il n'y a que cela : prochain contrôle dans deux ans."
  - niveau: majeure
    signification: "Résultat défavorable (S) : à réparer, puis contre-visite."
  - niveau: critique
    signification: "Résultat défavorable (R) : le contrôle ne vaut que le jour même. À réparer, puis contre-visite."
contre_visite:
  delai: "Dans les deux mois qui suivent le contrôle"
  demarche: "Faites réparer, puis présentez de nouveau la voiture. Ce délai n'autorise pas à rouler avec le défaut (arrêté du 18 juin 1991, article 7)."
illustration:
  fichier: controle-technique-dates
  alt: "Frise depuis la première mise en circulation : le premier contrôle technique se passe entre trois ans et demi et quatre ans, puis un contrôle tous les deux ans"
  legende: "Le premier contrôle se passe entre trois ans et demi et quatre ans. Les deux ans suivants se comptent depuis le jour de ce contrôle, pas depuis l'anniversaire de la voiture."
cout_probable:
  base_de_calcul: "La dépense est le contrôle lui-même, dont chaque centre fixe le prix et doit l'afficher à son entrée, selon Service-Public. Les réparations éventuelles et la contre-visite s'y ajoutent."
  sources:
    - service-public-controle-technique
  montants:
    - amende-controle-technique
sources:
  - code-de-la-route-r323-22
  - code-de-la-route-r323-1
  - code-de-procedure-penale-r49
  - arrete-1991-06-18-controle-technique
  - service-public-controle-technique
  - service-public-controle-technique-dispenses
  - service-public-vente-controle-technique
  - dgccrf-prix-controle-technique
auteur: houssem-jeddou
date_publication: 2026-12-30
date_modification: 2026-12-30
date_revue: 2026-12-30
prochaine_revue: 2027-06-30
# Encadré de décision validé par Houssem le 30/12/2026 (travaux/etape-12/demande-50/lot-2/paquet-lot-2.md).
validation: 584565c42a5ea8c5dc87c8bea998c2604a385277e9fa36be3ba3b09d9d866acb
causes:
  - cause: "Le contrôle technique"
    explication: "Chaque centre fixe ses prix et doit les afficher à l'entrée."
    pieces:
      - controle-technique
  - cause: "La contre-visite"
    explication: "Seulement si le résultat est défavorable."
    pieces:
      - contre-visite
---

## Premier contrôle technique : trouvez votre date

Partez du mois de première mise en circulation de la voiture. Le tableau vaut pour une voiture de 2023 : retirez un an pour 2022, ajoutez-en un pour 2024.

Elle a été mise en circulation un 1er du mois ? La limite est le dernier jour du mois d'avant.

{{tableau}}

| Mise en circulation | Au plus tôt | Au plus tard |
|---|---|---|
| Janvier 2023 | Juillet 2026 | Janvier 2027 |
| Février 2023 | Août 2026 | Février 2027 |
| Mars 2023 | Septembre 2026 | Mars 2027 |
| Avril 2023 | Octobre 2026 | Avril 2027 |
| Mai 2023 | Novembre 2026 | Mai 2027 |
| Juin 2023 | Décembre 2026 | Juin 2027 |
| Juillet 2023 | Janvier 2027 | Juillet 2027 |
| Août 2023 | Février 2027 | Août 2027 |
| Septembre 2023 | Mars 2027 | Septembre 2027 |
| Octobre 2023 | Avril 2027 | Octobre 2027 |
| Novembre 2023 | Mai 2027 | Novembre 2027 |
| Décembre 2023 | Juin 2027 | Décembre 2027 |

Au jour près, la limite est la veille du quatrième anniversaire. Une voiture mise en circulation le 1er octobre 2022 devait passer son premier contrôle entre le 1er avril et le 30 septembre 2026 ({{cite:service-public-controle-technique|premier contrôle}}).

## Contrôle technique : tous les combien ensuite ?

Tous les deux ans, comptés depuis le jour du contrôle. Favorable le 14 mai 2025, il vaut jusqu'au 13 mai 2027 ({{cite:code-de-la-route-r323-22|article R323-22, I}} ; {{cite:service-public-controle-technique|validité}}).

**Il a fallu une contre-visite ?** Les deux ans se comptent quand même depuis le premier passage, celui qui était défavorable. Contrôle le 5 juin 2026, contre-visite favorable le 4 juillet : la date limite est le 4 juin 2028 ({{cite:service-public-controle-technique|contre-visite}}).

Passer le premier contrôle dès trois ans et demi avance donc aussi le suivant. Pour connaître la date limite, regardez la vignette, en bas à droite du pare-brise, ou le timbre sur la carte grise ({{cite:service-public-controle-technique|validité}}).

Avant d'y aller, regardez au moins vos pneus : des [pneus usés jusqu'aux témoins](/usure-des-pneus/) sont une défaillance majeure ({{cite:arrete-1991-06-18-controle-technique|annexe I, point 5.2.3}}).

## Contrôle technique dépassé : peut-on rouler jusqu'au centre ?

Non. La loi n'autorise à garder une voiture en circulation qu'après un contrôle technique ({{cite:code-de-la-route-r323-1|article R323-1}}). Aucun des textes relus n'accorde de délai de tolérance, ni d'exception pour aller au rendez-vous.

Ces textes ne prévoient qu'un cas : si les forces de l'ordre immobilisent la voiture, elles remettent une fiche de circulation, valable sept jours, pour faire faire le contrôle ({{cite:service-public-controle-technique|sanctions}}).

## Quelle amende sans contrôle technique ?

{{montant:amende-controle-technique}}. Elle peut aller jusqu'à 750 € ({{cite:service-public-controle-technique|sanctions}}).

La voiture peut aussi être immobilisée, et mise en fourrière si elle n'est pas présentée au contrôle ({{cite:code-de-la-route-r323-1|article R323-1}}).

## Ce que ça coûte

{{pannes}}

Pour comparer les centres près de chez vous, l'administration publie une carte de leurs tarifs, prix.conso.gouv.fr : le lien est dans « Sources », en bas de page ({{cite:dgccrf-prix-controle-technique|carte des centres}}).

## Contrôle défavorable : que faire ?

Ne roulez pas avec une défaillance majeure (S) ou critique (R) : faites réparer, puis passez la contre-visite dans les deux mois. La page [contre-visite](/contre-visite-controle-technique/) dit quoi faire dans chaque cas.

{{loi}}

## Vendre sa voiture : quel contrôle technique ?

Cela dépend de son âge, et de qui l'achète.

| Voiture vendue | Contrôle technique |
|---|---|
| Moins de quatre ans | Pas exigé pour la vente |
| Plus de quatre ans, à un particulier | De moins de six mois, le jour où l'acheteur demande sa carte grise |
| Plus de quatre ans, à un particulier, contre-visite à faire | De moins de deux mois. Avec une défaillance critique, réparation et contre-visite avant la vente |
| À un professionnel de l'automobile | Pas exigé, quel que soit l'âge |

Un contrôle encore valable pour rouler peut donc être trop vieux pour vendre ({{cite:code-de-la-route-r323-22|article R323-22, I, 3°}} ; {{cite:service-public-vente-controle-technique|vente}}).

## Collection, camionnette, taxi : d'autres délais

- **Voiture de collection** : cinq ans entre deux contrôles, sauf si vous la vendez ({{cite:code-de-la-route-r323-22|article R323-22, I, 4°}}). Mise en circulation avant 1960 et jusqu'à 3,5 tonnes, elle en est dispensée ({{cite:service-public-controle-technique-dispenses|véhicules dispensés}}).
- **Camionnette (catégorie N1)** : un contrôle de plus, sur la pollution, entre dix et douze mois après chaque contrôle technique ({{cite:code-de-la-route-r323-22|article R323-22, II}}).
- **Taxi, VTC, ambulance, auto-école** : une autre règle fixe leurs dates ({{cite:code-de-la-route-r323-22|article R323-22, III}}). Demandez-les à un centre de contrôle.
