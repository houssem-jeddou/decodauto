# Registre des activités de traitement de decodauto.com (RGPD, article 30, paragraphe 1)

**Version 1 du 01/12/2026, brouillon : non validé par Houssem.** Préparé par Claude sur la décision de Houssem du
01/12/2026 (vers 17 h 13) : « Registre des traitements (Recommandé) ». Claude n'est pas juriste : ce registre reprend ce
que disent les documents du projet, et marque **« à vérifier »** tout ce qu'ils ne prouvent pas, avec la source à lire.
Les points à vérifier sont repris à part à la fin (§ « Faits à vérifier »).

## Pourquoi ce registre est dû

- L'article 30, paragraphe 5, dispense de registre une entreprise ou une organisation de moins de 250 employés, sauf si
  le traitement est susceptible de comporter un risque pour les droits et libertés des personnes, s'il **n'est pas
  occasionnel**, ou s'il porte sur des catégories particulières de données (article 9, paragraphe 1) ou sur des données
  relatives aux condamnations pénales et aux infractions (article 10).
- Les journaux techniques de Cloudflare traitent chaque demande de page, tous les jours : ils sont continus (paquet 7.2,
  décision 7). La demande n° 38 (§3) en tire que l'exception « occasionnel » est « déjà fragile ». **Lecture retenue par
  Houssem le 01/12/2026 (vers 17 h 13), qui lance ce registre : le traitement n'est pas occasionnel, la dispense ne vaut
  pas, le registre est déjà dû.** C'est la lecture prudente ; le mot « occasionnel » n'est défini que par les lignes
  directrices 3/2018 du CEPD (traitement qui n'est pas régulier et sort du cours normal de l'activité).
- **Écart à trancher (V15)** : le même mot « occasionnel » fonde l'exception de l'article 27, paragraphe 2, a, que
  Houssem a retenue le 11/11/2026 pour ne pas désigner de représentant, et reconfirmée le 18/11 (option T1-a de la
  demande n° 38, §6 ; Journal, « Reporté après la mise en ligne »). Si le traitement n'est pas occasionnel pour
  l'article 30, l'exception de l'article 27 tombe aussi dès aujourd'hui, et pas seulement au temps 2 de la publicité.
- Le registre est tenu par écrit et mis à la disposition de l'autorité de contrôle qui le demande (article 30,
  paragraphes 3 et 4). D'après Houssem (01/12/2026, vers 17 h 13), il sera aussi remis au futur représentant dans
  l'Union, dont le mandat est en préparation (option R1 de la demande n° 38, §6 ; le journal note encore ce choix
  comme ouvert jusqu'au relevé de J+30). Le représentant tient lui aussi le registre (article 30, paragraphe 1,
  première phrase).

## Sources de ce registre

| Abréviation | Document |
|---|---|
| Politique | Politique de confidentialité en ligne : section « Confidentialité » de `src/content/socle/mentions-legales.md`, sur https://decodauto.com/mentions-legales/#confidentialite (texte validé par Houssem le 09/11/2026, livrable 7.2) |
| Paquet 7.2 | `travaux/etape-7/paquet-7.2-confidentialite.md` (faits et sources de la politique, neuf décisions de Houssem du 09/11/2026) |
| Demande 38 | `travaux/etape-12/demande-changement-38.md` (publicité AdSense en deux temps, acceptée le 18/11/2026) |
| Mentions légales | Bloc « Mentions légales » de la même page, généré depuis `src/lib/editeur.ts` (éditeur, adresse, téléphone, hébergeur) |
| Journal | `docs/04_journal_avancement.md` et ses archives |

## Responsable du traitement, représentant, délégué (commun à toutes les fiches, point a)

