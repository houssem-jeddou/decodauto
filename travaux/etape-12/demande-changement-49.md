# Demande de changement n° 49 : des pages plus naturelles (essai sur trois pages)

Écrite par Claude le 23/12/2026, étape 12, sur la demande de Houssem du même jour : le site « donne l'impression qu'il a été
généré par l'IA » ; il le veut utile, naturel, simple à comprendre et bien placé dans Google.
**Statut : acceptée par Houssem le 23/12/2026 à 15 h 49** (heure de Tunis) pour l'accueil, le voyant moteur et le niveau
d'huile, avec la photo du voyant (réponse mot pour mot au §7). **Mise en ligne décidée le 24/12/2026 à 8 h 10**, après les
captures.
Format de `docs/03` : élément concerné · changement proposé · raison (données) · impact sur ce qui est validé · tests à
relancer.

**En bref.** Les faits du site sont vérifiés ; ce qui sonne faux, c'est la forme. Tout est encadré, les textes parlent des
notices plus que de la voiture, et l'aide reste vague au moment où l'on veut savoir quoi faire et combien cela coûte. L'essai
refait trois pages : fond blanc, vraies photos, une consigne en une phrase, puis celle de la voiture du lecteur, des ordres de
grandeur en euros. Les verdicts ne changent pas et la mention « Texte rédigé par une IA » reste, juste sous le titre.

## 1. Éléments concernés (validés ou figés)

| Élément | Aujourd'hui | Sur les trois pages |
|---|---|---|
| Charte graphique, piste B (15/11 et 16/11, `docs/11`) | Fond nuit, encadré sombre, cartes, étiquettes, Outfit | Fond blanc, filets, seul le voyant allumé reste sombre ; Barlow Condensed et Source Sans 3 |
| Encadré de décision et repères (n° 30, règles 2b, 2d, 2f) | Un encadré, un verdict en étiquette, répété dans le texte ; tableau des notices | Les situations sous le titre, une consigne chacune, dite une fois ; choix de la voiture ; extraits repliés |
| Mots des verdicts (`docs/10`, §2.1) | « Non, arrêtez-vous immédiatement » | « Arrêtez-vous dès que c'est sans danger » |
| Mention sur l'IA (`docs/03` règle 11, `docs/10` §5.1, règle 2l) | Avant le titre, puis une ligne sous l'encadré | Une ligne, même phrase de départ, sous le titre et avant toute consigne ; rappels dans « Sur cette page » et au pied |
| Coût probable (n° 6 et n° 31) | Des tranches en mots | Des ordres de grandeur en euros, quand deux éditeurs concordent |
| Page informative (règle 2a, précision du 15/11) | Réponse, puis première situation dès le premier écran | Réponse, qui dit quand ne pas démarrer ; les gestes ; puis les situations |
| Niveau d'huile, blocs | « Le tutoriel en bref », « L'essentiel », tableau des notices, bloc du coût | Fondus dans le texte et dans les extraits repliés |
| Accueil (règle 2k) | Une grille, toutes couleurs mêlées | Voyants rouges, puis voyants orange ; symptômes ; ce qu'on vérifie soi-même |
| Menu (n° 40) | « Menu » et bouton ambre « Trouver mon voyant » | Mêmes pages ; un bouton par thème sur ordinateur ; lien « Voyants » toujours visible au téléphone |
| Visuel du voyant moteur (n° 32 et n° 42) | Un dessin | Une photo libre, acceptée le 23/12 |
| « Signaler une erreur » (n° 46) | Sous l'encadré | Pied de page et fin des sources |
| Dépannage sur autoroute (n° 39) | Tarif, puis consigne de sécurité | Consigne d'abord, au texte validé, tarif ensuite |

**Ce qui ne change pas** : adresses, title et H1 ; verdicts et urgences de la base ; questions auxquelles chaque page répond ;
première situation complète au premier écran du voyant moteur ; sommaire ; part citée sous un tiers ; aucun cookie, aucun
script, aucune ressource d'un autre site.

## 2. Raison (données)

Mesures faites le 23/12/2026 sur les pages en ligne, téléphone de 375 × 667.

- **Le dessin.** La page du voyant moteur aligne 68 cartes et étiquettes arrondies et 38 ombres. Six pages seulement montrent
  une vraie photo.
- **La façon de parler.** Le mot « notice » revient 1 658 fois sur 37 pages. La première phrase de chaque page parle de l'IA,
  avant le titre. « Non, arrêtez-vous immédiatement » est écrit 15 fois sur la seule page du voyant moteur.
- **L'aide.** Pour un voyant orange fixe, la page retient la consigne la plus prudente ; celle de la voiture du lecteur est dans
  un tableau tout en bas. Le coût va « de Réparation au garage à Grosse réparation », sans montant. Sur la page du niveau
  d'huile, le premier geste arrive au huitième écran.
- **Les sites placés devant** (pages d'AD, d'idGarages, de lePERMISLIBRE et de TotalEnergies lues le 23/12) nomment les pannes,
  et deux donnent des prix. Aucun ne donne la consigne voiture par voiture ni ne cite ses sources : c'est l'avantage du site, et
  il est aujourd'hui caché en bas de page.
