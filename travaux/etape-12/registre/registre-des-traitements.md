# Registre des activités de traitement de decodauto.com (RGPD, article 30, paragraphe 1)

**Version 1.1 du 01/12/2026 (soir), validée par Houssem le 01/12/2026 à 18 h 58 (« Je valide et fusionne (Recommandé) »). Version 1.2 (01/12, nuit) : écarts E2, E3 et E7 corrigés par le lot « politique de confidentialité » (choix V-B, branche `etape-12/politique-confidentialite`, validé par Houssem le 01/12 vers 22 h 58 ; en ligne à sa fusion), qui la porte. Version 1.3 (29/12/2026) : fiche 5, messages de présentation du site ; validée par Houssem le 29/12/2026 à 15 h 30 (« Oui, avec des brouillons dans Gmail »).** Préparé par Claude sur la décision de Houssem
du 01/12/2026 (vers 17 h 13) : « Registre des traitements (Recommandé) ». La version 1 a eu sa revue indépendante ; la
version 1.1 reporte les décisions de Houssem du 01/12 (vers 18 h 19) et ses vérifications du jour : **non relue**
(historique en fin de document). Claude n'est pas juriste : ce registre reprend ce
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
- **Conséquence pour le représentant (V15, tranché)** : le même mot « occasionnel » fondait l'exception de l'article 27,
  paragraphe 2, a, retenue par Houssem le 11/11/2026 et reconfirmée le 18/11 (option T1-a de la demande n° 38, §6).
  **Décision de Houssem du 01/12/2026 (vers 18 h 19), mot pour mot : « Oui, T1-b (Recommandé) »** : l'exception de
  T1-a ne tient plus ; la personne de confiance établie en France est désignée dès qu'elle accepte, sans attendre la
  publicité.
- Le registre est tenu par écrit et mis à la disposition de l'autorité de contrôle qui le demande (article 30,
  paragraphes 3 et 4). Il est remis au représentant dès sa désignation ; le représentant tient lui aussi le registre
  (article 30, paragraphe 1, première phrase).

## Sources de ce registre

