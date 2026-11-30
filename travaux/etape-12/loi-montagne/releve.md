# Lot loi montagne (audit n° 2, P3 et P3b) : relevé des arrêtés préfectoraux

Reprise du livrable 8.3.1b (branche `etape-8/departements-loi-montagne` : méthode, 5 départements relevés les 10 et
11/11/2026, blocage du 10/11). Lancé par Houssem le 30/11/2026 à 12 h 24 (heure de Tunis). Liste des 48 départements :
page « Équipements hivernaux : départements et communes » de la Sécurité routière, relevée le 03/11/2026
(`travaux/etape-6/textes/securite-routiere-equipements-hivernaux.md`).

Règle du relevé : une ligne du tableau seulement quand l'arrêté en vigueur est lu en entier sur le site de la préfecture
(numéro, date, modifications et abrogations, périmètre), avec l'adresse lue, la date de consultation et un extrait court ;
sinon « liste en cours ». Aucun texte long d'arrêté dans le dépôt (dépôt public).

## Accès (30/11/2026)

- 13 h 35 (heure de Tunis) : Houssem choisit d'ouvrir les sites. Ajout à l'environnement de la session, en trois demandes
  acceptées (l'outil limite une demande à 20 sites) : les 48 sites `www.<département>.gouv.fr`, `www.legifrance.gouv.fr`,
  `www.securite-routiere.gouv.fr`.
- **Légifrance** : page de vérification anti-robot (Cloudflare, réponse 403) ; elle ne se passe pas depuis la session.
  Le modèle officiel du panneau B26 sera vérifié dans le navigateur de Houssem.

## Journal des lectures (heures UTC, 30/11/2026)

| Heure | Adresse | Réponse |
|---|---|---|
| 13:20:24 | Isère, page « Équipements hivernaux obligatoires : les règles à connaître en Isère » | 200 |
| 13:20:59 | Savoie, recherche du site (« equipements hivernaux », avec redirection) | 200 |
| 13:21:20 | Savoie, recherche du site (« "période hivernale" », avec redirection) | 200 |
| 13:22:11 | Savoie, page « Équipements obligatoires en période hivernale : soyez prêts » | 200 |
| 13:23:56 | Savoie, dépliant PDF `equipements_hivernaux_planche_2021.pdf` | **coupé** : HTTP/2 `ENHANCE_YOUR_CALM` |

**Blocage à 13 h 23 min 56 s UTC.** La connexion au site de la préfecture de la Savoie est fermée par le signal HTTP/2
`ENHANCE_YOUR_CALM` (limitation de débit). Le même type de requête vers un autre site (Wikimedia) passe : la limite vient
du site de l'État, pas du proxy de la session. Le relevé s'est arrêté seul (règle : arrêt au premier blocage). Les trois
premières requêtes, envoyées pour régler la recherche, l'ont été en moins d'une minute, plus vite que le rythme convenu
(une lecture toutes les une à deux minutes) : la Savoie a reçu cinq à six requêtes en trois minutes et demie.
**Aucune requête aux sites de l'État depuis**, en attendant la décision de Houssem sur la reprise.

## Ce que disent les pages lues le 30/11 (pas encore des lignes du tableau)

- **Isère** — https://www.isere.gouv.fr/Actions-de-l-Etat/Securites/Securite-routiere/Equipements-hivernaux-obligatoires-les-regles-a-connaitre-en-Isere
  (« Mis à jour le 27/10/2026 ») : « L’arrêté préfectoral du 12 janvier 2026 actualise la liste des communes
  concernées. » Arrêté en lien (`/contenu/telechargement/81395/628842/file/2026_AP_PneuHiver_038.pdf`), **non lu** :
  liste en cours.
- **Savoie** — https://www.savoie.gouv.fr/Actions-de-l-Etat/Transports-deplacements-et-securite-routiere/Securite-routiere/Equipements-obligatoires-en-periode-hivernale-soyez-prets
  (« Mis à jour le 20/10/2026 ») : « En Savoie, cette mesure s'applique sur l'ensemble du département. » La page ne
  cite pas d'arrêté : **arrêté à trouver et à lire**, liste en cours.

## État des 5 départements relevés les 10 et 11/11 (repris tels quels, à revérifier avant publication)

| Département | Ce qui a été lu | Arrêté lu en entier ? |
|---|---|---|
| Ain (01) | Communiqué de la préfecture du 23/10/2026 : « l'arrêté préfectoral du 5 juillet 2021 fixe la liste des communes » ; modifié le 20/09/2021, rectifié le 18/10/2021 | non |
| Alpes-Maritimes (06) | Page de la préfecture : AP n° 73-2021 du 04/10/2021, modifié par l'AP n° 59-2022 du 10/10/2022 | à confirmer |
| Ardèche (07) | Page de la préfecture : arrêté du 01/10/2021, 169 communes, liste et carte jointes | non |
| Isère (38) | Page de la préfecture (11/11, puis 30/11) : arrêté du 12/01/2026 | non (PDF non lu) |
| Lozère (48) | Arrêté n° PREF/CAB/SIDPC/2021-288-001 du 15/10/2021, art. 1er : tout le département | oui ; un arrêté de 2022 est à vérifier |

Seule la Lozère a son arrêté lu en entier, et un arrêté de 2022 reste à vérifier : **aucune ligne n'est publiable à ce
jour.** Les maquettes du tableau (`maquettes/`) utilisent ces cinq lignes pour le dessin seulement.

## Décision du 30/11/2026, 16 h 10 : le relevé se fait depuis le PC de Houssem

Houssem, choix « Depuis ton PC, par Claude » : le relevé est fait par Claude dans le navigateur du PC de Houssem (chat de
pilotage), qui transmet les lignes par lots. **Cette session n'envoie plus aucune requête aux sites de l'État.**

### Point de départ : les 48 départements, ce qui est connu (relevés des 10, 11 et 30/11)

« Lu en entier » = arrêté en vigueur lu en entier sur le site de la préfecture. Les pistes hors des sites des préfectures
(presse, Assemblée nationale, tribunal, DIR) ne sont pas des sources du tableau : elles aident seulement à chercher.
Relevé de l'agent du 10/11 : `git show e68ad1e:travaux/etape-8/textes/loi-montagne-arretes-agent.json` (aucun « sûr »).

| Dép. | Ce qui est connu | Adresse déjà connue | Lu en entier |
|---|---|---|---|
| Ain (01) | Communiqué du 23/10/2026 : AP du 05/07/2021, modifié le 20/09/2021, rectifié le 18/10/2021 ; communes listées | page : https://www.ain.gouv.fr/Actions-de-l-Etat/Securite-et-education-routieres.-transports-et-deplacements/Infrastructures-routieres-et-transports/Transports-et-deplacements/Obligation-d-equipement-de-certains-vehicules-en-periode-hivernale | non |
| Allier (03) | Communiqué non daté : arrêté joint, « certaines communes » (huit communes de la Montagne bourbonnaise nommées) ; numéro et date inconnus | https://www.allier.gouv.fr/contenu/telechargement/8581/65288/file/communique_pref_vd.pdf | non |
| Alpes-de-Haute-Provence (04) | AP n° 2021-270-001 du 27/09/2021, communes listées (recueil 04-2021-084) | https://www.alpes-de-haute-provence.gouv.fr/contenu/telechargement/29119/164814/file/recueil-04-2021-084-recueil-des-actes-administratifs.pdf | non |
| Hautes-Alpes (05) | rien | — | non |
| Alpes-Maritimes (06) | AP n° 73-2021 du 04/10/2021, modifié par l'AP n° 59-2022 du 10/10/2022 ; communes listées | page : https://www.alpes-maritimes.gouv.fr/Actions-de-l-Etat/Securite-routiere-et-deplacements/La-Securite-Routiere/Obligation-d-equipement-de-certains-vehicules-en-periode-hivernale/Obligation-d-equipement-de-certains-vehicules-en-periode-hivernale | non |
| Ardèche (07) | Arrêté du 01/10/2021 ; page : 169 communes, liste et carte jointes | page : https://www.ardeche.gouv.fr/Actions-de-l-Etat/Transports.-deplacements-et-securite-routiere/Securite-routiere-et-circulation/Obligation-d-equipement-de-certains-vehicules-en-periode-hivernale | non |
| Ariège (09) | Arrêté n° 09-2021-10-04-00002 « fixant la liste des communes » (recueil 09-2021-149) | AP : https://www.ariege.gouv.fr/content/download/24415/147881/file/AP_%C3%A9quipements%20sp%C3%A9ciaux_09.pdf ; recueil : https://www.ariege.gouv.fr/content/download/24418/147893/file/recueil-09-2021-149-recueil-des-actes-administratifs.pdf | non |
| Aude (11) | AP n° 2021-051 du 01/10/2021 (page mise à jour le 11/12/2023) | page : https://www.aude.gouv.fr/Actions-de-l-Etat/Transport.-deplacement-et-securite-routiere/Securite-routiere/Actualites/Rappel-obligation-d-equipements-en-periode-hivernale-du-1er-novembre-au-31-mars ; AP : https://www.aude.gouv.fr/contenu/telechargement/26906/185793/file/AP2021-051_equipements-hivernaux.pdf | non |
| Aveyron (12) | Arrêté non trouvé (recueils 12-2021-107 et 12-2022-178 consultés) ; fiche DIR Massif central 2025-2026 (piste) | — | non |
| Cantal (15) | AP n° 2021-1221 (septembre 2021), puis AP n° 2022-443 (recueil 15-2022-037, 02/04/2022) ; repère : AP n° 2023-99 ; communiqué 2021 : « l'ensemble du réseau routier » | communiqué : https://www.cantal.gouv.fr/contenu/telechargement/10642/92542/file/2021-09-17-_obligation_equipement_periode_hivernale_vf.pdf ; recueil : https://www.cantal.gouv.fr/contenu/telechargement/11352/96092/file/recueil-15-2022-037-recueil-des-actes-administratifs-special.pdf | non |
| Corrèze (19) | Communiqué du 23/09/2021 : pas d'obligation, « un arrêté préfectoral sera publié rapidement » (non trouvé) | https://www.correze.gouv.fr/index.php/contenu/telechargement/24498/159595/file/20210923+CP+pneus+neige.pdf | non |
| Corse-du-Sud (2A) | Piste presse 2021 : Corse non concernée | — | non |
| Haute-Corse (2B) | Idem | — | non |
| Côte-d'Or (21) | rien | — | non |
| Creuse (23) | rien | — | non |
| Doubs (25) | AP n° 25-2021-07-29-00004 du 29/07/2021 (recueil 25-2021-062) ; communes listées | https://www.doubs.gouv.fr/index.php/contenu/telechargement/32994/207496/file/recueil-25-2021-062-recueil-des-actes-administratifs.pdf | non |
| Drôme (26) | AP n° 26-2021-09-… signé le 27/09/2021 (recueil spécial 26-2021-185) ; communes listées | https://www.drome.gouv.fr/contenu/telechargement/18793/124913/file/raa_special_no_26-2021-185.pdf | non |
| Gard (30) | Aucun arrêté retenant des communes trouvé | — | non |
| Haute-Garonne (31) | rien | — | non |
| Hérault (34) | Communiqué du 14/10/2021 : pas d'obligation (non lu) | https://www.herault.gouv.fr/contenu/telechargement/40267/263582/file/20211014_CP_hiver_d%C3%A9cret%20%C3%A9quipement_H%C3%A9rault.pdf | non |
| Isère (38) | Page (mise à jour le 27/10/2026, lue le 30/11) : arrêté du 12/01/2026, qui « actualise la liste des communes » | page : https://www.isere.gouv.fr/Actions-de-l-Etat/Securites/Securite-routiere/Equipements-hivernaux-obligatoires-les-regles-a-connaitre-en-Isere ; AP : https://www.isere.gouv.fr/contenu/telechargement/81395/628842/file/2026_AP_PneuHiver_038.pdf | non |
| Jura (39) | Arrêté non identifié ; communiqués du 28/10/2022 et du 31/10/2023 | https://www.jura.gouv.fr/contenu/telechargement/28038/217809/file/20231031_CP_Obligation%20%C3%A9quipements%20sp%C3%A9ciaux.pdf | non |
| Loire (42) | AP n° DT-21-0351 (septembre 2021) ; repère : AP n° 24-0780 ; piste : 193 communes (réponse ministérielle n° 3039, JO du 31/01/2023) | — | non |
| Haute-Loire (43) | AP n° DSC-SESR 2021-47 du 16/09/2021 (recueil spécial 43-2021-139) : « toutes les communes du département » (lu par l'agent dans le recueil) | https://haute-loire.gouv.fr/contenu/telechargement/6035/47765/file/recueil-43-2021-139-recueil-des-actes-administratifs-special.pdf | non (à relire) |
| Lot (46) | Repère : communiqué « aucune commune concernée » | — | non |
| Lozère (48) | AP n° PREF/CAB/SIDPC/2021-288-001 du 15/10/2021, art. 1er : « l'ensemble des communes du département » ; un arrêté de 2022 est à vérifier | AP : https://www.lozere.gouv.fr/contenu/telechargement/27189/194894/file/arret%C3%A9-pneus-hiverv-Sign%C3%A9.pdf ; 2022 : https://www.lozere.gouv.fr/content/download/27799/198335/file/arr%C3%AAt%C3%A9.pdf | oui (10/11), sauf l'arrêté de 2022 |
| Meurthe-et-Moselle (54) | Repère : communiqué « aucune commune concernée » | — | non |
| Moselle (57) | Arrêté fixant la liste des communes (numéro et date inconnus) ; piste : 65 communes (réponse ministérielle n° 1268) | — | non |
| Nièvre (58) | rien | — | non |
| Puy-de-Dôme (63) | AP n° 2022149 (octobre 2022 ; 11/10/2022 selon le communiqué), pris après l'annulation de l'AP du 16/09/2021 ; communiqué : 161 communes (lu par l'agent, OCR) | AP : https://www.puy-de-dome.gouv.fr/contenu/telechargement/24128/201139/file/63_ap_HIVER.pdf ; communiqué : https://www.puy-de-dome.gouv.fr/contenu/telechargement/18711/154800/file/221011_cp_equipements_hivernaux_site_ide.pdf | non (à relire) |
| Pyrénées-Atlantiques (64) | Arrêtés annuels ; dernier trouvé : AP n° 64-2023-10-26-00031 (recueil spécial 64-2023-268) ; arrêté 2026-2027 non trouvé | https://www.pyrenees-atlantiques.gouv.fr/contenu/telechargement/50093/370644/file/recueil-64-2023-268-recueil-des-actes-administratifs-special-1.pdf | non |
| Hautes-Pyrénées (65) | AP n° 65-2021-09-28-00004 du 28/09/2021 « fixant la liste des communes et des voies concernées » (recueil 65-2021-223) | https://www.hautes-pyrenees.gouv.fr/contenu/telechargement/11533/83704/file/recueil-65-2021-223-recueil-des-actes-administratifs.pdf | non |
| Pyrénées-Orientales (66) | AP n° DDTM/SER/2021278-0001 du 05/10/2021, modifié le 18/10/2021 ; repère : arrêté 2026-273-0001 avec annexes | https://www.pyrenees-orientales.gouv.fr/contenu/telechargement/33824/240671/file/RS+20211020-01.pdf | non |
| Bas-Rhin (67) | AP du 11/10/2021 « fixant la liste des communes du Bas-Rhin » | communiqué : https://www.bas-rhin.gouv.fr/contenu/telechargement/45559/293811/file/CP+du+05.10.2021+Obligation+%C3%A9quipements+hivernaux+Bas-Rhin.pdf | non |
| Haut-Rhin (68) | Arrêté non trouvé (RAA n° 80 du 12/10/2021 consulté) | https://www.haut-rhin.gouv.fr/index.php/contenu/telechargement/36732/224082/file/RAA%20n%C2%B080%20du%2012%20octobre%202021.pdf | non |
| Rhône (69) | AP de 2021 (numéro et date inconnus) | communiqué : https://www.rhone.gouv.fr/index.php/contenu/telechargement/48755/269289/file/CP_05102021_S%C3%A9curit%C3%A9_Routi%C3%A8re_%C3%A9quipements_hiver.pdf | non |
| Haute-Saône (70) | AP du 20/10/2021 ; communiqué : 42 communes | communiqué : https://www.haute-saone.gouv.fr/index.php/contenu/telechargement/35550/250590/file/2021%2010%2021%20CP%20Des%20%C3%A9quipements%20hivernaux%20obligatoires%20dans%2042%20communes%20du%20d%C3%A9partement_RG.pdf | non |
| Saône-et-Loire (71) | Piste : AP du 13/09/2021, aucune commune (réponse ministérielle n° 41253, 15e législature) | — | non |
| Savoie (73) | Page (mise à jour le 20/10/2026, lue le 30/11) : « sur l'ensemble du département » ; arrêté non cité ; repère : annexe 1 mise à jour le 07/01/2026 | page : https://www.savoie.gouv.fr/Actions-de-l-Etat/Transports-deplacements-et-securite-routiere/Securite-routiere/Equipements-obligatoires-en-periode-hivernale-soyez-prets | non |
| Haute-Savoie (74) | AP n° DDT-2021-1275 du 30/09/2021 ; communiqué du 27/10/2023 : « l'ensemble du département » | communiqué : https://www.haute-savoie.gouv.fr/index.php/contenu/telechargement/43460/277851/file/20231027-+CP+SR-obligation+equipements+hivernaux.pdf | non |
| Tarn (81) | rien | — | non |
| Tarn-et-Garonne (82) | rien | — | non |
| Var (83) | rien | — | non |
| Vaucluse (84) | AP de 2021 (inconnu) ; piste presse : 9 communes | — | non |
| Haute-Vienne (87) | rien | — | non |
| Vosges (88) | Piste : AP du 20/09/2021 fixant la liste des communes (jugement du tribunal administratif de Nancy) | — | non |
| Yonne (89) | rien | — | non |
| Territoire de Belfort (90) | Note de la préfecture du 20/04/2021 : arrêté à prendre | https://www.territoire-de-belfort.gouv.fr/contenu/telechargement/26343/189250/file/2021_04_20_Note_Explicative_Pneus_neige.pdf | non |

Lu en entier à ce jour : **Lozère seulement**, et l'arrêté de 2022 reste à vérifier. Aucune ligne publiable.

### Champs d'une ligne publiable (à transmettre pour chaque département)

1. **Département** : nom et numéro.
2. **Arrêté en vigueur** : date de signature ; numéro tel qu'il est écrit ; intitulé (début) ; durée (permanent, ou saison
   2026-2027 pour un arrêté annuel).
3. **Modifications et abrogations** : chaque arrêté qui le modifie ou le rectifie (date, numéro) ; ce qu'il abroge ; et ce
   qui a été regardé pour s'assurer qu'aucun arrêté plus récent ne le remplace (page de la préfecture, recueils depuis sa
   date, jusqu'au 30/11/2026).
4. **Périmètre** : « tout le département », « communes listées » (avec leur nombre seulement si l'arrêté l'écrit ; jamais
   recompté), ou « aucune commune » ; routes exclues ou dérogations, s'il y en a.
5. **Adresse de la page de la préfecture** (lien du tableau : elle doit être sur `www.<département>.gouv.fr` et parler de
   l'obligation), son titre et sa date « Mis à jour le » si elle est affichée.
6. **Adresse du PDF de l'arrêté lu** (ou du recueil des actes administratifs, avec la page de l'arrêté).
7. **Extrait court** : l'article qui fixe le périmètre, mot pour mot, 25 mots au plus (dépôt public).
8. **Date et heure de lecture**, et « lu en entier : oui ».

Une ligne « aucune commune » n'est publiée qu'avec un arrêté ou une page de la préfecture qui le dit ; un communiqué
seul, ou une source hors des sites des préfectures, la laisse en « liste en cours ».

## Méthode retenue par Houssem le 30/11/2026 (réponses aux points du lot 1)

Arrêté lu en entier sur le site de la préfecture ou dans la copie publiée par la Sécurité routière ; un arrêté plus récent
est écarté par la page de la préfecture datée, vérification principale ; la liste de la Sécurité routière
(https://www.securite-routiere.gouv.fr/equipements-hivernaux-departements-et-communes) n'est qu'un indice, pas toujours à
jour (Pyrénées-Atlantiques : arrêté de 2021, abrogé en 2023, encore publié ; correction de Houssem du 30/11) ; **les recueils des actes administratifs ne sont pas consultés** ;
nombre de communes seulement s'il est écrit dans l'arrêté ; dates imprimées ou tamponnées, jamais celles des noms de
fichiers ; sans page de la préfecture (« page à trouver »), le département reste en « liste en cours ». Lignes reçues :
`releve-lignes.json` ; état et points ouverts : `paquet-loi-montagne.md`, section 1.
