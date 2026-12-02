# Étude du lot 2 : quelles pages ajouter ensuite (étape 12)

**Version du 02/12/2026, validée par Houssem le 02/12/2026 vers 10 h 31**, mot pour mot : « Je valide, PR à CI verte
(Recommandé) ». Préparée par Claude (chat de pilotage) sur la décision de Houssem du 02/12/2026 (10 h 02), mot pour
mot : « Oui, lance l'étude (Recommandé) ». L'étude ne change rien au site, au plan ni
au périmètre. Elle prépare une décision à prendre avec les chiffres de la Search Console du relevé de J+30 (vers le
17/12), par une demande de changement (règle 3 de `docs/03` ; ligne 12 : « lot 2 décidé sur ces données »).

Revue indépendante faite le 02/12 : verdict « à corriger », rien de bloquant, 8 constats importants et 9 mineurs,
tous intégrés (§8). Ce qui a été ajouté ou réécrit après la revue porte la mention **(non relu)**.

## 1. Méthode

- **Données** : `06_base_mots_cles_complete_v2.csv` (3 594 lignes, dont 2 427 hors périmètre), seule base disponible.
  Les volumes sont **indicatifs** : moyenne géométrique des fourchettes de Keyword Planner (316, 3 160, 31 600…), comme
  dans `docs/02`. Ils servent à comparer, pas à prévoir un trafic. Seules les lignes « comptées »
  (`compte_dans_totaux` = 1) entrent dans les totaux.
- **Où l'on cherche** : les grappes viennent du bloc « Après le lot 1 (à réévaluer) » (507 mots-clés comptés), l'ancien
  lot 2. Les autres blocs ont ensuite été passés en revue pour y trouver des alertes : deux s'ajoutent, le message
  « antipollution à contrôler » (bloc Démarches, G12) et la boîte de vitesses (bloc Fiabilité, G13). **(non relu)**
