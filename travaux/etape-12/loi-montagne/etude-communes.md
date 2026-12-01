# Loi montagne : peut-on dire au lecteur si SA commune est soumise à l'obligation ? (étude de faisabilité)

> **Étude seulement : aucune page ni donnée du site n'est modifiée.** Lot « Étude communes », décidé par Houssem le
> 01/12/2026 vers 17 h 13 (mot pour mot : « Registre des traitements (Recommandé), Étude communes (Recommandé) » ; le
> registre est confié à une autre session). Rédigée le 01/12/2026 par Claude Code.

## 0. Le piège à écarter d'abord

La plupart des jeux de données intitulés « loi montagne » (Cerema, « communes de la loi montagne » au code officiel
géographique 2020-2022, DDT, DREAL) décrivent la **zone de montagne** de la loi n° 85-30 du 9 janvier 1985 (urbanisme,
aides, classement des communes). Ce n'est **pas** le périmètre de l'obligation d'équipements hivernaux, fixé
département par département par arrêté du préfet (article D. 314-8 du code de la route). **Ne jamais s'en servir** pour
dire à un lecteur si l'obligation s'applique dans sa commune : une commune peut être en zone de montagne sans être
soumise à l'obligation (le Gard, l'Hérault ou la Corrèze ont des communes de montagne et aucune commune soumise), et
l'inverse se lit aussi dans les arrêtés (communes listées « sur certains axes » seulement). Mise en garde du relevé du
chat de pilotage du 01/12.

## 1. La question et ce qu'elle vaut

- **Requêtes du périmètre** (`docs/05` v3, vague A, toutes rattachées à `/loi-montagne/` dans `data/plan-du-site.json`) :
  « departement pneu neige obligatoire » et « zone pneu neige obligatoire » (1k–10k, 3 160 chacune) ; « loi montagne
  carte » et « loi montagne communes concernées » (100–1k). Aucune requête « loi montagne + nom d'un département » dans
  05 ni 06 (relevé du chat de pilotage du 01/12).
- **Search Console** (relevé J+14 du 30/11, journal) : la page loi montagne porte 162 impressions sur 28 jours (38 % du
  site), position 71,3.
