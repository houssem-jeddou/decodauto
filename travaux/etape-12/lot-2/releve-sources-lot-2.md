# Lot 2 : relevé de sources (A2, A3, A4, A5, A7), jamais validé

**Relevé du 02/12/2026 (après-midi), jamais validé.** Préparation du lot 2 (étude `etude-lot-2.md`, §6 ; préparation
`preparation-lot-2.md`, §5). Rien n'est rédigé ni décidé ici. Phrases de 25 mots au plus, aucun extrait long ; pages
imprimées de la notice (« p. »), vérifiées sur le pied de page.

## Ce qui a été lu

- **Notices complètes du registre** (`data/sources.json`), téléchargées le 02/12 après la réouverture des hôtes (accord de
  Houssem, « Oui, les 9 hôtes (Recommandé) ») : Peugeot 208 (2e génération, édition 01-20), Citroën C3 (3e génération,
  édition 01-20), Renault Clio 5 phase 2 (réf. 1457-3), Dacia Sandero 3 (depuis le 15/10/2025, réf. 1688-1), Seat Ibiza
  (5e génération, 11/20), Seat Leon (4e génération, 06/21), Fiat Panda (type 169, 09/2011), Fiat 500 (07/2017), Fiat 500L
  (01/2018), Fiat Punto (gamme 2012, 11/2011).
- **Non lue : Toyota Yaris.** L'adresse du registre (`customerportal.tweddle-aws.eu`) sert une page de lecture ; le PDF
  est sur `s3.amazonaws.com`, hôte non ouvert (jugé trop large le 30/11). Pas de contournement.
- **Kia** : hôte non ouvert (aucune notice Kia au registre, décision de Houssem du 02/12).
- **Hella** : liste des codes OBD-II et pages « Vehicle specific repair tips » de TechWorld, trouvées par le moteur de
  recherche (domaine hella.com seulement), puis lues sur hella.com.

## A7. Embrayage qui patine, défauts de boîte de vitesses

**Embrayage qui patine (usure, symptôme)** : **rien trouvé** comme situation avec consigne de rouler ou non. Les notices
n'en parlent que pour l'usage :
- Seat Ibiza, p. 219 ; Seat Leon, p. 251 : ne pas rester à l'arrêt en pente, moteur en marche, avec l'embrayage « en train de patiner ».
- Seat Ibiza, p. 231 ; Seat Leon, p. 263 : le pied sur la pédale peut faire patiner le disque, qui s'use davantage.

**Embrayage en surchauffe (boîtes automatiques ou robotisées)** :
- Seat Ibiza, p. 224 ; Seat Leon, p. 257 : message « Embrayage en surchauffe ! Veuillez vous arrêter ! » ; s'arrêter et laisser refroidir.
- Fiat 500L, p. 68 : symbole de surchauffe de l'embrayage Dualogic ; limiter les accélérations ou, si nécessaire, s'arrêter moteur coupé.
- Fiat 500, p. 23 : message « Surchauffe de l'embrayage » parmi ceux de la boîte Dualogic.

**Défauts de boîte de vitesses (témoins, messages, consignes)** :
- Peugeot 208, p. 13 : témoin STOP, dysfonctionnement grave notamment de la boîte automatique ; effectuer (1), puis (2).
- Peugeot 208, p. 104 : anomalie de la boîte de vitesses, témoin et message ; se rendre dans le réseau ou un atelier qualifié.
- Peugeot 208, p. 105 : dysfonctionnement grave, « L'arrêt du véhicule est impératif » ; faire appel au réseau ou à un atelier qualifié.
- Renault Clio 5, p. 184 ; Dacia Sandero 3, p. 153 : message « Boîte vitesses à contrôler » : défaillance, consulter au plus tôt un représentant de la marque.
- Renault Clio 5, p. 184 ; Dacia Sandero 3, p. 153 : message « Boîte vitesses surchauffe » : s'arrêter dès que possible, laisser refroidir.
- Dacia Sandero 3, p. 102 : message « Risque casse boîte vitesses » : défaillance de la boîte automatique.
- Seat Ibiza, p. 225 ; Seat Leon, p. 257 : « Boîte de vitesses : défaut ! » : s'arrêter dans un lieu sûr, faire appel à un spécialiste.
- Seat Ibiza, p. 225 ; Seat Leon, p. 257 : « défaut du système ! » : on peut continuer, avec atelier sans attendre ; surchauffe : continuer avec prudence.
- Seat Ibiza, p. 223 ; Seat Leon, p. 254 : boîte en surchauffe, témoin allumé : arrêter le véhicule au plus vite et laisser refroidir.
- Fiat 500, p. 14 : témoin d'anomalie de la boîte Dualogic, clignotant avec message et signal sonore.
- Fiat 500, p. 204 : en cas d'anomalie de la boîte, s'adresser au plus vite au réseau Fiat.
- Fiat 500L, p. 65 et 66 : anomalie de la boîte Dualogic ; rouler symbole allumé peut causer de graves dommages à la boîte.
- Citroën C3, Fiat Panda, Fiat Punto : **rien trouvé** sur un défaut de boîte de vitesses.

