# Demande de changement n° 48 : IndexNow direct (envoi des adresses nouvelles ou modifiées après chaque déploiement)

Écrite par Claude le 01/12/2026, étape 12, sur la demande de Houssem du 01/12 (« IndexNow direct »).
**Statut : acceptée par Houssem le 01/12/2026 à 18 h 58** (réponses mot pour mot au §7) ; appliquée par la même pull
request (PR #129).
Format de `docs/03` : élément concerné · changement proposé · raison (données) · impact sur ce qui est validé · tests à
relancer.

**En bref, pour décider.** Aujourd'hui, Bing et les autres moteurs qui utilisent IndexNow ne sont prévenus d'une page
nouvelle ou modifiée que si Houssem la soumet à la main. La proposition : après chaque mise en ligne, la CI leur envoie
elle-même la liste des adresses nouvelles ou modifiées. Tout ce qui part est déjà public : des adresses du site et une
clé publique, aucune donnée de lecteur. Si l'envoi échoue, rien n'est cassé sur le site : les adresses en attente
repartent au passage suivant, et un bouton manuel permet de relancer l'envoi. Google n'est pas concerné ; la Search
Console reste la voie pour Google.

## 1. Éléments concernés (validés ou figés)

- **Étape 7, livrable 7.6** (validé le 10/11/2026 à 15 h 20) : workflow `.github/workflows/ci.yml` (jobs `deploiement`
  et `production`, déclenchement `workflow_dispatch`), garde-fou `origine-main`. À la validation, IndexNow a été « reporté
  à la mise en ligne » (Journal, archive 04g ; archive 04n).
- **`docs/03`**, ligne de l'étape 7 : « Réglages Cloudflare : … IndexNow pour Bing ». Le paquet 7.6 (§7) annonçait
  IndexNow parmi les préalables de la mise en ligne, mais cette mise à jour n'apparaît ni à l'étape 7 ni à l'étape 9 de
  `docs/03`. **Retard de `docs/` signalé à Houssem**, que cette demande ne tranche pas.
- **Vérification de la production** (`scripts/verifier-production.ts`, `scripts/lib/production.ts`, contrôles PROD-*
  de `CONTROLES.md`).
- **Non-indexation à double clé** (`src/lib/indexation.ts`, variable `SITE_INDEXABLE` posée au niveau du workflow et
  drapeau `config/indexation.json`) : réutilisée telle quelle.
- **Fichiers servis à la racine** : comme `/ads.txt` (demande n° 38), le fichier de clé est écrit à la construction,
  jamais dans `public/`.
- **Réglage Cloudflare « Crawler Hints »** : activé par Houssem le 13/11 à 10 h 39, conditions acceptées par lui
  (Journal, archive 04h).

## 2. Raison (données)

- **Constat du chat de pilotage (Claude) du 01/12/2026** dans Bing Webmaster Tools, compte de Houssem :
  - la rubrique IndexNow est vide (page « Get Started ») : rien n'a été reçu de Crawler Hints depuis le 13/11 ;
  - le plan du site n'a été lu par Bing que le 12/11 (4 adresses). Le chat de pilotage l'a soumis de nouveau le 01/12,
    sur l'accord de Houssem de 18 h 14.
- **Soumissions manuelles** dans le compte Bing de Houssem, avec le quota de 100 adresses par jour :
  - 16 adresses le 15/11 ;
  - 12 adresses le 01/12 à 17 h 36, par le chat de pilotage (Journal, décision du 01/12 vers 17 h 13).
- **Effet** : Bing et les autres moteurs qui reçoivent IndexNow ne sont prévenus des pages nouvelles ou modifiées que
  par un geste manuel. Le plan du site en ligne compte 41 adresses (`https://decodauto.com/sitemap.xml`, lu le 01/12)
  et change à chaque lot.
- **Google ne figure pas parmi les moteurs participants**. La FAQ d'IndexNow (https://www.indexnow.org/faq, lue par
  le chat de pilotage le 01/12/2026) en donne la liste : Amazon, Bing, Naver, Seznam.cz, Yandex, Yep. La Search Console (plan du
  site, demandes d'indexation) reste la voie pour Google : IndexNow ne remplace rien, il s'ajoute pour ces moteurs.
- **Ce que dit le protocole**, d'après https://www.indexnow.org/documentation et https://www.indexnow.org/faq, lues par
  le chat de pilotage (Claude) le 01/12/2026, relues vers 19 h. La session qui écrit cette demande n'a pas pu les lire :
  l'hôte est refusé par le réseau de son environnement.
  - Une clé de 8 à 128 caractères : lettres `a-z`, `A-Z`, chiffres et tiret. Elle est publique par conception : ce
    n'est pas un secret.
  - Un fichier de clé en texte UTF-8, à la racine du site, qui contient la clé.
  - Un envoi groupé en POST JSON vers `https://api.indexnow.org/indexnow`, en-tête
    `Content-Type: application/json; charset=utf-8`, avec `host`, `key`, `keyLocation` et `urlList` ; 10 000 adresses
    au plus.
  - Réponses : 200, adresse reçue ; 202, adresse reçue, validation de la clé en attente ; 403, clé non valide ; 422,
    adresse hors de l'hôte ; 429, trop de requêtes.
  - Adresses à envoyer : celles « added, updated, or deleted » (documentation). Les adresses redirigées aussi (« Yes. You
    should submit redirected URLs », FAQ), et les pages en 404 ou en 410 sont acceptées.
  - Aucune limite publiée. Attendre au moins 5 minutes entre deux envois d'une même adresse, ne pas renvoyer plusieurs
    fois par jour une adresse inchangée, et attendre au moins 10 minutes après un 429.
  - Une soumission ne garantit ni l'exploration ni l'indexation.
  - Les adresses reçues sont partagées entre les moteurs participants.

## 3. Changement proposé

### 3.1 La clé et son fichier

1. **Une source de vérité** : `config/indexnow.json`, `{ "cle": "<clé>" }`, avec son schéma. La clé fait 32 caractères
   tirés au hasard (`crypto.randomBytes(16)` en hexadécimal), une seule fois, à l'application de la demande. Elle est
   publique : aucun secret GitHub, aucune variable. **Elle ne change que par une demande de changement** : un test
   compare son empreinte à une valeur figée.
2. **Écrit à la construction, jamais à la main** : `/<clé>.txt` à la racine de `dist`, avec exactement la clé
   (`scripts/integration-indexnow.ts`, sur le modèle de `scripts/integration-adsense.ts`). Le fichier est servi dans les
   deux modes d'indexation : il ne sert à rien tant que rien n'est envoyé.
3. **`host` et `keyLocation` tirés de `URL_SITE`** (`src/lib/site.ts`), jamais écrits à la main (règle 3 de
   `docs/03`). Toute adresse envoyée vient du plan du site, donc de cet hôte, ce qui écarte le code 422.
4. **Contrôles** :
   - **INDEXNOW-CONFIG** : la clé respecte le format (8 à 128 caractères, `[a-zA-Z0-9-]`) ; la construction échoue
     sinon ;
   - **INDEXNOW-CLE** : `dist/<clé>.txt` existe avec exactement la clé, et la racine de `public/` ne contient aucun
     fichier `.txt` autre que `robots.txt` (les sous-dossiers, comme la licence de la police, ne sont pas visés) ;
   - **PROD-INDEXNOW-CLE**, dans la vérification de la production : `https://decodauto.com/<clé>.txt` répond 200, en
     `text/plain`, avec exactement la clé (fins de ligne ignorées). C'est une erreur, comme les autres contrôles PROD-*.

### 3.2 Quelles adresses envoyer : depuis le dernier envoi réussi

La liste compare deux plans du site :
- **le dernier plan envoyé avec succès**. Le job `indexnow` le garde comme artefact (`indexnow-dernier-envoi`, plan du
  site envoyé et date) après chaque réponse 200 ou 202, et le retrouve au passage suivant par l'API de GitHub, comme le
  garde-fou retrouve le dernier déploiement (`scripts/lib/garde-fou.ts`) ;
- **le plan du site en ligne**, lu après le déploiement, quand il est égal à `dist/sitemap.xml` (voir §3.3).

Le job ne retient que l'artefact produit sur la branche `main` du dépôt lui-même, jamais celui d'une pull request venue
d'un fork (dépôt public : même nom et même branche « main » possibles), et lit toutes les pages de la liste des
artefacts. Quand il n'y a rien à envoyer, le plan en ligne est aussi gardé comme dernier envoi : rien n'est perdu, et
l'artefact ne expire pas ; `date.txt` donne alors la date d'un passage sans envoi.

Un envoi qui échoue ne met pas l'artefact à jour : les adresses en attente repartent au passage suivant. Une page
modifiée n'est donc jamais perdue parce qu'un envoi a échoué, que la vérification de la production a été rouge, ou que
les jobs ont été relancés.

Règles du calcul, dans une fonction pure et testée, qui reprend `lireUrlsDuPlanDuSite`, `lireLastmodDuPlanDuSite` et
`planDuSiteBienForme` de `src/lib/site.ts` :
- adresse absente du dernier plan envoyé : envoyée ;
- adresse présente des deux côtés avec un `lastmod` différent : envoyée. Le `lastmod` ne bouge que pour une vraie
  modification du contenu (règle 14 de `docs/03`, contrôles DATE-*), le signal est donc fiable ;
- adresse retirée du plan : par la règle 14, elle redirige en 301. Elle est envoyée, comme le demande la FAQ pour les
  adresses redirigées (option D5 du §7) ;
- **aucun dernier envoi retrouvé** (premier passage, artefact expiré au-delà de 90 jours) : rien n'est envoyé
  automatiquement ; un avertissement demande le lancement manuel « tout envoyer ».

**Limites acceptées** :
- `lastmod` est à la journée : une deuxième modification de la même page le même jour ne repart pas ;
- l'accueil n'a pas de `lastmod` : il n'est envoyé que s'il est nouveau, alors que sa liste de pages change à chaque
  page ajoutée. La page ajoutée, elle, est envoyée.

### 3.3 L'envoi

**Le job de déploiement n'est pas modifié.** Tout se passe dans un job `indexnow` ajouté après `production`.

- **Quand il tourne** (condition écrite noir sur blanc, `if: ${{ !cancelled() && … }}`) :
  - (a) sur un push sur `main`, quand `deploiement` et `production` ont réussi ;
  - (b) sur un lancement manuel (`workflow_dispatch`) depuis `main`, quand `production` a réussi. Une entrée
    `envoyer_tout` (case à cocher, décochée par défaut) s'ajoute au `workflow_dispatch`. Décochée, le job envoie ce qui
    attend depuis le dernier envoi réussi : c'est la reprise. Cochée, il envoie tout le plan du site en ligne : c'est le
    premier envoi, ou la reprise après l'expiration de l'artefact ;
  - jamais sur `schedule`, ni sur une pull request, ni sur une autre branche.
- **Condition d'indexation** : les deux clés de `src/lib/indexation.ts` doivent valoir `true`, soit `SITE_INDEXABLE` et
  `config/indexation.json`. Sinon le job écrit « mode non indexable : rien envoyé » et s'arrête sans erreur.
- **Propagation de Cloudflare** : avant l'envoi, le job lit le plan du site en ligne jusqu'à ce qu'il soit égal à
  `dist/sitemap.xml`, à raison de 4 essais espacés de 60 secondes. Sans égalité, il n'envoie rien et prévient ; les
  adresses restent en attente. En lancement manuel aussi : si le dernier commit de `main` n'est pas encore en ligne,
  rien n'est envoyé.
- **Liste des artefacts illisible** (API de GitHub) : rien n'est envoyé, et l'avertissement demande de relancer à la
  main **sans** « tout envoyer », pour ne pas renvoyer tout le plan sans raison.
- **Requête** :
  - `POST https://api.indexnow.org/indexnow`, en-tête `Content-Type: application/json; charset=utf-8` ;
  - corps `{ "host", "key", "keyLocation", "urlList" }`, avec 10 000 adresses au plus, en un seul envoi (le plan en
    compte 41) ;
  - aucun envoi si la liste est vide.
- **Lecture de la réponse** :
  - 200 (reçu) ou 202 (reçu, validation de la clé en attente) : « IndexNow : N adresse(s) envoyée(s), réponse 200 », suivi de la liste, dans le journal du job et son
    résumé (`$GITHUB_STEP_SUMMARY`) ; l'artefact `indexnow-dernier-envoi` est mis à jour ;
  - 400 (requête mal formée), 403, 422, 429 ou autre : un avertissement `::warning title=INDEXNOW-ENVOI::` avec le code
    et son sens, aussi dans le résumé ; l'artefact n'est pas mis à jour ;
  - délai de lecture de 30 secondes, et un seul nouvel essai sur une erreur réseau ;
  - **aucun nouvel essai immédiat sur 429** : la documentation demande d'attendre au moins 10 minutes. Le job laisse un
    avertissement, et les adresses repartent au passage suivant ;
  - `timeout-minutes: 10` pour le job.
- **Sans bloquer** :
  - le job tourne après le déploiement et ne peut pas l'empêcher ;
  - il est en `continue-on-error: true` : un refus d'IndexNow reste un avertissement, sans faire passer au rouge la CI
    de `main` ;
  - le fichier de clé, lui, est une vraie erreur s'il manque en ligne (PROD-INDEXNOW-CLE, dans `production`).
- **Qui lit les avertissements** : GitHub n'envoie aucune notification pour un avertissement. D'où trois relais :
  - Claude lit le résumé du job `indexnow` après chaque fusion, comme il vérifie déjà la production, et le note au
    journal ;
  - la rubrique IndexNow de Bing est lue à J+7 de l'application, puis à chaque relevé de la Search Console, dans le
    compte de Houssem (par le chat de pilotage, ou par Houssem) ;
  - un échec est de toute façon repris au passage suivant (§3.2).
- **Première étape du job** : « Exécuteur hébergé par GitHub », comme dans chaque job (contrôle EXECUTEUR-HEBERGE,
  demande n° 29).
- **Passage des données** : rien ne passe du job de déploiement au job `indexnow`. Ce dernier lit `dist` depuis
  l'artefact `site-verifie` et le dernier envoi depuis l'artefact `indexnow-dernier-envoi`. Les valeurs passent aux
  scripts par `env:`, jamais par `${{ }}` dans `run:`.

### 3.4 Crawler Hints de Cloudflare

Recommandation : **le désactiver** dans Cloudflare une fois l'envoi direct vérifié, c'est-à-dire après une première
réponse 200 ou 202 et l'apparition des adresses dans la rubrique IndexNow de Bing.
- Rien n'en est arrivé en 18 jours.
- Une seule source d'envoi, sous notre clé et visible dans la CI, se suit mieux.

C'est un geste de Houssem dans Cloudflare, ou de Claude sur sa demande.

### 3.5 Ce qui ne change pas

- la Search Console pour Google, le plan du site et `robots.txt` ;
- le job de déploiement, ses conditions et le garde-fou `origine-main`, qui retrouve le dernier déploiement par le nom
  du job de déploiement, nom inchangé ;
- la soumission manuelle dans Bing, inutile une fois l'envoi vérifié ;
- la politique de confidentialité : rien n'est ajouté aux pages, et seules des adresses publiques et une clé publique
  partent. TIERS-RESSOURCE n'est pas concerné ;
- le registre des traitements (lot en cours, PR #127) : aucun traitement de données personnelles à ajouter.

## 4. Impact sur ce qui est validé

- **Étape 7 (livrable 7.6)** :
  - le workflow gagne un job `indexnow` après `production` et une entrée `envoyer_tout` au `workflow_dispatch` ;
  - le job de déploiement, les conditions du déploiement (contrôles, Lighthouse, secrets, `origine-main`) et le
    garde-fou ne changent pas.
- **Vérification de la production** : un contrôle de plus, PROD-INDEXNOW-CLE.
- **`CONTROLES.md`** : INDEXNOW-CONFIG, INDEXNOW-CLE, PROD-INDEXNOW-CLE, l'avertissement INDEXNOW-ENVOI et le test de
  la clé figée.
- **`CLAUDE.md`** (section « Technique ») : un paragraphe IndexNow.
- **`docs/03`** : ligne de l'étape 7 (« IndexNow pour Bing ») à préciser avec la copie `docs/`, après l'accord de
  Houssem. Le retard signalé au §1 est à trancher par lui.
- **Inchangés** : pages, contenus, plan du site, politique de confidentialité et registre des traitements. Toutes les
  adresses envoyées sont déjà publiques dans `sitemap.xml`.

## 5. Tests à relancer et à ajouter

- **Nouveaux** (`tests/indexnow.test.ts`) :
  - format de la clé, valides et refusées ;
  - empreinte figée de la clé ;
  - fichier écrit à la construction ;
  - critère de `public/` ;
  - calcul de la liste : adresse nouvelle, `lastmod` changé, `lastmod` inchangé, adresse retirée, accueil, aucun
    dernier envoi, plan illisible ;
  - corps JSON exact, avec `host` et `keyLocation` tirés de `URL_SITE` ;
  - lecture de chaque code (200, 202, 400, 403, 422, 429) ;
  - artefact mis à jour seulement sur 200 ou 202 ;
  - aucun envoi en mode non indexable, dans les quatre combinaisons de la double clé ;
  - attente de l'égalité des plans du site ;
  - PROD-INDEXNOW-CLE, sur des réponses simulées.
- **`tests/depot-public.test.ts`** : la liste figée des jobs gagne `indexnow`, et sa première étape doit être
  EXECUTEUR-HEBERGE.
- **Tests du workflow** : conditions du job (push, lancement manuel, `schedule`) et `continue-on-error`.
- **À relancer** :
  - `npm run schemas`, `npm test`, `npm run build`, `npm run liens` ;
  - `npm run verifier:modes` ;
  - `npm run production` après le premier déploiement ;
  - la CI complète de `main` ;
  - le lancement manuel « tout envoyer », une fois ;
  - lecture de la rubrique IndexNow de Bing, dans le compte de Houssem, à J+7.

## 6. Options écartées

- **Garder Crawler Hints seul** : aucun envoi constaté en 18 jours, et rien dans la CI pour le voir.
- **Comparer avec le plan du site en ligne avant le déploiement** (première version de ce brouillon) : un envoi échoué
  perdait les adresses pour de bon, et il fallait un pas de plus dans le job de déploiement.
- **Envoyer toutes les adresses à chaque déploiement** : la FAQ demande de ne pas renvoyer plusieurs fois par jour une
  adresse inchangée, et cela exposerait davantage au code 429. Pour la même raison, le lancement manuel « tout envoyer »
  ne se fait qu'une fois, pas plusieurs fois par jour.
- **Clé dans un secret GitHub** : inutile, la clé est publique par conception.
- **Envoi depuis un Worker Cloudflare** : contraire au choix « fichiers statiques uniquement, aucun script Worker »
  (`wrangler.json`).

## 7. Décisions de Houssem (01/12/2026, 18 h 58)

Réponses mot pour mot, données sur les questions du chat de pilotage :
- demande n° 48 (envoi par la CI après chaque mise en ligne, clé publique, échec non bloquant repris au passage suivant,
  premier envoi complet une fois à la main, `docs/03` remis à jour dans la même PR) : « J'accepte (Recommandé) ». Cette
  réponse vaut pour D1, D2, D4 et D6 ;
- Crawler Hints désactivé après le premier envoi réussi et visible dans Bing : « Oui, après vérification (Recommandé) »
  (D3) ;
- adresses retirées qui redirigent en 301 : « Oui, les envoyer (Recommandé) » (D5).

| # | Point | Décision |
|---|---|---|
| D1 | Clé et fichier à la racine, envoi des seules adresses nouvelles, modifiées ou retirées depuis le dernier envoi réussi, après chaque déploiement, en mode indexable, sans bloquer | Acceptée |
| D2 | Premier envoi de toutes les adresses par le lancement manuel « tout envoyer », une fois, après la fusion | Acceptée |
| D3 | Désactiver Crawler Hints après la vérification du premier envoi | Acceptée, après vérification |
| D4 | L'avertissement INDEXNOW-ENVOI ne fait pas passer la CI au rouge ; PROD-INDEXNOW-CLE, oui | Acceptée |
| D5 | Envoyer aussi les adresses retirées du plan, qui redirigent en 301 | Acceptée |
| D6 | `docs/03`, ligne de l'étape 7, mise à jour dans cette PR (v23) | Acceptée |

## 8. Ce qui n'est pas vérifié

- **Documentation d'IndexNow** : vérifiée par le chat de pilotage (Claude) le 01/12/2026 vers 19 h, sur
  https://www.indexnow.org/documentation et https://www.indexnow.org/faq. Les règles sont reprises au §2 :
  - type du fichier de clé ;
  - en-tête ;
  - sens du 202 ;
  - adresses supprimées et redirigées ;
  - délais.

  La session qui écrit cette demande n'a pas pu lire ces pages : hôtes refusés par le réseau de son environnement, comme
  `api.indexnow.org`, `www.bing.com` et la documentation de Cloudflare.
- **Pourquoi Crawler Hints n'a rien envoyé** : la raison n'est pas connue. Les conditions ont été acceptées par Houssem
  le 13/11 (archive 04h). La porte 9 du premier lot notait déjà des notifications « non garanties pour un site servi par
  Workers » (`travaux/etape-9/porte-9-lot-1.md`).
- **Fonctionnement de GitHub** : la réponse réelle d'`api.indexnow.org` depuis les serveurs de GitHub ne se voit qu'au
  premier envoi. Restent aussi à vérifier à l'application : le comportement exact d'un job en `continue-on-error` qui
  échoue, et la lecture de l'artefact d'un passage précédent par l'API.

## 9. Revue indépendante (une seule)

Verdict : **acceptable après corrections**, rien de bloquant. 8 constats importants, tous corrigés :
- les conditions du job et le lancement manuel sont écrits (`if`, `inputs`, `schedule` exclu) ;
- la perte d'adresses après un envoi échoué est évitée : la référence est maintenant le dernier envoi réussi, et non le
  site en ligne ;
- aucun pas n'est ajouté au job de déploiement ;
- le job attend l'égalité des plans du site (propagation de Cloudflare) ;
- les adresses retirées passent en option D5, à trancher avec la documentation ;
- la citation de `docs/03` est corrigée, et son retard est signalé (D6) ;
- l'hypothèse sur Crawler Hints est corrigée : les conditions ont été acceptées le 13/11 ;
- l'alerte est assurée par le résumé du job, la lecture par Claude et la rubrique de Bing.

Les mineurs sont corrigés aussi :
- liste des jobs du test du dépôt public ;
- fonctions existantes réutilisées et `URL_SITE` ;
- passage par `env:` ;
- limites du `lastmod` et de l'accueil ;
- code 400 ;
- clé figée par un test ;
- critère de `public/` ;
- registre des traitements ;
- attribution des soumissions manuelles ;
- résumé pour décider.

**Revue de l'application** (commit 8a23890, une seule revue) : **acceptable après corrections**, rien de bloquant.
- 2 constats importants, corrigés :
  - l'artefact de référence pouvait venir d'une pull request d'un fork : il est maintenant filtré par le dépôt de tête, et
    les adresses sont normalisées (`URL.href`, https et hôte du site seulement) avant le journal et l'envoi ;
  - des trous dans les tests du câblage : `envoyer_tout`, `run-id`, condition de `garder`, PROD-INDEXNOW-CLE branché dans
    la vérification de la production.
- Mineurs corrigés : rien n'est envoyé au-delà de 10 000 adresses ; liste des artefacts illisible distinguée ; toutes les
  pages de la liste lues ; `overwrite: true` pour une relance ; artefact gardé sans envoi et mode manuel documentés.
- Accepté tel quel : un délai dépassé sur l'envoi est traité comme une erreur réseau, avec un nouvel essai (double envoi
  possible, sans effet nuisible).

**Non relu** : les corrections de cette revue, ni celles du 01/12 au soir :
- attribution des lectures d'indexnow.org et des constats dans Bing au chat de pilotage, dans le compte de Houssem ;
- §2 et §8 complétés par la relecture de la documentation vers 19 h ;
- D5, qui recommande maintenant d'envoyer les adresses redirigées ;
- aucun nouvel essai immédiat sur 429.
