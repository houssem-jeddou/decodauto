# Lot « Registre des traitements » : paquet de validation

Décision de Houssem du 01/12/2026, vers 17 h 13 : « Registre des traitements (Recommandé) ». Branche
`etape-12/registre-traitements`, partie de `main` (7c4d0c0). Rien ne change sur le site : un seul document de travail,
`travaux/etape-12/registre/registre-des-traitements.md`. Claude n'est pas juriste : le registre reprend les documents
du projet et marque « à vérifier » ce qu'ils ne prouvent pas.

## 1. Ce que contient le registre

- **Pourquoi il est dû** : la dispense de l'article 30, paragraphe 5 (moins de 250 personnes) ne vaut pas pour un
  traitement non occasionnel ; or les journaux de Cloudflare sont continus (paquet 7.2 ; demande n° 38, §3).
- **Responsable, représentant et délégué**, communs aux fiches (point a) :
  - le responsable est Houssem Jeddou ; ses coordonnées sont celles des mentions légales, données par renvoi et non recopiées ;
  - le représentant est un champ vide, « [à compléter à sa désignation] », sans aucune donnée de la personne pressentie ;
  - aucun délégué n'est désigné.
- **Quatre fiches**, chacune avec les points b) à g) de l'article 30, paragraphe 1, et la source de chaque fait :
  1. le service des pages et les journaux techniques de Cloudflare (en vigueur) ;
  2. les statistiques de fréquentation de Cloudflare, sans traceur (en vigueur) ;
  3. les messages et les appels des lecteurs : redirection OVHcloud, boîte Gmail, lecture depuis la Tunisie (en vigueur) ;
  4. la publicité AdSense avec consentement, **« temps 2, pas en vigueur »**. Le temps 1 en ligne (balise meta et `/ads.txt`) ne traite aucune donnée de lecteur.
- **Traitements examinés et non inscrits** : le temps 1 d'AdSense, le dépôt GitHub et les outils de travail de l'éditeur.
- **Tenue** : revue à chaque changement et à la revue annuelle de la politique ; tout traitement nouveau entre au registre avant sa mise en ligne.

## 2. Faits à vérifier (14), repris du registre

| # | Fait | Source à lire |
|---|---|---|
| V1 | Rôle de Cloudflare (sous-traitant) et contrat de sous-traitance de l'offre gratuite | DPA et conditions de Cloudflare |
| V2 | Cloudflare et Google toujours au Data Privacy Framework ; décision du 10/07/2023 en vigueur | dataprivacyframework.gov/list ; CNIL ou Commission européenne |
| V3 | Lieu de traitement des journaux et des statistiques de Cloudflare | Politique de confidentialité de Cloudflare ; « Data Localization » |
| V4 | Durée de conservation des journaux et des statistiques chez Cloudflare | Politique et documentation de Cloudflare ; sinon, demande écrite |
| V5 | Durée du cookie `cf_clearance` | Documentation « Cloudflare Cookies » |
| V6 | Mesures de sécurité de Cloudflare pour les journaux | Annexe de sécurité du DPA |
| V7 | Données personnelles dans les rapports de la Search Console et de Bing | Aide de la Search Console ; documentation de Bing |
| V8 | Base du transfert vers la Tunisie (messages et statistiques lus par l'éditeur) | Lignes directrices 05/2021 du CEPD ; avis d'un professionnel |
| V9 | Opérateur de la ligne téléphonique publiée | Contrat de la ligne (Houssem) |
| V10 | Rôle de Google avec une boîte Gmail gratuite ; Workspace nécessaire ? | Conditions et règles de confidentialité de Google ; conditions de Workspace |
| V11 | Contrat et lieu de traitement d'OVHcloud pour la redirection | Contrat de traitement des données d'OVHcloud ; lieu des serveurs de messagerie |
| V12 | Publicité : rôle de l'éditeur (Fashion ID) face au « responsable indépendant » de Google | Aide AdSense 9007347 ; « Controller-Controller Data Protection Terms » ; professionnel |
| V13 | Publicité : données collectées par Google, durée des cookies et du choix de consentement | Règles des éditeurs (10437794) ; réglages du message dans AdSense |
| V14 | Entité de Google qui contracte avec un éditeur établi en Tunisie | Conditions d'AdSense dans le compte |

## 3. Écarts avec la politique en ligne (5), aucun changement fait sur le site

| # | Écart |
|---|---|
| E1 | Aucun représentant nommé dans la politique : à ajouter à sa désignation, en même temps qu'au registre. |
| E2 | Les statistiques (avec les adresses IP les plus fréquentes) sont consultées depuis la Tunisie, ce que la politique ne dit que pour les messages. |
| E3 | La politique ne nomme pas l'opérateur de la ligne de l'éditeur pour les appels. |
| E4 | Le rôle de Cloudflare et de Google (sous-traitants ou non) n'est établi ni dans la politique ni dans le registre (V1, V10). |
| E5 | La base du transfert vers la Tunisie n'est pas dite ; seule l'absence de décision d'adéquation l'est (V8). |

Recommandation : corriger E1 à E3 et E5 dans une seule pull request de la politique, après les vérifications. Un texte publié change, il repasse donc par la validation de Houssem. E4 reste au registre.

## 4. Contrôles

Aucun fichier du site ni de contrôle n'est modifié. `npm run schemas`, `npm test`, `npm run build` et `npm run liens` : voir le §6, une fois la CI passée.

## 5. Revue indépendante (une seule)

(à compléter après la revue)

## 6. À valider par Houssem

| # | Point | Recommandation |
|---|---|---|
| V-A | Le registre, version 1, comme base à compléter des vérifications V1 à V14 | Valider |
| V-B | La correction de la politique (E1, E2, E3, E5) par un lot à part, après les vérifications | Oui |
