import { z } from 'astro/zod';
import { identifiant, texte } from './briques.ts';

// ---------------------------------------------------------------------------------------------
// Format 3 (demande de changement n° 49, acceptée par Houssem le 23/12/2026 pour trois pages : accueil, voyant moteur,
// niveau d'huile ; étendu à toutes les pages, par lots, par la demande n° 51, acceptée dans son principe le 30/12/2026).
// Champ unique `format3` d'une page éditoriale : les textes que ce format affiche et qui portent une consigne. Rien n'y fixe un niveau : chaque cas désigne une ligne de l'encadré (`situations`), dont le verdict, l'urgence
// et les citations viennent de la base voyants ou de la page ; les contrôles FORMAT3-* (src/lib/controle-format3.ts)
// comparent les textes à ces niveaux. L'objet entier entre dans l'empreinte validée par Houssem (src/lib/empreinte.ts).
// ---------------------------------------------------------------------------------------------

/**
 * Où un cas s'affiche : `haut`, sous le titre (page voyant) ; `jauge-bas`, `jauge-correct` et `jauge-haut`, les trois
 * lectures de la jauge (page fluide) ; `voyant`, la partie sur les voyants liés (marqueur {{voyants}}) ; `question`, une
 * question des lecteurs, son titre et sa réponse (marqueur {{cas:<ligne>}}).
 */
export const PLACES_CAS = ['haut', 'jauge-bas', 'jauge-correct', 'jauge-haut', 'voyant', 'question'] as const;
export type PlaceCas = (typeof PLACES_CAS)[number];

/**
 * État du voyant auquel répond la consigne d'une voiture, dans les mots du lecteur. Les cinq premiers se lisent sur le voyant de
 * la base (nom, couleur, témoin STOP) ; les suivants nomment un seul voyant ou une seule situation saisie, listés dans
 * ETATS_NOMMES (src/lib/controle-format3.ts). « STOP » : le témoin STOP (ligne « stop » de la base).
 */
export const LIBELLES_CONSIGNE = [
  'Fixe',
  'Clignote',
  'Orange',
  'Rouge',
  'STOP',
  'Niveau bas',
  'Révision',
  'Plaquettes',
  'Frein à main',
  'Réserve',
  'Défaut',
  'À 0 km',
  'Seul',
  'Avec le voyant moteur',
  "S'éteint",
  'Allumé',
  'OFF',
  'ABS et frein',
  'ABS seul',
  'ESP fixe',
  'ESP clignote',
  'Clignote, puis fixe',
] as const;
export type LibelleConsigne = (typeof LIBELLES_CONSIGNE)[number];
/** Mêmes états pour « Une autre voiture » : sa notice n'est pas lue, elle peut avoir l'un ou l'autre des deux signaux rouges. */
export const LIBELLES_AUTRE = [...LIBELLES_CONSIGNE.filter((l): l is Exclude<LibelleConsigne, 'STOP'> => l !== 'STOP'), 'Rouge ou STOP'] as const;
export type LibelleAutre = Exclude<LibelleConsigne, 'STOP'> | 'Rouge ou STOP';

/**
 * Ce qui s'affiche à la place d'un prix, quand aucun relevé de deux éditeurs ne permet d'en donner un. « gratuit », « rien à
 * payer » et « le prix du bidon » : ce qui se fait soi-même, sans garage (PRIX_SANS_GARAGE, contrôle FORMAT3-PRIX).
 */
export const PRIX_SANS_MONTANT = ['selon la voiture', 'selon la panne', 'le plein', 'gratuit', 'gratuit ou presque', 'rien à payer', 'le prix du bidon'] as const;
export type PrixSansMontant = (typeof PRIX_SANS_MONTANT)[number];
export const PRIX_SANS_GARAGE: readonly PrixSansMontant[] = ['gratuit', 'gratuit ou presque', 'rien à payer', 'le prix du bidon'];

/** Situations au plus sous le titre d'une page voyant : la charte graphique en dessine une à quatre. */
export const CAS_HAUT_MAX = 4;

/** Voitures au plus sur une page : la feuille de style n'affiche que les dix premiers choix, « Une autre voiture » compris. */
export const VOITURES_MAX = 9;

/** Rang d'une ligne de l'encadré (`situations`), à partir de 1. */
const rangDeLigne = z.number().int().min(1);

/** Page d'une source lue pour un texte de ce format, ajoutée à « Sources ». */
export const renvoiSchema = z.strictObject({ source: identifiant, page: texte });
export type Renvoi = z.infer<typeof renvoiSchema>;

/** Voyant allumé dessiné à côté d'une situation : celui de la base, ou un dessin de src/pictogrammes et sa couleur. */
export const lampeSchema = z.union([
  z.strictObject({ voyant: identifiant }),
  z.strictObject({ pictogramme: identifiant, couleur: z.enum(['orange', 'rouge']), clignote: z.boolean().optional() }),
]);
export type Lampe = z.infer<typeof lampeSchema>;

