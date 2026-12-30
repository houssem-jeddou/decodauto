---
# Validé par Houssem le 17/11/2026 à 15 h 05 (heure de Tunis). Étape 11 (vague C), lot C2 : page mère « huile moteur » (modèle fluide, format 2). Empreinte posée après la validation.
# - Sources : relevé à l'écran du 17/11/2026 vers 11 h 50 (pdf.js dans Chrome ; travaux/etape-11/textes/releve-sources.md,
#   §7) : Seat Ibiza p. 90, 293, 294, 296, 316 ; Peugeot 208 p. 165, 166, 168 ; Citroën C3 p. 112, 113, 114 ; Renault
#   Clio 5 phase 2 p. 122, 330, 333 ; Dacia Sandero 3 p. 99, 294, 296, 297. Recherche de « SAE », « viscosit »,
#   « ACEA », « vidange » dans chaque PDF entier : aucun grade ni viscosité chez Peugeot, Citroën, Renault, Dacia ;
#   « ACEA C3 » chez Seat seulement. Toyota Yaris : message de vidange de la base (p. 300) ; grades et sens d'un grade,
#   p. 330, lus dans le PDF officiel le 17/11 vers 21 h 35 (relevé §18, révision du lot C5).
# - Décisions du pilotage (règle 6, 17/11) : rien sur la signification d'un grade tant que Toyota n'était pas lue (levé
#   par la révision du lot C5, sur la seule notice Toyota) ; rien sur la 85W140 ; « j'ai mis une autre huile » sur la
#   seule notice Seat p. 294, niveaux par la grille.
# - Illustration : `huile-moteur-choisir`, dessinée pour cette page (travaux/etape-11/generer-illustrations.py).
# - Revue indépendante du 17/11 (« à corriger ») : décisions du pilotage B1, I1 à I4, M1 à M6 (paquet du lot C2, §0) ;
#   ligne « baisse anormale » retirée (elle ira sur la page « niveau d'huile », une intention, une page) ; ligne « doute
#   sur l'huile versée » ajoutée ; tableau des viscosités et 85W140 reportés (demande de changement n° 35).
# - Révision du 17/11 (lot C5, décision du pilotage, paquet du lot C5, §7) : réponse directe, section des grades et ligne
#   Toyota du tableau, depuis la notice Toyota p. 330. Validée par Houssem le 17/11/2026 à 22 h 44, mot pour mot :
#   « Je valide tout ! Goo » (ligne de validation du §7) ; empreinte reposée après la validation. Title, H1, description et les quatre
#   lignes de l'encadré inchangés.
# - Lot P1 de l'audit n° 2 (30/11/2026) : notices Fiat Panda p. 204, 500 p. 182, 500L p. 226 et Punto p. 252 ajoutées ;
#   réponse directe changée (Toyota n'est plus la seule notice lue à donner un grade) : encadré à revalider par Houssem
#   (paquet travaux/etape-12/lot-p1-grades-huile/paquet-p1.md) ; lecture d'un bidon et classes ACEA C rassemblées ici.
# Format 3 le 30/12/2026 (demande de changement n° 51, lot 3) : mêmes title et H1 ; réponse directe, situations, texte et prix
#   récrits, jamais validés : à valider par Houssem avec le lot 3.
id: huile-moteur
title: "Huile moteur, vidange : quelle huile mettre et quand vidanger ?"
h1: "Huile moteur : quelle huile mettre dans ma voiture, et quand faire la vidange ?"
description: "Quelle huile moteur mettre (5W30, 5W40…), que lire sur le bidon, quand faire la vidange et à quel prix. Mauvaise huile versée : que faire."
libelle_court: Huile moteur
question_decision: "Quelle huile mettre dans mon moteur, et à quel moment faire la vidange ?"
reponse_directe: "Mettez l'huile que demande la notice ou le carnet d'entretien de votre voiture : le même grade (5W30, 5W40…) et la même norme doivent être sur le bidon. Faites la vidange quand le carnet ou le tableau de bord la réclame."
situations:
  - voyant: entretien-vidange
  - situation: "Vous avez versé une huile moteur différente de celle que demande la notice ou le plan d'entretien"
    verdict: oui avec précautions
    urgence: immédiate
    action: "Selon la notice Seat Ibiza, avec 0,5 litre au plus, vous pouvez rouler ; au-delà, moteur à faible charge, à 80 km/h au plus et sur 300 km environ : ce sont ses limites. Faites changer l'huile dès que possible par un atelier spécialisé. Pour une autre voiture, demandez l'avis du réseau de la marque."
    citations:
      - source: notice-seat-ibiza
        emplacement: "p. 294, « Huile moteur », ATTENTION"
        extrait: "Vous pouvez continuer à circuler avec le véhicule si vous avez versé maximum 0,5 l d'huile moteur. Faites changer l'huile dès que possible par un atelier spécialisé. Dans le cas contraire, il existe un danger de dégâts sur le moteur."
        verdict: oui avec précautions
        urgence: immédiate
      - source: notice-seat-ibiza
        emplacement: "p. 294, « Huile moteur », ATTENTION"
        extrait: "Si vous avez versé plus de 0,5 l d'huile moteur, circulez avec le moteur à faible charge et au maximum dans la fourchette de régime moyen. Ne circulez pas à plus de 80 km/h et ne parcourez pas plus de 300 km (environ). Faites changer l'huile dès que possible par un atelier spécialisé."
        verdict: oui avec précautions
        urgence: immédiate
  - situation: "Vous ne savez pas si l'huile versée convient à votre moteur"
    verdict: non, arrêt immédiat
    urgence: immédiate
    action: "Évitez de démarrer le moteur : faites appel à l'assistance ou au réseau de la marque pour savoir si l'huile convient."
    citations:
      - source: notice-seat-ibiza
        emplacement: "p. 294, « Huile moteur », ATTENTION"
        extrait: "Le risque d'éventuels dégâts sur le véhicule (moteur, système d'échappement) vous incombe. En cas de doute, évitez de démarrer le moteur et faites appel à l'assistance du service technique."
        verdict: non, arrêt immédiat
        urgence: immédiate
  - situation: "Vous avez versé dans le moteur un autre liquide que de l'huile moteur"
    verdict: non, arrêt immédiat
    urgence: immédiate
    action: "Ne démarrez pas le moteur : faites appel à l'assistance ou au réseau de la marque."
    citations:
      - source: notice-seat-ibiza
        emplacement: "p. 294, « Huile moteur », ATTENTION"
        extrait: "Si vous n'avez pas versé de l'huile moteur mais un autre liquide, ne démarrez pas le moteur. Demandez l'assistance du service technique. Risque d'endommagement du moteur !"
        verdict: non, arrêt immédiat
        urgence: immédiate
