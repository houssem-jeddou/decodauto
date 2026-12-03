# Correction (règle 13) : page loi montagne, amende et mesures locales (brief du chat de pilotage, 03/12/2026)

Étape 12. Correction d'une page en ligne (`docs/03`, règle 13) : pull request dédiée, revue indépendante avant la
fusion (l'erreur n'est pas dangereuse : le verdict ne change pas), validation de Houssem. Rien n'est fusionné ni déployé
sans sa demande.

## 1. Constat

- La page `/loi-montagne/` dit : « Aucune amende n'est prévue à ce jour pour défaut d'équipement », avec la date de
  vérification du 10/11/2026 (encadré, coût probable, et section « Quelle amende pour la loi montagne : peut-on être
  verbalisé ? »).
- C'est exact pour l'obligation nationale de l'article D314-8 : aucun décret de sanction n'est paru (presse du 28/10 et
  du 12/11/2026 ; journal : revérifié le 25/11).
- Mais c'est trop absolu. Article D314-8, VI, version en vigueur depuis le 01/11/2024, lu sur Légifrance le 03/12/2026
  par le chat de pilotage (https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000042436965) : « Le présent article
  s'applique sans préjudice des interdictions, restrictions et conditions de circulation prises par le préfet de
  département ou par l'autorité détentrice du pouvoir de police de la circulation au titre des articles R. 411-17 à
  R. 411-21-1. »
- Des maires ont pris de tels arrêtés, avec une amende : Gérardmer (arrêté de 2021 suspendu par le tribunal
  administratif de Nancy le 07/02/2022, n° 2200198 ; nouvel arrêté en vigueur le 25/11/2023) et Les Belleville (arrêté
  publié le 03/02/2026). Sources de presse seulement : aucun arrêté de l'hiver 2026-2027 n'a été lu à sa source. Ces
  communes ne sont donc pas nommées sur la page.
- Ne pas respecter ces mesures est puni selon l'article qui les fonde (par exemple R411-17 : 4e classe ; R411-26, la
  signalisation, dont le panneau B26 : 2e classe). Lire chaque article cité dans sa version en vigueur avant d'écrire
  une classe ou un montant.

## 2. Ce que fait la correction

1. L'encadré (ligne du coût) et la section « Quelle amende… » disent : aucune amende nationale pour le seul défaut
   d'équipement à ce jour ; mais le préfet ou le maire peut interdire ou restreindre la circulation des véhicules non
   équipés, et ne pas respecter ces mesures, comme le panneau B26, est puni d'une amende. Phrases courtes, sans
   commune nommée. Le verdict de l'encadré ne change pas.
2. Sources : D314-8, VI, et les articles R411-17 à R411-21-1 utiles, lus sur Légifrance (version en vigueur, date de
   lecture), au registre des sources ; citations par `{{cite:…}}` ; part citée et contrôles inchangés.
3. Dates : date de vérification du fait dans `data/couts.json` et « Revu le » à la date de la relecture ; « Mis à jour
   le » à la date de la fusion (vraie modification, règle 14 b). Ni adresse, ni title, ni H1 changés.
4. L'encadré change : sa nouvelle empreinte n'est posée qu'après la validation de Houssem (paquet : texte avant et
   après, sources, extraits mot pour mot).
5. Captures de l'encadré et de la section à 375 × 667 et 1366 × 800 ; mesure de la première situation dans le premier
   écran du téléphone (règle 2a) avant et après.
6. Une revue indépendante (règle n° 1 des instructions du projet), puis le paquet
   `travaux/etape-12/loi-montagne/paquet-correction-mesures-locales.md`.

## 3. Pourquoi maintenant

La campagne de notoriété N1 (kit validé par Houssem le 03/12) attend cette correction : aucun envoi avant sa mise en
ligne.
