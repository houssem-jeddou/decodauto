# Demande n° 50, lot 2 : page « contrôle technique : quand le faire »

**Validé par Houssem le 30/12/2026 à 12 h 11** (carte : « Oui, valider et publier ») : l'encadré, le montant de l'amende et la mise en ligne du lot. Préparé le 30/12/2026.

Page : `src/content/pneus/controle-technique-voiture-neuve.md`. Adresse : `/controle-technique-voiture-neuve/`.

## Encadré validé, mot pour mot

- **Title** : « Contrôle technique voiture neuve : à 4 ans, puis tous les 2 ans »
- **H1** : « Contrôle technique d'une voiture neuve : quand passer le premier, puis tous les combien ? »
- **Question** : « Quand passer le contrôle technique, et puis-je rouler si la date est dépassée ? »
- **Réponse directe** : « Le premier contrôle se passe dans les six mois qui précèdent les quatre ans de la voiture, comptés depuis sa première mise en circulation. Il se refait ensuite tous les deux ans. »

| Situation | Verdict et urgence | Action | Source et extrait |
|---|---|---|---|
| La date limite est dépassée | Non, ne poursuivez pas votre trajet. À faire tout de suite | « Ne roulez plus avec la voiture avant un nouveau contrôle. Prenez rendez-vous dans un centre et demandez-lui comment l'y amener : aucun texte relu ne prévoit d'exception pour ce trajet. » | [R323-1](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000053003281) : « Tout propriétaire d'un véhicule mentionné au présent chapitre n'est autorisé à le mettre ou le maintenir en circulation qu'après un contrôle technique […] » |
| La date limite approche | Oui, vous pouvez rouler. À prévoir dans les semaines qui viennent | « Vous pouvez rouler jusqu'à cette date. Prenez rendez-vous sans attendre de courrier : personne ne vous convoque. » | [R323-22, I, 1°](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000034075672) : « D'un contrôle technique dans les six mois précédant l'expiration d'un délai de quatre ans à compter de la date de leur première mise en circulation » |
| La voiture a moins de trois ans et demi, ou la date limite de son contrôle est encore loin | Oui, vous pouvez rouler. Aucune action nécessaire | « Vous pouvez rouler, sauf si un voyant ou un défaut de la voiture demande de s'arrêter. » | R323-22, I, 2° : « Postérieurement à ce contrôle, d'un contrôle technique périodique, renouvelé tous les deux ans » |

**Coût probable** : « Entretien ou équipement courant » (pièce nouvelle : contrôle technique). Aucun prix donné.

**Montant validé** : « Sans contrôle technique valable, vous risquez une amende, en général forfaitaire, de 135 € » (R323-1, 4e classe ; [R49](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000041765693) ; [F2878](https://www.service-public.gouv.fr/particuliers/vosdroits/F2878)). À revérifier tous les 90 jours.

## 1. Sources et façon dont elles ont été lues

Légifrance affichait une vérification anti-robot le 30/12/2026 : elle n'a pas été contournée. Rien n'a donc été relu à l'écran ce jour-là.

| Source | Lecture |
|---|---|
| Code de la route, R323-22 | Extraits lus dans une copie datée du 12/12/2026 |
| Code de la route, R323-1 | Relu à l'écran le 17/11/2026 (relevé de l'étape 11, §15) |
| Code de procédure pénale, R49 | Lu le 24/12/2026 (correction de la page loi montagne) |
| Service-Public F2878, F2880, F16540 | Copies datées des 29 et 30/12/2026 |

## 2. Ce que le lot modifie

- Page nouvelle, illustration `controle-technique-dates`, images de partage et de l'Article.
- Page contre-visite : la phrase « aucun texte relu ne fixe ce montant » devient « 135 € (article R49) », avec un lien. Encadré inchangé.
- `data/couts.json` : pièce « Contrôle technique » (tranche entretien) et montant `amende-controle-technique`, validés.
- Registre : R323-22 et trois fiches Service-Public. Plan : une page, deux paires de liens. `docs/05` : trois mots-clés. `docs/02` et `docs/09`.

## 3. Point connu

Le modèle « contrôle technique » exige les défaillances et la contre-visite dans « Le texte en bref » : elles y sont en version courte.

## 4. Contrôles

- Tests : 1 043 sur 1 043. Schémas : 0 erreur. Liens : 0 problème. Construction : deux erreurs attendues, les validations de Houssem.
- Téléphone 375 × 667 : première situation complète dans le premier écran (bas à 661 px) ; illustration à 1 684 px, soit 2,5 écrans. Aucun débordement à 320, 375 et 1 366 px.
- Non faits : Lighthouse, recette de l'étape 9 (avant la fusion). Non testé : vrai téléphone.

## 5. Revue indépendante (une seule, le 30/12/2026 : « à corriger », 1 bloquant, 4 importants, 5 mineurs)

- **Bloquant, corrigé** : après une contre-visite favorable, les deux ans se comptent depuis le premier contrôle, pas depuis la contre-visite
  (F2878). La page donnait une date trop tardive.
- **Importants, corrigés** : voiture mise en circulation le 1er du mois ; taxis, VTC, ambulances et auto-écoles exclus ; délai des
  camionnettes ; vente avec une contre-visite à faire.
- **Mineurs, corrigés** : 2022 ajouté, dates dans « Le texte en bref », vignette du pare-brise, capture manquante, réserve de formulation.
- **Écarté** : rien.
- **Non relu** : tout ce qui a été réécrit après la revue, dont la situation de la ligne 3.
