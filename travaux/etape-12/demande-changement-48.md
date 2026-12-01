# Demande de changement n° 48 : IndexNow direct (envoi des adresses nouvelles ou modifiées après chaque déploiement)

Écrite par Claude le 01/12/2026, étape 12, sur la demande de Houssem du 01/12 (« IndexNow direct »).
**Statut : brouillon, proposé. Rien n'est appliqué avant l'accord explicite de Houssem.**
Format de `docs/03` : élément concerné · changement proposé · raison (données) · impact sur ce qui est validé · tests à
relancer.

## 1. Éléments concernés (validés ou figés)

- **Étape 7, livrable 7.6** (validé le 10/11/2026 à 15 h 20) : workflow de déploiement `.github/workflows/ci.yml`
  (jobs `deploiement` et `production`), garde-fou `origine-main`. IndexNow y avait été « reporté à la mise en ligne »
  (Journal, archive 04g ; archive 04n : « IndexNow (acceptation par Houssem des conditions de Cloudflare) »).
- **Vérification de la production** (`scripts/verifier-production.ts`, `scripts/lib/production.ts`, contrôles PROD-*
  de `CONTROLES.md`).
- **Non-indexation à double clé** (`src/lib/indexation.ts`, variable `SITE_INDEXABLE` et drapeau
  `config/indexation.json`) : réutilisée telle quelle, non modifiée.
- **Fichiers servis à la racine** : comme `/ads.txt` (demande n° 38), le fichier de clé est écrit à la construction,
  jamais dans `public/`.
- **Réglage Cloudflare « Crawler Hints »** : actif depuis le 13/11 (Journal, « Bing Webmaster Tools »).

## 2. Raison (données)

- **Constat de Houssem du 01/12/2026** dans Bing Webmaster Tools (son compte) :
  - la rubrique IndexNow est vide (page « Get Started ») : rien n'a été reçu des Crawler Hints de Cloudflare depuis le
    13/11 ;
  - le plan du site n'a été lu par Bing que le 12/11 (4 adresses) ; Houssem l'a soumis de nouveau le 01/12 à 18 h 14 ;
  - 12 adresses ont été soumises à la main à 17 h 36, avec le quota de 100 adresses par jour de l'outil et la connexion
    de Houssem.
- **Effet** : Bing et les autres moteurs qui reçoivent IndexNow ne sont prévenus ni des pages nouvelles ni des pages
  modifiées, sauf geste manuel de Houssem. Le plan du site en ligne compte 41 adresses (`https://decodauto.com/sitemap.xml`, lu le 01/12) et change à chaque lot.
