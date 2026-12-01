# Loi montagne : peut-on dire au lecteur si SA commune est soumise à l'obligation ? (étude de faisabilité)

> **Étude seulement : aucune page ni donnée du site n'est modifiée.** Lot « Étude communes », décidé par Houssem le
> 01/12/2026 vers 17 h 13 (mot pour mot : « Registre des traitements (Recommandé), Étude communes (Recommandé) » ; le
> registre est confié à une autre session). Rédigée le 01/12/2026 par Claude Code.

## 0. Le piège à écarter d'abord

La plupart des jeux de données intitulés « loi montagne » (Cerema, « communes de la loi montagne » au code officiel
géographique 2020-2022, DDT, DREAL) décrivent la **zone de montagne** de la loi n° 85-30 du 9 janvier 1985 (urbanisme,
aides, classement des communes), et non le périmètre de l'obligation d'équipements hivernaux (relevé du chat de pilotage
du 01/12, `releve-chat-pilotage-01-12.md`, point 2). Le texte le confirme : l'article D. 314-8 vise les communes **listées
par arrêté du préfet** « dans les **massifs** mentionnés à l'article 5 de la loi n° 85-30 du 9 janvier 1985 » (relevé du
03/11/2026, `travaux/etape-6/textes/code-de-la-route-d314-8.md`, I) ; les massifs (article 5) ne sont pas la zone de
montagne, et l'obligation ne vaut que dans les communes que l'arrêté liste. Le relevé du 30/11 le montre : 14 départements
des massifs n'ont **aucune** commune soumise. **Ne jamais se servir d'un jeu « zone de montagne »** pour dire à un lecteur
si l'obligation s'applique dans sa commune.

## 1. La question et ce qu'elle vaut

- **Requêtes du périmètre** (`docs/05` v3, vague A, toutes rattachées à `/loi-montagne/` dans `data/plan-du-site.json`) :
  « departement pneu neige obligatoire » et « zone pneu neige obligatoire » (1k–10k, 3 160 chacune) ; « loi montagne
  carte » et « loi montagne communes concernées » (100–1k). Aucune requête « loi montagne + nom d'un département » dans
  `docs/05` ni dans la copie de 06 (`travaux/etape-8/requetes-absentes/propose/06_base_mots_cles_complete_v2.csv`).
- **Search Console** (relevé J+14 du 30/11, journal) : la page loi montagne porte 162 impressions sur 28 jours (38 % du
  site), position 71,3.
