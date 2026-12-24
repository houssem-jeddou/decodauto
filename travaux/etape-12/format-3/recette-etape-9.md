# Format 3 : liste de recette de l'étape 9

Liste : `docs/03`, étape 9 (SEO, mobile, accessibilité, juridique, liens) et règle 15. Passée le 23/12/2026 sur la version
présentée à Houssem (`9694992`), construite en mode production (`SITE_INDEXABLE=true npx astro build --outDir dist-recette`).
Pages concernées : accueil, voyant moteur, niveau d'huile ; « À propos » (trois formulations) et les dix pages qui affichent une ligne
de la base sur le voyant moteur. Les 28 autres pages sont identiques, octet par octet, à celles de `main`.

Repassée le 24/12/2026, après la validation de Houssem, pour ce qui a changé depuis : les dates du jour et les empreintes. Le reste (mise
en page, clavier, liens) n'a pas bougé.

| Point | Résultat | Preuve |
|---|---|---|
| SEO : title et H1 inchangés, un seul H1, meta description de 155 caractères au plus et unique, canonical absolue, `lang="fr"`, aucune page en noindex en mode production | oui, sur les 41 pages à adresse canonique ; descriptions des trois pages : 149, 149 et 152 caractères | `outils/recette-statique.py` |
| SEO : mêmes adresses avant et après, toutes dans `sitemap.xml` ; `lastmod` changé seulement pour les trois pages et « À propos » (l'accueil n'en porte pas) | oui : 24/12/2026 sur le voyant moteur, le niveau d'huile et « À propos », dans la page, dans le plan du site et dans les données structurées | `outils/recette-statique.py` |
| SEO : données structurées lisibles, mêmes types (WebSite, Article et BreadcrumbList, Person) | oui | `outils/recette-statique.py` |
| Mobile : aucun débordement à 320, 375 et 1366 px ; première situation dans le premier écran | oui, avec les deux polices | paquet, §8 ; job « Recette des exemples » de la CI : 252 mesures, 0 erreur |
| Accessibilité : Lighthouse 100 sur les trois pages ; contraste d'au moins 6,05 | oui | paquet, §8 ; même job de la CI, page du voyant moteur comprise |
| Accessibilité : navigation au clavier, au téléphone et sur ordinateur | oui : 98, 35 et 28 éléments atteints sur ordinateur (accueil, voyant moteur, niveau d'huile), 95, 31 et 25 au téléphone ; chacun montre un contour de focus, comparé en image avec et sans le focus ; aucun ne reste caché | `outils/recette-clavier.cjs` |
| Accessibilité : choix de la voiture aux flèches, parties dépliables à Entrée | oui : sept boutons radio dans un groupe nommé « Votre voiture », la consigne change avec la voiture ; les deux parties dépliables s'ouvrent | `outils/recette-clavier.cjs` |
| Juridique et transparence : mention sur l'IA, signature, sources, « Signaler une erreur » ; aucune publicité, aucun script, aucune ressource d'un autre site | oui, sur les 41 pages | `outils/recette-statique.py` ; contrôles TIERS-RESSOURCE et PUB-PRODUCTION |
| Liens | 4 968 liens internes, 0 problème | `npm run liens` |
| Questions des lecteurs : aucune retirée | oui ; la table des questions avant et après est dans le paquet, §5 | paquet ; `outils/recette-statique.py` (H2 avant et après) |
| Texte : marque et modèle nommés ; ni « Verdict retenu », ni « consigne retenue » | oui sur les trois pages ; « Consigne retenue » reste dans le tableau des notices d'AdBlue, FAP et préchauffage, comme en ligne aujourd'hui | `outils/recette-statique.py` |
| Rendu sur un vrai téléphone | **à faire par Houssem**, avec l'aperçu | – |
| Autres navigateurs que Chrome | **non testé** ici | – |

## Après la fusion
- Job « Production en ligne » de la CI sur le commit de fusion, puis les trois pages relues en ligne.
- Inspection d'URL des trois pages dans Search Console ; IndexNow prévient Bing tout seul.
- Suivi à 14 puis 28 jours contre `travaux/etape-12/suivi-search-console/releve-23-12.md`.
