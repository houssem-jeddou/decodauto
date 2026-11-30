# Paquet de validation du lot loi montagne (audit n° 2, P3 et P3b)

> **Validé par Houssem le 30/11/2026 à 18 h 57, sur le texte exact de ce paquet** (transmis par le chat de pilotage) :
> - **A** : « Valider les 48 lignes », avec une réserve : le chat de pilotage rouvre les deux liens de la Corse
>   (`2A-ap.pdf`, `2B-ap.pdf`) avant la fusion ;
> - **B** : légende du B26 « telle quelle », sans « sans remorque » (pièce : article D. 314-8 publié au Journal officiel du
>   18/10/2020, voir B) ;
> - **C** : « Valider les 4 reprises » (lignes 151, 153, 177 et étape 1), la ligne 151 dans sa version longue ;
> - **D** : « Valider la ligne 4 », texte YAML de 2.4 tel quel : posé dans `src/content/pneus/loi-montagne.md`, empreinte
>   recalculée et posée ensuite (`e15ff775…c1b2`), contrôles verts.
>
> Rien n'est fusionné : Houssem décide de la fusion de la PR #122 après la vérification des liens de la Corse.
> Relevé : `releve.md`, `releve-lignes.json`, `passage2-pistes.md` ; conception : `conception.md`.

## A. Les 48 lignes du tableau, avec leurs sources (à valider)

Relevé fait le 30/11/2026 par le chat de pilotage dans le navigateur du PC de Houssem (arrêtés lus en entier, sur le site
de la préfecture ou dans la copie publiée par la Sécurité routière) ; recherche d'un arrêté plus récent par Claude (moteur
de recherche seulement), pistes vérifiées par le chat de pilotage. Règles appliquées (décisions de Houssem du 30/11) : lien
de la préfecture d'abord (page, ou PDF ou recueil qui publie l'arrêté lu), sinon copie de la Sécurité routière ; nombre de
communes seulement s'il est écrit dans l'arrêté ; jour illisible, la cellule dit le mois ; date absente, « arrêté publié
le … » ; recueils des actes administratifs non consultés. Contrôle interne (non publié) : 48 départements moins 14
« aucune commune » = 34, le nombre que donnent la Sécurité routière et Service-public (non lus en source officielle).

Ordre du tableau publié : numéro du département (Corse entre 19 et 21). Colonne « Source » : « préfecture » (13 pages,
5 PDF ou recueils, soit 18 lignes) ou « Sécurité routière » (30 lignes, dont deux liens pour le Territoire de Belfort).

