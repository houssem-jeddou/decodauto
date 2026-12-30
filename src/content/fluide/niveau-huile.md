---
# Page « niveau d'huile » de la vague C (modèle fluide, format tutoriel, format 2), première page de l'étape 11. Validée par
# Houssem le 17/11/2026 à 11 h 34, mot pour mot sur la ligne du §8 de travaux/etape-11/paquet-exemple-niveau-huile.md
# (version 51b623e) ; empreinte posée et passage de exemples/ à src/content par la pull request du lot C1 (règle de
# passage), qui ouvre la vague C.
# - Sources : travaux/etape-11/textes/releve-sources.md, §3, et relectures à l'écran du 17/11/2026 (pdf.js dans Chrome,
#   vers 10 h 50 et 11 h 10) : Peugeot 208 p. 166, Citroën C3 p. 112-113, Renault Clio 5 phase 2 p. 331-332, Dacia
#   Sandero 3 p. 294-295, Seat Ibiza p. 294-295 (paquet, §3). Toyota Yaris p. 247 non lue (portail inaccessible).
# - Lignes 1 et 2 : celles du dossier PureTech (validées avec la porte 10), plus des citations ajoutées après la revue
#   indépendante du 17/11 : Seat p. 295 à la ligne 1 (écart entre marques) ; Renault p. 331, Dacia p. 295 et Seat
#   p. 295 à la ligne 2 (cinq notices, trois groupes, même niveau). Elles diffèrent donc de celles du dossier.
# - Modèle fluide au format 2 sur main depuis la PR n° 79 (pageFluideF2) ; réponse directe des pages fluides : demande
#   de changement n° 33, acceptée par Houssem le 17/11/2026 à 7 h 39.
# - Revue de la PR n° 79 (M4) puis revue indépendante de l'exemple (17/11, « à corriger », rien de bloquant) : corrections
#   B1 à B10 du pilotage (paquet, §4).
# - Illustration : `niveau-huile-jauge`, dessinée pour cette page (travaux/etape-11/generer-illustrations.py).
# - Révision du 18/11/2026 (étape 12, travaux/etape-12/niveau-huile/paquet-revision.md), validée par Houssem le 20/11/2026
#   à 20 h 47 (« je te donne le go pour valider la page « niveau d’huile » (PR #93 ») ; empreinte posée après la
#   validation : notice Toyota Yaris p. 247-249 lue (PDF officiel transmis par Houssem le 17/11) ;
#   ligne 3 « consommation ou baisse anormale » (Renault p. 330 et 333, Dacia p. 294, Peugeot p. 165 ; Renault p. 330 et
#   Dacia p. 294 : relevé à l'écran du 17/11, travaux/etape-11/textes/releve-sources.md, §11) ; durée de la fiche du
#   tutoriel ; lignes Renault et Dacia du tableau (témoin de pression allumé sur route, p. 137-138 et p. 111) ; corrections
#   de la revue indépendante du 18/11 (paquet, §6).
# - Format 3 le 23/12/2026 (essai de la demande de changement n° 49, travaux/etape-12/demande-changement-49.md) : mêmes title,
#   H1, situations et verdicts ; réponse directe, gestes et texte réécrits, validés par Houssem le 24/12/2026 à 8 h 10 (paquet
#   travaux/etape-12/format-3/paquet-format-3.md).
# - Le 30/12/2026 (lot 2 de la demande n° 51) : consigne des deux voyants d'huile reprise mot pour mot de la page du voyant
#   (FORMAT3-CONSIGNE) ; rien d'autre ne change. Jamais validé : à valider par Houssem avec le lot 2.
id: niveau-huile
title: "Niveau d'huile moteur : le vérifier à la jauge et faire l'appoint"
h1: "Niveau d'huile moteur : comment le vérifier, et que faire s'il est trop bas ou trop haut ?"
description: "Vérifier le niveau d'huile à la jauge, faire l'appoint, réagir à un niveau trop bas, trop haut ou qui baisse : ce que disent les notices de six marques."
libelle_court: Niveau d'huile
question_decision: "Niveau d'huile trop bas, trop haut ou qui baisse, voyant d'huile allumé : puis-je démarrer et rouler ?"
reponse_directe: "Garez-vous à plat, coupez le moteur et attendez de 2 à 30 minutes, ou plus, selon la voiture. Sortez la jauge, essuyez-la, remettez-la à fond, ressortez-la : l'huile doit s'arrêter entre les deux repères. En dessous ou au-dessus, ne démarrez pas."
situations:
  - situation: "À la jauge, le niveau d'huile est sous le repère mini"
    verdict: non, arrêt immédiat
    urgence: immédiate
    action: "Ne démarrez pas le moteur : complétez d'abord le niveau avec une huile conforme au plan d'entretien, par petites quantités, puis revérifiez à la jauge après le temps que donne votre notice."
    ecart_marques: "Les notices Peugeot 208 et Citroën C3 interdisent de démarrer le moteur et demandent de compléter impérativement le niveau ; la notice Seat Ibiza demande d'ajouter de l'huile jusqu'à la zone B, et la notice Toyota Yaris d'ajouter une huile du même type, sans interdire de démarrer."
    ecart_court: "Plus stricts : Peugeot et Citroën (ne pas démarrer, compléter impérativement). Moins stricts : Seat et Toyota (ajouter de l'huile)."
    citations:
      - source: notice-peugeot-208
        emplacement: "p. 166, « Huile moteur », « Vérification avec la jauge manuelle »"
        extrait: "Ne pas démarrer le moteur si le niveau est : […] – Inférieur au repère B : effectuer impérativement un complément d'huile moteur."
        verdict: non, arrêt immédiat
        urgence: immédiate
      - source: notice-citroen-c3
        emplacement: "p. 112-113, « Huile moteur », « Vérification avec la jauge manuelle »"
        extrait: "Ne pas démarrer le moteur, si le niveau est : […] – Inférieur au repère B : effectuer impérativement un complément d'huile moteur."
        verdict: non, arrêt immédiat
        urgence: immédiate
      - source: notice-seat-ibiza
        emplacement: "p. 295, huile moteur, contrôle du niveau à la jauge"
        extrait: "Zone C : ajoutez de l'huile jusqu'à la zone B."
        verdict: oui avec précautions
        urgence: sous quelques jours
      - source: notice-toyota-yaris
        emplacement: "p. 248, 6.3, « Appoint d'huile moteur »"
        extrait: "Si le niveau d'huile est en dessous ou très proche du repère de bas niveau, ajoutez de l'huile moteur du même type que celle qui se trouve déjà dans le moteur."
        verdict: oui avec précautions
        urgence: sous quelques jours
  - situation: "À la jauge, le niveau d'huile est au-dessus du repère maxi"
    verdict: non, arrêt immédiat
    urgence: immédiate
    action: "Ne démarrez pas le moteur : faites appel au réseau de la marque ou à un atelier qualifié."
    ecart_marques: "Les notices Peugeot 208, Citroën C3, Renault Clio 5, Dacia Sandero 3 et Seat Ibiza interdisent de démarrer le moteur ; la notice Toyota Yaris demande de contacter un concessionnaire ou un réparateur qualifié, sans interdire de démarrer."
    ecart_court: "Plus stricts : Peugeot, Citroën, Renault, Dacia et Seat (ne pas démarrer). Moins strict : Toyota (contacter un réparateur)."
    citations:
      - source: notice-peugeot-208
        emplacement: "p. 166, « Huile moteur », « Vérification avec la jauge manuelle »"
        extrait: "Ne pas démarrer le moteur si le niveau est : – Supérieur au repère A : faire appel au réseau PEUGEOT ou à un atelier qualifié."
        verdict: non, arrêt immédiat
        urgence: immédiate
      - source: notice-citroen-c3
        emplacement: "p. 112-113, « Huile moteur », « Vérification avec la jauge manuelle »"
        extrait: "Ne pas démarrer le moteur, si le niveau est : – Supérieur au repère A : faire appel au réseau CITROËN ou à un atelier qualifié."
        verdict: non, arrêt immédiat
        urgence: immédiate
      - source: notice-renault-clio-5
        emplacement: "p. 331, huile moteur, remplissage"
        extrait: "Il ne faut en aucun cas dépasser le niveau maximum de remplissage B : risque d'endommagement du moteur et du système de dépollution. Si le niveau maxi est dépassé, ne démarrez pas votre véhicule et faites appel à un Représentant de la marque."
        verdict: non, arrêt immédiat
        urgence: immédiate
      - source: notice-dacia-sandero-3
        emplacement: "p. 295, huile moteur, remplissage"
        extrait: "Il ne faut en aucun cas dépasser le niveau maximum de remplissage B : risque d'endommagement du moteur et du système de dépollution. Si le niveau MAXI est dépassé, ne démarrez pas votre véhicule et faites appel à un Représentant de la marque."
        verdict: non, arrêt immédiat
        urgence: immédiate
      - source: notice-seat-ibiza
        emplacement: "p. 295, huile moteur, contrôle du niveau à la jauge"
        extrait: "Ne démarrez pas le moteur si le niveau d'huile se trouve au-dessus de la zone A. Risque d'endommagement du moteur et du catalyseur. Informez votre Service Technique."
        verdict: non, arrêt immédiat
        urgence: immédiate
      - source: notice-toyota-yaris
        emplacement: "p. 248, 6.3, « Le niveau d'huile moteur augmente »"
        extrait: "Si le niveau d'huile moteur dépasse le repère de limite supérieure de remplissage, contactez un concessionnaire ou un réparateur Toyota agréé, ou tout autre réparateur qualifié."
        verdict: non, arrêt dès que possible
        urgence: immédiate
  - situation: "Après le rodage, vous ajoutez plus de 0,5 litre d'huile aux 1 000 km, ou le niveau baisse anormalement"
    verdict: oui avec précautions
    urgence: sous quelques jours
    action: "Faites vérifier la voiture par le réseau de la marque ou un atelier qualifié ; d'ici là, vérifiez régulièrement le niveau à la jauge et faites l'appoint si nécessaire (sous le repère mini, ne démarrez pas)."
    citations:
      - source: notice-renault-clio-5
        emplacement: "p. 330, « Niveau huile moteur », « Généralités »"
        extrait: "Toutefois, si après la période de rodage, les apports étaient supérieurs à 0,5 litre pour 1 000 km, consultez un Représentant de la marque."
        verdict: oui avec précautions
        urgence: sous quelques jours
      - source: notice-dacia-sandero-3
        emplacement: "p. 294, « Niveau huile moteur », « Généralités »"
        extrait: "Toutefois, si après la période de rodage, les apports étaient supérieurs à 0,5 litre pour 1 000 km, consultez un Représentant de la marque."
        verdict: oui avec précautions
        urgence: sous quelques jours
      - source: notice-renault-clio-5
        emplacement: "p. 333, huile moteur, « Vidange moteur »"
        extrait: "En cas de baisse anormale ou répétée du niveau, consultez un Représentant de la marque."
        verdict: oui avec précautions
        urgence: sous quelques jours
      - source: notice-peugeot-208
        emplacement: "p. 165, « Niveaux »"
        extrait: "En cas de baisse importante d'un niveau, faire vérifier le circuit correspondant par le réseau PEUGEOT ou par un atelier qualifié."
        verdict: oui avec précautions
        urgence: sous quelques jours
  - voyant: huile-niveau
  - voyant: huile-pression-rouge