| Rôle | Qui | Coordonnées |
|---|---|---|
| Responsable du traitement | Houssem Jeddou, éditeur du site (Politique, « Qui est responsable »), entrepreneur individuel établi en Tunisie (Mentions légales, `src/lib/editeur.ts`) | Celles du bloc « Mentions légales » (adresse, téléphone : `src/lib/editeur.ts`, publiées sur le site) ; courriel `erreur@decodauto.com` (`ADRESSE_SIGNALEMENT`, `src/lib/site.ts`). Elles ne sont pas recopiées ici pour ne pas avoir deux sources ; l'exemplaire remis à la CNIL ou au représentant les reprend depuis `src/lib/editeur.ts`. |
| Représentant dans l'Union (article 27) | [à compléter à sa désignation] | [à compléter à sa désignation] |
| Délégué à la protection des données | Aucun n'est désigné (Paquet 7.2, §4). | – |
| Responsable conjoint | Aucun aujourd'hui. Au temps 2 de la publicité, voir la fiche 4. | – |

---

## Fiche 1. Service des pages et journaux techniques de Cloudflare

**En vigueur** depuis que Cloudflare sert le domaine : au moins depuis le 04/11/2026, quand le site n'affichait qu'une page d'attente (Paquet 7.2, §1), et pour les pages du site depuis le premier lot (12/11/2026).

| Point de l'article 30 | Contenu | Source |
|---|---|---|
| b) Finalités | Envoyer au lecteur la page qu'il demande ; protéger le site contre les attaques. Base légale : intérêt légitime de l'éditeur à faire fonctionner et à protéger son site. | Politique, « Quand votre navigateur demande une page » |
| c) Personnes concernées | Toute personne dont le navigateur, ou un programme, demande une page du site. | Politique |
| c) Catégories de données | Adresse IP ; informations techniques de la demande : page demandée, date et heure, navigateur. En cas de vérification de sécurité de Cloudflare, un cookie qui en garde le résultat (`cf_clearance` d'après la documentation de Cloudflare). Aucune donnée sensible, aucun compte, aucun formulaire. | Politique, « Cookies » ; Paquet 7.2, §4 |
| d) Destinataires | Cloudflare, Inc., hébergeur du site (101 Townsend St., San Francisco, États-Unis : Mentions légales). Son rôle, sous-traitant au sens de l'article 28 avec un contrat de sous-traitance qui couvre l'offre gratuite, n'est **pas établi** : **à vérifier** (V1). | Politique ; Paquet 7.2, décision 7 |
| e) Transferts hors de l'Union | Vers les États-Unis (Cloudflare, Inc.). Garantie : inscription de Cloudflare au Data Privacy Framework, décision d'adéquation de la Commission européenne du 10/07/2023 (liste officielle lue le 04/11/2026 ; pourvoi en cours contre la décision). **À revérifier** à chaque revue (V2). Les centres de données qui servent la page peuvent être ailleurs : localisation des traitements **à vérifier** (V3). | Politique, « Hors de l'Union européenne » ; Paquet 7.2, §4 |
| f) Délais d'effacement | Ceux de Cloudflare, qui les décrit comme « une durée limitée » (« for a limited period of time », FAQ RGPD de Cloudflare). Aucun chiffre trouvé : **à vérifier** (V4). Cookie de vérification de sécurité : durée **à vérifier** (V5). | Politique, « Durée » ; Paquet 7.2, §4 |
| g) Mesures de sécurité | Site entièrement statique : aucune base de données, aucun compte lecteur, aucun formulaire (`wrangler.json` : fichiers statiques, aucun script Worker). Pages servies en HTTPS : les adresses en `http://` redirigent en 301 vers `https://`, vérifié après chaque déploiement (contrôles PROD-HTTP, PROD-HTTP-CHEMIN, PROD-HTTP-WWW, `scripts/lib/production.ts`). Aucun script ni ressource d'un autre site dans les pages (TIERS-RESSOURCE), aucun script injecté ni cookie sur la page servie (PROD-TRACEUR, PROD-COOKIE). Double authentification sur le compte Cloudflare : déclarée par Houssem le 11/11/2026 et constatée par l'API de Cloudflare le 14/11/2026 (`two_factor_authentication_enabled` à `true`, `travaux/etape-9/porte-9-lot-1.md`). Mesures de Cloudflare lui-même (chiffrement, accès aux journaux) : **à vérifier** (V6). | Code et contrôles du dépôt ; Journal |

