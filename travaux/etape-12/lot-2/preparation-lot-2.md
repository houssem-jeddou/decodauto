# Lot 2 : préparation avant le relevé J+30 (jamais validé)

**Brouillon du 02/12/2026 (après-midi), jamais validé.** Préparation prévue par la recommandation de l'étude
(`travaux/etape-12/lot-2/etude-lot-2.md`, §4), validée par Houssem le 02/12/2026 vers 10 h 31 : « Je valide, PR à CI
verte (Recommandé) ». Rien n'est décidé ni appliqué ici : le lot 2 entier se décide au relevé J+30 (vers le 17/12), par
une demande de changement, avec les seuils du §5 de l'étude.

## 1. Où en sont les points à vérifier (A1 à A10 de l'étude)

| # | Point | État au 02/12 | Preuve |
|---|---|---|---|
| A1 | Périodicité du contrôle technique | **Réglé** : code de la route, article R323-22, lu sur Légifrance le 02/12/2026 (« en vigueur depuis le 24 février 2017 », décret n° 2017-208) : I, 1° « D'un contrôle technique dans les six mois précédant l'expiration d'un délai de quatre ans à compter de la date de leur première mise en circulation » ; 2° « Postérieurement à ce contrôle, d'un contrôle technique périodique, renouvelé tous les deux ans » ; 3° avant une vente au-delà de quatre ans ; 4° véhicules de collection : cinq ans. Écart levé : la phrase d'economie.gouv.fr sur un premier contrôle au 5e anniversaire ne vient pas de cet article, qui vise les véhicules légers ; elle concerne sans doute les deux-roues (R323-27, non lu) | Légifrance, code de la route, R323-22 (version en vigueur), lu le 02/12 vers 16 h 55 |
| A2 | Voyant qui s'allume avec P0300, P0401, P2002 | **Ouvert**, comme pour le lot 4b. La page voyant moteur parle déjà de « ratés de combustion » avec le voyant qui clignote, sans code | Page en ligne `/voyants/moteur/`, lue le 02/12 |
| A3 | Sens des codes | Ouvert (documents techniques admis à trouver) | – |
| A4 | Emplacement de la prise de diagnostic | Ouvert : absent des extraits de notices du projet ; à chercher dans les notices complètes | Recherche dans le projet Claude, 02/12 |
| A5 | Tableaux de pression par génération | Ouvert : notices complètes à lire | – |
| A6 | Liquide de frein : quand, par qui | **Réglé par les notices déjà lues** : la périodicité renvoie au plan d'entretien (Peugeot, Renault, Dacia) ; « toute intervention sur le circuit hydraulique doit entraîner le remplacement du liquide par un spécialiste » (Renault, Dacia) ; Seat demande un service technique. La page `/liquide-de-frein/` a déjà « Quand changer le liquide de frein ? » et « Remplacement du liquide de frein : par qui ? ». Le mot « purge » n'y figure pas | `releves_extraits_longs_etapes_8_10_11.md` (extraits 38 à 42) ; page en ligne lue le 02/12 |
| A7 | Situations décrites pour les pannes | **Vibrations** : déjà sourcé et validé sur `/usure-des-pneus/` (Seat Ibiza : vibrations inhabituelles ou direction qui tire → « Non, arrêtez-vous immédiatement »). **Courroie** : Peugeot 208, p. 13, témoin de charge batterie : « courroie d'alternateur détendue ou sectionnée », effectuer (1) (arrêt). **Boîte automatique** : Peugeot 208, p. 13, témoin STOP avec un « dysfonctionnement grave […] de la boîte de vitesses automatique », effectuer (1) puis (2). **Embrayage qui patine** : rien dans les extraits lus | Notice Peugeot 208 (projet, `notices-etape-5/peugeot-208.txt`) ; extrait 47 du relevé (Seat) ; page en ligne lue le 02/12 |
| A8 | Volumes réels | Au relevé J+30 | – |
| A9 | Intention des requêtes à fort volume | **Indication seulement** (moteur de recherche de l'outil, pas google.fr) : « purge frein voiture » : tutoriels pas à pas (faire soi-même) et offres de garages ; « diag voiture » : prix et réservation de garages, comparatifs de valises (achat) ; « voiture qui tremble en roulant » : pages de causes par situation (en roulant, au freinage, au ralenti). Le relevé sur google.fr reste à faire (pas de recherche Google automatisée dans le Chrome de Houssem pendant l'appel AdSense) | Recherches du 02/12, 16 h 50 |
| A10 | Les pages cibles répondent-elles déjà ? | **Oui pour presque tout** : voir le §2 | Pages en ligne lues le 02/12 (16 h 40 à 16 h 50) |

## 2. Rattachements : ce que les pages en ligne disent déjà