voyants:
  - entretien-vidange
element_unique: tableau
format: 3
format3:
  cas:
    - place: haut
      ligne: 1
      titre: "La voiture réclame une vidange"
      consigne: "Vous pouvez rouler. Faites la révision ou la vidange dans les jours qui viennent."
      suite: "Le voyant Service est allumé aussi ? Roulez prudemment et allez-y au plus tôt. Après l'entretien, faites remettre l'indicateur à zéro."
      lien:
        page: voyant-huile
        libelle: Voir pour ma voiture
    - place: haut
      ligne: 2
      dessin: bidon
      titre: "J'ai mis une autre huile que celle prévue"
      consigne: "Faites changer l'huile dès que possible par un garage."
      suite: "Sur une Seat Ibiza, vous pouvez rouler si vous en avez versé un demi-litre au plus. Au-delà, ne forcez pas le moteur : 80 km/h au plus, et pas plus de 300 km. Une autre voiture ? Demandez à un garage de la marque avant de rouler."
    - place: haut
      ligne: 3
      dessin: bidon-doute
      titre: "Je ne sais pas si l'huile versée convient"
      consigne: "Ne démarrez pas le moteur. Demandez d'abord si elle convient."
      suite: "Appelez un garage de la marque ou l'assistance, avec ce qui est écrit sur le bidon."
    - place: haut
      ligne: 4
      dessin: goutte
      titre: "J'ai versé autre chose que de l'huile"
      consigne: "Ne démarrez pas le moteur."
      suite: "Il pourrait être abîmé. Appelez l'assistance ou un garage de la marque."
  note_prix: "Montant relevé en décembre 2026 chez deux éditeurs, pièce et main-d'œuvre comprises. « Selon la voiture » : les prix varient trop pour donner un chiffre, demandez un devis."
  sommaire:
    - vers: Quelle huile moteur pour votre voiture ?
      libelle: Quelle huile mettre
    - vers: "5W30, 5W40, 15W40 : que veulent dire ces chiffres ?"
      libelle: "5W30, 5W40 : le sens"
    - vers: Que lire sur le bidon ?
      libelle: Que lire sur le bidon
    - vers: Quand faire la vidange ?
      libelle: Quand faire la vidange
    - vers: Ce que ça coûte
      libelle: Ce que ça coûte
    - vers: Vous vous demandez aussi
      libelle: "Diesel, quantité, additif"
  ensuite:
    niveau-huile: "Vérifier le niveau d'huile, et en rajouter"
    huile-5w30: "Huile 5W30 : pour quelles voitures ?"
    huile-5w40: "Huile 5W40 : pour quelles voitures ?"
    huile-10w40: "Huile 10W40 : pour quelles voitures ?"
    moteur-puretech: "Moteur PureTech : ce qu'il faut surveiller"
