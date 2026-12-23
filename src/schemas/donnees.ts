import { z } from 'astro/zod';
import {
  CATEGORIES_SOURCE,
  NATURES_SOURCE_SECONDAIRE,
  COULEURS_VOYANT,
  THEMES_AVEC_SOCLE,
  TYPES_AVEC_SOCLE,
  URGENCES,
  VAGUES,
  VERDICTS,
} from './listes.ts';
import { citationSchema, dateIso, hashHex, identifiant, texte } from './briques.ts';
import { AFFICHAGES_AUTOMATIQUES, FOURCHETTE_SOURCES_MIN, FOURCHETTES_EUROS, TRANCHES_COUT } from './cout.ts';

// ---------------------------------------------------------------------------------------------
// Fichiers de données : data/plan-du-site.json (étape 4), data/voyants.json (étape 5, base voyants),
// data/sources.json (étape 5, registre des sources). Ils sont vides tant que leur étape n'est pas faite.
// ---------------------------------------------------------------------------------------------

const adresse = z
  .string()
  .regex(/^\/([a-z0-9-]+\/)*$/, "l'adresse commence et se termine par « / » (minuscules, chiffres, tirets)");

/**
 * Une ligne du plan du site = une page. C'est la clé (id) avec les pages éditoriales.
 * Le plan est la référence du maillage (docs/08) : `parent` (page mère, reprise dans l'adresse et le fil d'Ariane ;
 * la page mère affiche ses enfants) et `liens` (pages liées, chaque paire déclarée une seule fois, le retour est
 * calculé). Contrôles de cohérence : src/lib/plan.ts ; couverture des mots-clés : src/lib/porte-plan.ts.
 */
export const planDuSiteSchema = z
  .strictObject({
    id: identifiant,
    type: z.enum(TYPES_AVEC_SOCLE),
    theme: z.enum(THEMES_AVEC_SOCLE),
    vague: z.enum(VAGUES),
    adresse,
    requete_principale: texte.optional(),
    mots_cles: z.array(texte),
    parent: identifiant.optional(),
    liens: z.array(identifiant).min(1).optional(),
  })
  .superRefine((ligne, ctx) => {
    if (ligne.type !== 'socle' && ligne.requete_principale === undefined) {
      ctx.addIssue({
        code: 'custom',
        path: ['requete_principale'],
        message: 'requete_principale est obligatoire hors socle',
        params: { regle: 'R7-CHAMP-MANQUANT' },
      });
    }
    if (ligne.type !== 'socle' && ligne.mots_cles.length === 0) {
      ctx.addIssue({
        code: 'custom',
        path: ['mots_cles'],
        message: 'une page éditoriale est rattachée à au moins un mot-clé',
        params: { regle: 'R7-CHAMP-MANQUANT' },
      });
    }
  });
export type PlanDuSite = z.infer<typeof planDuSiteSchema>;

/**
 * Registre des sources. Une source est de première main selon sa catégorie (voir listes.ts).
 * `marque` (identifiant, ex. « peugeot ») et `modele` (ex. « 208, édition 01-20 ») : pour une notice constructeur
 * seulement ; la marque est obligatoire, elle sert à compter les marques de chaque verdict (règle 10 de docs/03).
 */
export const sourceSchema = z
  .strictObject({
    id: identifiant,
    titre: texte,
    editeur: texte,
    categorie: z.enum(CATEGORIES_SOURCE),
    url: z.url({ protocol: /^https$/ }),
    date_consultation: dateIso,
    marque: identifiant.optional(),
    modele: texte.optional(),
    // Source secondaire : sa nature, obligatoire (demande de changement n° 31 ; NATURES_SOURCE_SECONDAIRE). Texte libre
    // vérifié ci-dessous, pour que toute valeur hors liste porte le code SOURCE-SECONDAIRE-NATURE.
    nature: texte.optional(),
  })
  .superRefine((source, ctx) => {
    if (source.categorie === 'secondaire' && source.nature === undefined) {
      ctx.addIssue({ code: 'custom', path: ['nature'], message: `une source secondaire indique sa nature (${NATURES_SOURCE_SECONDAIRE.join(', ')}) : un forum, un article de presse ou un blog n'entre pas au registre`, params: { regle: 'SOURCE-SECONDAIRE-NATURE' } });
    } else if (source.categorie === 'secondaire' && !(NATURES_SOURCE_SECONDAIRE as readonly string[]).includes(source.nature ?? '')) {
      ctx.addIssue({ code: 'custom', path: ['nature'], message: `nature « ${source.nature} » non admise : ${NATURES_SOURCE_SECONDAIRE.join(', ')} (un forum, un article de presse ou un blog n'entre pas au registre)`, params: { regle: 'SOURCE-SECONDAIRE-NATURE' } });
    } else if (source.categorie !== 'secondaire' && source.nature !== undefined) {
      ctx.addIssue({ code: 'custom', path: ['nature'], message: 'la nature ne se donne que pour une source secondaire', params: { regle: 'SOURCE-SECONDAIRE-NATURE' } });
    }
    if (source.categorie === 'notice-constructeur' && source.marque === undefined) {
      ctx.addIssue({ code: 'custom', path: ['marque'], message: 'une notice constructeur indique sa marque', params: { regle: 'R7-CHAMP-MANQUANT' } });
    }
    if (source.categorie !== 'notice-constructeur' && (source.marque !== undefined || source.modele !== undefined)) {
      ctx.addIssue({ code: 'custom', path: ['marque'], message: 'marque et modèle ne se donnent que pour une notice constructeur', params: { regle: 'R7-FORMAT' } });
    }
  });
