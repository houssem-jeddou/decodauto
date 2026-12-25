# Archives du journal : étape 12 au 24/12 (matin), décisions et revues des 23 et 24/12 (déplacées du journal le 25/12/2026, sans réécriture : script `travaux/journal/archiver_20.py`, vérifié par `travaux/journal/verifier.py`)

## Ligne de l'étape 12 de l'état des étapes, au 24/12/2026 (matin)
| 12 | Boucle mensuelle | **▶ Étape en cours depuis le 18/11 (7 h 21)**, après la porte 11. **24/12 (matin)** : essai « plus naturel » (demande n° 49, format 3) en ligne sur l'accueil, le voyant moteur et le niveau d'huile (PR #137) ; relevés Search Console le 07/01 et le 21/01/2027. En attente depuis le 03/12 : correction (règle 13) de la page loi montagne, lot E1 (représentant), campagne N1. Détail de la ligne au 03/12 (soir) : archive 04zh. **Lot 4b** : sans source admise (P0380, P1351), exception gardée | `travaux/etape-12/` (demandes n° 38 à 43 et 45 à 49, format 3, audits et lots, registre, étude du lot 2, suivi Search Console, AdSense, représentant) ; `src/lib/adsense.ts`, `src/lib/partage.ts`, `src/lib/images-fichiers.ts`, `src/lib/photos.ts`, `src/lib/format3.ts`, `data/photos.json` |

## Ligne de l'étape 12 de la prévision, au 24/12/2026 (matin)
| 12. Boucle mensuelle | ensuite | ▶ en cours depuis le 18/11 ; jalons jusqu'au 03/12 : archives 04ze, 04zg et 04zh ; 24/12 : essai du format 3 en ligne ; relevés le 07/01 et le 21/01/2027, puis décision : étendre, garder ou retirer. Échéances passées, à reprendre : correction loi montagne et sa vérification de mi-décembre (contrôle du lundi rouge depuis le 15/12 : montant « aucune amende » à revérifier), lot E1, réponse à l'appel AdSense (vers le 09/12), relevé J+30 (chiffres pris le 23/12 ; choix sur le lot 2, les title et les H1 à faire), images en fichiers (≈ 21/12) | fichier d'origine de la photo ; décisions de Houssem ; chiffres de la Search Console ; navigateur de Claude (OVH, GitHub) |

## Séances de validation, au 24/12/2026 (matin)
Séances 17 à 23 (du 20/11 au 03/12, toutes faites) : archives 04ze et 04zh. Séance 24 (24/12, faite) : essai du format 3 validé et mis en ligne. Séance 25 (à venir) : correction de la page loi montagne (encadré) ; lot E1 (politique, registre 1.3) ; fusions.

## Historique des décisions (23/12 et 24/12, 8 h 10 : essai du format 3)
- **24/12, 8 h 10** — Houssem, à la question « Publier les trois pages de l'essai sur decodauto ? », mot pour mot : « Oui, publier les trois pages » (suite annoncée sur la carte : « Tu valides le dossier (consignes, prix, textes) : je fusionne et elles passent en ligne. Le voyant moteur garde son dessin jusqu'à ce que tu m'envoies la photo. »).
  Fait : 17 empreintes copiées (paquet, §12), pages datées du 24/12, contrôles verts, PR #137 fusionnée à 8 h 42 (6692ff8) ; en ligne à 9 h 09, travaux « Production en ligne » et IndexNow verts (3 adresses envoyées) ; vérifié à 9 h 13 : 41 pages servies identiques à la construction, sans noindex.
- **23/12, 15 h 49** — Houssem, à la question « Lancer l'essai du nouveau dessin sur trois pages du site ? », mot pour mot : « Essai sur 3 pages, avec la photo ». Vers 17 h 47, il ouvre l'accès à commons.wikimedia.org et upload.wikimedia.org, pour cette seule photo.
  Fait : lot du format 3 construit et présenté (paquet, captures, aperçu), Citroën C3 ajoutée aux trois lignes `moteur-*` de la base, relevé Search Console du 23/12. Fichier d'origine de la photo refusé par Wikimedia (429) : demandé à Houssem.
- **23/12, vers 11 h** — Houssem, demande : le site « donne l'impression qu'il a été généré par l'IA » ; il le veut très utile, naturel, simple à comprendre et parmi les premiers dans Google. Réponse : diagnostic, maquettes et demande n° 49.

## Revues indépendantes (23 et 24/12)
- Aucune revue pour le journal du 24/12 (consigne des lots).
- **Demande n° 49 et ses maquettes** (23/12) : une revue, 14 constats, traités.
- **Lot du format 3** (PR #137, 23/12) : une revue ; « à corriger », 25 constats dont 3 bloquants : « Une autre voiture » ne disait rien du voyant rouge, un cas non décrit demandait moins que la base, la génération de la notice manquait. Tous traités ; un point écarté (le nombre de kilomètres de l'AdBlue). Non relues : ces corrections, puis les empreintes et les dates du 24/12 (paquet, §10).

## Point ouvert clos par la correction de la page loi montagne (25/12 ; sous « Coût probable, points à suivre »)
  - loi montagne : aucune amende nationale pour le seul défaut d'équipement (D314-8 ; réponse ministérielle du 12/02/2026 ; aucun décret de sanction : revérifié le 12/11 et le 25/11, presse du 28/10 et du 12/11/2026) ; mais D314-8, VI (lu sur Légifrance le 03/12) réserve les interdictions et restrictions du préfet ou du maire, sanctionnées (arrêtés municipaux de Gérardmer et des Belleville rapportés par la presse) : la phrase « Aucune amende… » est trop absolue, correction règle 13 en préparation (brief du 03/12) ; prochaine vérification mi-décembre ;

## Demande de changement n° 48 (acceptée et appliquée le 01/12)
- **N° 48** (IndexNow direct : clé publique `config/indexnow.json`, job d'envoi des adresses nouvelles ou modifiées après le job « production », en mode indexable seulement, sans jamais faire échouer la CI) : proposée le 01/12 (`travaux/etape-12/demande-changement-48.md`, PR #129) ; **acceptée par Houssem le 01/12 à 18 h 58** : « J'accepte (Recommandé) » (D1, D2, D4, D6), « Oui, après vérification (Recommandé) » (D3, Crawler Hints), « Oui, les envoyer (Recommandé) » (D5, adresses en 301) ; appliquée par la PR #129 (`docs/03` v23), fusionnée le 01/12 à 22 h 07 (bb55216) ; premier envoi manuel le 01/12 (41 adresses, 202).
