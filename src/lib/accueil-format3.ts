// Accueil au format 3 (demande de changement n° 49, acceptée par Houssem le 23/12/2026 pour trois pages) : le lecteur touche le
// voyant qui s'est allumé, rangé par couleur parce que la couleur dit déjà s'il faut s'arrêter ; sinon, il choisit ce que fait
// la voiture, ce qu'il veut vérifier lui-même ou le code donné par le garage. Suivent qui écrit et qui vérifie, puis toutes les
// pages, par thème.
//
// Les textes sont ici, en constantes validées par Houssem avec l'accueil ; les liens, les dessins et les photos viennent du
// plan, de la base voyants et du registre des photos : jamais un lien vers une page qui n'est pas construite, et un voyant
// ajouté à la base sans place sur l'accueil fait échouer la construction. H1, title et description : src/lib/accueil.ts, les
// mêmes que dans les autres formats. Module sans dépendance à l'exécution.
import { INSECABLE, attributHtml, texteHtml } from './html.ts';
import { TITRE_ACCUEIL, ancreThemeAccueil, type DonneesAccueil } from './accueil.ts';
import { ancreLigneOutil } from './outil-voyants.ts';
import { ID_OUTIL_VOYANTS } from './plan.ts';
import { LIBELLES_PICTOGRAMMES } from './pictogrammes.ts';
import { pictogrammeDecoratif } from './composants.ts';
import { RESPONSABLE_EDITORIAL, TEXTES_FORMAT3 } from './charte.ts';
import { LIBELLES_THEMES_COURTS, ancreCas, imgPhotoFormat3, mentionFormat3, motsUnis } from './format3.ts';
import { THEMES, rangUrgence, rangVerdict, type Urgence, type Verdict } from '../schemas/listes.ts';
import type { Photo } from '../schemas/photos.ts';
import type { PageEditoriale } from '../schemas/pages.ts';

/** Un groupe de voyants de l'accueil : sa couleur, ce qu'elle demande, et ses dessins dans l'ordre d'affichage. */
export interface GroupeDeVoyants {
  couleur: 'rouge' | 'orange';
  titre: string;
  consigne: string;
  pictogrammes: readonly string[];
}

/** Les plus graves et les plus cherchés d'abord. Chaque paire couleur et dessin de la base y est une fois (voyantsDuGroupe). */
export const GROUPES_ACCUEIL: readonly GroupeDeVoyants[] = [
  {
    couleur: 'rouge',
    titre: 'Un voyant rouge',
    consigne: 'Arrêtez-vous dès que c’est sans danger, puis touchez le vôtre pour savoir quoi faire.',
    pictogrammes: ['stop', 'moteur', 'huile', 'temperature', 'batterie', 'frein', 'direction', 'adblue', 'frein-stationnement'],
  },
  {
    couleur: 'orange',
    titre: 'Un voyant orange',
    consigne: 'Garez-vous dès que c’est sans danger, puis touchez le vôtre pour savoir si vous pouvez rouler.',
    pictogrammes: ['moteur', 'huile-niveau', 'pression-pneus', 'airbag', 'abs', 'esp', 'fap', 'adblue', 'prechauffage', 'direction', 'cle-entretien', 'airbag-passager-off'],
  },
];

/**
 * Lignes de la base sans dessin à elles sur l'accueil : deux voyants allumés ensemble. Le lecteur touche l'un ou l'autre, et
 * les deux pages traitent le cas.
 */
export const LIGNES_SANS_ENTREE: readonly string[] = ['abs-et-frein'];

/** Libellés plus courts que ceux de LIBELLES_PICTOGRAMMES : trois dessins par rangée au téléphone. */
export const LIBELLES_COURTS_VOYANTS: Readonly<Record<string, string>> = {
  'pression-pneus': 'Pneus',
  'cle-entretien': 'Entretien',
  'airbag-passager-off': 'Airbag coupé',
};

/** Ce que fait la voiture, dans les mots du lecteur, et la page qui y répond. */
export const SYMPTOMES_ACCUEIL: readonly (readonly [string, string])[] = [
  ['voiture-ne-demarre-pas', 'Elle ne démarre pas'],
  ['voiture-qui-broute', 'Elle broute, elle donne des à-coups'],
  ['perte-de-puissance', 'Elle manque de puissance'],
  ['surchauffe-moteur', 'Elle chauffe'],
  ['fumee-echappement', 'Elle fume'],
  ['bruit-moteur', 'Elle fait un drôle de bruit'],
];