- **Google** conseille de dire comment un contenu est fait et vise les pages produites en masse sans rien apporter, pas l'outil
  ([contenu utile](https://developers.google.com/search/docs/fundamentals/creating-helpful-content),
  [contenu et IA](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content), lus le 23/12). Un dessin ne fait
  pas monter une page à lui seul ; une aide plus précise, peut-être. Personne ne peut promettre une première place.

## 3. Changement appliqué

1. **Format 3** : `config/lots-format3.json` nomme les trois pages. Modèles dans `src/lib/format3.ts` et
   `src/lib/accueil-format3.ts`, feuille `src/styles/charte-c.css`, polices dans `public/polices/`, textes propres au format dans
   le champ `format3` de chaque page.
2. **Consignes par voiture** : six modèles, ceux dont la notice est au registre (Peugeot 208, Citroën C3, Renault Clio 5, Dacia
   Sandero 3, Seat Ibiza, Toyota Yaris), avec leur page. « Une autre voiture » reçoit la consigne la plus prudente. Un cas que
   la notice ne décrit pas dans les pages relevées le dit, et donne la même consigne.
3. **Citroën C3 dans la base voyants** (p. 9 à 11), pour les trois états du voyant moteur : même niveau que la Peugeot 208.
   Aucun verdict retenu ne change.
4. **Prix** : une fourchette pour lire le code (moins de 100 €) et pour le catalyseur (de 300 à 1 000 €), relevées le
   23/12/2026 et réservées à la page du voyant moteur (`pages`). Sonde lambda et vanne EGR : « selon la voiture », les prix
   publiés ne concordent pas. Ces pages commerciales entrent au registre comme « relevé de prix » : pour un prix seulement,
   jamais pour une panne ni pour une consigne.
5. **Pannes et signes** : tirés des notices et de deux documents techniques de Hella, ajoutés au registre.
6. **Photo** du voyant moteur : Volkswagen Bora, Wikimedia Commons, CC BY-SA 3.0, licence admise au registre des photos.

**Ce que la construction a changé par rapport aux maquettes**, à relire par Houssem :
- la 208 et la C3, dont la notice ne demande pas de s'arrêter quand le voyant clignote, ont le même texte, qui commence par
  l'arrêt : « Par prudence, arrêtez-vous dès que c'est sans danger, même si la notice ne le demande pas » ;
- voyant STOP d'une Clio 5 ou d'une Sandero 3 : la consigne va jusqu'au bout de la notice, « et appelez un représentant de la
  marque » ;
- voyant qui clignote sur une autre voiture : « appelez un garage », et non plus « appelez » tout court ;
- niveau trop bas : la phrase dit quelles notices interdisent de démarrer (208, C3) et lesquelles demandent d'ajouter de l'huile
  (Ibiza, Yaris) ;
- le voyant d'huile orange dit aussi quand faire contrôler la jauge électrique ;
- chaque consigne tirée d'une notice nomme le modèle de la voiture, dans le texte comme dans le tableau des temps d'attente
  (« Peugeot 208 », pas « Peugeot »), et la page affiche sa génération : elle ne vaut que pour elle (`docs/10`, §2.5). Un
  contrôle nouveau le vérifie ;
- « Une autre voiture » a sa consigne pour le voyant fixe, clignotant, et rouge ou STOP, comme les six autres ;
- depuis l'accueil, un voyant mène à sa consigne à lui : le voyant moteur rouge arrive sur le rouge, pas sur l'orange. Quand la
  page du voyant s'ouvre sur un autre, le lien mène à sa carte dans l'outil ;
- « Mieux vaut réparer avant le rendez-vous. » termine la réponse sur le contrôle technique ;
- la description du voyant moteur, celle que Google peut afficher sous le titre, donne la consigne, les six modèles et les prix
  au lieu de « la notice la plus prudente demande de… » ; celles de l'accueil et du niveau d'huile ne bougent pas ;
- la phrase sur les pneus d'hiver suit le texte de la loi montagne (« Du 1er novembre au 31 mars ») ;
- « À lire ensuite » compte deux pages de plus : préchauffage et nettoyage du filtre à particules ;
- les légendes et les crédits des photos sont complets, le fil d'Ariane est celui du site ;
- dix autres pages, qui reprennent le voyant moteur, gagnent la Citroën C3 dans leurs notices, leurs sources et leur ligne
  d'écart entre marques (« Peugeot et Citroën »). Leurs verdicts et leurs consignes ne changent pas, mais cette ligne fait partie
  de l'encadré que Houssem valide : elles demandent une nouvelle signature.

Les corrections de la revue indépendante du lot (25 constats) sont dans le paquet (`format-3/paquet-format-3.md`, §9).

## 4. Impact sur ce qui est validé

- **À valider de nouveau par Houssem**, avec les captures : les encadrés du voyant moteur et du niveau d'huile, les trois lignes
  `moteur-*` de la base, la ligne d'écart des dix autres pages qui les reprennent, les textes de la charte (§7.1 et §7.2 de
  `docs/10`), les textes de l'accueil, les deux fourchettes, la photo. Jusque-là, les contrôles R4-EMPREINTE et CHARTE-EMPREINTE
  restent rouges : c'est leur rôle, et rien n'est contourné.
