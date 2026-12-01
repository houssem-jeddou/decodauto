# Paquet de validation : politique de confidentialité, écarts E2, E3 et E7 (choix V-B du registre)

Lot du 01/12/2026 (nuit), pull request #131 en brouillon, branche `etape-12/politique-confidentialite`. Page :
`/mentions-legales/`, section « Confidentialité » (`src/content/socle/mentions-legales.md`). Sources des faits : registre
des traitements (`travaux/etape-12/registre/registre-des-traitements.md`, version 1.1 validée par Houssem le 01/12 à
18 h 58) et paquet 7.2 (`travaux/etape-7/paquet-7.2-confidentialite.md`). Non touchés : E1 (représentant), E4, E5 (base
du transfert vers la Tunisie), E6 et E8 (Gmail). Title, H1, description et adresse inchangés. Aucun composant nouveau.

## 1. Texte exact, avant et après

Texte source (l'apostrophe droite devient courbe à la construction).

**1. « Quand vous contactez l'éditeur », paragraphe (E3 : la phrase sur l'opérateur passe dans « Qui les reçoit »)**
- Avant : « … et les traite comme un courriel (durée comprise) ; votre opérateur reçoit les données de l'appel. »
- Après : « … et les traite comme un courriel (durée comprise). »

**2. « Pourquoi » (E7)**
- Avant : « corriger une page et vous répondre. »
- Après : « corriger une page, vous répondre et traiter vos demandes sur vos droits (voir « Vos droits »). »

**3. « Base légale » (E7)**
- Avant : « l'intérêt légitime de l'éditeur à corriger son site et à répondre aux lecteurs. »
- Après : « l'intérêt légitime de l'éditeur à corriger son site et à répondre aux lecteurs. Pour une demande sur vos droits : une obligation légale (articles 12 à 22 du règlement général sur la protection des données, RGPD). »

**4. « Qui les reçoit » (E3, formule V9)**
- Avant : « OVHcloud, qui redirige le courriel, et Google, qui héberge la boîte de réception de Houssem Jeddou. Personne d'autre. »
- Après : « OVHcloud, qui redirige le courriel, et Google, qui héberge la boîte de réception de Houssem Jeddou. Pour un appel ou un message au téléphone, les opérateurs téléphoniques de l'appel. Personne d'autre. »

**5. « Hors de l'Union européenne », dernière phrase (E2 ; nouveau paragraphe, règle des trois phrases)**
- Avant : « Houssem Jeddou lit les messages depuis la Tunisie, pays qui n'a pas de décision d'adéquation de la Commission européenne. »
- Après : « Houssem Jeddou lit les messages depuis la Tunisie. Il y consulte aussi les statistiques de Cloudflare, adresses IP les plus fréquentes comprises. La Tunisie n'a pas de décision d'adéquation de la Commission européenne. »

**6. « Votre droit d'opposition », première phrase (suite d'E7, demandée par la revue : l'opposition ne vaut pas pour une obligation légale)**
- Avant : « Ces traitements reposent sur l'intérêt légitime de l'éditeur. »
- Après : « Ces traitements reposent sur l'intérêt légitime de l'éditeur, sauf la réponse à vos demandes sur vos droits, qu'impose la loi. »

**7. Date « Mis à jour le »** : 30/11/2026 → 01/12/2026 (règle 14 b : vraie modification du texte ; « Revu le » inchangé, 10/11/2026).

## 2. Registre, version 1.2
E2, E3 et E7 marqués « corrigés » par ce lot, résolus à sa fusion. La base du transfert vers la Tunisie reste à
qualifier (V8, E5).

## 3. Preuves
- `npm run schemas` vert ; `npm test` : 949 réussis, 0 échec ; `npm run build` : 0 erreur bloquante, 5 alertes antérieures
  au lot (R3-NIVEAU-A-VERIFIER) ; `npm run liens` : 0 problème ; indexation durable : 0 erreur.
- Captures (`captures/`) : zone changée avant et après, et section entière, à 375 × 667 et 1366 × 800, police chargée et
  police de secours ; `mesures.json` : aucun débordement. Les captures « secours » sont identiques aux autres : la zone n'a
  que du texte et des titres h3, et la police Outfit ne sert qu'aux h1, h2 et au nom du site (`charte-b.css`). Section :
  +234 px au téléphone, +135 px sur ordinateur.
- Revue indépendante (une seule) : « acceptable après corrections », aucun bloquant. Corrigés : l'important (phrase 6) et
  les mineurs 2, 3 et 5 (registre : « corrigé » au lieu de « résolu », relecture non annoncée d'avance ; renvoi vers ce
  paquet). Gardé : « RGPD » (mot que cherche le lecteur, sigle développé). Corrections non relues.

## 4. À signaler
- **E2 avant V8** : le registre proposait de corriger E2 après la qualification du transfert (V8) ; la consigne du lot le
  fait maintenant. La phrase ne dit qu'un fait (la consultation depuis la Tunisie) ; la base du transfert reste ouverte (E5).
- **Journal** : il annonce le lot V-B pour E2, E3, E5 et E7. E5 attend un professionnel : à aligner au prochain journal.
- **V9 et V17** : le registre les disait « décidés par Houssem » ; ce sont des choix du chat de pilotage du 01/12,
  validés par Houssem avec la version 1.1 (18 h 58). Registre corrigé dans ce lot après la validation, sans nouvelle revue
  (consigne du chat de pilotage du 01/12 au soir).

## 5. Question à Houssem
**Valides-tu les changements 1 à 7 et le registre 1.2 ?** Recommandation : **« Je valide »**, puis fusion à CI verte.
Autres réponses : corriger une phrase (laquelle), ou retirer la phrase 6.

## 6. Décision de Houssem
Le 01/12/2026 vers 22 h 58, mot pour mot, sur la question du chat de pilotage qui reprenait ce paquet (changements 1 à 6
et la date, revue « acceptable après corrections », captures à 375 et 1366 montrées) : **« Je valide (Recommandé) »**.
Fusion à CI verte.