## Fiche 2. Statistiques de fréquentation

**En vigueur.** Mesure d'audience sans traceur, retenue par Houssem le 09/11/2026 (Paquet 7.2, décision 1 ; demande de
changement n° 14).

| Point de l'article 30 | Contenu | Source |
|---|---|---|
| b) Finalités | Connaître la fréquentation du site ; repérer les robots et les attaques. Base légale : intérêt légitime de l'éditeur à connaître la fréquentation de son site (Politique). Que des totaux fondés sur l'adresse IP n'exigent pas de consentement (article 82 de la loi Informatique et Libertés) n'est **pas établi** : le CEPD dit qu'un suivi fondé sur la seule adresse IP s'apprécie au cas par cas, **à faire qualifier** (V16). | Politique, « Comment la fréquentation est mesurée » ; Paquet 7.2, §3 et décision 7 ; Demande 38, §3 |
| c) Personnes concernées | Les mêmes que la fiche 1 : les demandes de pages sont comptées depuis les journaux de Cloudflare. | Politique |
| c) Catégories de données | Statistiques que Cloudflare tire de ses journaux : nombre de demandes par page, par pays, par navigateur et par système, et **adresses IP qui envoient le plus de demandes** (seule donnée qui désigne une personne). Rien n'est placé sur l'appareil du lecteur : ni cookie, ni script, ni identifiant. Les rapports de Google Search Console et de Bing Webmaster Tools portent sur la présence des pages dans les résultats de ces moteurs (impressions, clics, requêtes) : Google et Microsoft les tirent de leurs propres moteurs. Qu'ils ne contiennent aucune donnée personnelle des lecteurs est **à vérifier** (V7). | Politique ; Paquet 7.2, §3 |
| d) Destinataires | Cloudflare, Inc. (qui produit les statistiques) ; l'éditeur les consulte. Claude (Anthropic) a vu ce tableau de bord, adresses IP les plus fréquentes comprises, en réglant Cloudflare dans le navigateur de Houssem le 09/11/2026 (Journal, archive 04e ; Paquet 7.2, §1 et §4). La politique ne nomme pas Anthropic : **écart E6** ; rôle d'Anthropic et règle d'usage **à vérifier** (V17). Rôle de Cloudflare et contrat de sous-traitance : comme la fiche 1, **à vérifier** (V1). | Politique ; Journal, archive 04e |
| e) Transferts hors de l'Union | Vers les États-Unis (Cloudflare), comme la fiche 1 (V2). L'éditeur consulte le tableau de bord depuis la Tunisie : les adresses IP les plus fréquentes y sont donc lues hors de l'Union. Cette consultation n'est pas dite dans la politique, qui ne nomme la Tunisie que pour les messages : **écart E2**. Garantie : aucune décision d'adéquation pour la Tunisie ; base du transfert **à faire qualifier par un professionnel** (V8, question ouverte depuis le 09/11 : Paquet 7.2, décision 7). | Politique ; Paquet 7.2 |
| f) Délais d'effacement | Le tableau de bord montre les 30 derniers jours au plus (compte Cloudflare lu le 09/11/2026). Durée de conservation des données sous-jacentes chez Cloudflare : **à vérifier** (V4). | Politique ; Paquet 7.2, §4 |
| g) Mesures de sécurité | Accès au tableau de bord par le compte Cloudflare de l'éditeur, avec double authentification (constatée par l'API le 14/11/2026 : fiche 1, g). Aucune statistique de Cloudflare n'est copiée dans le dépôt. Les relevés de la Search Console (`travaux/etape-12/suivi-search-console/`) ne contiennent que des chiffres par page et des requêtes de recherche, sans adresse IP ni identifiant. | Journal, archive 04g ; dépôt |