voyants:
  - huile-niveau
  - huile-pression-rouge
element_unique: tableau
format: 3
format3:
  cas:
    - place: jauge-bas
      ligne: 1
      titre: "Trop bas : sous le MIN"
      consigne: "Ne démarrez pas. Ajoutez d'abord de l'huile."
      suite: "Versez-en peu à la fois, puis relisez la jauge. Rouler avec trop peu d'huile peut abîmer le moteur. La notice d'une Peugeot 208 ou d'une Citroën C3 interdit de démarrer ; celle d'une Seat Ibiza ou d'une Toyota Yaris demande d'en rajouter."
      lien:
        vers: Rajouter de l'huile moteur
        libelle: Comment en rajouter
    - place: jauge-correct
      titre: "Correct : entre les deux"
      consigne: C'est bon.
      suite: Remettez la jauge jusqu'au fond.
    - place: jauge-haut
      ligne: 2
      titre: "Trop d'huile : au-dessus du MAX"
      consigne: Ne démarrez pas. Appelez un garage.
      suite: Trop d'huile peut abîmer le moteur et le catalyseur.
    - place: voyant
      ligne: 5
      titre: Voyant d'huile rouge
      consigne: "Arrêtez-vous dès que c'est sans danger et coupez le moteur."
      suite: "Vérifiez le niveau. Même s'il est bon, ne repartez pas : appelez un garage ou l'assistance."
    - place: voyant
      ligne: 4
      titre: Voyant d'huile orange
      consigne: "Vérifiez sans attendre le niveau à la jauge, et ajoutez de l'huile s'il en manque."
      suite: "On peut rouler prudemment, sauf si l'huile est sous le MIN. Si l'alerte reste alors que le niveau est bon, faites contrôler la jauge électrique au garage."
    - place: question
      ligne: 3
      titre: "Pourquoi ma voiture consomme de l'huile ? Est-ce grave ?"
      consigne: "Un peu, c'est normal. Mais faites-la voir au-delà d'un demi-litre aux 1 000 km, ou si le niveau baisse sans arrêt."
      suite: "C'est la limite donnée pour les Renault Clio 5 et Dacia Sandero 3, une fois le rodage passé. Un moteur neuf, une remorque ou beaucoup de bouchons en font consommer davantage, dit la notice de la Toyota Yaris. En attendant le garage, contrôlez le niveau souvent et complétez-le ; sous le MIN, ne démarrez pas."
  gestes:
    titre: Vérifier le niveau en quatre gestes
    materiel: "Il vous faut un chiffon propre qui ne peluche pas. Pour un appoint, un entonnoir et l'huile que demande votre voiture."
    liste:
      - titre: Garez-vous à plat, coupez le moteur, attendez
        texte: "Le temps d'attente dépend de la voiture. La vôtre n'est pas dans la liste ? Suivez votre notice."
        attente:
          - duree: 30 minutes
            renvois:
              - source: notice-peugeot-208
                page: p. 166
              - source: notice-citroen-c3
                page: p. 112-113
          - duree: un arrêt prolongé
            renvois:
              - source: notice-renault-clio-5
                page: p. 331
              - source: notice-dacia-sandero-3
                page: p. 294
          - duree: moteur chaud, 2 min
            renvois:
              - source: notice-seat-ibiza
                page: p. 295
          - duree: moteur chaud, 5 min
            renvois:
              - source: notice-toyota-yaris
                page: p. 247
      - titre: Sortez la jauge et essuyez-la
        texte: "Attention : sous le capot, certaines pièces sont brûlantes, et le ventilateur peut démarrer même contact coupé. Vous ne trouvez pas la jauge ? Votre notice montre son emplacement, sur le schéma du moteur."
      - titre: Remettez-la jusqu'au fond, puis ressortez-la
        texte: C'est cette deuxième lecture qui compte.
      - titre: Regardez où l'huile s'arrête
        texte: "Entre MIN et MAX, c'est bon. Sinon, voyez juste en dessous."
  lecture:
    titre: Quel est le bon niveau d'huile moteur ?
  sommaire:
    - vers: Rajouter de l'huile moteur
      libelle: Rajouter de l'huile
    - vers: Le voyant d'huile s'est allumé ?
      libelle: Le voyant est allumé
    - vers: Vous vous demandez aussi
      libelle: À chaud ou à froid, tous les combien
  ensuite:
    moteur-puretech: "Moteur PureTech : ce qu'il faut surveiller"
    bruit-moteur: Le moteur fait un drôle de bruit
    liquide-de-refroidissement: Vérifier le liquide de refroidissement
    liquide-de-frein: Vérifier le liquide de frein
  renvois:
    - source: notice-toyota-yaris
      page: p. 247
    - source: notice-citroen-c3
      page: p. 112