/** Ce que l'on vérifie soi-même : la page, le libellé, et la page dont la photo l'illustre (registre data/photos.json). */
export const VERIFICATIONS_ACCUEIL: readonly { page: string; libelle: string; photoDe: string }[] = [
  { page: 'niveau-huile', libelle: 'Le niveau d’huile', photoDe: 'niveau-huile' },
  { page: 'liquide-de-refroidissement', libelle: 'Le liquide de refroidissement', photoDe: 'liquide-de-refroidissement' },
  { page: 'pression-des-pneus', libelle: 'La pression des pneus', photoDe: 'pression-des-pneus' },
  { page: 'batterie-voiture', libelle: 'La batterie', photoDe: 'batterie-recharger' },
  { page: 'liquide-de-frein', libelle: 'Le liquide de frein', photoDe: 'liquide-de-frein' },
];

/** Rappel de saison : la page, sa photo et sa phrase, vraie toute l'année (dates et équipements de la page « loi montagne »). */
export const SAISON_ACCUEIL = {
  page: 'loi-montagne',
  titre: 'Vous montez au ski ?',
  texte: 'Du 1er novembre au 31 mars, dans les communes signalées par ce panneau, il faut quatre pneus hiver, ou des chaînes ou chaussettes à neige dans le coffre.',
  lien: 'Loi montagne : où, quand, quel équipement',
} as const;

export const TEXTES_ACCUEIL_FORMAT3 = {
  aide: 'Touchez le voyant qui s’est allumé, ou choisissez plus bas ce que fait la voiture.',
  outil: 'Tous les voyants, cas par cas',
  symptomes: 'Pas de voyant, mais…',
  verifications: 'À vérifier vous-même',
  codes: 'Le garage vous a donné un code ?',
  qui: 'Qui écrit, qui vérifie',
  /** Le nom du responsable est posé en gras à la place de « {responsable} ». */
  quiParagraphe:
    'decodauto est édité par {responsable}. Il n’est pas mécanicien : il construit et vérifie des logiciels. Une IA rédige les textes à partir des notices des constructeurs et des textes officiels. Il contrôle chaque consigne de conduite sur sa source avant de la publier.',
  quiIndependance: 'Le site ne vend rien : ni pièces, ni diagnostic, ni rendez-vous.',
  quiLien: 'La méthode en détail',
  toutes: 'Toutes les pages',
  credits: 'Photos :',
} as const;

/** Tous les textes de l'accueil qui portent une consigne, un fait ou un engagement : ce que Houssem valide avec l'accueil. */
export const textesDeLAccueil = (): string[] => [
  TEXTES_ACCUEIL_FORMAT3.aide,
  ...GROUPES_ACCUEIL.flatMap((g) => [g.titre, g.consigne]),
  ...SYMPTOMES_ACCUEIL.map(([, libelle]) => libelle),
  SAISON_ACCUEIL.titre,
  SAISON_ACCUEIL.texte,
  SAISON_ACCUEIL.lien,
  ...VERIFICATIONS_ACCUEIL.map((v) => v.libelle),
  TEXTES_ACCUEIL_FORMAT3.quiParagraphe,
  TEXTES_ACCUEIL_FORMAT3.quiIndependance,
];

export type VoyantDeLaBase = { id: string; page: string; pictogramme: string; couleur: string; verdict: Verdict; urgence: Urgence };

/** Ce que l'accueil lit d'une page construite : son format, et le voyant de chaque situation de son encadré, dans l'ordre. */
export interface EncadreDePage {
  format: number;
  voyants: readonly (string | undefined)[];
}

export const encadresDesPages = (pages: Iterable<Pick<PageEditoriale, 'id' | 'format' | 'situations'>>): Map<string, EncadreDePage> =>
  new Map([...pages].map((p) => [p.id, { format: p.format ?? 1, voyants: p.situations.map((s) => ('voyant' in s ? s.voyant : undefined)) }]));