| Abréviation | Document |
|---|---|
| Politique | Politique de confidentialité en ligne : section « Confidentialité » de `src/content/socle/mentions-legales.md`, sur https://decodauto.com/mentions-legales/#confidentialite (texte validé par Houssem le 09/11/2026, livrable 7.2 ; écarts E2, E3 et E7 corrigés par le lot « politique de confidentialité » (choix V-B, branche `etape-12/politique-confidentialite`, validé par Houssem le 01/12 vers 22 h 58 ; en ligne à sa fusion)) |
| Paquet 7.2 | `travaux/etape-7/paquet-7.2-confidentialite.md` (faits et sources de la politique, neuf décisions de Houssem du 09/11/2026) |
| Demande 38 | `travaux/etape-12/demande-changement-38.md` (publicité AdSense en deux temps, acceptée le 18/11/2026) |
| Mentions légales | Bloc « Mentions légales » de la même page, généré depuis `src/lib/editeur.ts` (éditeur, adresse, téléphone, hébergeur) |
| Journal | `docs/04_journal_avancement.md` et ses archives |
| Kit N1 | Tableau de la campagne de notoriété « loi montagne » (cibles, messages, règles d'envoi, suivi), privé, dans le compte Claude de Houssem, validé par lui le 03/12/2026 ; hors du dépôt |
| CNIL, prospection | https://www.cnil.fr/fr/la-prospection-commerciale-par-courrier-electronique-sms-mms-et-automate-dappel (page du 10/06/2026, lue le 29/12/2026) |
| CNIL, liste repoussoir | https://www.cnil.fr/fr/comment-utiliser-une-liste-repoussoir-pour-respecter-lopposition-la-prospection (page du 10/06/2026, lue le 29/12/2026) |
| CNIL, adresses reconstituées | https://www.cnil.fr/fr/reconstitution-adresses-professionnelles-quel-cadre (page du 16/10/2026, lue le 29/12/2026) |
| Vérifications du 01/12 | Lectures de Houssem du 01/12/2026 dans le chat de pilotage, citées avec leur adresse dans chaque fiche (Claude n'a pas pu relire ces pages : hôtes refusés par le réseau de son environnement) |

## Responsable du traitement, représentant, délégué (commun à toutes les fiches, point a)

| Rôle | Qui | Coordonnées |
|---|---|---|
| Responsable du traitement | Houssem Jeddou, éditeur du site (Politique, « Qui est responsable »), entrepreneur individuel établi en Tunisie (Mentions légales, `src/lib/editeur.ts`) | Celles du bloc « Mentions légales » (adresse, téléphone : `src/lib/editeur.ts`, publiées sur le site) ; courriel `erreur@decodauto.com` (`ADRESSE_SIGNALEMENT`, `src/lib/site.ts`). Elles ne sont pas recopiées ici pour ne pas avoir deux sources ; l'exemplaire remis à la CNIL ou au représentant les reprend depuis `src/lib/editeur.ts`. |
| Représentant dans l'Union (article 27) | [à compléter à la prise d'effet du mandat] (décision T1-b du 01/12 : désignation dès que la personne de confiance en France accepte ; accord et mandat signé le 03/12/2026, d'après Houssem ; prise d'effet avec le lot E1, qui publie ses coordonnées dans la politique) | [à compléter à la prise d'effet du mandat] |
| Délégué à la protection des données | Aucun n'est désigné (Paquet 7.2, §4). | – |
| Responsable conjoint | Aucun aujourd'hui. Au temps 2 de la publicité, voir la fiche 4. | – |

---

## Fiche 1. Service des pages et journaux techniques de Cloudflare

**En vigueur** depuis que Cloudflare sert le domaine : au moins depuis le 04/11/2026, quand le site n'affichait qu'une page d'attente (Paquet 7.2, §1), et pour les pages du site depuis le premier lot (12/11/2026).

| Point de l'article 30 | Contenu | Source |
|---|---|---|
| b) Finalités | Envoyer au lecteur la page qu'il demande ; protéger le site contre les attaques. Base légale : intérêt légitime de l'éditeur à faire fonctionner et à protéger son site. | Politique, « Quand votre navigateur demande une page » |
| c) Personnes concernées | Toute personne dont le navigateur, ou un programme, demande une page du site. | Politique |
| c) Catégories de données | Adresse IP ; informations techniques de la demande : page demandée, date et heure, navigateur. En cas de vérification de sécurité de Cloudflare, un cookie qui en garde le résultat (`cf_clearance`, cookie « strictement nécessaire » d'après https://developers.cloudflare.com/fundamentals/reference/policies-compliances/cloudflare-cookies/, mise à jour du 10/11/2026, lue par Houssem le 01/12). Aucune donnée sensible, aucun compte, aucun formulaire. | Politique, « Cookies » ; Paquet 7.2, §4 |
| d) Destinataires | Cloudflare, Inc., hébergeur du site (101 Townsend St., San Francisco, États-Unis : Mentions légales), **sous-traitant** (article 28). Le « Self-Serve Subscription Agreement » (https://www.cloudflare.com/terms/, « Last Updated September 12, 2025 ») couvre les services qui demandent un compte Cloudflare, offres gratuites comprises (§1 et §2.6), et incorpore le DPA par renvoi (§6.1) ; le DPA, version 6.4 en vigueur le 03/04/2026 (https://www.cloudflare.com/cloudflare-customer-dpa/), fait de Cloudflare un sous-traitant (clause 2.3) ; la politique de confidentialité de Cloudflare le dit aussi pour les contenus des clients et des visiteurs (V3). | Politique ; vérifications du 01/12 (lecture de Houssem du 01/12/2026, chat de pilotage) |
| e) Transferts hors de l'Union | Vers les États-Unis (Cloudflare, Inc.). Garanties : inscription de Cloudflare au Data Privacy Framework (DPA, clause 6.4), sinon clauses contractuelles types de la décision 2021/914, modules 2 et 3 (DPA, clause 6.2a). Liste du DPF lue par Houssem le 01/12 : « Cloudflare, Inc. » (San Francisco) « Active » pour l'EU-U.S. DPF, données HR et non-HR. Décision d'adéquation du 10/07/2023 en vigueur : recours rejeté par le Tribunal de l'UE le 3/09/2025 (T-553/23, Latombe), pourvoi formé le 31/10/2025 (JO C/2025/6610), aucun arrêt de la Cour trouvé au 01/12. **À revérifier** à chaque revue. Lieu des données : « principalement » aux États-Unis et dans l'Espace économique européen, accessibles depuis d'autres pays du groupe Cloudflare (politique de confidentialité de Cloudflare en vigueur le 04/11/2025, https://www.cloudflare.com/privacypolicy/). | Politique ; vérifications du 01/12 (lecture de Houssem du 01/12/2026, chat de pilotage) |
| f) Délais d'effacement | Journaux : ceux de Cloudflare, sans durée chiffrée pour les visiteurs (« for a limited period of time », FAQ RGPD ; « consistent with the business purposes », politique de confidentialité ; les 25 heures qu'elle cite ne visent que le résolveur 1.1.1.1) : **à vérifier** (V4), suite possible : une demande écrite à Cloudflare. Cookie `cf_clearance` : durée du réglage « Challenge Passage », 30 minutes par défaut (https://developers.cloudflare.com/waf/tools/challenge-passage/) ; valeur réglée dans le compte du site non relue. | Politique, « Durée » ; Paquet 7.2, §4 ; vérifications du 01/12 (lecture de Houssem du 01/12/2026, chat de pilotage) |
| g) Mesures de sécurité | Site entièrement statique : aucune base de données, aucun compte lecteur, aucun formulaire (`wrangler.json` : fichiers statiques, aucun script Worker). Pages servies en HTTPS : les adresses en `http://` redirigent en 301 vers `https://`, vérifié après chaque déploiement (contrôles PROD-HTTP, PROD-HTTP-CHEMIN, PROD-HTTP-WWW, `scripts/lib/production.ts`). Aucun script ni ressource d'un autre site dans les pages (TIERS-RESSOURCE), aucun script injecté ni cookie sur la page servie (PROD-TRACEUR, PROD-COOKIE). Double authentification sur le compte Cloudflare : déclarée par Houssem le 11/11/2026 et constatée par l'API de Cloudflare le 14/11/2026 (`two_factor_authentication_enabled` à `true`, `travaux/etape-9/porte-9-lot-1.md`). Mesures de Cloudflare : annexe 2 du DPA, « Technical and Organizational Security Measures » (chiffrement symétrique d'au moins 128 bits, modèle « zero trust », haute disponibilité sur des centres de données répartis). | Code et contrôles du dépôt ; Journal ; vérifications du 01/12 (lecture de Houssem du 01/12/2026, chat de pilotage) |

## Fiche 2. Statistiques de fréquentation

**En vigueur.** Mesure d'audience sans traceur, retenue par Houssem le 09/11/2026 (Paquet 7.2, décision 1 ; demande de
changement n° 14).