illustration:
  fichier: niveau-huile-jauge
  alt: "Sous le capot, le bouchon de remplissage et la poignée de la jauge ; à droite, la jauge sortie, le niveau d'huile lu entre les repères MAXI et MINI"
  legende: "Où regarder : la jauge, à lire entre les repères MAXI et MINI, et le bouchon de remplissage, où l'on verse l'huile. Leur emplacement figure sur le schéma du compartiment moteur de votre notice."
tutoriel:
  outils:
    - "la jauge manuelle ou l'indicateur de niveau du combiné (jauge électrique)"
    - "un chiffon propre et non pelucheux"
    - "un entonnoir"
    - "une huile conforme au plan d'entretien (pour un appoint)"
  duree: "selon la notice : moteur chaud, 2 à 5 minutes d'attente avant la mesure (Seat Ibiza, Toyota Yaris) ; moteur arrêté depuis 30 minutes (Peugeot 208, Citroën C3) ou après un arrêt prolongé (Renault Clio 5, Dacia Sandero 3) ; après un appoint, de quelques minutes à 20 minutes avant de revérifier"
  difficulte: facile
  quand_ne_pas_le_faire_soi_meme: "Niveau au-dessus du repère maxi : faites appel au réseau de la marque ou à un atelier qualifié (notices Peugeot 208, Citroën C3, Renault Clio 5 et Dacia Sandero 3 ; Seat Ibiza : informez votre service technique ; Toyota Yaris : contactez un réparateur qualifié). Baisse anormale ou répétée du niveau : consultez le réseau de la marque (notice Renault Clio 5) ou faites vérifier le circuit (notice Peugeot 208)."