- **Électrique, réévalué comme le demande `docs/02`** : 86 requêtes de bornes et de recharge, 18 d'autonomie par
  modèle (choix d'achat), aucune alerte ni panne. Il reste hors promesse. « contrôle technique » (316 000 / mois)
  reste aussi hors : c'est une recherche de centre (bloc « Hors cible, local »). **(non relu)**
- **Intentions retenues** : signification (voyant, code), symptôme ou panne, tutoriel, information générale. Les
  intentions « prix et coût » et « produit (achat, choix) » sont écartées (`docs/01`, `docs/02` : ni prix
  d'enseignes, ni achat générique). Une « démarche » est écartée quand elle mène à une administration ou à une
  enseigne ; quand une page du périmètre la traite (la contre-visite, `docs/02`), elle y est rattachée (G14).
- **Étiquettes de 06** : elles sont relues. Quand une étiquette est fausse, l'étude le dit et classe la requête selon
  son sens (G3, G14, produits du FAP).
- **Grappes** : la liste exacte des mots-clés est dans l'annexe `grappes-lot-2.csv` (147 mots-clés), produite par
  `grappes.py` (même dossier) à partir de 06, sans saisie à la main. **(non relu)** Une grappe n'est pas encore une page :
  la règle « une intention = une page » se tranche page par page dans la demande de changement, après la comparaison
  des 10 premiers résultats Google avec les pages voisines (`docs/09`, recette).
- **Promesse** : chaque grappe est jugée sur la question « le lecteur a-t-il une alerte et une décision à prendre ? ».
- **Sources** : l'étude dit quelles sources de première main sont probables ; elle n'en a lu aucune en entier. Tout est
  à vérifier avant la rédaction (§6).

## 2. Ce qui se trouve hors du périmètre (06, totaux par bloc, toutes intentions)

| Bloc de 06 (hors périmètre) | Mots-clés comptés | Volume indicatif / mois | Lecture |
|---|---|---|---|
| Électrique et hybride | 390 | 4 380 708 | Bornes, recharge, achat, autonomie par modèle ; hors promesse |
| Démarches (carte grise, cote, assurance, malus) | 123 | 1 270 320 | Navigation vers l'État, l'ANTS, les assureurs ; une alerte (G12) |
| Hors cible, local, enseigne | 115 | 983 392 | Centres, enseignes, deux-roues |
| Achat générique (pièces, pneus) | 238 | 641 164 | E-commerce |
| **Après le lot 1 (à réévaluer)** | **507** | **612 408** | **Ancien lot 2 : la réserve principale** |
| Frais kilométriques | 18 | 170 640 | Hors thème (décision du 01/12 : rester hors périmètre) |
| Filtres, bougies, éclairage | 44 | 167 480 | Achat |
| Valises et lecteurs OBD | 142 | 124 504 | Comparatif retiré (pas de test réel) |
| Prix des prestations et enseignes | 95 | 86 900 | Prix |
| Révision, clim, suspension | 108 | 71 100 | Prix génériques |
| Fiabilité par modèle | 37 | 17 380 | Pas de page par modèle sans donnée sourcée ; une alerte générale (G13) |
| Autres | 6 | 1 896 | – |

Dans l'« ancien lot 2 », les 507 mots-clés comptés se répartissent ainsi : prix et coût 121, produit 114,
signification (voyant, code) 89, tutoriel 71, information générale 59, symptôme ou panne 28, démarche 20, calcul 4,
fiabilité 1. Les intentions retenues font 247 mots-clés (48,7 %) et 36 % du volume. Les grappes de l'étude retiennent
138 (27,2 %), soit 97 644 recherches (15,9 % du volume du bloc). **Moins d'un tiers du bloc entre dans la promesse du
site.**

## 3. Grappes qui entrent dans la promesse

| # | Grappe | Mots-clés comptés | Volume indicatif / mois | Requêtes phares | Page cible |
|---|---|---|---|---|---|
| G1 | Codes défaut, un code par page | 63 (9 codes, variantes par marque comprises) | 22 752 | p0401 : 11 mots-clés, 6 320 (seule « p0401 » est en 1k–10k) ; p0234 : 10 variantes à 316, 3 160 ; p2002 : 2 844 ; p0100, p0300, p0171 : 2 212 chacun ; p0101 : 1 896 ; p0402 : 1 580 ; p242f : 316 | Une page par code (modèle de P0087, P0299, P0420) |
| G2 | Codes défaut, requêtes générales | 4 | 12 640 | code défaut, prise diag, diag voiture, diagnostic pour voiture (1k–10k chacune) | Page d'entrée `/codes-defaut/`, prévue « plus tard » par `docs/09` (l. 121) |
| G3 | Contrôle technique : quand le faire | 3 | 9 480 | controle technique voiture neuve, premier controle technique, controle technique tous les combien (1k–10k chacune ; la dernière est étiquetée « prix et coût » dans 06, mais demande la périodicité) | Nouvelle page « pneus et obligations » |
| G4 | Liquide de frein : changer, purge | 10 (prix, enseignes, purgeurs et moto écartés) | 11 692 | purge frein, purger liquide de frein, changer liquide de frein (1k–10k chacune) ; toutes étiquetées « faire soi-même » | Rattachement à `/liquide-de-frein/` ; intention à vérifier (A9) |
| G5 | Vérifier l'huile moteur | 5 (« huile boîte de vitesse » écartée) | 1 580 | verifier huile moteur, vérification huile moteur (100–1k) | Rattachement à `/huile-moteur/verifier-niveau/` |
| G6 | Recharger une batterie avec un chargeur | 4 (dont « branchement chargeur batterie voiture », **non relu**) | 1 264 | recharger batterie voiture avec chargeur (100–1k) | Rattachement à `/batterie-voiture/recharger/` |
| G7 | AdBlue : à quoi il sert | 1 | 3 160 | a quoi sert adblue (1k–10k) | Section de `/voyants/adblue/` ou rien ; « Quel est le rôle de l'AdBlue ? » figure dans les questions associées de « voyant adblue » (`07`) |
| G8 | Pression des pneus par modèle | 17 | 25 280 (surestimé : les 4 variantes « toyota yaris » font 12 640) | Yaris 12 640 ; Clio 4 : 4 108 ; 208 : 3 476 ; Fiat 500 : 3 160 ; C3 : 1 580 (dont C3 Aircross) ; Sandero : 316 | Pages par modèle : seulement avec le tableau de la notice, génération par génération (§4, rang 6) |
| G9 | Voiture qui tremble, volant qui vibre | 16 | 5 056 | voiture qui tremble, volant tremble, voiture qui tremble au freinage (100–1k chacune) | Nouvelle page ou rattachement à `/voiture-qui-broute/` (« tremble au démarrage » face à « broute au démarrage ») : à trancher |
| G10 | Embrayage qui patine | 4 | 1 264 | embrayage qui patine (100–1k) | Nouvelle page ou rattachement à `/perte-de-puissance-voiture/` : à trancher |
| G11 | Bruit de courroie | 5 | 1 580 | bruit courroie de distribution, courroie alternateur bruit (100–1k) | Rattachement probable à `/bruit-moteur/`, qui couvre déjà le turbo, l'échappement et le ventilateur (`docs/09`, l. 175) : à trancher |
| G12 | Message « antipollution à contrôler » | 1 (bloc Démarches, étiqueté « information générale ») | 3 160 | antipollution à contrôler (1k–10k) | Rattachement à `/voyants/moteur/`, où sa variante longue est déjà (`docs/09`, l. 186) |
| G13 | Boîte de vitesses : problème, passage des vitesses | 7 (bloc Fiabilité ; 4 lignes par modèle écartées : EDC Renault, Hyundai Tucson) | 2 212 | problème boîte de vitesse, boite de vitesse automatique bloquée sur p (100–1k) | Nouvelle page panne, à évaluer (journal, idées reportées : « boîte de vitesse ≈ 3 476 ») |
| G14 | Lignes mal étiquetées, vers une page existante | 7 (**composition non relue**) | 2 212 | contre visite dans un autre centre et ses 4 variantes (« démarche » de la contre-visite, `docs/02` l. 99) ; voyant adblue combien de km, problème adblue peugeot | Page contre-visite ; `/voyants/adblue/` |

Les grappes G9, G10 et G11 recoupent des pages en ligne. La recette du plan l'exige : comparer les 10 premiers
résultats Google des requêtes voisines (`docs/09`, l. 162) avant de choisir entre nouvelle page et rattachement.

**Écartés**
- Électrique et recharge (§1).
- Produits de nettoyage du FAP : 22 mots-clés, 26 860 recherches, étiquetés « tutoriel » dans 06 mais ce sont des
  achats (marques, « meilleur nettoyant »). Le geste est déjà traité par `/nettoyer-fap/`.
- « chargeur voiture batterie » (31 600) et chargeurs solaires : achat.
- Vignette Crit'Air : démarche (commander la vignette).
- Prix et devis : courroie, embrayage, freins, contrôle technique, contre-visite « gratuite » ou « payante ».
- Tutoriels à risque : changer la courroie de distribution, purger ses freins soi-même. G4 ne garde que « quand et
  par qui », selon ce que dira la notice (A6).
- 13 autres requêtes « code défaut » : listes de codes par marque ou en PDF (10), « code defaut sonde lambda »,
  2 boîtiers de diagnostic. Un code constructeur se traite marque par marque.
- Valises OBD, marques d'amortisseurs, problèmes par modèle (boîte EDC, Tucson, 208).

## 4. Classement (réécrit après la revue, **non relu**)

Critères, dans l'ordre : (1) la promesse (alerte et décision) ; (2) une source de première main probable pour le
verdict ; (3) le volume ; (4) l'effort (modèle existant ou non) ; (5) l'effet sur les pages déjà en ligne.

| Rang | Proposition | Pourquoi | Condition |
|---|---|---|---|
| 1 | **Rattachements à des pages existantes** : G5, G6, G12, G14 (≈ 8 200 recherches / mois), plus G4 et G7 si leur intention se confirme (jusqu'à ≈ 23 100) | Pas de nouvelle page ; les pages cibles traitent déjà l'alerte | La page cible répond déjà, ou une section sourcée le fera (contenu non relu pour l'étude : A10) ; intention de G4 et G7 vérifiée (A6, A9) ; demande de changement sur 05 et le plan ; title et H1 inchangés sauf données de la Search Console (règle 14 c) |
| 2 | **Contrôle technique : quand le faire** (G3, 9 480) | Obligation nommée dans la promesse (`docs/01`, l. 15) ; source admise (Légifrance, textes du contrôle technique) ; demande confirmée par les suggestions de Google (`07` : « voiture neuve », « tous les combien ») | Article à identifier puis lire (A1) ; nouvelle page sur le modèle de la contre-visite ; résultats Google non relevés |
| 3 | **Codes P0300, P2002, P0401** (G1, 11 376) | Les plus gros volumes des codes ; P0401 concernerait la vanne EGR (sens à sourcer, A3), que la page voyant moteur ne peut pas citer faute de source (journal) | Sens de chaque code par un document technique admis (A3) ; un document admis qui cite le voyant allumé avec le code (A2), le manque qui bloque déjà le lot 4b (P0380, P1351) ; seuil J+30 du §5 |
| 4 | **Pannes** G9, G10, G11, G13 (10 112) | Bonne promesse (symptôme, décision) ; « voiture qui tremble » et « embrayage qui patine » figurent dans les suggestions de Google (`07`) | Comparaison des 10 premiers résultats avec les pages voisines ; au moins une situation décrite par une notice ou la Sécurité routière (A7). Sans cela, la page n'est pas rédigeable, comme le lot 4b : une situation sans source n'a pas de ligne dans l'encadré (charte §2.2) et la page s'ouvre sur la décision (`docs/01`, règle 2) |
| 5 | **Page d'entrée `/codes-defaut/`** (G2, 12 640) | Requêtes générales ; page prévue par `docs/09` (l. 121) | Hypothèse, pas un levier d'indexation : les pages codes sont déjà explorées et liées (menu, accueil, voyant moteur), et l'aide de la Search Console présente le statut « explorée, actuellement non indexée » comme courant, sans être forcément un problème (rapport d'indexation des pages, lu le 02/12). La moitié du volume (« diag voiture », « diagnostic pour voiture ») a une intention incertaine (A9). Une page qui ne serait qu'une liste serait pauvre (`docs/09`, l. 169) : il lui faut un encadré de décision et un modèle dessiné d'abord (règle 15) |
| 6 | **Pression des pneus par modèle** (G8) | Très utile au lecteur (une valeur exacte) ; un site de pressions par modèle se classe sur « pression pneus » (`07`) | Une notice ne vaut que pour sa génération (charte §2.5) : 208 de 2e génération, Yaris depuis 2020 (non hybride), Sandero 3, Clio 5 phase 2, C3 ; Fiat 500 et Clio 4 ne sont pas lues ; les extraits lus renvoient à l'étiquette de portière (Clio 5, p. 348). Demande de changement sur la règle « Pas de page par modèle » (`docs/09`, règle 3) |
| 7 | Autres codes de G1 (P0234, P0171, P0100, P0101, P0402, P242F ; 11 376) | 316 à 3 160 par code, variantes comprises | Après le rang 3, si les pages codes prennent |

**Recommandation (non relu)** : d'ici le 17/12, préparer sans rien décider ni appliquer : le brouillon de la demande
de changement des rangs 1 et 2, le relevé des sources de première main A1, A2, A6 et A7 (A2 sert aussi au lot 4b), et
les relevés Google A9. Au relevé J+30, appliquer les seuils du §5 et décider du lot 2 entier par une demande de
changement, avec ses données (`docs/03` : « raison (données) »). Ne rien rédiger avant la décision.

## 5. Ce que le relevé J+30 doit trancher (seuils, **non relu**)

1. **Codes** : si au moins 2 des 3 pages codes en ligne (P0087, P0299, P0420) sont indexées, le rang 3 peut entrer
   dans le lot 2, à condition que A2 soit trouvé. Sinon, aucune nouvelle page code dans le lot 2 ; la page d'entrée
   (rang 5) n'est pas le remède.
2. **Rattachements (rang 1)** : un mot-clé est gardé si la page cible répond déjà ou si une section sourcée peut le
   faire, et si les résultats Google montrent la même intention (A9). La demande de changement cite, pour chacun,
   son volume dans 06 et les impressions de la page cible sur la requête ou ses voisines, s'il y en a.
3. **Pages nouvelles (rangs 2 et 4)** : elles entrent si la source de première main existe (A1, A7) et si la
   comparaison des 10 premiers résultats écarte le doublon. Leur ordre suit les impressions par thème ; sous 100
   impressions par thème sur 28 jours, il suit le volume de 06.
4. **Limite** : à J+14, 430 impressions sur 28 jours, 1 clic, dont 38 % sur la loi montagne, soit environ
   7 impressions par autre page. Le relevé J+30 restera mince. La décision repose d'abord sur l'indexation, les
   sources et les volumes de 06 ; les chiffres de la Search Console servent de contrôle, pas de classement.

## 6. À vérifier (sources à lire avant toute rédaction)

| # | Fait | Source à lire |
|---|---|---|
| A1 | Périodicité du contrôle technique (premier contrôle, puis tous les combien) | Légifrance ou textes du contrôle technique (article à identifier) |
| A2 | Voyant qui s'allume avec un code de défaut (P0300, P0401, P2002…) | Notices lues (voyant moteur : elles relient le clignotement à des ratés de combustion, sans citer de code) ; documents admis. EUR-Lex n'est pas dans la liste des sources admises (charte §7.2) : l'admettre demanderait une demande de changement |
| A3 | Sens de P0300, P2002, P0401 et des autres codes | Documents techniques admis (charte §2.2) : bulletins de constructeur, équipementiers, éditeurs d'outils de diagnostic |
| A4 | Emplacement de la prise de diagnostic | Notices des marques de référence |
| A5 | Tableaux de pression des pneus | Notices complètes, génération par génération : C3, 208 (2e génération), Yaris (depuis 2020), Sandero 3, Clio 5 phase 2 ; Fiat 500 et Clio 4 non lues |
| A6 | Liquide de frein : quand le remplacer, par qui | Notices (entretien) ; aucune consigne de faire soi-même |
| A7 | Vibrations, embrayage qui patine, bruit de courroie, boîte de vitesses : situation décrite | Notices des marques de référence ; Sécurité routière |
| A8 | Volumes réels | Search Console (J+30) ; les fourchettes de 06 datent d'octobre 2026 |
| A9 | Intention des requêtes à fort volume jamais relevées : purge frein, purger liquide de frein, diag voiture, diagnostic pour voiture, a quoi sert adblue ; et 10 premiers résultats de G9, G10, G11 face aux pages voisines | Relevé Google, comme `07` (fait depuis la Tunisie : l'ordre peut varier en France) **(non relu)** |
| A10 | Les pages cibles des rattachements répondent-elles déjà ? | Pages en ligne, non relues pour l'étude **(non relu)** |

## 7. Effort indicatif (réécrit, **non relu**)

Les rattachements tiennent en un petit lot : 05, le plan, quelques sections sourcées. Une page nouvelle (contrôle
technique, codes, pannes) pèse plus que les reprises P1 et P4-P5, qui portaient sur des pages déjà en ligne : registre
des sources, paquet de validation, illustration (demande n° 32), captures à 375 × 667 et 1366 × 800, porte de lot et
recette. Le vrai goulot reste les séances de validation de Houssem (journal, « Séances de validation de Houssem »).

## 8. Revue indépendante

Un agent indépendant a relu l'étude le 02/12 : il a recalculé les chiffres depuis 06 et vérifié les règles (01, 02,
03, 09, charte). Verdict : **à corriger**, rien de bloquant, 8 constats importants, 9 mineurs.

**Ce que la revue a changé**
- La page d'entrée `/codes-defaut/` passe du rang 2 au rang 5. Elle n'aide pas l'indexation : les pages codes
  (P0420 comprise, oubliée dans le brouillon) sont déjà explorées et liées depuis le menu, l'accueil et la page voyant
  moteur.
- Deux alertes manquaient : « antipollution à contrôler » (G12, 3 160) et la boîte de vitesses (G13, 2 212).
- G3 passe de 6 320 à 9 480 (« premier controle technique » oublié) et monte au rang 2, devant les codes.
- G4 passe de 6 à 10 mots-clés (11 692) ; son intention « faire soi-même » est signalée.
- Les pages qui recoupent G9, G10 et G11 sont nommées ; la comparaison des 10 premiers résultats est exigée.
- G8 : la règle de génération est appliquée, la C3 ajoutée, la règle « Pas de page par modèle » signalée.
- Une page sans source pour au moins une situation n'est pas rédigeable (et non « sans encadré »).
- Les seuils de J+30 sont fixés, et tout le lot 2 est décidé sur ces données, rangs 1 et 2 compris.
- Les chiffres du §2 portent sur les 507 lignes comptées ; le bloc « Autres » est ajouté ; les écartés sont listés
  avec leurs chiffres ; P242F entre dans G1 ; les lignes mal étiquetées vont vers leur page (G14).
- Les affirmations trop sûres sont corrigées (P0300 et le voyant qui clignote, « sans risque », « source officielle
  simple ») ; EUR-Lex demanderait une demande de changement ; l'effort est réévalué.

**Écarté** : rien. Les 17 constats sont fondés ; chacun a été revérifié dans 06 et les documents cités.

**Non relu** (ajouté ou réécrit après la revue) : le classement du §4 et la recommandation, les seuils du §5,
l'effort du §7, le passage sur les autres blocs et l'électrique (§1), la composition de G14, le mot-clé ajouté à G6,
l'annexe `grappes-lot-2.csv` et `grappes.py`, A9 et A10.

**Reste à vérifier** : A1 à A10 ; aucune source de première main n'a été lue en entier ; le contenu des pages en
ligne n'a pas été relu ; les relevés Google sont faits depuis la Tunisie.