export interface DonneesAccueilFormat3 extends DonneesAccueil {
  voyants: readonly VoyantDeLaBase[];
  plan: ReadonlyMap<string, { adresse: string }>;
  /** Pages construites : identifiant et libellé court. */
  libelles: ReadonlyMap<string, string>;
  /** Encadré de chaque page construite (encadresDesPages) : où se trouve la consigne d'un voyant. */
  encadres: ReadonlyMap<string, EncadreDePage>;
  /** Dessins de la base : nom et SVG. */
  pictogrammes: ReadonlyMap<string, string>;
  photos: ReadonlyMap<string, Photo>;
}

export interface EntreeDeGroupe {
  adresse: string;
  libelle: string;
  dessin: string;
}

/** La ligne la plus grave d'abord, comme dans l'outil (modeleOutilFormat2) ; à gravité égale, l'ordre de la base. */
const parGravite = (a: Pick<VoyantDeLaBase, 'verdict' | 'urgence'>, b: Pick<VoyantDeLaBase, 'verdict' | 'urgence'>): number => rangVerdict(b.verdict) - rangVerdict(a.verdict) || rangUrgence(b.urgence) - rangUrgence(a.urgence);

/**
 * Dessins d'un groupe, dans l'ordre d'affichage, et les voyants de la base que chacun désigne, le plus grave d'abord. Une paire couleur
 * et dessin de la base absente des groupes, ou l'inverse, est une erreur. Sert à l'accueil et à la page de tous les voyants.
 */
export function dessinsDuGroupe<V extends Omit<VoyantDeLaBase, 'page'>>(groupe: GroupeDeVoyants, voyants: readonly V[]): { pictogramme: string; siens: V[]; premier: V }[] {
  const lignes = voyants.filter((v) => v.couleur === groupe.couleur && !LIGNES_SANS_ENTREE.includes(v.id));
  const oublies = [...new Set(lignes.map((v) => v.pictogramme))].filter((p) => !groupe.pictogrammes.includes(p));
  if (oublies.length > 0) throw new Error(`accueil : voyant(s) ${groupe.couleur}(s) de la base sans place sur l'accueil (GROUPES_ACCUEIL) : ${oublies.join(', ')}`);
  return groupe.pictogrammes.map((pictogramme) => {
    const siens = lignes.filter((v) => v.pictogramme === pictogramme).sort(parGravite);
    const premier = siens[0];
    if (premier === undefined) throw new Error(`accueil : aucun voyant ${groupe.couleur} « ${pictogramme} » dans la base (GROUPES_ACCUEIL)`);
    return { pictogramme, siens, premier };
  });
}

/** Un dessin et son libellé, trois par rangée au téléphone. */
export const entreeDeDessin = (adresse: string, pictogramme: string, dessins: ReadonlyMap<string, string>): EntreeDeGroupe => {
  const libelle = LIBELLES_COURTS_VOYANTS[pictogramme] ?? LIBELLES_PICTOGRAMMES[pictogramme];
  const dessin = dessins.get(pictogramme);
  if (libelle === undefined || dessin === undefined) throw new Error(`accueil : dessin ou libellé absent pour « ${pictogramme} »`);
  return { adresse, libelle, dessin };
};

/** Un groupe de dessins à toucher, sur le fond sombre du tableau de bord. `attribut` : son repère pour les contrôles. */
export const groupeDeDessins = (g: GroupeDeVoyants, attribut: string, entrees: readonly EntreeDeGroupe[]): string =>
  `<div class="groupe ${g.couleur === 'rouge' ? 'r' : 'o'}" ${attribut}="${g.couleur}"><h2>${texteHtml(g.titre)}</h2><p class="quoi">${texteHtml(g.consigne)}</p><ul class="lampes" role="list">${entrees.map((v) => `<li><a href="${attributHtml(v.adresse)}">${pictogrammeDecoratif(v.dessin)}<span>${texteHtml(v.libelle)}</span></a></li>`).join('')}</ul></div>`;

/**
 * Voyants d'un groupe, avec leur lien : là où se lit la consigne de CE voyant. Sa page, si elle s'ouvre sur lui. Sinon, le
 * lecteur qui a touché un voyant rouge lirait d'abord la consigne d'un autre, moins prudente parfois : le lien mène à sa
 * situation dans la page (format 3), ou à sa carte dans l'outil, d'où part le lien vers la page. Le témoin STOP n'a pas de page à
 * lui : sa carte.
 */
