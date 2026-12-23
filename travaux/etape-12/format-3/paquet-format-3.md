# Paquet du format 3 : accueil, voyant moteur, niveau d'huile (brouillon, jamais validé)

Préparé par Claude le 23/12/2026, étape 12, branche `etape-12/demande-49-essai`. Application de la demande de changement n° 49,
acceptée par Houssem le 23/12/2026 à 15 h 49 (heure de Tunis) pour ces trois pages, avec la photo du voyant.
**À valider par Houssem**, avec les captures, avant toute fusion. Rien n'est fusionné ni publié. Tant qu'il n'a pas validé, cinq
empreintes (R4-EMPREINTE) et celle de la charte (CHARTE-EMPREINTE) restent en échec : c'est leur rôle.

Pourquoi, ce qui change et ce qui ne change pas : `travaux/etape-12/demande-changement-49.md`. Règles du format : `docs/08`,
`docs/10` (§4, « Au format 3 »), `docs/11` (partie 7), `CONTROLES.md` (« Format 3 des pages »).

## 1. Voyant moteur : les trois situations

Les verdicts et les urgences de la base ne changent pas. La page affiche la consigne, plus la suite selon la voiture.

| Situation | Niveau de la base (inchangé) | Consigne affichée en grand | Suite affichée |
|---|---|---|---|
| Voyant orange fixe | Non, arrêtez-vous immédiatement · tout de suite | Arrêtez-vous dès que c'est sans danger. La suite dépend de votre voiture. | Une Peugeot 208, Citroën C3, Renault Clio 5, Dacia Sandero 3 ou Seat Ibiza peut ensuite aller au garage, sans attendre. Avec une Toyota Yaris, appelez un réparateur. |
| Voyant orange qui clignote | Non, arrêtez-vous immédiatement · tout de suite | Levez le pied et arrêtez-vous dès que c'est sans danger. | Le catalyseur peut être détruit. Une Renault Clio 5, Dacia Sandero 3 ou Seat Ibiza peut ensuite rejoindre un garage, sans forcer. Avec une autre voiture, appelez un garage. |
| Voyant rouge, ou STOP affiché | Non, arrêtez-vous immédiatement · tout de suite | Arrêtez-vous dès que c'est sans danger, coupez le moteur, ne redémarrez pas. | Appelez un garage ou l'assistance. Même consigne avec « Risque casse moteur ». |

## 2. Voyant moteur : la consigne de chaque voiture

À gauche, ce que la page affiche quand le lecteur touche sa voiture ; à droite, la notice, mot pour mot, telle qu'elle est citée
dans la base (`data/voyants.json`).