| Point de l'article 30 | Contenu | Source |
|---|---|---|
| b) Finalités | Connaître la fréquentation du site ; repérer les robots et les attaques. Base légale : intérêt légitime de l'éditeur à connaître la fréquentation de son site (Politique). Que des totaux fondés sur l'adresse IP n'exigent pas de consentement (article 82 de la loi Informatique et Libertés) n'est **pas établi** : le CEPD dit qu'un suivi fondé sur la seule adresse IP s'apprécie au cas par cas, **à faire qualifier** (V16). | Politique, « Comment la fréquentation est mesurée » ; Paquet 7.2, §3 et décision 7 ; Demande 38, §3 |
| c) Personnes concernées | Les mêmes que la fiche 1 : les demandes de pages sont comptées depuis les journaux de Cloudflare. | Politique |
| c) Catégories de données | Statistiques que Cloudflare tire de ses journaux : nombre de demandes par page, par pays, par navigateur et par système, et **adresses IP qui envoient le plus de demandes** (seule donnée qui désigne une personne). Rien n'est placé sur l'appareil du lecteur : ni cookie, ni script, ni identifiant. Les rapports de Google Search Console et de Bing Webmaster Tools portent sur la présence des pages dans les résultats de ces moteurs (impressions, clics, requêtes) : Google et Microsoft les tirent de leurs propres moteurs. Côté Google, les données sont agrégées par propriété et les requêtes rares sont omises pour protéger la vie privée de l'internaute (https://developers.google.com/search/blog/2022/10/performance-data-deep-dive ; aide https://support.google.com/webmasters/answer/17011259). Côté Bing : **à vérifier** (V7). | Politique ; Paquet 7.2, §3 ; vérifications du 01/12 (lecture de Houssem du 01/12/2026, chat de pilotage) |
| d) Destinataires | Cloudflare, Inc. (qui produit les statistiques) ; l'éditeur les consulte. Claude (Anthropic) a vu ce tableau de bord, adresses IP les plus fréquentes comprises, en réglant Cloudflare dans le navigateur de Houssem le 09/11/2026 (Journal, archive 04e ; Paquet 7.2, §1 et §4). **Règle d'usage (V17, choix du chat de pilotage (Claude) du 01/12, validé par Houssem avec la version 1.1 (18 h 58))** : Claude ne lit plus les statistiques de Cloudflare par adresse IP, ni dans le tableau de bord ni par export ; la politique n'a donc pas à nommer Anthropic (E6 clos). Cloudflare : sous-traitant, comme la fiche 1. | Politique ; Journal, archive 04e ; décision de Houssem du 01/12 |
| e) Transferts hors de l'Union | Vers les États-Unis (Cloudflare), comme la fiche 1. L'éditeur consulte le tableau de bord depuis la Tunisie : les adresses IP les plus fréquentes y sont donc lues hors de l'Union. Cette consultation est dite dans la politique (section « Hors de l'Union européenne ») depuis le lot « politique de confidentialité » (choix V-B, branche `etape-12/politique-confidentialite`, validé par Houssem le 01/12 vers 22 h 58 ; en ligne à sa fusion)  : écart E2 corrigé, résolu à la fusion du lot. Garantie : aucune décision d'adéquation pour la Tunisie ; base du transfert **à faire qualifier par un professionnel** (V8, question ouverte depuis le 09/11 : Paquet 7.2, décision 7). | Politique ; Paquet 7.2 |
| f) Délais d'effacement | Le tableau de bord montre les 30 derniers jours au plus (compte Cloudflare lu le 09/11/2026). Durée de conservation des données sous-jacentes chez Cloudflare : **à vérifier** (V4). | Politique ; Paquet 7.2, §4 |
| g) Mesures de sécurité | Accès au tableau de bord par le compte Cloudflare de l'éditeur, avec double authentification (constatée par l'API le 14/11/2026 : fiche 1, g). Règle d'usage de Claude (point d). Aucune statistique de Cloudflare n'est copiée dans le dépôt. Les relevés de la Search Console (`travaux/etape-12/suivi-search-console/`) ne contiennent que des chiffres par page et des requêtes de recherche, sans adresse IP ni identifiant. | Journal, archive 04g ; dépôt |

