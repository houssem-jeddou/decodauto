# Tarif 2027 du dépannage sur autoroute (jamais validé, à valider par Houssem)

Préparé par Claude le 30/12/2026, étape 12, branche `etape-12/tarif-depannage-2027`, partie de la version en ligne (`8147a54`). Correction d'un
chiffre qui devient faux le 1er janvier 2027 sur 32 pages (docs/03, règle 13 : une demande de fusion à part, revalidée par Houssem). Elle ne
dépend d'aucun lot du nouveau style.

**À faire par Houssem** : ouvrir [l'arrêté sur Légifrance](https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000055347817) et vérifier deux nombres, « Forfait » : 155,61 € et
« Forfait majoré » : 192,41 €. Puis répondre à la carte.

## 1. Ce qui change

| | En ligne aujourd'hui | À partir du 1er janvier 2027 |
|---|---|---|
| Le montant | « forfait réglementé de 151 € à 280,08 € TTC selon l'heure et le poids, fournitures en plus » | « forfait réglementé de **155,61 € à 288,62 €** TTC selon **le jour,** l'heure et le poids, fournitures en plus » |
| La date du tarif | « en vigueur depuis le 01/01/2026 » sur 30 pages, « Tarif 2026. » sur deux (voyant moteur, niveau d'huile) | « en vigueur depuis le 01/01/2027 », ou « Tarif 2027. » |
| La date de vérification | « vérifié le 28/10/2026 » | Le jour où Houssem aura lu l'arrêté |
| Le texte officiel cité dans « Sources » | Arrêté du 8 décembre 2025 | Arrêté du 23 décembre 2026 |

« Le jour » manquait : le tarif monte aussi toute la journée le samedi, le dimanche et les jours fériés. Le 1er janvier 2027 est un vendredi férié : les trois premiers jours
sont au tarif le plus haut.

La consigne (« allumez les feux de détresse et enfilez votre gilet… »), les verdicts, les titres et les adresses ne changent pas.

## 2. D'où viennent les chiffres

**Le texte** : arrêté du 23 décembre 2026 modifiant l'arrêté du 12 juillet 2016 relatif au tarif de dépannage des véhicules légers sur autoroutes et
routes express, NOR ECOC2631807A, Journal officiel n° 302 du 27 décembre 2026, en vigueur le 1er janvier 2027. Il fixe deux forfaits. Le décret n° 89-477
ajoute 50 % pour un appel passé entre 18 h et 8 h, le samedi, le dimanche ou un jour férié.

| Cas | 2026 | 2027 | D'où vient le chiffre de 2027 |
|---|---|---|---|
| Dépannage sur place, ou remorquage d'une voiture de 1,8 t au plus (PTAC, sur la carte grise) | 151,00 € | **155,61 €** | Arrêté, « Forfait » |
| Remorquage au-delà de 1,8 t et sous 3,5 t | 186,72 € | 192,41 € | Arrêté, « Forfait majoré » |
| Le premier, plus 50 % | 226,50 € | 233,42 € | Calcul |
| Le second, plus 50 % | 280,08 € | **288,62 €** | Calcul : 192,41 € × 1,5 = 288,615 € |

**288,62 € n'est donc pas écrit dans l'arrêté** : c'est un calcul, arrondi au centime du dessus. Deux articles de presse donnent le même
([L'Automobiliste](https://lautomobiliste.fr/27/12/2026/depannage-autoroute-tarifs-2027-remorquage/),
[Var Actu](https://www.varactu.fr/panne-sur-lautoroute-voici-combien-vous-devrez-payer-a-partir-du-1er-janvier-2027/)). Service-Public pourrait écrire 288,61 € en arrondissant dans l'autre
sens. Dans ce cas, je reprends son chiffre (option `--arrondi-bas` du script) : la validation couvre les deux (§7).

**Ce que j'ai lu, et ce que je n'ai pas pu lire.** Légifrance ne s'ouvre pas depuis mon poste. J'ai lu une
[copie du texte du Journal officiel](https://kohenavocats.com/journal-officiel/textes/arrete-du-23-decembre-2026-modifiant-l-arrete-du-12-juillet-2016-relatif-au-tarif-de-depannage-des-vehicules/)
et la [page de la fédération FNA](https://fna.fr/depannage-autoroutier-revalorisation-de-305-des-tarifs-en-2027/) : elles donnent les deux mêmes forfaits. La règle du site veut que le texte
officiel lui-même soit lu, d'où la lecture demandée à Houssem.

**Service-Public** (fiche F11056), aussi citée, donnait encore les tarifs 2026 le 30/12. L'an dernier, elle a été mise à jour le 1er janvier.

## 3. Les pages

Les 32 pages qui affichent le tarif, dans [`pages.txt`](pages.txt). La page loi montagne et l'accueil ne l'affichent pas. Leur date « Mis à jour le » devient le 01/01/2027, parce
qu'un chiffre et une source changent (docs/03, règle 14 b), comme pour la demande n° 39.

Le dossier PureTech tient un historique : il gagne une ligne : « Tarif 2027 du dépannage sur autoroute, fixé par l'arrêté du 23 décembre 2026. »

## 4. Quand

Le tarif s'applique le 1er janvier 2027 : les pages ne l'annoncent pas avant.

1. Dès la réponse de Houssem : le script [`mettre-en-ligne.py`](mettre-en-ligne.py) écrit la date de sa lecture, pose l'empreinte validée et date les pages du 01/01/2027. Les contrôles
   automatiques admettent une date d'un jour en avance : ils peuvent donc être verts le 31 décembre.
2. Le 1er janvier, juste après minuit : je relis la fiche de Service-Public, je publie, puis je vérifie les 32 pages en ligne. Il faut une demi-heure entre la fusion et la mise en ligne.
3. La fiche n'est pas encore à jour ? Je publie quand même : l'arrêté suffit. Sa date dans « Sources » suivra à la mise en ligne suivante.
4. La réponse arrive plus tard ? Je relance le script avec le nouveau jour. D'ici là, les pages donnent un tarif trop bas de 8,54 € au plus.

Les trois lots du nouveau style reprendront ce tarif avant leur propre mise en ligne.

## 5. Contrôles

Passés dans la nuit du 30 au 31/12/2026, dans une copie jetable où la validation est simulée et l'horloge avancée au moment prévu pour la mise en ligne
(31 décembre, 23 h 30 UTC, soit 0 h 30 le 1er janvier en France) :

- construction du site et contrôle des pages : 0 erreur, 5 alertes déjà connues, sans rapport avec ce tarif ;
- liens : 5 166 liens internes, 0 problème ;
- tests : 1 043 sur 1 043 ;
- indexation durable : 0 erreur, les 41 pages publiées gardent leur adresse et leur titre ;
- le tarif 2027 est sur 32 pages, celui de 2026 n'est plus nulle part.

Sans la validation, le contrôle refuse la mise en ligne : 33 erreurs attendues, le montant et les 32 pages qui l'affichent. La demande de fusion reste donc rouge jusqu'à la
réponse de Houssem.

## 6. Revue indépendante

Faite le 30/12/2026 sur la première version (`abc1029`), par un relecteur qui n'avait pas participé à la rédaction. Verdict : « à corriger, rien de bloquant », 8 constats,
dont 2 importants. **Les chiffres, l'arrêté, la liste des 32 pages et l'affichage sont justes, et aucun endroit n'est oublié.** Les corrections portent sur ce dossier et sur la marche à
suivre. Le rapport entier est dans le dossier du projet (`refonte-naturelle/tarif-2027/revue-independante-tarif-2027.md`).

| Constat | Ce qui a changé |
|---|---|
| Important : ce dossier disait que la fédération FNA confirme les montants majorés. Elle ne donne que les forfaits | §2 : chaque chiffre a son origine, et 288,62 € est dit calculé. L'arrondi possible de Service-Public est prévu |
| Important : des dates de lecture étaient écrites d'avance, sans étape pour les remplacer | Le script exige la date de la lecture par Houssem, et l'écrit aux deux endroits |
| Le script relancé doublait la ligne de l'historique PureTech | Corrigé et essayé trois fois de suite |
| L'ordre des étapes ne pouvait pas se dérouler comme écrit | §4, réécrit |
| « Tarif 2026. » est sur deux pages, pas trois ; la date de vérification change aussi | §1 |
| « Majoré » prêtait à confusion devant Légifrance ; le poids est le PTAC | §2 |
| « Selon l'heure et le poids » oubliait le jour | Texte du montant corrigé, à valider |

**Ce qui n'est pas relu** : ce qui a été réécrit ensuite, c'est-à-dire ce dossier, le script et les mots « le jour ».

**Idée du relecteur, pour plus tard** : cet arrêté paraît chaque année dans la dernière semaine de décembre. Le lire tous les ans à cette date, au lieu d'attendre l'alerte des 90 jours.

## 7. Validation

Une seule réponse de Houssem vaut pour le montant et pour la ligne de l'historique PureTech.

| Quoi | Empreinte |
|---|---|
| Montant « depannage-autoroute » : texte, date d'entrée en vigueur, sources et consigne | `ea946dc7bfb868d7f1d84412fb682c6b384c03a6a474efae0367914a533db1cd` |
| Le même, si Service-Public écrit 288,61 € | `190608e6a7af8cfa2dc00a0e78c78747fa6ae56cfa8708424991e7a3c31c0607` |
