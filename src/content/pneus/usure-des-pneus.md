---
# Validé par Houssem le 17/11/2026 à 15 h 05 (heure de Tunis). Étape 11 (vague C), lot C4 : page « usure des pneus » (modèle pneus et obligations, format 2).
# Empreinte posée après la validation.
# - Sources : notices relues à l'écran le 17/11/2026 vers 12 h 55 (travaux/etape-11/textes/releve-sources.md, §13) :
#   Peugeot 208 p. 169, Citroën C3 p. 115, Renault Clio 5 phase 2 p. 346, Dacia Sandero 3 p. 307, Seat Ibiza p. 304-306 et
#   308 ; Toyota Yaris non lue. Légifrance relu à l'écran le 17/11 : arrêté du 18 juillet 2019, article 5, et code de la
#   route R314-1 (vers 1 h 50) ; annexe I de l'arrêté du 18 juin 1991, 5.2.3 d et e, et article 7 (vers 13 h 15, §14) ;
#   R314-1 en entier et article 5 de l'arrêté de 2019 en entier (vers 13 h 50, §15).
# - Décisions du pilotage (règle 6, 17/11) : pneus usés, les cinq notices classées par la grille, niveau de la ligne 1 par
#   les notices et la règle 1 de la demande de changement n° 36 (indicateur atteint : défaillance majeure), réécrite après
#   la revue indépendante du lot C4 (l'indicateur signale 1,6 mm avec une tolérance de + 0,6/- 0 mm : l'article 5 ne fixe
#   pas le niveau) ; pneu endommagé et vibrations : Seat seule, au niveau de sa
#   citation ; « 6 ans » : seulement comme consigne Seat, jamais comme règle générale.
# - Illustration : `usure-pneu-temoin`, dessinée pour cette page (travaux/etape-11/generer-illustrations.py).
# Format 3 le 30/12/2026 (demande de changement n° 51, lot 3) : mêmes title et H1 ; réponse directe, situations, texte et prix
#   récrits, jamais validés : à valider par Houssem avec le lot 3.
id: usure-des-pneus
title: "Pneu usé : témoin d'usure, 1,6 mm et quand changer ses pneus"
h1: "Pneus usés : peut-on encore rouler, et comment lire le témoin d'usure ?"
description: "Un pneu est usé quand sa surface arrive au niveau du témoin d'usure : où le trouver, pourquoi ne pas repartir, combien de pneus changer et à quel prix."
libelle_court: Usure des pneus
question_decision: "Puis-je rouler avec des pneus usés, et comment savoir s'ils le sont ?"
reponse_directe: "Regardez les témoins d'usure, ces petites bosses au fond des rainures. La surface du pneu est arrivée à leur niveau ? Il est usé : ne démarrez pas avec, faites-le remplacer."
situations:
  - situation: "Les pneus sont usés jusqu'aux témoins d'usure : les témoins affleurent la bande de roulement"
    verdict: non, arrêt dès que possible
    urgence: immédiate
    action: "Ne poursuivez pas votre trajet avec ces pneus : faites-les remplacer avant de reprendre la route, au moins les deux d'un même essieu."
    ecart_marques: "Le contrôle technique classe l'indicateur d'usure atteint en défaillance majeure, et la notice Seat Ibiza annonce un risque d'accident ; les notices Peugeot 208 et Citroën C3 demandent de remplacer impérativement les pneus, les notices Renault Clio 5 et Dacia Sandero 3 de les remplacer, sans délai écrit."
    ecart_court: "Plus stricts : contrôle technique (défaillance majeure) et Seat. Moins stricts : Peugeot, Citroën (remplacer impérativement), Renault et Dacia (remplacer)."
    citations:
      - source: arrete-1991-06-18-controle-technique
        emplacement: "annexe I, point 5.2.3.e.2 (défaillance majeure)"
        extrait: "L'indicateur d'usure de la profondeur des sculptures est atteint"
        verdict: non, arrêt dès que possible
        urgence: immédiate
      - source: notice-seat-ibiza
        emplacement: "p. 308, « Indicateurs d'usure », AVERTISSEMENT"
        extrait: "Les pneus doivent être changés au plus tard lorsque les indicateurs d'usure sont usés. S'il n'est pas fermé, il existe des risques d'accident !"
        verdict: non, arrêt dès que possible
        urgence: immédiate
      - source: notice-peugeot-208
        emplacement: "p. 169, « Roues et pneumatiques »"
        extrait: "Lorsque les témoins d'usure n'apparaissent plus en retrait de la bande de roulement, la profondeur des rainures est inférieure à 1,6 mm ; remplacer impérativement les pneumatiques."
        verdict: oui avec précautions
        urgence: immédiate
      - source: notice-citroen-c3
        emplacement: "p. 115, « Roues et pneumatiques »"
        extrait: "Lorsque les témoins d'usure n'apparaissent plus en retrait de la bande de roulement, la profondeur des rainures est inférieure à 1,6 mm ; il est impératif de remplacer les pneumatiques."
        verdict: oui avec précautions
        urgence: immédiate
      - source: notice-renault-clio-5
        emplacement: "p. 346, « Pneumatiques »"
        extrait: "Lorsque le relief des sculptures a été érodé jusqu'au niveau des bossages-témoins, ceux-ci deviennent visibles : il est alors nécessaire de remplacer vos pneumatiques car la profondeur des sculptures n'est, au plus, que de 1,6 mm et ceci entraîne une mauvaise adhérence sur les routes mouillées."
        verdict: oui avec précautions
        urgence: sous quelques jours
      - source: notice-dacia-sandero-3
        emplacement: "p. 307, « Pneumatiques »"
        extrait: "Lorsque le relief des sculptures a été érodé jusqu'au niveau des bossages témoins, ceux-ci deviennent visibles : il est alors nécessaire de remplacer vos pneumatiques car la profondeur des sculptures n'est, au plus, que de 1,6 mm et ceci entraîne une mauvaise adhérence sur les routes mouillées."
        verdict: oui avec précautions
        urgence: sous quelques jours
  - situation: "Un pneu est endommagé : trou, entaille, déchirure ou boursouflure"
    verdict: non, arrêt immédiat
    urgence: immédiate
    action: "Arrêtez-vous dès que vous pouvez le faire sans danger : ne roulez pas avec un pneu endommagé. Faites appel à l'assistance ou à un garage, et faites remplacer le pneu."
    citations:
      - source: notice-seat-ibiza
        emplacement: "p. 305, « Pneus », AVERTISSEMENT"
        extrait: "Ne roulez jamais avec des pneus endommagés. Risque d'accident !"
        verdict: non, arrêt immédiat
        urgence: immédiate
  - situation: "En roulant, vous sentez des vibrations inhabituelles, ou la direction tire d'un côté"
    verdict: non, arrêt immédiat
    urgence: immédiate
    action: "Arrêtez-vous dès que vous pouvez le faire sans danger et vérifiez l'état des pneus. Si l'un d'eux est endommagé, ne repartez pas avec."
    ecart_marques: "Une seule notice, celle de la Seat Ibiza, et deux consignes à suivre dans l'ordre : s'arrêter immédiatement et vérifier les pneus (p. 305) ; si aucun dégât n'est visible, rejoindre lentement et prudemment l'atelier spécialisé le plus proche (p. 304)."
    citations:
      - source: notice-seat-ibiza
        emplacement: "p. 305, « Pneus », AVERTISSEMENT"
        extrait: "Si, en cours de route, vous constatez des vibrations inhabituelles ou un tirage latéral de la direction, arrêtez-vous immédiatement et vérifiez l'état des pneus."
        verdict: non, arrêt immédiat
        urgence: immédiate
      - source: notice-seat-ibiza
        emplacement: "p. 304, « Dégâts non apparents »"
        extrait: "Si vous supposez qu'une roue est endommagée, réduisez immédiatement votre vitesse. Vérifiez si les pneus sont endommagés. Si aucun endommagement extérieur ne peut être décelé, rendez-vous à l'atelier spécialisé le plus proche en roulant lentement et prudemment pour faire contrôler le véhicule."
        verdict: oui avec précautions
        urgence: immédiate
  - situation: "Après un choc contre un trottoir ou un obstacle"
    verdict: oui avec précautions
    urgence: sous quelques jours
    action: "Vous pouvez rouler si les pneus ne sont pas endommagés. Faites vérifier les pneus, les jantes et les trains roulants par le réseau de la marque ou un garage dans les jours qui viennent."
    citations:
      - source: notice-renault-clio-5
        emplacement: "p. 346, « Pneumatiques »"
        extrait: "Des incidents de conduite, tels que \"coups de trottoir\", risquent d'endommager les pneumatiques et les jantes, ainsi que d'entraîner des déréglages du train avant ou arrière. Dans ce cas, faites vérifier leur état par un Représentant de la marque."
        verdict: oui avec précautions
        urgence: sous quelques jours
      - source: notice-dacia-sandero-3
        emplacement: "p. 307, « Pneumatiques »"
        extrait: "Des incidents de conduite, tels que \"coups de trottoir\", risquent d'endommager les pneumatiques et les jantes, ainsi que d'entraîner des déréglages du train avant ou arrière. Dans ce cas, faites vérifier leur état par un Représentant de la marque."
        verdict: oui avec précautions
        urgence: sous quelques jours
