# Demande n° 48 « IndexNow direct » : paquet de fusion (PR #129)

Demande acceptée par Houssem le 01/12/2026 à 18 h 58. Ses réponses mot pour mot : « J'accepte (Recommandé) » pour D1, D2,
D4 et D6 ; « Oui, après vérification (Recommandé) » pour D3 ; « Oui, les envoyer (Recommandé) » pour D5. La demande est
appliquée dans la même PR (`travaux/etape-12/demande-changement-48.md`).

## Ce qui change

- **Sur le site** : un seul fichier en plus, `/b64087866fff96dfcd1c11182abcb357.txt`, qui contient la clé IndexNow. La clé
  est publique par conception : elle a été tirée au hasard et ne change que par une demande de changement (empreinte
  figée). Aucune page ne change.
- **Dans la CI** : un job « indexnow » après la vérification de la production. En mode indexable seulement, il envoie à
  IndexNow les adresses nouvelles, modifiées ou retirées du plan du site depuis le dernier envoi réussi. Il ne fait
  jamais passer la CI au rouge : un échec laisse un avertissement, repris au passage suivant. Un lancement manuel
  « envoyer_tout » sert au premier envoi.
- **Contrôles** : INDEXNOW-CONFIG, INDEXNOW-CLE et PROD-INDEXNOW-CLE (erreurs), et l'avertissement INDEXNOW-ENVOI.
- **Documents** : `CONTROLES.md`, `CLAUDE.md` et `docs/03` (v23, ligne de l'étape 7 ; D6).
- **Inchangés** : le job de déploiement, le garde-fou `origine-main`, la politique de confidentialité et le registre
  des traitements (aucune donnée de lecteur ne part).

## Preuves

- **Local** :
  - `npm run schemas` vert ;
  - `npm test` : 971 réussis, 0 échec ;
  - `npm run build` : 0 erreur bloquante, fichier de clé présent dans `dist` avec exactement la clé ;
  - `npm run liens` : 0 problème ;
  - `npm run verifier:modes` vert ;
  - indexation durable : 0 erreur ;
  - script d'envoi en mode non indexable : « rien envoyé ».
- **Mutations prouvées par les tests** : 429 relancé ; adresses retirées ignorées ; `lastmod` ignoré ; plan gardé après
  un refus ; condition du job ; « tout envoyer » forcé ; artefact d'un fork accepté.
- **CI de la PR** : voir le dernier commit.

## Revue indépendante

La demande a eu sa revue (« acceptable après corrections », tout corrigé), puis l'application a eu la sienne :
**acceptable après corrections**, rien de bloquant (§9 de la demande).
- Deux constats importants, corrigés :
  - un artefact de référence pouvait venir d'une pull request d'un fork : il est maintenant écarté, et les adresses sont
    normalisées ;
  - les tests du câblage avaient des trous : ils sont ajoutés.
- Les mineurs sont corrigés, sauf le double envoi possible après un délai dépassé, accepté.

**Non relu** : les corrections de la revue de l'application, ni celles du 01/12 au soir (attribution des lectures, §2 et
§8, D5, aucun nouvel essai sur 429).

## Décision de fusion

Houssem, le 01/12/2026 vers 21 h 36, mot pour mot : « Oui, à CI verte (Recommandé) ».

## Après la fusion (D2, D3)

1. Vérifier le premier déploiement : PROD-INDEXNOW-CLE vert, et un job « indexnow » qui avertit « aucun dernier envoi de
   référence », comme prévu.
2. Lancement manuel du workflow sur `main` avec « envoyer_tout » coché, une seule fois : réponse 200 ou 202 attendue.
3. Lecture de la rubrique IndexNow de Bing, dans le compte de Houssem, puis désactivation de Crawler Hints dans
   Cloudflare après vérification (D3).
4. À J+7 : nouvelle lecture de la rubrique IndexNow de Bing.

## Non vérifié

- La raison du silence de Crawler Hints.
- Ce qu'on ne verra qu'au premier envoi réel :
  - la réponse d'`api.indexnow.org` depuis GitHub ;
  - le comportement réel de `continue-on-error` ;
  - le téléchargement de l'artefact d'un passage précédent (`run-id`).
