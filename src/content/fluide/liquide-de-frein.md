---
# Validé par Houssem le 17/11/2026 à 15 h 05 (heure de Tunis). Étape 11 (vague C), lot C3 : page « liquide de frein » (modèle fluide, format 2). Empreinte posée après la validation.
# - Sources : relevé à l'écran du 17/11/2026 vers 12 h 30 (pdf.js dans Chrome ; travaux/etape-11/textes/releve-sources.md,
#   §12) : Seat Ibiza p. 299 (remplace Seat Leon p. 370, même consigne) ; Peugeot 208 p. 166 ; Citroën C3 p. 113 ;
#   Renault Clio 5 phase 2 p. 336-337 ; Dacia Sandero 3 p. 299. Toyota Yaris : non lue (PDF refusé par le navigateur).
# - Décisions du pilotage (règle 6, 17/11) : ligne de base `frein-rouge` reprise ; DOT 4 dit seulement comme Peugeot,
#   Citroën et Seat le disent ; aucune périodicité chiffrée. Après la revue indépendante du 17/11 (B1) : ligne 1 (sous le
#   mini ou baisse rapide) rattachée au voyant `frein-rouge` (voyant_lie), au niveau de sa ligne de base, avec Seat Ibiza
#   p. 299, sans écart ; ligne 2 nouvelle (baisse au-dessus du mini : Peugeot, Citroën, Renault, Dacia), classée par la
#   grille.
# - Contrôle technique (annexe I, 1.1.10 d et 1.8.1) : lu seulement par lecture automatique [WF], à relire à l'écran ;
#   pas cité sur la page.
# - Requête principale « liquide de frein » : demande de changement n° 37 (travaux/etape-11/lot-c3), proposée.
# - Illustration : `liquide-frein-reservoir`, dessinée pour cette page (travaux/etape-11/generer-illustrations.py).
# Format 3 le 30/12/2026 (demande de changement n° 51, lot 3) : mêmes title et H1 ; réponse directe, situations, texte et prix
#   récrits, jamais validés : à valider par Houssem avec le lot 3. Corrigé : la notice Dacia Sandero 3 (p. 299) demande aussi
#   de contrôler le niveau souvent, et dès que le freinage change ; le tableau disait qu'elle ne donnait pas de fréquence.
id: liquide-de-frein
title: "Liquide de frein : niveau, quel liquide et quand le changer"
h1: "Liquide de frein : niveau bas, quel liquide mettre et quand le remplacer ?"
description: "Niveau de liquide de frein bas : quand s'arrêter, quel liquide mettre (DOT 4 ou autre, selon votre voiture), quand le changer et à quel prix."
libelle_court: Liquide de frein
question_decision: "Puis-je rouler si le niveau de liquide de frein baisse, et quand faut-il le changer ?"
reponse_directe: "Le niveau est sous le repère MIN, ou il baisse vite ? Arrêtez-vous : le circuit de freinage fuit peut-être. Mettez seulement le liquide indiqué dans votre notice, et faites-le changer quand le carnet d'entretien le prévoit."
situations:
  - situation: "Au réservoir, le niveau de liquide de frein est sous le repère mini, ou il a nettement baissé en peu de temps"
    voyant_lie: frein-rouge
    verdict: non, arrêt immédiat
    urgence: immédiate
    action: "Arrêtez-vous dès que vous pouvez le faire sans danger : le circuit de freinage n'est peut-être plus étanche. Faites appel à un spécialiste ou à l'assistance pour un dépannage."
    ecart_marques: "Pour le voyant de freinage, qu'un niveau bas allume, les notices Seat Ibiza, Peugeot 208 et Renault Clio 5 demandent de s'arrêter ; au réservoir, la notice Seat Ibiza demande de faire appel à un spécialiste en mesure de dépanner la voiture."
    ecart_court: "Plus stricts : Seat, Peugeot et Renault pour le voyant (arrêtez-vous). Moins strict : Seat au réservoir (spécialiste pour un dépannage)."
    citations:
      - source: notice-seat-ibiza
        emplacement: "p. 299, « Liquide de freins »"
        extrait: "Si le niveau de liquide de frein diminue sensiblement en peu de temps ou descend en dessous du repère [MIN], il se peut que le système de freinage ne soit plus étanche. Faites appel à un spécialiste en mesure de vous dépanner."
        verdict: non, arrêt dès que possible
        urgence: immédiate
      - source: notice-seat-ibiza
        emplacement: "p. 251, « Système de freinage », Témoins"
        extrait: "S'allume en rouge. Niveau de liquide de frein trop bas […] ou dysfonctionnement du circuit de freinage. Ne continuez pas de rouler !"
        verdict: non, arrêt immédiat
        urgence: immédiate
      - source: notice-peugeot-208
        emplacement: "p. 14, « Freinage » ; renvois (1) et (2) p. 13"
        extrait: "Freinage. Fixe. La baisse du niveau de liquide de frein dans le circuit de freinage est importante. Effectuer (1), puis faire l'appoint avec un liquide conforme aux recommandations du Constructeur. Si le problème persiste, effectuer (2). […] (1) : L'arrêt du véhicule est impératif."
        verdict: non, arrêt immédiat
        urgence: immédiate
      - source: notice-renault-clio-5
        emplacement: "p. 137, « Témoin d'incident sur circuit de freinage »"
        extrait: "S'il s'allume au freinage, accompagné du témoin [STOP] et d'un signal sonore, c'est l'indice d'une baisse de niveau dans les circuits ou d'un incident sur le système de freinage. Arrêtez-vous et faites appel à un Représentant de la marque."
        verdict: non, arrêt immédiat
        urgence: immédiate
  - situation: "Le niveau de liquide de frein baisse, mais reste au-dessus du repère mini"
    verdict: oui avec précautions
    urgence: sous quelques jours
    action: "Vous pouvez rouler. Faites vérifier l'usure des plaquettes de frein dans les jours qui viennent ; si le niveau baisse de façon anormale ou répétée, consultez le réseau de la marque."
    citations:
      - source: notice-peugeot-208
        emplacement: "p. 166, « Liquide de freins »"
        extrait: "Le niveau de ce liquide doit se situer proche du repère \"MAXI\". Sinon, vérifier l'état d'usure des plaquettes de freins."
        verdict: oui avec précautions
        urgence: sous quelques jours
      - source: notice-citroen-c3
        emplacement: "p. 113, « Liquide de freins »"
        extrait: "Le niveau de ce liquide doit se situer proche du repère \"MAXI\". Sinon, vérifier l'état d'usure des plaquettes de freins."
        verdict: oui avec précautions
        urgence: sous quelques jours
      - source: notice-renault-clio-5
        emplacement: "p. 336-337, « Liquide de freins »"
        extrait: "Le niveau baisse normalement en même temps que l'usure des garnitures, mais il ne doit jamais descendre en dessous de la cote d'alerte \"MINI\". […] En cas de baisse anormale ou répétée du niveau, consultez un Représentant de la marque."
        verdict: oui avec précautions
        urgence: sous quelques jours
      - source: notice-dacia-sandero-3
        emplacement: "p. 299, « Liquide de freins »"
        extrait: "Le niveau baisse normalement en même temps que l'usure des garnitures, mais il ne doit jamais descendre en dessous de la cote d'alerte \"MINI\". […] En cas de baisse anormale ou répétée du niveau, consultez un Représentant de la marque."
        verdict: oui avec précautions
        urgence: sous quelques jours
  - voyant: frein-rouge