- **Ce que la page répond déjà** (en ligne depuis le 30/11, PR #122) : un tableau des 48 départements listés par la
  Sécurité routière, avec pour chacun le périmètre (« tout le département », « communes listées », « aucune commune »),
  l'arrêté en vigueur et un lien vers sa source. Pour **20 départements**, la réponse est complète sans rien ouvrir :
  6 « tout le département » (05, 15, 43, 48, 73, 74) et 14 « aucune commune ». Pour **28 départements**, le lecteur doit
  ouvrir l'arrêté (ou la page de la préfecture) pour trouver sa commune.

## 2. Ce que dit le texte

Article D. 314-8 du code de la route (décret n° 2020-1264 du 16 octobre 2020) : obligation du 1er novembre au 31 mars dans
les communes listées par arrêté du préfet de département, dans les massifs. Relevé du chat de pilotage du 01/12 : la liste
est arrêtée par le préfet après avis du comité de massif (**à revérifier sur la version en vigueur** : Légifrance n'est
pas lisible depuis cette session). La Sécurité routière dit aussi que la signalisation (panneau B58 à l'entrée de la zone)
« est nécessaire pour que la mesure soit opposable » (relevé du 03/11, déjà cité sur la page).

## 3. Les sources d'une liste de communes

### 3.1 Les arrêtés eux-mêmes (relevé des 48 départements, 30/11)

Ils sont la seule source de première main pour les 28 départements à communes listées. Le relevé du 30/11
(`releve-lignes.json`) montre :
- **format** : PDF, souvent **scannés** (10 notés « scanné » sur 28 ; le format n'est pas noté pour la plupart des copies de
  la Sécurité routière) ; un seul noté « texte » (Ain) ;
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
il serait la seule liste nationale ; il précède au moins trois arrêtés lus le 30/11 (Vaucluse, 17/10/2022 ; Pyrénées-
Atlantiques, 26/10/2023 ; Isère, 12/01/2026) : il ne peut donc pas être tenu pour à jour. Le site répond par une page
d'erreur dans le Chrome de Houssem (Tunisie) et par une réponse vide depuis cette session (01/12, 16 h 34 UTC).

### 3.3 Données ouvertes (relevé du chat de pilotage du 01/12, non relu ici)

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
| Ain (01) | communes listées (art. 2 du rectificatif), nombre non écrit | 2021-07-05 | préfecture | PDF texte |
| Allier (03) | communes listées « situées en zone Montagne » (Châtel-Montagne, Ferrières-sur-Sichon, La Chabanne, La Guillermie, Laprugne, Lavoine, Saint-Clément, Saint-Nicolas-des-Biefs…), nombre non écrit | 2021-09-28 | Sécurité routière | PDF (format non noté) |
| Alpes-de-Haute-Provence (04) | 182 communes, nombre écrit à l'art. 1 | 2021-09-27 | Sécurité routière | PDF (format non noté) |
| Hautes-Alpes (05) | tout le département | 2021-10-07 | Sécurité routière | PDF scanné |
| Alpes-Maritimes (06) | « sur l'ensemble du territoire des communes suivantes », nombre non écrit | 2021-10-04 | préfecture | PDF scanné |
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
| Pyrénées-Orientales (66) | communes listées en annexe 1, plus les routes qui y donnent accès, nombre non écrit | 2021-10-05 | préfecture | PDF scanné |
| Bas-Rhin (67) | communes listées (art. 1, carte en annexe), nombre non écrit | 2021-10-11 | Sécurité routière | PDF (format non noté) |
| Haut-Rhin (68) | communes listées (art. 1er), nombre non écrit | 2021-10-29 | Sécurité routière | PDF (format non noté) |
| Rhône (69) | communes listées en annexe, nombre non écrit | 2021-10-05 | Sécurité routière | PDF (format non noté) |
| Haute-Saône (70) | 42 communes, nombre écrit (art. 1er) ; exclues : RN 19, RD 57B et RD 96 du PR 6+490 au PR 8+840 (art. 3) | 2021-10-20 | Sécurité routière | PDF (format non noté) |
| Savoie (73) | tout le département | 2021-09-27 | préfecture | PDF scanné |
| Haute-Savoie (74) | tout le département | 2021-09-30 | préfecture | PDF scanné |
| Tarn (81) | 18 communes, nombre écrit (art. 1er) | ? | préfecture | PDF (format non noté) |
| Var (83) | communes listées (art. 1), nombre non écrit | 2021-09-23 | Sécurité routière | PDF (format non noté) |
| Vaucluse (84) | neuf communes (nombre écrit, art. 1) ; pour trois d'entre elles, seuls l'axe d'accès au Mont Ventoux, la RD 974 et les voies de la station du Mont Serein (art. 2) | 2022-10-17 | Sécurité routière | PDF (format non noté) |
| Vosges (88) | communes listées (art. 1, carte en annexe), nombre non écrit | 2021-09-20 | Sécurité routière | PDF (format non noté) |
| Territoire de Belfort (90) | deux arrêtés, un par massif, communes listées dans chacun ; RD 83 exclue (Vosges, art. 2) | 2021-08-26 | Sécurité routière | PDF (format non noté) |

Bilan : **6 départements sont déjà complets** (tout le département) ; **28 demandent une liste** ; aucune liste n'est
disponible sous une forme exploitable et ouverte pour l'ensemble ; une seule l'est peut-être (Ain), deux portails du Grand
Est sont à éclaircir (licence, objet) ; tout le reste demanderait de **recopier des listes de PDF**, souvent scannés.

## 4. Licence et réutilisation

Rien n'est affirmé ici sans source lue. À vérifier : le régime de réutilisation des informations publiques (code des
relations entre le public et l'administration, livre III) appliqué aux arrêtés et à leurs annexes ; les licences des jeux
de §3.3 (Licence Ouverte 2.0 annoncée pour l'Ain ; « non précisée » pour les deux jeux du Grand Est, avec une mention
obligatoire de la Sécurité routière pour DataGrandEst) ; les conditions du fichier de la Sécurité routière.

## 5. Trois options

| | A : statu quo (liens par département) | B : listes de communes dans la page, repliables, sans JavaScript | C : page « communes » à part |
|---|---|---|---|
| Ce que voit le lecteur | le tableau des 48 départements ; pour 28, il ouvre l'arrêté | un bloc « Communes listées » repliable (`details`) par département, sous le tableau | une page dédiée, par département |
| Exactitude | celle de l'arrêté lui-même | dépend de la recopie : ≈ 2 750 noms au moins (maquette), communes « en partie » difficiles à dire en une ligne | idem B |
| Sources | 48 sources déjà au registre | les mêmes, plus chaque liste recopiée (validation de Houssem nom par nom, charte §2.2) | idem B |
| Règle « rien recopié à la main » (`CLAUDE.md`, méthode 3) | respectée | **non respectée** sans un fichier de données source (un jeu ouvert n'existe que pour 1 à 3 départements) | idem B |
| Poids et performance (maquette mesurée le 01/12) | page actuelle : 129 Ko de HTML (25 Ko compressés), 1 025 nœuds, Lighthouse mobile 100 / 100 / 100, TBT 0 à 46 ms | +62 Ko de HTML (+14 Ko compressés), 3 863 nœuds ; Lighthouse 99 / 100 / 100 (performance, accessibilité, bonnes pratiques), CLS 0 à 0,002, LCP 0,90 à 0,93 s, TBT 95 à 138 ms | une page de plus, légère si une liste par département |
| Premier écran | inchangé | inchangé (blocs sous le tableau, à 3 514 px au téléphone) | inchangé |
| Accessibilité | — | `details` natifs, résumé de 44 px ; 28 blocs à parcourir au clavier ; listes longues (jusqu'à ≈ 350 noms) | — |
| Structure et règles | aucune | nouveau fichier de données, schéma et contrôles, composant de la charte : **demande de changement** (structure, règle 3) | même intention que `/loi-montagne/` (« communes concernées », « carte ») : **contraire à « une intention = une page »** ; nouvelle adresse au plan : **demande de changement**, risque de cannibalisation |
| Entretien | revue avant chaque 1er novembre (charte §8, déjà notée) : 48 arrêtés à revérifier | idem, plus chaque liste (≈ 2 750 noms) à revérifier chaque année | idem B |
| Effort | nul | très élevé (recopie, OCR, validation) | très élevé, plus une page à faire vivre |

Maquette B : `dist` de `main` copié, 28 blocs `details` ajoutés sous le tableau, avec 2 753 noms **fictifs** (nombres :
ceux écrits dans un arrêté ou une page de la préfecture au relevé du 30/11, sinon estimés pour la mesure seulement) ;
Lighthouse par la configuration du dépôt (`lighthouserc.json`, mobile, 3 passages). Script hors du dépôt (scratchpad de
la session) ; rien n'est publié.

## 6. Le risque pour le lecteur : se croire exempté à tort

- **Avec B ou C**, une liste recopiée vieillit ou se trompe sans bruit : un lecteur qui ne trouve pas sa commune conclut
  qu'il n'est pas concerné. C'est le risque le plus grave de l'étude, parce qu'il pousse à rouler sans équipement là où il
  est obligatoire. Il est aggravé par les communes « en partie » (axes, tronçons) : une ligne de liste ne dit pas quelles
  routes.
- **Avec A**, le lecteur lit la liste dans l'arrêté lui-même ; le risque se limite à un arrêté remplacé entre deux revues,
  déjà affiché (« Un arrêté peut changer : la préfecture fait foi » et la date du relevé, au-dessus du tableau).
- **Dans tous les cas**, la page dit déjà que le panneau B58 annonce l'entrée de la zone et le panneau B59 en marque en
  général la sortie (section « Loi montagne : où et quand faut-il s'équiper ? ») ; c'est le repère sur la route.

## 7. Recommandation

**Garder A (statu quo) pour cette saison**, et ne lancer ni B ni C :
1. A répond déjà, sans rien ouvrir, à 20 départements sur 48, et donne pour les 28 autres le document qui fait foi.
2. B et C reposeraient sur une recopie à la main de listes de PDF souvent scannés : contraire à la règle « rien recopié à
   la main », sans source ouverte pour la plupart des départements, et dangereuse pour le lecteur si la liste vieillit.
3. C est en outre contraire à « une intention = une page » (même requêtes que `/loi-montagne/`).

**Ce qui pourrait changer la recommandation** (à revoir avant le 1er novembre 2027, avec la revue de la page) : un jeu
national ouvert et daté de l'obligation (fichier de la Sécurité routière à jour, ou jeu sur data.gouv.fr), sous une licence
qui permet la réutilisation ; alors une option B **générée** depuis ce fichier (jamais recopiée) deviendrait possible, par
une demande de changement (données, schéma, contrôles, composant).

**Petit complément possible sans demande de changement** (texte d'une page validée, donc dans un lot avec la validation
de Houssem) : une phrase sous le tableau qui dit comment trouver sa commune dans l'arrêté (« la liste est à l'article 1 ou
en annexe ; certaines communes ne sont concernées que sur certaines routes »). À proposer seulement si Houssem le veut ;
aucune demande de changement n'est rédigée, puisque la recommandation ne touche ni le périmètre ni la structure.

## 8. Ce que je n'ai pas pu joindre (à vérifier par le chat de pilotage)

- **securite-routiere.gouv.fr** (réponse vide le 01/12 à 16 h 34 UTC ; hôte déjà ouvert) : contenu, format et date des pages
  « Équipements hivernaux : départements et communes » et « Nouveaux équipements hivernaux » ; existence, date, contenu et
  conditions du fichier `221022_liste_communes_equipements_hivernaux.xlsx` ou de son successeur.
- **www.data.gouv.fr** (hôte non ouvert, aucune requête faite) : les quatre jeux de §3.3, leur licence, leur date (écart
  pour l'Ain : 15/11/2024 ou 21/09/2021), leur objet exact (obligation ou zone de montagne).
- **DataGrandEst** et **portail de la Région Grand Est** (hôtes non ouverts) : licence, objet, départements couverts
  (le Grand Est compte quatre départements soumis à l'obligation : 57, 67, 68, 88).
- **www.legifrance.gouv.fr** (vérification anti-robot) : version en vigueur de l'article D. 314-8 (« après avis du comité de
  massif ») et livre III du code des relations entre le public et l'administration.
- Chiffre de « 4 173 communes » concernées vu dans des résultats de recherche (sources secondaires, sans date) : **à ne
  pas utiliser**.
