# Demande de changement n° 51 : le style naturel sur toutes les pages

Écrite par Claude le 30/12/2026, étape 12, sur la demande de Houssem du même jour : « Est-ce que tu as appliqué ça pour toutes
les pages ou pas ? »
**Statut : acceptée dans son principe par Houssem le 30/12/2026 à 12 h 13** (heure de Tunis) : « Étendre sans attendre » (§7).
Chaque lot attend ensuite sa propre validation avant d'être mis en ligne.
Format de `docs/03` : élément concerné · changement proposé · raison (données) · impact sur ce qui est validé · tests à
relancer.

**En bref.** Le format 3 de la demande n° 49 (accueil, voyant moteur, niveau d'huile) s'étend aux 38 autres pages, et à la page
contrôle technique qui arrive. Trois lots, les voyants d'abord. Chaque lot est relu une fois par un agent indépendant, montré à
Houssem avec ses captures, puis mis en ligne sur son accord. Aucun verdict ne change.

## 1. Éléments concernés (validés ou figés)

| Élément | Aujourd'hui | Avec l'extension |
|---|---|---|
| `config/lots-format3.json` | Trois pages | Les pages de chaque lot, à mesure des validations |
| Charte graphique, partie 7 (`docs/11`) | Bande orange ; trois situations ; six voitures | Bande de la couleur du voyant, orange ou rouge ; une à quatre situations ; cinq à sept voitures ; un ou deux voyants dans la tuile |
| Champ `format3` (`docs/08`) | États « Fixe », « Clignote », « Rouge », « STOP » | Un état par voyant de la base (« Orange », « Clé », « OFF »…) ; champs facultatifs `enseigne` et `lampes` |
| Phrase d'un cas que la notice ne décrit pas (`docs/10`, §7.1) | Une consigne d'arrêt, la même partout | « Ce cas n'est pas décrit dans les pages relevées. », puis la consigne la plus prudente de cette situation |
| Phrase d'un cas que la notice décrit avec un autre voyant (`docs/10`, §7.1) | N'existe pas | « Sur cette voiture, un autre voyant s'allume en même temps : suivez la ligne », puis le nom de cette ligne, jamais moins grave |
| Mots à la place d'un prix | « Selon la voiture », « Selon la panne », « Le plein » | S'ajoutent « Gratuit », « Rien à payer » et « Le prix du bidon », pour ce qui ne passe pas par le garage |
| Fourchettes de prix (`data/couts.json`) | Deux pièces, sur le voyant moteur | Celles que deux éditeurs au moins placent dans la même tranche, page par page |
| Base voyants (`data/voyants.json`) | La Citroën C3 n'est citée que pour le voyant moteur | Elle est citée partout où sa notice parle du voyant |

**Ce qui ne change pas** : adresses, title et H1 ; verdicts et urgences de la base ; questions auxquelles chaque page répond ;
mention sur l'IA sous le titre ; part citée sous un tiers ; aucun cookie, aucun script, aucune ressource d'un autre site.

## 2. Raison (données)

- **Deux styles sur un même site.** Trois pages sont claires, 38 sont sombres. Un lecteur qui passe du voyant moteur au voyant
  d'huile a l'impression de changer de site : c'est ce que Houssem a vu le 30/12.
- **Les défauts relevés le 23/12 sont encore sur les autres pages** (demande n° 49, §2) : tout est encadré, les textes parlent des
  notices plus que de la voiture, l'aide reste vague et sans prix.
- **Google** : semaine du 21 au 27/12, 17 clics contre 6 la semaine d'avant (Search Console, 29/12). L'essai n'a que six jours : ces
  chiffres ne disent pas encore si le nouveau dessin aide.

## 3. Changement proposé

1. **Trois lots.** Lot 1 : dix pages de voyants (huile, batterie, frein, AdBlue, filtre à particules, préchauffage, airbag, ABS et
   ESP, pression des pneus, direction). Lot 2 : la liste des voyants, les trois codes défaut, les dix pannes et le dossier PureTech.
   Lot 3 : niveaux et fluides, pneus et obligations, contrôle technique, pages du socle.
2. **Pages de voyants** : même ordre que le voyant moteur. La bande prend la couleur du voyant : rouge (texte blanc, contraste
   vérifié) pour l'huile, la batterie et le frein, orange pour les autres.
3. **Choix de la voiture** : les six voitures du voyant moteur ; cinq sur les pages qui ne concernent que le diesel (la Yaris lue est à
   essence).
4. **Prix** : « gratuit » et « rien à payer » seulement si toutes les pièces de la cause sont dans les tranches « Aucun frais » ou
   « Geste à faire vous-même » de l'échelle validée. Un contrôle le vérifie.
5. **Réservoir d'AdBlue** : la page dit que Stellantis prend en charge les pièces sur certains diesels Peugeot, Citroën, DS et Opel.
   C'est nouveau, et utile à qui découvre la facture.

## 4. Impact sur ce qui est validé

- **À valider de nouveau par Houssem, lot par lot** : l'encadré de chaque page, les lignes de la base où la Citroën C3 s'ajoute, la
  ligne d'écart des autres pages qui les reprennent, la phrase du cas non décrit, les fourchettes de prix. Jusque-là, R4-EMPREINTE
  et CHARTE-EMPREINTE restent rouges : c'est leur rôle.
- **Documents** : `docs/08`, `docs/10` (§7), `docs/11` (partie 7), `CONTROLES.md`, `CLAUDE.md`, au premier lot mis en ligne.
- **Moins de texte** : les pages perdent leurs répétitions. Google dit n'avoir aucune longueur préférée, mais un changement aussi net
  peut faire bouger les positions.
- **Pages qui apportent des visites** : elles sont dans les lots 2 et 3 ; le lot 1 porte peu de clics.

**Suivi** : relevés de la Search Console du 07/01 et du 21/01/2027, page par page et lot par lot, contre celui du 23/12. **Retour
arrière** : retirer les pages du lot de `config/lots-format3.json` et leur rendre leur fiche d'avant ; les adresses ne bougent pas.

## 5. Tests à relancer et à ajouter

- **Ajoutés** : bande et contraste de la bande rouge ; une, deux et quatre situations ; cinq et sept voitures ; deux voyants dans une
  tuile ; état admis pour chaque voyant de la base ; « gratuit » réservé aux gestes ; illustration en fichier image au format 3.
- **Relancés sur chaque page** : FORMAT3-*, sources, empreintes, part citée, coûts, liens, débordement à 320, 375 et 1366 px,
  Lighthouse, stabilité de la page.

## 6. Options écartées

- **Attendre les relevés de janvier**, comme le prévoyait la demande n° 49 : Houssem a choisi de ne pas attendre.
- **Tout en une fois** : la carte annonçait des lots, et une erreur toucherait toutes les pages ensemble.
- **Changer les verdicts au passage** : ce serait une autre demande.

## 7. Décision de Houssem

- 30/12/2026, 12 h 13 (heure de Tunis), à la question « Étendre le style naturel aux 38 autres pages de decodauto ? » : **« Étendre
  sans attendre »**. La carte disait : « L'extension se ferait par lots, en commençant par les voyants. Tu valides chaque lot avant
  sa mise en ligne, et les consignes de sécurité ne changent pas. Chaque lot part en ligne dès que tu le valides, sans savoir si
  Google réagit mal au nouveau style. »

## 8. Ce qui n'est pas vérifié

- L'effet sur Google : l'essai des trois pages est trop récent pour conclure.
- Les pages sur un vrai téléphone : elles sont vérifiées dans Chrome, aux tailles 320, 375 et 1366 px.

## 9. Ce que le lot 2 ajoute (préparé le 30/12/2026, jamais validé)

Quinze pages : la liste de tous les voyants, les codes P0420, P0087 et P0299, dix pannes et le dossier PureTech. S'y ajoute la page
« niveau d'huile », en ligne depuis le 24/12, dont deux consignes changent de mots. Une page du lot 1 change d'une phrase, hors de son
encadré : le voyant de pression des pneus (le message exact de deux voitures). La page « voiture qui tremble » (demande n° 50, lot 3) est
écrite dans le même style ; elle garde sa propre validation.

| Élément | Aujourd'hui | Avec le lot 2 |
|---|---|---|
| Page de tous les voyants | Un filtre par couleur, des fiches sombres | Des dessins à toucher, puis une ligne par voyant : son nom, ce qu'il veut dire, sa consigne. Plus de filtre : tout est affiché. Au premier écran du téléphone (règle 2a), la première rangée de dessins remplace la situation donnée en exemple |
| Page d'un code | Une fiche technique avant le texte | Ce que veut dire le code, en une phrase, sous le titre ; les situations ; puis « Aucun voyant allumé » |
| Page panne, tutoriel, dossier | Bloc sombre, fiches « en bref » | Bande sombre sans couleur d'alerte, une à quatre situations avec leur dessin ; l'arbre de décision, les étapes ou l'historique dans le texte |
| Consigne d'un voyant | Écrite page par page, à partir de la même action validée | La même phrase partout, celle de la page du voyant (contrôle FORMAT3-CONSIGNE) |
| Situations affichées | Codes : le voyant orange fixe seulement. Perte de puissance et à-coups : un voyant moteur « fixe » ou qui clignote, sans sa couleur | Cinq pages en gagnent une, reprise telle quelle de la base : le voyant qui clignote sur les trois codes, le voyant moteur rouge sur les deux pannes |
| Arbre de décision | Une réponse pouvait donner le verdict d'un voyant sans le nommer | Elle le nomme, avec sa couleur ou son état (contrôle FORMAT3-ARBRE-VOYANT) |
| Situations sans voyant | Pas de dessin | Quinze dessins au trait, blancs, sans couleur de gravité, dessinés pour le site |
| Structure d'un dossier (`docs/08`) | Pas de champ `causes` | `causes` facultatif : le tableau des prix du dossier PureTech |
| Base voyants, température rouge | Cinq voitures citées | La Citroën C3 s'ajoute (p. 10) ; même niveau, même consigne |
| Fourchettes de prix | Celles du lot 1 | S'ajoutent la batterie, le chargeur, l'embrayage et la courroie de distribution à l'échéance ; le catalyseur, la vidange et l'additif du filtre à particules valent sur une page de plus |
| Registre des sources | 64 sources secondaires (lot 1) | 78 : onze pour ce lot (deux documents techniques, LuK pour l'embrayage et Elring pour le joint de culasse, et neuf relevés de prix), trois pour « voiture qui tremble ». S'ajoutent, en première main, quatre fiches de rappel officielles de 2025 (SR/00881/25, SR/00882/25, SR/00887/25 et SR/02936/25) |

**À valider de nouveau** : l'encadré des quinze pages et du niveau d'huile, la ligne « température rouge » de la base, et la page
« liquide de refroidissement », qui la reprend.

**Documents à mettre à jour après la validation** : `docs/08` (champ `causes` du dossier, `format3.liste`, `en_clair`, `dessin`),
`docs/11` partie 7 (page de tous les voyants, bande sombre, dessins au trait), `CLAUDE.md`. `CONTROLES.md` suit le code.

**Tests ajoutés** : chaque page réelle passe tous ses contrôles, puis un cas refusé par règle (`tests/outil-format3.test.ts`,
`tests/format3-types.test.ts`, `tests/format3-panne.test.ts`) ; un geste demandé par une action validée est reconnu, et la page le dit ;
trois pages gardées dans leur version au format 2 pour les tests de ce format (`tests/pages-format2/`).

## 10. Ce que le lot 3 ajoute (préparé le 30/12/2026, jamais validé)

Quatorze pages, et la page « introuvable » : le liquide de frein, l'huile moteur, les huiles 5W30, 5W40 et 10W40, le liquide de
refroidissement ; la loi montagne, la pression des pneus, l'usure des pneus, la contre-visite, le contrôle technique ; « à propos »,
les mentions légales et « réutiliser et citer ». Avec elles, toutes les pages du site sont dans le même style.

| Élément | Aujourd'hui | Avec le lot 3 |
|---|---|---|
| Page informative | Encadré sombre, fiche « Le texte en bref », tableau des notices ouvert | Page blanche : la réponse en deux phrases sous le titre, puis une à quatre situations avec leur dessin, la photo, le texte |
| Pages qui ne citent que des textes officiels | « … dans les notices » dans la signature et au-dessus des extraits | « … dans les textes officiels » (loi montagne, contre-visite, contrôle technique) |
| Le texte officiel | Une ligne « Où le lire » avec le titre du registre | Le nom du texte, avec un lien « Lire sur Légifrance » ou « Lire l'arrêté » (contrôle FORMAT3-LOI) |
| Montant fixé par un texte | Dans l'encadré, avec sa date | Une fois dans le texte, là où il est expliqué, toujours avec sa date (contrôle FORMAT3-PRIX) |
| Photo et illustration | L'une à côté de l'autre | La photo sous les situations ; l'illustration, qui montre autre chose, là où le texte en parle |
| Situations sans voyant | Pas de dessin | Vingt dessins au trait de plus : bocaux, bidons, notice, pneus, chaînes, panneau, procès-verbal, calendrier, sablier ; la jauge, dessinée au lot 2 et jamais utilisée, est retirée |
| Dépenses (`causes`, champ ajouté aux pages fluide, pneus et obligations) | Une phrase sur la nature de la dépense | Un tableau : ce que l'on paie, son prix s'il est relevé chez deux éditeurs, sinon « selon la voiture » |
| Section « Méthode » d'« à propos » | Dit que l'urgence est « écrite à côté du verdict » et que le coût est donné « en cinq tranches » | Ne parle plus que de ce que les pages affichent : la consigne, et le coût panne par panne |
| Page « introuvable » | « … ou le site n'est pas encore en ligne » | « L'adresse demandée n'existe pas, ou n'existe plus. » |
| Fourchettes de prix | Celles des lots 1 et 2 | S'ajoutent le liquide de frein, le contrôle technique, la contre-visite, les pneus, les pneus hiver et les chaussettes à neige |
| Registre des sources | 78 sources secondaires (lot 2) | 89 : dix relevés de prix et la carte des tarifs des centres de contrôle, publiée par la DGCCRF |

**À valider de nouveau** : l'encadré des onze pages de contenu et la charte (section « Méthode », signature des pages sans notice). Les
textes d'« à propos », des mentions légales et de « réutiliser » ne changent pas.

**Documents à mettre à jour après la validation** : `docs/08` (champ `causes` des pages fluide, pneus et obligations ; dessins), `docs/11`
partie 7 (page informative, pages du socle, page 404), `CLAUDE.md`. `CONTROLES.md` suit le code.

**Tests ajoutés** : `tests/format3-reponse.test.ts` et `tests/format3-socle.test.ts` ; deux pages gardées dans leur version au format 2
(`tests/pages-format2/`).