voyants:
  - frein-rouge
element_unique: tableau
format: 3
format3:
  cas:
    - place: haut
      ligne: 1
      dessin: bocal-bas
      titre: "Le niveau est sous le MIN, ou il a baissé vite"
      consigne: "Ne démarrez pas, ou arrêtez-vous dès que c'est sans danger."
      suite: "Le circuit de freinage fuit peut-être. Appelez un garage ou l'assistance pour vous dépanner."
    - place: haut
      ligne: 3
      titre: "Le voyant de freinage rouge est allumé"
      consigne: "Arrêtez-vous dès que c'est sans danger, et ne repartez pas."
      suite: "Appelez un garage ou l'assistance. Même si vous rajoutez du liquide de frein, la voiture ne doit pas rouler tant que ce voyant reste allumé."
      lien:
        page: voyant-frein
        libelle: Voir pour ma voiture
    - place: haut
      ligne: 2
      dessin: bocal-baisse
      titre: "Il baisse, mais reste au-dessus du MIN"
      consigne: "Vous pouvez rouler. Faites contrôler les plaquettes dans les jours qui viennent."
      suite: "Elles s'usent, et le niveau descend avec elles. S'il continue de baisser, montrez la voiture à un garage de la marque."
  note_prix: "Montants relevés en décembre 2026 chez deux éditeurs au moins, pièce et main-d'œuvre comprises. « Selon la panne » : tout dépend de l'endroit de la fuite, demandez un devis."
  sommaire:
    - vers: Quel liquide de frein pour votre voiture ?
      libelle: Quel liquide mettre
    - vers: Où lire le niveau ?
      libelle: Où lire le niveau
    - vers: "Le niveau baisse : est-ce normal ?"
      libelle: Le niveau baisse
    - vers: Rajouter du liquide de frein
      libelle: En rajouter
    - vers: Quand changer le liquide de frein, et par qui ?
      libelle: Quand le changer
    - vers: Ce que ça coûte
      libelle: Ce que ça coûte
  ensuite:
    liquide-de-refroidissement: "Vérifier le liquide de refroidissement"
    niveau-huile: "Vérifier le niveau d'huile"
