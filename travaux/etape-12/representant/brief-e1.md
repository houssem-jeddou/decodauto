# Lot E1 : désignation du représentant dans l'Union (brief du chat de pilotage, 03/12/2026)

Étape 12 (boucle mensuelle). Brief écrit par le chat de pilotage (Claude) pour Claude Code. Rien n'est fusionné ni
déployé sans la demande explicite de Houssem.

## 1. Décisions (mot pour mot, chat de pilotage, 03/12/2026)

- Décision T1-b de Houssem (01/12, vers 18 h 19, journal) : le représentant est désigné dès que la personne de
  confiance en France accepte, sans attendre l'affichage de la publicité.
- 03/12, vers 19 h 30 — Houssem, à « la personne de confiance en France a-t-elle répondu ? » : « Oui, elle accepte ».
- 03/12, vers 19 h 45 — Houssem :
  - mandat : « Déjà signé » ;
  - ce qui est publié : « Nom + adresse dédiée (Recommandé) » (ni domicile ni téléphone ; une adresse postale
    seulement si un juriste l'exige plus tard) ;
  - adresse dédiée `representant@decodauto.com`, redirigée chez OVH vers la boîte du représentant et vers celle de
    l'éditeur : « Toi, dans OVH (Recommandé) » (créée par le chat de pilotage, hors dépôt) ;
  - boîte du représentant : « Gmail (Google) ».
- Le mandat (document hors dépôt) prend effet une fois le registre remis au représentant, la politique publiée et
  l'adresse dédiée active. Le représentant : interlocuteur de la CNIL et des lecteurs, en plus de l'éditeur, pour les
  traitements du site ; il accuse réception et transmet chaque demande à l'éditeur, qui répond sur le fond ; il tient
  le registre que l'éditeur lui remet (RGPD, articles 27 et 30 ; lignes directrices 3/2018 du CEPD, section 4).

**Règle absolue : aucune donnée personnelle de cette personne dans le dépôt** (décision ouverte « Représentant » du
journal ; demande de changement n° 29 ; `CLAUDE.md`, Git) : ni son nom, ni son adresse, ni son courriel, dans aucun
fichier, commit, pull request, test, capture ou journal de CI. Son nom n'est publié que sur le site en ligne.

## 2. Ce que le lot livre

Branche `etape-12/representant-e1`, une pull request en brouillon vers `main`.

1. **Source unique, sans donnée personnelle** : `config/representant.json`, par exemple
   `{ "actif": true, "adresse": "representant@decodauto.com", "messagerie": "Google (Gmail)" }`, avec son schéma et
   ses tests. L'adresse dédiée est une adresse de rôle sur le domaine : elle peut être dans le dépôt.
2. **Nom injecté au déploiement seulement** (recommandation du chat de pilotage ; si une raison sérieuse s'y oppose,
   l'écrire dans le paquet et proposer mieux, sans l'appliquer en silence) :
   - le texte écrit `{{representant:nom}}` et `{{representant:adresse}}`, comme `{{contact}}` (jamais à la main) ;
   - à la construction (job `controles`, pull requests, recette, Lighthouse, artefact `site-verifie`), le nom est un
     marqueur fixe dans un élément repéré (par exemple `data-representant-nom`) : le nom n'est jamais dans un
     artefact ;
   - dans le job `deploiement`, après le téléchargement de `site-verifie` et avant `npx wrangler deploy`, un script
     (par exemple `scripts/inserer-representant.ts`) lit le secret GitHub Actions `REPRESENTANT_NOM` (nom exact ; il
     est créé hors dépôt par le chat de pilotage ou par Houssem), le refuse s'il est vide, trop long, multiligne ou
     contient du balisage, l'échappe pour le HTML, remplace le marqueur exactement une fois dans
     `dist/mentions-legales/index.html`, vérifie qu'aucun autre fichier de `dist` ne contient le marqueur, et
     n'écrit jamais la valeur dans le journal ; tout écart fait échouer le déploiement (jamais de marqueur en ligne) ;
   - job `secrets-cloudflare` (ou équivalent) : si `actif` vaut `true`, présence de `REPRESENTANT_NOM` vérifiée sans
     l'afficher ; absent, pas de déploiement ;
   - job `production` : contrôle `PROD-REPRESENTANT` : la page en ligne nomme un représentant (élément repéré non
     vide, différent du marqueur) avec l'adresse de `config/representant.json` ; aucune valeur affichée ;
   - fin du mandat : `actif` à `false` (la section disparaît ou dit qu'aucun représentant n'est désigné) et secret
     retiré ; rien à purger de l'historique. Le dire dans `CONTROLES.md`.
3. **Politique de confidentialité** (`src/content/socle/mentions-legales.md`, texte à valider par Houssem) :
   - « Qui est responsable » : le représentant dans l'Union européenne (article 27 du RGPD), son nom (marqueur), « en
     France », son adresse dédiée, son rôle (la CNIL et les lecteurs peuvent s'adresser au représentant ou à
     l'éditeur ; chaque demande reçue à cette adresse est transmise à l'éditeur, qui y répond). Tournures sans accord
     de genre ;
   - « En bref » : « quand vous contactez l'éditeur ou son représentant » ;
   - « Quand vous contactez l'éditeur », « Qui les reçoit » : pour un message à l'adresse du représentant, aussi le
     représentant, dont la boîte est hébergée par Google ;
   - « Vos droits » et « Votre droit d'opposition » : on peut aussi écrire au représentant ;
   - `date_modification` = date de la fusion (vraie modification, règle 14 b) ; rien d'autre ne change.
4. **Registre** (`travaux/etape-12/registre/registre-des-traitements.md`, version 1.3) : ligne « Représentant dans
   l'Union » remplie sans donnée personnelle (désigné par mandat écrit, signature annoncée par Houssem le 03/12/2026 ;
   nom publié sur le site, non recopié dans le dépôt public ; l'exemplaire remis au représentant et à la CNIL le
   reprend ; coordonnées : l'adresse dédiée, redirigée par OVHcloud vers les boîtes Gmail du représentant et de
   l'éditeur) ; E1 corrigé par ce lot. Nouveaux points à noter sans les trancher : la boîte Gmail du représentant
   sans contrat de sous-traitance (comme E8) et la durée de conservation des messages dans cette boîte (12 mois, comme
   la politique : à convenir avec le représentant).
   Ajout du 03/12 (même version du registre) : une fiche « Messages de présentation du site » pour la campagne de
   notoriété N1 de l'audit n° 2, lancée par Houssem le 03/12 : il écrit lui-même, depuis sa boîte Gmail, à des
   adresses génériques d'organismes (offices de tourisme, médias, associations, clubs), sans fichier acheté ; données :
   ces adresses, le nom d'une personne qui répond si elle le donne, le contenu des échanges ; finalité : présenter une
   page utile à leurs lecteurs ou adhérents ; base : intérêt légitime (message en rapport avec l'activité du
   destinataire, droit d'opposition dans chaque message, d'après la CNIL) ; destinataire : Google (Gmail) ; durée :
   12 mois après le dernier échange, sauf la liste des oppositions, gardée 3 ans (recommandation de la CNIL) ; tableau
   de suivi tenu hors dépôt. Aucune adresse ni aucun nom dans le dépôt. La politique n'est pas modifiée pour cela :
   chaque message dit qui écrit, pourquoi, et comment ne plus être contacté (le signaler dans le paquet si la revue
   juge qu'il faut aussi une ligne dans la politique).
5. **Contrôles et tests** : tests du script d'insertion (échappement, un seul marqueur, marqueur ailleurs, secret
   absent ou invalide, valeur jamais écrite dans la sortie), schéma de la configuration, rendu de la page avec les
   deux marqueurs ; `CONTROLES.md` à jour. Valeurs de test fictives seulement (« Prénom Nom »).
6. **Captures** de la section « Qui est responsable » à 375 × 667 et 1366 × 800, police chargée et police de
   secours, avec le nom fictif « Prénom Nom » (règle 15 : texte dans les composants existants, rien de nouveau).
7. **Paquet** `travaux/etape-12/representant/paquet-e1.md` : textes avant et après, captures, résultats de la CI,
   choix techniques et leur raison, ce qui reste à Houssem (validation des textes, secret créé ou non, fusion).

## 3. Revue indépendante (une seule)

Un sous-agent sans contexte de la rédaction, selon la règle n° 1 des instructions du projet : objectif du site,
étape 12, ce brief, le diff complet, les fichiers à lire lui-même (`docs/04` décision « Représentant »,
`docs/03` règles 3 et 14, registre, politique, `ci.yml`), le RGPD (articles 13, 27, 30) et les lignes directrices
3/2018 du CEPD (section 4) s'il les atteint, sinon le dire. Verdict (à corriger / acceptable), constats bloquant /
important / mineur, chacun avec sa preuve ; ce qu'il n'a pas pu vérifier. Corrections justifiées intégrées ; ce qui
est ajouté après la revue est signalé non relu dans le paquet.

## 4. Hors du lot

Pas de fusion, pas de déploiement, pas de tag. Pas de secret créé depuis Claude Code. Aucun changement AdSense,
IndexNow ou de page éditoriale. Titre et corps de la pull request sans donnée personnelle.