- **Google ne figure pas parmi les moteurs participants**. Liste de la FAQ d'IndexNow (https://www.indexnow.org/faq, lue
  par Houssem le 01/12/2026) : Amazon, Bing, Naver, Seznam.cz, Yandex, Yep. La Search Console (plan du site, demandes
  d'indexation) reste la voie pour Google : IndexNow ne remplace rien, il s'ajoute pour ces moteurs.
- **Ce que dit le protocole**, d'après https://www.indexnow.org/documentation, lu par Houssem le 01/12/2026 (Claude n'a
  pas pu relire la page : l'hôte est refusé par le réseau de son environnement, voir §8) :
  - une clé de 8 à 128 caractères, lettres `a-z`, `A-Z`, chiffres et tiret ; elle est publique par conception, ce n'est
    pas un secret ;
  - un fichier texte à la racine du site, qui contient la clé ;
  - un envoi groupé en POST JSON vers `https://api.indexnow.org/indexnow`, avec `host`, `key`, `keyLocation` et
    `urlList`, 10 000 adresses au plus ;
  - réponses : 200 ou 202 attendus ; 403 clé non valide ; 422 adresse hors de l'hôte ; 429 trop de requêtes ;
  - les adresses reçues sont partagées entre les moteurs participants.

## 3. Changement proposé

### 3.1 La clé et son fichier

1. **Une source de vérité** : `config/indexnow.json`, `{ "cle": "<clé>" }`, avec son schéma. La clé fait 32 caractères
   tirés au hasard (`crypto.randomBytes(16)` en hexadécimal) une fois, à l'application de la demande. Elle est publique :
   aucun secret GitHub, aucune variable.
2. **Écrit à la construction, jamais à la main** : `/<clé>.txt` à la racine de `dist`, contenu exactement la clé
   (`scripts/integration-indexnow.ts`, sur le modèle de `scripts/integration-adsense.ts`). Le fichier est servi dans les
   deux modes d'indexation : il ne fait rien tant que rien n'est envoyé.
3. **Contrôles** :
   - **INDEXNOW-CONFIG** : la clé respecte le format (8 à 128 caractères, `[a-zA-Z0-9-]`), et la construction échoue
     sinon ;
   - **INDEXNOW-CLE** : `dist/<clé>.txt` existe avec exactement la clé, et aucun autre fichier de clé n'est écrit dans
     `public/` ;
   - **PROD-INDEXNOW-CLE**, dans la vérification de la production : `https://decodauto.com/<clé>.txt` répond 200, en
     `text/plain`, avec exactement la clé (fins de ligne ignorées). Erreur comme les autres contrôles PROD-*.

### 3.2 Quelles adresses envoyer

Seulement les adresses **nouvelles** ou dont le **`lastmod` a changé**, calculées en comparant deux plans du site :
- **avant** : `https://decodauto.com/sitemap.xml`, lu en ligne au début du job de déploiement, juste avant
  `wrangler deploy` (c'est ce que les moteurs ont pu voir jusque-là) ;
- **après** : `dist/sitemap.xml`, le plan du site du dossier déployé (`lastmod` = la date « Mis à jour le » de la page,
  livrable 7.5a).

Règles du calcul (fonction pure, testée) :
- adresse absente de l'ancien plan : envoyée ;
- adresse présente des deux côtés avec un `lastmod` différent : envoyée. Le `lastmod` ne bouge que pour une vraie
  modification du contenu (règle 14 de `docs/03`, contrôles DATE-*), le signal est donc fiable ;
- l'accueil, qui n'a pas de `lastmod`, n'est envoyé que s'il est nouveau ;
- une adresse retirée du plan n'est pas envoyée. Par la règle 14, elle redirige en 301 et la redirection est déjà
  contrôlée ;
- si l'ancien plan ne se lit pas (réseau, XML mal formé), **rien n'est envoyé** et un avertissement le dit : on n'envoie
  pas tout le site par défaut.

**Premier envoi** : le jour de l'application, l'ancien plan contient déjà toutes les adresses (41 au 01/12). Un déclenchement manuel du
workflow (`workflow_dispatch`, option « tout envoyer », sur `main` seulement) envoie une fois toutes les adresses du plan
en ligne. Houssem le lance après la fusion, ou Claude sur sa demande.

### 3.3 L'envoi

- **Où** : un job `indexnow` après le job `production` (`needs: [deploiement, production]`), seulement si le déploiement
  et la vérification de la production ont réussi. Les adresses à envoyer passent du job de déploiement au job `indexnow`
  par une sortie du job (ou un artefact), calculée avant `wrangler deploy`.
- **Condition** : mode indexable seulement, c'est-à-dire les deux clés de `src/lib/indexation.ts` : `SITE_INDEXABLE` vaut
  `true` **et** `config/indexation.json` vaut `{ "indexable": true }`. Sinon le job écrit « mode non indexable : rien
  envoyé » et s'arrête.
- **Requête** : `POST https://api.indexnow.org/indexnow`, en-tête `Content-Type: application/json; charset=utf-8`, corps
  `{ "host": "decodauto.com", "key": "<clé>", "keyLocation": "https://decodauto.com/<clé>.txt", "urlList": [ … ] }` ;
  10 000 adresses au plus, en un seul envoi (le plan en compte 41) ; aucun envoi si la liste est vide.
- **Résultat** :
  - 200 ou 202 : « IndexNow : N adresse(s) envoyée(s), réponse 200 », suivi de la liste des adresses, dans le journal
    du job ;
  - 403, 422, 429 ou autre : un avertissement GitHub (`::warning title=INDEXNOW-ENVOI::`) avec le code et son sens ;
  - délai de 30 secondes et un seul nouvel essai sur 429 ou erreur réseau.
- **Sans bloquer le déploiement** : le job tourne après le déploiement et ne peut donc pas l'empêcher. Il est
  `continue-on-error: true` : un refus d'IndexNow reste visible en avertissement sans faire passer la CI de `main` au
  rouge. Le fichier de clé, lui, est une vraie erreur s'il manque en ligne (PROD-INDEXNOW-CLE).
- **Aucun secret, aucune donnée de lecteur** : seules des adresses publiques du site et une clé publique partent vers
  IndexNow. La politique de confidentialité et le registre des traitements ne changent pas. TIERS-RESSOURCE n'est pas
  concerné : rien n'est ajouté aux pages.
- **Première étape du job** : « Exécuteur hébergé par GitHub », comme chaque job (contrôle EXECUTEUR-HEBERGE, demande
  n° 29).

### 3.4 Crawler Hints de Cloudflare

Recommandation : **le désactiver** dans Cloudflare une fois l'envoi direct vérifié, c'est-à-dire après une première
réponse 200 ou 202 et l'apparition des adresses dans la rubrique IndexNow de Bing. Rien n'en est arrivé en 18 jours, et
une seule source d'envoi, sous notre clé et visible dans la CI, se suit mieux. C'est un geste de Houssem dans Cloudflare,
ou de Claude sur sa demande.

### 3.5 Ce qui ne change pas

La Search Console pour Google, le plan du site et `robots.txt`, la soumission manuelle dans Bing (inutile une fois
l'envoi vérifié), le garde-fou `origine-main` et les conditions du déploiement.

## 4. Impact sur ce qui est validé

- **Étape 7 (livrable 7.6)** :
  - le workflow gagne un calcul de liste dans le job `deploiement`, avant `wrangler deploy` ; si la lecture échoue, la
    liste reste vide et le déploiement continue ;
  - il gagne aussi un job `indexnow` après `production`, et une option manuelle « tout envoyer ».
  - Les conditions du déploiement ne changent pas : contrôles, Lighthouse, secrets, `origine-main`.
  - Le garde-fou ne change pas.
- **Vérification de la production** : un contrôle de plus, PROD-INDEXNOW-CLE.
- **`CONTROLES.md`** : INDEXNOW-CONFIG, INDEXNOW-CLE, PROD-INDEXNOW-CLE, et l'avertissement INDEXNOW-ENVOI.
- **`CLAUDE.md`** (section « Technique ») : un paragraphe IndexNow.
- **`docs/03`** : la ligne de l'étape 7 cite IndexNow « reporté à la mise en ligne ». Elle est à mettre à jour avec la
  copie `docs/`, après l'accord de Houssem.
- **Pages, contenus, plan du site, politique de confidentialité, registre des traitements** : inchangés.
- **Toutes les adresses envoyées** sont déjà publiques dans `sitemap.xml`.

## 5. Tests à relancer et à ajouter

- **Nouveaux** (`tests/indexnow.test.ts`) :
  - format de la clé (valides et refusées) ;
  - fichier écrit à la construction ;
  - calcul de la liste : adresse nouvelle, `lastmod` changé, `lastmod` inchangé, adresse retirée, accueil, ancien plan
    illisible ;
  - corps JSON exact ;
  - lecture de chaque code de réponse ;
  - aucun envoi en mode non indexable, avec les quatre combinaisons de la double clé ;
  - PROD-INDEXNOW-CLE, sur des réponses simulées.
- **À relancer** :
  - `npm run schemas`, `npm test` (dont EXECUTEUR-HEBERGE sur le nouveau job), `npm run build`, `npm run liens` ;
  - `npm run verifier:modes` ;
  - `npm run production` après le premier déploiement ;
  - la CI complète de `main`, pour le premier envoi réel ;
  - lecture de la rubrique IndexNow de Bing par Houssem, quelques jours après.

## 6. Options écartées

- **Garder Crawler Hints seul** : aucun envoi constaté en 18 jours, et rien dans la CI pour le voir.
- **Envoyer toutes les adresses à chaque déploiement** : envoyer des adresses inchangées va à l'encontre de l'esprit du
  protocole (signaler ce qui change) et expose davantage au code 429.
- **Clé dans un secret GitHub** : inutile, la clé est publique par conception (fichier servi à la racine).
- **Envoi depuis un Worker Cloudflare** : contraire au choix « fichiers statiques uniquement, aucun script Worker »
  (`wrangler.json`).

## 7. Lignes de validation proposées

| # | Point | Recommandation |
|---|---|---|
| D1 | Accepter la demande : clé et fichier à la racine, envoi des seules adresses nouvelles ou modifiées après chaque déploiement réussi, en mode indexable, sans bloquer | Accepter |
| D2 | Premier envoi de toutes les adresses par déclenchement manuel, une fois, après la fusion | Oui |
| D3 | Désactiver Crawler Hints après la vérification du premier envoi | Oui |
| D4 | L'avertissement INDEXNOW-ENVOI ne fait pas passer la CI au rouge ; PROD-INDEXNOW-CLE, oui | Oui |

## 8. Ce qui n'est pas vérifié par Claude

- Les pages https://www.indexnow.org/documentation et https://www.indexnow.org/faq n'ont pas pu être lues depuis l'environnement de Claude le 01/12 : l'hôte
  est refusé par le réseau, comme `api.indexnow.org`, `www.bing.com` et la documentation de Cloudflare. Les règles du §2
  viennent de la lecture de Houssem du 01/12. Points à confirmer sur la page avant l'application :
  - type de contenu du fichier de clé ;
  - en-tête `Content-Type` exact attendu ;
  - sens précis du code 202 ;
  - recommandation sur les adresses supprimées ou redirigées ;
  - limite de fréquence.
- La raison pour laquelle Crawler Hints n'a rien envoyé n'est pas connue : réglage, conditions de Cloudflare non
  acceptées (archive 04n) ou fonctionnement propre à Cloudflare.
- La réponse réelle d'`api.indexnow.org` depuis les serveurs de GitHub ne se voit qu'au premier envoi.