element_unique: tableau
format: 3
format3:
  cas:
    - place: haut
      ligne: 1
      dessin: pneu-use
      titre: "La surface du pneu est au niveau des témoins d'usure"
      consigne: "Ne démarrez pas avec ces pneus : faites-les remplacer."
      suite: "Vous êtes déjà sur la route ? Arrêtez-vous dès que possible, et changez-les avant de reprendre la route : au moins les deux d'un même essieu."
      lien:
        vers: "Où sont les témoins d'usure ?"
        libelle: Trouver les témoins
    - place: haut
      ligne: 2
      dessin: pneu-abime
      titre: "Un pneu a un trou, une entaille, une déchirure ou une bosse"
      consigne: "Arrêtez-vous dès que c'est sans danger, et ne roulez pas avec ce pneu."
      suite: "Appelez un garage ou l'assistance, et faites remplacer le pneu."
    - place: haut
      ligne: 3
      dessin: volant
      titre: "En roulant, la voiture vibre ou tire d'un côté"
      consigne: "Arrêtez-vous dès que c'est sans danger et regardez les pneus."
      suite: "Un pneu est abîmé ? Ne repartez pas avec : appelez un garage ou l'assistance. Vous ne voyez rien ? Allez lentement au garage le plus proche. Mais si ça vibre au freinage, faites contrôler les freins avant de repartir."
    - place: haut
      ligne: 4
      dessin: trottoir
      titre: "Vous avez tapé un trottoir ou un obstacle"
      consigne: "Vous pouvez rouler si aucun pneu n'est abîmé."
      suite: "Faites vérifier les pneus, les jantes et les trains roulants par un garage dans les jours qui viennent."
  note_prix: "Montant relevé en décembre 2026 chez deux éditeurs, pose comprise. Le prix change avec la taille des pneus."
  sommaire:
    - vers: "Pneu usé : à partir de quand faut-il le changer ?"
      libelle: Quand les changer
    - vers: "Où sont les témoins d'usure ?"
      libelle: Trouver les témoins
    - vers: "Pneu endommagé : peut-on rouler ?"
      libelle: Un pneu abîmé
    - vers: Changer deux pneus ou quatre ?
      libelle: Deux pneus ou quatre
    - vers: "Pourquoi un pneu s'use-t-il plus vite ?"
      libelle: Pourquoi ils s'usent
    - vers: Ce que ça coûte
      libelle: Ce que ça coûte
    - vers: Pneus usés au contrôle technique et sur la route
      libelle: Contrôle technique et amende
    - vers: Date de fabrication et âge des pneus
      libelle: L'âge des pneus
  ensuite:
    contre-visite-controle-technique: "La contre-visite : combien de temps, peut-on rouler ?"
    loi-montagne: "Loi montagne : pneus hiver ou chaînes"
    controle-technique-voiture-neuve: "Premier contrôle technique : à quelle date ?"