## Fiche 3. Messages et appels des lecteurs

**En vigueur** depuis le 02/11/2026 (création de l'adresse `erreur@decodauto.com`, Journal, archive 04b).

| Point de l'article 30 | Contenu | Source |
|---|---|---|
| b) Finalités | Corriger une page signalée ; répondre au lecteur. Base légale : intérêt légitime de l'éditeur à corriger son site et à répondre aux lecteurs. Les demandes d'exercice des droits arrivent à la même adresse (Politique, « Vos droits ») ; leur traitement répond à une obligation légale (articles 12 à 22), finalité que la politique ne cite pas dans cette section : **écart E7**. | Politique, « Quand vous contactez l'éditeur » et « Vos droits » |
| c) Personnes concernées | Les lecteurs qui écrivent à l'adresse du site (lien « Signaler une erreur » de chaque page, adresse de contact du socle) ou qui appellent le numéro des mentions légales. | Politique |
| c) Catégories de données | Adresse électronique ou numéro de téléphone ; nom si le lecteur le donne ; contenu du message. Le lecteur peut y mettre d'autres données : la politique lui demande de ne mettre que ce qui est utile. | Politique |
| d) Destinataires | OVHcloud, qui redirige le courriel (redirection sans copie, Journal, archive 04b) ; Google, qui héberge la boîte de réception de Houssem Jeddou (Gmail, offre gratuite : Paquet 7.2, décision 5) ; pour un appel ou un message au téléphone, l'opérateur téléphonique, que la politique ne nomme pas (**écart E3**, opérateur **à vérifier**, V9). Personne d'autre. Règle retenue par Houssem le 09/11/2026 (Paquet 7.2, décision 8) : ne jamais coller dans Claude le nom ni l'adresse d'un lecteur, et ne pas laisser Claude lire cette boîte ; c'est une règle, pas une mesure technique. Rôle de Google avec une boîte Gmail gratuite (sous-traitant ou non) et contrat de sous-traitance : **à vérifier** (V10). Contrat avec OVHcloud pour la redirection : **à vérifier** (V11). | Politique ; Paquet 7.2 |
| e) Transferts hors de l'Union | Vers les États-Unis (Google, « établi aux États-Unis » selon la Politique ; entité exacte de Google pour une boîte Gmail **à vérifier**, V10) : inscription au Data Privacy Framework, décision d'adéquation du 10/07/2023 (V2). Siège d'OVHcloud et lieu de traitement de la redirection **à vérifier** (V11). Lecture des messages depuis la Tunisie, pays sans décision d'adéquation (dit dans la politique) ; base du transfert **à faire qualifier par un professionnel** (V8). | Politique |
| f) Délais d'effacement | 12 mois après la dernière réponse, sauf demande d'effacement avant (décision 5 de Houssem du 09/11/2026). Le même délai vaut pour les appels et les messages reçus au téléphone. Aucun moyen technique ne l'applique : il repose sur la discipline de l'éditeur (Paquet 7.2, §4). | Politique ; Paquet 7.2 |
| g) Mesures de sécurité | Boîte de réception (compte Google) et compte OVH avec double authentification, déclarée par Houssem le 11/11/2026, non constatée par Claude (Journal, archive 04g). Aucun message de lecteur dans le dépôt public (demande n° 29, règle 3 de `docs/03`). Effacement après 12 mois à faire à la main (voir point f). | Journal, archive 04g ; CLAUDE.md |

## Fiche 4. Publicité AdSense avec consentement — **temps 2, pas en vigueur**

**Pas en vigueur.** Aucune publicité, aucun script de Google dans les pages construites (contrôles ADSENSE-ANNONCES et
TIERS-RESSOURCE, à chaque construction), aucun script injecté ni cookie sur la page servie (PROD-TRACEUR et PROD-COOKIE,
qui ne lisent que l'accueil en ligne). Le temps 1, en ligne depuis le 30/11/2026 (PR #117), ne publie qu'une balise
`<meta name="google-adsense-account">` et le fichier `/ads.txt` : aucune donnée de lecteur n'est traitée (Demande 38,
§4, temps 1). Cette fiche décrit ce que prévoit la demande n° 38 pour le temps 2 ; elle entrera en vigueur avec le lot
d'affichage, sa porte et la décision de Houssem, et sera alors revue.

