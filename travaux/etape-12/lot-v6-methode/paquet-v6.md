# Petit lot V6 : liste « Méthode » calculée depuis la base voyants (paquet de validation)

Décision de Houssem du 30/11/2026 à 16 h 10, sur le paquet P1 (V6) : « petit lot à part plus tard (liste « Méthode »
calculée depuis la base voyants), rien dans ce lot ». Lot lancé par Houssem le 01/12/2026 à 10 h 46. Branche
`etape-12/lot-v6-methode`, partie de `main` (228a0e0).

## 1. Ce qui change sur le site : une phrase de la page « à propos » (section « Méthode », partie « Plusieurs marques pour les voyants »)

**Avant** (en ligne depuis la PR #120, mot pour mot) :

> Pour les voyants, les notices de plusieurs grandes marques vendues en France sont lues et comparées. Notices citées aujourd’hui : Citroën C3, Dacia Sandero 3, Fiat 500, Fiat 500L, Fiat Panda (2e génération, type 169), Fiat Punto, Peugeot 208, Renault Clio 5 phase 2, Seat Ibiza, Seat Leon et Toyota Yaris, soit sept marques de quatre groupes. Chaque citation nomme le modèle et l’édition de la notice ; une consigne n’est jamais attribuée à un autre modèle que celui de la notice citée.

**Après** (construction de la branche, `dist/a-propos/index.html`, mot pour mot) :

> Pour les voyants, les notices de plusieurs grandes marques vendues en France sont lues et comparées. Notices citées aujourd’hui : Citroën C3, Dacia Sandero 3, Peugeot 208, Renault Clio 5 phase 2, Seat Ibiza et Toyota Yaris, soit six marques de quatre groupes. Chaque citation nomme le modèle et l’édition de la notice ; une consigne n’est jamais attribuée à un autre modèle que celui de la notice citée.

Seules la liste et le décompte changent : ils sont calculés, et les mots écrits de la phrase restent les mêmes. Le second paragraphe (« Chaque voyant de la base du site s’appuie sur au moins trois marques de deux groupes différents… ») ne change pas.

**À noter : Seat Leon sort aussi de la liste.** Sa notice n’est citée par aucune ligne de la base voyants : elle sert à une ligne saisie de la page « voyant frein » (`src/content/voyant/voyant-frein.md`). Elle figure dans la liste en ligne (depuis le 15/11), qui reprend tout le registre jusqu’à ce lot. La règle demandée (« depuis les notices citées par les lignes de la base voyants ») l’exclut. Recommandation : garder cette règle. La phrase présente les notices « lues et comparées » pour les voyants, et la phrase qui suit parle de la base. Ajouter les lignes saisies des pages voyants changerait ce que compte la phrase.

## 2. Ce qui change dans le code

- `src/lib/charte.ts` : `noticesLues(registre, base)` ne garde que les notices du registre citées par au moins une ligne de la base voyants (`data/voyants.json`). `sectionMethode(registre, base, regle?)` et `textesAffiches(registre, base)` exigent la base : aucun appel ne peut l’oublier. `REGISTRE_EMPREINTE` porte des identifiants, et `BASE_EMPREINTE`, une ligne fixe qui cite ses trois notices, va avec lui.
- Appels mis à jour : la route `src/pages/[...adresse].astro` (base du contexte de construction), `scripts/lib/demo.ts`, `scripts/lib/vue-charte.ts` et `scripts/vue-charte.ts` (qui lit `data/voyants.json`), `scripts/empreinte.ts`, ainsi que les tests.
- Test ajouté (`tests/charte.test.ts`, « V6 ») :
  - aucune notice du registre absente de la base n’entre dans la liste ;
  - le registre réel en contient au moins une (les notices Fiat), pour que le test prouve quelque chose ;
  - « Fiat » n’apparaît pas dans la section ;
  - sur le registre fixe, une notice ajoutée sans ligne qui la cite ne change ni la liste ni le décompte, et elle entre dès qu’une ligne la cite.
- Preuve par mutation : sans le filtre, le test V6 et deux autres tests de la charte échouent (3 échecs).
- Vue de la charte régénérée (`npm run charte:vue`) : `docs/10` §7, seule la ligne de la phrase ci-dessus change.

## 3. Empreinte de la charte : inchangée

`npm run empreinte -- --charte` donne `509c43560fdab68a0e4b450bd59f615c50b52ec83be15777b1f8d8586c1dbc78`, l’empreinte de `data/charte-validation.json` (validée le 04/11/2026). Les mots écrits ne changent pas, et l’empreinte se calcule sur le registre fixe : rien n’est à poser.

## 4. Autres endroits qui reprennent ce décompte

Aucun ne reprend la liste ni le décompte calculés. Recherche dans `src/`, `docs/`, `data/` et les pages :
- **Accueil** (`src/lib/accueil.ts`, `PARAGRAPHES_ACCUEIL`) : aucun nombre de marques.
- **`docs/01`** : « notices de plusieurs marques », sans nombre.
- **`docs/10`** :
  - §1 (ligne 19) : « notices lues, nombre de marques et de groupes » sont calculés depuis leurs sources de vérité. C’est toujours exact ; on pourrait préciser « notices citées par la base voyants », mais rien n’est modifié à la main ici.
  - Ligne 39 : « aucune des six notices lues » est l’historique de la décision D4 de l’étape 5.
- **Page « niveau d’huile »** : sa meta description dit « ce que disent les notices de six marques ». C’est le nombre de marques citées par cette page elle-même, sans lien avec ce décompte.
- **Audit n° 2** (`travaux/`, proposition N5) : « notices lues de six marques », texte de travail non publié.

## 5. Captures et mesures (`captures/`, outil `outils/capturer.cjs`)

| Écran | Police | Largeur de page | Partie (largeur × hauteur) |
|---|---|---|---|
| 375 × 667 | chargée (Outfit) | 375 | 343 × 541 |
| 375 × 667 | de secours | 375 | 343 × 541 |
| 1366 × 800 | chargée (Outfit) | 1366 | 704 × 268 |
| 1366 × 800 | de secours | 1366 | 704 × 268 |

- Aucun débordement, et la même phrase s’affiche dans les quatre cas.
- Captures « police chargée » et « de secours » identiques au bit près : la partie capturée (titre h3 et paragraphes) n’utilise que la police du texte (`--police-texte`) ; Outfit ne sert qu’aux grands titres (`--police-titre`, `src/styles/charte-b.css`). Ce n’est pas une erreur de l’outil.
- La partie est plus courte qu’avant : la liste perd cinq noms.
- Au téléphone, « Dacia Sandero / 3 » se coupe en fin de ligne. C’est la typographie commune, déjà notée aux idées reportées (espace insécable devant un nombre), et elle n’est pas traitée ici.

## 6. Contrôles

`npm run schemas` vert ; `npm test` : 949 réussis, 0 échec ; `npm run build` : 0 erreur bloquante (5 alertes, toutes antérieures au lot) ; `npm run liens` : 0 problème ; `npx tsc --noEmit` vert.

## 7. Revue indépendante (une seule)

Verdict : **acceptable**. Aucun bloquant ni important ; 3 mineurs, corrigés : captures identiques en police chargée et de secours expliquées (§5) ; phrase sur Seat Leon précisée (§1) ; commentaire de l’empreinte dans `src/lib/charte.ts` complété (`BASE_EMPREINTE`). La revue a vérifié par elle-même le calcul (recompte depuis les données), les appels, le test par mutation (3 échecs), l’égalité de la phrase « avant » avec la production, l’empreinte inchangée et `npm test`. Non relu : ces trois corrections, de documentation seulement.

## 8. À valider par Houssem

| # | Point | Recommandation |
|---|---|---|
| V1 | La phrase « après » (§1), avec la liste et le décompte calculés depuis la base voyants (six marques de quatre groupes ; Fiat 500, 500L, Panda et Punto, et Seat Leon, hors de la liste) | Valider |
| V2 | Fusion de la PR, une fois sa CI verte | Oui |

## 9. Validation de Houssem (01/12/2026, 11 h 01)

Réponses mot pour mot : V1 « Je valide (Recommandé) » ; V2 « Oui, à CI verte (Recommandé) ». Empreinte de la charte inchangée : rien à poser.