normes:
  - "Selon le plan d'entretien de votre voiture"
  - "jamais d'additif dans l'huile moteur (notices Peugeot 208 et Citroën C3)."
comment_verifier: "Voiture à plat, à la jauge : le niveau se situe entre les repères mini et maxi. Moteur arrêté depuis 30 minutes (Peugeot 208, Citroën C3), après un arrêt prolongé (Renault Clio 5, Dacia Sandero 3), ou à température et coupé depuis environ 2 minutes (Seat Ibiza) ou 5 minutes (Toyota Yaris)."
quand_changer:
  texte: "La vidange se fait à l'échéance du plan d'entretien, que rappellent le voyant clé ou un message de révision ou de vidange. Entre deux vidanges, les notices Peugeot 208 et Citroën C3 préconisent un contrôle du niveau, avec appoint si nécessaire, tous les 5 000 km ; la notice Seat Ibiza, un contrôle de préférence après chaque plein et avant les longs trajets."
  sources:
    - notice-peugeot-208
    - notice-citroen-c3
    - notice-seat-ibiza
    - notice-renault-clio-5
    - notice-dacia-sandero-3
    - notice-toyota-yaris
cout_probable:
  pieces:
    - appoint-huile
    - capteur-ou-sonde
    - moteur
  base_de_calcul: "La dépense va de l'appoint d'huile, que vous faites vous-même, à la tranche du moteur, la plus lourde, quand le voyant de pression d'huile s'allume alors que le niveau est correct : aucune notice lue ne nomme alors la pièce en cause. Un capteur de niveau défaillant se répare au garage (notice Seat Ibiza). Le risque si l'on continue vient de la notice Peugeot 208 : un manque d'huile qu'on ne complète pas peut détériorer le moteur."
  sources:
    - notice-peugeot-208
    - notice-seat-ibiza
  si_vous_continuez:
    tranche: organe
    citations:
      - voyant: huile-niveau
        source: notice-peugeot-208
        emplacement: "p. 20, « Indicateur de niveau d'huile moteur », Manque d'huile"