| Point de l'article 30 | Contenu prévu | Source |
|---|---|---|
| a) Responsables | Houssem Jeddou pour la collecte et la transmission des données des lecteurs à Google, au moment où la page charge le module de Google (CJUE, 29/07/2019, C-40/17, Fashion ID). Google se présente comme responsable de traitement indépendant, ni sous-traitant ni responsable conjoint (aide AdSense 9007347 ; conditions « Controller-Controller Data Protection Terms »). Comment ces deux lectures s'articulent dans le registre : **à faire qualifier par un professionnel** (V12). Représentant : à désigner au plus tard le jour de l'affichage (R1). | Demande 38, §2 et §6 |
| b) Finalités | Financer le site par l'affichage d'annonces Google, personnalisées seulement avec le consentement du lecteur . Base légale : consentement, recueilli par le message certifié de Google (« Tout accepter », « Tout refuser » au même niveau, « Gérer les options ») ; aucune finalité de l'éditeur fondée sur l'intérêt légitime. | Demande 38, §4, temps 2, points 1 et 3 |
| c) Personnes concernées | Lecteurs des pages éditoriales, seules pages qui chargeraient le script (jamais l'accueil, le socle ni la 404). | Demande 38, §4, temps 2, point 5 |
| c) Catégories de données | Cookies, balises web et adresses IP, que la politique doit décrire selon les règles des éditeurs de Google (10437794). Liste exacte des données collectées par Google : **à vérifier** au lot (V13). Annonces limitées désactivées : un lecteur qui refuse ne voit en principe aucune annonce, à faire confirmer (Demande 38, §4, temps 2, point 4). | Demande 38, §2 et §4 |
| d) Destinataires | Google (Google Ireland Limited ou Google LLC selon les conditions d'AdSense : entité contractante **à vérifier**, V14) et, le cas échéant, d'autres partenaires publicitaires : liste **à vérifier** au lot (V13). | Demande 38, §2 |
| e) Transferts hors de l'Union | Vers les États-Unis (Google), inscrit au Data Privacy Framework (V2). À dire dans la politique, version 2. | Demande 38, §3 |
| f) Délais d'effacement | Durées des cookies et des données chez Google : **à vérifier** au lot (V13). Choix de consentement : durée fixée par le message de Google, **à vérifier** (V13). | – |
| g) Mesures de sécurité | Double clé avant tout affichage (`annonces` à `true` dans `config/adsense.json` et variable `SITE_PUBLICITE` à `true`) ; script et bloc acceptés par TIERS-RESSOURCE sur les seules pages éditoriales ; test du refus en vrai navigateur (PROD-REFUS) ; lien « Gérer mes cookies » sur chaque page qui charge le script. Tout cela est **prévu, pas construit**. | Demande 38, §4, temps 2, points 3, 7 et 8 |

---

## Traitements examinés et non inscrits

- **Temps 1 d'AdSense** (balise meta et `/ads.txt`) : aucune donnée de lecteur (fiche 4, en tête).
- **Dépôt public GitHub** : aucune donnée de lecteur (demande n° 29, règle 3 de `docs/03`). Les seules données
  personnelles publiées sont celles de l'éditeur, qu'il publie lui-même sur le site.
- **Outils de travail de l'éditeur** (Claude, comptes des moteurs de recherche) : les messages des lecteurs n'entrent
  jamais dans Claude (règle de la décision 8 du Paquet 7.2) ; Claude a en revanche vu les statistiques de Cloudflare
  (fiche 2, d ; écart E6). Pour les rapports des moteurs, voir V7.

## Écarts entre ce registre et la politique en ligne