sujet: usure
texte_reference:
  nature: legifrance
  reference: "Arrêté du 18 juillet 2019 relatif aux pneumatiques, article 5 (version en vigueur depuis le 31/08/2019)"
  source: arrete-2019-07-18-pneumatiques
defaillances:
  - niveau: mineure
    signification: "Usure anormale ou présence d'un corps étranger (point 5.2.3.e.1)"
  - niveau: majeure
    signification: "L'indicateur d'usure de la profondeur des sculptures est atteint (point 5.2.3.e.2) ; pneumatique gravement endommagé, entaillé ou montage inadapté (point 5.2.3.d.2)"
  - niveau: critique
    signification: "La profondeur des sculptures n'est pas conforme aux exigences (point 5.2.3.e.3) ; corde visible ou endommagée (point 5.2.3.d.3)"
contre_visite:
  delai: "Dans les deux mois qui suivent le contrôle"
  demarche: "Ce délai sert à remplacer les pneus et à repasser : il n'autorise pas à rouler avec des pneus usés. Passé les deux mois, un nouveau contrôle complet est à refaire (article 7)."
illustration:
  fichier: usure-pneu-temoin
  alt: "Coupe de la bande de roulement : neuve, le témoin d'usure est en retrait au fond de la rainure ; usée, la bande arrive au niveau du témoin, il reste 1,6 mm. Sur le flanc, « TWI » ou un triangle repère l'emplacement des témoins"
  legende: "Le témoin est une petite bosse au fond des rainures. La surface du pneu arrive à son niveau ? Il reste 1,6 mm : changez-le. Sur le flanc, « TWI » ou un triangle dit où regarder."