sources:
  - notice-peugeot-208
  - notice-citroen-c3
  - notice-seat-ibiza
  - notice-renault-clio-5
  - notice-dacia-sandero-3
  - notice-toyota-yaris
auteur: houssem-jeddou
date_publication: 2026-11-17
date_modification: 2026-12-30
date_revue: 2026-11-20
prochaine_revue: 2027-11-20
# Encadré revalidé par Houssem le 24/12/2026 à 8 h 10 (paquet travaux/etape-12/format-3/paquet-format-3.md, §4).
validation: 3d360f905d0ba73266c118e295959f8a934478443dec38f06823d761582e51c1
---

## Rajouter de l'huile moteur

1. Prenez l'huile que demande le plan d'entretien de votre voiture. [Laquelle est-ce ?](/huile-moteur/) Pas d'additif, précisent les notices des Peugeot 208 et Citroën C3 ({{cite:notice-peugeot-208|p. 166}} ; {{cite:notice-citroen-c3|p. 112-113}}).
2. Moteur coupé, versez par le bouchon de remplissage, avec un entonnoir : sur une pièce chaude, l'huile peut prendre feu ({{cite:notice-renault-clio-5|p. 331-332}} ; {{cite:notice-dacia-sandero-3|p. 294-295}}). Le bouchon est sur le même schéma que la jauge, dans votre notice. Sur une Renault Clio 5 ou une Dacia Sandero 3, attendez que le moteur soit froid.
3. Versez peu à la fois, un demi-litre au plus ({{cite:notice-seat-ibiza|p. 295}}).
4. Attendez avant de relire la jauge : quelques minutes sur une Peugeot 208, 2 sur une Seat Ibiza, 20 sur une Renault Clio 5 ou une Dacia Sandero 3.
5. Ne dépassez jamais le MAX.