## Fiche 3. Messages et appels des lecteurs

**En vigueur** depuis le 02/11/2026 (création de l'adresse `erreur@decodauto.com`, Journal, archive 04b).

| Point de l'article 30 | Contenu | Source |
|---|---|---|
| b) Finalités | Corriger une page signalée ; répondre au lecteur. Base légale : intérêt légitime de l'éditeur à corriger son site et à répondre aux lecteurs. Les demandes d'exercice des droits arrivent à la même adresse (Politique, « Vos droits ») ; leur traitement répond à une obligation légale (articles 12 à 22), finalité et base légale citées dans la section « Quand vous contactez l'éditeur » depuis le lot « politique de confidentialité » (choix V-B, branche `etape-12/politique-confidentialite`, validé par Houssem le 01/12 vers 22 h 58 ; en ligne à sa fusion)  : écart E7 corrigé, résolu à la fusion du lot. | Politique, « Quand vous contactez l'éditeur » et « Vos droits » |
| c) Personnes concernées | Les lecteurs qui écrivent à l'adresse du site (lien « Signaler une erreur » de chaque page, adresse de contact du socle) ou qui appellent le numéro des mentions légales. | Politique |
| c) Catégories de données | Adresse électronique ou numéro de téléphone ; nom si le lecteur le donne ; contenu du message. Le lecteur peut y mettre d'autres données : la politique lui demande de ne mettre que ce qui est utile. | Politique |
| d) Destinataires | OVHcloud, qui redirige le courriel (redirection sans copie, Journal, archive 04b) ; Google, qui héberge la boîte de réception de Houssem Jeddou (Gmail, offre gratuite : Paquet 7.2, décision 5) ; pour un appel ou un message au téléphone, les opérateurs téléphoniques de l'appel (formule générique, V9, choix du chat de pilotage (Claude) du 01/12, validé par Houssem avec la version 1.1 (18 h 58) : aucun opérateur nommé ; écrite dans la politique, « Qui les reçoit », par le lot « politique de confidentialité » (choix V-B, branche `etape-12/politique-confidentialite`, validé par Houssem le 01/12 vers 22 h 58 ; en ligne à sa fusion)  : écart E3 corrigé, résolu à la fusion du lot). Personne d'autre. Règle retenue par Houssem le 09/11/2026 (Paquet 7.2, décision 8) : ne jamais coller dans Claude le nom ni l'adresse d'un lecteur, et ne pas laisser Claude lire cette boîte ; c'est une règle, pas une mesure technique. **Google : aucun contrat de sous-traitance pour la boîte actuelle** : le « Cloud Data Processing Addendum » de Google (https://cloud.google.com/terms/data-processing-addendum, §4.1, Google sous-traitant) ne vise que les clients sous contrat (Google Cloud, Workspace, Cloud Identity…), pas une boîte Gmail gratuite (V10) : **Décision de Houssem du 01/12/2026 (18 h 36), mot pour mot : « Garder Gmail »** : l'absence de contrat de sous-traitance avec Google pour la boîte est un **écart connu et accepté** (E8), sans changement de la politique. OVHcloud : sous-traitant d'après l'« Annexe Traitement de données à caractère personnel » jointe à ses conditions générales (https://www.ovhcloud.com/fr/terms-and-conditions/contracts/). | Politique ; Paquet 7.2 ; vérifications du 01/12 (lecture de Houssem du 01/12/2026, chat de pilotage) |
| e) Transferts hors de l'Union | Vers les États-Unis (Google, « établi aux États-Unis » selon la Politique) : « Google LLC » (Mountain View) « Active » pour l'EU-U.S. DPF, données HR et non-HR (liste lue par Houssem le 01/12) ; décision d'adéquation en vigueur (fiche 1, e). OVHcloud propose l'hébergement dans l'Union (https://www.ovhcloud.com/fr-sn/personal-data-protection/legal-privacy-security/) ; lieu exact de la redirection non trouvé : **à vérifier** (V11). Lecture des messages depuis la Tunisie, pays sans décision d'adéquation (dit dans la politique) ; base du transfert **à faire qualifier par un professionnel** (V8). | Politique |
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
| a) Responsables | Houssem Jeddou pour la collecte et la transmission des données des lecteurs à Google, au moment où la page charge le module de Google (CJUE, 29/07/2019, C-40/17, Fashion ID). Google se présente comme responsable de traitement indépendant, ni sous-traitant ni responsable conjoint (aide AdSense 9007347 ; conditions « Controller-Controller Data Protection Terms »). Comment ces deux lectures s'articulent dans le registre : **à faire qualifier par un professionnel** (V12). Représentant : désigné avant, dès que la personne de confiance accepte (décision T1-b du 01/12). | Demande 38, §2 et §6 |
| b) Finalités | Financer le site par l'affichage d'annonces Google, personnalisées seulement avec le consentement du lecteur . Base légale : consentement, recueilli par le message certifié de Google (« Tout accepter », « Tout refuser » au même niveau, « Gérer les options ») ; aucune finalité de l'éditeur fondée sur l'intérêt légitime. | Demande 38, §4, temps 2, points 1 et 3 |
| c) Personnes concernées | Lecteurs des pages éditoriales, seules pages qui chargeraient le script (jamais l'accueil, le socle ni la 404). | Demande 38, §4, temps 2, point 5 |
| c) Catégories de données | Cookies, balises web et adresses IP, que la politique doit décrire selon les règles des éditeurs de Google (10437794). Liste exacte des données collectées par Google : **à vérifier** au lot (V13). Annonces limitées désactivées : un lecteur qui refuse ne voit en principe aucune annonce, à faire confirmer (Demande 38, §4, temps 2, point 4). | Demande 38, §2 et §4 |
| d) Destinataires | Google (Google Ireland Limited ou Google LLC selon les conditions d'AdSense : entité contractante **à vérifier**, V14) et, le cas échéant, d'autres partenaires publicitaires : liste **à vérifier** au lot (V13). | Demande 38, §2 |
| e) Transferts hors de l'Union | Vers les États-Unis (Google LLC inscrit au Data Privacy Framework au 01/12 : fiche 3, e). À dire dans la politique, version 2. | Demande 38, §3 |
| f) Délais d'effacement | Durées des cookies et des données chez Google : **à vérifier** au lot (V13). Choix de consentement : durée fixée par le message de Google, **à vérifier** (V13). | – |
| g) Mesures de sécurité | Double clé avant tout affichage (`annonces` à `true` dans `config/adsense.json` et variable `SITE_PUBLICITE` à `true`) ; script et bloc acceptés par TIERS-RESSOURCE sur les seules pages éditoriales ; test du refus en vrai navigateur (PROD-REFUS) ; lien « Gérer mes cookies » sur chaque page qui charge le script. Tout cela est **prévu, pas construit**. | Demande 38, §4, temps 2, points 3, 7 et 8 |