| Voiture | État | Ce que la page affiche | Extrait de la notice, mot pour mot | Où |
|---|---|---|---|---|
| Peugeot 208 | Fixe | Allez rapidement dans le réseau Peugeot ou un atelier qualifié. | « Fixe. Le système d'antipollution est défaillant. Le témoin doit s'éteindre au démarrage du moteur. Effectuer (3) rapidement. Fixes. Une défaillance mineure du moteur est détectée. Effectuer (3). […] (3) : Se rendre dans le réseau PEUGEOT ou dans un atelier qualifié. » | p. 15, « Système d'autodiagnostic moteur » ; renvoi (3) p. 13 |
| Peugeot 208 | Clignote | Faites appel au réseau Peugeot ou à un atelier qualifié : le catalyseur risque d'être détruit. La notice ne dit pas de s'arrêter ; par prudence, faites-le dès que c'est sans danger. | « Clignotant. Le système du contrôle moteur est défaillant. Risque de destruction du catalyseur. Effectuer impérativement (2). […] (2) : Faire appel au réseau PEUGEOT ou à un atelier qualifié. » | p. 15, « Système d'autodiagnostic moteur » ; renvoi (2) p. 13 |
| Peugeot 208 | Rouge | Arrêt impératif. Garez-vous en sécurité, coupez le contact et appelez le réseau Peugeot ou un atelier. | « Système d'autodiagnostic moteur (Essence ou Diesel) Fixes. Une défaillance majeure du moteur est détectée. Effectuer (1), puis (2). […] (1) : L'arrêt du véhicule est impératif. Stationner dans les meilleures conditions de sécurité et couper le contact. (2) : Faire appel au réseau PEUGEOT ou à un atelier qualifié. » | p. 13, « Témoins de couleur rouge », Système d'autodiagnostic moteur ; renvois (1) et (2) p. 13 |
| Citroën C3 | Fixe | Allez rapidement dans le réseau Citroën ou un atelier qualifié. | « Fixe. Le système d'antipollution est défaillant. Le témoin doit s'éteindre au démarrage du moteur. Effectuer (3) rapidement. […] Fixes. Une défaillance mineure du moteur est détectée. Effectuer (3). […] (3) : Se rendre dans le réseau CITROËN ou dans un atelier qualifié. » | p. 11, « Témoins de couleur orange », Système d'autodiagnostic moteur ; renvoi (3) p. 9 |
| Citroën C3 | Clignote | Faites appel au réseau Citroën ou à un atelier qualifié : le catalyseur risque d'être détruit. La notice ne dit pas de s'arrêter ; par prudence, faites-le dès que c'est sans danger. | « Clignotant. Le système du contrôle moteur est défaillant. Risque de destruction du catalyseur. Effectuer impérativement (2). […] (2) : Faire appel au réseau CITROËN ou à un atelier qualifié. » | p. 11, « Témoins de couleur orange », Système d'autodiagnostic moteur ; renvoi (2) p. 9 |
| Citroën C3 | Rouge | Arrêt impératif. Garez-vous en sécurité, coupez le contact et appelez le réseau Citroën ou un atelier. | « Système d'autodiagnostic moteur (Essence ou Diesel) Fixes. Une défaillance majeure du moteur est détectée. Effectuer (1), puis (2). […] (1) : L'arrêt du véhicule est impératif. Stationner dans les meilleures conditions de sécurité et couper le contact. (2) : Faire appel au réseau CITROËN ou à un atelier qualifié. » | p. 10, « Témoins de couleur rouge », Système d'autodiagnostic moteur ; renvois (1) et (2) p. 9 |
| Renault Clio 5 | Fixe | Consultez au plus tôt un représentant de la marque. | « S'il s'allume de façon continue, consultez au plus tôt un Représentant de la marque » | p. 139, « Témoin de contrôle du système antipollution » (repris p. 199) |
| Renault Clio 5 | Clignote | Réduisez le régime jusqu'à ce qu'il cesse de clignoter, puis consultez au plus tôt un représentant de la marque. | « s'il clignote, réduisez le régime moteur jusqu'à disparition du clignotement. Consultez au plus tôt un Représentant de la marque » | p. 139, « Témoin de contrôle du système antipollution » (repris p. 199) |
| Renault Clio 5 | STOP | Arrêtez-vous dès que c'est sans danger, coupez le moteur, ne redémarrez pas et appelez un représentant de la marque. Même chose avec le message « Risque casse moteur ». | « Ils apparaissent avec le témoin et vous imposent pour votre sécurité, un arrêt impératif et immédiat compatible avec les conditions de circulation. Arrêtez votre moteur et ne le redémarrez pas. Faites appel à un Représentant de la marque. […] « Risque casse moteur » Indique une défaillance de l'injection, une surchauffe du moteur du véhicule ou un problème grave au niveau du moteur. » | p. 125, « Messages d'alerte » (et p. 187 et 189) |
| Dacia Sandero 3 | Fixe | Consultez au plus tôt un représentant de la marque. | « S'il s'allume de façon continue, consultez au plus tôt un Représentant de la marque » | p. 113, « Témoin de contrôle du système antipollution » |
| Dacia Sandero 3 | Clignote | Réduisez le régime jusqu'à ce qu'il cesse de clignoter, puis consultez au plus tôt un représentant de la marque. | « s'il clignote, réduisez le régime moteur jusqu'à disparition du clignotement. Consultez au plus tôt un Représentant de la marque » | p. 113, « Témoin de contrôle du système antipollution » |
| Dacia Sandero 3 | STOP | Arrêtez-vous dès que c'est sans danger, coupez le moteur, ne redémarrez pas et appelez un représentant de la marque. Même chose avec le message « Risque casse moteur ». | « Ils apparaissent avec le témoin et vous imposent pour votre sécurité, un arrêt impératif et immédiat compatible avec les conditions de circulation. Arrêtez votre moteur et ne le redémarrez pas. Faites appel à un Représentant de la marque. […] « Risque casse moteur » Indique une défaillance de l'injection, une surchauffe du moteur du véhicule ou un problème grave au niveau du moteur. » | p. 102, « Messages d'alerte » (et p. 161) |
| Seat Ibiza | Fixe | Levez le pied et roulez prudemment jusqu'à l'atelier spécialisé le plus proche. | « Témoin allumé. Dysfonctionnement du système de contrôle des gaz d'échappement. Levez le pied de l'accélérateur et roulez prudemment jusqu'à l'atelier spécialisé le plus proche pour y faire contrôler le moteur. » | p. 288, « Gestion du moteur et système d'épuration des gaz d'échappement », Témoins |
| Seat Ibiza | Clignote | Le catalyseur peut être endommagé : levez le pied et roulez prudemment jusqu'à l'atelier spécialisé le plus proche. | « Clignote. Dysfonctionnement de combustion susceptible d'endommager le catalyseur. Levez le pied de l'accélérateur et roulez prudemment jusqu'à l'atelier spécialisé le plus proche pour y faire contrôler le moteur. » | p. 288, « Gestion du moteur et système d'épuration des gaz d'échappement », Témoins |
| Seat Ibiza | Rouge | *(phrase fixe : ce cas n'est pas décrit dans les pages relevées ; consigne la plus prudente)* | — | — |
| Toyota Yaris | Fixe | Arrêtez-vous immédiatement dans un endroit sûr et contactez un réparateur Toyota ou un autre réparateur qualifié. | « Indique un dysfonctionnement dans : Le système électronique de commande du moteur ; Le système électronique de commande de papillon ; ou Le système électronique de commande de Multidrive (si le véhicule en est équipé). Arrêtez immédiatement le véhicule dans un endroit sûr et contactez un concessionnaire ou un réparateur Toyota agréé, ou tout autre réparateur qualifié. » | p. 293, 7.2.4 « Si un voyant s'allume », Voyant de dysfonctionnement |
| Toyota Yaris | Clignote | Arrêtez-vous immédiatement dans un endroit sûr et contactez un réparateur Toyota ou un autre réparateur qualifié. | « Si un voyant quelconque s'allume ou clignote, gardez votre calme et effectuez les opérations suivantes. […] Voyant de dysfonctionnement […] Arrêtez immédiatement le véhicule dans un endroit sûr et contactez un concessionnaire ou un réparateur Toyota agréé, ou tout autre réparateur qualifié. » | p. 292-293, 7.2.4 « Si un voyant s'allume », Voyant de dysfonctionnement |
| Toyota Yaris | Rouge | *(phrase fixe : ce cas n'est pas décrit dans les pages relevées ; consigne la plus prudente)* | — | — |

« Une autre voiture » : « Sa notice n'est pas encore relevée ici. Prenez la consigne la plus prudente : arrêtez-vous dès que c'est
sans danger, que le voyant soit fixe ou qu'il clignote. Puis ouvrez votre notice à la page des voyants : elle seule dit si vous
pouvez rejoindre un garage. Pas de notice sous la main ? Appelez un garage ou l'assistance avant de repartir. »

**Description pour Google**, sous le title inchangé : « Voyant moteur allumé : arrêtez-vous dès que c'est sans danger. La suite pour
une 208, C3, Clio 5, Sandero 3, Ibiza ou Yaris, les pannes et leur prix. » (avant : « Voyant moteur orange, fixe ou clignotant, ou
rouge : la notice la plus prudente demande de vous arrêter immédiatement, dès que c'est sans danger. »)

**Nouveau dans la base** : les trois lignes de la Citroën C3 (édition 01-20, p. 9 à 11), au même niveau que la Peugeot 208. Elles
étaient absentes de la base ; la notice était déjà au registre. Aucun verdict retenu ne change.

## 3. Voyant moteur : les pannes et leur prix

| Panne | Prix affiché | D'où il vient (relevé du 23/12/2026) |
|---|---|---|
| Lire le code au garage | moins de 100 € | [idGarages](https://www.idgarages.com/fr-fr/prestations/diagnostic-electronique) : 39 € en moyenne, de 25 à 80 €. [Leocare](https://memo.leocare.eu/fr/diagnostic-auto-sinistre/) : à partir de 25 € |
| Catalyseur | de 300 à 1 000 € | [idGarages](https://www.idgarages.com/fr-fr/prestations/catalyseur) : 300 à 1 000 €. [Mister-Auto](https://www.mister-auto.com/blog/do-it-yourself/combien-coute-le-changement-dun-catalyseur-de-voiture/), page du 25/08/2025 : 250 à 700 €. [mecazen](https://mecazen.fr/reparation-mecanique/remplacement-du-catalyseur) monte à 1 500 € : d'où « sur certaines voitures, c'est plus cher » |
| Sonde lambda, ou son câblage | selon la voiture | Les prix publiés ne concordent pas (50 à 200 € la pièce seule ; 150 à 400 € posée) : aucun chiffre |
| Vanne EGR encrassée ou bloquée | selon la voiture | Les prix publiés ne concordent pas (environ 200 €, 219 €, 309 €, 300 à 800 €) : aucun chiffre |
| Réservoir complètement vide | le plein | – |
| Injection, surchauffe ou moteur abîmé | selon la panne | – |

Ces prix viennent de sites commerciaux. Ils entrent au registre comme « relevé de prix », servent à un prix et à rien d'autre, et
seulement sur cette page. Revue prévue sous un an.

## 4. Niveau d'huile

**Réponse directe**, juste sous la signature : « Garez-vous à plat, coupez le moteur et attendez de 2 à 30 minutes, ou plus, selon la
voiture. Sortez la jauge, essuyez-la, remettez-la à fond, ressortez-la : l'huile doit s'arrêter entre les deux repères. En dessous
ou au-dessus, ne démarrez pas. »

| Situation | Niveau (inchangé) | Consigne affichée en grand | Suite affichée |
|---|---|---|---|
| Trop bas : sous le MIN | Non, arrêtez-vous immédiatement · tout de suite | Ne démarrez pas. Ajoutez d'abord de l'huile. | Rouler avec trop peu d'huile peut abîmer le moteur. La notice d'une Peugeot 208 ou d'une Citroën C3 interdit de démarrer ; celle d'une Seat Ibiza ou d'une Toyota Yaris demande d'en rajouter. |
| Trop d'huile : au-dessus du MAX | Non, arrêtez-vous immédiatement · tout de suite | Ne démarrez pas. Appelez un garage. | Trop d'huile peut abîmer le moteur et le catalyseur. |
| Voyant d'huile rouge (ligne de la base) | Non, arrêtez-vous immédiatement · tout de suite | Arrêtez-vous dès que c'est sans danger, coupez le moteur. | Vérifiez le niveau. Même s'il est bon, ne repartez pas : appelez un garage ou l'assistance. |
| Voyant d'huile orange (ligne de la base) | Oui, avec précautions · tout de suite | Vérifiez le niveau sans attendre, puis faites l'appoint. | On peut rouler prudemment, sauf si l'huile est sous le MIN. Si l'alerte reste alors que le niveau est bon, ou si le voyant clignote sur une Seat Ibiza, faites contrôler la jauge électrique au garage. |
| Ma voiture consomme de l'huile | Oui, avec précautions · dans les jours qui viennent | Un peu, c'est normal. Mais faites-la voir au-delà d'un demi-litre aux 1 000 km, ou si le niveau baisse sans arrêt. | C'est la limite donnée pour les Renault Clio 5 et Dacia Sandero 3, une fois le rodage passé. Un moteur neuf, une remorque ou beaucoup de bouchons en font consommer davantage, dit la notice de la Toyota Yaris. En attendant, contrôlez le niveau souvent. |

**Temps d'attente affiché** : Peugeot 208 et Citroën C3, 30 minutes (p. 166 ; p. 112-113). Renault Clio 5 et Dacia Sandero 3, un arrêt
prolongé (p. 331 ; p. 294). Seat Ibiza, moteur chaud, 2 min (p. 295). Toyota Yaris, moteur chaud, 5 min (p. 247).

Citations inchangées : celles que Houssem a validées le 20/11/2026 (`travaux/etape-12/niveau-huile/paquet-revision.md`).

## 5. Textes communs et accueil

**Signature**, sous le titre et avant toute consigne :
- pages de l'essai : « Texte rédigé par une IA, sous la responsabilité de Houssem Jeddou, qui vérifie les consignes de conduite dans
  les notices. Mis à jour le 23/12/2026. Comment ? » ;
- accueil : la même, « dans les notices des constructeurs », sans date.

**Pied de page** : « Textes rédigés par une IA, sous la responsabilité de Houssem Jeddou. decodauto ne vend ni pièces, ni diagnostic,
ni rendez-vous. Aucun cookie. »

**Phrases fixes des consignes par voiture** : « Autre modèle ? Votre notice fait foi. » et « Ce cas n'est pas décrit dans les pages
relevées. Arrêtez-vous dès que c'est sans danger et appelez l'assistance. »

**Section « Méthode » de la page « À propos »**, deux phrases réécrites :
- « Les verdicts sont formulés avec les mêmes mots, ou traduits en une consigne qui n'est jamais moins prudente : » ;
- « Pour un ordre de grandeur, des prix publiés par des sites de réparation ou de vente de pièces peuvent être relevés. Ils servent à
  cela et à rien d'autre : ni panne ni consigne n'en est tirée, et aucun prix n'est donné comme celui d'un garage en particulier.
  Pour un prix précis, demandez un devis. » (avant : « Le tarif d'un garage ou d'une enseigne n'est jamais cité : pour un prix précis,
  demandez un devis. »)

**Accueil** :
- « Un voyant rouge » : « Arrêtez-vous dès que c'est sans danger, puis touchez le vôtre pour savoir quoi faire. » ;
- « Un voyant orange » : « Ça dépend duquel. Touchez le vôtre pour savoir si vous pouvez rouler. » ;
- « Vous montez au ski ? » : « Du 1er novembre au 31 mars, dans les communes signalées par ce panneau, il faut quatre pneus hiver, ou
  des chaînes ou chaussettes à neige dans le coffre. » ;
- « Qui écrit, qui vérifie » : « decodauto est édité par Houssem Jeddou. Il n'est pas mécanicien : il construit et vérifie des
  logiciels. Une IA rédige les textes à partir des notices des constructeurs et des textes officiels. Il contrôle chaque consigne de
  conduite sur sa source avant de la publier. Le site ne vend rien : ni pièces, ni diagnostic, ni rendez-vous. »

## 6. La photo du voyant

@@PHOTO@@

## 7. Ce que l'essai change ailleurs

- **Dix pages gagnent la Citroën C3** dans la ligne « D'après … notices » et dans « Sources », parce qu'elles reprennent le voyant
  moteur : codes P0087, P0299 et P0420, nettoyage du filtre à particules, perte de puissance, voiture qui broute, voyants AdBlue,
  filtre à particules et préchauffage, et la page de tous les voyants. Leurs verdicts, leurs consignes et leur date ne bougent pas.
- **« À propos »** : les deux phrases de la méthode (§5) et sa date.
- **Rien d'autre** : les autres pages construites sont identiques à celles d'avant, octet par octet.

## 8. Captures et mesures

@@MESURES@@

## 9. Contrôles

@@CONTROLES@@

## 10. Revue indépendante

@@REVUE@@

## 11. Points ouverts

@@OUVERTS@@

## 12. Validation

Une seule réponse suffit : elle vaut pour les encadrés des deux pages, les trois lignes `moteur-*` de la base (Citroën C3 ajoutée),
les textes communs et ceux de l'accueil, les deux fourchettes de prix et la photo. Les empreintes sont copiées après cette
réponse, jamais avant.

| Élément | Empreinte à copier | Décision de Houssem |
|---|---|---|
@@EMPREINTES@@