Un appoint ne coûte que le prix de l'huile. Un moteur abîmé par le manque d'huile, c'est la réparation la plus lourde.

## Le voyant d'huile s'est allumé ?

{{voyants}}

**Renault Clio 5 ou Dacia Sandero 3.** Arrêtez-vous et coupez le moteur, même si le voyant rouge ne s'allume qu'en virage ou au freinage : le niveau est trop bas, ajoutez de l'huile. S'il tarde à s'éteindre, ou reste allumé quand vous accélérez, ne repartez pas et appelez un représentant de la marque ({{cite:notice-renault-clio-5|p. 386}} ; {{cite:notice-dacia-sandero-3|p. 348-349}}).

**Seat Ibiza.** Le voyant jaune qui clignote signale un capteur de niveau en panne. Faites-le réviser dans un atelier spécialisé et, d'ici là, contrôlez le niveau à chaque passage à la pompe ({{cite:notice-seat-ibiza|p. 294}}).

[Tout sur le voyant d'huile](/voyants/huile/)

## Vous vous demandez aussi

### Niveau d'huile à chaud ou à froid ?

Cela dépend de la voiture. Sur une Seat Ibiza ou une Toyota Yaris, moteur chaud, 2 à 5 minutes après l'arrêt. Sur une Peugeot 208 ou une Citroën C3, attendez 30 minutes ; sur une Renault Clio 5 ou une Dacia Sandero 3, un arrêt prolongé.

### Tous les combien vérifier le niveau d'huile ?

Tous les 5 000 km sur une Peugeot 208 ou une Citroën C3. Après chaque plein et avant un long trajet sur une Seat Ibiza.

### Ma voiture a une jauge électrique

Le niveau s'affiche au tableau de bord quand vous mettez le contact. Sur une Peugeot 208 ou une Citroën C3, il n'est juste que voiture à plat, moteur arrêté depuis plus de 30 minutes, même après un appoint. Si elle signale un manque, confirmez-le à la jauge manuelle ({{cite:notice-peugeot-208|p. 20 et 166}} ; {{cite:notice-citroen-c3|p. 16 et 113}}).

{{cas:3}}

### Le niveau d'huile monte tout seul ?

Sur une Toyota Yaris, cela arrive quand le moteur ne chauffe pas assez : trajets courts, basse vitesse ou temps froid. Du carburant ou de l'humidité se mêle alors à l'huile ; mesurez moteur chaud ({{cite:notice-toyota-yaris|p. 248-249}}). Au-dessus du MAX, ne démarrez pas.