| Département | Obligation (affichée) | Arrêté (affiché) | Source (lien du tableau, id au registre) | Vérification d'un arrêté plus récent | Extrait (article qui fixe le périmètre) | Lu le |
|---|---|---|---|---|---|---|
| Ain (01) | Communes listées | Arrêté du 05/07/2021, modifié le 20/09/2021 et rectifié le 18/10/2021 | [préfecture](https://www.ain.gouv.fr/Actions-de-l-Etat/Securite-et-education-routieres.-transports-et-deplacements/Infrastructures-routieres-et-transports/Transports-et-deplacements/Obligation-d-equipement-de-certains-vehicules-en-periode-hivernale) (`prefecture-ain-equipements-hivernaux`) | page de la préfecture : Modifié par l'AP du 20/09/2021 (remplace les articles 1 et 2), rectifié par l'AP du 18/10/2021 (liste des communes). Page mise à jour le 27/10/2026, qui ne publie que ces trois arrêtés et un communiqué du 23/10/2026 ; recueils non consultés. | « Le nom des communes du département de l'Ain sur lesquelles des obligations d'équipement des véhicules en circulation s'appliquent en période hivernale est listé ci-dessous » | 2026-11-30T16:27 |
| Allier (03) | Communes listées | Arrêté du 28/09/2021 | [Sécurité routière](https://www.securite-routiere.gouv.fr/sites/default/files/2021-12/03-ap.pdf) (`securite-routiere-arrete-allier-equipements-hivernaux`) | liste de la Sécurité routière consultée le 30/11/2026 ; aucun arrêté plus récent trouvé (recherche web et pistes vérifiées le 30/11/2026) | « L'équipement des véhicules de catégories M1 à M3 et N1 à N3 (...) en période hivernale est obligatoire pour les communes situées en zone Montagne ci-après » | 2026-11-30, entre 16 h 45 et 17 h 20 (copies de la Sécurité routière) |
| Alpes-de-Haute-Provence (04) | 182 communes listées | Arrêté du 27/09/2021 | [Sécurité routière](https://www.securite-routiere.gouv.fr/sites/default/files/2021-12/04-ap.pdf) (`securite-routiere-arrete-alpes-de-haute-provence-equipements-hivernaux`) | liste de la Sécurité routière consultée le 30/11/2026 ; aucun arrêté plus récent trouvé (recherche web et pistes vérifiées le 30/11/2026) | « l'obligation d'équipement de certains véhicules, prévue par le décret n°2020-1264 du 16 octobre 2020, s'appliquera sur les 182 communes suivantes » | 2026-11-30, entre 16 h 45 et 17 h 20 (copies de la Sécurité routière) |
| Hautes-Alpes (05) | Tout le département | Arrêté du 07/10/2021 | [Sécurité routière](https://www.securite-routiere.gouv.fr/sites/default/files/2021-12/05-ap.pdf) (`securite-routiere-arrete-hautes-alpes-equipements-hivernaux`) | liste de la Sécurité routière consultée le 30/11/2026 ; aucun arrêté plus récent trouvé (recherche web et pistes vérifiées le 30/11/2026) | « l'obligation d'équipement des véhicules en circulation (...) s'applique sur toutes les communes et axes routiers du département durant la période hivernale » | 2026-11-30, entre 16 h 45 et 17 h 20 (copies de la Sécurité routière) |
| Alpes-Maritimes (06) | Communes listées | Arrêté du 04/10/2021, modifié le 10/10/2022 | [préfecture](https://www.alpes-maritimes.gouv.fr/Actions-de-l-Etat/Securite-routiere-et-deplacements/La-Securite-Routiere/Obligation-d-equipement-de-certains-vehicules-en-periode-hivernale/Obligation-d-equipement-de-certains-vehicules-en-periode-hivernale) (`prefecture-alpes-maritimes-equipements-hivernaux`) | page de la préfecture : Article 1 remplacé par l'AP n° 59/2022 du 10/10/2022 (tampon « Nice, le 10 OCT. 2022 », lu sur l'image le 30/11), effet au 1er novembre 2022. Page mise à jour le 03/11/2026, qui ne publie que ces deux arrêtés. | « l'obligation d'équipement de certains véhicules, prévue par le décret n°2020-1264 précité, est applicable sur l'ensemble du territoire des communes suivantes » | 2026-11-30T16:28 |
| Ardèche (07) | Communes listées | Arrêté du 01/10/2021 | [préfecture](https://www.ardeche.gouv.fr/Actions-de-l-Etat/Transports.-deplacements-et-securite-routiere/Securite-routiere-et-circulation/Obligation-d-equipement-de-certains-vehicules-en-periode-hivernale) (`prefecture-ardeche-equipements-hivernaux`) | page de la préfecture : Page qui publie l'AP du 1er octobre 2021 (date de mise à jour non affichée). | « Le port ou la détention, en période hivernale, des dispositifs prévus par le décret n°2020-1264 (...) s'applique sur les axes routiers des communes d'Ardèche mentionnées » | 2026-11-30, entre 16 h 45 et 17 h 20 (copies de la Sécurité routière) |
| Ariège (09) | 46 communes listées, sauf certaines voies | Arrêté du 04/10/2021 | [préfecture](https://www.ariege.gouv.fr/Publications/Espace-presse/Communiques-de-presse/Tournee-de-prevention-Bon-ete-bons-reflexes-sante/Conduite-hivernale-s-equiper-pour-rouler-en-toute-securite) (`prefecture-ariege-equipements-hivernaux`) | page de la préfecture : Page mise à jour le 29/01/2026 qui publie l'AP du 04/10/2021 ; liste SR : même arrêté. | « Cette obligation s'applique sur les 46 communes du massif des Pyrénées dont la liste et la carte sont annexées au présent arrêté. » | 2026-11-30, entre 16 h 45 et 17 h 20 (copies de la Sécurité routière) |
| Aude (11) | Communes listées | Arrêté du 01/10/2021 | [préfecture](https://www.aude.gouv.fr/Actions-de-l-Etat/Transport-deplacement-et-securite-routiere/Securite-routiere/Actualites/Rappel-obligation-d-equipements-en-periode-hivernale-du-1er-novembre-au-31-mars) (`prefecture-aude-equipements-hivernaux`) | page de la préfecture : Page mise à jour le 13/11/2026 qui publie « Arrêté préfectoral du 1er octobre 2021 » ; liste SR : même arrêté. | « L'équipement de certains véhicules en période hivernale est obligatoire pour les communes suivantes » | 2026-11-30, entre 16 h 45 et 17 h 20 (copies de la Sécurité routière) |
| Aveyron (12) | Communes listées | Arrêté du 06/10/2021 | [Sécurité routière](https://www.securite-routiere.gouv.fr/sites/default/files/2021-12/12-ap.pdf) (`securite-routiere-arrete-aveyron-equipements-hivernaux`) | liste de la Sécurité routière consultée le 30/11/2026 ; aucun arrêté plus récent trouvé (recherche web et pistes vérifiées le 30/11/2026) | « L'équipement des véhicules de catégories M1, M2, M3, N1, N2 et N3 (...) est obligatoire pour les communes dont la liste est mentionnée à l'article 3 » | 2026-11-30, entre 16 h 45 et 17 h 20 (copies de la Sécurité routière) |
| Cantal (15) | Tout le département | Arrêté du 09/09/2021 | [Sécurité routière](https://www.securite-routiere.gouv.fr/sites/default/files/2021-12/15-ap.pdf) (`securite-routiere-arrete-cantal-equipements-hivernaux`) | liste de la Sécurité routière consultée le 30/11/2026 ; aucun arrêté plus récent trouvé (recherche web et pistes vérifiées le 30/11/2026) ; AP 2022-443 temporaire (avril 2022), piste 2023-99 introuvable, probablement temporaire | « L'équipement des véhicules de catégories M1 à M3 et N1 à N3 en période hivernale est obligatoire sur l'ensemble des communes situées dans le Cantal. » | 2026-11-30, entre 16 h 45 et 17 h 20 (copies de la Sécurité routière) |
| Corrèze (19) | Aucune commune | Arrêté du 06/10/2021 | [Sécurité routière](https://www.securite-routiere.gouv.fr/sites/default/files/2021-12/19-ap.pdf) (`securite-routiere-arrete-correze-equipements-hivernaux`) | liste de la Sécurité routière consultée le 30/11/2026 ; aucun arrêté plus récent trouvé (recherche web et pistes vérifiées le 30/11/2026) | « Aucune commune du département de la Corrèze n'est soumise à l'obligation d'équipement de certains véhicules en période hivernale (...) » | 2026-11-30, entre 16 h 45 et 17 h 20 (copies de la Sécurité routière) |
| Corse-du-Sud (2A) | Aucune commune | Arrêté du 29/10/2021 | [Sécurité routière](https://www.securite-routiere.gouv.fr/sites/default/files/2021-12/2a-ap.pdf) (`securite-routiere-arrete-corse-du-sud-equipements-hivernaux`) | liste de la Sécurité routière consultée le 30/11/2026 ; aucun arrêté plus récent trouvé (recherche web et pistes vérifiées le 30/11/2026) | « Aucune commune du département de Corse-du-Sud n'est soumise à l'obligation d'équipement de certains véhicules en période hivernale (...) » | 2026-11-30, entre 16 h 45 et 17 h 20 (copies de la Sécurité routière) |
| Haute-Corse (2B) | Aucune commune | Arrêté du 23/11/2021 | [Sécurité routière](https://www.securite-routiere.gouv.fr/sites/default/files/2021-12/2b-ap.pdf) (`securite-routiere-arrete-haute-corse-equipements-hivernaux`) | liste de la Sécurité routière consultée le 30/11/2026 ; aucun arrêté plus récent trouvé (recherche web et pistes vérifiées le 30/11/2026) | « Aucune commune du département de la Haute-Corse n'est soumise à l'obligation d'équipement de certains véhicules en période hivernale (...) » | 2026-11-30, entre 16 h 45 et 17 h 20 (copies de la Sécurité routière) |
| Côte-d'Or (21) | Aucune commune | Arrêté du 04/10/2021 | [Sécurité routière](https://www.securite-routiere.gouv.fr/sites/default/files/2021-12/21-ap.pdf) (`securite-routiere-arrete-cote-dor-equipements-hivernaux`) | liste de la Sécurité routière consultée le 30/11/2026 ; aucun arrêté plus récent trouvé (recherche web et pistes vérifiées le 30/11/2026) | « Aucune commune du département de la Côte-d'Or n'est soumise à l'obligation d'équipement de certains véhicules en période hivernale (...) » | 2026-11-30, entre 16 h 45 et 17 h 20 (copies de la Sécurité routière) |
| Creuse (23) | Aucune commune | Arrêté du 20/09/2021 | [Sécurité routière](https://www.securite-routiere.gouv.fr/sites/default/files/2021-12/23-ap.pdf) (`securite-routiere-arrete-creuse-equipements-hivernaux`) | liste de la Sécurité routière consultée le 30/11/2026 ; aucun arrêté plus récent trouvé (recherche web et pistes vérifiées le 30/11/2026) | « Aucune commune du département de la Creuse n'est soumise à l'obligation d'équipement de certains véhicules en période hivernale (...) » | 2026-11-30, entre 16 h 45 et 17 h 20 (copies de la Sécurité routière) |
| Doubs (25) | Communes listées | Arrêté du 29/07/2021 | [Sécurité routière](https://www.securite-routiere.gouv.fr/sites/default/files/2021-12/25-ap.pdf) (`securite-routiere-arrete-doubs-equipements-hivernaux`) | liste de la Sécurité routière consultée le 30/11/2026 ; aucun arrêté plus récent trouvé (recherche web et pistes vérifiées le 30/11/2026) | « Les communes du département du Doubs sur lesquelles des obligations d'équipement des véhicules en circulation s'appliquent en période hivernale sont » | 2026-11-30, entre 16 h 45 et 17 h 20 (copies de la Sécurité routière) |
| Drôme (26) | Communes listées | Arrêté du 27/09/2021 | [préfecture](https://www.drome.gouv.fr/Actions-de-l-Etat/Securite-et-protection-des-personnes/Securite-routiere/Communication-et-actions-locales/Equipements-obligatoires-en-periode-hivernale) (`prefecture-drome-equipements-hivernaux`) | page de la préfecture : Aucune modification trouvée ; page mise à jour le 03/11/2026, qui ne publie que cet arrêté (version signée scannée) ; recueils depuis non consultés. | « Les communes du département de la Drôme sur lesquelles des obligations d'équipement des véhicules en circulation s'appliquent en période hivernale (...) sont » | 2026-11-30T16:30 |
| Gard (30) | Aucune commune (mesures locales possibles) | Arrêté du 23/09/2021 | [Sécurité routière](https://www.securite-routiere.gouv.fr/sites/default/files/2021-12/30-ap.pdf) (`securite-routiere-arrete-gard-equipements-hivernaux`) | liste de la Sécurité routière consultée le 30/11/2026 ; aucun arrêté plus récent trouvé (recherche web et pistes vérifiées le 30/11/2026) | « l'obligation générale de détenir des équipements spéciaux en période hivernale ne s'appliquera sur aucune des 84 communes du Gard appartenant au périmètre du Massif Central » | 2026-11-30, entre 16 h 45 et 17 h 20 (copies de la Sécurité routière) |
| Haute-Garonne (31) | Communes listées | Arrêté du 11/10/2021 | [Sécurité routière](https://www.securite-routiere.gouv.fr/sites/default/files/2021-12/31-ap.pdf) (`securite-routiere-arrete-haute-garonne-equipements-hivernaux`) | liste de la Sécurité routière consultée le 30/11/2026 ; aucun arrêté plus récent trouvé (recherche web et pistes vérifiées le 30/11/2026) | « L'obligation d'équipement de certains véhicules en période hivernale, du 1er novembre au 31 mars, s'applique sur toutes les voies des communes suivantes » | 2026-11-30, entre 16 h 45 et 17 h 20 (copies de la Sécurité routière) |
| Hérault (34) | Aucune commune (mesures temporaires possibles) | Arrêté publié le 07/12/2021 | [Sécurité routière](https://www.securite-routiere.gouv.fr/sites/default/files/2021-12/34-ap.pdf) (`securite-routiere-arrete-herault-equipements-hivernaux`) | liste de la Sécurité routière consultée le 30/11/2026 ; aucun arrêté plus récent trouvé (recherche web et pistes vérifiées le 30/11/2026) | « L'obligation de détenir des équipements spéciaux en période hivernale ne s'applique sur aucune des 88 communes de l'Hérault appartenant au périmètre du Massif central » | 2026-11-30, entre 16 h 45 et 17 h 20 (copies de la Sécurité routière) |
| Isère (38) | Communes listées, en entier ou sur certains axes | Arrêté du 12/01/2026 | [préfecture](https://www.isere.gouv.fr/Actions-de-l-Etat/Securites/Securite-routiere/Equipements-hivernaux-obligatoires-les-regles-a-connaitre-en-Isere) (`prefecture-isere-equipements-hivernaux`) | page de la préfecture : Abroge l'AP n° 38-2023-10-10-00006 du 10/10/2023 (art. 1). La page de la préfecture ne renvoie qu'à lui ; recueils non consultés. | « La liste des communes intégrées totalement dans les périmètres d'obligation de cette mesure se compose ainsi (cf. carte en annexe 1) » | 2026-11-30T16:22 |
| Jura (39) | Communes listées | Arrêté du 19/08/2021 | [Sécurité routière](https://www.securite-routiere.gouv.fr/sites/default/files/2021-12/39-ap.pdf) (`securite-routiere-arrete-jura-equipements-hivernaux`) | liste de la Sécurité routière consultée le 30/11/2026 ; aucun arrêté plus récent trouvé (recherche web et pistes vérifiées le 30/11/2026) | « Les communes du département du Jura sur lesquelles des obligations d'équipement des véhicules en circulation s'appliquent en période hivernale sont (cartographie en annexe) » | 2026-11-30, entre 16 h 45 et 17 h 20 (copies de la Sécurité routière) |
| Loire (42) | Communes listées, sauf certains tronçons | Arrêté du 28/09/2021 | [préfecture](https://www.loire.gouv.fr/Actualites/Actualite/Les-equipements-hivernaux-obligatoires-entre-le-1er-novembre-et-le-31-mars) (`prefecture-loire-equipements-hivernaux`) | page de la préfecture : Page mise à jour le 02/11/2026 qui publie cet arrêté et ses annexes 1-4, 2-3 et 3-2 (les mêmes que la SR en 2022) ; piste 24-0780 introuvable. | « Le périmètre territorial d'application de l'obligation d'équipements spéciaux est celui figuré dans l'annexe 1. Il porte sur les communes visées dans l'annexe 2 » | 2026-11-30, entre 16 h 45 et 17 h 20 (copies de la Sécurité routière) |
| Haute-Loire (43) | Tout le département | Arrêté du 16/09/2021 | [préfecture](https://www.haute-loire.gouv.fr/contenu/telechargement/6035/47765/file/recueil-43-2021-139-recueil-des-actes-administratifs-special.pdf) (`prefecture-haute-loire-equipements-hivernaux`) | liste de la Sécurité routière consultée le 30/11/2026 ; aucun arrêté plus récent trouvé (recherche web et pistes vérifiées le 30/11/2026) | « (...) sur l'ensemble des axes routiers et autoroutiers de toutes les communes du département de la Haute-Loire » | 2026-11-30, entre 16 h 45 et 17 h 20 (copies de la Sécurité routière) |
| Lot (46) | Aucune commune | Arrêté d'octobre 2021 | [Sécurité routière](https://www.securite-routiere.gouv.fr/sites/default/files/2021-12/46-ap.pdf) (`securite-routiere-arrete-lot-equipements-hivernaux`) | liste de la Sécurité routière consultée le 30/11/2026 ; aucun arrêté plus récent trouvé (recherche web et pistes vérifiées le 30/11/2026) | « Aucune commune du département du Lot n'est soumise à l'obligation d'équipement de certains véhicules en période hivernale (...) » | 2026-11-30, entre 16 h 45 et 17 h 20 (copies de la Sécurité routière) |
| Lozère (48) | Tout le département | Arrêté du 15/10/2021 | [préfecture](https://www.lozere.gouv.fr/contenu/telechargement/27189/194894/file/arret%C3%A9-pneus-hiverv-Sign%C3%A9.pdf) (`prefecture-lozere-equipements-hivernaux`) | liste de la Sécurité routière consultée le 30/11/2026 ; aucun arrêté plus récent trouvé (recherche web et pistes vérifiées le 30/11/2026) | « (...) est obligatoire sur l'ensemble des communes du département de la Lozère. » | 2026-11-30, entre 16 h 45 et 17 h 20 (copies de la Sécurité routière) |
| Meurthe-et-Moselle (54) | Aucune commune | Arrêté du 15/11/2021 | [Sécurité routière](https://www.securite-routiere.gouv.fr/sites/default/files/2021-12/54-ap.pdf) (`securite-routiere-arrete-meurthe-et-moselle-equipements-hivernaux`) | liste de la Sécurité routière consultée le 30/11/2026 ; aucun arrêté plus récent trouvé (recherche web et pistes vérifiées le 30/11/2026) | « (...) ne s'appliquent pas sur le territoire du département de Meurthe-et-Moselle. » | 2026-11-30, entre 16 h 45 et 17 h 20 (copies de la Sécurité routière) |
| Moselle (57) | Communes listées | Arrêté du 30/09/2021 | [Sécurité routière](https://www.securite-routiere.gouv.fr/sites/default/files/2021-12/57-ap.pdf) (`securite-routiere-arrete-moselle-equipements-hivernaux`) | liste de la Sécurité routière consultée le 30/11/2026 ; aucun arrêté plus récent trouvé (recherche web et pistes vérifiées le 30/11/2026) | « l'obligation d'équipement mentionnée s'applique pour les véhicules sur l'ensemble des voies ouvertes à la circulation du territoire des communes du département de la Moselle » | 2026-11-30, entre 16 h 45 et 17 h 20 (copies de la Sécurité routière) |
| Nièvre (58) | Aucune commune | Arrêté du 28/09/2021 | [préfecture](https://www.nievre.gouv.fr/contenu/telechargement/10616/93004/file/recueil-58-2021-165_du_30_septembre_2021.pdf) (`prefecture-nievre-equipements-hivernaux`) | liste de la Sécurité routière consultée le 30/11/2026 ; aucun arrêté plus récent trouvé (recherche web et pistes vérifiées le 30/11/2026) | « Aucune commune du département de la Nièvre n'est soumise à l'obligation d'équipement des véhicules en période hivernale (...) » | 2026-11-30, entre 16 h 45 et 17 h 20 (copies de la Sécurité routière) |
| Puy-de-Dôme (63) | Communes listées | Arrêté du 11/10/2022 | [préfecture](https://www.puy-de-dome.gouv.fr/contenu/telechargement/24128/201139/file/63_ap_HIVER.pdf) (`prefecture-puy-de-dome-equipements-hivernaux`) | liste de la Sécurité routière consultée le 30/11/2026 ; aucun arrêté plus récent trouvé (recherche web et pistes vérifiées le 30/11/2026) | « (...) s'applique sur l'ensemble des axes routiers et autoroutiers des communes du département du Puy-de-Dôme listées en annexe 2 » | 2026-11-30, entre 16 h 45 et 17 h 20 (copies de la Sécurité routière) |
| Pyrénées-Atlantiques (64) | Communes et voies listées | Arrêté du 26/10/2023 | [préfecture](https://www.pyrenees-atlantiques.gouv.fr/Actions-de-l-Etat/Securite-routiere/Equipements-hivernaux-les-obligations-du-1er-novembre-au-31-mars) (`prefecture-pyrenees-atlantiques-equipements-hivernaux`) | page de la préfecture : Abroge l'AP n° 64-2021-10-18-00004 du 18/10/2021 (art. 4), celui que publie encore la Sécurité routière ; page mise à jour le 20/11/2026 qui renvoie à l'arrêté du 26/10/2023. | « (...) s'appliquent sur les communes et les voies listées dans le tableau ci-après » | 2026-11-30T17:06 |
| Hautes-Pyrénées (65) | Communes et voies listées | Arrêté du 28/09/2021 | [préfecture](https://www.hautes-pyrenees.gouv.fr/contenu/telechargement/11533/83704/file/recueil-65-2021-223-recueil-des-actes-administratifs.pdf) (`prefecture-hautes-pyrenees-equipements-hivernaux`) | liste de la Sécurité routière consultée le 30/11/2026 ; aucun arrêté plus récent trouvé (recherche web et pistes vérifiées le 30/11/2026) ; indice : page de la préfecture du 07/01/2026 (« 55 communes ») | « L'obligation de port des équipements hivernaux (...) est applicable aux véhicules à quatre roues et plus circulant sur les communes et les voies listées » | 2026-11-30, entre 16 h 45 et 17 h 20 (copies de la Sécurité routière) |
| Pyrénées-Orientales (66) | Communes listées et routes qui y mènent | Arrêté du 05/10/2021, modifié le 18/10/2021 | [préfecture](https://www.pyrenees-orientales.gouv.fr/contenu/telechargement/33824/240671/file/RS+20211020-01.pdf) (`prefecture-pyrenees-orientales-equipements-hivernaux`) | lien : recueil spécial de la préfecture du 20/10/2021 (décision du 30/11, 18 h 58) ; page de la préfecture mise à jour le 25/10/2022 (« Depuis le 1er novembre 2021, les équipements spéciaux sont obligatoires sur 48 communes ») ; modifié le 18/10/2021 ; piste 2026-273-0001 introuvable ; liste de la Sécurité routière consultée le 30/11/2026 ; aucun arrêté plus récent trouvé (recherche web et pistes vérifiées le 30/11/2026) | « L'équipement de certains véhicules en période hivernale est obligatoire pour les communes listées en annexe 1 du présent arrêté, ainsi que toutes les routes (...) » | 2026-11-30T17:06 |
| Bas-Rhin (67) | Communes listées | Arrêté du 11/10/2021 | [Sécurité routière](https://www.securite-routiere.gouv.fr/sites/default/files/2021-12/67-ap.pdf) (`securite-routiere-arrete-bas-rhin-equipements-hivernaux`) | liste de la Sécurité routière consultée le 30/11/2026 ; aucun arrêté plus récent trouvé (recherche web et pistes vérifiées le 30/11/2026) | « (...) sur l'ensemble des voies ouvertes à la circulation du territoire des communes du département du Bas-Rhin dont la liste suit » | 2026-11-30, entre 16 h 45 et 17 h 20 (copies de la Sécurité routière) |
| Haut-Rhin (68) | Communes listées | Arrêté du 29/10/2021 | [Sécurité routière](https://www.securite-routiere.gouv.fr/sites/default/files/2021-12/68-ap.pdf) (`securite-routiere-arrete-haut-rhin-equipements-hivernaux`) | liste de la Sécurité routière consultée le 30/11/2026 ; aucun arrêté plus récent trouvé (recherche web et pistes vérifiées le 30/11/2026) | « (...) sur l'ensemble des voies ouvertes à la circulation du territoire des communes du département du Haut-Rhin dont la liste suit » | 2026-11-30, entre 16 h 45 et 17 h 20 (copies de la Sécurité routière) |
| Rhône (69) | Communes listées | Arrêté du 05/10/2021 | [Sécurité routière](https://www.securite-routiere.gouv.fr/sites/default/files/2021-12/69-ap.pdf) (`securite-routiere-arrete-rhone-equipements-hivernaux`) | liste de la Sécurité routière consultée le 30/11/2026 ; aucun arrêté plus récent trouvé (recherche web et pistes vérifiées le 30/11/2026) | « L'équipement des véhicules de catégories M1 à M3 et N1 à N3 est obligatoire en période hivernale pour les communes incluses dans le Massif central » | 2026-11-30, entre 16 h 45 et 17 h 20 (copies de la Sécurité routière) |
| Haute-Saône (70) | 42 communes listées, sauf certaines routes | Arrêté du 20/10/2021 | [Sécurité routière](https://www.securite-routiere.gouv.fr/sites/default/files/2021-12/70-ap.pdf) (`securite-routiere-arrete-haute-saone-equipements-hivernaux`) | liste de la Sécurité routière consultée le 30/11/2026 ; aucun arrêté plus récent trouvé (recherche web et pistes vérifiées le 30/11/2026) | « Les 42 communes du département de la Haute-Saône incluses dans le périmètre d'obligation d'équipement en période hivernale des véhicules (...) sont » | 2026-11-30, entre 16 h 45 et 17 h 20 (copies de la Sécurité routière) |
| Saône-et-Loire (71) | Aucune commune | Arrêté du 13/09/2021 | [Sécurité routière](https://www.securite-routiere.gouv.fr/sites/default/files/2021-12/71-ap.pdf) (`securite-routiere-arrete-saone-et-loire-equipements-hivernaux`) | liste de la Sécurité routière consultée le 30/11/2026 ; aucun arrêté plus récent trouvé (recherche web et pistes vérifiées le 30/11/2026) | « Aucune commune du département de Saône-et-Loire n'est soumise à l'obligation d'équipement des véhicules en période hivernale (...) » | 2026-11-30, entre 16 h 45 et 17 h 20 (copies de la Sécurité routière) |
| Savoie (73) | Tout le département | Arrêté du 27/09/2021 | [préfecture](https://www.savoie.gouv.fr/Actions-de-l-Etat/Transports-deplacements-et-securite-routiere/Securite-routiere/Equipements-obligatoires-en-periode-hivernale-soyez-prets) (`prefecture-savoie-equipements-hivernaux`) | page de la préfecture : Aucune modification trouvée ; page « soyez prêts » mise à jour le 20/10/2026, qui dit « sur l'ensemble du département » sans autre arrêté ; recueils non consultés. | « L'obligation d'équipement des véhicules en circulation s'applique sur toutes les communes et axes routiers du département durant la période hivernale » | 2026-11-30T16:30 |
| Haute-Savoie (74) | Tout le département | Arrêté du 30/09/2021 | [préfecture](https://www.haute-savoie.gouv.fr/Actions-de-l-Etat/Prevenir-le-risque-et-se-proteger/Securite-routiere/Equipements-hivernaux-obligatoires) (`prefecture-haute-savoie-equipements-hivernaux`) | page de la préfecture : Aucune ; page mise à jour le 26/11/2026 qui renvoie à cet arrêté ; liste Sécurité routière : même arrêté. | « L'ensemble des axes routiers et autoroutiers du département de la Haute-Savoie sont concernés par cette obligation, sans aucune exception. » | 2026-11-30T16:35 |
| Tarn (81) | 18 communes listées | Arrêté de 2021 | [préfecture](https://www.tarn.gouv.fr/Actualites/Securite-routiere-Equipements-hivernaux-obligatoires-dans-le-Tarn) (`prefecture-tarn-equipements-hivernaux`) | pages de la préfecture du 22/10/2021 et du 08/01/2026 (18 communes) ; date de l'arrêté absente : « Arrêté de 2021 » (choix de Houssem) ; liste de la Sécurité routière consultée le 30/11/2026 ; aucun arrêté plus récent trouvé (recherche web et pistes vérifiées le 30/11/2026) | « (...) s'applique sur l'ensemble des axes routiers des 18 communes suivantes du département » | 2026-11-30, entre 16 h 45 et 17 h 20 (copies de la Sécurité routière) |
| Tarn-et-Garonne (82) | Aucune commune | Arrêté du 28/09/2021 | [Sécurité routière](https://www.securite-routiere.gouv.fr/sites/default/files/2021-12/82-ap.pdf) (`securite-routiere-arrete-tarn-et-garonne-equipements-hivernaux`) | liste de la Sécurité routière consultée le 30/11/2026 ; aucun arrêté plus récent trouvé (recherche web et pistes vérifiées le 30/11/2026) | « aucune commune du département de Tarn-et-Garonne n'est soumise à l'obligation d'équipement de certains véhicules en période hivernale (...) » | 2026-11-30, entre 16 h 45 et 17 h 20 (copies de la Sécurité routière) |
| Var (83) | Communes listées | Arrêté du 23/09/2021 | [Sécurité routière](https://www.securite-routiere.gouv.fr/sites/default/files/2021-12/83-ap.pdf) (`securite-routiere-arrete-var-equipements-hivernaux`) | liste de la Sécurité routière consultée le 30/11/2026 ; aucun arrêté plus récent trouvé (recherche web et pistes vérifiées le 30/11/2026) | « L'obligation d'équipement de certains véhicules en période hivernale est applicable sur l'ensemble du territoire des communes suivantes » | 2026-11-30, entre 16 h 45 et 17 h 20 (copies de la Sécurité routière) |
| Vaucluse (84) | 9 communes listées, en entier ou sur certains axes | Arrêté du 17/10/2022 | [Sécurité routière](https://www.securite-routiere.gouv.fr/sites/default/files/2022-11/84_ap.pdf) (`securite-routiere-arrete-vaucluse-equipements-hivernaux`) | liste de la Sécurité routière consultée le 30/11/2026 ; aucun arrêté plus récent trouvé (recherche web et pistes vérifiées le 30/11/2026) | « Les neuf communes suivantes du massif alpin relèvent de l'application du décret n°2020-1264 » | 2026-11-30, entre 16 h 45 et 17 h 20 (copies de la Sécurité routière) |
| Haute-Vienne (87) | Aucune commune | Arrêté du 27/09/2021 | [Sécurité routière](https://www.securite-routiere.gouv.fr/sites/default/files/2021-12/87-ap.pdf) (`securite-routiere-arrete-haute-vienne-equipements-hivernaux`) | liste de la Sécurité routière consultée le 30/11/2026 ; aucun arrêté plus récent trouvé (recherche web et pistes vérifiées le 30/11/2026) | « Aucune commune du département de la Haute-Vienne n'est soumise à l'obligation d'équipement de certains véhicules en période hivernale (...) » | 2026-11-30, entre 16 h 45 et 17 h 20 (copies de la Sécurité routière) |
| Vosges (88) | Communes listées | Arrêté du 20/09/2021 | [Sécurité routière](https://www.securite-routiere.gouv.fr/sites/default/files/2021-12/88-ap.pdf) (`securite-routiere-arrete-vosges-equipements-hivernaux`) | liste de la Sécurité routière consultée le 30/11/2026 ; aucun arrêté plus récent trouvé (recherche web et pistes vérifiées le 30/11/2026) | « (...) sur l'ensemble des voies ouvertes à la circulation du territoire des communes du département des Vosges dont la liste suit » | 2026-11-30, entre 16 h 45 et 17 h 20 (copies de la Sécurité routière) |
| Yonne (89) | Aucune commune | Arrêté d'octobre 2021 | [Sécurité routière](https://www.securite-routiere.gouv.fr/sites/default/files/2021-12/89-ap.pdf) (`securite-routiere-arrete-yonne-equipements-hivernaux`) | liste de la Sécurité routière consultée le 30/11/2026 ; aucun arrêté plus récent trouvé (recherche web et pistes vérifiées le 30/11/2026) | « (...) ne s'applique pas pour l'ensemble des axes routiers et autoroutiers de toutes les communes du département de l'Yonne » | 2026-11-30, entre 16 h 45 et 17 h 20 (copies de la Sécurité routière) |
| Territoire de Belfort (90) | Communes listées, sauf la RD 83 (Vosges) | Arrêtés du 26/08/2021 (massif du Jura) et du 04/10/2021 (massif des Vosges) | [Sécurité routière (Jura)](https://www.securite-routiere.gouv.fr/sites/default/files/2021-12/90-ap-massif1.pdf) (`securite-routiere-arrete-territoire-de-belfort-jura-equipements-hivernaux`) ; [Sécurité routière (Vosges)](https://www.securite-routiere.gouv.fr/sites/default/files/2021-12/90-ap-massif2.pdf) (`securite-routiere-arrete-territoire-de-belfort-vosges-equipements-hivernaux`) | liste de la Sécurité routière consultée le 30/11/2026 ; aucun arrêté plus récent trouvé (recherche web et pistes vérifiées le 30/11/2026) | « La liste des communes du Territoire de Belfort incluses dans le périmètre du massif du Jura (...) est la suivante » | 2026-11-30, entre 16 h 45 et 17 h 20 (copies de la Sécurité routière) |

**Points à trancher pour ces lignes :**
1. **Aveyron** et **Saône-et-Loire** : copies de la préfecture vérifiées (recueil 12-2021-150 ; page mise à jour le
   27/01/2022), mais leur adresse n'a pas été transmise : la ligne garde la copie de la Sécurité routière ; avec l'adresse,
   le lien passe à « préfecture ».
2. **Corse-du-Sud** et **Haute-Corse** : textes lus en entier le 30/11 à 16 h 46 (copies de la Sécurité routière) ;
   adresses écrites `…/2021-12/2A-ap.pdf` et `…/2021-12/2B-ap.pdf` d'après la règle « NN = numéro du département » ; la
   casse vérifiée par le chat de pilotage le 30/11 à 19 h 42 : en majuscules, erreur ; en minuscules (`2a-ap.pdf`,
   `2b-ap.pdf`), les PDF lus à 16 h 46 : **liens corrigés en minuscules** (réserve de la validation A levée).
3. **Alpes-de-Haute-Provence** : la cellule dit « 182 communes listées » : le nombre est écrit à l'article 1 de l'arrêté
   (« s'appliquera sur les 182 communes suivantes ») ; le décompte fait par le chat de pilotage n'est qu'un contrôle.
4. **Gard** et **Hérault** : « Aucune commune (mesures locales possibles) » et « (mesures temporaires possibles) » d'après
   l'article 2 de chaque arrêté ; **Tarn** : « Arrêté de 2021 » (choix de Houssem).
5. **Pyrénées-Orientales** : **décidé le 30/11 à 18 h 58** (point C4 de la revue) : le lien du tableau est le recueil
   spécial de la préfecture du 20/10/2021, lu en entier, dont le sommaire cite l'AP DDTM/SER/2021278-0001 du 05/10/2021
   et sa modification DDTM/SER/2021291-0001 du 18/10/2021 ; la page de la préfecture du 25/10/2022 (« 48 communes ») passe
   à la vérification (champ 3). La cellule ne donne pas de nombre (l'arrêté n'en écrit pas).
6. **Tarn** : tranché par Houssem à 17 h 50 (« Arrêté de 2021 », lien vers la page du 08/01/2026) ; l'année vient de la
   page de la préfecture du 22/10/2021. Point clos.
7. **Liens « préfecture » vérifiés le 30/11 entre 18 h 08 et 18 h 14** (le fichier s'ouvre, le sommaire ou le texte cite
   l'arrêté connu) : Haute-Loire (adresse avec « www. »), Lozère, Nièvre (sommaire, p. 88 : n° 58-2021-09-28-00003),
   Puy-de-Dôme, Hautes-Pyrénées (p. 100 ; numéro de l'arrêté non confirmé : titre du registre sans numéro). Corse-du-Sud :
   le recueil 2a-2021-176 ne contient pas l'arrêté (copie de la Sécurité routière gardée) ; Territoire de Belfort :
   recueil non vérifié (copies de la Sécurité routière gardées). Détail : `releve-lignes.json`, champ
   `lien_prefecture_note`.

## B. Légende du panneau B26 (à valider)

« **Panneau B26** : chaînes à neige obligatoires sur au moins deux roues motrices. Une voiture ou un utilitaire léger
équipé de pneus hiver conformes au code de la route le respecte aussi. **Illustration decodauto.** » Texte recommandé par
Houssem le 30/11 (16 h 25), d'après l'article 4 de l'arrêté du 24 novembre 1967 (version en vigueur depuis le 24/03/2024,
lu sur Légifrance) ; ni « d'après le modèle officiel » (Légifrance n'affiche pas de modèle), ni « sauf panonceau » (pas
dans l'article 4).

**À confirmer par Houssem (revue, R1)** : l'article 4 vise « les véhicules de catégories M1 et N1, M2 et M3, et N2 et N3
sans remorque ni semi-remorque ». La légende et les lignes 151, 153 et 177 disent « une voiture ou un utilitaire léger »
sans parler de remorque. Si « sans remorque ni semi-remorque » vaut aussi pour M1 et N1, une voiture qui tire une remorque
ou une caravane ne pourrait pas remplacer les chaînes par des pneus hiver devant un B26 : il faudrait alors écrire « une
voiture ou un utilitaire léger sans remorque ». À trancher sur le texte de Légifrance (ponctuation de l'article 4).
**Pièce versée par le chat de pilotage (30/11, 18 h 58)** : l'article D. 314-8 publié au Journal officiel du 18/10/2020
(décret n° 2020-1264, copie PDF sur le site de la préfecture de l'Ariège) range les véhicules en 1° « catégorie M1 et
N1 », 2° « M2 et M3 », 3° « N2 et N3, sans remorque ni semi-remorque », 4° « N2 et N3, avec remorque ou semi-remorque »
(chaînes seulement) : la réserve sur la remorque ne vise que N2 et N3, et l'article 4 de 1967 reprend ce découpage ; la
légende et les reprises seraient donc justes telles quelles. Version d'origine ; version en vigueur non relue.
Remarque de la revue (R3) : la même règle est dite à la ligne 151, dans la légende et à la ligne 153 ; la ligne 151 peut
s'en tenir à « le panneau B26 impose des chaînes » si Houssem préfère. Dessin : `src/illustrations/panneau-b26.svg`, refait pour le site d'après la forme du panneau (repère :
Wikimedia Commons, non copié) ; bleu `#1d47a1` approché ; symbole normalisé, hors licence CC BY 4.0 des dessins du site.

## C. Reprises du texte (à valider)

| Ligne | Avant | Après |
|---|---|---|
| 151 | « Mais sur une route enneigée, le panneau qui rend les chaînes obligatoires (B26) les impose, y compris hors de la période d'hiver. » | « Mais sur une route enneigée, le panneau B26 impose des chaînes, ou des pneus hiver pour une voiture ou un utilitaire léger, y compris hors de la période d'hiver. » |
| 153 | « Pour une voiture ou un utilitaire léger, le port de pneus hiver est admis pour respecter ce panneau, sauf si un panonceau « Chaînes à neige obligatoires » limite le passage aux véhicules équipés de chaînes (arrêté de 1967, article 4 ; arrêté du 23/06/2021, article 7). La Sécurité routière dit la même chose. » | « Pour une voiture ou un utilitaire léger, le port de pneus hiver est admis pour respecter ce panneau (arrêté de 1967, article 4, version en vigueur depuis le 24/03/2024). Selon la Sécurité routière, ce n'est plus le cas quand un panonceau précise que seules les chaînes sont admises (rubrique « Le panneau de signalisation B26 »). » |
| 177 | « Le panneau B26, qui impose les chaînes sur route enneigée, relève d'une autre règle » | « Le panneau B26, qui impose des chaînes ou, pour une voiture ou un utilitaire léger, des pneus hiver sur route enneigée, relève d'une autre règle » |
| Étape 1 de « Que faire avant de partir » | « … : arrêtés des préfets publiés par la Sécurité routière (lien), ou panneau à l'entrée de la zone. » | « … : tableau des départements, plus haut, arrêté de votre département, ou panneau à l'entrée de la zone. » |

Au format 2, les références entre parenthèses passent dans « Sources » (règle 2d). Le paragraphe de la première section
qui renvoyait à la carte et aux arrêtés de la Sécurité routière passe sous le tableau (« La Sécurité routière publie aussi
les arrêtés des préfets et … une carte des zones »). Pourquoi : la ligne 153 appuyait le « sauf panonceau » sur l'article
4 (qui ne le dit pas) et sur l'arrêté de 2021 (état actuel non établi) ; la Sécurité routière le dit (relevé du 03/11).

## D. Ligne 4 de l'encadré (validée le 30/11 à 18 h 57 ; empreinte posée)

Texte YAML exact : 2.4 ci-dessous. Validé par Houssem le 30/11 à 18 h 57, puis posé dans
`src/content/pneus/loi-montagne.md` ; empreinte recalculée par `npm run empreinte -- src/content/pneus/loi-montagne.md`
(`e15ff775c530a2fdaccca227cbcfb050175b32c2c855f5be78b4f68fabb0c1b2`, à la place de `0c0f6573…b159`) et posée ; contrôles
verts (schemas, 948 tests, build sans erreur, R4 compris, liens, indexation durable). Effet sur la page
(`mesures/avant-ligne-4.json`, `mesures/apres-ligne-4.json`) : encadré plus long de 82 px au téléphone (fin à 1 430 px) ;
première situation inchangée, finie à 597 px (règle 2a : 640 px) ; haut du visuel de 1 624 à 1 726 px au téléphone, soit
2,6 écrans (règle 2i : trois écrans au plus), et de 1 068 px sur ordinateur ; captures de l'encadré entier
`captures/integration/encadre-ligne-4-*.png` et du premier écran `apres-premier-ecran-*.png`.

## E. Preuves

- Contrôles du 30/11 sur la branche (après les corrections de la revue) : `npm run schemas` 0 erreur ; `npm test` 948 sur 948 ; `npm run build` 0 erreur
  bloquante (5 alertes, les mêmes que sur `main`) ; `npm run liens` 0 problème (646 liens externes non vérifiés par l'outil) ;
  `SITE_INDEXABLE=true node scripts/verifier-indexation-durable.ts --base origin/main` 0 erreur (40 pages publiées
  inchangées ; title et H1 inchangés ; « Mis à jour le » au 30/11/2026, vraie modification).
- Lighthouse (mobile, 3 passages, configuration de `lighthouserc.json`, `mesures/lighthouse.json`) : /loi-montagne/ et
  accueil : performance, accessibilité, bonnes pratiques 100 ; CLS 0 ; LCP 0,91 à 1,06 s (loi montagne) ; SEO 66 à 69,
  construction locale en noindex.
- Captures (`captures/integration/`), 375 × 667 et 1366 × 800, police chargée et police de secours : tableau des 48 lignes
  (`tableau/`), panneau (`b26/`), premier écran (`apres-premier-ecran-*`) ; mesures (`mesures/integration-*.json`) : section
  du tableau à 3 514 px au téléphone, 6 228 px de haut (tableau 5 761 px, 120 px par département en moyenne) ; sur
  ordinateur, à 2 138 px, 2 692 px de haut (50 px par rangée) ; haut du panneau à 11 746 px au téléphone (11 771 px avec la
  police de secours), 5 831 px sur ordinateur ; aucun défilement horizontal ; premier écran
  et haut du visuel inchangés.

## G. Revue indépendante (une seule, 30/11/2026) et suites

Relecteur sans contexte de la rédaction, qui a reçu le code, les règles et le relevé, sans conclusion ; aucune requête
aux sites de l'État. **Verdict : « à corriger », aucun point bloquant** (aucune régression, aucun contrôle contourné ;
encadré identique à `main`, empreinte inchangée ; construction, 946 tests, liens et indexation durable verts).

| Constat | Suite |
|---|---|
| C1 : cinq liens « préfecture » (43, 48, 58, 63, 65) sans confirmation notée dans le relevé | **Corrigé** : la vérification du chat de pilotage (30/11, 18 h 08 à 18 h 14) est notée dans `releve-lignes.json` (`lien_prefecture`, `lien_prefecture_note`) et ci-dessus (A, point 7) |
| C2 : numéros de la Nièvre et des Hautes-Pyrénées pris hors du relevé | **Corrigé** : Nièvre, numéro du sommaire du recueil (p. 88) noté au relevé ; Hautes-Pyrénées, titre du registre sans numéro |
| C3 : adresses Corse `2A-ap.pdf` et `2B-ap.pdf` jamais ouvertes | **Réglé** le 30/11 à 19 h 42 : adresses en minuscules (`2a-ap.pdf`, `2b-ap.pdf`) vérifiées, liens corrigés |
| C4 : Pyrénées-Orientales (page qui ne cite pas l'arrêté) et Tarn (année venue d'une autre page) | **Réglé** : Pyrénées-Orientales, lien = recueil spécial du 20/10/2021 (décision du 30/11, 18 h 58) ; Tarn, choix de Houssem du 17 h 50 (A, points 5 et 6) |
| C5 : texte alternatif du panneau échappé deux fois | **Corrigé** (`decoderEntites` avant l'échappement) ; test ajouté |
| C6 : variante compacte appliquée à un tableau qui n'est pas en cartes | **Corrigé** : règles limitées à `.tableau-compact.tableau-cartes` ; test ajouté |
| C7 : mesures du tableau réel vides | **Corrigé** : sélecteur du script ; mesures refaites (E) |
| R1 : « sans remorque ni semi-remorque » | **À confirmer par Houssem**, avec la pièce du 30/11 à 18 h 58 (B) |
| R2 : « pour une voiture » à la ligne 177 | **Corrigé** : « pour une voiture ou un utilitaire léger » |
| R3 : même règle dite trois fois | Laissé à Houssem (B) |
| R4 : article 2 du Gard absent du relevé | **Corrigé** dans `releve-lignes.json` |
| R5 : ligne 4 de l'encadré sans les pneus hiver | C'est l'objet de D |
| R6 : lien insécable sur ordinateur (colonne « Source » élargie) | **Corrigé** : `nowrap` au téléphone seulement ; « Alpes-de-Haute-Provence (04) » passe de trois à deux lignes |
| R7 : longueur au téléphone (section de 6 228 px, panneau à 11 746 px) | Forme validée ; montré dans les captures |
| R8 : `docs/11` à mettre à jour ; classe réelle `tableau-compact` | À faire avec la pull request de la copie `docs/` (F) |
| R9 : message dédié pour `{{panneau:}}` au format 1 ; assouplissement de test devenu inutile | **Corrigé** : message dédié et test ; assouplissement retiré |

Corrections faites après la revue, non relues (une seule revue par livrable).

## F. Points ouverts

- Liens de la Corse : vérifiés le 30/11 à 19 h 42, corrigés en minuscules (`2a-ap.pdf`, `2b-ap.pdf`) ; réserve de la validation A levée.
- Adresses des copies de la préfecture de l'Aveyron et de la Saône-et-Loire : reçues le 30/11 (22 h 12), notées dans l'idée reportée du journal ; les deux lignes, validées avec la copie de la Sécurité routière, ne changent pas dans cette PR.
- **Idée reportée** (choix de Houssem « Non, idée reportée », 30/11), notée au journal par la branche de la copie `docs/` : « Loi montagne : dire ce que demande le panneau B26 à une voiture sans pneus
  hiver ni chaînes hors d'une commune soumise à l'obligation ; source à chercher : Sécurité routière, code de la route. »
- `docs/11` (variantes « tableau compact » et « panneau dans le texte », validées le 30/11) : mise à jour par la pull
  request de la copie `docs/`, après la note au journal.
- Revue avant chaque 1er novembre (charte §8) : la date du relevé est affichée au-dessus du tableau.

---

# Annexe : historique du relevé et des décisions (30/11/2026)


> **Brouillon, jamais validé.** Rien de ce paquet n'est publié. Il sera complété quand le relevé aura des lignes lues en
> entier, puis passé à une revue indépendante (une seule), avant d'être présenté à Houssem.

## 1. Tableau des départements (P3)

Relevé fait par le chat de pilotage dans le Chrome du PC de Houssem (décision du 30/11, 16 h 10) ; lignes reçues par lots,
gardées telles quelles dans `releve-lignes.json` (champs 1 à 8 de `releve.md`). Dessin du tableau : `conception.md`,
partie 1 (variante B, validée le 30/11).

### 1.1 Lot 1 (reçu le 30/11/2026) : 5 départements lus en entier

| Dép. | Arrêté en vigueur | Modifications, vérification | Périmètre | Extrait (art. qui fixe le périmètre) | Lu le |
|---|---|---|---|---|---|
| Ain (01) | AP du 05/07/2021 (sans numéro imprimé), permanent | modifié le 20/09/2021 (art. 1 et 2 remplacés), rectifié le 18/10/2021 (liste des communes) ; page mise à jour le 27/10/2026 ; recueils non consultés | communes listées, nombre non écrit | « Le nom des communes du département de l'Ain sur lesquelles des obligations d'équipement des véhicules en circulation s'appliquent en période hivernale est listé ci-dessous » | 30/11, 16 h 45 |
| Alpes-Maritimes (06) | AP n° 73/2021 du 04/10/2021, permanent | art. 1 remplacé par l'AP n° 59/2022 du 10/10/2022 (tampon « Nice, le 10 OCT. 2022 », lu sur l'image) ; page mise à jour le 03/11/2026 | communes listées, nombre non écrit | « l'obligation d'équipement de certains véhicules, prévue par le décret n°2020-1264 précité, est applicable sur l'ensemble du territoire des communes suivantes » | 30/11, 16 h 50 |
| Drôme (26) | AP n° 26-2021-09-27-00001 du 27/09/2021, permanent | aucune modification trouvée ; page mise à jour le 03/11/2026 ; recueils depuis non consultés | communes listées, nombre non écrit dans l'arrêté (la page dit 55) | « Les communes du département de la Drôme sur lesquelles des obligations d'équipement des véhicules en circulation s'appliquent en période hivernale (...) sont » | 30/11, 17 h 05 |
| Isère (38) | AP n° 38-2026-01-12-00005 du 12/01/2026, permanent | abroge l'AP n° 38-2023-10-10-00006 du 10/10/2023 ; page mise à jour le 27/10/2026 ; recueils non consultés | communes listées (en entier) et communes sur des axes définis, nombre non écrit | « La liste des communes intégrées totalement dans les périmètres d'obligation de cette mesure se compose ainsi (cf. carte en annexe 1) » | 30/11, 16 h 35 |
| Savoie (73) | AP n° DS-BSRPRRDC/2021-53 du 27/09/2021, permanent | aucune modification trouvée ; page mise à jour le 20/10/2026 (« sur l'ensemble du département ») ; recueils non consultés | tout le département | « L'obligation d'équipement des véhicules en circulation s'applique sur toutes les communes et axes routiers du département durant la période hivernale » | 30/11, 16 h 55 |

Adresses (page de la préfecture et PDF lus) : `releve-lignes.json`. Extraits : 20 à 24 mots.

### 1.2 Méthode retenue (Houssem, 30/11/2026, réponses aux points du lot 1)

- **Arrêté en vigueur** : lu en entier, sur le site de la préfecture ou dans la copie publiée par la Sécurité routière
  (site national officiel), dans le Chrome du PC de Houssem.
- **Aucun arrêté plus récent** : écarté par **la page de la préfecture datée**, vérification principale. La liste de la
  Sécurité routière (https://www.securite-routiere.gouv.fr/equipements-hivernaux-departements-et-communes) n'est qu'un
  indice : elle n'est pas toujours à jour (Pyrénées-Atlantiques : elle publie encore l'arrêté de 2021, abrogé en 2023 ;
  correction de Houssem du 30/11). **Les recueils des actes administratifs n'ont pas été consultés.**
- **Nombre de communes** : seulement s'il est écrit dans l'arrêté (la Drôme garde « Communes listées »).
- **Dates** : celles imprimées ou tamponnées sur l'arrêté ; les noms des fichiers ne comptent pas (Ain : 5 juillet,
  20 septembre et 18 octobre 2021, confirmées ; Alpes-Maritimes : n° 59/2022 du 10/10/2022, tampon lu sur l'image).
- **« Page à trouver »** : aucune page de la préfecture trouvée ; le département reste en « liste en cours », même si son
  arrêté est lu ; Houssem tranchera s'il faut lier la copie de la Sécurité routière à la place.

### 1.3 Lot 2 (reçu le 30/11/2026) : 5 départements lus en entier

| Dép. | Arrêté en vigueur | Modifications, vérification | Périmètre | Extrait | Page de la préfecture | Lu le |
|---|---|---|---|---|---|---|
| Alpes-de-Haute-Provence (04) | AP n° 2021-270-001 du 27/09/2021, permanent | aucune sur la liste Sécurité routière | 182 communes (nombre écrit, art. 1) | « l'obligation d'équipement de certains véhicules, prévue par le décret n°2020-1264 du 16 octobre 2020, s'appliquera sur les 182 communes suivantes » | **à trouver** (site refondu, recherche en 403) | 30/11, 17 h 30 |
| Hautes-Alpes (05) | AP n° 05-2021-10-07-00004 d'octobre 2021 (**jour à confirmer** : tampon mal lu, 7 octobre selon le numéro d'acte), effet au 01/11/2021, permanent | aucune ; liste Sécurité routière ; actualités du 15/11/2021 et du 13/11/2025 sans autre arrêté | tout le département | « l'obligation d'équipement des véhicules en circulation (...) s'applique sur toutes les communes et axes routiers du département durant la période hivernale » | actualité du 15/11/2021 (pas de page dédiée) | 30/11, 17 h 30 |
| Var (83) | AP n° 2021-09-001-PH du 23/09/2021, permanent | aucune sur la liste Sécurité routière | communes listées (art. 1), nombre non écrit | « L'obligation d'équipement de certains véhicules en période hivernale est applicable sur l'ensemble du territoire des communes suivantes » | **à trouver** | 30/11, 17 h 35 |
| Vaucluse (84) | Arrêté du 17/10/2022 (sans numéro imprimé), permanent | abroge l'arrêté du 05/10/2021 (art. 5 ; ses visas citent un arrêté du 04/10/2021 : écart interne à l'arrêté, sans effet sur la ligne) ; liste Sécurité routière mise à jour en novembre 2022 | neuf communes (nombre écrit, art. 1), dont trois sur certains axes seulement (accès au Mont Ventoux, RD 974, voies de la station du Mont Serein, art. 2) | « Les neuf communes suivantes du massif alpin relèvent de l'application du décret n°2020-1264 » | **à trouver** | 30/11, 17 h 40 |
| Haute-Savoie (74) | AP n° DDT-2021-1275 du 30/09/2021, permanent | aucune ; page mise à jour le 26/11/2026 ; liste Sécurité routière : même arrêté | tout le département (art. 3) | « L'ensemble des axes routiers et autoroutiers du département de la Haute-Savoie sont concernés par cette obligation, sans aucune exception. » | page « Équipements hivernaux obligatoires » | 30/11, 17 h 20 |

Adresses des PDF lus (préfecture ou copie de la Sécurité routière) : `releve-lignes.json`.

### 1.4 Lot 3, Pyrénées (reçu le 30/11/2026) : 6 départements lus en entier

| Dép. | Arrêté en vigueur | Modifications, vérification | Périmètre | Extrait | Page de la préfecture | Lu le |
|---|---|---|---|---|---|---|
| Ariège (09) | AP du 04/10/2021 (tampon, Foix) ; n° non imprimé sur la copie, 09-2021-10-04-00002 selon le recueil 09-2021-149 (**à confirmer**) ; à compter du 01/11/2021, permanent | page mise à jour le 29/01/2026, qui publie cet arrêté ; liste SR : même arrêté | 46 communes (nombre écrit, art. 1) ; voies exclues à l'art. 3 (sections de la RN 20 à Albiès, Unac et Verdun, et d'autres) | « Cette obligation s'applique sur les 46 communes du massif des Pyrénées dont la liste et la carte sont annexées au présent arrêté. » | communiqué « Conduite hivernale : s'équiper pour rouler en toute sécurité » | 30/11, 18 h 15 |
| Aude (11) | AP n° DDTM/SPRISR/USR/2021-051 du 01/10/2021, permanent | page mise à jour le 13/11/2026, qui publie « Arrêté préfectoral du 1er octobre 2021 » ; liste SR : même arrêté | communes listées (art. 1), nombre non écrit | « L'équipement de certains véhicules en période hivernale est obligatoire pour les communes suivantes » | « Rappel : obligation d'équipements en période hivernale » | 30/11, 18 h 15 |
| Haute-Garonne (31) | AP n° 2021-067 (acte 31-2021-10-11-00001) du 11/10/2021, recueil spécial 31-2021-381, permanent | liste SR : même arrêté ; recherche du site de la préfecture sans réponse | communes listées, nombre non écrit | « L'obligation d'équipement de certains véhicules en période hivernale, du 1er novembre au 31 mars, s'applique sur toutes les voies des communes suivantes » | **à trouver** | 30/11, 18 h 20 |
| Pyrénées-Atlantiques (64) | AP n° 64-2023-10-26-00031 du 26/10/2023, permanent | abroge l'AP n° 64-2021-10-18-00004 du 18/10/2021 (art. 4), encore publié par la SR ; page mise à jour le 20/11/2026, qui renvoie à l'arrêté de 2023 | communes et voies listées en tableau (art. 1), axes exclus ; nombre non écrit (la page dit 29) | « (...) s'appliquent sur les communes et les voies listées dans le tableau ci-après » | « Équipements hivernaux : les obligations du 1er novembre au 31 mars » | 30/11, 18 h 10 |
| Hautes-Pyrénées (65) | AP n° 65-2021-09-28-0000? (dernier chiffre mal lu ; 00004 selon le recueil 65-2021-223) du 28/09/2021, permanent | page mise à jour le 07/01/2026, **sans lien vers un arrêté** (« 55 communes ») ; liste SR : cet arrêté | communes et voies listées (art. 1er), nombre non écrit | « L'obligation de port des équipements hivernaux (...) est applicable aux véhicules à quatre roues et plus circulant sur les communes et les voies listées » | « Les équipements hivernaux » | 30/11, 18 h 20 |
| Pyrénées-Orientales (66) | AP n° DDTM/SER/2021278-0001 du 05/10/2021, valable chaque année à partir de 2021 | modifié par l'AP n° DDTM/SER/2021291-0001 du 18/10/2021 (art. 3 : voies d'Olette exclues, zone à partir du croisement RN 116 et RD 4, RD 68 entre Llivia et Puigcerda exclue) ; piste « 2026-273-0001 » introuvable : **à vérifier** | communes listées en annexe 1, plus les routes qui y donnent accès, nombre non écrit | « L'équipement de certains véhicules en période hivernale est obligatoire pour les communes listées en annexe 1 du présent arrêté, ainsi que toutes les routes (...) » | **à trouver** | 30/11, 18 h 25 |

### 1.4 bis Lot 4, départements « aucune commune » (reçu le 30/11/2026) : 9 départements lus en entier

Copies publiées par la Sécurité routière (`https://www.securite-routiere.gouv.fr/sites/default/files/2021-12/NN-ap.pdf`,
NN = numéro du département), scannées, lues en entier le 30/11 à 18 h 40. Pour tous : aucune commune (art. 1),
permanent ; **page de la préfecture à trouver** ; vérification : liste SR seulement (indice).

| Dép. | Arrêté | Extrait (art. 1) | Remarque |
|---|---|---|---|
| Corrèze (19) | sans numéro imprimé, Tulle, 06/10/2021 | « Aucune commune du département de la Corrèze n'est soumise à l'obligation d'équipement de certains véhicules en période hivernale (...) » | — |
| Côte-d'Or (21) | AP n° 1318, Dijon, 04/10/2021 | « Aucune commune du département de la Côte-d'Or n'est soumise à l'obligation d'équipement de certains véhicules en période hivernale (...) » | — |
| Creuse (23) | sans numéro imprimé, Guéret, 20/09/2021 (tampon) | « Aucune commune du département de la Creuse n'est soumise à l'obligation d'équipement de certains véhicules en période hivernale (...) » | — |
| Gard (30) | AP n° 2021-09-23-074 du 23/09/2021 | « l'obligation générale de détenir des équipements spéciaux en période hivernale ne s'appliquera sur aucune des 84 communes du Gard appartenant au périmètre du Massif Central » | l'art. 2 prévoit des mesures selon les circonstances locales |
| Lot (46) | AP n° E-2021-277 (manuscrit) | « Aucune commune du département du Lot n'est soumise à l'obligation d'équipement de certains véhicules en période hivernale (...) » | **date de signature non lue** |
| Nièvre (58) | sans numéro imprimé, Nevers, 28/09/2021 (tampon) | « Aucune commune du département de la Nièvre n'est soumise à l'obligation d'équipement des véhicules en période hivernale (...) » | — |
| Saône-et-Loire (71) | AP n° 71-2021-09-13-00005 du 13/09/2021 | « Aucune commune du département de Saône-et-Loire n'est soumise à l'obligation d'équipement des véhicules en période hivernale (...) » | l'OCR lit « 2024 » dans le numéro, impossible (copie de décembre 2021) |
| Tarn-et-Garonne (82) | AP n° « 82-2021- » (numéro et date en blanc dans l'en-tête), Montauban, 28/09/2021 | « aucune commune du département de Tarn-et-Garonne n'est soumise à l'obligation d'équipement de certains véhicules en période hivernale (...) » | numéro incomplet |
| Haute-Vienne (87) | sans numéro imprimé, Limoges, 27/09/2021 (tampon) | « Aucune commune du département de la Haute-Vienne n'est soumise à l'obligation d'équipement de certains véhicules en période hivernale (...) » | — |

Affichage prévu, quand la page de la préfecture sera trouvée : « Aucune commune » · « Arrêté du JJ/MM/AAAA » ; Gard :
« Aucune commune (mesures locales possibles) » ; Lot : « Arrêté de 2021 » tant que la date n'est pas lue.

### 1.4 ter Lot 5, reste du Massif central (reçu le 30/11/2026) : 12 départements lus en entier

Copies de la Sécurité routière (`…/sites/default/files/2021-12/NN-ap.pdf`, sauf mention), lues en entier entre 18 h 50 et
19 h 05 ; tous permanents (Cantal et Puy-de-Dôme : « valable chaque année »).

| Dép. | Arrêté | Vérification | Périmètre | Page de la préfecture | Remarque |
|---|---|---|---|---|---|
| Allier (03) | sans numéro imprimé, Moulins, 28/09/2021 | liste SR seulement | communes « situées en zone Montagne », nombre non écrit | à trouver | — |
| Ardèche (07) | AP n° 07-2021-10-01-00002 du 01/10/2021 | page qui publie l'arrêté, **sans date de mise à jour affichée** | communes listées (art. 1 et annexe), nombre non écrit (la page dit 169) | « Obligation d'équipement de certains véhicules en période hivernale » | à trancher (page non datée) |
| Aveyron (12) | AP n° 12-2021-10-06-00002 du 06/10/2021 | liste SR seulement | communes listées (art. 3, codes INSEE), nombre non écrit | à trouver | — |
| Cantal (15) | AP n° 2021-1221 du 09/09/2021 | liste SR seulement ; AP 2022-443 = arrêté temporaire du 02/04/2022 (épisode neigeux du 1er au 5 avril 2022), ne remplace pas 2021 | tout le département ; B58 et B59 en limite départementale (art. 3) | à trouver | piste 2023-99 non vérifiée |
| Hérault (34) | AP n° 2021-01-1406, recueil spécial n° 185 du 07/12/2021, Montpellier | liste SR seulement | **aucune commune** (art. 1) ; obligations temporaires possibles selon la météo (art. 2) | à trouver | date du tampon non lue |
| Loire (42) | AP n° DT-21-0351, Saint-Étienne, septembre 2021 | **page mise à jour le 02/11/2026**, qui publie l'arrêté et ses annexes ; piste 24-0780 introuvable | communes listées (annexe 2), périmètre en annexe 1, tronçons exclus (art. 3, annexe 3) ; nombre non écrit (la page dit 193) | « Les équipements hivernaux obligatoires entre le 1er novembre et le 31 mars » | jour du tampon mal lu (scan du 30/09/2021) |
| Haute-Loire (43) | AP n° DSC-SESR 2021-47 du 16/09/2021 | liste SR seulement | tout le département | à trouver | — |
| Lozère (48) | AP n° PREF/CAB/SIDPC/2021-288-001 du 15/10/2021 | liste SR ; piste « arrêté de 2022 » close (arrêté de chasse, sans rapport) | tout le département | à trouver | — |
| Puy-de-Dôme (63) | AP n° 2022149 (acte 63-2022-10-11-00002) du 11/10/2022 | copie SR mise à jour en octobre 2022 | communes listées (annexe 2), nombre non écrit | à trouver | copie `2022-10/63_ap.pdf` |
| Rhône (69) | AP n° « DDT_SST_69_2021_… » | liste SR seulement | communes listées en annexe, nombre non écrit | à trouver | numéro incomplet, date non lue |
| Tarn (81) | arrêté signé à Albi | liste SR seulement | 18 communes (nombre écrit, art. 1er) | à trouver | numéro et date non lus |
| Yonne (89) | AP n° DDT-SHBS-2021-0047, Auxerre, octobre 2021 | liste SR seulement | **aucune commune** | à trouver | jour mal lu |

Extraits mot pour mot (11 à 25 mots) : `releve-lignes.json`, lot 5.

### 1.4 quater Lot 6, Nord-Est et Corse (reçu le 30/11/2026) : 11 départements lus en entier

Copies de la Sécurité routière (`…/2021-12/NN-ap.pdf`), lues en entier à 19 h 10 ; tous permanents ; vérification :
liste SR seulement ; page de la préfecture à trouver. Détail et extraits (10 à 24 mots) : `releve-lignes.json`, lot 6.

| Dép. | Arrêté | Périmètre |
|---|---|---|
| Doubs (25) | n° 25-2021-07-29-00004 du 29/07/2021 selon le recueil 25-2021-062 (en-tête mal lu : à confirmer) | communes listées (art. 1er, carte) |
| Jura (39) | n° 2021-08-19-… (fin mal lue), Lons-le-Saunier, 19/08/2021 | communes listées (art. 1er, carte) |
| Bas-Rhin (67) | recueil spécial du 11/10/2021 ; numéro et date de signature non relevés | communes listées (art. 1, carte) |
| Haut-Rhin (68) | AP n° BSR-2021-302-01, Colmar, 29/10/2021 | communes listées (art. 1er) |
| Haute-Saône (70) | sans numéro imprimé, Vesoul, 20/10/2021 | 42 communes (nombre écrit) ; RN 19, RD 57B et RD 96 (PR 6+490 à 8+840) exclues |
| Vosges (88) | AP n° DDT/315/2021, Épinal, septembre 2021 (jour mal lu) | communes listées (art. 1, carte) |
| Territoire de Belfort (90) | deux arrêtés : massif du Jura, n° 90-2021-08-26-00001 du 26/08/2021 ; massif des Vosges, n° « 90-2021- » (fin non imprimée), date non relevée | communes listées dans chacun ; RD 83 exclue (Vosges) |
| Meurthe-et-Moselle (54) | AP n° 21-086/DDT/AMEJ/STD, Nancy, novembre 2021 (jour mal lu) | **aucune commune** |
| Moselle (57) | recueil du 30/09/2021 ; numéro et date de signature non relevés | communes listées (art. 1er) |
| Corse-du-Sud (2A) | AP n° 2A-2021-10-29-00007 du 29/10/2021 | **aucune commune** |
| Haute-Corse (2B) | numéro et date mal lus par l'OCR | **aucune commune** |

### 1.5 Comment elles s'afficheraient (à valider)

Lignes publiables (arrêté lu en entier, page de la préfecture datée qui le confirme) :

| Département | Obligation | Arrêté en vigueur | Préfecture |
|---|---|---|---|
| Ain (01) | Communes listées | Arrêté du 05/07/2021, modifié le 20/09/2021 et rectifié le 18/10/2021 | ain.gouv.fr |
| Alpes-Maritimes (06) | Communes listées | Arrêté du 04/10/2021, modifié le 10/10/2022 | alpes-maritimes.gouv.fr |
| Ariège (09) | 46 communes listées, sauf certaines voies | Arrêté du 04/10/2021 | ariege.gouv.fr |
| Aude (11) | Communes listées | Arrêté du 01/10/2021 | aude.gouv.fr |
| Drôme (26) | Communes listées | Arrêté du 27/09/2021 | drome.gouv.fr |
| Isère (38) | Communes listées, en entier ou sur certains axes | Arrêté du 12/01/2026 | isere.gouv.fr |
| Loire (42) | Communes listées, sauf certains tronçons | Arrêté de septembre 2021 | loire.gouv.fr |
| Pyrénées-Atlantiques (64) | Communes et voies listées | Arrêté du 26/10/2023 | pyrenees-atlantiques.gouv.fr |
| Savoie (73) | Tout le département | Arrêté du 27/09/2021 | savoie.gouv.fr |
| Haute-Savoie (74) | Tout le département | Arrêté du 30/09/2021 | haute-savoie.gouv.fr |

À trancher avant d'entrer (voir 1.6) : Hautes-Alpes (05 : tout le département ; arrêté d'octobre 2021),
Hautes-Pyrénées (65 : communes et voies listées ; arrêté du 28/09/2021) et Ardèche (07 : communes listées ; arrêté du
01/10/2021 ; page sans date de mise à jour).

En « liste en cours », arrêté lu mais **page de la préfecture à trouver** : Alpes-de-Haute-Provence (182 communes,
27/09/2021), Haute-Garonne (11/10/2021), Pyrénées-Orientales (05/10/2021, modifié le 18/10/2021 ; piste 2026 à
vérifier), Var (23/09/2021), Vaucluse (9 communes, 17/10/2022), les 9 départements « aucune commune » du lot 4
(19, 21, 23, 30, 46, 58, 71, 82, 87) 10 départements du lot 5 (03, 12, 15, 34, 43, 48, 63, 69, 81, 89 ; dont
l'Hérault et l'Yonne, « aucune commune ») et les 11 du lot 6 (25, 39, 54, 57, 67, 68, 70, 88, 90, 2A, 2B). Sans page de la préfecture, ils restent en « liste en cours » (Houssem, 30/11).

Le lien « Préfecture » mène à la page de la préfecture lue (champ 5), inscrite au registre comme source
`arrete-prefectoral` (une par département, titre avec le numéro et la date de l'arrêté, `date_consultation` 2026-11-30)
et citée dans « Sources » (R7-LIEN-EXTERNE). Phrase de date du tableau : « Arrêtés lus le 30/11/2026, sur les sites des
préfectures ou dans leurs copies publiées par la Sécurité routière. Un arrêté peut changer : la page de la préfecture
fait foi. »

### 1.6 Points à trancher par Houssem

1. **Hautes-Alpes** : jour de signature à lire sur le tampon (7 octobre selon le numéro d'acte) ; la cellule dit
   « Arrêté d'octobre 2021 » d'ici là. Pas de page dédiée : la page liée serait l'actualité du 15/11/2021 ; seule
   l'actualité du 13/11/2025 est récente, et la liste SR n'est qu'un indice : la page datée qui confirme l'arrêté est
   faible. Proposition : publier si l'actualité du 13/11/2025 renvoie à l'arrêté de 2021 ; sinon, liste en cours.
2. **Hautes-Pyrénées** : la page de la préfecture (mise à jour le 07/01/2026) ne renvoie à aucun arrêté ; seule la liste
   SR, un indice, désigne celui de 2021. Proposition : liste en cours tant qu'une page de la préfecture ne le confirme
   pas ; le dernier chiffre du numéro reste aussi à lire.
3. **Ariège** : numéro de l'arrêté non imprimé sur la copie (09-2021-10-04-00002 selon le recueil) : il n'est pas
   affiché dans la cellule, mais il entre dans le titre de la source au registre ; à confirmer, ou titre sans numéro.
4. **Lot 4, « aucune commune »** : neuf réponses utiles au lecteur (« pas d'obligation dans mon département »), toutes
   en attente d'une page de la préfecture. Proposition : relever ces pages en priorité. Points propres : Lot, date de
   signature à lire ; Tarn-et-Garonne, numéro incomplet sur la copie (sans effet sur la cellule) ; Saône-et-Loire,
   numéro lu « 2024 » par l'OCR, retenu « 2021 » (à confirmer sur l'image) ; Gard, « mesures locales possibles » (art. 2).
5. **Phrase d'introduction de la section** (« Selon l'arrêté, l'obligation vaut dans tout le département, dans les
   communes qu'il liste, ou dans aucune commune ») : les trois cas sont maintenant établis par des arrêtés lus (Savoie,
   Ain, lot 4). Elle reste à sourcer sur la page : par les lignes du tableau, quand un département « aucune commune » y
   entre ; sinon, la phrase s'arrête aux deux premiers cas.
6. **Ardèche** : la page de la préfecture publie l'arrêté du 01/10/2021 mais n'affiche pas de date de mise à jour ; la
   vérification principale (page datée) manque. Proposition : publier, la page étant celle qui publie l'arrêté en
   vigueur et la liste SR concordant ; ou liste en cours si Houssem s'en tient à la page datée.
7. **Loire** : jour de signature mal lu (scan publié le 30/09/2021) ; la cellule dit « Arrêté de septembre 2021 ».
8. **Cantal** : la piste n° 2023-99 n'est pas vérifiée ; à regarder avec la page de la préfecture, avant d'entrer.
9. **Dates ou numéros non lus** (sans effet tant que les pages manquent) : Hérault (date), Rhône (numéro, date), Tarn
   (numéro, date), Yonne (jour).
10. **Pyrénées-Orientales** : la piste « 2026-273-0001 » (un arrêté de 2026 ?) reste à vérifier quand la page de la
   préfecture sera trouvée.

### 1.7 État à la fin du premier passage (30/11/2026, 19 h 10)

Les 48 départements ont un arrêté lu en entier. **10 publiables, 3 à trancher, 35 sans page de la préfecture.**
Pour un département, le tableau dit « aucune commune » dans 14 cas lus (19, 21, 23, 30, 34, 46, 54, 58, 71, 82, 87, 89,
2A, 2B), tous aujourd'hui sans page de la préfecture.

### 1.8 Ce qui bloque la publication, département par département (pour le passage suivant)

Règles appliquées : une ligne entre avec (a) l'arrêté lu en entier, (b) une **page de la préfecture datée** qui confirme
cet arrêté (ou, pour « aucune commune », qui dit qu'il n'y a pas d'obligation), (c) une **date de l'arrêté** affichable.
Proposition, à confirmer par Houssem : un jour illisible n'empêche pas la ligne, la cellule dit le mois (« Arrêté de
septembre 2021 ») ; un mois illisible l'empêche. Un numéro mal lu n'apparaît pas dans le tableau : il ne bloque pas (le
titre de la source au registre s'écrit alors sans numéro).

**A. Publiables (10) : rien ne bloque.** Ain (01), Alpes-Maritimes (06), Ariège (09), Aude (11), Drôme (26), Isère (38),
Loire (42), Pyrénées-Atlantiques (64), Savoie (73), Haute-Savoie (74). Facultatif : jour de l'arrêté de la Loire
(cellule « septembre 2021 ») ; numéro de l'Ariège (titre du registre).

**B. À trancher par Houssem (3)** :

| Dép. | Ce qui bloque | À faire au passage suivant |
|---|---|---|
| Hautes-Alpes (05) | pas de page dédiée : seules des actualités (15/11/2021, 13/11/2025) ; jour de l'arrêté mal lu | voir si l'actualité du 13/11/2025 renvoie à l'arrêté de 2021 ; lire le jour sur le tampon |
| Ardèche (07) | page de la préfecture sans date de mise à jour | décision de Houssem (page non datée admise ou non) |
| Hautes-Pyrénées (65) | la page datée du 07/01/2026 ne renvoie à aucun arrêté | trouver une page de la préfecture qui cite l'arrêté du 28/09/2021 ; dernier chiffre du numéro (facultatif) |

**C. Page de la préfecture à trouver (35)** ; pour chacun, la page doit être datée et citer l'arrêté (ou dire « pas
d'obligation ») :

| Dép. | Page | Date de l'arrêté | Autre point |
|---|---|---|---|
| Allier (03) | à trouver | 28/09/2021 | — |
| Alpes-de-Haute-Provence (04) | à trouver (site refondu, recherche en 403) | 27/09/2021 | — |
| Aveyron (12) | à trouver | 06/10/2021 | — |
| Cantal (15) | à trouver | 09/09/2021 | **piste n° 2023-99 à vérifier** (arrêté temporaire, ou nouvel arrêté ?) |
| Corrèze (19) | à trouver | 06/10/2021 | — |
| Côte-d'Or (21) | à trouver | 04/10/2021 | — |
| Creuse (23) | à trouver | 20/09/2021 | — |
| Doubs (25) | à trouver | **29/07/2021 à confirmer sur la copie** (en-tête mal lu) | — |
| Gard (30) | à trouver | 23/09/2021 | — |
| Haute-Garonne (31) | à trouver (recherche du site sans réponse) | 11/10/2021 | — |
| Hérault (34) | à trouver | **date de signature non lue** (recueil du 07/12/2021) | — |
| Jura (39) | à trouver | 19/08/2021 | fin du numéro (facultatif) |
| Haute-Loire (43) | à trouver | 16/09/2021 | — |
| Lot (46) | à trouver | **date de signature non lue** | — |
| Lozère (48) | à trouver (seul le PDF de l'arrêté est connu sur lozere.gouv.fr) | 15/10/2021 | — |
| Meurthe-et-Moselle (54) | à trouver | novembre 2021 (jour mal lu) | — |
| Moselle (57) | à trouver | **date de signature non relevée** (recueil du 30/09/2021) | numéro non relevé (facultatif) |
| Nièvre (58) | à trouver | 28/09/2021 | — |
| Puy-de-Dôme (63) | à trouver | 11/10/2022 | — |
| Pyrénées-Orientales (66) | à trouver | 05/10/2021, modifié le 18/10/2021 | **piste « 2026-273-0001 » à vérifier** (un arrêté de 2026 le remplacerait) |
| Bas-Rhin (67) | à trouver | **date de signature non relevée** (recueil spécial du 11/10/2021) | numéro non relevé (facultatif) |
| Haut-Rhin (68) | à trouver | 29/10/2021 | — |
| Rhône (69) | à trouver | **date non lue** | numéro incomplet (facultatif) |
| Haute-Saône (70) | à trouver | 20/10/2021 | — |
| Saône-et-Loire (71) | à trouver | 13/09/2021 | numéro lu « 2024 » par l'OCR (facultatif) |
| Tarn (81) | à trouver | **date non lue** | numéro non lu (facultatif) |
| Tarn-et-Garonne (82) | à trouver | 28/09/2021 | numéro incomplet sur la copie (facultatif) |
| Var (83) | à trouver | 23/09/2021 | — |
| Vaucluse (84) | à trouver | 17/10/2022 | — |
| Haute-Vienne (87) | à trouver | 27/09/2021 | — |
| Vosges (88) | à trouver | septembre 2021 (jour mal lu) | — |
| Yonne (89) | à trouver | octobre 2021 (jour mal lu) | — |
| Territoire de Belfort (90) | à trouver | Jura : 26/08/2021 ; **Vosges : date non relevée** | deux arrêtés : la cellule dira les deux dates |
| Corse-du-Sud (2A) | à trouver | 29/10/2021 | — |
| Haute-Corse (2B) | à trouver | **date non lue** (OCR) | numéro non lu (facultatif) |

Dates à lire sur les copies (9) : Doubs, Hérault, Lot, Moselle, Bas-Rhin, Rhône, Tarn, Territoire de Belfort (massif des
Vosges), Haute-Corse. Pistes à vérifier (2) : Cantal 2023-99, Pyrénées-Orientales 2026-273-0001.

### 1.9 Décisions de Houssem du 30/11/2026 (17 h 20 à 17 h 35) et intégration

- **Lien sans page de la préfecture** (« Copie Sécurité routière ») : le lien du tableau est la copie de l'arrêté publiée
  par la Sécurité routière ; si l'arrêté lu est publié sur le site de la préfecture (PDF ou recueil), ce lien passe avant.
  Champ 3 de ces lignes : « liste de la Sécurité routière consultée le 30/11/2026 », plus le résultat de la recherche d'un
  arrêté plus récent (passage 2). **Ces lignes restent hors du paquet final jusqu'au passage 2.** Colonne « Préfecture »
  renommée « Source » (lien « préfecture » ou « Sécurité routière »).
- **Ardèche** : page de la préfecture sans date admise ; ligne publiable.
- **Dates** : jour illisible, la cellule dit le mois ; date absente, « arrêté publié le … » ; sans l'un ni l'autre, liste en
  cours. Dates relues à l'image le 30/11 (tampons, 300 ppp) : Doubs 29/07/2021 ; Hautes-Alpes 07/10/2021 ; Hérault
  « arrêté publié le 07/12/2021 » ; Loire 28/09/2021 ; Lot « octobre 2021 » ; Meurthe-et-Moselle 15/11/2021 ; Moselle
  30/09/2021 ; Bas-Rhin 11/10/2021 ; Rhône 05/10/2021 ; Vosges 20/09/2021 ; Territoire de Belfort, massif des Vosges
  04/10/2021 ; Haute-Corse 23/11/2021 (numéro d'acte 2B-2021-11-23-00002) ; Jura 19/08/2021 ; **Tarn : ni date ni numéro,
  bloqué**.
- **Hautes-Alpes et Hautes-Pyrénées** : lien = la copie de l'arrêté ; la page du 07/01/2026 des Hautes-Pyrénées va au
  champ 3 comme indice.
- **Heures de lecture** (champ 8) corrigées d'après les fichiers, heure de Paris : Isère 16 h 22, Ain 16 h 27,
  Alpes-Maritimes 16 h 28, Savoie et Drôme 16 h 30, Haute-Savoie 16 h 35, Pyrénées-Atlantiques et Pyrénées-Orientales
  17 h 06, recueil du Cantal 17 h 14 ; copies de la Sécurité routière entre 16 h 45 et 17 h 20.
- **Cas B26 hors commune loi montagne, sans pneus hiver ni chaînes** (« Non, idée reportée ») : pas de ligne ; à proposer
  pour les « Idées reportées » du journal (`docs/04`) : « Loi montagne : dire ce que demande le panneau B26 à une voiture
  sans pneus hiver ni chaînes hors d'une commune soumise à l'obligation ; source à chercher : Sécurité routière, code de la
  route ».

**Intégré sur `etape-12/loi-montagne` le 30/11/2026** (sans pull request, décision 1) : le tableau des départements avec
**les 11 lignes publiables** (Ain, Alpes-Maritimes, Ardèche, Ariège, Aude, Drôme, Isère, Loire, Pyrénées-Atlantiques,
Savoie, Haute-Savoie ; toutes avec la page de la préfecture, colonne « Source ») et la liste en cours des 37 autres ; le
panneau B26 dans le texte ; la reprise des lignes 151, 153 et 177 (2.3). L'encadré n'est pas modifié (ligne 4 : 2.4, en
attente). Détail : section 4.

### 1.10 Ce qui reste bloqué (37 départements), pour le passage 2

- **Tarn (81)** : ni date ni numéro sur la copie ; date à trouver.
- **36 lignes liées à une copie** (Sécurité routière, ou préfecture quand elle publie l'arrêté lu), qui attendent la
  recherche d'un arrêté plus récent : Allier (03), Alpes-de-Haute-Provence (04), Hautes-Alpes (05), Aveyron (12),
  Cantal (15, **et la piste n° 2023-99**), Corrèze (19), Côte-d'Or (21), Creuse (23), Doubs (25), Gard (30),
  Haute-Garonne (31), Hérault (34), Jura (39), Haute-Loire (43), Lot (46), Lozère (48), Meurthe-et-Moselle (54),
  Moselle (57), Nièvre (58), Puy-de-Dôme (63), Hautes-Pyrénées (65), Pyrénées-Orientales (66, **et la piste
  2026-273-0001**), Bas-Rhin (67), Haut-Rhin (68), Rhône (69), Haute-Saône (70), Saône-et-Loire (71), Tarn-et-Garonne (82),
  Var (83), Vaucluse (84), Haute-Vienne (87), Vosges (88), Yonne (89), Territoire de Belfort (90), Corse-du-Sud (2A),
  Haute-Corse (2B). Dont 14 « aucune commune ».
- **Lien de la préfecture possible** (copie de l'arrêté publiée par la préfecture, à confirmer que c'est l'arrêté lu) :
  Lozère (PDF `lozere.gouv.fr/contenu/telechargement/27189/194894/…`, lu en entier le 10/11) ; Pyrénées-Orientales
  (recueil spécial `RS+20211020-01.pdf`, lu le 30/11) ; pistes du relevé du 10/11, non relues : Puy-de-Dôme
  (`63_ap_HIVER.pdf`), Haute-Loire (recueil 43-2021-139, sur `haute-loire.gouv.fr`), Doubs (recueil 25-2021-062),
  Hautes-Pyrénées (recueil 65-2021-223), Alpes-de-Haute-Provence (recueil 04-2021-084, ancienne adresse introuvable).

## 2. Panneau B26 (P3b)

Dessin, place, composant, captures : `conception.md`, partie 2 ; dessin `dessins/panneau-b26.svg`. Formes validées par
Houssem le 30/11/2026 à 16 h 10 (tableau compact, carte sombre du B26).

### 2.1 Ce que dit Légifrance (lu avec Houssem le 30/11/2026, 16 h 25, dans son Chrome)

Arrêté du 24 novembre 1967 relatif à la signalisation des routes et des autoroutes, version en vigueur au 30/11/2026 :

1. **Article 4, « B. — Panneaux d'obligation »**, en vigueur depuis le 24/03/2024 (modifié par l'arrêté du 15/03/2024,
   article 3) : « Panneau B 26 Chaînes à neige obligatoires sur au moins deux roues motrices. Pour les véhicules de
   catégories M1 et N1, M2 et M3, et N2 et N3 sans remorque ni semi-remorque, le port de pneumatiques hiver selon les
   conditions de l'article D. 314-8 du code de la route est admis pour le respect de cette prescription. » **C'est
   l'article à citer pour le B26** ; la page cite déjà l'article 4 (juste) : la date de version s'ajoute.
2. **Article 5**, phrase sur l'encart « chaînes à neige obligatoires » à côté du B26 : Légifrance affiche cette version
   « en vigueur du 24 mars 2024 au 08 septembre 2025 ». Son état actuel n'est pas établi : **non cité**.
3. **Aucun modèle de panneau** dans le texte consolidé (pas d'image) : « d'après le modèle officiel » est retiré de la
   légende ; le dessin reste « Illustration decodauto. », fait d'après la forme du panneau (repère : `conception.md`, 2).

### 2.2 Légende du dessin (à valider)

« **Panneau B26** : chaînes à neige obligatoires sur au moins deux roues motrices. Une voiture ou un utilitaire léger
équipé de pneus hiver conformes au code de la route le respecte aussi. **Illustration decodauto.** »

Texte recommandé par Houssem le 30/11, d'après l'article 4 seulement ; le « sauf panonceau » n'est pas dans la légende
(l'article 4 ne le dit pas). Captures : `maquettes/b26-sombre/` (retenue) et `maquettes/b26-clair/`, 375 × 667 et
1366 × 800, police chargée et police de secours, sans débordement ; haut du dessin à 6 820 px au téléphone (6 846 px avec
la police de secours) et 3 830 px sur ordinateur.

### 2.3 Le « sauf panonceau » de la page : ce qui le source

- **Sécurité routière : oui.** `securite-routiere-equipements-hivernaux`, rubrique « Le panneau de signalisation B26 »
  (relevé du 03/11/2026, `travaux/etape-6/textes/securite-routiere-equipements-hivernaux.md`) : « Sauf port exclusif de
  chaînes précisé sur panonceau, les véhicules possédant les équipements prévus par la nouvelle réglementation, seront
  réputés satisfaire à l'obligation instaurée par le panneau B26. » C'est la citation de la ligne 2 de l'encadré.
- **Ligne 153 du texte** : elle cite, pour toute la phrase (pneus hiver admis, sauf panonceau), l'arrêté de 1967,
  article 4, et l'arrêté du 23/06/2021, article 7. L'article 4 ne dit pas le panonceau ; l'article 7 de 2021 n'est relevé
  que par extrait (10/11) et ce qu'il a modifié n'est plus établi (point 2.1, 2). **Reprise proposée** (à valider) :

  > Pour une voiture ou un utilitaire léger, le port de pneus hiver est admis pour respecter ce panneau
  > ({{cite:arrete-1967-11-24-signalisation|article 4, version en vigueur depuis le 24/03/2024}}). Selon la Sécurité
  > routière, ce n'est plus le cas quand un panonceau précise que seules les chaînes sont admises
  > ({{cite:securite-routiere-equipements-hivernaux|rubrique « Le panneau de signalisation B26 »}}).

  (La phrase suivante, « La Sécurité routière dit la même chose. », est retirée : elle devient redondante.) L'arrêté du
  23/06/2021 reste cité ligne 121 pour les panneaux B58 et B59.
- Lignes 151 et 177 (« le panneau qui rend les chaînes obligatoires (B26) les impose » ; « Le panneau B26, qui impose
  les chaînes sur route enneigée ») : **reprise proposée**, d'après l'article 4 :
  - ligne 151 : « Mais sur une route enneigée, le panneau B26 impose des chaînes, ou des pneus hiver pour une voiture ou
    un utilitaire léger, y compris hors de la période d'hiver. » ;
  - ligne 177 : « Le panneau B26, qui impose des chaînes ou, pour une voiture, des pneus hiver sur route enneigée, relève
    d'une autre règle : c'est une signalisation routière. »
- Registre : `arrete-1967-11-24-signalisation`, `date_consultation` portée au 2026-11-30 (lu par Houssem sur Légifrance).

### 2.4 Ligne 4 de l'encadré : nouveau texte (choix de Houssem « Oui, préciser », 30/11) — **à valider, empreinte après**

Ligne actuelle (validée le 03/11/2026) : situation « Sur route enneigée, devant le panneau qui rend les chaînes
obligatoires (B26), avec des chaînes ou chaussettes à neige à bord » ; « Oui, avec précautions » ; urgence immédiate ;
action « Montez les chaînes ou chaussettes au premier endroit sûr, avant de continuer. » ; une citation (Sécurité routière).

Nouvelle ligne proposée, d'après l'article 4 :

```yaml
  - situation: "Sur route enneigée, devant le panneau B26 (chaînes à neige obligatoires), sans pneus hiver, avec des chaînes ou chaussettes à neige à bord"
    verdict: oui avec précautions
    urgence: immédiate
    action: "Montez les chaînes ou chaussettes sur au moins deux roues motrices au premier endroit sûr, avant de continuer. Une voiture ou un utilitaire léger en pneus hiver conformes au code de la route respecte aussi ce panneau."
    citations:
      - source: arrete-1967-11-24-signalisation
        emplacement: "article 4, B (version en vigueur depuis le 24/03/2024)"
        extrait: "Panneau B 26 Chaînes à neige obligatoires sur au moins deux roues motrices. Pour les véhicules de catégories M1 et N1, M2 et M3, et N2 et N3 sans remorque ni semi-remorque, le port de pneumatiques hiver selon les conditions de l'article D. 314-8 du code de la route est admis pour le respect de cette prescription."
        verdict: oui avec précautions
        urgence: immédiate
      - source: securite-routiere-equipements-hivernaux
        emplacement: rubrique « Le panneau de signalisation B26 »
        extrait: "sur des routes enneigées, y compris hors période hivernale, le port – et non la simple détention – de chaînes est obligatoire."
        verdict: oui avec précautions
        urgence: immédiate
```

- Ce qui change : la situation dit « sans pneus hiver » et nomme le panneau ; l'action dit « sur au moins deux roues
  motrices » et l'équivalence des pneus hiver (article 4) ; une citation de première main s'ajoute (article 4), la
  citation de la Sécurité routière reste. Verdict et urgence inchangés : « Oui, avec précautions », immédiate. La ligne 2
  (« Avec quatre pneus hiver ») garde le cas du panonceau qui exige les chaînes.
- Mots : situation 23 mots, action 37 mots ; extrait de l'article 4 : 314 caractères (400 au plus) ; aucun mot repère de
  la grille dans l'extrait (pas d'alerte attendue).
- **Non couvert, signalé** : une voiture sans pneus hiver ni chaînes devant un B26 hors d'une commune soumise à la loi
  montagne. La ligne 1 parle des communes soumises à l'obligation ; aucune source lue ne donne le niveau pour ce cas.
  Pas de ligne nouvelle sans source (charte §2.2) ; à décider par Houssem s'il en veut une.
- Après la validation de Houssem : la ligne entre dans `src/content/pneus/loi-montagne.md`, puis l'empreinte de
  validation est recalculée (`npm run empreinte -- src/content/pneus/loi-montagne.md`) et posée, jamais avant.

## 3. Ce qui reste

- Décision de Houssem sur la reprise du relevé (rythme plus lent, ou son navigateur).
- Vérifications 2.1 par Houssem.
- Validation des deux variantes de la charte (tableau des départements, panneau dans le texte), puis intégration : contenu,
  registre des sources (une source `arrete-prefectoral` par département publié), marqueur `{{panneau:b26}}`, contrôles,
  « Mis à jour le » changé, title et H1 inchangés ; contrôles verts ; une revue indépendante ; pull request en brouillon.

## 4. Intégration du 30/11/2026 (branche `etape-12/loi-montagne`, sans pull request)

- `src/content/pneus/loi-montagne.md` : section « Dans quels départements les pneus hiver ou les chaînes sont-ils
  obligatoires ? » après la première, avec `{{tableau:compact}}` (élément unique ; le tableau des équipements reste un
  tableau du texte), la date du relevé et la liste en cours ; panneau B26 (`{{panneau:panneau-b26|…}}`) après le paragraphe
  qui le nomme ; lignes 151, 153 et 177 reprises (2.3) ; « Que faire avant de partir » renvoie aussi au tableau ;
  `date_modification` au 2026-11-30 (vraie modification : faits et sources nouveaux) ; title, H1, description et encadré
  inchangés (empreinte de validation inchangée).
- `data/sources.json` : 11 sources `arrete-prefectoral` (`prefecture-<département>-equipements-hivernaux`, page de la
  préfecture, consultée le 2026-11-30) ; `arrete-1967-11-24-signalisation` : version en vigueur depuis le 24/03/2024,
  consultée le 2026-11-30.
- Code et charte : `{{tableau:compact}}` (`src/lib/modeles.ts`, `src/lib/format2.ts`) ; `{{panneau:<fichier>|<texte
  alternatif>}}` (`panneauxDuTexte`, `src/lib/format2.ts`), dessin `src/illustrations/panneau-b26.svg` ; variantes
  `tableau-compact` et `panneau-texte` dans `src/styles/charte-b.css` ; tests `tests/panneau-et-tableau-compact.test.ts`
  (7) ; attendu de l'élément unique mis à jour (`tests/modeles.test.ts`) ; `tests/format1.ts` retire le panneau (format 2
  seulement). `docs/11` sera mis à jour par la pull request de la copie `docs/`, après la note au journal.
- Contrôles du 30/11 : `npm run schemas` 0 erreur ; `npm test` 946 sur 946 ; `npm run build` 0 erreur bloquante (5 alertes,
  les mêmes que sur `main`) ; `npm run liens` 0 problème ; `verifier-indexation-durable --base origin/main` (avec
  `SITE_INDEXABLE=true`, comme la CI) 0 erreur, 40 pages publiées inchangées.
- Captures (`captures/integration/`), 375 × 667 et 1366 × 800, police chargée et police de secours : tableau
  (`tableau/`), panneau (`b26/`), premier écran (`apres-premier-ecran-*`). Section du tableau : haut à 3 514 px au
  téléphone (2 138 px sur ordinateur), 2 144 px de haut au téléphone pour 11 lignes et la liste en cours (992 px sur
  ordinateur) ; haut du panneau à 7 662 px au téléphone (7 688 px avec la police de secours), 4 132 px sur ordinateur ;
  aucun défilement horizontal ; premier écran et haut du visuel inchangés (la section commence après la première section).
- Reste avant la pull request : passage 2 (lignes liées à une copie), validation par Houssem de la légende du B26 (2.2),
  des reprises de texte (2.3), de la ligne 4 (2.4) et des lignes du tableau ; Lighthouse ; une revue indépendante.

