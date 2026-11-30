# Lot loi montagne : conception du tableau des départements et du panneau B26 (règle 15)

> **Validé par Houssem le 30/11/2026 (16 h 10), choix « Les deux, légende B26 revue »** : le tableau compact (variante B)
> et la carte sombre du panneau B26 sont validés comme formes de la charte ; la légende du B26 reste en attente de la
> lecture de Légifrance. `docs/11` sera mis à jour par la pull request de la copie `docs/`, après la note au journal.

Maquettes appliquées à la construction réelle de `main` (c8c35c3, 30/11/2026) par injection dans la page construite
`/loi-montagne/` : `outils/maquette-tableau.js`, `outils/maquette-b26.js`, captures par `outils/capturer-maquettes.cjs`
(375 × 667 et 1366 × 800 ; police chargée, `font-display` forcé à `block` pour l'attendre ; police de secours, police du
site bloquée). État actuel de la page : `captures/avant-loi-montagne-*.png` (page entière). Mesures : `maquettes/mesures.json`.

**Les lignes des maquettes ne sont pas validées** : ce sont les cinq départements relevés les 10 et 11/11 (voir
`releve.md`), utilisés pour le dessin seulement ; l'état « long » remplit les 43 autres départements avec « Arrêté du
JJ/MM/AAAA (exemple) ». Aucune ligne n'est publiable à ce jour.

## 1. Tableau des départements (P3)

### Place

- Une section nouvelle, **deuxième section du texte**, juste après « Loi montagne : où et quand faut-il s'équiper ? » et
  avant « Quel équipement pour la loi montagne ? » : titre (H2) « Dans quels départements les pneus hiver ou les chaînes
  sont-ils obligatoires ? » (requêtes « departement pneu neige obligatoire », « zone pneu neige obligatoire », « region
  pneu neige obligatoire » : `docs/05`, Search Console du 25/11). Une pastille de plus au sommaire.
- Le dernier paragraphe de la première section (liens vers la carte et les arrêtés publiés par la Sécurité routière)
  passe dans la nouvelle section, comme renvoi pour les départements de la « liste en cours ».
- Le tableau devient l'**élément unique** de la page (`{{tableau}}`, demande de Houssem) ; le tableau des équipements
  reste en place, comme tableau du texte (même rendu : en-tête sombre, cartes sur téléphone).
- **Premier écran inchangé** : la section commence à 3 514 px du haut de la page au téléphone et à 2 138 px sur
  ordinateur, sous l'encadré, le visuel, le sommaire, « Le texte en bref » et la première section. Haut du visuel
  inchangé (2i).

### Dessin

- Composants existants : « Tableaux du texte » (en-tête sombre, filets, angles de 12 px ; première cellule de la rangée
  en gras sur ordinateur) ; liens du corps ; paragraphe du corps.
- Colonnes : **Département** (« Isère (38) ») · **Obligation** (« Tout le département », « Communes listées »,
  « 169 communes listées » quand l'arrêté donne le nombre, « Aucune commune ») · **Arrêté en vigueur** (« Arrêté du
  12/01/2026 », avec ses modifications : « Arrêté du 04/10/2021, modifié le 10/10/2022 » ; le numéro reste dans le paquet
  et au registre, pas dans la cellule) · **Préfecture** (lien vers la page de la préfecture, texte = son domaine,
  « isere.gouv.fr » ; adresse exacte du registre, source `arrete-prefectoral` citée sur la page : R7-LIEN-EXTERNE).
- Ordre : numéro du département, comme la liste de la Sécurité routière.
- Au-dessus : la phrase sur les 48 départements listés par la Sécurité routière, puis la **date du relevé** et le nombre
  de départements relevés : « Arrêtés lus le 30/11/2026 sur les sites des préfectures : 5 départements sur 48. Un arrêté
  peut changer : la page de la préfecture fait foi. »
- Au-dessous : **« Liste en cours »** (en gras), les départements pas encore relus, nommés, et le renvoi vers les arrêtés
  publiés par la Sécurité routière ou le panneau à l'entrée de la zone. Aucune ligne sans arrêté lu.

### Deux formes comparées au téléphone

| | A : tableau du texte (une carte par département) | **B : une seule carte, une rangée par département (retenue)** |
|---|---|---|
| Rangée moyenne à 375 px | 192 px | **122 px** (134 px avec les lignes « exemple », plus longues) |
| Tableau, 5 lignes | 1 009 px | **610 px** |
| Tableau, 48 lignes | 9 688 px (14,5 écrans) | **6 411 px (9,6 écrans)** |
| Sur ordinateur | identique : 55 à 59 px par rangée, 2 857 px pour 48 lignes | identique |

**B retenue** (règle 6 de `CLAUDE.md`) : un tiers de hauteur en moins pour la même information, sur le modèle déjà
validé des « cas décrits par marque » (une seule carte, un filet entre deux rangées, la première cellule en titre) ; le
libellé de chaque valeur reste écrit, sur la même ligne que la valeur (« Obligation : Tout le département »). Sur
ordinateur, rien ne change par rapport au tableau du texte, sauf l'adresse de la préfecture, qui ne se coupe pas.

**Variante de la charte à ajouter** (charte graphique §4, « Tableaux du texte », après validation) : « Tableau des
départements (loi montagne) : sur téléphone, une seule carte, une rangée par département séparée d'un filet, le
département en titre, chaque valeur précédée de son libellé sur la même ligne ; l'adresse de la préfecture ne se coupe
pas. » Styles : classe `tableau-departements` dans `src/styles/charte-b.css`, jamais en style isolé.

### États