/**
 * Dessin au trait d'une situation sans voyant : l'organe où l'on sent la panne, ou ce que l'on regarde (page panne, tutoriel, dossier,
 * fluide, pneus et obligations ; dessins : src/lib/format3-dessins.ts). Il ne dit jamais la gravité.
 */
export const DESSINS_ORGANE = [
  ...(['volant', 'pedale', 'moteur', 'cle', 'batterie', 'batterie-abimee', 'cables', 'echappement', 'capot', 'bocal', 'carburant', 'jauge', 'cadran', 'froid', 'rappel'] as const),
  ...(['bocal-bas', 'bocal-vide', 'bocal-baisse', 'goutte', 'bidon', 'bidon-doute', 'notice', 'notice-non'] as const),
  ...(['pneu', 'pneu-hiver', 'chaines', 'panneau-chaines', 'pneu-use', 'pneu-abime', 'trottoir', 'pv-s', 'pv-r', 'calendrier', 'calendrier-passe', 'sablier'] as const),
] as const;
export type DessinOrgane = (typeof DESSINS_ORGANE)[number];

export const casSchema = z.strictObject({
  place: z.enum(PLACES_CAS),
  // Ligne de l'encadré que le cas affiche ; absente seulement du cas « correct » de la jauge, qui n'alerte de rien.
  ligne: rangDeLigne.optional(),
  // Un ou deux voyants, quand la situation n'est pas un voyant de la base ou en montre deux ; sinon, celui de sa ligne.
  lampes: z.array(lampeSchema).min(1).max(2).optional(),
  // Situation sans voyant : ce que l'on regarde ou ce que l'on sent, au trait.
  dessin: z.enum(DESSINS_ORGANE).optional(),
  titre: texte,
  // La phrase affichée en grand : ce qu'il faut faire.
  consigne: texte,
  suite: texte,
  // Lien à la fin de la suite, et son libellé : vers une partie de la page (« vers », son titre : choix de la voiture, ou titre du texte), ou
  // vers le choix de la voiture d'une page de voyant liée dans le plan (« page »), quand c'est elle qui donne la consigne de chaque voiture.
  lien: z.union([z.strictObject({ vers: texte, libelle: texte }), z.strictObject({ page: identifiant, libelle: texte })]).optional(),
});
export type Cas = z.infer<typeof casSchema>;

/**
 * Consigne d'une voiture ; sans `texte`, la notice ne décrit pas ce cas et la page affiche la phrase fixe prévue. `voir` : sa notice
 * décrit ce cas avec un autre voyant allumé en même temps ; la page envoie à la ligne de cette voiture qui en parle.
 */
export const consigneDeVoitureSchema = z.strictObject({ ligne: rangDeLigne, libelle: z.enum(LIBELLES_CONSIGNE), texte: texte.optional(), voir: rangDeLigne.optional() });
export const voitureSchema = z.strictObject({
  id: identifiant,
  notice: identifiant,
  marque: texte,
  modele: texte,
  // Pages lues, affichées sous le nom de la voiture (« pages 13 et 15 ») ; la génération et l'édition viennent du registre.
  releve: texte,
  consignes: z.array(consigneDeVoitureSchema).min(1),
});
export type Voiture = z.infer<typeof voitureSchema>;

/**
 * « Une autre voiture » : ce que le lecteur doit savoir (sa notice n'est pas lue), la consigne la plus prudente pour chaque
 * situation de l'encadré, celle de la base, puis quoi faire sans notice.
 */
export const autreVoitureSchema = z.strictObject({
  introduction: texte,
  consignes: z.array(z.strictObject({ ligne: rangDeLigne, libelle: z.enum(LIBELLES_AUTRE), texte })).min(1),
  fin: texte,
});

/**
 * Un voyant de la liste (page outil) : son nom dans les mots du lecteur et ce qu'il veut dire. Sa consigne et la suite viennent de la page
 * qui traite ce voyant (casDesVoyants, src/lib/outil-format3.ts) : elles ne s'écrivent ici que si cette page n'existe pas (STOP), ou,
 * pour la suite, si celle de la page renvoie à la situation voisine, qui n'est pas à côté dans la liste (contrôle FORMAT3-TOUS-VOYANTS).
 */
export const ligneDeListeSchema = z.strictObject({ voyant: identifiant, titre: texte, sens: texte, consigne: texte.optional(), suite: texte.optional() });
export type LigneDeListe = z.infer<typeof ligneDeListeSchema>;

