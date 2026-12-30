# Tarif 2027 du dépannage sur autoroute (jamais validé, à valider par Houssem)

Préparé par Claude le 30/12/2026, étape 12, branche `etape-12/tarif-depannage-2027`, partie de la version en ligne (`8147a54`). Correction d'un
chiffre qui devient faux le 1er janvier 2027 sur 32 pages (docs/03, règle 13 : une demande de fusion à part, revalidée par Houssem). Elle ne
dépend d'aucun lot du nouveau style.

## 1. Ce qui change

| | En ligne aujourd'hui | À partir du 1er janvier 2027 |
|---|---|---|
| Le montant | « forfait réglementé de 151 € à 280,08 € TTC selon l'heure et le poids, fournitures en plus » | « forfait réglementé de **155,61 € à 288,62 €** TTC selon l'heure et le poids, fournitures en plus » |
| La date affichée | « en vigueur depuis le 01/01/2026 », ou « Tarif 2026. » sur les trois pages du nouveau style | « en vigueur depuis le 01/01/2027 », ou « Tarif 2027. » |
| Le texte officiel cité | Arrêté du 8 décembre 2025 | Arrêté du 23 décembre 2026 |

Rien d'autre ne change : ni la consigne (« allumez les feux de détresse et enfilez votre gilet… »), ni un verdict, ni un titre, ni une adresse.

## 2. D'où viennent les chiffres

**Le texte** : arrêté du 23 décembre 2026 modifiant l'arrêté du 12 juillet 2016 relatif au tarif de dépannage des véhicules légers sur autoroutes et
routes express, NOR ECOC2631807A, Journal officiel n° 302 du 27 décembre 2026, en vigueur le 1er janvier 2027 :
[version officielle sur Légifrance](https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000055347817).

| Cas | 2026 | 2027 |
|---|---|---|
| Dépannage sur place, ou remorquage d'une voiture de 1,8 t au plus | 151,00 € | **155,61 €** |
| Remorquage de plus de 1,8 t et moins de 3,5 t | 186,72 € | 192,41 € |
| Le premier, majoré de 50 % (de 18 h à 8 h, samedi, dimanche, jour férié) | 226,50 € | 233,42 € |
| Le second, majoré de 50 % | 280,08 € | **288,62 €** |

Les deux forfaits, 155,61 € et 192,41 €, sont dans l'annexe de l'arrêté. Les deux montants majorés sont le calcul habituel : 192,41 € plus 50 % font
288,615 €, arrondis à 288,62 €. La page de la fédération des garagistes et la presse donnent les mêmes.

**Ce que j'ai lu, et ce que je n'ai pas pu lire.** Légifrance ne s'ouvre pas depuis mon poste. J'ai lu une
[copie du texte du Journal officiel](https://kohenavocats.com/journal-officiel/textes/arrete-du-23-decembre-2026-modifiant-l-arrete-du-12-juillet-2016-relatif-au-tarif-de-depannage-des-vehicules/),
la [page de la fédération FNA](https://fna.fr/depannage-autoroutier-revalorisation-de-305-des-tarifs-en-2027/) et un
[article de presse](https://lautomobiliste.fr/27/12/2026/depannage-autoroute-tarifs-2027-remorquage/) : les trois donnent les mêmes forfaits. **La version officielle reste à
regarder** : c'est la seule chose que Houssem doit faire, en ouvrant le lien ci-dessus et en comparant 155,61 € et 192,41 €. Sa lecture devient la date de vérification.

**Service-Public** (fiche F11056), aussi citée, donnait encore les tarifs 2026 le 30/12. L'an dernier, elle a été mise à jour le 1er janvier. Je la relis avant de
publier, et la date écrite dans « Sources » suit ce qu'elle dit ce jour-là.

## 3. Les pages

Les 32 pages qui affichent le tarif, dans [`pages.txt`](pages.txt). La page loi montagne ne l'affiche pas. Leur date « Mis à jour le » devient celle de la mise en ligne, parce
qu'un chiffre et une source changent (docs/03, règle 14 b), comme pour la demande n° 39.

Le dossier PureTech tient un historique : il gagne une ligne, à valider aussi : « Tarif 2027 du dépannage sur autoroute, fixé par l'arrêté du 23 décembre 2026. »

## 4. Quand

Le tarif s'applique le 1er janvier 2027 : la page ne doit pas l'annoncer avant. Après le « oui » de Houssem, je pose son empreinte, je date les pages du jour
(`dater-les-pages.py`), j'attends que les contrôles soient verts, je publie **le 1er janvier au matin**, puis je vérifie les 32 pages en ligne.

Les trois lots du nouveau style reprendront ce tarif avant leur propre mise en ligne.

## 5. Contrôles

@@CONTROLES@@

## 6. Revue indépendante

@@REVUE@@

## 7. Validation

| Quoi | Empreinte à valider |
|---|---|
| Montant « depannage-autoroute » : texte, date d'entrée en vigueur, sources et consigne | `0bf899f5a8ca799f9a1b524b57e4f5902bc2bee0bf323d71071b31be600c7148` |
