# Paquet du lot N3 : page « Réutiliser et citer decodauto.com », clause des mentions légales, lien du pied

Lot N3 de l'audit n° 2, demande de changement n° 47 **acceptée par Houssem le 30/11/2026 à 12 h 24** (« 1. OK pour CC BY 4.0 ») :
licence CC BY 4.0 pour les seuls dessins du site. Branche `etape-12/lot-n3-reutiliser`, PR #115.

**Validé par Houssem le 30/11/2026 vers 13 h 35 (heure de Tunis)**, réponse mot pour mot à la question « Lot N3 (PR #115) :
valides-tu tel quel le texte de la page « Réutiliser et citer decodauto.com » et la clause des mentions légales (V1, V2),
le lien « Réutiliser » du pied (V3), la marque réservée (V4), le lien vers la licence (V5) et les deux paires de liens
(V6), avec la fusion de la PR une fois sa CI verte ? » : « Je valide tout (Recommandé) ». V1 à V6 validés tels quels ;
la page reste écrite directement dans `src/content` (méthode acceptée avec le paquet, §8) ; fusion de la PR une fois
toute sa CI verte.

## 1. Ce qui est à valider par Houssem

Une ligne par point, « OK » ou la correction :

| # | Point | Recommandation de Claude | Houssem, 30/11 vers 13 h 35 |
|---|---|---|---|
| V1 | Texte de la page `/reutiliser/` (§2) : title et H1 « Réutiliser et citer decodauto.com », description, texte | valider | OK (« Je valide tout ») |
| V2 | Texte de la clause « Propriété et réutilisation » des mentions légales (§3), placée en tête du texte, juste après le bloc des mentions légales ; « Mis à jour le » passe au 30/11/2026 (vraie modification) | valider | OK (« Je valide tout ») |
| V3 | Lien « Réutiliser » du pied de page, après « Méthode », sur toutes les pages (§4) | valider | OK (« Je valide tout ») |
| V4 | **Dessin de la marque réservé** (logo, icônes, image de partage des pages du socle) : choix de Claude, absent de votre décision du 30/11 | réserver : la marque identifie le site ; la mettre sous licence permettrait à un autre site de la reprendre telle quelle | OK (« Je valide tout ») |
| V5 | **Lien vers la licence** sur la page : nouvelle exception de la charte §2.7 (le socle n'avait que l'hébergeur et la CNIL), tenue par une liste fermée contrôlée (`LIENS_EXTERNES_SOCLE`, R7-LIEN-EXTERNE-SOCLE) | accepter ; `docs/10` §2.7 mis à jour dans la PR de copie de `docs/` après votre validation | OK (« Je valide tout ») |
| V6 | Deux paires du plan (procédure du 23/10) : `reutiliser ↔ a-propos` (la page renvoie à la méthode, comme la demande n° 47 le prévoit) et `reutiliser ↔ mentions-legales` (la clause renvoie à la page, et la page aux mentions légales) | valider | OK (« Je valide tout ») |

Limite à connaître (revue, constat 4) : les dessins et les textes sont produits avec une IA ; en droit français, la
protection par le droit d'auteur suppose une création humaine, et elle est incertaine pour ces contenus. La licence
reste utile (elle dit clairement ce qui est permis), mais « restent réservés » et « demande l'accord de l'éditeur »
pourraient ne pas être opposables. Ce n'est pas un avis juridique : à garder en tête, sans changement proposé.

## 2. Texte exact de la page `/reutiliser/`

- **title et H1** : Réutiliser et citer decodauto.com
- **description** (140 caractères) : Les dessins de decodauto.com sont sous licence CC BY 4.0 : reprenez-les avec le crédit. Comment citer une page, et ce qui ne se reprend pas.
- **libellé court** (lien du pied) : Réutiliser
- dates : mise à jour et revue le 30/11/2026, prochaine revue le 30/11/2027 ; `{{contact}}` affiche erreur@decodauto.com,
  seule adresse du site.

> ## En bref
>
> Vous pouvez reprendre les dessins du site, y compris pour un usage commercial, avec le crédit que demande leur licence. Les textes, les photos et les extraits de notices ne sont pas sous cette licence. Si vous citez un verdict, donnez toujours le lien de sa page et sa date de mise à jour.
>
> ## Ce qu'est le site
>
> decodauto.com dit au conducteur s'il peut rouler quand un voyant s'allume, quand un code défaut s'affiche ou quand une obligation approche. Chaque verdict vient des notices des constructeurs ou de sources officielles, citées sur la page. Les textes sont rédigés par une IA, et Houssem Jeddou vérifie les verdicts : la méthode est détaillée sur la page [À propos](/a-propos/).
>
> ## Dessins sous licence CC BY 4.0
>
> Les dessins réalisés pour le site sont sous licence [Creative Commons Attribution 4.0 International (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/deed.fr) :
>
> - les pictogrammes des voyants ;
> - les illustrations des pages, qui montrent où regarder ;
> - les images tirées de ces illustrations : images de partage et images d'aperçu des pages, sauf l'image de la marque.
>
> Vous pouvez les copier, les publier et les modifier, y compris pour un usage commercial. En échange, la licence vous demande de :
>
> - citer l'auteur : « Dessin : decodauto.com », avec un lien vers la page où figure le dessin ;
> - indiquer la licence, avec un lien vers elle ;
> - dire si vous avez modifié le dessin ;
> - n'ajouter aucune condition ni mesure technique qui empêche d'autres personnes de faire ce que la licence permet.
>
> Plusieurs dessins représentent un symbole qui n'appartient pas au site : les symboles des voyants, dont le règlement ONU n° 121 fixe le dessin et la couleur pour une partie, ou le symbole alpin des pneus d'hiver. La licence porte sur le dessin du site, pas sur le symbole lui-même.
>
> ## Ce que la licence ne couvre pas
>
> - **Les textes** : citez un court passage entre guillemets, avec le lien de la page.
> - **Les verdicts** : un verdict sans sa page peut devenir faux, car il change quand une notice ou un texte officiel change. Donnez toujours le lien de la page et sa date « Mis à jour le ».
> - **Les photos** : elles viennent de Wikimedia Commons, sous leur propre licence, indiquée sous chaque photo avec son auteur.
> - **Les extraits de notices** : ils appartiennent aux constructeurs, et le site n'en cite que de courts passages. Reprenez-les depuis la notice.
> - **Le dessin de la marque** : le logo et les icônes de decodauto.com restent réservés.
>
> ## Citer une page
>
> Donnez le titre de la page, le nom du site, sa date « Mis à jour le » et son adresse. Par exemple : « Titre de la page », decodauto.com, mis à jour le JJ/MM/AAAA, suivi de l'adresse de la page.
>
> Pour une fiche à garder dans la voiture ou à afficher dans un atelier, imprimez la page depuis votre navigateur. La version imprimée garde la décision et les verdicts écrits en toutes lettres, et indique l'adresse de la page.
>
> ## Pour un autre usage
>
> Pour reprendre un texte en entier ou pour toute question, écrivez à {{contact}}. Les mentions légales du site sont sur la page [Mentions légales et confidentialité](/mentions-legales/).

Liens : « À propos » → `/a-propos/` ; licence → `https://creativecommons.org/licenses/by/4.0/deed.fr` (résumé en français
de la licence, adresse non ouverte depuis cette session : aucun accès web) ; « Mentions légales et confidentialité » →
`/mentions-legales/`.

## 3. Texte exact de la clause des mentions légales

> ## Propriété et réutilisation
>
> Les dessins réalisés pour le site (pictogrammes des voyants, illustrations et images tirées de ces illustrations, sauf l'image de la marque) sont sous licence Creative Commons Attribution 4.0 International (CC BY 4.0), qui porte sur le dessin du site et non sur les symboles qu'il représente. Les textes et le dessin de la marque decodauto.com ne sont pas sous cette licence : au-delà d'une courte citation avec le lien de la page, leur reprise demande l'accord de l'éditeur.
>
> Les photos restent sous leur propre licence, indiquée sous chacune avec son auteur, et les extraits de notices appartiennent aux constructeurs. Ce qui peut être repris, et comment citer une page : [Réutiliser et citer decodauto.com](/reutiliser/).

## 4. Lien du pied de page

Pied de toutes les pages (404 comprise) : « À propos · Méthode · **Réutiliser** · thèmes », seulement si la page est
construite ; contrôle PIED-LIENS étendu (lien présent si et seulement si la page est construite), testé et vérifié par
mutation par la revue.

## 5. Conception visuelle (règle 15) et mesures

Captures dans `captures/`, mesures dans `mesures/` (outil `outils/capturer-n3.cjs`, Chromium, police chargée forcée en
`font-display: block` et police de secours par blocage de `/polices/`) :

- page `/reutiliser/` et `/mentions-legales/` à 375 × 667 et 1366 × 800 (premier écran et page entière), deux polices :
  aucune largeur au-delà de l'écran (375 et 1366 px) ; composants existants seulement (tête de page du socle, sommaire,
  texte) ;
- pied de page avant / après sur `/voyants/moteur/` et l'accueil à 320, 375 et 1366 px, deux polices : hauteur
  inchangée à 375 (279 px) et 1366 px (144 px) ; + 44 px à 320 px (une rangée de liens de plus) ; cible
  « Réutiliser » 76 × 44 px.
- Constaté, non corrigé (composant existant, sans changement de charte) : à 375 px, la pastille du sommaire
  « Dessins sous licence CC BY 4.0 », coupée par le bord de la rangée qui défile, passe sur deux lignes.

## 6. Contrôles (sorties de commande du 30/11)

- `npm run schemas` : 0 erreur ; `npm test` : 939 sur 939 ; `npm run build` : 0 erreur bloquante, 5 alertes R3
  déjà présentes sur `main` ; `npm run liens` : 4 956 liens internes, 0 problème ; `npm run verifier:modes` : les quatre
  combinaisons conformes ; indexation durable : 0 erreur.
- Nouveau contrôle R7-LIEN-EXTERNE-SOCLE : test unitaire, et mutation sur le site (lien vers `legalcode.fr`) : 1 erreur
  bloquante, 0 après retour.
- Plan du site XML : `/reutiliser/` présent, `lastmod` 2026-11-30. Lighthouse : adresse ajoutée à la liste de la CI
  (job Lighthouse de la pull request), non lancé ici.

## 7. Revue indépendante (une seule)

Verdict : aucun bloquant, 4 importants, 6 mineurs. Corrigés : lien externe du socle sans règle ni contrôle (liste
fermée et contrôle ; la revue n'avait pas vu qu'il ne se déclenchait pas sur le site : corrigé et vérifié par mutation) ;
règlement ONU n° 121 présenté comme fixant tous les voyants ; images d'aperçu oubliées et image de la marque ; résumé de
la licence incomplet (quatrième condition, « lien vers la licence ») ; version imprimable (le pied reste imprimé après
l'adresse : « indique l'adresse ») ; verdicts au pluriel ; extraits de notices ; titre court et espaces insécables ;
CLAUDE.md. Présentés ici plutôt que corrigés : la marque réservée (V4), la limite juridique (§1).
Non relu : ces corrections.

## 8. Écarts de méthode signalés

- **Règle de passage** : la page est écrite directement dans `src/content/socle/` et `lighthouserc.json` complété à la
  main, au lieu de `exemples/` puis `npm run passage` sur demande de Houssem ; les contrôles du passage sont satisfaits
  (vague A ouverte, « à propos » en ligne, pas d'empreinte pour le socle). Si vous le préférez, la page repasse par
  `exemples/` avant la fusion.
- **`docs/02`** modifié dans cette pull request (vous l'avez demandé : « page ajoutée au plan, à docs/02 »), `docs/09`
  régénéré (`npm run plan:vue`). Restent à aligner dans la PR de copie de `docs/` après votre validation : `docs/01`
  (« un seul lot de 42 pages »), `docs/10` §2.7 (V5), `docs/11` (pied de page avec « Réutiliser »).
- `docs/03` (étape 8 : « ≈ 22 pages » pour la vague A) n'est pas modifié : chiffre approché d'une étape close.

## 9. Idées reportées proposées

- Crédit des illustrations : « Illustration decodauto. » sous chaque dessin, sans mention de la licence ; ajouter
  « CC BY 4.0 » au crédit serait une variante de la charte (lot à part).