export const gesteSchema = z.strictObject({
  titre: texte,
  texte,
  // Temps d'attente par voiture : l'élément unique « tableau » d'une page fluide au format 3. Les voitures sont celles des
  // notices citées (`renvois`) : leur nom vient du registre des sources, jamais écrit ici.
  attente: z.array(z.strictObject({ duree: texte, renvois: z.array(renvoiSchema).min(1) })).min(1).optional(),
});

export const format3Schema = z
  .strictObject({
    // Voyant de la base qui donne à la bande du titre sa couleur et son dessin ; par défaut, celui de la première situation.
    enseigne: identifiant.optional(),
    // Page d'un code défaut : ce que veut dire le code, en une phrase, sous la signature. Aucune consigne.
    en_clair: texte.optional(),
    cas: z.array(casSchema),
    // Page outil : tous les voyants de la base, un groupe par couleur, dans l'ordre d'affichage ; `aide`, la phrase sous la signature.
    liste: z.strictObject({ aide: texte, groupes: z.array(z.strictObject({ couleur: z.enum(['rouge', 'orange']), titre: texte, voyants: z.array(ligneDeListeSchema).min(1) })).min(1) }).optional(),
    voitures: z.strictObject({ titre: texte, introduction: texte, liste: z.array(voitureSchema).min(2).max(VOITURES_MAX), autre: autreVoitureSchema }).optional(),
    gestes: z.strictObject({ titre: texte, materiel: texte, liste: z.array(gesteSchema).min(2) }).optional(),
    lecture: z.strictObject({ titre: texte }).optional(),
    // Phrase sous le tableau des pannes (marqueur {{pannes}}) : d'où viennent les prix.
    note_prix: texte.optional(),
    // Sommaire « Sur cette page » : titre de la section (H2), libellé court affiché.
    sommaire: z.array(z.strictObject({ vers: texte, libelle: texte })).min(1),
    // « À lire ensuite » : libellé, dans les mots du lecteur, de chaque page liée dans le plan et construite.
    ensuite: z.record(identifiant, texte),
    renvois: z.array(renvoiSchema).min(1).optional(),
  })
  .superRefine((f, ctx) => {
    const signaler = (chemin: (string | number)[], message: string): void => {
      ctx.addIssue({ code: 'custom', path: chemin, message, params: { regle: 'FORMAT3-CHAMP' } });
    };
    // Page outil : la liste donne la situation de l'encadré avec tous les autres voyants, il n'y a pas de cas à part.
    if ((f.liste !== undefined) === (f.cas.length > 0)) signaler(['cas'], 'une page a ses situations (« cas »), ou la liste de tous les voyants (« liste », page outil), jamais les deux');
    f.cas.forEach((c, i) => {
      if (c.place === 'jauge-correct' ? c.ligne !== undefined : c.ligne === undefined) {
        signaler(['cas', i, 'ligne'], c.place === 'jauge-correct' ? 'le cas « correct » de la jauge n\'affiche aucune ligne de l\'encadré' : 'un cas désigne la ligne de l\'encadré qu\'il affiche (« ligne »)');
      }
    });
    const jauges = (['jauge-bas', 'jauge-correct', 'jauge-haut'] as const).map((p) => f.cas.filter((c) => c.place === p).length);
    if (f.lecture !== undefined ? jauges.some((n) => n !== 1) : jauges.some((n) => n !== 0)) {
      signaler(['lecture'], 'la lecture de la jauge a son titre (« lecture ») et ses trois cas, une fois chacun : jauge-bas, jauge-correct, jauge-haut');
    }
    if (f.cas.filter((c) => c.place === 'haut').length > CAS_HAUT_MAX) signaler(['cas'], `${CAS_HAUT_MAX} situations au plus sous le titre (place « haut ») : au-delà, le dessin est à prévoir dans la charte graphique`);
    // Une situation sans voyant porte un dessin au trait ; la page n'a pas alors de choix de la voiture.
    f.cas.forEach((c, i) => {
      if (c.dessin !== undefined && (c.lampes !== undefined || c.place !== 'haut')) signaler(['cas', i, 'dessin'], 'un dessin d\'organe va avec une situation de place « haut », sans « lampes »');
    });
    const meneAuChoix = f.cas.some((c) => c.dessin !== undefined || (c.lien !== undefined && 'page' in c.lien));
    if (f.voitures === undefined && !meneAuChoix && f.cas.some((c) => c.place === 'haut')) signaler(['voitures'], 'une page qui s\'ouvre sur un voyant (cas « haut ») donne la consigne de chaque voiture (« voitures »), ou mène à la page du voyant qui la donne (« lien », « page »)');
    const ids = f.voitures?.liste.map((v) => v.id) ?? [];
    if (new Set(ids).size !== ids.length) signaler(['voitures', 'liste'], 'une voiture n\'est donnée qu\'une fois');
  });
export type Format3 = z.infer<typeof format3Schema>;
