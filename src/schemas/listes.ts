// Listes fermées du projet. Source : docs/08_structure_contenus.md (§1 listes fermées, §2 types de pages).
// Toute modification passe par une demande de changement (docs/03).

/** Du moins grave au plus grave. L'ordre compte : il sert à comparer les verdicts. */
export const VERDICTS = [
  'oui',
  'oui avec précautions',
  'non, arrêt dès que possible',
  'non, arrêt immédiat',
] as const;
export type Verdict = (typeof VERDICTS)[number];

/** De la moins pressante à la plus pressante. L'ordre compte : il sert à comparer les urgences. */
export const URGENCES = ['aucune', 'sous quelques semaines', 'sous quelques jours', 'immédiate'] as const;
export type Urgence = (typeof URGENCES)[number];

/** Rang d'un verdict : plus il est grand, plus le verdict est grave. */
export function rangVerdict(verdict: Verdict): number {
  return VERDICTS.indexOf(verdict);
}

/** Rang d'une urgence : plus il est grand, plus l'urgence est forte. */
export function rangUrgence(urgence: Urgence): number {
  return URGENCES.indexOf(urgence);
}

/** Les 6 types de pages éditoriales (le socle est à part). Ce sont aussi les noms des collections. */
export const TYPES_PAGE = ['voyant', 'code-defaut', 'panne', 'fluide', 'pneus', 'dossier'] as const;
export type TypePage = (typeof TYPES_PAGE)[number];
export const TYPES_AVEC_SOCLE = [...TYPES_PAGE, 'socle'] as const;
export type TypeAvecSocle = (typeof TYPES_AVEC_SOCLE)[number];

/** Les 4 thèmes du site (docs/02) plus le socle, qui n'appartient à aucun thème. */
export const THEMES = [
  'alertes-et-codes',
  'pannes-et-symptomes',
  'niveaux-et-fluides',
  'pneus-et-obligations',
] as const;
export const THEMES_AVEC_SOCLE = [...THEMES, 'socle'] as const;
export type Theme = (typeof THEMES_AVEC_SOCLE)[number];
export const LIBELLES_THEMES: Record<Theme, string> = {
  'alertes-et-codes': 'Alertes et codes',
  'pannes-et-symptomes': 'Pannes et symptômes',
  'niveaux-et-fluides': 'Niveaux et fluides',
  'pneus-et-obligations': 'Pneus et obligations',
  socle: 'Socle',
};

/** Les 4 éléments uniques admis (docs/08 §1 : arbre de décision, tableau, outil ou photo réelle). */
export const ELEMENTS_UNIQUES = ['arbre-de-decision', 'tableau', 'outil', 'photo'] as const;
export type ElementUnique = (typeof ELEMENTS_UNIQUES)[number];

export const VAGUES = ['A', 'B', 'C'] as const;

export const CARBURANTS = ['essence', 'diesel', 'essence et diesel'] as const;
export const DIFFICULTES = ['facile', 'moyenne', 'difficile'] as const;
export const PORTEES_CODE = ['generique', 'constructeur'] as const;

/**
 * Voyants de la base : couleurs du tableau de bord. « orange » regroupe orange et jaune (ambre) : le même témoin est
 * dit « orange » par les notices (Peugeot 208 : « Témoins de couleur orange ») et « jaune » par le règlement ONU
 * n° 121. Une seule couleur évite qu'un même voyant soit rangé sous deux filtres de l'outil (demande de changement
 * n° 3, étape 5).
 */
export const COULEURS_VOYANT = ['rouge', 'orange', 'vert', 'bleu', 'blanc'] as const;
export const LIBELLES_COULEURS: Record<(typeof COULEURS_VOYANT)[number], string> = {
  rouge: 'rouge',
  orange: 'orange ou jaune',
  vert: 'vert',
  bleu: 'bleu',
  blanc: 'blanc',
};

/** Sujets des pages « Pneus et obligations » (docs/02 : pression, usure, loi montagne, contrôle technique). */
export const SUJETS_PNEUS = ['pression', 'usure', 'loi-montagne', 'controle-technique'] as const;
export const NIVEAUX_DEFAILLANCE = ['mineure', 'majeure', 'critique'] as const;
export const NATURES_TEXTE_REFERENCE = ['legifrance', 'arrete-prefectoral'] as const;