| État | Captures | Mesures (375 px / 1366 px) |
|---|---|---|
| Court : lignes relevées (5) et « liste en cours » (43) | `maquettes/court-B-*.png` (et `court-A-*` pour comparer) | section 1 302 / 691 px |
| Long : 48 lignes, aucune « liste en cours » | `maquettes/long-B-*.png` (et `long-A-*`) | section 6 743 / 3 064 px |
| Vide : aucun arrêté relevé ; pas de tableau, la section dit « relevé commencé » et nomme les 48 départements ; le tableau des équipements reste l'élément unique | `maquettes/vide-B-*.png` | section 702 / 392 px |

Aucun défilement horizontal, à 375 et à 1366 px, avec les deux polices (`debordement: false`). Les hauteurs sont les
mêmes avec la police chargée et la police de secours : seule la police des titres (Outfit) est chargée, le texte et le
tableau sont en police du système.

## 2. Panneau B26 (P3b)

### Dessin

- `dessins/panneau-b26.svg` : dessin **refait pour le site** (formes simples, SVG autonome de 4,7 Ko, sans script ni
  ressource), d'après la forme du panneau : disque bleu bordé de blanc, pneu blanc vu de trois quarts, chaîne en
  losanges sur le flanc, maillons en travers de la bande de roulement. Lisible de 48 à 240 px.
- **Repère de forme** : fichier « France road sign B26.svg » de Wikimedia Commons (Roulex 45, 2009, CC BY-SA 4.0, « self-made
  from site de la Sécurité routière »), vu en vignette de 500 px le 30/11/2026
  (https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/France_road_sign_B26.svg/500px-France_road_sign_B26.svg.png).
  Rien n'en est copié ; le fichier n'est pas dans le dépôt.
- **À vérifier par Houssem sur Légifrance** (pistes officielles : `paquet-loi-montagne.md`, 2.1) (Légifrance refuse la session : vérification anti-robot) : le modèle officiel
  du B26 (arrêté du 24 novembre 1967, article 4, et son instruction interministérielle) : forme du pictogramme, liseré,
  et teinte du bleu (`#1d47a1` dans le dessin, valeur approchée). La source citée sur la page reste
  `arrete-1967-11-24-signalisation`, déjà au registre.
- Le B26 est un symbole normalisé : il n'entre pas dans la licence CC BY 4.0 des dessins du site (demande n° 47).

### Place

- Dans « Peut-on rouler sans pneus hiver ni chaînes en zone de montagne ? », **juste après le paragraphe qui nomme le
  B26** (« … le panneau qui rend les chaînes obligatoires (B26) les impose, y compris hors de la période d'hiver. ») et
  avant celui du panonceau. Là où le lecteur lit le mot, il voit le panneau.
- Haut du dessin : 6 820 px au téléphone (avec le tableau, état court ; 6 846 px avec la police de secours), 3 830 px sur
  ordinateur. Premier écran et haut du visuel inchangés.

### Composant : « panneau dans le texte » (variante compacte de l'illustration)

- Carte en ligne : dessin à gauche (88 px au téléphone, 104 px sur ordinateur), légende à droite : « **Panneau B26**,
  « Chaînes à neige obligatoires ». Une voiture équipée de pneus hiver le respecte, sauf si un panonceau exige les
  chaînes. **Illustration decodauto.** » (crédit habituel des dessins, inchangé).
  Légende corrigée le 30/11 : la première disait les chaînes obligatoires sans la réserve des pneus hiver, que donne le
  texte de la page (voir `paquet-loi-montagne.md`, 2.2). **Légende en attente** (Houssem, 30/11, 16 h 10) : elle sera
  revue après la lecture de Légifrance ; d'ici là, elle ne dit pas « d'après le modèle officiel ». Largeur de 34 rem au plus. Nom du dessin pour les
  lecteurs d'écran : « Panneau B26 : disque bleu, une roue équipée de chaînes à neige dessinée en blanc ».
- Deux fonds essayés : **sombre** (carte de l'illustration : fond `--panneau`, angles de 20 px, légende en texte doux sur
  nuit) et **clair** (carte du corps : blanche, bordée, angles de 16 px). **Sombre retenu** : c'est le composant de
  l'illustration, déjà validé, et le liseré blanc du panneau s'y détache ; le clair reste dans les captures pour comparer.
- Impression : la version imprimable passe les surfaces sombres en clair ; le dessin garde ses couleurs.
- **Variante de la charte à ajouter** (§4, ligne « Illustration », après validation) : « Panneau dans le texte : carte de
  l'illustration en ligne, dessin du panneau (88 px au téléphone, 104 px sur ordinateur) à gauche de sa légende, placée
  juste après le paragraphe qui nomme le panneau ; légende terminée par « Illustration decodauto. ». »
- Intégration proposée : un marqueur `{{panneau:b26}}` dans le texte, seul dans son paragraphe, rendu par le modèle depuis
  `src/illustrations/panneau-b26.svg` (même contrôle que les illustrations : un seul SVG avec viewBox, sans script ni
  ressource), avec un contrôle (panneau inconnu, panneau absent du texte).

### Captures

`maquettes/b26-sombre/` et `maquettes/b26-clair/` : `court-B-375.png`, `court-B-375-secours.png`, `court-B-1366.png`,
`court-B-1366-secours.png` (section entière, avec le tableau en variante B, état court) ; mesures dans `mesures.json`.
Aucun défilement horizontal. Premier essai : la légende débordait au téléphone (crédit en `white-space: nowrap`, texte
du crédit allongé) ; corrigé en gardant le crédit habituel et en mettant « Dessin d'après le modèle officiel » dans la
légende.
