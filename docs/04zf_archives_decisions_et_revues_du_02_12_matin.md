# Archives du journal : décisions et revues du 02/12 (matin), points reportés clos (déplacés du journal le 02/12/2026 au soir, sans réécriture : script `travaux/journal/archiver_17.py`, vérifié par `travaux/journal/verifier.py`)

## Historique des décisions (02/12, de 10 h 41 à 11 h 10 : AdSense, Cloudflare, appel, promotion, journal #134)
- **02/12, vers 11 h 10** — Houssem, mot pour mot : journal du 02/12 (matin), « Oui, à CI verte + copie (Recommandé) » (fusion à CI verte, puis copie dans le projet Claude par le chat de pilotage).
  Fait : PR #134 fusionnée à 11 h 44 (dd04e01) ; `docs/04` et l'archive 04ze copiés dans le projet Claude par le chat de pilotage de 16 h 44 à 16 h 45 depuis dd04e01 (SHA-1 Git conformes).
- **02/12, vers 11 h 10** — Houssem, mot pour mot, sur l'envoi de l'appel : « Fais toi l'envoi » ; puis, le champ 8 dépassant la limite de 1 000 caractères du formulaire (1 130), sur une version raccourcie à 932 caractères de même sens : « Oui, envoie (Recommandé) ».
  Fait : appel envoyé par le chat de pilotage le 02/12 à 11 h 13 (champs vérifiés à l'écran, case finale cochée sur l'instruction de Houssem) ; confirmation « Votre e-mail a bien été envoyé » ; réponse annoncée sous 72 heures ouvrées, au moins une semaine.
- **02/12, 11 h 08** — Houssem, mot pour mot : phrase sur l'assistant de navigation dans l'appel, « La retirer » (contre la recommandation de Claude, qui était de la garder) ; texte de l'appel, « Je valide et l'envoie moi-même (Recommandé) ».
  Fait : texte validé ; envoi : décision de Houssem vers 11 h 10 ; texte hors du dépôt (il contient une adresse e-mail personnelle).
- **02/12, vers 10 h 52** — Houssem, mot pour mot : promotion du site depuis sa mise en ligne, « Nulle part ».
- **02/12, vers 10 h 47** — Houssem, mot pour mot : compte d'éditeur avant decodauto, « Rien d'autre » ; suite, « Préparer un appel (Recommandé) ».
  Fait : appel rédigé par le chat de pilotage, une revue indépendante (« Revues »).
- **02/12, vers 10 h 41** — Houssem, mot pour mot : AdSense, « Lis-le dans mon Gmail (Recommandé) » (lecture seule du message de Google) ; Cloudflare, « C'est fait, je suis connecté (Recommandé) ».
  Fait : compte d'éditeur désactivé par Google le 02/12 à 6 h 06 (décision ouverte « Compte AdSense ») ; Crawler Hints désactivé à 10 h 41, état relu à 10 h 42 (D3, après la vérification de Bing de 10 h 33) ; écart à la règle V17 (point ouvert « Registre des traitements »).

## Revues indépendantes (étude du lot 2, appel AdSense, 02/12)
- **Étude du lot 2** (PR #133, 02/12) : une revue ; « à corriger », 0 bloquant, 8 importants, 9 mineurs, tous intégrés. Non relus : classement, seuils, effort, annexe, A9, A10.
- **Appel AdSense** (texte hors du dépôt, 02/12) : une revue ; « à corriger », 1 bloquant, 5 importants, 6 mineurs, intégrés ; écarté : relever les réseaux des adresses IP (règle V17). Non relu : le texte final.

## « Reporté après la mise en ligne » : deux points clos par la protection de `main` (posée le 16/11, constatée par l'API)
- **GitHub Pro et branche `main` protégée** (pull request obligatoire, contrôles exigés, aucun contournement). Payant, sans équivalent gratuit sur un dépôt privé (ni branches protégées, ni rulesets). Risque : un commit poussé directement sur `main` peut être déployé sans la validation de Houssem. D'ici là : règle « toute modification passe par une pull request » et garde-fou de la CI (étape 7), qui couvre l'accident, pas un compte compromis, et que peut retirer qui pousse sur `main`. Depuis le 15/11 (dépôt public), la protection est gratuite : acceptée avec la demande n° 29 le 15/11 (22 h 57), à poser aux réglages du §3.
- **Compte GitHub séparé pour Claude** (les permissions de l'application ont été mises à jour par Houssem le 13/11) : écarté le 23/10 parce que la protection de `main` suffisait ; rouvert tant que `main` n'est pas protégée.

## Idées reportées closes (frais kilométriques décidés ; `lastmod` fait au livrable 7.5a ; `fetch-depth` sans objet)
- Frais kilométriques : hors périmètre, décision de Houssem du 01/12/2026 (10 h 46, « Rester hors périmètre ») ; `docs/02` aligné.
- Étape 7 : `fetch-depth: 0` dans la CI si `date_modification` est tirée de l'historique Git.
- Étape 8 : `lastmod` dans `sitemap.xml`, tiré de `date_modification` des pages éditoriales (revue du lot 7.1).