- **Ce que la page répond déjà** (en ligne depuis le 30/11, PR #122) : un tableau des 48 départements listés par la
  Sécurité routière, avec pour chacun le périmètre (« tout le département », « communes listées », « aucune commune »),
  l'arrêté en vigueur et un lien vers sa source. Pour **18 départements**, la réponse est complète sans rien ouvrir :
  6 « tout le département » (05, 15, 43, 48, 73, 74) et 12 « aucune commune » ; pour le Gard et l'Hérault, « aucune
  commune », avec des mesures locales ou temporaires possibles (article 2 de leur arrêté). Pour **28 départements**, le
  lecteur doit ouvrir l'arrêté (ou la page de la préfecture) pour trouver sa commune.
- **La page renvoie aussi, « pour trouver une commune précise », à une carte de la Sécurité routière** (« une carte des
  zones où l'équipement est obligatoire », sous le tableau, `src/content/pneus/loi-montagne.md`, ligne 240). Sa date est
  inconnue ; si elle repose sur la liste d'octobre 2022 (§3.2), elle ne montre ni l'arrêté de l'Isère (2026) ni celui des
  Pyrénées-Atlantiques (2023) : voir §6 et §8.

## 2. Ce que dit le texte

Article D. 314-8 du code de la route (décret n° 2020-1264 du 16 octobre 2020 ; version « en vigueur depuis le 01 novembre
2024 », relevée le 03/11/2026, `travaux/etape-6/textes/code-de-la-route-d314-8.md`) : « Dans les massifs mentionnés à
l'article 5 de la loi n° 85-30 […], le préfet de département détermine, par arrêté pris après avis du comité de massif, la
liste des communes » ; obligation du 1er novembre au 31 mars (IV). La Sécurité routière dit aussi que la signalisation (panneau B58 à l'entrée de la zone)
« est nécessaire pour que la mesure soit opposable » (relevé du 03/11, déjà cité sur la page).

## 3. Les sources d'une liste de communes

### 3.1 Les arrêtés eux-mêmes (relevé des 48 départements, 30/11)

Ils sont la seule source de première main pour les 28 départements à communes listées. Le relevé du 30/11
(`releve-lignes.json`) montre :
- **format** : PDF ; **8 notés « scanné » sur 28** (06, 09, 26, 31, 38, 64, 65, 66 ; 11 sur 34 avec 05, 73 et 74) ; notés
  « texte » : l'Ain et le recueil de la Drôme (son arrêté signé est scanné) ; le format n'est pas noté pour la plupart des
  copies de la Sécurité routière ;
- **forme de la liste** : article 1 ou 2, ou annexe ; parfois une carte seule en annexe à côté de la liste (Doubs, Jura,
  Bas-Rhin, Vosges) ; parfois des **communes en partie** (axes, tronçons exclus : Isère, Loire, Ariège, Haute-Saône,
  Pyrénées-Atlantiques, Hautes-Pyrénées, Pyrénées-Orientales, Vaucluse, Territoire de Belfort) ; parfois des codes INSEE
  (Aveyron) ;
- **nombre de communes écrit dans l'arrêté** : seulement 5 départements (04 : 182 ; 09 : 46 ; 70 : 42 ; 81 : 18 ; 84 : 9).

### 3.2 La Sécurité routière (non lue : site injoignable)

Relevé du chat de pilotage du 01/12 : page « Équipements hivernaux : départements et communes » (par département :
arrêté, carte, liste des communes, tronçons exclus, en PDF ; exemple de la Loire, annexes 1-4, 2-3 et 3-2) et page
« Nouveaux équipements hivernaux » (carte « totale » ou « partielle », lien « Liste des communes »). Le relevé du 03/11
(`travaux/etape-6/textes/securite-routiere-equipements-hivernaux.md`) donne ce lien : un fichier
`221022_liste_communes_equipements_hivernaux.xlsx`, **daté d'octobre 2022 par son chemin, jamais lu**. S'il existe encore,
il serait la seule liste nationale ; il précède **au moins deux** arrêtés lus le 30/11 (Pyrénées-Atlantiques, 26/10/2023 ;
Isère, 12/01/2026) ; le Vaucluse (17/10/2022) et le Puy-de-Dôme (11/10/2022) sont du même mois : à vérifier. Il ne peut
donc pas être tenu pour à jour. Le site répond par une page d'erreur dans le Chrome de Houssem (Tunisie) et par une
réponse vide depuis cette session (01/12, 17 h 34, heure de Paris).

### 3.3 Données ouvertes (relevé du chat de pilotage du 01/12, `releve-chat-pilotage-01-12.md`, non relu ici)

| Jeu | Éditeur | Contenu | Licence | Date |
|---|---|---|---|---|
| `l-communes-equipements-neige-001` (data.gouv.fr) | DDT de l'Ain (source géo-IDE) | communes de l'Ain soumises à l'obligation ; SHP, WMS/WFS | Licence Ouverte 2.0 | fichiers du 15/11/2024 selon le relevé ; « mise à jour du 21/09/2021 » selon le résumé d'un moteur de recherche (01/12) : **à vérifier** |
| `fr-200052264-dge-loi-montagne-7` (DataGrandEst) | — | 486 enregistrements | non précisée ; contrainte « Mention obligatoire sur tout support de diffusion : https://www.securite-routiere.gouv.fr » | — |
| `communes-concernees-par-la-loi-montagne` | Région Grand Est | communes | non précisée | mise à jour du 27/11/2026 |
| `routes-soumises-a-lobligation-dequipements-hivernaux-dans-les-hautes-pyrenees` | DDT des Hautes-Pyrénées | des **routes**, pas des communes | Licence Ouverte | 23/11/2021 |

Aucun jeu national de l'obligation sur data.gouv.fr (recherche par l'API, relevé du 01/12 ; la recherche par moteur du
01/12 n'en montre pas non plus). Les jeux du Grand Est disent « loi montagne » : **à vérifier qu'ils décrivent bien
l'obligation d'équipements et non la zone de montagne de 1985** (§0).

### 3.4 Complétude, département par département (34 départements soumis à l'obligation)

Les 14 départements « aucune commune » sont hors de ce tableau : la page leur répond déjà. « Lien » : la source que le
tableau publié relie aujourd'hui. « Format » : celui noté au relevé du 30/11.

| Département | Périmètre (arrêté lu le 30/11) | Arrêté | Lien dans la page | Format |
|---|---|---|---|---|
| Ain (01) | communes listées (art. 2 du rectificatif), nombre non écrit | 2021-07-05, modifié le 2021-09-20, rectifié le 2021-10-18 | préfecture | PDF texte |
| Allier (03) | communes listées « situées en zone Montagne » (Châtel-Montagne, Ferrières-sur-Sichon, La Chabanne, La Guillermie, Laprugne, Lavoine, Saint-Clément, Saint-Nicolas-des-Biefs…), nombre non écrit | 2021-09-28 | Sécurité routière | PDF (format non noté) |
| Alpes-de-Haute-Provence (04) | 182 communes, nombre écrit à l'art. 1 | 2021-09-27 | Sécurité routière | PDF (format non noté) |
| Hautes-Alpes (05) | tout le département | 2021-10-07 | Sécurité routière | PDF scanné |
| Alpes-Maritimes (06) | « sur l'ensemble du territoire des communes suivantes », nombre non écrit | 2021-10-04, modifié le 2022-10-10 | préfecture | PDF scanné |
| Ardèche (07) | communes listées (art. 1 et annexe), nombre non écrit dans l'arrêté (la page dit 169 ; le « 73 » de l'en-tête du recueil était une erreur d'OCR) | 2021-10-01 | préfecture | PDF (format non noté) |
| Ariège (09) | 46 communes, nombre écrit (art. 1) ; exclusions à l'art. 3 (sections de la RN 20 à Albiès, Unac et Verdun, et d'autres voies) | 2021-10-04 | préfecture | PDF scanné |
| Aude (11) | communes listées (art. 1), nombre non écrit | 2021-10-01 | préfecture | PDF (format non noté) |
| Aveyron (12) | communes listées à l'art. 3 (codes INSEE), nombre non écrit | 2021-10-06 | Sécurité routière | PDF (format non noté) |
| Cantal (15) | tout le département | 2021-09-09 | Sécurité routière | PDF (format non noté) |
| Doubs (25) | communes listées (art. 1er, carte en annexe), nombre non écrit | 2021-07-29 | Sécurité routière | PDF (format non noté) |
| Drôme (26) | communes listées (art. 1), nombre non écrit dans l'arrêté ; la page de la préfecture dit « En Drôme, 55 communes sont soumises à cette obligation » | 2021-09-27 | préfecture | PDF scanné |
| Haute-Garonne (31) | communes listées, nombre non écrit | 2021-10-11 | Sécurité routière | PDF scanné |
| Isère (38) | communes listées (art. 2), nombre non écrit, plus des communes sur des axes définis | 2026-01-12 | préfecture | PDF scanné |
| Jura (39) | communes listées (art. 1er, carte en annexe), nombre non écrit | 2021-08-19 | Sécurité routière | PDF (format non noté) |
| Loire (42) | communes listées en annexe 2, périmètre en annexe 1, tronçons exclus à l'art. 3 et en annexe 3 ; nombre non écrit dans l'arrêté (la page dit 193) | 2021-09-28 | préfecture | PDF (format non noté) |
| Haute-Loire (43) | tout le département | 2021-09-16 | préfecture | PDF (format non noté) |
| Lozère (48) | tout le département | 2021-10-15 | préfecture | PDF (format non noté) |
| Moselle (57) | communes listées (art. 1er), nombre non écrit | 2021-09-30 | Sécurité routière | PDF (format non noté) |
| Puy-de-Dôme (63) | communes listées en annexe 2, nombre non écrit dans l'arrêté | 2022-10-11 | préfecture | PDF (format non noté) |
| Pyrénées-Atlantiques (64) | communes et voies listées dans un tableau (art. 1), avec des axes exclus ; nombre non écrit dans l'arrêté (la page dit 29 communes) | 2023-10-26 | préfecture | PDF scanné |
| Hautes-Pyrénées (65) | communes et voies listées (art. 1er), nombre non écrit | 2021-09-28 | préfecture | PDF scanné |
| Pyrénées-Orientales (66) | communes listées en annexe 1, plus les routes qui y donnent accès, nombre non écrit | 2021-10-05, modifié le 2021-10-18 | préfecture | PDF scanné |
| Bas-Rhin (67) | communes listées (art. 1, carte en annexe), nombre non écrit | 2021-10-11 | Sécurité routière | PDF (format non noté) |
| Haut-Rhin (68) | communes listées (art. 1er), nombre non écrit | 2021-10-29 | Sécurité routière | PDF (format non noté) |
| Rhône (69) | communes listées en annexe, nombre non écrit | 2021-10-05 | Sécurité routière | PDF (format non noté) |
| Haute-Saône (70) | 42 communes, nombre écrit (art. 1er) ; exclues : RN 19, RD 57B et RD 96 du PR 6+490 au PR 8+840 (art. 3) | 2021-10-20 | Sécurité routière | PDF (format non noté) |
| Savoie (73) | tout le département | 2021-09-27 | préfecture | PDF scanné |
| Haute-Savoie (74) | tout le département | 2021-09-30 | préfecture | PDF scanné |
| Tarn (81) | 18 communes, nombre écrit (art. 1er) | 2021 (date absente de la copie ; « Arrêté de 2021 », choix de Houssem du 30/11) | préfecture | PDF (format non noté) |
| Var (83) | communes listées (art. 1), nombre non écrit | 2021-09-23 | Sécurité routière | PDF (format non noté) |
| Vaucluse (84) | neuf communes (nombre écrit, art. 1) ; pour trois d'entre elles, seuls l'axe d'accès au Mont Ventoux, la RD 974 et les voies de la station du Mont Serein (art. 2) | 2022-10-17 | Sécurité routière | PDF (format non noté) |
| Vosges (88) | communes listées (art. 1, carte en annexe), nombre non écrit | 2021-09-20 | Sécurité routière | PDF (format non noté) |
| Territoire de Belfort (90) | deux arrêtés, un par massif, communes listées dans chacun ; RD 83 exclue (Vosges, art. 2) | 2021-08-26 (Jura) et 2021-10-04 (Vosges) | Sécurité routière | PDF (format non noté) |

Bilan : **6 départements sont déjà complets** (tout le département) ; **28 demandent une liste** ; aucune liste n'est
disponible sous une forme exploitable et ouverte pour l'ensemble ; une l'est peut-être (Ain), deux portails du Grand Est
sont à éclaircir (licence, objet ; ils couvriraient au plus les quatre départements soumis du Grand Est : 57, 67, 68, 88) ;
tout le reste demanderait de **recopier des listes de PDF**, souvent scannés. Pour 4 départements, la liste se lit dans un
texte modificatif ou dans deux arrêtés (Ain : rectificatif ; Alpes-Maritimes et Pyrénées-Orientales : modificatif ;
Territoire de Belfort : un arrêté par massif).

## 4. Licence et réutilisation

Rien n'est affirmé ici sans source lue. À vérifier : le régime de réutilisation des informations publiques (code des
relations entre le public et l'administration, livre III) appliqué aux arrêtés et à leurs annexes ; les licences des jeux
de §3.3 (Licence Ouverte 2.0 annoncée pour l'Ain ; « non précisée » pour les deux jeux du Grand Est, avec une mention
obligatoire de la Sécurité routière pour DataGrandEst) ; les conditions du fichier de la Sécurité routière.

## 5. Trois options

| | A : statu quo (liens par département) | B : listes de communes dans la page, repliables, sans JavaScript | C : page « communes » à part |
|---|---|---|---|
| Ce que voit le lecteur | le tableau des 48 départements ; pour 28, il ouvre l'arrêté | un bloc « Communes listées » repliable (`details`) par département, sous le tableau | une page dédiée, par département |
| Exactitude | celle de l'arrêté lui-même | dépend de la recopie : un ordre de grandeur de ≈ 2 750 noms (maquette : 743 tirés d'un nombre écrit dans un arrêté ou une page de la préfecture, 2 010 estimés), communes « en partie » difficiles à dire en une ligne | idem B |
| Sources | 49 sources déjà au registre (deux pour le Territoire de Belfort) | les mêmes, plus chaque liste recopiée (validation de Houssem nom par nom, charte §2.2) | idem B |
| Règle « rien recopié à la main » (`CLAUDE.md`, méthode 3) | respectée | **non respectée** sans un fichier de données source (un jeu ouvert existerait pour 1 département, l'Ain, à 5 avec les quatre du Grand Est, sous réserve de leur objet et de leur licence) | idem B |
| Poids et performance (page actuelle et maquette mesurées dans le même passage, 01/12 vers 17 h 45, heure de Paris) | page actuelle : 129 Ko de HTML (25 Ko compressés), 1 025 nœuds, Lighthouse mobile 100 / 100 / 100 (performance, accessibilité, bonnes pratiques), CLS 0, LCP 0,91 à 1,06 s, TBT 0 à 4 ms | +62 Ko de HTML (+14 Ko compressés), 3 863 nœuds ; Lighthouse 99 / 100 / 100, CLS 0, LCP 0,91 à 1,06 s, TBT 92 à 96 ms | une page de plus, légère si une liste par département |
| Premier écran | inchangé | inchangé (premier bloc à ≈ 9 840 px au téléphone, sous un tableau de ≈ 5 760 px ; 4 861 px sur ordinateur) | inchangé |
| Accessibilité | — | `details` natifs, résumé de 44 px ; 28 blocs à parcourir au clavier, après une quinzaine d'écrans au téléphone ; listes longues (plusieurs centaines de noms pour certains départements) | — |
| Structure et règles | aucune | nouveau fichier de données, schéma et contrôles, composant de la charte : **demande de changement** (structure, règle 3) | même intention que `/loi-montagne/` (« communes concernées », « carte ») : **contraire à « une intention = une page »** ; nouvelle adresse au plan : **demande de changement**, risque de cannibalisation |
| Entretien | revue avant chaque 1er novembre (charte §8, déjà notée) : 48 arrêtés à revérifier | idem, plus chaque liste (≈ 2 750 noms) à revérifier chaque année | idem B |
| Effort | nul | très élevé (recopie, OCR, validation) | très élevé, plus une page à faire vivre |

Maquette B : `dist` de `main` copié, 28 blocs `details` ajoutés sous le tableau, avec 2 753 noms **fictifs** : 743 pour
les 9 départements dont un nombre est écrit dans un arrêté ou une page de la préfecture (04, 07, 09, 26, 42, 64, 70, 81,
84), 2 010 **estimés** pour les autres (pour la mesure seulement, sans source) ; Lighthouse par la configuration du dépôt
(`lighthouserc.json`, mobile, 3 passages), page actuelle et maquette dans le même passage. Script hors du dépôt
(scratchpad de la session) ; rien n'est publié.

**Deux pistes écartées** : une colonne « où lire la liste » (article ou annexe, lien direct vers le PDF qui porte la liste,
tiré du relevé) ne recopie aucun nom et aiderait le lecteur ; mais elle change le texte d'une page validée et touche la
décision du 30/11 sur les liens (page de la préfecture d'abord) : option à présenter à Houssem, pas à trancher ici. Une
carte des départements (tout, partiel, aucun) répondrait à « loi montagne carte » ; elle demanderait un fichier de données
et un composant : demande de changement.

## 6. Le risque pour le lecteur : se croire exempté à tort

- **Avec B ou C**, une liste recopiée vieillit ou se trompe sans bruit : un lecteur qui ne trouve pas sa commune conclut
  qu'il n'est pas concerné. C'est le risque le plus grave de l'étude, parce qu'il pousse à rouler sans équipement là où il
  est obligatoire. Il est aggravé par les communes « en partie » (axes, tronçons) : une ligne de liste ne dit pas quelles
  routes.
- **Avec A**, le lecteur lit la liste dans l'arrêté lui-même ; restent trois risques : un arrêté remplacé entre deux revues
  (déjà affiché : « Un arrêté peut changer : la préfecture fait foi » et la date du relevé, au-dessus du tableau) ; la
  mauvaise liste quand le département a un texte modificatif ou deux arrêtés (Ain, Alpes-Maritimes, Pyrénées-Orientales,
  Territoire de Belfort) ; la lecture d'un PDF scanné au téléphone, et les communes concernées « en partie ».
- **La carte de la Sécurité routière** vers laquelle la page renvoie « pour trouver une commune précise » est le risque le
  plus proche : si elle date d'octobre 2022, un lecteur de l'Isère ou des Pyrénées-Atlantiques peut se croire exempté à
  tort. À vérifier en premier (§8) ; si elle est périmée, corriger cette phrase dans un lot validé par Houssem.
- **Dans tous les cas**, la page dit déjà que le panneau B58 annonce l'entrée de la zone et le panneau B59 en marque en
  général la sortie (section « Loi montagne : où et quand faut-il s'équiper ? ») ; c'est le repère sur la route.

## 7. Recommandation

**Garder A (statu quo) pour cette saison**, et ne lancer ni B ni C :
1. A répond déjà, sans rien ouvrir, à 18 départements sur 48 (plus le Gard et l'Hérault, avec leurs mesures possibles),
   et donne pour les 28 autres le document qui fait foi.
2. B et C reposeraient sur une recopie à la main de listes de PDF souvent scannés : contraire à la règle « rien recopié à
   la main », sans source ouverte pour la plupart des départements, et dangereuse pour le lecteur si la liste vieillit.
3. C est en outre contraire à « une intention = une page » (même requêtes que `/loi-montagne/`).

**Ce qui pourrait changer la recommandation** (à revoir avec la prochaine revue de la page, le 10/05/2027 au plus tard,
puis avant le 1er novembre 2027) : un jeu
national ouvert et daté de l'obligation (fichier de la Sécurité routière à jour, ou jeu sur data.gouv.fr), sous une licence
qui permet la réutilisation ; alors une option B **générée** depuis ce fichier (jamais recopiée) deviendrait possible, par
une demande de changement (données, schéma, contrôles, composant).

**Petit complément possible sans demande de changement** (texte d'une page validée, donc dans un lot avec la validation
de Houssem) : une phrase sous le tableau qui dit comment trouver sa commune dans l'arrêté (« la liste est à l'article 1 ou
en annexe ; si l'arrêté a été modifié ou rectifié, lisez la liste du dernier texte ; certaines communes ne sont concernées
que sur certaines routes »), et la vérification de la carte de la Sécurité routière (§6). À proposer seulement si Houssem
le veut ; aucune demande de changement n'est rédigée, puisque la recommandation ne touche ni le périmètre ni la structure.
**Proposé pour les « Idées reportées » du journal** (après la validation de Houssem) : « Loi montagne, liste des communes :
option B générée depuis un jeu national ouvert de l'obligation (Sécurité routière ou data.gouv.fr), par une demande de
changement, si un tel jeu existe, daté et réutilisable ; réexamen à la revue de la page. »

## 8. Ce que je n'ai pas pu joindre (à vérifier par le chat de pilotage)

- **securite-routiere.gouv.fr** (réponse vide le 01/12 à 17 h 34, heure de Paris ; hôte déjà ouvert) : **en premier, la date
  et la source de la carte « des zones où l'équipement est obligatoire »** vers laquelle la page renvoie (§1, §6) ; contenu,
  format et date des pages « Équipements hivernaux : départements et communes » et « Nouveaux équipements hivernaux » ;
  existence, date, contenu et conditions du fichier `221022_liste_communes_equipements_hivernaux.xlsx` ou de son
  successeur ; date des arrêtés du Vaucluse et du Puy-de-Dôme par rapport à ce fichier.
- **www.data.gouv.fr** (hôte non ouvert, aucune requête faite) : les quatre jeux de §3.3, leur licence, leur date (écart
  pour l'Ain : 15/11/2024 ou 21/09/2021), leur objet exact (obligation ou zone de montagne).
- **DataGrandEst** et **portail de la Région Grand Est** (hôtes non ouverts) : licence, objet, départements couverts
  (le Grand Est compte quatre départements soumis à l'obligation : 57, 67, 68, 88).
- **www.legifrance.gouv.fr** (vérification anti-robot) : livre III du code des relations entre le public et l'administration
  (réutilisation des informations publiques). L'article D. 314-8 est déjà relevé (version du 01/11/2024, relevé du 03/11).
- Chiffre de « 4 173 communes » concernées vu dans des résultats de recherche (sources secondaires, sans date) : **à ne
  pas utiliser**.

## 9. Revue indépendante (une seule, 01/12/2026)

Relecteur sans contexte de la rédaction, qui a reçu l'étude, les données du dépôt et les règles, sans conclusion ; aucune
requête réseau. **Verdict : « à corriger », aucun point bloquant** ; la recommandation (A, ni B ni C) « découle bien des
faits ». Corrigé après la revue (non relu) : position des blocs de la maquette (≈ 9 840 px, non 3 514 px) ; nombre de PDF
scannés (8 sur 28) et notés texte (Ain, Drôme) ; fichier de la Sécurité routière antérieur à « au moins deux » arrêtés ;
nombre de noms de la maquette présenté comme une estimation (743 tirés d'un nombre écrit, 2 010 estimés) ; jeux ouverts
« de 1 à 5 départements » ; renvoi de la page vers la carte de la Sécurité routière ajouté (§1, §6, §8) ; risques de A
complétés (textes modificatifs, PDF scannés) et phrase proposée au §7 complétée ; « 18 départements, plus le Gard et
l'Hérault » ; relevé du D. 314-8 du 03/11 cité au §0 et au §2 (« massifs » de l'article 5, « comité de massif ») et retiré du
§8 ; affirmations non sourcées du §0 retirées ; page actuelle remesurée dans le même passage que la maquette ; colonne
« Arrêté » du §3.4 complétée ; deux pistes écartées ajoutées (« où lire la liste », carte des départements) ; note proposée
pour les « Idées reportées » ; 49 sources au registre ; heures en heure de Paris ; relevé du chat de pilotage du 01/12 versé
au dépôt (`releve-chat-pilotage-01-12.md`).