export function voyantsDuGroupe(groupe: GroupeDeVoyants, donnees: Pick<DonneesAccueilFormat3, 'voyants' | 'plan' | 'libelles' | 'encadres' | 'pictogrammes'>): EntreeDeGroupe[] {
  const outil = donnees.libelles.has(ID_OUTIL_VOYANTS) ? donnees.plan.get(ID_OUTIL_VOYANTS)?.adresse : undefined;
  return dessinsDuGroupe(groupe, donnees.voyants).flatMap(({ pictogramme, siens, premier }): EntreeDeGroupe[] => {
    if (new Set(siens.map((v) => v.page)).size > 1) throw new Error(`accueil : le voyant ${groupe.couleur} « ${pictogramme} » mène à plusieurs pages`);
    const page = premier.page !== ID_OUTIL_VOYANTS && donnees.libelles.has(premier.page) ? donnees.plan.get(premier.page)?.adresse : undefined;
    const carte = outil !== undefined ? `${outil}#${ancreLigneOutil(premier.id)}` : undefined;
    const encadre = donnees.encadres.get(premier.page);
    const ouvreLaPage = siens.some((v) => v.id === encadre?.voyants[0]);
    const adresse = page === undefined ? carte : ouvreLaPage ? page : encadre?.format === 3 ? `${page}#${ancreCas(premier.id)}` : (carte ?? page);
    const entree = entreeDeDessin(adresse ?? '', pictogramme, donnees.pictogrammes);
    return adresse === undefined ? [] : [entree];
  });
}

/** Crédit court d'une photo : l'œuvre (lien vers sa page Commons), l'auteur, la licence (lien) et ce qui a été fait à la photo. */
const creditCourt = (photo: Photo): string =>
  `<span data-credit-photo>«\u00a0<a href="${attributHtml(photo.page_commons)}">${texteHtml(photo.titre)}</a>\u00a0», ${texteHtml(photo.auteur)}, <a href="${attributHtml(photo.url_licence)}" rel="license">${texteHtml(photo.licence)}</a>, ${texteHtml(photo.modifications)}</span>`;

const TAILLES_VIGNETTE = '(min-width: 60rem) 13rem, (min-width: 40rem) 50vw, calc(50vw - 1.4rem)';
const TAILLES_VIGNETTE_LARGE = '(min-width: 60rem) 13rem, calc(100vw - 2rem)';
const TAILLES_SAISON = '(min-width: 60rem) 34rem, calc(100vw - 2rem)';

