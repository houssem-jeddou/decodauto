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