cout_probable:
  base_de_calcul: "La dépense va du regonflage, que vous faites vous-même (une pression non conforme use les pneus prématurément, selon la notice Peugeot 208), aux pneus à remplacer (entretien), au moins deux d'un même essieu selon la notice Seat Ibiza."
  sources:
    - notice-peugeot-208
    - notice-seat-ibiza
  montants:
    - amende-pneus
sources:
  - arrete-2019-07-18-pneumatiques
  - arrete-1991-06-18-controle-technique
  - code-de-la-route-r314-1
  - code-de-procedure-penale-r49
  - notice-peugeot-208
  - notice-citroen-c3
  - notice-renault-clio-5
  - notice-dacia-sandero-3
  - notice-seat-ibiza
auteur: houssem-jeddou
date_publication: 2026-11-17
date_modification: 2026-11-21
date_revue: 2026-11-17
prochaine_revue: 2027-05-17
# Encadré de décision (question, réponse directe, lignes, coût probable) validé par Houssem le 17/11/2026 à 15 h 05
# (heure de Tunis), avec les faits du texte (lot C4, travaux/etape-11/lot-c4/paquet-usure-des-pneus.md).
validation: aac66db10363ddeb7a7ea5778b0abfa6bbb28350104142ee6a6566f5db53ab0c
causes:
  - cause: "Remettre de l'air"
    explication: "Un pneu mal gonflé s'use plus vite. Vous le faites vous-même."
    pieces:
      - regonflage
    prix: gratuit ou presque
  - cause: "Changer deux pneus"
    explication: "Les deux d'un même essieu, posés. Sur une grosse voiture, comptez plus."
    pieces:
      - pneus
---

## Pneu usé : à partir de quand faut-il le changer ?

Quand sa surface arrive au niveau des témoins d'usure. Les cinq notices lues le disent, et le contrôle technique aussi ({{cite:notice-peugeot-208|p. 169}} ; {{cite:notice-citroen-c3|p. 115}} ; {{cite:notice-renault-clio-5|p. 346}} ; {{cite:notice-dacia-sandero-3|p. 307}} ; {{cite:notice-seat-ibiza|p. 305 et 308}} ; {{cite:arrete-1991-06-18-controle-technique|annexe I, point 5.2.3}}).

{{tableau}}

| Qui le dit | Quand le témoin est atteint |
|---|---|
| Peugeot 208 (2e génération) et Citroën C3 (3e génération) | Remplacement impératif |
| Renault Clio 5 (phase 2) et Dacia Sandero 3 (depuis octobre 2025) | Remplacement nécessaire : le pneu adhère mal sur route mouillée |
| Seat Ibiza (5e génération) | À changer au plus tard à ce moment, sinon risque d'accident. Au moins deux par essieu |
| Contrôle technique | Défaillance majeure : changez les pneus, puis faites la contre-visite dans les deux mois |

La loi exige au moins 1,6 mm dans les rainures principales, tant que le pneu roule. Le témoin peut dépasser cette hauteur de 0,6 mm : à ce moment, le pneu respecte peut-être encore la loi, mais il est à changer ({{cite:arrete-2019-07-18-pneumatiques|article 5}}).

N'attendez pas la limite. La notice de la Seat Ibiza conseille de garder les rainures les plus profondes possible, à peu près égales à l'avant et à l'arrière : le danger augmente sous la pluie et sur le verglas ({{cite:notice-seat-ibiza|p. 308}}).