| # | Écart | Proposition |
|---|---|---|
| E1 | Pas un écart aujourd'hui, une action à venir : la politique ne nomme aucun représentant, et aucun n'est désigné. L'article 13, paragraphe 1, a, demande ses coordonnées « le cas échéant ». | À sa désignation, l'ajouter à la politique (section « Qui est responsable ») et au registre, dans la même pull request. |
| E2 | La politique ne dit pas que les statistiques de Cloudflare, qui montrent les adresses IP les plus fréquentes, sont consultées depuis la Tunisie. Elle ne nomme la Tunisie que pour les messages. | Étendre la phrase sur la Tunisie aux statistiques (section « Hors de l'Union européenne »), après la qualification V8. |
| E3 | La politique dit, pour les appels, que « votre opérateur reçoit les données de l'appel ». Elle ne nomme pas l'opérateur de la ligne de l'éditeur, qui en reçoit aussi. | Nommer l'opérateur de l'éditeur (V9), ou dire « les opérateurs téléphoniques de l'appel ». |
| E4 | La politique ne dit rien du rôle de Cloudflare et de Google (sous-traitants ou non), et le registre ne peut pas le dire non plus tant que V1 et V10 ne sont pas vérifiés. | Aucun changement du texte avant la vérification. Ce n'est pas une obligation de la politique : c'est le registre qui doit le documenter. |
| E5 | La politique ne dit pas la base du transfert vers la Tunisie (garantie ou dérogation). Elle dit seulement l'absence de décision d'adéquation. | Après la qualification V8, la compléter si un professionnel le juge nécessaire (article 13, paragraphe 1, f). |
| E6 | La politique dit des statistiques que « l'éditeur consulte » et ne nomme pas Anthropic ; Claude a vu le tableau de bord, adresses IP comprises (fiche 2, d). | Fixer une règle d'usage (Claude ne lit plus les statistiques par adresse IP, ou Anthropic nommé parmi les destinataires), après V17. |
| E7 | La section « Quand vous contactez l'éditeur » donne pour finalités « corriger une page et vous répondre » ; le traitement des demandes d'exercice des droits, qui arrivent à la même adresse, repose sur une obligation légale non citée. | À voir avec la version suivante de la politique ; la section « Vos droits » décrit déjà la procédure. |

Pour le reste (données, destinataires, durée des messages, droits, absence de publicité), le registre reprend la
politique.

## Faits à vérifier (liste pour Houssem)

| # | Fait | Source à lire |
|---|---|---|
| V1 | Cloudflare est-il sous-traitant (article 28) pour le service des pages et les statistiques, et son contrat de sous-traitance (« Data Processing Addendum », version 6.4 lue le 09/11) couvre-t-il l'offre gratuite ? | DPA de Cloudflare (cloudflare.com/cloudflare-customer-dpa) et conditions de l'offre gratuite (cloudflare.com/terms) |
| V2 | Cloudflare, Inc. et Google LLC sont-ils toujours inscrits au Data Privacy Framework, et la décision d'adéquation du 10/07/2023 est-elle toujours en vigueur (pourvoi en cours) ? | Liste officielle (dataprivacyframework.gov/list) ; page de la CNIL ou de la Commission européenne sur la décision |
| V3 | Où Cloudflare traite-t-il les journaux et les statistiques (États-Unis seulement, ou réseau mondial) ? | Politique de confidentialité de Cloudflare (cloudflare.com/privacypolicy) et page « Data Localization » de sa documentation |
| V4 | Durée de conservation des journaux de demandes et des données des statistiques chez Cloudflare (offre gratuite). | Politique de confidentialité de Cloudflare ; documentation « Logs » et « Analytics » (rétention des données) ; à défaut, demande écrite à Cloudflare (décision 7 du 09/11) |
| V5 | Durée du cookie `cf_clearance` déposé en cas de vérification de sécurité. | Documentation de Cloudflare sur ses cookies (« Cloudflare Cookies ») |
| V6 | Mesures de sécurité de Cloudflare pour les journaux (chiffrement, accès). | Annexe sur les mesures de sécurité du DPA de Cloudflare |
| V7 | Les rapports de Google Search Console et de Bing Webmaster Tools contiennent-ils des données personnelles de lecteurs ? (L'éditeur n'y voit que des chiffres par page et par requête.) | Aide de la Search Console sur la confidentialité des données de requêtes ; documentation de Bing Webmaster Tools |
| V8 | Base du transfert vers la Tunisie (messages lus et statistiques consultées depuis la Tunisie par l'éditeur, lui-même responsable) : transfert au sens du chapitre V, ou non ; garantie ou dérogation applicable. | Lignes directrices 05/2021 du CEPD sur l'articulation entre l'article 3 et le chapitre V ; avis d'un professionnel (question ouverte depuis le 09/11) |
| V9 | Opérateur de la ligne téléphonique publiée dans les mentions légales. | Contrat de la ligne de l'éditeur (Houssem) |
| V10 | Rôle de Google pour une boîte Gmail gratuite (sous-traitant ou responsable) ; une boîte avec contrat de sous-traitance (Google Workspace) est-elle nécessaire ? | Conditions de Gmail et règles de confidentialité de Google (policies.google.com/privacy) ; conditions de traitement des données de Google Workspace (à comparer) |
| V11 | Contrat et lieu de traitement d'OVHcloud pour la redirection du courriel. | Conditions générales et contrat de traitement des données d'OVHcloud (ovhcloud.com, « Data Processing Agreement ») ; lieu des serveurs de messagerie de l'offre du domaine |
| V12 | Pour la publicité (temps 2) : rôle de l'éditeur avec Google (responsabilité pour la collecte et la transmission, Fashion ID) face au statut de responsable indépendant que se donne Google ; comment l'inscrire au registre. | Aide AdSense 9007347 ; « Google Ads Controller-Controller Data Protection Terms » ; avis d'un professionnel |
| V13 | Pour la publicité (temps 2) : liste des données collectées par Google, durée des cookies et du choix de consentement. | Règles des éditeurs de Google (10437794) ; page de Google sur l'usage des données chez ses partenaires ; réglages du message de consentement dans AdSense |
| V14 | Entité de Google qui contracte avec un éditeur établi en Tunisie pour AdSense (Google Ireland Limited, Google LLC, autre). | Conditions d'utilisation d'AdSense (version pour la Tunisie, dans le compte AdSense) |
| V15 | « Occasionnel » : la lecture retenue pour l'article 30 (non occasionnel, registre dû) vaut-elle aussi pour l'article 27, paragraphe 2, a (représentant dû dès aujourd'hui, et non au temps 2) ? Écart avec la décision T1-a du 18/11. | Lignes directrices 3/2018 du CEPD (article 27) ; avis d'un professionnel ; décision de Houssem |
| V16 | Statistiques de Cloudflare fondées sur l'adresse IP : hors du champ de l'article 82 de la loi Informatique et Libertés (pas de consentement), ou non ? | Lignes directrices du CEPD sur le champ de l'article 5, paragraphe 3, de la directive ePrivacy (2/2023) ; questions-réponses de la CNIL sur la mesure d'audience ; avis d'un professionnel |
| V17 | Rôle d'Anthropic quand Claude lit un écran où figurent des données de lecteurs (adresses IP des statistiques), et règle d'usage à retenir. | Conditions commerciales et politique de confidentialité d'Anthropic (anthropic.com/legal) ; décision de Houssem |

## Tenue du registre

- Revu à chaque changement d'un traitement, et au moins à la revue annuelle de la politique (prochaine revue :
  10/11/2027, `prochaine_revue` de `src/content/socle/mentions-legales.md`).
- Un traitement nouveau (publicité, outil de mesure, formulaire) entre au registre **avant** sa mise en ligne, dans la
  même pull request que la politique.
- Remis au représentant dès sa désignation.