export type Source = z.infer<typeof sourceSchema>;

/**
 * Base voyants : seule source des couleurs, verdicts, urgences, actions et sources des voyants
 * (docs/03 règle 6). Une ligne = un voyant dans un état donné (ex. « voyant moteur orange fixe »).
 *  - `page` : l'unique page à laquelle le voyant est rattaché (docs/08 §3 règle 1) ;
 *  - `pictogramme` : nom du dessin src/pictogrammes/<pictogramme>.svg, partagé par les états d'un même symbole ;
 *  - `citations` : les sources citées avec leur page ou section, leur extrait et le niveau tiré de chaque notice.
 *    Les notices d'au moins MARQUES_MIN marques de référence, de GROUPES_MIN groupes, sont citées ; le verdict le
 *    plus prudent l'emporte (docs/03 règle 10) ;
 *  - `ecart_marques` : obligatoire quand les citations ne donnent pas toutes le même niveau ; dit l'écart au lecteur ;
 *  - `ecart_court` : la ligne d'écart du format 2 (25 mots au plus avec son lien, marques plus et moins strictes nommées ;
 *    demande de changement n° 30, règle 2b), validée avec la ligne ;
 *  - `validation` : empreinte de la ligne validée par Houssem (voir src/lib/empreinte.ts).
 */
export const voyantBaseSchema = z.strictObject({
  id: identifiant,
  nom: texte,
  couleur: z.enum(COULEURS_VOYANT),
  categorie: texte,
  page: identifiant,
  pictogramme: identifiant,
  situation: texte,
  verdict: z.enum(VERDICTS),
  urgence: z.enum(URGENCES),
  action: texte,
  citations: z.array(citationSchema).min(1),
  ecart_marques: texte.optional(),
  ecart_court: texte.optional(),
  validation: hashHex,
});
export type VoyantBase = z.infer<typeof voyantBaseSchema>;

/**
 * Données du coût probable (data/couts.json, demande de changement n° 6 ; structure dans src/schemas/cout.ts) :
 *  - `pieces` : liste fermée des pièces et opérations, avec leur tranche ; une fourchette en euros facultative,
 *    tirée d'au moins FOURCHETTE_SOURCES_MIN sources d'éditeurs différents, datée (`releve_le`) ; `pages`, si elle est
 *    donnée, la réserve à ces pages (essai de la demande de changement n° 49) ;
 *  - `montants` : montants fixés par un texte officiel (au moins une source de Légifrance), datés et revérifiés ;
 *    `automatique` : affiché de lui-même sur les pages concernées (verdict d'arrêt pour le dépannage) ;
 *    `consigne` : consigne de sécurité affichée sous le montant (demande de changement n° 39 : dépannage sur autoroute),
 *    chaque geste tiré d'une source de première main, CONSIGNE_MOTS_MAX mots au plus (cout.ts ; contrôles DEPANNAGE-*
 *    de src/lib/controle.ts, lireCouts) ;
 *  - `prises_en_charge` : mentions de prise en charge possible (garantie légale…), même forme que les montants.
 * `validation` : empreinte du texte validé par Houssem (src/lib/empreinte.ts, empreinteTexteDeCout).
 */
export const pieceSchema = z.strictObject({
  id: identifiant,
  libelle: texte,
  tranche: z.enum(TRANCHES_COUT),
  fourchette: z
    .strictObject({
      valeur: z.enum(FOURCHETTES_EUROS),
      sources: z.array(identifiant).min(FOURCHETTE_SOURCES_MIN),
      releve_le: dateIso,
      // Pages qui affichent la fourchette, si elle ne vaut pas encore pour toutes (demande de changement n° 49).
      pages: z.array(identifiant).min(1).optional(),
    })
    .optional(),
});
export type Piece = z.infer<typeof pieceSchema>;

const champsTexteDeCout = {
  id: identifiant,
  texte,
  sources: z.array(identifiant).min(1),
  // Date d'entrée en vigueur du texte qui fixe le montant (affichée avec lui), s'il y en a une.
  en_vigueur_le: dateIso.optional(),
  verifie_le: dateIso,
  reverifier_apres_jours: z.number().int().min(1).max(366),
  validation: hashHex.optional(),
};
/** Consigne de sécurité d'un montant (demande de changement n° 39) : texte affiché sous le montant, et ses sources. */
export const consigneDeMontantSchema = z.strictObject({ texte, sources: z.array(identifiant).min(1) });
export const montantSchema = z.strictObject({ ...champsTexteDeCout, automatique: z.enum(AFFICHAGES_AUTOMATIQUES).optional(), consigne: consigneDeMontantSchema.optional() });
export type Montant = z.infer<typeof montantSchema>;
export const priseEnChargeSchema = z.strictObject(champsTexteDeCout);
export type PriseEnCharge = z.infer<typeof priseEnChargeSchema>;

/** Enveloppe de data/couts.json ; chaque liste est lue ligne par ligne (erreurs localisées). */
export const coutsSchema = z.strictObject({
  pieces: z.array(z.unknown()),
  montants: z.array(z.unknown()),
  prises_en_charge: z.array(z.unknown()),
});

export { dateIso };