illustration:
  fichier: liquide-frein-reservoir
  alt: "Sous le capot, le petit réservoir de liquide de frein posé sur le maître-cylindre, avec son bouchon et ses repères MAX et MIN sur le côté : le niveau se lit à travers la paroi, entre les deux"
  legende: "Le niveau se lit entre les deux repères, sans ouvrir le bouchon. Leur nom change d'une voiture à l'autre : MIN et MAX, ou MINI et MAXI."
normes:
  - "La norme que demande la notice de votre voiture, d'un bidon scellé (Peugeot 208, Citroën C3, Renault Clio 5, Dacia Sandero 3) ; un liquide neuf (Seat Ibiza)"
  - "DOT4 chez Peugeot 208 et Citroën C3"
  - "chez Seat Ibiza, la norme VW 501 14, sinon un liquide conforme à la norme DIN ISO 4925 CLASS 4 ou à la norme américaine FMVSS 116 DOT 4"
  - "chez Renault Clio 5 et Dacia Sandero 3, un liquide agréé par les services techniques de la marque."
comment_verifier: "Contact coupé et voiture à plat, au réservoir : le niveau se situe entre les repères mini et maxi, proche du maxi selon les notices Peugeot 208 et Citroën C3. La notice Renault Clio 5 demande de le contrôler souvent, et dès que le freinage semble différent, même légèrement."
quand_changer:
  texte: "À l'échéance du plan ou du document d'entretien de votre voiture : les notices lues ne donnent aucune durée. Selon les notices Renault Clio 5 et Dacia Sandero 3, toute intervention sur le circuit hydraulique impose aussi de remplacer le liquide, par un spécialiste."
  sources:
    - notice-peugeot-208
    - notice-citroen-c3
    - notice-renault-clio-5
    - notice-dacia-sandero-3
cout_probable:
  base_de_calcul: "La dépense va du remplacement du liquide et des plaquettes (entretien) à la réparation du circuit de freinage, quand il n'est plus étanche : c'est la cause que donne la notice Seat Ibiza pour un niveau qui baisse vite. Les notices Peugeot 208 et Citroën C3 relient un niveau bas à l'usure des plaquettes."
  sources:
    - notice-seat-ibiza
    - notice-peugeot-208
    - notice-citroen-c3
  si_vous_continuez:
    tranche: reparation
    citations:
      - source: notice-seat-ibiza
        emplacement: "p. 299, « Liquide de freins », AVERTISSEMENT"
        extrait: "Si le niveau du liquide de frein est faible, ou si le liquide de frein n'est pas approprié ou ancien, le système de freinage pourrait s'avérer défectueux ou la puissance de freinage pourrait être réduite."
        verdict: non, arrêt dès que possible
        urgence: immédiate
sources:
  - notice-peugeot-208
  - notice-citroen-c3
  - notice-renault-clio-5
  - notice-dacia-sandero-3
  - notice-seat-ibiza
  - notice-toyota-yaris
auteur: houssem-jeddou
date_publication: 2026-11-17
date_modification: 2026-11-21
date_revue: 2026-11-17
prochaine_revue: 2027-11-17
# Encadré de décision (question, réponse directe, lignes, coût probable) validé par Houssem le 17/11/2026 à 15 h 05
# (heure de Tunis), avec les faits du texte (lot C3, travaux/etape-11/lot-c3/paquet-liquide-de-frein.md).
validation: ea121208896ca344481f4d5d9cf8ee9f1617c8bfa023d201f1ec3c3919887b52
causes:
  - cause: "Changer le liquide de frein"
    explication: "Un garage le remplace quand le carnet d'entretien le prévoit."
    pieces:
      - liquide-de-frein
  - cause: "Des plaquettes usées"
    explication: "Le niveau baisse à mesure qu'elles s'usent. Prix pour les deux roues avant, disques compris. Des plaquettes seules coûtent moins cher ; sur une grosse voiture, comptez plus."
    pieces:
      - plaquettes-et-disques
  - cause: "Une fuite du circuit de freinage"
    explication: "Le niveau baisse vite, ou passe sous le MIN. Ne roulez pas."
    pieces:
      - circuit-de-freinage
    prix: selon la panne
---

## Quel liquide de frein pour votre voiture ?

Celui qu'indique sa notice, et pas un autre. DOT 4 est une norme : cherchez la même sur le bidon.

{{tableau}}

| Votre voiture | Le liquide à mettre |
|---|---|
| Peugeot 208 (2e génération) | DOT 4, et rien d'autre |
| Citroën C3 (3e génération) | DOT 4, et rien d'autre |
| Seat Ibiza (5e génération) | Norme VW 501 14. Introuvable ? DIN ISO 4925 CLASS 4, ou FMVSS 116 DOT 4 |
| Renault Clio 5 (phase 2) | Un liquide agréé par le constructeur. La notice ne donne pas la norme : demandez-la à un garage de la marque |
| Dacia Sandero 3 (depuis octobre 2025) | Même réponse que pour la Renault Clio 5 |
| Une autre voiture | La norme écrite dans sa notice, à la rubrique « Liquide de freins » |