illustration:
  fichier: huile-moteur-choisir
  alt: "À gauche, le plan d'entretien de la voiture ; à droite, l'étiquette d'un bidon sans marque, avec la norme mise en avant, puis la classe ACEA et le grade"
  legende: "Comparez le carnet d'entretien et l'étiquette du bidon : la norme doit être la même."
normes:
  - "Celles du plan ou du document d'entretien de votre voiture (Peugeot 208, Citroën C3, Renault Clio 5, Dacia Sandero 3)"
  - "chez Seat Ibiza, une huile conforme aux normes VW"
  - "jamais d'additif dans l'huile moteur (Peugeot 208, Citroën C3, Seat Ibiza)."
comment_verifier: "À la jauge, voiture à plat, après le délai que donne votre notice : le niveau se situe entre les repères mini et maxi. La notice Renault Clio 5 demande de le vérifier périodiquement et avant chaque grand voyage."
quand_changer:
  texte: "À l'échéance du plan ou du document d'entretien, que rappellent l'indicateur d'entretien et le message de vidange. Chez Renault et Dacia, suivant le véhicule, elle s'adapte au style de conduite ; chez Seat, elle tient compte des conditions d'utilisation et du style de conduite, au plus 2 ans. Le filtre à huile se change à chaque vidange, selon les notices Peugeot 208 et Citroën C3."
  sources:
    - notice-peugeot-208
    - notice-citroen-c3
    - notice-renault-clio-5
    - notice-dacia-sandero-3
    - notice-seat-ibiza
cout_probable:
  base_de_calcul: "La dépense va de l'appoint d'huile, que vous faites vous-même, à la vidange avec son filtre à huile (entretien). Elle peut aller jusqu'au moteur, la tranche la plus lourde, si une huile non conforme y reste : la notice Seat Ibiza parle alors d'un danger de dégâts sur le moteur."
  sources:
    - notice-seat-ibiza
    - notice-peugeot-208
  si_vous_continuez:
    tranche: organe
    citations:
      - source: notice-seat-ibiza
        emplacement: "p. 294, « Huile moteur », ATTENTION"
        extrait: "Faites changer l'huile dès que possible par un atelier spécialisé. Dans le cas contraire, il existe un danger de dégâts sur le moteur."
        verdict: oui avec précautions
        urgence: immédiate
sources:
  - notice-peugeot-208
  - notice-citroen-c3
  - notice-renault-clio-5
  - notice-dacia-sandero-3
  - notice-seat-ibiza
  - notice-toyota-yaris
  - notice-fiat-panda
  - notice-fiat-500
  - notice-fiat-500l
  - notice-fiat-punto
  - acea-oil-sequences-2023
auteur: houssem-jeddou
date_publication: 2026-11-17
date_modification: 2026-12-30
date_revue: 2026-11-17
prochaine_revue: 2027-11-17
# Encadré de décision (question, réponse directe, lignes, coût probable) validé par Houssem le 17/11/2026 à 15 h 05
# (heure de Tunis), avec les faits du texte (lot C2, travaux/etape-11/lot-c2/paquet-lot-c2.md) ; réponse directe révisée
# et validée le 17/11/2026 à 22 h 44 (lot C5, travaux/etape-11/lot-c5/paquet-lot-c5.md, §7).
# Encadré revalidé par Houssem le 30/11/2026 à 16 h 10 (lot P1, point V3 du paquet travaux/etape-12/lot-p1-grades-huile/paquet-p1.md).
validation: 0d2bef0db0e27bb1f1e870f9ce155535ee7a6d66665e28d2db0899bea1a790a3
causes:
  - cause: "Rajouter de l'huile"
    explication: "Vous le faites vous-même, avec l'huile que demande votre notice."
    pieces:
      - appoint-huile
    prix: le prix du bidon
  - cause: "Une vidange au garage"
    explication: "Prix d'une vidange simple, filtre à huile compris : une révision complète coûte plus cher."
    pieces:
      - vidange
  - cause: "Un moteur abîmé par la mauvaise huile"
    explication: "C'est le risque si elle reste dans le moteur, dit la notice de la Seat Ibiza."
    pieces:
      - moteur
    prix: selon la voiture
---

## Quelle huile moteur pour votre voiture ?

