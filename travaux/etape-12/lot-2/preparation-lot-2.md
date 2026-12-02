# Lot 2 : préparation avant le relevé J+30 (jamais validé)

**Brouillon du 02/12/2026 (après-midi), jamais validé.** Préparation prévue par la recommandation de l'étude
(`travaux/etape-12/lot-2/etude-lot-2.md`, §4), validée par Houssem le 02/12/2026 vers 10 h 31 : « Je valide, PR à CI
verte (Recommandé) ». Rien n'est décidé ni appliqué ici : le lot 2 entier se décide au relevé J+30 (vers le 17/12), par
une demande de changement, avec les seuils du §5 de l'étude.

## 1. Où en sont les points à vérifier (A1 à A10 de l'étude)

| # | Point | État au 02/12 | Preuve |
|---|---|---|---|
| A1 | Périodicité du contrôle technique | **Réglé** : code de la route, article R323-22, lu sur Légifrance le 02/12/2026 (« en vigueur depuis le 24 février 2017 », décret n° 2017-208) : I, 1° « D'un contrôle technique dans les six mois précédant l'expiration d'un délai de quatre ans à compter de la date de leur première mise en circulation » ; 2° « Postérieurement à ce contrôle, d'un contrôle technique périodique, renouvelé tous les deux ans » ; 3° avant une vente au-delà de quatre ans ; 4° véhicules de collection : cinq ans. Écart levé : la phrase d'economie.gouv.fr sur un premier contrôle au 5e anniversaire ne vient pas de cet article, qui vise les véhicules légers ; elle concerne sans doute les deux-roues (R323-27, non lu) | Légifrance, code de la route, R323-22 (version en vigueur), lu le 02/12 vers 16 h 55 |
| A2 | Voyant qui s'allume avec P0300, P0401, P2002 | **Notices : rien** (aucune ne cite de code). **Hella TechWorld** (fiches par modèle, hors marques de référence, en anglais) : voyant moteur « allumé » avec P0300 (Toyota Aygo, C-HR) et avec P0401 (Hyundai Tucson, Subaru Forester) ; P2002 : rien. Jamais « clignote ». Usage à juger selon la charte (§2.2) : ne suffit pas seul à fixer un verdict | `releve-sources-lot-2.md` (branche `preparation/lot-2`, a091b64) |
| A3 | Sens des codes | **Trouvé** : liste OBD-II de Hella (français et anglais) : P0300 « Random misfire detected » ; P0401 « Exhaust Gas Recirculation flow insufficient detected » ; P2002 « Particulate Trap Efficiency Below Threshold (Bank 1) » (libellé français littéral, moins clair) ; liste non datée | idem |
| A4 | Emplacement de la prise de diagnostic | **Rien d'écrit en toutes lettres** : Peugeot et Citroën réservent l'accès au réseau ; Renault et Dacia mettent en garde contre les accessoires branchés ; Fiat 500 la montre seulement sur une figure (fusibles, p. 141) | idem |
| A5 | Tableaux de pression par génération | **Tableaux chez Fiat seulement** (500 p. 174, 500L p. 204, Panda p. 199, Punto p. 244). Peugeot, Citroën, Renault, Dacia et Seat renvoient à l'étiquette de portière, sans valeurs dans la notice. Yaris non lue (PDF sur s3.amazonaws.com, hôte jugé trop large le 30/11) | idem |
| A6 | Liquide de frein : quand, par qui | **Réglé par les notices déjà lues** : la périodicité renvoie au plan d'entretien (Peugeot, Renault, Dacia) ; « toute intervention sur le circuit hydraulique doit entraîner le remplacement du liquide par un spécialiste » (Renault, Dacia) ; Seat demande un service technique. La page `/liquide-de-frein/` a déjà « Quand changer le liquide de frein ? » et « Remplacement du liquide de frein : par qui ? ». Le mot « purge » n'y figure pas | `releves_extraits_longs_etapes_8_10_11.md` (extraits 38 à 42) ; page en ligne lue le 02/12 |
| A7 | Situations décrites pour les pannes | **Vibrations** : déjà sourcé et validé sur `/usure-des-pneus/` (Seat Ibiza). **Courroie** : Peugeot 208, p. 13 (témoin de charge, courroie d'alternateur). **Boîte automatique ou robotisée** : consignes chez Peugeot (p. 13, 104, 105), Renault et Dacia (« Boîte vitesses à contrôler », « surchauffe »), Seat Ibiza et Leon (« défaut ! », surchauffe), Fiat 500 et 500L ; rien pour une boîte manuelle. **Embrayage qui patine (usure)** : rien ; seule la surchauffe de l'embrayage des boîtes robotisées est décrite | Notice Peugeot 208 (projet) ; `releve-sources-lot-2.md` |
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
- **Rang 4 (pannes)** :
  - G13 (boîte de vitesses) devient rédigeable pour les boîtes automatiques et robotisées : consignes de cinq marques, de « continuer avec atelier » à « arrêt impératif ». Ses requêtes phares portent justement sur la boîte automatique (« bloquée sur P », « problème BVA »). Rien pour une boîte manuelle : la page le dirait.
  - G9 (voiture qui tremble) : une situation déjà validée (vibrations en roulant, pneus). Les résultats montrent une intention distincte de « broute ». Les autres situations (au freinage, au ralenti) restent sans source.
  - G11 (bruit de courroie) : une situation sourcée (témoin de charge, Peugeot 208) ; plutôt une section de `/bruit-moteur/`.
  - G10 (embrayage qui patine) : aucune source ; pas rédigeable en l'état.
- **Rang 5 (page d'entrée des codes)** : « diag voiture » et « diagnostic pour voiture » ont une intention de service
  ou d'achat ; volume utile vers 6 300 (code défaut, prise diag). Les notices ne disent pas où est la prise de diagnostic
  (Peugeot et Citroën en réservent l'accès au réseau) : « prise diag » serait mal servie.
- **Rang 3 (codes)** : le sens des trois codes a une source admise (Hella). Le lien voyant-code n'existe que dans des fiches
  Hella par modèle, hors marques de référence, et jamais pour le clignotement : à juger selon la charte (§2.2), comme pour
  le lot 4b.
- **Rang 6 (pression par modèle)** : seules les quatre Fiat donnent des valeurs dans la notice. Sur les requêtes de G8, seule
  « Fiat 500 » (3 160) serait servie. Le rang devient très faible.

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
- A2 à A5, A7 : relevé fait le 02/12 (`releve-sources-lot-2.md`, a091b64) ; Yaris non lue (hôte trop large, décision du
  30/11 maintenue).
- A2 pour le lot 4b : chercher chez Hella une fiche qui cite le voyant allumé avec P0380 ou P1351 (même règle de
  jugement, charte §2.2).
- A9 : relevé google.fr de 5 requêtes (purge frein, purger liquide de frein, code défaut, prise diag, voiture qui
  tremble), à la main ou au relevé J+30.
