---
# Validé par Houssem le 30/12/2026 à 12 h 11 (carte : « Oui, valider et publier »). Demande de changement n° 50, lot 2 : page « contrôle technique : quand le faire » (modèle pneus
# et obligations, sujet contrôle technique, format 2).
# - Dates : code de la route R323-22 (Légifrance, lu le 30/12/2026 dans une copie datée du 12/12/2026, version en vigueur
#   depuis le 24/02/2017 : le site affichait une vérification anti-robot, l'article n'a pas été relu à l'écran).
# - Échéance dépassée : R323-1 (relu à l'écran le 17/11/2026), niveau fixé par la demande de changement n° 36, règle 3.
# - Amende : R323-1 (4e classe) et R49 du code de procédure pénale (135 €) ; Service-Public, fiche F2878.
# - Suites d'un contrôle défavorable : page « contre-visite », jamais détaillées ici.
id: controle-technique-voiture-neuve
title: "Contrôle technique voiture neuve : à 4 ans, puis tous les 2 ans"
h1: "Contrôle technique d'une voiture neuve : quand passer le premier, puis tous les combien ?"
description: "Le premier contrôle technique se passe dans les six mois avant les quatre ans de la voiture, puis tous les deux ans. Date limite, retard, vente, amende."
libelle_court: Date du contrôle technique
question_decision: "Quand passer le contrôle technique, et puis-je rouler si la date est dépassée ?"
reponse_directe: "Le premier contrôle se passe dans les six mois qui précèdent les quatre ans de la voiture, comptés depuis sa première mise en circulation. Il se refait ensuite tous les deux ans."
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
format: 2
sujet: controle-technique
texte_reference:
  nature: legifrance
  reference: "Code de la route, article R323-22 (version en vigueur depuis le 24/02/2017) : premier contrôle dans les six mois avant les quatre ans, puis tous les deux ans"
  source: code-de-la-route-r323-22
defaillances:
  - niveau: mineure
    signification: "Le résultat reste favorable s'il n'y a ni défaillance majeure ni critique : prochain contrôle dans deux ans"
  - niveau: majeure
    signification: "Résultat défavorable (S) : à réparer, puis contre-visite"
  - niveau: critique
    signification: "Résultat défavorable (R) : le contrôle ne vaut que le jour même ; à réparer, puis contre-visite"
contre_visite:
  delai: "Dans les deux mois qui suivent le contrôle"
  demarche: "faire réparer, puis repasser. Ce délai n'autorise pas à rouler avec le défaut (arrêté du 18 juin 1991, article 7)."
illustration:
  fichier: controle-technique-dates
  alt: "Frise depuis la première mise en circulation : le premier contrôle technique se passe entre trois ans et demi et quatre ans, puis un contrôle tous les deux ans"
  legende: "Le premier contrôle se passe entre trois ans et demi et quatre ans. Les deux ans suivants se comptent depuis le jour de ce contrôle, pas depuis l'anniversaire de la voiture."
cout_probable:
  pieces:
    - controle-technique
  base_de_calcul: "La dépense est le contrôle lui-même. Chaque centre fixe son prix et doit l'afficher à son entrée, selon Service-Public : la page n'en donne pas. Les réparations éventuelles s'y ajoutent."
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
auteur: houssem-jeddou
date_publication: 2026-12-30
date_modification: 2026-12-30
date_revue: 2026-12-30
prochaine_revue: 2027-06-30
# Encadré de décision validé par Houssem le 30/12/2026 (travaux/etape-12/demande-50/lot-2/paquet-lot-2.md).
validation: 584565c42a5ea8c5dc87c8bea998c2604a385277e9fa36be3ba3b09d9d866acb
---

## Premier contrôle technique : trouvez votre date

Partez du mois de première mise en circulation de la voiture. Le tableau vaut pour une voiture mise en circulation en 2023 ; retirez un an pour 2022, ajoutez-en un pour 2024. Au jour près, la limite est la veille du quatrième anniversaire : pour une voiture mise en circulation le 1er, c'est donc le dernier jour du mois précédent.

{{tableau}}

| Mise en circulation | Premier contrôle à passer |
|---|---|
| Janvier 2023 | Juillet 2026 à janvier 2027 |
| Février 2023 | Août 2026 à février 2027 |
| Mars 2023 | Septembre 2026 à mars 2027 |
| Avril 2023 | Octobre 2026 à avril 2027 |
| Mai 2023 | Novembre 2026 à mai 2027 |
| Juin 2023 | Décembre 2026 à juin 2027 |
| Juillet 2023 | Janvier 2027 à juillet 2027 |
| Août 2023 | Février 2027 à août 2027 |
| Septembre 2023 | Mars 2027 à septembre 2027 |
| Octobre 2023 | Avril 2027 à octobre 2027 |
| Novembre 2023 | Mai 2027 à novembre 2027 |
| Décembre 2023 | Juin 2027 à décembre 2027 |