/**
 * Catégories du registre des sources (étape 5). Une source est « de première main » si sa catégorie
 * figure dans SOURCES_PREMIERE_MAIN : notice constructeur, Sécurité routière, Légifrance, textes du
 * contrôle technique (docs/01, règle 4), l'arrêté préfectoral cité par docs/08 pour la loi montagne, et depuis la
 * demande de changement n° 3 : le règlement ONU n° 121 (symboles et couleurs des témoins) et RappelConso (rappels).
 * « secondaire » regroupe tout le reste (presse, forums, sites OBD, libellés des codes défaut tirés d'autres sources
 * que la norme ISO 15031-6, non achetée, relecture par une IA…). Une source secondaire ne fixe jamais un verdict.
 * « notice-constructeur » : la notice d'utilisation du véhicule (manuel du propriétaire), publiée par le constructeur.
 * Une page web générique de la marque sur ses témoins n'en est pas une : elle se range en « secondaire » (elle peut
 * être citée, sans fixer de niveau). Exemple : les pages de volkswagen.fr donnent la même consigne d'arrêt pour des
 * témoins rouges et jaunes (demande de changement n° 3, point 16, recommandation).
 */
export const CATEGORIES_SOURCE = [
  'notice-constructeur',
  'securite-routiere',
  'legifrance',
  'controle-technique',
  'arrete-prefectoral',
  'reglement-onu',
  'rappelconso',
  'secondaire',
] as const;
export type CategorieSource = (typeof CATEGORIES_SOURCE)[number];
export const SOURCES_PREMIERE_MAIN: readonly CategorieSource[] = [
  'notice-constructeur',
  'securite-routiere',
  'legifrance',
  'controle-technique',
  'arrete-prefectoral',
  'reglement-onu',
  'rappelconso',
];

/**
 * Nature d'une source secondaire (demande de changement n° 31, acceptée par Houssem le 16/11/2026) : obligatoire pour une
 * source de catégorie « secondaire » (contrôle SOURCE-SECONDAIRE-NATURE). Seules ces natures sont admises au registre :
 *  - « document-technique » : document technique d'un constructeur ou d'un équipementier (bulletin publié par la NHTSA,
 *    fiche Hella, Bosch, base de diagnostic Ross-Tech) ;
 *  - « communication-constructeur » : communication publiée par un constructeur (programme de prise en charge…) ;
 *  - « administration » : publication d'une administration (réponse ministérielle, Service-public.fr) ;
 *  - « releve-de-prix » : prix publié par un site de réparation ou de vente de pièces (demande de changement n° 49, acceptée
 *    le 23/12/2026) : sert à une fourchette de data/couts.json et à rien d'autre, ni panne ni consigne (contrôle SOURCE-PRIX).
 * Un forum, un article de presse ou un blog n'a pas de nature admise : il n'entre pas au registre.
 */
export const NATURES_SOURCE_SECONDAIRE = ['document-technique', 'communication-constructeur', 'administration', 'releve-de-prix'] as const;
/** Nature d'une source qui ne sert qu'à un prix (fourchettes de data/couts.json). */
export const NATURE_RELEVE_DE_PRIX: NatureSourceSecondaire = 'releve-de-prix';
export type NatureSourceSecondaire = (typeof NATURES_SOURCE_SECONDAIRE)[number];

/**
 * Marques de référence des verdicts de la base voyants (docs/03, règle 10), fixées au début de l'étape 5 par la
 * demande de changement n° 3 : les six premières marques des immatriculations de voitures particulières neuves en
 * France en 2025 (PFA / AAA Data), plus Seat, ajoutée par Houssem (sa notice d'utilisation est publiée en ligne
 * par le constructeur, et elle couvre le groupe Volkswagen). Le groupe sert à ne pas compter comme indépendantes deux notices d'un même
 * groupe, souvent rédigées sur le même modèle (Peugeot et Citroën, Renault et Dacia). Aucun groupe n'ayant plus de
 * deux marques dans la liste, trois marques couvrent toujours au moins deux groupes.
 */
export const MARQUES_REFERENCE = [
  { id: 'renault', nom: 'Renault', groupe: 'renault-group' },
  { id: 'peugeot', nom: 'Peugeot', groupe: 'stellantis' },
  { id: 'dacia', nom: 'Dacia', groupe: 'renault-group' },
  { id: 'citroen', nom: 'Citroën', groupe: 'stellantis' },
  { id: 'volkswagen', nom: 'Volkswagen', groupe: 'volkswagen-group' },
  { id: 'toyota', nom: 'Toyota', groupe: 'toyota' },
  { id: 'seat', nom: 'Seat', groupe: 'volkswagen-group' },
] as const;
/** Chaque ligne de la base voyants cite les notices d'au moins MARQUES_MIN marques de référence… */
export const MARQUES_MIN = 3;
/** … appartenant à au moins GROUPES_MIN groupes différents. */
export const GROUPES_MIN = 2;

/** Longueur maximale d'un extrait cité : une courte citation, pas une reproduction de la notice. */
export const EXTRAIT_MAX = 400;
/** Longueur maximale du libellé court d'une page (fil d'Ariane, ancres, listes). */
export const LIBELLE_COURT_MAX = 45;

/** Champs calculés : jamais saisis dans une page (docs/08 §1). */
export const CHAMPS_CALCULES = ['niveau_securite', 'requete_principale', 'adresse', 'theme'] as const;