| Grappe | Mots-clés | Volume / mois | Page cible | Ce que la page dit déjà | Reste à faire |
|---|---|---|---|---|---|
| G12 | antipollution à contrôler | 3 160 | `/voyants/moteur/` | Section « Message « Antipollution à contrôler » » (notice Renault Clio 5 phase 2) | Rattacher le mot-clé seulement |
| G14 | contre visite (controle technique) autre centre, et 4 variantes | 1 580 | `/contre-visite-controle-technique/` | « Elle peut se faire dans un autre centre que celui du contrôle : une copie du contrôle défavorable est alors archivée avec le procès-verbal. » | Rattacher seulement |
| G6 | recharger (une) batterie (de) voiture avec chargeur, charger batterie avec chargeur, branchement chargeur batterie voiture | 1 264 | `/batterie-voiture/recharger/` | Étapes du chargeur et ordre des pinces (Peugeot 208 p. 188-189, Citroën C3 p. 138) | Rattacher seulement |
| G5 | verifier huile moteur, et 4 variantes | 1 580 | `/huile-moteur/verifier-niveau/` | Page consacrée à la vérification du niveau (non relue le 02/12) | Rattacher seulement |
| G7, G14 | a quoi sert adblue ; voyant adblue combien de km | 3 476 | `/voyants/adblue/` | « Qu'est-ce que l'AdBlue, et combien en reste-t-il ? » (Peugeot 208) ; « Les messages d'autonomie, marque par marque » | Rattacher seulement |
| G14 | problème adblue peugeot | 316 | `/voyants/adblue/` | Messages Peugeot traités, mais pas de programme du constructeur (prise en charge) | Écarter, ou source d'un programme constructeur (charte §2.2) |
| G4 | changer liquide de frein, changer le liquide de frein voiture, vidange liquide de frein | 3 792 | `/liquide-de-frein/` | « Quand changer le liquide de frein ? », « Remplacement du liquide de frein : par qui ? » | Rattacher seulement |
| G4 | purge frein, purger liquide de frein, et 5 variantes « purge » | 7 900 | `/liquide-de-frein/` | Le mot « purge » n'y est pas | À trancher : intention « faire soi-même » probable (A9) ; au plus une phrase sourcée (la purge est un remplacement du liquide, fait par un spécialiste selon Renault et Dacia) |

**Total rattachable sans rien écrire : environ 14 900 recherches par mois** (G5, G6, G7, G12, G14 hors Peugeot, G4 hors
purge). Jusqu'à environ 22 800 avec les requêtes « purge », si leur intention est confirmée.

## 3. Ce que cela change au classement (à confirmer au relevé J+30)

- **Rang 1** : le rattachement ne demande presque aucune écriture. La demande de changement porte surtout sur 05 et le
  plan.
- **Rang 4 (pannes)** : trois des quatre grappes ont désormais une situation sourcée.
  - Vibrations : la ligne validée de `/usure-des-pneus/`.
  - Bruit de courroie : le témoin de charge de la Peugeot 208.
  - Boîte automatique : le témoin STOP de la Peugeot 208.
  - L'embrayage qui patine reste sans source.
  - Pour « voiture qui tremble », les résultats montrent une intention distincte de « broute » (vibrations, équilibrage, freinage). Une page à part semble justifiée ; la comparaison sur google.fr reste à faire.
- **Rang 5 (page d'entrée des codes)** : « diag voiture » et « diagnostic pour voiture » ont une intention de service
  ou d'achat, et la page ne les servirait pas. Le volume utile tombe vers 6 300 (code défaut, prise diag).

## 4. Brouillon de la demande de changement des rangs 1 et 2 (jamais validé, numéro à attribuer)

- **Élément** : `docs/05` (mots-clés du périmètre, v3), plan du site (`data/plan-du-site.json`, `docs/09`), `docs/02`
  (nombre de pages), et une page nouvelle.
- **Changement** :
  1. Rattacher aux six pages du §2 les mots-clés marqués « Rattacher seulement » (environ 14 900 recherches par mois).
     Les adresses, les title et les H1 ne changent pas (règle 14 c).
  2. Les requêtes « purge » : rattachement avec une phrase sourcée, ou écartées (choix à faire avec A9 sur google.fr).
  3. Créer la page « Contrôle technique : quand le faire » (G3 : controle technique voiture neuve, premier controle
     technique, controle technique tous les combien ; 9 480 par mois). Elle appartient au thème 4 et suit le modèle de la
     contre-visite. Encadré de décision à construire :
     - situations : voiture de moins de quatre ans, premier contrôle à faire, contrôle périodique, contrôle dépassé ;
     - sources : R323-22 pour l'échéance ; R323-1 et demande n° 36 pour le contrôle dépassé (« Non, ne poursuivez pas
       votre trajet », déjà appliqué sur la page contre-visite).
- **Raison (données)** : volumes de 06 ; pages qui répondent déjà (lues le 02/12) ; chiffres de la Search Console au
  relevé J+30, à ajouter (impressions des pages cibles sur ces requêtes ou leurs voisines).
- **Impact sur ce qui est validé** :
  - 05 passe en v4 ;
  - le plan du site gagne une page (44 pages au plan au lieu de 43, lot 4b et socle compris) ;
  - `docs/02` change pour le nombre de pages ;
  - aucune page en ligne n'est réécrite pour le point 1 ;
  - la page nouvelle passe la porte de lot (paquet de validation des verdicts, revue indépendante, captures, recette, visuel de la demande n° 32).
- **Contrôles à relancer** : plan et mots-clés (signatures, doublons, rattachements), contrôles de la page nouvelle (R*,
  format 2a à 2m), recette (comparaison des 10 premiers résultats avec la page contre-visite), Lighthouse, vérifications
  après déploiement, IndexNow.

## 5. Encore à faire avant le 17/12

- A1 : fait le 02/12 (R323-22 lu sur Légifrance).
- A9 : relevé google.fr de 5 requêtes (purge frein, purger liquide de frein, code défaut, prise diag, voiture qui
  tremble), à la main ou au relevé J+30.
- A2 à A5 : notices complètes (session Claude Code, hôtes des notices ouverts) ; A2 sert aussi au lot 4b.