## Où sont les témoins d'usure ?

Au fond des rainures, à intervalles réguliers en travers du pneu ({{cite:notice-seat-ibiza|p. 308}} ; {{cite:notice-renault-clio-5|p. 346}} ; {{cite:notice-dacia-sandero-3|p. 307}}).

1. Sur le flanc, cherchez les lettres « TWI » ou un petit triangle : ils montrent où regarder.
2. À cet endroit, regardez le fond des rainures : le témoin est une petite bosse.
3. La bosse est plus basse que la surface du pneu ? Il reste plus de 1,6 mm ({{cite:notice-peugeot-208|p. 169}} ; {{cite:notice-citroen-c3|p. 115}}). Elle est au même niveau ? Le pneu est usé.

Le « témoin » allumé au tableau de bord, c'est autre chose : voyez la page [voyant de pression des pneus](/voyants/pression-pneus/).

## Pneu endommagé : peut-on rouler ?

Non, jamais, dit la notice de la Seat Ibiza : faites-le remplacer immédiatement. Regardez vos pneus de temps en temps, et cherchez un trou, une entaille, une déchirure ou une bosse ({{cite:notice-seat-ibiza|p. 304-305}}).

### Vibrations ou direction qui tire en roulant

Vous pensez qu'une roue est abîmée ? Réduisez tout de suite votre vitesse, puis arrêtez-vous ({{cite:notice-seat-ibiza|p. 304-305}}). La page [voiture qui tremble](/voiture-qui-tremble/) dit quoi regarder ensuite.

### Après un coup de trottoir

Le choc peut abîmer le pneu et la jante, et dérégler le train avant ou arrière. Les notices des Renault Clio 5 et Dacia Sandero 3 demandent de les faire vérifier ({{cite:notice-renault-clio-5|p. 346}} ; {{cite:notice-dacia-sandero-3|p. 307}}).

## Changer deux pneus ou quatre ?

Au moins les deux d'un même essieu, jamais un seul, demande la notice de la Seat Ibiza ({{cite:notice-seat-ibiza|p. 305}}). La loi fixe aussi une limite : 5 mm d'écart au plus entre les rainures principales de deux pneus d'un même essieu ({{cite:arrete-2019-07-18-pneumatiques|article 5}}).

## Pourquoi un pneu s'use-t-il plus vite ?

Les notices donnent quatre raisons ({{cite:notice-peugeot-208|p. 169}} ; {{cite:notice-citroen-c3|p. 115}} ; {{cite:notice-renault-clio-5|p. 346}} ; {{cite:notice-dacia-sandero-3|p. 307}}) :

- il est mal gonflé, et la voiture tient aussi moins bien la route ;
- la voiture est trop chargée ;
- elle fait de longs trajets sur autoroute par forte chaleur ;
- elle roule souvent sur de mauvais chemins.

La première se règle en quelques minutes : la page [pression des pneus](/pression-des-pneus/) dit où lire la bonne pression et comment gonfler.

## Ce que ça coûte

{{pannes}}

## Pneus usés au contrôle technique et sur la route

Au contrôle technique, un témoin atteint impose une contre-visite. Elle se fait dans les deux mois : ce délai sert à changer les pneus, pas à rouler avec ({{cite:arrete-1991-06-18-controle-technique|annexe I, point 5.2.3, et article 7}}).

Sur la route, le pneu doit garder ses dessins sur toute sa surface, sans toile visible ni déchirure profonde sur le flanc. {{montant:amende-pneus}}. La voiture peut aussi être immobilisée ({{cite:code-de-la-route-r314-1|article R314-1}} ; {{cite:code-de-procedure-penale-r49|article R49, 5°}}).

{{loi}}

## Date de fabrication et âge des pneus

Cherchez les lettres DOT sur le flanc. « 2218 » veut dire que le pneu a été fabriqué la semaine 22 de l'année 2018 ({{cite:notice-seat-ibiza|p. 306}}).

Aucun des textes relus ne fixe d'âge limite. La notice de la Seat Ibiza, elle, réserve les pneus de plus de 6 ans aux cas d'urgence, en conduisant avec prudence. Elle demande aussi de ne pas monter de pneus d'occasion dont vous ne connaissez pas le passé.
