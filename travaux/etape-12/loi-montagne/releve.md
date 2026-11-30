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