## Fiche 5. Messages de présentation du site

**En vigueur au premier envoi** (aucun message parti au 29/12/2026). Fiche validée par Houssem le 29/12/2026 à 15 h 30 ;
aucun envoi avant la fusion de la version 1.3.
Elle couvre les messages que Houssem Jeddou envoie lui-même à des organismes (offices de tourisme, communes, médias,
clubs) pour leur présenter une page du site, et leurs réponses. Première campagne : la page « loi montagne » (N1).

| Point de l'article 30 | Contenu | Source |
|---|---|---|
| b) Finalités | Présenter à un organisme une page utile à ses visiteurs, à ses lecteurs ou à ses adhérents ; répondre à ceux qui écrivent ; ne plus écrire à ceux qui refusent. Base légale : intérêt légitime de l'éditeur à faire connaître son site (article 6, paragraphe 1, f). Conditions tenues : le message est en rapport avec l'activité de l'organisme, il dit qui écrit et comment refuser d'un mot (« stop »). Un refus vaut opposition (article 21) et arrête tout envoi. | Kit N1 ; CNIL, prospection |
| c) Personnes concernées | Les personnes qui lisent la boîte ou le formulaire général d'un organisme, et celles qui répondent. Aucun particulier n'est démarché. | Kit N1 |
| c) Catégories de données | Tableau de suivi : organisme, adresse générique ou formulaire que l'organisme publie lui-même, dates d'envoi et de relance, sens de la réponse ; aucun nom de personne. Boîte de l'éditeur : le message, la réponse, l'adresse d'où elle part, le nom de la personne qui répond si elle le donne. Jamais d'adresse au nom d'une personne, ni devinée, ni achetée. Selon la CNIL, les adresses génériques d'une personne morale (« contact@ ») ne sont pas soumises aux règles de la prospection électronique ; la fiche les couvre par prudence, puisqu'une personne les lit et peut répondre. | Kit N1 ; CNIL, prospection ; CNIL, adresses reconstituées |
| d) Destinataires | L'organisme, et le prestataire de son site pour un formulaire. Google, qui héberge la boîte (Gmail, offre gratuite, sans contrat de sous-traitance : fiche 3, d ; écart E8, connu et accepté). Anthropic, qui héberge le tableau de suivi et les textes préparés avec Claude (V18). Claude relève les adresses publiées et prépare les textes ; il n'envoie rien, ne remplit aucun formulaire et ne lit pas la boîte (règle de la fiche 3, d) ; il peut y déposer un brouillon quand Houssem le demande. | Kit N1 ; fiche 3 |
| e) Transferts hors de l'Union | Vers les États-Unis : Google (fiche 3, e) et Anthropic, garantie **à vérifier** (V18). Envoi et lecture depuis la Tunisie, pays sans décision d'adéquation ; base du transfert **à faire qualifier par un professionnel** (V8). | Fiche 3 |
| f) Délais d'effacement | Messages, réponses et lignes du tableau : 12 mois après le dernier message envoyé ou reçu, comme la fiche 3. Refus : l'organisme et la date du refus seulement, gardés 3 ans au moins (durée minimale donnée par la CNIL), puis tant que l'éditeur envoie de tels messages, pour ne plus lui écrire et pour rien d'autre. Effacement à la main. | CNIL, liste repoussoir ; fiche 3 |
| g) Mesures de sécurité | Un message par organisme, sans envoi groupé ni copie visible ; une relance au plus. Compte Google avec double authentification, déclarée par Houssem le 11/11/2026 (fiche 3, g). Tableau et textes privés, hors du dépôt public : ce registre ne donne ni adresse ni nom d'organisme. | Kit N1 ; fiche 3 |