export function accueilFormat3Html(donnees: DonneesAccueilFormat3): string {
  const adresse = (id: string): string | undefined => (donnees.libelles.has(id) ? donnees.plan.get(id)?.adresse : undefined);
  const lien = (href: string, html: string): string => `<a href="${attributHtml(href)}">${html}</a>`;
  const montrees: Photo[] = [];
  const photo = (page: string): Photo | undefined => {
    const trouvee = donnees.photos.get(page);
    if (trouvee !== undefined && !montrees.includes(trouvee)) montrees.push(trouvee);
    return trouvee;
  };

  const ouverture = [
    `<div class="ouverture sans-bande"><div class="l"><h1>${texteHtml(TITRE_ACCUEIL)}</h1>`,
    `<div><p class="signature">${mentionFormat3()}${texteHtml(TEXTES_FORMAT3.signatureAccueil)} <a href="#qui">${texteHtml(TEXTES_FORMAT3.lienSignature)}</a></p>`,
    `<p class="aide">${texteHtml(TEXTES_ACCUEIL_FORMAT3.aide)}</p></div></div></div>`,
  ].join('');

  const groupes = GROUPES_ACCUEIL.map((g) => groupeDeDessins(g, 'data-accueil-groupe', voyantsDuGroupe(g, donnees)));
  const outil = adresse(ID_OUTIL_VOYANTS);
  const combine = `<section class="combine" id="voyants" data-accueil-voyants><div class="l"><div class="deuxgroupes">${groupes.join('')}</div>${outil !== undefined ? `<p class="tout" data-accueil-outil>${lien(outil, texteHtml(TEXTES_ACCUEIL_FORMAT3.outil))}</p>` : ''}</div></section>`;

  const bloc = (titre: string, contenu: string): string => (contenu === '' ? '' : `<section class="bloc"><h2>${texteHtml(titre)}</h2>${contenu}</section>`);
  const symptomes = SYMPTOMES_ACCUEIL.flatMap(([id, libelle]) => {
    const href = adresse(id);
    return href === undefined ? [] : [`<li>${lien(href, texteHtml(libelle))}</li>`];
  });

  const photoSaison = photo(SAISON_ACCUEIL.page);
  const hrefSaison = adresse(SAISON_ACCUEIL.page);
  const saison =
    photoSaison === undefined || hrefSaison === undefined
      ? ''
      : `<section class="bloc"><div class="saison">${imgPhotoFormat3(photoSaison, TAILLES_SAISON)}<div class="dit"><h2>${texteHtml(SAISON_ACCUEIL.titre)}</h2><p>${texteHtml(SAISON_ACCUEIL.texte)}</p><p>${lien(hrefSaison, texteHtml(SAISON_ACCUEIL.lien))}</p></div></div></section>`;

  const verifications = VERIFICATIONS_ACCUEIL.flatMap((v, i) => {
    const href = adresse(v.page);
    const image = photo(v.photoDe);
    return href === undefined || image === undefined ? [] : [`<li>${lien(href, `${imgPhotoFormat3(image, i === 0 ? TAILLES_VIGNETTE_LARGE : TAILLES_VIGNETTE, 'vignette')}<span>${texteHtml(v.libelle)}</span>`)}</li>`];
  });

  // Codes défaut construits, dits par leur seul code (« Code P0420 » : « P0420 »).
  const codes = donnees.pages.flatMap((p) => (p.id.startsWith('code-') ? [`<li>${lien(p.adresse, texteHtml(p.libelle.replace(/^Code\s+/i, '')))}</li>`] : []));

  const [avant, apres] = TEXTES_ACCUEIL_FORMAT3.quiParagraphe.split('{responsable}');
  const qui = [
    `<section class="qui" id="qui"><div class="l"><h2>${texteHtml(TEXTES_ACCUEIL_FORMAT3.qui)}</h2><div>`,
    `<p>${texteHtml(avant ?? '')}<b>${texteHtml(RESPONSABLE_EDITORIAL)}</b>${texteHtml(apres ?? '')}</p>`,
    `<p>${texteHtml(TEXTES_ACCUEIL_FORMAT3.quiIndependance)}${donnees.aPropos !== undefined ? ` <span data-accueil-a-propos>${lien(donnees.aPropos.adresse, texteHtml(TEXTES_ACCUEIL_FORMAT3.quiLien))}</span>` : ''}</p>`,
    '</div></div></section>',
  ].join('');

  const colonnes = THEMES.flatMap((theme) => {
    const pages = donnees.pages.filter((p) => p.theme === theme);
    if (pages.length === 0) return [];
    const id = ancreThemeAccueil(theme);
    return [`<div data-accueil-theme="${theme}"><h3 id="${id}">${texteHtml(LIBELLES_THEMES_COURTS[theme])}</h3><ul aria-labelledby="${id}">${pages.map((p) => `<li>${lien(p.adresse, texteHtml(p.libelle))}</li>`).join('')}</ul></div>`];
  });
  const credits = montrees.length === 0 ? '' : `<p class="credits">${texteHtml(TEXTES_ACCUEIL_FORMAT3.credits)} ${montrees.map(creditCourt).join(`${INSECABLE}; `)}.</p>`;
  const toutes = colonnes.length === 0 ? '' : `<section class="toutes"><div class="l"><h2>${texteHtml(TEXTES_ACCUEIL_FORMAT3.toutes)}</h2><div class="cols" data-accueil-pages>${colonnes.join('')}</div>${credits}</div></section>`;

  const html = [
    ouverture,
    combine,
    '<div class="l">',
    bloc(TEXTES_ACCUEIL_FORMAT3.symptomes, symptomes.length === 0 ? '' : `<ul class="symptomes" role="list">${symptomes.join('')}</ul>`),
    saison,
    bloc(TEXTES_ACCUEIL_FORMAT3.verifications, verifications.length === 0 ? '' : `<ul class="photos" role="list">${verifications.join('')}</ul>`),
    bloc(TEXTES_ACCUEIL_FORMAT3.codes, codes.length === 0 ? '' : `<ul class="codes" role="list">${codes.join('')}</ul>`),
    '</div>',
    qui,
    toutes,
  ].join('');
  return motsUnis(html);
}