Toutes ces consignes visent les boîtes automatiques ou robotisées ; **rien trouvé** pour une boîte manuelle.

## A2. Voyant allumé avec P0300, P0401 ou P2002

**Notices** : **rien trouvé**. Aucune des dix notices lues ne cite un code de défaut (P0xxx ou P2xxx : aucun résultat).

**Hella TechWorld** (« Vehicle specific repair tips », en anglais, modèles hors des marques de référence) :
- **P0300** : Toyota Aygo 1KR-FE (2005–2012), voyant moteur (« engine control lamp ») allumé, P0300 mémorisé, calamine sur les bougies.
  https://www.hella.com/techworld/us/bi/toyota-aygo-misfire-engine-starts-poorly/
- **P0300** : Toyota C-HR 1.2i, voyant moteur allumé avec P0300 à P0304 mémorisés.
  https://www.hella.com/techworld/uk/bi/toyota-c-hr-check-engine-or-control-lamp-lights-up/
- **P0401** : Hyundai Tucson (depuis 2004), mode dégradé et voyant moteur allumé avec P0401 ; refroidisseur EGR encrassé possible.
  https://www.hella.com/techworld/us/bi/hyundai-tucson-vehicle-switches-to-limp-home-mode/
- **P0401** : Subaru Forester, voyant « Check Engine » allumé avec P0401 ; vanne EGR défectueuse ou encrassée possible.
  https://www.hella.com/techworld/us/bi/subaru-forester-egr-valve-fault/
- **P2002** : **rien trouvé**. Hella décrit un voyant du filtre à particules en général, sans le relier à P2002.

Hella dit « allumé » (« lights up », « illuminated »), jamais « clignote ». Ces cas portent sur un modèle précis : à juger
au regard de la charte (§2.2) avant tout usage, et ils ne suffisent pas à fixer un verdict.

## A3. Sens de P0300, P0401, P2002

- **Hella, liste des codes OBD-II (français)** : https://www.hella.com/hotsecdocs/OBDII/dtc_db/codelists/fr_p-codes.htm
  - P0300 : « Raté d'allumage détecté ».
  - P0401 : « Débit système de recyclage des gaz d'échappement Trop petit ».
  - P2002 : « Effet du séparateur de particules sous valeur seuil (rangée 1) ».
- **Même liste en anglais** : https://www.hella.com/hotsecdocs/OBDII/dtc_db/codelists/en_p-codes.htm
  - P0300 : « Random misfire detected ».
  - P0401 : « Exhaust Gas Recirculation flow insufficient detected ».
  - P2002 : « Particulate Trap Efficiency Below Threshold (Bank 1) ».
- La liste n'est pas datée. Le libellé français de P2002 est une traduction littérale : la version anglaise est plus claire.
- Notices : **rien trouvé** (aucun code cité).

## A4. Emplacement de la prise de diagnostic

**Rien trouvé** comme emplacement écrit en toutes lettres. Ce que disent les notices :
- Peugeot 208, p. 69 ; Citroën C3, p. 57 : l'accès à la prise diagnostic est réservé au réseau ou à un atelier qualifié.
- Renault Clio 5, p. 380 ; Dacia Sandero 3, p. 344 : brancher des accessoires sur la prise diagnostic peut perturber gravement l'électronique.
- Fiat 500, p. 141 : un fusible de la planche de bord « se trouve près de la prise de diagnostic », montré par la fig. 129.
- Fiat Panda, p. 79 ; Fiat Punto, p. 105 : un connecteur EOBD permet de lire les codes d'erreur, sans emplacement donné.
- Seat Ibiza, p. 64 ; Seat Leon, p. 69 : la prise de diagnostic n'apparaît que dans l'affectation des fusibles.
- Fiat 500L : **rien trouvé** hors du plan d'entretien (p. 168).

## A5. Pressions des pneus : où chaque notice les donne