Information des personnes : chaque message dit qui écrit, pourquoi et comment ne plus être contacté ; un e-mail dit
aussi où l'adresse a été trouvée. Il ne donne ni la durée, ni les destinataires, ni les autres droits. La politique en
ligne (« Quand vous contactez l'éditeur ») le fait pour les réponses reçues, sauf sur deux points : voir E9.

---

## Traitements examinés et non inscrits

- **Temps 1 d'AdSense** (balise meta et `/ads.txt`) : aucune donnée de lecteur (fiche 4, en tête).
- **Dépôt public GitHub** : aucune donnée de lecteur (demande n° 29, règle 3 de `docs/03`). Les seules données
  personnelles publiées sont celles de l'éditeur, qu'il publie lui-même sur le site.
- **Outils de travail de l'éditeur** (Claude, comptes des moteurs de recherche) : les messages des lecteurs n'entrent
  jamais dans Claude (règle de la décision 8 du Paquet 7.2) ; Claude a vu les statistiques de Cloudflare le
  09/11 et ne les lit plus par adresse IP (règle du 01/12, fiche 2, d). Pour les rapports des moteurs, voir V7. Le
  tableau de suivi des messages de présentation, tenu dans Claude, est dans la fiche 5.

## Écarts entre ce registre et la politique en ligne

| # | Écart | Proposition |
|---|---|---|
| E1 | Pas un écart aujourd'hui, une action à venir : la politique ne nomme aucun représentant. Un mandat est signé depuis le 03/12/2026, sans effet tant que la politique ne le publie pas (lot E1). L'article 13, paragraphe 1, a, demande ses coordonnées « le cas échéant ». | À la prise d'effet, l'ajouter à la politique (section « Qui est responsable ») et au registre, dans la même pull request. |
| E2 | La politique ne dit pas que les statistiques de Cloudflare, qui montrent les adresses IP les plus fréquentes, sont consultées depuis la Tunisie. Elle ne nomme la Tunisie que pour les messages. | **Corrigé** (résolu à la fusion) par le lot « politique de confidentialité » (choix V-B, branche `etape-12/politique-confidentialite`, validé par Houssem le 01/12 vers 22 h 58 ; en ligne à sa fusion) : « Il y consulte aussi les statistiques de Cloudflare, adresses IP les plus fréquentes comprises. » La base du transfert reste à qualifier (V8, E5). |
| E3 | La politique dit, pour les appels, que « votre opérateur reçoit les données de l'appel ». Elle ne nomme pas l'opérateur de la ligne de l'éditeur, qui en reçoit aussi. | **Corrigé** (résolu à la fusion) par le lot « politique de confidentialité » (choix V-B, branche `etape-12/politique-confidentialite`, validé par Houssem le 01/12 vers 22 h 58 ; en ligne à sa fusion) : « Pour un appel ou un message au téléphone, les opérateurs téléphoniques de l'appel. », dans « Qui les reçoit » (choix V9 du 01/12). |
| E4 | La politique ne dit rien du rôle de Cloudflare et de Google. Établi depuis le 01/12 : Cloudflare et OVHcloud sont sous-traitants (V1, V11) ; Google n'a aucun contrat de sous-traitance pour la boîte Gmail (V10, E8). | Rien à changer dans la politique pour cela : le registre le documente. |
| E5 | La politique ne dit pas la base du transfert vers la Tunisie (garantie ou dérogation). Elle dit seulement l'absence de décision d'adéquation. | Après la qualification V8, la compléter si un professionnel le juge nécessaire (article 13, paragraphe 1, f). |
| E6 | La politique dit des statistiques que « l'éditeur consulte » et ne nomme pas Anthropic ; Claude a vu le tableau de bord, adresses IP comprises (fiche 2, d). | Clos le 01/12 : règle d'usage V17, choix du chat de pilotage (Claude) du 01/12, validé par Houssem avec la version 1.1 (18 h 58) (Claude ne lit plus les statistiques par adresse IP) ; la politique n'a pas à nommer Anthropic. |
| E8 | Pas un écart avec la politique, un écart avec l'article 28 : la boîte de réception (Gmail gratuit) n'est couverte par aucun contrat de sous-traitance (V10). | **Décision de Houssem du 01/12/2026 (18 h 36), mot pour mot : « Garder Gmail »** (options écartées : boîte e-mail incluse avec le domaine chez OVHcloud, sous contrat de sous-traitance, recommandée ; Google Workspace payant). Écart connu et accepté ; aucun changement de la politique pour cela. |
| E7 | La section « Quand vous contactez l'éditeur » donne pour finalités « corriger une page et vous répondre » ; le traitement des demandes d'exercice des droits, qui arrivent à la même adresse, repose sur une obligation légale non citée. | **Corrigé** (résolu à la fusion) par le lot « politique de confidentialité » (choix V-B, branche `etape-12/politique-confidentialite`, validé par Houssem le 01/12 vers 22 h 58 ; en ligne à sa fusion) : finalité « traiter vos demandes sur vos droits » et base légale « une obligation légale (articles 12 à 22 du règlement général sur la protection des données, RGPD) ». |
| E9 | La politique (« En bref ») dit que les données ne sont traitées que dans deux cas : une page demandée, un message reçu. Elle ne parle ni des messages que l'éditeur envoie à des organismes (fiche 5), ni du tableau de suivi hébergé par Anthropic (elle ne nomme qu'OVHcloud et Google), ni du refus gardé 3 ans au moins (elle dit 12 mois). | Écart limité : le tableau et la liste des refus nomment des organismes, jamais une personne. **Proposition** : premier envoi possible sans attendre, et ces trois points ajoutés à la politique avec le lot du représentant (E1), qui la modifie déjà. |