Aucune huile ne convient à toutes les voitures : la bonne dépend du moteur, et c'est le constructeur qui la choisit. Cherchez-la dans la notice, ou dans le carnet d'entretien (certains disent « plan d'entretien ») ({{cite:notice-peugeot-208|p. 166}} ; {{cite:notice-citroen-c3|p. 113}} ; {{cite:notice-renault-clio-5|p. 333}} ; {{cite:notice-dacia-sandero-3|p. 296}} ; {{cite:notice-seat-ibiza|p. 293}} ; {{cite:notice-toyota-yaris|p. 330}} ; {{cite:notice-fiat-panda|p. 204}} ; {{cite:notice-fiat-punto|p. 252}} ; {{cite:notice-fiat-500|p. 182}} ; {{cite:notice-fiat-500l|p. 226}}).

{{tableau}}

| Votre voiture | L'huile que demande sa notice |
|---|---|
| Peugeot 208 (2e génération) | Celle du carnet d'entretien, selon le moteur : la notice ne donne pas de grade |
| Citroën C3 (3e génération) | Celle que le constructeur recommande pour le moteur : pas de grade non plus |
| Renault Clio 5 (phase 2) et Dacia Sandero 3 (depuis octobre 2025) | Celle du carnet d'entretien |
| Seat Ibiza (5e génération) | Une huile aux normes VW |
| Toyota Yaris essence, non hybride (depuis 2020) | 0W-16 de préférence, ou 5W-30. La 0W-20 dépanne, jusqu'à la vidange suivante |
| Fiat Panda (2e génération) et Fiat Punto (notice de 2011) | 5W-40 en essence, 5W-30 en diesel |
| Fiat 500 (notice de 2017) | 5W-40 en essence, 0W-30 pour le TwinAir et le diesel Euro 6, 5W-30 pour le diesel Euro 5 |
| Fiat 500L (notice de 2018) | 5W-40 en essence, 0W-30 pour le TwinAir et le diesel |

Vous n'avez plus le carnet ? Demandez la référence à un garage de la marque. Sur une Peugeot 208, une huile non recommandée peut faire perdre la garantie si le moteur casse ({{cite:notice-peugeot-208|p. 166}}).

### La bonne huile est introuvable

Sur une Seat Ibiza, la notice permet un dépannage : un demi-litre au plus, une seule fois, avec une huile à l'une de ces normes ({{cite:notice-seat-ibiza|p. 293}}).

- **Essence** : VW 504 00, VW 502 00, VW 508 00, ACEA C3 ou API SN.
- **Diesel** : VW 507 00, VW 505 01, ACEA C3 ou API CK-4.

Un atelier doit ensuite remplacer l'huile. Pour une autre voiture, demandez à un garage de la marque avant de verser quoi que ce soit.

## 5W30, 5W40, 15W40 : que veulent dire ces chiffres ?

C'est le grade de l'huile, autrement dit sa fluidité à froid et à chaud ({{cite:notice-toyota-yaris|p. 330}}).

- **Avant le W, le froid.** Plus le chiffre est petit, plus le moteur démarre facilement par temps froid.
- **Après le W, le chaud.** Plus le chiffre est grand, mieux l'huile convient à la vitesse et aux grosses charges.

Pour les grades courants, une page dit quelles voitures les demandent : [5W30](/huile-moteur/5w30/), [5W40](/huile-moteur/5w40/) et [10W40](/huile-moteur/10w40/). La 15W40, la 20W50, la SAE 30, la 10W50, la 10W60 et la 85W140 ne sont citées par aucune des notices lues ici.

## Que lire sur le bidon ?

Le grade ne suffit pas. La Toyota Yaris essence et la Fiat Panda diesel acceptent toutes deux une 5W-30, mais pas avec la même norme ({{cite:notice-toyota-yaris|p. 330}} ; {{cite:notice-fiat-panda|p. 204}}). Cherchez donc aussi, sur l'étiquette, la norme que demande votre notice.

| Sur le bidon | Ce que ça veut dire |
|---|---|
| SAE 5W-30 | Le grade : à froid, puis à chaud |
| VW 504 00, par exemple | La norme du constructeur : la même doit être dans votre notice |
| ACEA C2, C3 ou C4 | Une huile faite pour les voitures à catalyseur et à filtre à particules |
| API SERVICE et un code, comme SP | Le niveau de qualité, selon l'institut américain du pétrole |
| Resource-Conserving | Une huile qui aide à moins consommer de carburant |
| ILSAC | La certification d'un comité international sur les lubrifiants |

Ces mentions sont expliquées par la notice de la Toyota Yaris et par l'ACEA, l'association des constructeurs européens, dont le texte est en anglais (traduction decodauto) ({{cite:notice-toyota-yaris|p. 330-331}} ; {{cite:acea-oil-sequences-2023|p. 4}} ; {{cite:notice-fiat-panda|p. 204}} ; {{cite:notice-seat-ibiza|p. 293}}).

Attention à « C3 » : sur un bidon, c'est une classe d'huile, pas la Citroën C3. Et une huile de classe C ne convient pas à tous les moteurs, prévient l'ACEA ({{cite:acea-oil-sequences-2023|p. 4}}).

## Quand faire la vidange ?

Quand votre carnet d'entretien le prévoit. Le tableau de bord vous le rappelle, par une clé ou un message.

- **Renault Clio 5, Dacia Sandero 3** : sur certaines versions, la date se rapproche si vous roulez souvent lentement, faites du porte-à-porte, laissez tourner au ralenti ou tirez une remorque ({{cite:notice-renault-clio-5|p. 122}} ; {{cite:notice-dacia-sandero-3|p. 99}}).
- **Seat Ibiza** : avec l'entretien flexible, tous les 2 ans au plus tard, et plus tôt selon votre façon de rouler. Il faut alors une huile longue durée, dite LongLife. Avec l'entretien fixe, la notice prévoit un passage au bout d'un an, ou plus tôt : tous les 5 000 à 15 000 km selon la voiture ({{cite:notice-seat-ibiza|p. 90 et 316}}).
- **Toyota Yaris** : le message « Entretien d'huile requis » demande une vidange et un filtre neuf ({{cite:notice-toyota-yaris|p. 300}}).
- **Peugeot 208, Citroën C3** : le filtre à huile se change à chaque vidange ({{cite:notice-peugeot-208|p. 168}} ; {{cite:notice-citroen-c3|p. 114}}).

Petits trajets, embouteillages, poussière, froid, remorque : la notice de la Seat Ibiza avance alors certains entretiens, et l'huile moteur est sur sa liste. Demandez à votre garage s'il faut la changer plus tôt ({{cite:notice-seat-ibiza|p. 316-317}}).

### Faire la vidange soi-même

La notice de la Seat Ibiza conseille de la confier à un atelier, sauf si vous savez déjà la faire. Dans ce cas :

- laissez d'abord refroidir le moteur : l'huile chaude brûle ({{cite:notice-seat-ibiza|p. 296}} ; {{cite:notice-renault-clio-5|p. 333}} ; {{cite:notice-dacia-sandero-3|p. 297}}) ;
- portez des lunettes de protection ({{cite:notice-seat-ibiza|p. 296}}) ;
- ne gardez pas d'huile usagée sur la peau ({{cite:notice-peugeot-208|p. 165}}).

## Ce que ça coûte

{{pannes}}

## Vous vous demandez aussi

### Diesel ou essence : est-ce la même huile ?

Pas forcément. Sur les Fiat Panda, 500, 500L et Punto, l'essence et le diesel n'ont pas la même, et deux moteurs essence d'un même modèle peuvent en demander deux différentes. Aucune notice lue ne donne une huile pour tous les diesels.

### Combien de litres d'huile faut-il ?

Cela dépend du moteur. Pour les Renault Clio 5 et Dacia Sandero 3, la notice renvoie au carnet d'entretien ou à un garage de la marque ({{cite:notice-renault-clio-5|p. 333}} ; {{cite:notice-dacia-sandero-3|p. 296}}).

### Ma voiture consomme de l'huile : est-ce normal ?

Un peu, oui. La page [niveau d'huile](/huile-moteur/verifier-niveau/) dit à partir de quelle quantité il faut s'inquiéter, et comment en rajouter.

### Faut-il ajouter un additif ?

Non. Les notices des Peugeot 208, Citroën C3 et Seat Ibiza l'interdisent ({{cite:notice-peugeot-208|p. 166}} ; {{cite:notice-citroen-c3|p. 112-113}} ; {{cite:notice-seat-ibiza|p. 294}}). Sur la Seat Ibiza, les dégâts causés par un additif ne sont pas couverts par la garantie.

### Une mauvaise huile peut-elle abîmer le moteur ?

Oui, et le filtre à particules aussi, même si vous la faites changer vite. La notice de la Seat Ibiza laisse ces dégâts à votre charge ({{cite:notice-seat-ibiza|p. 294}}).

### Que faire de l'huile usagée ?

Rapportez-la à un garage, dans le bac prévu pour cela ({{cite:notice-peugeot-208|p. 166}}). Elle est toxique : jamais à l'égout ni dans la terre, et hors de portée des enfants ({{cite:notice-seat-ibiza|p. 296}}).