- **Documents** : `docs/03` (règle 11), `docs/08` (champs, ordre, coût), `docs/10` (§2.1 à §2.3, §4, §5.1, §7, §9), `docs/11`
  (partie 7), page « À propos », `CONTROLES.md`, `CLAUDE.md`.
- **Autres pages** : elles gardent leur format, leurs règles et leurs contrôles ; dix d'entre elles changent d'une ligne (§3).
- **Beaucoup moins de texte** : environ 2 450 à 1 000 mots visibles sur le voyant moteur, 3 040 à 1 100 sur le niveau d'huile,
  sans rien déplier. Google dit n'avoir aucune longueur préférée, mais un changement aussi net peut faire bouger les positions. C'est
  la raison de l'essai.
- **Deux styles pendant l'essai** : trois pages claires, les autres sombres.
- **Polices** : trois fichiers, environ 54 Ko au premier passage, contre un de 14 Ko. Mesuré en local : note de 100 et premier
  affichage en moins d'une seconde au téléphone (paquet, §8). Si la note baisse ou si la page bouge au chargement, le texte repasse
  à la police du téléphone.

**L'essai, une fois en ligne** : mêmes pages comparées dans la Search Console à 14 puis 28 jours, avec le relevé du 23/12
(`suivi-search-console/releve-23-12.md`) comme point de départ. Page par page et non recherche par recherche : Google masque
presque toutes les recherches de ces pages. Recul net : plus de cinq places perdues en moyenne, deux semaines de suite (une
convention, pas une règle de Google), confirmé par les affichages et les clics, car la position bouge déjà seule d'une semaine à
l'autre. Le niveau d'huile porte 6 des 16 clics du site en 28 jours : c'est la page qui a le plus à perdre. Le voyant moteur et
l'accueil n'en ont aucun : ils ont peu à perdre, et apprendront peu. **Retour arrière** : vider
`config/lots-format3.json` et rendre aux trois pages leur fiche d'avant ; les adresses ne bougent pas.

## 5. Tests à relancer et à ajouter

- **Contrôles réécrits pour les trois pages** : R9-ENCADRE-*, MENTION-IA-POSITION, TRANSPARENCE-LIGNE-*, FORMAT2-*,
  TABLEAU-NOTICES-*, SIGNALER-ERREUR-TRANSPARENCE, MENU-*, DEPANNAGE-CONSIGNE, PIED-LIENS.
- **Contrôles nouveaux** (`CONTROLES.md`, « Format 3 des pages ») : FORMAT3-* (20 règles), COUT-FOURCHETTE-PAGES, SOURCE-PRIX.
  Tests : `tests/format3.test.ts`, et une page du voyant moteur figée au format 2 (`tests/pages-format2/`), qui garde couvertes
  les règles des autres pages.
- **Relancés sans changement** : sources, empreintes, part citée, coûts, photos, liens, débordement à 320, 375 et 1366 px,
  Lighthouse, stabilité de la page.

## 6. Options écartées

- **Tout le site d'un coup** : un seul style, mais les 37 pages reculeraient ensemble si Google réagissait mal.
- **Adoucir la consigne du voyant orange fixe.** Une seule des six notices demande de s'arrêter, mais dix autres pages donnent la
  même consigne : la changer sur une page les contredirait. Ce serait une demande à part, pour toutes les pages.
- **Retirer ou cacher la mention sur l'IA** : elle reste, par transparence et pour l'article 50 du règlement européen.
- **Choisir une marque plutôt qu'un modèle** : la consigne d'une 208 ne vaut pas pour toutes les Peugeot.

## 7. Décision de Houssem

- 23/12/2026, 15 h 49 (heure de Tunis), à la question « Lancer l'essai du nouveau dessin sur trois pages du site ? » : **« Essai
  sur 3 pages, avec la photo »**.
- 24/12/2026, 8 h 10 (heure de Tunis), à la question « Publier les trois pages de l'essai sur decodauto ? » : **« Oui, publier les
  trois pages »**, dont la suite annoncée était : « Tu valides le dossier (consignes, prix, textes) : je fusionne et elles passent en
  ligne. Le voyant moteur garde son dessin jusqu'à ce que tu m'envoies la photo. »

## 8. Ce qui n'est pas vérifié

- L'essai sur un vrai téléphone : les pages sont vérifiées dans Chrome, aux tailles 320, 375 et 1366 px.
- La partie des lignes directrices européennes sur l'article 50 (C/2026/6005) qui porte sur les textes. La place de la mention
  suit le code de bonnes pratiques européen (facultatif, 10/06/2026, mesure 1.2.2, point f) : c'est notre lecture, pas un avis
  juridique.
- L'effet sur Google : c'est l'objet de l'essai. À ce niveau de trafic, les chiffres seuls prouveront peu.