Pour le reste (données, destinataires, durée des messages, droits, absence de publicité), le registre reprend la
politique.

## Faits à vérifier : état au 01/12/2026 (soir), V18 ajouté le 29/12/2026

Vérifications de Houssem du 01/12 (chat de pilotage), citées dans les fiches avec leur adresse.

| # | Fait | État |
|---|---|---|
| V1 | Cloudflare sous-traitant, contrat de sous-traitance qui couvre l'offre gratuite | **Levé** : Self-Serve Subscription Agreement (§1, §2.6, §6.1) et DPA v6.4 (clause 2.3) |
| V2 | Cloudflare et Google au DPF ; décision d'adéquation en vigueur | **Levé** : liste lue le 01/12, « Active » ; T-553/23 rejeté le 3/09/2025, pourvoi du 31/10/2025 pendant. À revérifier à chaque revue |
| V3 | Lieu des traitements de Cloudflare | **Levé** : principalement États-Unis et EEE, accès depuis d'autres pays du groupe |
| V4 | Durée de conservation des journaux et statistiques chez Cloudflare | **Reste à vérifier** : aucune durée chiffrée pour les visiteurs ; suite possible : demande écrite à Cloudflare |
| V5 | Durée de `cf_clearance` | **Levé** : 30 minutes par défaut (« Challenge Passage ») ; cookie strictement nécessaire. Valeur du compte non relue |
| V6 | Mesures de sécurité de Cloudflare | **Levé** : annexe 2 du DPA |
| V7 | Données personnelles dans les rapports des moteurs | **Levé pour Google** (agrégation, requêtes rares omises) ; **reste à vérifier pour Bing** |
| V8 | Base du transfert vers la Tunisie | **Pour un professionnel** |
| V9 | Opérateur de la ligne téléphonique | **Décidé** (choix du chat de pilotage (Claude) du 01/12, validé par Houssem avec la version 1.1 (18 h 58)) : formule générique, aucun opérateur nommé |
| V10 | Rôle de Google pour la boîte Gmail | **Levé** : aucun contrat de sous-traitance pour une boîte Gmail gratuite ; **décidé** le 01/12 (18 h 36) : « Garder Gmail », écart E8 connu et accepté |
| V11 | Contrat et lieu de traitement d'OVHcloud | **Levé pour le contrat** (annexe de traitement, OVHcloud sous-traitant) ; **lieu exact de la redirection : reste à vérifier** |
| V12 | Publicité : rôle de l'éditeur (Fashion ID) face au « responsable indépendant » de Google | **Pour un professionnel** |
| V13 | Publicité : données, durées des cookies et du choix, partenaires | **Au lot d'affichage** |
| V14 | Entité de Google pour AdSense | **Au lot d'affichage** |
| V15 | « Occasionnel » pour les articles 30 et 27 | **Tranché** par la décision T1-b du 01/12 (vers 18 h 19) ; la question juridique reste pour un professionnel, trace gardée |
| V16 | Statistiques fondées sur l'adresse IP et article 82 | **Pour un professionnel** |
| V17 | Rôle d'Anthropic, règle d'usage | **Décidé** (choix du chat de pilotage (Claude) du 01/12, validé par Houssem avec la version 1.1 (18 h 58)) : Claude ne lit plus les statistiques par adresse IP |
| V18 | Anthropic, qui héberge le tableau de suivi et les textes de la fiche 5 : rôle et garantie du transfert | **Rôle connu, selon l'offre du compte** : responsable de traitement pour les offres grand public (https://www.anthropic.com/legal/privacy, en vigueur le 10/12/2026), sous-traitant pour les offres d'entreprise (https://privacy.claude.com/en/articles/9267385-does-anthropic-act-as-a-data-processor-or-controller, 30/10/2026). **Restent à vérifier** : l'offre du compte de Houssem, et la garantie du transfert qui s'y applique (la politique d'Anthropic cite les décisions d'adéquation et les clauses contractuelles types ; à voir avec V8). Ces données ne contiennent aucun nom de personne |

**Représentant** : d'après Houssem (01/12/2026, 18 h 36, « Déjà envoyé »), la note et le projet de mandat sont partis à
son contact en France. Le 03/12/2026, d'après lui, la personne a accepté et le mandat est signé ; il prend effet avec le
lot E1. Aucune donnée de cette personne dans ce registre ni dans le dépôt.

## Tenue du registre

- Revu à chaque changement d'un traitement, et au moins à la revue annuelle de la politique (prochaine revue :
  10/11/2027, `prochaine_revue` de `src/content/socle/mentions-legales.md`).