Dans tous les cas, prenez un bidon neuf et encore scellé ({{cite:notice-peugeot-208|p. 166}} ; {{cite:notice-citroen-c3|p. 113}} ; {{cite:notice-seat-ibiza|p. 299}} ; {{cite:notice-renault-clio-5|p. 336-337}} ; {{cite:notice-dacia-sandero-3|p. 299}}).

## Où lire le niveau ?

Sous le capot, sur le côté d'un petit réservoir. Pas besoin de l'ouvrir.

{{illustration}}

1. Garez-vous à plat et coupez le contact.
2. Ouvrez le capot et cherchez le réservoir : votre notice montre où il est. Ne touchez pas le moteur, il peut être brûlant. Gardez aussi les mains loin du ventilateur, qui peut démarrer à tout moment ({{cite:notice-renault-clio-5|p. 337}}).
3. Lisez le niveau sur la paroi. Il doit être entre MIN et MAX, et même près du MAX sur une Peugeot 208 ou une Citroën C3 ({{cite:notice-peugeot-208|p. 166}} ; {{cite:notice-citroen-c3|p. 113}}).

Faites ce contrôle souvent, et tout de suite si la voiture freine un peu moins bien, même à peine ({{cite:notice-renault-clio-5|p. 336}} ; {{cite:notice-dacia-sandero-3|p. 299}}). Dans ce cas, par prudence, faites aussi contrôler les freins avant de repartir, même si la notice ne le demande pas.

## Le niveau baisse : est-ce normal ?

Un peu, oui. Les plaquettes s'usent, et le niveau descend avec elles ({{cite:notice-renault-clio-5|p. 336}} ; {{cite:notice-dacia-sandero-3|p. 299}}). C'est pour cela qu'il faut d'abord les faire contrôler ({{cite:notice-peugeot-208|p. 166}} ; {{cite:notice-citroen-c3|p. 113}}).

Trois signes ne sont pas normaux :

- **Il passe sous le MIN.** Ne roulez pas : le circuit fuit peut-être ({{cite:notice-seat-ibiza|p. 299}}).
- **Il descend nettement en peu de temps.** Ne roulez pas non plus, pour la même raison.
- **Il baisse encore et encore.** Montrez la voiture à un garage de la marque ({{cite:notice-renault-clio-5|p. 337}} ; {{cite:notice-dacia-sandero-3|p. 299}}).

Quand il manque trop de liquide, le [voyant de freinage](/voyants/frein/) s'allume en rouge ({{cite:notice-seat-ibiza|p. 251}} ; {{cite:notice-peugeot-208|p. 14}}).

## Rajouter du liquide de frein

Sous le MIN, ou si le niveau baisse vite, en rajouter ne suffit pas : une fuite reste une fuite. Faites-vous dépanner.

Pour un simple complément, entre MIN et MAX :

1. Nettoyez le bouchon avant de l'ouvrir ({{cite:notice-peugeot-208|p. 166}} ; {{cite:notice-citroen-c3|p. 113}}).
2. Versez le liquide indiqué dans votre notice, sans dépasser le MAX.
3. Refermez le réservoir, puis le bidon.

Ce liquide est toxique : gardez-le dans son bidon d'origine, hors de portée des enfants. Il attaque aussi la peinture de la voiture ({{cite:notice-seat-ibiza|p. 299}}).

## Quand changer le liquide de frein, et par qui ?

Quand votre carnet d'entretien le prévoit : les notices lues ne donnent ni durée ni kilométrage, elles y renvoient ({{cite:notice-peugeot-208|p. 166}} ; {{cite:notice-citroen-c3|p. 113}} ; {{cite:notice-renault-clio-5|p. 337}} ; {{cite:notice-dacia-sandero-3|p. 299}}). Vous ne trouvez pas la date ? Un garage de la marque vous la donnera.

Ne laissez pas passer l'échéance. Dans un vieux liquide, des bulles de vapeur peuvent se former quand les freins travaillent beaucoup, et la voiture met nettement plus de distance à s'arrêter ({{cite:notice-seat-ibiza|p. 299}}).

Confiez ce travail à un garage : la notice de la Seat Ibiza le recommande. Sur une Renault Clio 5 ou une Dacia Sandero 3, toute réparation du circuit de freinage oblige aussi à changer le liquide ({{cite:notice-renault-clio-5|p. 337}} ; {{cite:notice-dacia-sandero-3|p. 299}}).

## Ce que ça coûte

{{pannes}}
