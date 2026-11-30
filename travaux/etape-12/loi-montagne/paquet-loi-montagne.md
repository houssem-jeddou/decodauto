# Paquet de validation du lot loi montagne (audit n° 2, P3 et P3b) : brouillon

> **Brouillon, jamais validé.** Rien de ce paquet n'est publié. Il sera complété quand le relevé aura des lignes lues en
> entier, puis passé à une revue indépendante (une seule), avant d'être présenté à Houssem.

## 1. Tableau des départements (P3)

- **Lignes publiables à ce jour : aucune.** Relevé du 30/11 arrêté au premier blocage (préfecture de la Savoie, 13 h 23
  UTC) ; reprise en attente de la décision de Houssem. Détail : `releve.md`.
- Une ligne par département sera donnée ici : arrêté (numéro, date, modifications et abrogations), périmètre (tout le
  département, communes listées, aucune commune), adresse lue, date de consultation, extrait court. Les autres restent
  « liste en cours ».
- Dessin du tableau, place, états, captures et mesures : `conception.md`, partie 1 (variante B retenue).
- À valider : la variante de la charte « Tableau des départements » ; le tableau des départements comme élément unique
  de la page (le tableau des équipements reste, comme tableau du texte) ; la phrase « ou dans aucune commune », à garder
  seulement si un arrêté lu le dit.

## 2. Panneau B26 (P3b)

Dessin, place, composant, captures : `conception.md`, partie 2 ; dessin `dessins/panneau-b26.svg`.

### 2.1 À vérifier par Houssem, dans son Chrome (Légifrance refuse la session et le navigateur piloté : vérification anti-robot de Cloudflare)

1. **Modèle et sens du B26** : article 67-1 de l'instruction interministérielle sur la signalisation routière, 4e partie
   (versions consolidées publiées par le Cerema : valeur documentaire seulement ; le texte qui fait foi est sur
   Légifrance). À comparer au dessin : forme du pictogramme, liseré, teinte du bleu (`#1d47a1`, valeur approchée).
2. **Article de l'arrêté du 24 novembre 1967** : la réponse ministérielle à la question écrite n° 3489 (16e législature,
   JO du 21/03/2023) dit que le B26 était « précédemment défini à l'article 4 » de l'arrêté du 24 novembre 1967.
   L'article qui le définit aujourd'hui est à confirmer. La page cite `{{cite:arrete-1967-11-24-signalisation|article 4}}`
   (relevé du 10/11, lu par extrait de recherche seulement) : à corriger si l'article a changé.
3. **Pneus hiver devant un B26** : un arrêté de 2021 modifiant la signalisation aurait réécrit le 23e alinéa du A de
   l'article 5 de l'arrêté de 1967 : « Si les pneumatiques hiver ne sont pas admis en équivalence aux chaînes,
   l'inscription « chaînes à neige obligatoires » figure à côté du panneau B26 en encart. » À confirmer sur Légifrance.
   S'il est confirmé, le B26 seul n'impose pas forcément des chaînes : des pneus hiver suffisent, sauf inscription.

### 2.2 Ce que disent le dessin et la page sur ce point 3 (vérifié le 30/11)

- **Légende du dessin : corrigée le 30/11.** La première maquette disait « chaînes à neige obligatoires sur au moins deux
  roues motrices, sur route enneigée », sans la réserve des pneus hiver. Elle dit maintenant : « Panneau B26,
  « Chaînes à neige obligatoires ». Une voiture équipée de pneus hiver le respecte, sauf si un panonceau exige les
  chaînes. Illustration decodauto. » (« Dessin d'après le modèle officiel » retiré le 30/11 à la demande de Houssem, en attendant Légifrance ; légende en attente).
- **Texte de la page, d'accord avec le point 3** : `src/content/pneus/loi-montagne.md`, ligne 153 (« le port de pneus
  hiver est admis pour respecter ce panneau, sauf si un panonceau « Chaînes à neige obligatoires » limite le passage aux
  véhicules équipés de chaînes ») ; ligne 193 (« Avec des pneus hiver, elles ne sont obligatoires que si un panonceau
  exige les chaînes ») ; ligne 2 de l'encadré, action (« un panonceau peut imposer les chaînes même avec des pneus
  hiver ») et sa citation de la Sécurité routière (« Sauf port exclusif de chaînes précisé sur panonceau… »).
- **Formulations trop fortes prises seules, à reprendre si le point 3 est confirmé** (texte rédigé, hors encadré ;
  proposition, à valider par Houssem) :
  - ligne 151 : « le panneau qui rend les chaînes obligatoires (B26) les impose, y compris hors de la période d'hiver »
    (la phrase suivante donne la réserve) → « le panneau B26 peut les imposer, y compris hors de la période d'hiver ; »
    puis la réserve des pneus hiver dans la même phrase ou la suivante ;
  - ligne 177 : « Le panneau B26, qui impose les chaînes sur route enneigée, relève d'une autre règle » → « Le panneau
    B26 (chaînes à neige obligatoires, ou pneus hiver quand ils sont admis) relève d'une autre règle ».
- **Encadré, ligne 4 (validé le 03/11/2026, verrouillé par l'empreinte : aucune modification sans Houssem)** : situation
  « Sur route enneigée, devant le panneau qui rend les chaînes obligatoires (B26), avec des chaînes ou chaussettes à
  neige à bord », action « Montez les chaînes ou chaussettes au premier endroit sûr, avant de continuer. » Elle ne dit
  pas le cas d'une voiture qui a **aussi** des pneus hiver ; la ligne 2 le couvre (« un panonceau peut imposer les
  chaînes même avec des pneus hiver »). Si le point 3 est confirmé, Houssem décide s'il faut préciser la situation de la
  ligne 4 (par exemple « sans pneus hiver ») : changement de l'encadré, donc nouvelle validation et nouvelle empreinte.

## 3. Ce qui reste

- Décision de Houssem sur la reprise du relevé (rythme plus lent, ou son navigateur).
- Vérifications 2.1 par Houssem.
- Validation des deux variantes de la charte (tableau des départements, panneau dans le texte), puis intégration : contenu,
  registre des sources (une source `arrete-prefectoral` par département publié), marqueur `{{panneau:b26}}`, contrôles,
  « Mis à jour le » changé, title et H1 inchangés ; contrôles verts ; une revue indépendante ; pull request en brouillon.