- Un traitement nouveau (publicité, outil de mesure, formulaire) entre au registre **avant** sa mise en ligne, dans la
  même pull request que la politique.
- Remis au représentant dès sa désignation.
- **Historique** : version 1 (01/12, revue indépendante « acceptable après corrections », corrections non relues) ;
  version 1.1 (01/12, soir) : décision de Houssem du 01/12 (T1-b), choix du chat de pilotage (V9, V17) et ses vérifications du jour (V1 à V7, V10,
  V11), et ses réponses de 18 h 36 (« Garder Gmail » ; représentant : « Déjà envoyé »), **non relue** ; version 1.2 (01/12, nuit) : écarts E2, E3 et E7 corrigés par le lot « politique de confidentialité » (choix V-B, branche `etape-12/politique-confidentialite`, validé par Houssem le 01/12 vers 22 h 58 ; en ligne à sa fusion); revue indépendante du lot : « acceptable après corrections », corrections non relues ;
  version 1.3 (29/12) : fiche 5, écart E9, point V18, état du mandat au 03/12, sur la décision de Houssem du 29/12
  (« Oui, tout préparer ») ; revue indépendante du lot (fiche et messages) le 29/12 : « à corriger ». Pour ce registre,
  elle a fait préciser E9 (tableau chez Anthropic, durée d'un refus), l'information des personnes, V18 et l'état du
  mandat ; corrections non relues. Le brief du lot E1 prévoyait cette fiche dans sa propre version 1.3 : le lot E1
  portera la version 1.4.
