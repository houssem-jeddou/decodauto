# Paquet du lot P1 : grades d'huile 5W40, 5W30 et 10W40 (audit n° 2, proposition P1)

Lot lancé par la décision de Houssem du 30/11/2026 à 12 h 24 (« 3. OK go » : sources d'abord, puis réécriture). Branche
`etape-12/lot-p1-grades-huile`, PR #120.

**Validé par Houssem le 30/11/2026 à 16 h 10**, réponses appliquées telles quelles : lot P1, son choix « Tout, V7 corrigé
ici » : V1 à V5 validés ; V6 : « petit lot à part plus tard (liste « Méthode » calculée depuis la base voyants), rien dans
ce lot » ; V7 : « corrige dans ce lot la réponse directe de la page liquide de refroidissement en « parmi les notices lues
pour cette page, seule Seat Ibiza le nomme » (formulation validée par Houssem, empreinte à poser) ». Fusions, son choix
« Oui, à CI verte » : fusion de #120 puis de #121, vérification de la production. Empreintes posées le 30/11 après cette
validation (`npm run empreinte`) sur huile 5W40, huile 5W30, huile moteur et liquide de refroidissement.

## 1. Ce qui est à valider par Houssem

Une ligne par point, « OK » ou la correction.

| # | Point | Recommandation de Claude | Houssem, 30/11, 16 h 10 |
|---|---|---|---|
| V1 | **Encadré « huile 5W40 »** : ligne 1 ajoutée (« La notice ou le plan d'entretien de votre voiture cite la 5W40 (5W-40) pour son moteur », verdict « oui », urgence « aucune », citations Fiat Panda p. 204 et Fiat 500 p. 182) ; ancienne ligne 1 devenue ligne 2, inchangée ; réponse directe changée (§2) | valider | validé |
| V2 | **Encadré « huile 5W30 »** : citation Fiat Panda p. 204 ajoutée à la ligne 1 (même verdict « oui », urgence « aucune ») ; action complétée (« pour les Fiat diesel citées, la qualification FIAT 9.55535-S1 ») ; réponse directe changée (§2) | valider | validé |
| V3 | **Encadré « huile moteur »** : réponse directe changée (§2), lignes inchangées | valider | validé |
| V4 | **Faits nouveaux** du §3 (voiture, moteur, grade, page de la notice, extrait court) | valider | validé |
| V5 | **Description de la page 5W40** (title et H1 inchangés) : « Une 5W40 convient si la notice de votre voiture la cite, comme celles des Fiat Panda, 500, 500L et Punto essence. Sens de 5W et 40, classe C3, bidon. » (149 caractères ; l'ancienne disait « aucune des notices lues ne la cite », devenu faux) | valider | validé |
| V6 | **Section « Méthode » (page « à propos », docs/10, générée)** : sa phrase « Pour les voyants… Notices citées aujourd'hui » liste toutes les notices du registre, donc désormais les quatre Fiat, qui ne servent à aucun voyant (c'était déjà le cas de la Seat Leon). Recommandation : calculer cette liste depuis la base voyants (texte de la charte : votre validation) dans un petit lot à part ; d'ici là, la liste générée est gardée (le test l'exige) | choisir | petit lot à part plus tard, rien dans ce lot |
| V7 | **Page « liquide de refroidissement »** (hors lot) : sa réponse directe dit « parmi les notices lues, seule Seat Ibiza le nomme » ; les notices Fiat lues ici nomment le PARAFLUUP (Panda p. 203, 500 p. 182). Recommandation : « parmi les notices lues pour cette page » à la prochaine revue (encadré : votre validation), sans l'ouvrir dans ce lot | choisir | corrigé dans ce lot : « parmi les notices lues pour cette page, seule Seat Ibiza le nomme » |

## 2. Réponses directes (encadrés), avant et après

| Page | Avant | Après |
|---|---|---|
| Huile 5W40 | « Seulement si la notice ou le plan d'entretien de votre voiture la cite. Aucune notice lue ne la cite : la Toyota Yaris non hybride ne cite que les 0W-16, 0W-20 et 5W-30. Le bidon doit aussi porter la norme demandée. » | « Oui, si la notice ou le plan d'entretien de votre voiture la cite : des Fiat Panda, 500, 500L et Punto essence la demandent, en ACEA C3. Sinon, n'en versez pas. Le bidon doit aussi porter la norme demandée. » |
| Huile 5W30 | « Oui, si la notice ou le plan d'entretien de votre voiture la cite : la Toyota Yaris non hybride l'admet, à côté de la 0W-16 qu'elle recommande. Sinon, n'en versez pas. Le bidon doit aussi porter la norme demandée. » | « Oui, si la notice ou le plan d'entretien de votre voiture la cite : la Toyota Yaris non hybride l'admet, des Fiat diesel la demandent. Sinon, n'en versez pas. Le bidon doit aussi porter la norme demandée. » |
| Huile moteur | « … parmi les notices lues, seule la Toyota Yaris non hybride recommande un grade, la 0W-16. … » | « … parmi les notices lues, celles de Toyota et de Fiat citent des grades. … » |
| Huile 10W40 | inchangée (aucune notice lue ne cite la 10W-40) | inchangée |

Ligne 1 de la 5W40, action : « Vous pouvez rouler. Pour l'appoint ou la vidange, une 5W40 convient si elle porte aussi la
norme que demande la notice : pour les Fiat essence citées, ACEA C3 et la qualification FIAT 9.55535-S2 (9.55535-T2
pour les versions GPL ou méthane des 500 et 500L). »

## 3. Faits nouveaux (notices lues dans les PDF officiels de Fiat le 30/11/2026)

Extraits courts seulement ; les notices entières ne sont pas dans le dépôt. Page = numéro imprimé.

| Voiture (notice) | Moteur | Grade et norme | Page | Extrait court |
|---|---|---|---|---|
| Fiat Panda 2e génération, type 169 (réf. 603.81.696, 09/2011) | Essence (1.2) | SAE 5W-40, ACEA C3, FIAT 9.55535-S2 | 204 | « Lubrifiants synthétique de degré SAE 5W-40 ACEA C3 Qualification FIAT 9.55535-S2 » |
| idem | Diesel 1.3 Multijet 75 ch | SAE 5W-30, FIAT 9.55535-S1 | 204 | « Lubrifiant synthétique de gradation SAE 5W-30 Qualification FIAT 9.55535-S1 » |
| idem | Diesel, urgence | ACEA C2 minimum | 204 | « les lubrifiants dotés des prestations minimum ACEA C2 sont admis » |
| Fiat 500 (réf. 603.91.268, 07/2017) | Essence 1.2 8V et 1.4 16V | SAE 5W-40, ACEA C3 / API SN, 9.55535-S2 | 182 | « SAE 5W-40 ACEA C3 / API SN. 9.55535-S2 » |
| idem | Essence TwinAir | SAE 0W-30, ACEA C2, 9.55535-GS1 | 182 | « SAE 0W-30 ACEA C2 / API SN. 9.55535-GS1 » |
| idem | Diesel Euro 5 / Euro 6 | 5W-30 ACEA C2 (S1) / 0W-30 ACEA C2 | 182 | « SAE 5W-30 ACEA C2. 9.55535-S1 » |
| idem | Essence et GPL | SAE 5W-40, ACEA C3, 9.55535-T2 | 182 | « SAE 5W-40 9.55535-T2 » |
| idem | Appoint | produit aux caractéristiques indiquées | 182 | « il est permis d'utiliser pour appoint des produits qui respectent les caractéristiques indiquées » |
| Fiat 500L (réf. 603.91.600, 01/2018) | Essence 1.4 16V ; essence/méthane, essence/GPL | SAE 5W-40, ACEA C3, S2 ; T2 | 226 | « SAE 5W-40 9.55535-S2 […] ACEA C3 » |
| idem | 0.9 TwinAir Turbo 105 ch ; diesel | SAE 0W-30, ACEA C2 | 226 | « SAE 0W-30 9.55535-GS1 ACEA C2/API SN » |
| Fiat Punto, gamme 2012 (réf. 603.99.141, 11/2011) | Essence ; diesel | 5W-40 ACEA C3 S2 ; 5W-30 S1 | 252 | « SAE 5W- 40 ACEA C3. Qualification FIAT 9.55535-S2 » |
| idem | Essence MultiAir | < ACEA A3 et grade autre que 5W-40 : dommages possibles | 252 | « inférieures à ACEA A3 et ayant une gradation SAE autre que 5W-40 risque de provoquer des dommages » |

Non retenus : Fiat Grande Punto (notice de 2006, ses deux lignes portent « moteurs à gazole », ambigu) ; manuel Kia en
ligne (le modèle n'est pas nommé sur la page, seulement le code « CD ») ; aucune notice automobile trouvée ne cite la
10W-40 (seules des notices de moteurs marins Suzuki et Tohatsu).

## 4. Ce qui change sur les pages

- **5W40 et 5W30** : tableau des voitures dont la notice cite le grade (élément unique, composant « tableau » existant,
  en cartes au téléphone) ; sections « pour quel moteur », « diesel ou essence », appoint et « 5W40 ou 5W30 » appuyées
  sur les notices Fiat ; « Ce qu'on lit sur un bidon » raccourcie, renvoyée à la page mère (H2 gardé, règle 2j) ;
  5W40 : H2 « Ni ma notice ni mon plan d'entretien ne citent la 5W40 » ajouté pour la ligne 2.
- **10W40** : encadré inchangé ; textes communs raccourcis ; élément unique remplacé par « Ce que disent les notices
  lues de la 10W40 » (notice, grades cités, 10W-40 citée : non) ; H2 du bidon gardé, raccourci.
- **Huile moteur** : nouvelle section « Ce qu'on lit sur un bidon d'huile » (tableau du texte, déplacé des pages des
  grades) et classes ACEA C ; Fiat dans « diesel ou essence », « grades » et le tableau des notices.
- Title, H1 et adresses inchangés ; « Mis à jour le » au 30/11/2026 sur les quatre pages (vraie modification).
- Registre : quatre notices Fiat (`notice-fiat-panda`, `notice-fiat-500`, `notice-fiat-500l`, `notice-fiat-punto`).

## 5. Mesures (règle 15 et objectif de P1)

- Captures avant (construction de `main`) et après, 375 × 667 et 1366 × 800, police chargée et de secours, premier
  écran et page entière : `captures/` ; tableau à 375 px : `captures/apres-tableau-5w40-375.png`. Aucun débordement ;
  première situation dans le premier écran (réponse directe à 424 px, verdict à 557 px au plus sur 667).
- FORMAT2-MESURES (`mesures/format2-mesures.txt`) : 0 erreur ; seul signalement de ces pages, déjà présent avant : sur la
  page mère, l'illustration est à 2 196 px (encadré de 4 lignes).
- **Texte propre commun** (`mesures/proximite-apres.json`, outil de l'audit) :

| Paire | Avant (audit C1) | Après |
|---|---|---|
| 10W40 et 5W40 | 83 % et 85 % | 25 % et 19 % |
| 10W40 et 5W30 | 75 % et 66 % | 31 % et 22 % |
| 5W30 et 5W40 | 64 % et 75 % | 29 % et 32 % |

  Objectif « sous 30 % » atteint pour deux paires sur trois, à 1 et 2 points près pour la troisième. Ce qui reste est
  surtout fait pour être parallèle : la ligne 2 de l'encadré des deux pages (validée), le bloc « Notices » des lignes et
  la liste des sources (mêmes notices Fiat).

## 6. Contrôles (30/11)

`npm run schemas` 0 erreur ; `npm test` 939 sur 939 ; `npm run build` : 3 erreurs bloquantes, toutes R4-EMPREINTE
attendues (§1), 5 alertes R3 déjà sur `main` ; `npm run liens` 0 problème ; indexation durable 0 erreur ; `docs/10`
régénéré (`npm run charte:vue`, partie générée de la section « Méthode », V6).

## 7. Revue indépendante (une seule)

Verdict : aucun bloquant ; 6 importants, 7 mineurs. Corrigés : TwinAir de la Punto (sa notice donne la 5W-40 à toutes
ses essence) ; généralisations « les moteurs essence » / « les diesels » des Fiat ; action de la ligne 1 de la 5W40
(9.55535-T2) ; Panda identifiée par sa génération ; dates d'édition imprimées (500 : 07/2017, 500L : 01/2018) ; mise
en garde MultiAir rendue avec ses deux conditions, verdict placé avant ; tournure « N'en versez pas » ; réponse directe
de la page mère (« citent des grades ») ; geste de l'appoint attribué à Toyota sur la 10W40 ; tableau propre à la
10W40 ; liste `normes` sans « ; » interne ; en-tête de l'outil de capture. Présentés ici : V6 (section « Méthode »), V7
(liquide de refroidissement), mesure de proximité (§5). Non relu : ces corrections, ni les deux faites après la validation du 30/11 à 16 h 10 (réponse directe et texte de la page « liquide de refroidissement », V7 ; empreintes posées).

## 8. Après la validation (fait le 30/11)

`npm run empreinte -- src/content/fluide/huile-5w40.md` (et 5w30, huile-moteur), empreintes posées dans les pages, CI
verte, fusion sur l'accord de Houssem ; puis vérification de la production (pages en 200, encadrés, tableaux).