Exemple : une voiture mise en circulation le 1er octobre 2022 devait ainsi passer son premier contrôle entre le 1er avril et le 30 septembre 2026 ({{cite:service-public-controle-technique|premier contrôle}}).

## Contrôle technique : tous les combien ensuite ?

Tous les deux ans ({{cite:code-de-la-route-r323-22|article R323-22, I}}). Le délai court depuis le jour du contrôle : favorable le 14 mai 2025, il est valable jusqu'au 13 mai 2027 ({{cite:service-public-controle-technique|validité}}).

**Après une contre-visite favorable**, les deux ans se comptent depuis le premier contrôle, celui qui était défavorable, et non depuis la contre-visite. Contrôle le 5 juin 2026, contre-visite favorable le 4 juillet : la date limite est le 4 juin 2028 ({{cite:service-public-controle-technique|contre-visite}}).

Conséquence : passer le premier contrôle dès trois ans et demi avance aussi le suivant. La date limite est écrite sur la vignette, en bas à droite du pare-brise, et sur le timbre de la carte grise ; vous ne recevez pas de convocation ({{cite:service-public-controle-technique|validité}}).

Si le résultat est défavorable, voyez quoi faire et en combien de temps sur la page [contre-visite](/contre-visite-controle-technique/). Avant le rendez-vous, regardez au moins vos pneus : des [pneus usés jusqu'aux témoins](/usure-des-pneus/) sont une défaillance majeure.

## Contrôle technique dépassé : peut-on rouler jusqu'au centre ?

{{repere:ligne-1}}

{{verdict:ligne-1}}, selon l'encadré. Le propriétaire n'est autorisé à maintenir sa voiture en circulation qu'après un contrôle technique ({{cite:code-de-la-route-r323-1|article R323-1}}). Parmi les textes relus, aucun n'accorde de délai de tolérance, ni d'exception pour aller au rendez-vous.

Parmi ces textes, un seul cas est prévu : si les forces de l'ordre immobilisent la voiture, elles remettent une fiche de circulation valable sept jours pour faire faire le contrôle ({{cite:service-public-controle-technique|sanctions}}).

## Quelle amende sans contrôle technique ?

L'amende est en général forfaitaire, de 135 €, et peut aller jusqu'à 750 € ({{cite:service-public-controle-technique|sanctions}}). C'est une contravention de la quatrième classe ({{cite:code-de-la-route-r323-1|article R323-1}}), dont l'amende forfaitaire est fixée à 135 € ({{cite:code-de-procedure-penale-r49|article R49}}).

L'immobilisation de la voiture peut aussi être prescrite, et sa mise en fourrière si elle n'est pas présentée au contrôle ({{cite:code-de-la-route-r323-1|article R323-1}}).

## Vendre sa voiture : quel contrôle technique ?

| Voiture vendue | Contrôle technique |
|---|---|
| Moins de quatre ans | Pas exigé pour la vente |
| Plus de quatre ans, à un particulier | De moins de six mois le jour où l'acheteur demande sa carte grise |
| Plus de quatre ans, à un particulier, contre-visite à faire | De moins de deux mois ; en cas de défaillance critique, réparation et contre-visite avant la vente |
| À un professionnel de l'automobile | Pas exigé, quel que soit l'âge |

Le code de la route exige un contrôle avant un changement de propriétaire au-delà des quatre ans, sauf s'il en existe un de moins de six mois ({{cite:code-de-la-route-r323-22|article R323-22, I, 3°}}). Les cas de la contre-visite et du professionnel viennent de Service-Public ({{cite:service-public-vente-controle-technique|vente}}). Un contrôle encore valable pour rouler peut donc être trop ancien pour vendre.

## Collection, camionnette, taxi : d'autres délais

- **Voiture de collection** : cinq ans entre deux contrôles, sauf en cas de vente ({{cite:code-de-la-route-r323-22|article R323-22, I, 4°}}). Mise en circulation avant 1960, jusqu'à 3,5 tonnes, elle en est dispensée ({{cite:service-public-controle-technique-dispenses|véhicules dispensés}}).
- **Camionnette (catégorie N1)** : un contrôle complémentaire des émissions polluantes s'ajoute, entre dix et douze mois après chaque contrôle technique ({{cite:code-de-la-route-r323-22|article R323-22, II}}).
- **Taxi, VTC, ambulance, auto-école** : les dates de cette page ne s'appliquent pas, une autre règle fixe les leurs ({{cite:code-de-la-route-r323-22|article R323-22, III}}). Demandez-les à un centre de contrôle.