| Notice (génération) | Où sont les pressions | Page |
|---|---|---|
| Peugeot 208 (2e génération, éd. 01-20) | Étiquette pneumatiques collée au niveau de la porte côté conducteur, pressions à vide et en charge ; aucun tableau dans la notice | p. 7 et 198 |
| Citroën C3 (3e génération, éd. 01-20) | Même étiquette, porte côté conducteur ; aucun tableau | p. 6 et 146 |
| Renault Clio 5 phase 2 (réf. 1457-3) | Étiquette collée sur le chant de porte conducteur ; aucun tableau | p. 346 |
| Dacia Sandero 3 (depuis le 15/10/2025, réf. 1688-1) | Étiquette collée sur le chant de porte conducteur ; aucun tableau | p. 307 |
| Seat Ibiza (5e génération, 11/20) | Étiquette au dos du cadre de la porte avant gauche (fig. 193) ; aucun tableau | p. 307 et 313 |
| Seat Leon (4e génération, 06/21) | Étiquette au dos du cadre de la porte avant gauche (fig. 240) ; aucun tableau | p. 383 |
| Fiat 500 (07/2017) | Tableau « Pression de gonflage des pneus » des données techniques | p. 174 |
| Fiat 500L (01/2018) | Tableau « Pression de gonflage à froid (bars) » ; la p. 143 renvoie aussi à une étiquette | p. 204 |
| Fiat Panda (type 169, 09/2011) | Tableau « Pressions de gonflage à froid (bars) » | p. 199 |
| Fiat Punto (gamme 2012, 11/2011) | Tableau « Pressions de gonflage à froid (bar) » | p. 244 |
| Toyota Yaris (depuis 2020) | **Non lue** (PDF sur un hôte non ouvert) | – |

Pour les notices sans tableau, les valeurs ne se trouvent que sur l'étiquette du véhicule : il faudrait une photo de
l'étiquette, ou un autre document du constructeur, pour donner une pression par génération.

## Résumé

| Point | Trouvé | Pas trouvé |
|---|---|---|
| A7 | Défauts de boîte automatique ou robotisée et surchauffe de l'embrayage, avec consignes : Peugeot, Renault, Dacia, Seat, Fiat 500 et 500L | Embrayage qui patine par usure (aucune consigne de rouler ou non) ; boîte manuelle ; C3, Panda, Punto |
| A2 | Hella : voyant moteur allumé avec P0300 (2 cas Toyota) et P0401 (Hyundai, Subaru) | P2002 ; tout code dans les notices |
| A3 | Hella, liste OBD-II en français et en anglais : les trois codes | Notices |
| A4 | Seulement des renvois (accès réservé, accessoires, fusibles, figure Fiat 500) | Emplacement écrit en toutes lettres |
| A5 | Lieu des pressions pour 10 notices ; tableaux chez Fiat seulement | Valeurs pour Peugeot, Citroën, Renault, Dacia, Seat (étiquette seule) ; Yaris non lue |

## A2 bis : lot 4b (P0380, P1351)

Relevé complémentaire du 02/12/2026 (soir), mêmes sources : les dix notices déjà téléchargées et Hella (liste OBD-II,
TechWorld par le moteur de recherche limité à hella.com).

**P0380 (Renault, Dacia), voyant allumé avec le code** : **rien trouvé**.
- Notices Renault Clio 5 et Dacia Sandero 3 : aucun code cité ; le témoin de préchauffage y est décrit sans code.
- Hella, liste OBD-II (français) : P0380 « Circuit bougie de préchauffage/chauffage A Dysfonctionnement », sans voyant.
  https://www.hella.com/hotsecdocs/OBDII/dtc_db/codelists/fr_p-codes.htm (anglais : « Glow Plug/Heater Circuit A Malfunction »)
- Hella TechWorld : aucune fiche par modèle qui cite P0380.
- Voisin, sans code : une sonde de température des gaz défaillante peut faire clignoter le témoin de préchauffage (Hella, « Checking the exhaust gas temperature sensor »).
  https://www.hella.com/techworld/us/technical/sensors-and-actuators/checking-the-exhaust-gas-temperature-sensor/

**P1351 (Peugeot, Citroën), voyant et sens du code** : **rien trouvé**.
- Notices Peugeot 208 et Citroën C3 : aucun code cité.
- Hella, liste OBD-II (français et anglais) : P1351 absent (code propre au constructeur, hors de la liste générique).
- Hella TechWorld : aucune fiche Peugeot ou Citroën qui cite P1351.

Le lot 4b reste sans source admise : l'exception est gardée.
