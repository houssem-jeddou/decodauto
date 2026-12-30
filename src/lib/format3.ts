// ---------------------------------------------------------------------------------------------
// Format 3 (demande de changement n° 49, acceptée par Houssem le 23/12/2026 pour trois pages : accueil, voyant moteur,
// niveau d'huile ; étendu à toutes les pages, par lots, par la demande n° 51, travaux/etape-12/) : en-tête, menu et pied, page
// voyant et page fluide. Feuille de style : src/styles/charte-c.css. L'accueil est dans src/lib/accueil-format3.ts.
//
// Ce qui change par rapport au format 2 : la page n'est plus une suite d'encadrés. Le voyant allumé et la phrase qui dit
// quoi faire viennent en premier, puis la consigne de la notice de la voiture choisie, puis les réponses. Ce qui ne change
// pas : chaque situation de l'encadré est affichée, avec son niveau (`data-verdict`, `data-urgence`) tiré de la base voyants
// ou de la page ; les extraits des notices sont donnés mot pour mot ; rien n'est caché au lecteur sans que ce soit dit.
//
// Ordre d'une page voyant : fil d'Ariane et H1 dans la bande de la couleur du voyant · signature (mention IA) · situations,
// puis la consigne sur autoroute · photo ou illustration · choix de la voiture · sommaire · texte rédigé (avec le tableau
// des pannes, élément unique) · à lire ensuite · extraits des notices · sources.
// Ordre de la page « niveau d'huile » : fil d'Ariane, H1, signature, réponse directe, photo · les gestes (étapes du tutoriel, avec
// les temps d'attente par voiture, élément unique) · lecture de la jauge (situations) · sommaire · texte rédigé (avec les
// voyants liés) · à lire ensuite · extraits · sources. Les autres types de page ont leur modèle dans leur fichier : code
// (format3-code.ts), panne et dossier (format3-panne.ts), fluide, pneus et obligations (format3-reponse.ts), tous les voyants
// (outil-format3.ts).
//
// Module sans dépendance à l'exécution : tout est reçu en paramètre ; une donnée manquante ou incohérente fait échouer la
// construction. Contrôles : src/lib/controle-format3.ts (FORMAT3-*).
// ---------------------------------------------------------------------------------------------
import { INSECABLE, attributHtml, decoderEntites, texteHtml, typographier } from './html.ts';
import {
  IDENTIFIANTS,
  adresseMethode,
  ancreNotices,
  cheminDAriane,
  elementsDesSources,
  filDAriane,
  lienSignalement,
  nomCompletNotice,
  nomCourtSource,
  pictogrammeDecoratif,
  sourcesDeLaLigne,
  type SourceDuRegistre,
} from './composants.ts';
import { ANCRE_CONFIDENTIALITE, LIBELLE_LIEN_CONFIDENTIALITE, LIBELLE_SIGNALER_ERREUR, MENTION_EN_TETE, RESPONSABLE_EDITORIAL, TEXTES_FORMAT3 } from './charte.ts';
import { ADRESSE_SIGNALEMENT, NOM_DU_SITE } from './site.ts';
import { logoEnLigne } from './marque.ts';
import { dateAffichee, fourchetteAffichee, type CoutResolu, type TexteDeCout } from './cout.ts';
import { coutDeLaPage, resoudreLignes, sourcesDeLaPageCitees, type LigneResolue } from './calcul.ts';
import { CLASSE_CITATION_NOTICE, citation } from './tableau-notices.ts';
import { emplacementPub } from './emplacements-pub.ts';
import { indexerPlan } from './plan.ts';
import { FORMAT2, horsDessins, illustrationEnLigne, insecableApresPage, pageCourte, panneauxDuTexte, rolesDuTableau, titresH2, type PageDuMenu } from './format2.ts';
import { dimensionsDessin, imgIllustration } from './images-fichiers.ts';
import { emplacementsSansRedite } from './pages-citees.ts';
import { LARGEURS_PHOTOS, LARGEUR_PHOTO_DEFAUT, LARGEUR_PHOTO_DONNEES, adressePhoto, creditPhoto, hauteurPhoto, legendePhoto } from './photos.ts';
import { LIBELLES_FOURCHETTES } from '../schemas/cout.ts';
import { THEMES, type Theme } from '../schemas/listes.ts';
import type { DonneesSite } from './gabarit.ts';
import { CAS_HAUT_MAX, type Cas, type Format3, type Lampe, type PlaceCas, type Renvoi, type Voiture } from '../schemas/format3.ts';
import type { PageEditoriale } from '../schemas/pages.ts';
import type { Photo } from '../schemas/photos.ts';

/** Ancre de la partie « votre voiture » d'une page voyant ; aussi la cible des anciens liens vers le tableau des notices. */
export const ID_VOITURES = 'da-votre-voiture';
export const ID_GESTES = 'da-gestes';
export const ID_LECTURE = 'da-lecture';
/** Montant fixé par un texte qui s'affiche avec sa consigne de sécurité : le dépannage sur autoroute (data/couts.json). */
export const MONTANT_AUTOROUTE = 'depannage-autoroute';
/** Ancre d'une situation reprise de la base : l'accueil y mène le lecteur qui a touché ce voyant (src/lib/accueil-format3.ts). */
export const ancreCas = (voyant: string): string => `da-cas-${voyant}`;
/** Ligne de la base du témoin STOP : ses citations s'ajoutent quand la consigne d'une voiture porte ce libellé. */
export const VOYANT_STOP = 'stop';

/** Titres des thèmes dans le menu et sur l'accueil, en un ou deux mots. */
export const LIBELLES_THEMES_COURTS: Readonly<Record<Exclude<Theme, 'socle'>, string>> = {
  'alertes-et-codes': 'Voyants et codes',
  'pannes-et-symptomes': 'Pannes',
  'niveaux-et-fluides': 'Niveaux',
  'pneus-et-obligations': 'Pneus et obligations',
};

/** Libellés fixes du format 3 qui ne portent ni consigne, ni engagement de transparence (ceux-là sont dans charte.ts). */
export const FORMAT3 = {
  navigation: 'Toutes les pages',
  navigationTelephone: 'Toutes les pages, par thème',
  menu: 'Menu',
  acces: 'Voyants',
  aPropos: 'À propos',
  piedAPropos: 'Qui écrit, qui vérifie',
  choix: 'Votre voiture',
  autreVoiture: 'Une autre voiture',
  autreGeneration: 'ou une autre génération',
  releve: 'Relevé dans la notice :',
  colonnesPannes: ['Panne', 'À savoir', 'Prix'],
  // Page informative : ce que l'on paie n'est pas une panne (une vidange, un contrôle technique).
  colonneDepense: 'Dépense',
  attente: 'Temps d’attente avant de lire la jauge, par voiture',
  noticesLues: 'Notices lues :',
  sommaire: 'Sur cette page',
  ensuite: 'À lire ensuite',
  // Titre des extraits repliés, selon ce que citent les situations (titreDesExtraits) : des notices, des textes officiels, ou les deux.
  extraits: 'Ce que dit chaque notice, mot pour mot',
  extraitsTextes: 'Ce que dit chaque texte officiel, mot pour mot',
  extraitsMeles: 'Ce que dit chaque source, mot pour mot',
  sources: 'Sources',
  relu: 'Notices et textes relus le',
  signalerSources: 'Signaler une erreur sur cette page',
} as const;

/** Au-delà de ce nombre de pages, la liste d'un thème s'affiche en deux colonnes dans le menu d'ordinateur. */
export const PAGES_UNE_COLONNE = 9;

/**
 * Places de la photo d'une page, par classe de sa figure, avec leur `sizes`. `vue` : bandeau du voyant, moitié droite sur
 * ordinateur ; au téléphone, elle suit les situations, hors du premier écran, et se charge en différé. `photo` : page « niveau
 * d'huile », sous la réponse, dans le premier écran du téléphone ; image principale de la page, chargée la première
 * (IMAGE-CHARGEMENT). `dessous` : page informative, même place sur ordinateur, sous les situations au téléphone, donc en différé.
 * L'image est la principale si et seulement si elle précède la première situation (PHOTO-RENDU). `texte` : l'illustration d'une page qui a
 * une photo, posée dans le texte rédigé (« {{illustration}} ») ; sa largeur est limitée, pour que ses mots ne dépassent pas les titres.
 */
export const PLACES_PHOTO = {
  vue: { classe: 'vue', tailles: '(min-width: 60rem) 45vw, 100vw', principale: false },
  photo: { classe: 'photo', tailles: '(min-width: 60rem) 26rem, calc(100vw - 2rem)', principale: true },
  dessous: { classe: 'photo dessous', tailles: '(min-width: 60rem) 26rem, calc(100vw - 2rem)', principale: false },
  texte: { classe: 'photo dans-texte', tailles: '(min-width: 32rem) 30rem, calc(100vw - 2rem)', principale: false },
} as const;

/** Le texte rédigé d'une page, références remplacées (modeles.ts, texteRedige), reçu en paramètre : pas de cycle d'imports. */
export type RenduDuTexte = (corpsHtml: string) => { html: string; citations: readonly { source: string; emplacement: string }[] };

const echec = (page: Pick<PageEditoriale, 'id'>, message: string): never => {
  throw new Error(`page « ${page.id} » au format 3 : ${message}`);
};

const majusculeInitiale = (texte: string): string => texte.charAt(0).toUpperCase() + texte.slice(1);

// ---- En-tête et pied --------------------------------------------------------------------------------------

/**
 * En-tête : le nom du site, puis, sur ordinateur, un menu déroulant par thème ; au téléphone, un lien direct vers les voyants
 * et un seul menu, en volets. Les deux formes listent les mêmes pages que l'accueil (`pagesListees`, générées depuis le
 * plan) ; la feuille de style n'affiche que l'une des deux. Aucun script : des `details`.
 */
export function enteteFormat3(entree: { pages: readonly PageDuMenu[]; adressePage?: string | undefined; aPropos?: string | undefined }): string {
  const themes = THEMES.flatMap((theme) => {
    const pages = entree.pages.filter((p) => p.theme === theme);
    if (pages.length === 0) return [];
    const liens = pages.map((p) => `<li><a href="${attributHtml(p.adresse)}"${p.adresse === entree.adressePage ? ' aria-current="page"' : ''}>${texteHtml(p.libelle)}</a></li>`).join('');
    const titre = texteHtml(LIBELLES_THEMES_COURTS[theme]);
    const ouvert = pages.some((p) => p.adresse === entree.adressePage);
    return [
      {
        colonne: `<details name="nav" data-menu-colonne="${theme}"><summary>${titre}</summary><ul${pages.length > PAGES_UNE_COLONNE ? ' class="deux-col"' : ''}>${liens}</ul></details>`,
        volet: `<details name="volet" data-menu-theme="${theme}"${ouvert ? ' open' : ''}><summary>${titre}<span>${pages.length}<span class="vh">${pages.length > 1 ? ' pages' : ' page'}</span></span></summary><ul>${liens}</ul></details>`,
      },
    ];
  });
  const aPropos = entree.aPropos !== undefined ? `<a href="${attributHtml(entree.aPropos)}"${entree.aPropos === entree.adressePage ? ' aria-current="page"' : ''}>${texteHtml(FORMAT3.aPropos)}</a>` : '';
  const nav = themes.length > 0 ? `<nav class="nav" aria-label="${attributHtml(FORMAT3.navigation)}">${themes.map((t) => t.colonne).join('')}${aPropos}</nav>` : '';
  const menu =
    themes.length > 0
      ? `<details class="menu" data-menu><summary>${texteHtml(FORMAT3.menu)}</summary><nav class="volets" aria-label="${attributHtml(FORMAT3.navigationTelephone)}">${themes.map((t) => t.volet).join('')}${aPropos}</nav></details>`
      : '';
  return `<div class="l"><a class="nom-du-site" href="/">${logoEnLigne(34)}<span>${texteHtml(NOM_DU_SITE)}</span></a>${nav}<a class="acces" href="/#voyants">${texteHtml(FORMAT3.acces)}</a>${menu}</div>`;
}

/** Pied : qui écrit et qui vérifie, signaler une erreur (adresse en clair), réutiliser, mentions légales, et ce que le site n'est pas. */
export function piedFormat3(entree: {
  adressePage?: string | undefined;
  adresseConfidentialite?: string | undefined;
  aPropos?: string | undefined;
  reutiliser?: { adresse: string; libelle: string } | undefined;
}): string {
  const liens = [
    ...(entree.aPropos !== undefined ? [`<li><a href="${attributHtml(entree.aPropos)}">${texteHtml(FORMAT3.piedAPropos)}</a></li>`] : []),
    `<li data-signaler-erreur><!--email_off--><a href="${attributHtml(lienSignalement(entree.adressePage))}">${texteHtml(LIBELLE_SIGNALER_ERREUR)}</a> (${texteHtml(ADRESSE_SIGNALEMENT)})<!--/email_off--></li>`,
    ...(entree.reutiliser !== undefined ? [`<li><a href="${attributHtml(entree.reutiliser.adresse)}">${texteHtml(entree.reutiliser.libelle)}</a></li>`] : []),
    ...(entree.adresseConfidentialite !== undefined
      ? [`<li data-lien-confidentialite><a href="${attributHtml(entree.adresseConfidentialite)}#${ANCRE_CONFIDENTIALITE}">${texteHtml(LIBELLE_LIEN_CONFIDENTIALITE)}</a></li>`]
      : []),
  ];
  return `<div class="l"><ul data-pied-nav>${liens.join('')}</ul><p>${texteHtml(TEXTES_FORMAT3.pied)}</p></div>`;
}

// ---- Signature, voyant allumé, situations -----------------------------------------------------------------

/** Mention en tête (texte exact de charte.ts), le nom du responsable en gras. */
export const mentionFormat3 = (): string => `<span data-mention-ia>${texteHtml(MENTION_EN_TETE).replace(texteHtml(RESPONSABLE_EDITORIAL), (nom) => `<b>${nom}</b>`)}</span>`;

/**
 * Signature, juste sous le H1 et avant toute consigne : le texte est rédigé par une IA, qui en répond et ce qu'il vérifie, la
 * date de mise à jour, le lien vers la méthode. Elle réunit la mention en tête, la signature et la ligne de transparence des
 * autres formats. Une page dont les situations ne citent aucune notice (loi montagne, contrôle technique) dit « dans les textes
 * officiels » : `lignes` et `sources` le disent.
 */
export function signatureFormat3(page: Pick<PageEditoriale, 'date_modification'>, lienMethode: string, lignes: readonly Pick<LigneResolue, 'sources'>[], sources: DonneesSite['sources']): string {
  const surNotices = lignes.length === 0 || lignes.some((l) => sourcesDeLaLigne(l.sources, sources).notices.length > 0);
  return `<p class="signature" data-signature>${mentionFormat3()}${texteHtml(surNotices ? TEXTES_FORMAT3.signature : TEXTES_FORMAT3.signatureTextes)} ${texteHtml(`Mis à jour le ${dateAffichee(page.date_modification)}.`)} <a href="${attributHtml(lienMethode)}">${texteHtml(TEXTES_FORMAT3.lienSignature)}</a></p>`;
}

/** Un voyant de la base clignote quand son nom le dit (« Voyant moteur orange clignotant »). */
const clignote = (nom: string): boolean => /\bclignotant\b/i.test(nom);

/** Le voyant tel qu'il s'allume : sa couleur, son dessin, clignotant s'il clignote. Décoratif : le titre à côté le dit en mots. */
export function lampe(voyant: { nom: string; couleur: string; pictogramme: string }, dessin: string): string {
  const classes = ['lampe', ...(voyant.couleur === 'rouge' ? ['rouge'] : []), ...(clignote(voyant.nom) ? ['cligne'] : [])].join(' ');
  return `<span class="${classes}" data-couleur="${attributHtml(voyant.couleur)}" data-pictogramme="${attributHtml(voyant.pictogramme)}">${pictogrammeDecoratif(dessin)}</span>`;
}

/**
 * Mots qui ne se coupent jamais en fin de ligne : un mot à trait d'union (« Arrêtez-vous », « peut-on », « à-coup »), « Ne
 * démarrez pas » avant « pas », un message de la voiture avant « KM » (« … KM blocage »), et un modèle avant son numéro
 * (« Clio 5 », « Peugeot 208 », « Citroën C3 »).
 */
const MOTS_UNIS = /[Nn]e démarrez pas|… KM|\p{L}+(?:-\p{L}+)+|(?<!\p{L})\p{Lu}\p{Ll}+ C?\d{1,3}(?![\p{L}\d])/gu;
/** Les pose dans un `span` insécable, dans le texte affiché seulement (ni balise, ni attribut, ni dessin : un `span` couperait un `svg`). */
export const motsUnis = (html: string): string =>
  horsDessins(html, (morceau) => morceau.replace(/(?:^|>)[^<]+/g, (texte) => texte.replace(MOTS_UNIS, (m) => `<span class="uni">${m}</span>`)));

const FEUX_DE_DETRESSE =
  '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="4" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M32 9 58 54H6z"/><path d="M32 26 43 45H21z"/></svg>';

/**
 * Sur l'autoroute : la consigne de sécurité du montant d'abord (feux de détresse, gilet), le tarif ensuite. Les deux textes
 * viennent de data/couts.json (« <lieu> : <geste> » et « <objet> : <tarif> »), coupés à leur premier deux-points.
 */
export function textesAutoroute(montant: Pick<TexteDeCout, 'texte' | 'consigne' | 'en_vigueur_le'>): { titre: string; consigne: string; tarif: string } {
  const couper = (texte: string): [string, string] => {
    const rang = texte.indexOf(' : ');
    if (rang < 1) throw new Error(`montant « ${MONTANT_AUTOROUTE} » : « ${texte} » : un deux-points sépare le lieu ou l'objet de ce qui suit (format 3)`);
    return [texte.slice(0, rang), texte.slice(rang + 3)];
  };
  if (montant.consigne === undefined || montant.en_vigueur_le === undefined) throw new Error(`montant « ${MONTANT_AUTOROUTE} » : sa consigne et sa date d'entrée en vigueur sont affichées au format 3`);
  const [titre, geste] = couper(montant.consigne.texte);
  const tarif = couper(montant.texte)[1];
  return { titre, consigne: majusculeInitiale(geste), tarif: `Le dépannage y est au ${tarif}. Tarif ${montant.en_vigueur_le.getUTCFullYear()}.` };
}

/**
 * Page en cours de rendu. Exporté, avec les blocs communs ci-dessous (situations, autoroute, visuel, texte, titre), pour les modèles
 * des autres types de page, chacun dans son fichier.
 */
export interface Contexte {
  page: PageEditoriale;
  site: DonneesSite;
  format3: Format3;
  lignes: readonly LigneResolue[];
  cout: CoutResolu;
  /** Cas déjà posés dans la page : chacun l'est une fois, contrôlé à la fin. */
  poses: Set<Cas>;
  /** Titres du texte rédigé et leur ancre. */
  titres: ReadonlyMap<string, string>;
}

/** Titres de niveau 2 d'un texte, avec leur typographie finale, et leur ancre. */
const ancresDesTitres = (html: string): Map<string, string> => new Map(titresH2(html).map((t) => [typographier(decoderEntites(t.titreHtml)), t.ancre]));

export function contexte(page: PageEditoriale, site: DonneesSite, corpsHtml: string): Contexte {
  const format3 = page.format3 ?? echec(page, 'champ « format3 » absent');
  const { lignes, voyantsInconnus } = resoudreLignes(page.situations, site.voyants);
  if (voyantsInconnus.length > 0) echec(page, `voyant(s) absent(s) de la base : ${voyantsInconnus.join(', ')}`);
  return { page, site, format3, lignes, cout: coutDeLaPage(page, lignes, site.couts), poses: new Set(), titres: ancresDesTitres(corpsHtml) };
}

/** Ancre d'une partie de la page, d'après son titre : choix de la voiture, ou titre du texte rédigé. */
function ancreDeLaPartie(c: Contexte, titre: string, titres: ReadonlyMap<string, string> = c.titres): string | undefined {
  return titre === c.format3.voitures?.titre ? ID_VOITURES : titres.get(typographier(titre));
}

function ligneDuCas(c: Contexte, cas: Cas): { rang: number; ligne: LigneResolue } | undefined {
  if (cas.ligne === undefined) return undefined;
  const ligne = c.lignes[cas.ligne - 1] ?? echec(c.page, `cas « ${cas.titre} » : l'encadré n'a pas de ligne ${cas.ligne}`);
  return { rang: cas.ligne, ligne };
}

/**
 * Attributs d'une situation affichée : son ancre (voyant de la base), son rang, son niveau et le nombre de notices qui la
 * fondent (contrôles FORMAT3-*).
 */
function attributsDeLigne(c: Contexte, cas: Cas): string {
  const trouvee = ligneDuCas(c, cas);
  if (trouvee === undefined) return '';
  const { notices } = sourcesDeLaLigne(trouvee.ligne.sources, c.site.sources);
  const ancre = trouvee.ligne.voyant !== undefined ? ` id="${attributHtml(ancreCas(trouvee.ligne.voyant))}"` : '';
  return `${ancre} data-encadre-ligne data-ligne="${trouvee.rang}" data-verdict="${attributHtml(trouvee.ligne.verdict)}" data-urgence="${attributHtml(trouvee.ligne.urgence)}" data-notices="${notices.length}"`;
}

/** Consigne d'un voyant de la base, telle que la donne sa page au format 3 (casDesVoyants, src/lib/outil-format3.ts). */
export interface CasDeVoyant {
  page: string;
  /** La page s'ouvre sur ce voyant : le lien vers elle n'a pas besoin de l'ancre de sa situation. */
  ouvre: boolean;
  /** La page donne la consigne de chaque voiture (#da-votre-voiture) : une page de code ou de panne peut y mener. */
  voitures: boolean;
  consigne: string;
  suite: string;
  lampes?: readonly Lampe[];
}

/** Ce qu'il faut pour dessiner un voyant allumé ; il clignote quand son nom le dit. */
interface VoyantAllume {
  nom: string;
  couleur: string;
  pictogramme: string;
}

/** Voyants d'une situation : ceux qu'elle déclare (« lampes »), sinon celui de sa ligne ; ou undefined s'il n'y en a aucun. */
export function voyantsDuCas(cas: Pick<Cas, 'lampes'>, voyantDeLaLigne: string | undefined, voyants: DonneesSite['voyants']): VoyantAllume[] | undefined {
  const lampes: readonly Lampe[] = cas.lampes ?? (voyantDeLaLigne !== undefined ? [{ voyant: voyantDeLaLigne }] : []);
  const allumes = lampes.flatMap((l): VoyantAllume[] => {
    if (!('voyant' in l)) return [{ nom: l.clignote === true ? 'clignotant' : '', couleur: l.couleur, pictogramme: l.pictogramme }];
    const voyant = voyants.get(l.voyant);
    return voyant === undefined ? [] : [voyant];
  });
  return allumes.length === 0 || allumes.length !== lampes.length ? undefined : allumes;
}

/** Le voyant allumé d'une situation, ou les deux l'un sous l'autre (« ABS et freinage »). */
export function lampeDuCas(c: Contexte, cas: Cas): string {
  const allumes =
    voyantsDuCas(cas, ligneDuCas(c, cas)?.ligne.voyant, c.site.voyants) ??
    echec(c.page, `cas « ${cas.titre} » (${cas.place}) : sa ligne n'est pas un voyant de la base, ou « lampes » en nomme un qui n'y est pas ; dire lequel s'allume (« lampes »)`);
  const dessins = allumes.map((v) => lampe(v, c.site.pictogrammes.get(v.pictogramme) ?? echec(c.page, `cas « ${cas.titre} » : dessin « ${v.pictogramme} » introuvable (src/pictogrammes)`)));
  return dessins.length === 1 ? (dessins[0] ?? '') : `<span class="paire">${dessins.join('')}</span>`;
}

/** Classe du nombre de situations : trois colonnes sur ordinateur sans classe ; une, deux ou quatre ont la leur (charte-c.css). */
const classeDuNombre = (nombre: number): string => (nombre === 3 ? '' : `n${nombre}`);

/**
 * Page d'un voyant où mène une situation : le choix de la voiture (#da-votre-voiture) si la page l'a. La surchauffe ne l'a pas : sa page
 * est alors admise seule, quand elle est bien celle du voyant de cette situation et que la page du lien s'ouvre sur ses propres dessins,
 * jamais sur ce voyant. undefined : lien refusé.
 */
export function adresseDuVoyant(cible: { page: string; adresse: string }, voyantDeLaLigne: string | undefined, cas: readonly Cas[], casDesVoyants: ReadonlyMap<string, CasDeVoyant> | undefined): string | undefined {
  if ([...(casDesVoyants?.values() ?? [])].some((v) => v.page === cible.page && v.voitures)) return `${cible.adresse}#${ID_VOITURES}`;
  const pageDuVoyant = voyantDeLaLigne !== undefined && casDesVoyants?.get(voyantDeLaLigne)?.page === cible.page;
  return pageDuVoyant && cas.some((c) => c.dessin !== undefined) ? cible.adresse : undefined;
}

/**
 * Adresse du lien qui termine une situation : une partie de la page, ou la page d'un voyant (adresseDuVoyant). Cette page est liée dans le
 * plan et construite ; sinon la construction échoue.
 */
function adresseDuLien(c: Contexte, cas: Cas, lien: NonNullable<Cas['lien']>): string {
  if ('vers' in lien) return `#${ancreDeLaPartie(c, lien.vers) ?? echec(c.page, `cas « ${cas.titre} » : lien vers « ${lien.vers} », aucun titre de ce nom dans la page`)}`;
  if (!pagesASuivre(c.page.id, c.site).includes(lien.page)) echec(c.page, `cas « ${cas.titre} » : lien vers la page « ${lien.page} », non liée dans le plan ou non construite`);
  const cible = { page: lien.page, adresse: c.site.plan.get(lien.page)?.adresse ?? '' };
  return adresseDuVoyant(cible, ligneDuCas(c, cas)?.ligne.voyant, c.format3.cas, c.site.casDesVoyants) ??
    echec(c.page, `cas « ${cas.titre} » : la page « ${lien.page} » ne donne pas la consigne de chaque voiture (« voitures ») et n'est pas celle du voyant de cette situation, ou la page s'ouvre sur un voyant`);
}

/** Une situation en liste : l'image (voyant allumé, jauge), le titre, la consigne en grand, la suite. */
export function casHtml(c: Contexte, cas: Cas, balise: 'h2' | 'h3', image: string): string {
  c.poses.add(cas);
  const lien = cas.lien !== undefined ? ` <a class="uni" href="${attributHtml(adresseDuLien(c, cas, cas.lien))}">${texteHtml(cas.lien.libelle)}</a>` : '';
  return `<li${attributsDeLigne(c, cas)}>${image}<div><${balise}>${texteHtml(cas.titre)}</${balise}><p class="fais">${texteHtml(cas.consigne)}</p><p>${texteHtml(cas.suite)}${lien}</p></div></li>`;
}

export function autorouteHtml(c: Contexte, balise: 'h2' | 'h3'): string {
  if (!c.cout.montants.includes(MONTANT_AUTOROUTE)) return '';
  const montant = c.site.couts.montants.get(MONTANT_AUTOROUTE) ?? echec(c.page, `montant « ${MONTANT_AUTOROUTE} » absent de data/couts.json`);
  const { titre, consigne, tarif } = textesAutoroute(montant);
  return `<li class="route" data-depannage><span class="lampe detresse">${FEUX_DE_DETRESSE}</span><div><${balise}>${texteHtml(titre)}</${balise}><p class="fais" data-depannage-consigne>${texteHtml(consigne)}</p><p data-depannage-tarif>${texteHtml(tarif)}</p></div></li>`;
}

export const casDePlace = (c: Contexte, place: PlaceCas): Cas[] => c.format3.cas.filter((cas) => cas.place === place);

// ---- Photo ---------------------------------------------------------------------------------------------------

/**
 * Image d'une photo du registre au format 3 : mêmes fichiers que le format 2, place affichée propre à chaque emplacement.
 * `principale` : chargée la première ; `vignette` : décorative, son libellé est écrit à côté.
 */
export function imgPhotoFormat3(photo: Pick<Photo, 'id' | 'alt'>, tailles: string, role: 'differee' | 'principale' | 'vignette' = 'differee'): string {
  const srcset = LARGEURS_PHOTOS.map((l) => `${adressePhoto(photo.id, l)} ${l}w`).join(', ');
  const nom = role === 'vignette' ? 'alt="" role="presentation"' : `alt="${attributHtml(photo.alt)}"`;
  const chargement = role === 'principale' ? 'fetchpriority="high"' : 'loading="lazy"';
  return `<img src="${attributHtml(adressePhoto(photo.id, LARGEUR_PHOTO_DEFAUT))}" srcset="${attributHtml(srcset)}" sizes="${attributHtml(tailles)}" ${nom} width="${LARGEUR_PHOTO_DONNEES}" height="${hauteurPhoto(LARGEUR_PHOTO_DONNEES)}" ${chargement} decoding="async">`;
}

/**
 * Visuel de la page : la photo du registre, avec sa légende et son crédit ; sans photo, l'illustration de la page.
 */
export function visuel(c: Contexte, place: keyof typeof PLACES_PHOTO): string {
  const photo = c.site.photos?.get(c.page.id);
  if (photo !== undefined) {
    const { classe, tailles, principale } = PLACES_PHOTO[place];
    return `<figure class="${classe}" data-photo="${attributHtml(photo.id)}">${imgPhotoFormat3(photo, tailles, principale ? 'principale' : 'differee')}<figcaption><span class="photo-legende">${texteHtml(legendePhoto(photo))}</span> ${creditPhoto(photo)}</figcaption></figure>`;
  }
  return illustrationHtml(c, place);
}

/** L'illustration dessinée pour la page, avec sa légende : son visuel, ou un dessin de plus dans le texte quand une photo l'est déjà. */
function illustrationHtml(c: Contexte, place: keyof typeof PLACES_PHOTO): string {
  const { illustration } = c.page;
  if (illustration === undefined) return echec(c.page, 'ni photo au registre, ni illustration (règle 2i)');
  const svg = c.site.illustrations?.get(illustration.fichier) ?? echec(c.page, `illustration « ${illustration.fichier} » introuvable`);
  // Dessin vérifié dans tous les cas (aucun script, aucune ressource) ; page du pilote des images en fichiers (demande de
  // changement n° 43) : l'image du fichier servi, comme au format 2.
  const enLigne = illustrationEnLigne(svg, illustration.alt, illustration.fichier);
  const dimensions = c.site.imagesEnFichiers?.has(c.page.id) === true ? dimensionsDessin(svg) : undefined;
  const dessin = dimensions !== undefined ? imgIllustration(illustration.fichier, illustration.alt, dimensions) : enLigne;
  return `<figure class="${PLACES_PHOTO[place].classe}" data-illustration>${dessin}<figcaption>${texteHtml(illustration.legende)} <span class="credit">${texteHtml(FORMAT2.credit)}</span></figcaption></figure>`;
}

// ---- Votre voiture --------------------------------------------------------------------------------------------

const nomVoiture = (v: Pick<Voiture, 'marque' | 'modele'>): string => `${v.marque} ${v.modele}`;

type Notice = Pick<SourceDuRegistre, 'titre' | 'categorie' | 'modele'>;
type AutreVoiture = NonNullable<Format3['voitures']>['autre'];

/** Voiture d'une notice, marque et modèle (« Renault Clio 5 », « Fiat Panda ») : son nom au registre des sources, sans la phase ni la génération entre parenthèses. */
export const voitureDeLaNotice = (notice: Pick<Notice, 'titre' | 'categorie'>): string => nomCourtSource(notice).replace(/ phase \d+$/, '').replace(/ \([^)]*\)$/, '');

/**
 * Génération, phase ou années du modèle dont la notice est lue, tirées du registre des sources : « 2e génération », « phase 2 »,
 * « depuis le 15/10/2025 », « depuis 2020, non hybride ». Une consigne ne vaut que pour elles (charte éditoriale §2.5).
 * Chaîne vide si le registre n'en dit rien.
 */
export function generationDeLaNotice(notice: Notice): string {
  const voiture = voitureDeLaNotice(notice);
  const modele = voiture.slice(voiture.indexOf(' ') + 1);
  const avantLeDocument = (notice.modele ?? '').split(/,\s*(?=(?:guide|notice|manuel)\b)/i)[0] ?? '';
  if (!avantLeDocument.startsWith(modele)) return '';
  return avantLeDocument
    .slice(modele.length)
    .replace(/[()]/g, ' ')
    .replace(/^[\s,]+/, '')
    .replace(/^(?:véhicules|génération)\s+/i, '')
    .replace(/^(\d{4}) à aujourd'hui\b/, 'depuis $1')
    .trim();
}

/** Ce qui est écrit sous le nom d'une voiture : la notice lue, génération et édition comprises, ses pages, et pour qui elle vaut. */
export const releveDeLaVoiture = (v: Pick<Voiture, 'releve'>, notice: Notice): string => `${FORMAT3.releve} ${nomCompletNotice(notice)}, ${v.releve}. ${TEXTES_FORMAT3.modele}`;

type ConsigneAffichee = { ligne: number; libelle: string; texte?: string | undefined; voir?: number | undefined };

/**
 * Texte affiché pour l'état d'un voyant. `siennes` : toutes les consignes de la même voiture.
 *  - la consigne de la notice ;
 *  - si elle décrit ce cas avec un autre voyant allumé en même temps (« voir »), la phrase qui envoie à la ligne qui en parle ;
 *  - si elle ne le décrit pas, la phrase qui le dit, puis la consigne la plus prudente de cette situation, celle d'« Une autre
 *    voiture » (contrôlée par FORMAT3-AUTRE).
 */
export function texteDeLaConsigne(consigne: ConsigneAffichee, siennes: readonly ConsigneAffichee[], autre: AutreVoiture): string {
  if (consigne.texte !== undefined) return consigne.texte;
  const voir = siennes.find((k) => k.ligne === consigne.voir);
  if (voir !== undefined) return `${TEXTES_FORMAT3.casAvecAutreVoyant} « ${voir.libelle} ».`;
  return [TEXTES_FORMAT3.casNonDecrit, ...autre.consignes.filter((a) => a.ligne === consigne.ligne).map((a) => a.texte)].join(' ');
}

/**
 * Choix de la voiture, sans script : un bouton radio par notice lue, avec la génération pour laquelle elle vaut, puis « Une autre
 * voiture », et la consigne de chacune.
 * La feuille de style affiche la consigne de même rang que le bouton coché ; un navigateur qui ne connaît pas `:has()` les
 * affiche toutes. Les ancres du tableau des notices (liens venus des autres pages) mènent ici.
 */
function voituresHtml(c: Contexte): string {
  const voitures = c.format3.voitures ?? echec(c.page, 'page voyant sans « voitures »');
  const ancres = c.lignes.flatMap((l) => (l.voyant !== undefined && c.site.voyants.get(l.voyant)?.page === c.page.id ? [`<span id="${attributHtml(ancreNotices(l.voyant))}"></span>`] : []));
  const notice = (v: Voiture): SourceDuRegistre => c.site.sources.get(v.notice) ?? echec(c.page, `voiture « ${nomVoiture(v)} » : notice « ${v.notice} » absente du registre des sources`);
  const bouton = (id: string, nom: string, precision: string): string =>
    `<input type="radio" name="da-voiture" id="da-m-${attributHtml(id)}"><label for="da-m-${attributHtml(id)}"><span>${nom}</span> <small>${texteHtml(precision)}</small></label>`;
  const boutons = [
    ...voitures.liste.map((v) => bouton(v.id, `<b>${texteHtml(v.marque)}</b> ${texteHtml(v.modele)}`, generationDeLaNotice(notice(v)))),
    bouton('autre', `<b>${texteHtml(FORMAT3.autreVoiture)}</b>`, FORMAT3.autreGeneration),
  ];
  const classe = classeDuNombre(c.lignes.length);
  const lignes = (consignes: readonly ConsigneAffichee[]): string =>
    `<dl${classe === '' ? '' : ` class="${classe}"`}>${consignes.map((k) => `<div data-consigne-ligne="${k.ligne}"><dt>${texteHtml(k.libelle)}</dt><dd>${texteHtml(texteDeLaConsigne(k, consignes, voitures.autre))}</dd></div>`).join('')}</dl>`;
  const consignes = voitures.liste.map(
    (v) =>
      `<div class="consigne" data-voiture="${attributHtml(v.id)}" data-notice="${attributHtml(v.notice)}"><h3>${texteHtml(nomVoiture(v))}</h3><p class="page">${texteHtml(releveDeLaVoiture(v, notice(v)))}</p>${lignes(v.consignes)}</div>`,
  );
  const autre = `<div class="consigne" data-voiture="autre"><h3>${texteHtml(FORMAT3.autreVoiture)}</h3><p>${texteHtml(voitures.autre.introduction)}</p>${lignes(voitures.autre.consignes)}<p>${texteHtml(voitures.autre.fin)}</p></div>`;
  return `<section class="voiture" id="${ID_VOITURES}" data-voitures>${ancres.join('')}<div class="l"><h2>${texteHtml(voitures.titre)}</h2><p>${texteHtml(voitures.introduction)}</p><div class="choix" role="radiogroup" aria-label="${attributHtml(FORMAT3.choix)}">${boutons.join('')}</div><div class="consignes" aria-live="polite">${consignes.join('')}${autre}</div></div></section>`;
}

// ---- Tableau des pannes -----------------------------------------------------------------------------------------

/** Prix affiché d'une cause : sa fourchette relevée (deux éditeurs au moins), sinon les mots prévus à la place d'un montant. */
export function prixDeLaCause(cause: { pieces: readonly string[]; prix?: string | undefined }, pieces: Parameters<typeof fourchetteAffichee>[1], pageId: string): string | undefined {
  const fourchette = fourchetteAffichee(cause.pieces, pieces, pageId);
  return fourchette !== undefined ? LIBELLES_FOURCHETTES[fourchette.valeur] : cause.prix;
}

/** Page informative (niveaux et fluides, pneus et obligations) : le lecteur y vient avec une question, pas avec une panne. */
export const informative = (page: PageEditoriale): boolean => 'normes' in page || 'texte_reference' in page;

function pannesHtml(c: Contexte): string {
  const causes = 'causes' in c.page ? (c.page.causes ?? []) : [];
  if (causes.length === 0) echec(c.page, '« {{pannes}} » : la page n\'a pas de causes');
  const lignes = causes.map((cause) => {
    const prix = prixDeLaCause(cause, c.site.couts.pieces, c.page.id) ?? echec(c.page, `cause « ${cause.cause} » : ni fourchette relevée, ni « prix » (selon la voiture, selon la panne…)`);
    return `<tr role="row"><th scope="row" role="rowheader">${texteHtml(cause.cause)}</th><td class="prix" role="cell">${texteHtml(prix)}</td><td class="signe" role="cell">${texteHtml(cause.explication)}</td></tr>`;
  });
  const [, signe, prix] = FORMAT3.colonnesPannes;
  const panne = informative(c.page) ? FORMAT3.colonneDepense : FORMAT3.colonnesPannes[0];
  const note = c.format3.note_prix ?? echec(c.page, '« {{pannes}} » : phrase « note_prix » absente (d\'où viennent les prix)');
  // Ce que le constructeur ou la loi peut payer (data/couts.json, texte validé par Houssem, daté et revérifié), juste sous les prix.
  const prises = coutDeLaPage(c.page, c.lignes, c.site.couts).prisesEnCharge.map((id) => {
    const prise = c.site.couts.prises_en_charge.get(id) ?? echec(c.page, `prise en charge « ${id} » absente de data/couts.json`);
    return `<p class="prise" data-prise-en-charge="${attributHtml(id)}">${texteHtml(prise.texte)}</p>`;
  });
  return [
    '<table class="pannes" role="table" data-element-unique="tableau" data-causes>',
    `<thead role="rowgroup"><tr role="row"><th scope="col" role="columnheader">${texteHtml(panne)}</th><th scope="col" role="columnheader">${texteHtml(prix)}</th><th scope="col" role="columnheader">${texteHtml(signe)}</th></tr></thead>`,
    `<tbody role="rowgroup">${lignes.join('')}</tbody></table>`,
    ...prises,
    `<p class="source" data-note-prix>${texteHtml(note)}</p>`,
  ].join('');
}

// ---- Texte rédigé -------------------------------------------------------------------------------------------------

/**
 * Marqueurs du format 3 dans le texte, chacun seul dans son paragraphe : « {{pannes}} » (tableau des pannes et des prix),
 * « {{voyants}} » (situations des voyants liés, puis la consigne sur autoroute), « {{cas:<n>}} » (n-ième ligne de l'encadré,
 * donnée comme une question et sa réponse), « {{visuel}} » (photo ou illustration de la page, là où le texte dit où regarder : page de
 * tous les voyants), « {{illustration}} » (l'illustration d'une page dont le visuel est une photo : elle montre alors autre chose).
 * Propres à un type de page, donnés par son modèle (`BlocsDuType`) : « {{marques}} » (code défaut : cas décrits par marque),
 * « {{tutoriel}} » (ce qu'il faut prévoir, et quand laisser faire un garage), « {{historique}} » (dossier), « {{loi}} » (pneus et
 * obligations : le texte officiel en bref).
 */
export const MARQUEUR_FORMAT3 = /<p>\s*\{\{(pannes|voyants|visuel|illustration|marques|tutoriel|historique|loi|cas:\d+)\}\}\s*<\/p>/g;
export type MarqueurDuType = 'marques' | 'tutoriel' | 'historique' | 'loi';
/** Blocs que le modèle d'un type de page pose dans le texte, à leur marqueur ; chacun une fois. */
export type BlocsDuType = Partial<Record<MarqueurDuType, string>>;
const estDuType = (marqueur: string): marqueur is MarqueurDuType => ['marques', 'tutoriel', 'historique', 'loi'].includes(marqueur);
const ENVELOPPE_DU_TEXTE = '<div class="corps" data-corps>';

function voyantsHtml(c: Contexte): string {
  const cas = casDePlace(c, 'voyant');
  if (cas.length === 0) echec(c.page, '« {{voyants}} » : aucun cas de place « voyant »');
  return `<ul class="deux" role="list">${cas.map((v) => casHtml(c, v, 'h3', lampeDuCas(c, v))).join('')}${autorouteHtml(c, 'h3')}</ul>`;
}

function questionHtml(c: Contexte, rang: number): string {
  const cas = casDePlace(c, 'question').find((q) => q.ligne === rang) ?? echec(c.page, `« {{cas:${rang}}} » : aucun cas de place « question » pour la ligne ${rang}`);
  c.poses.add(cas);
  return `<div${attributsDeLigne(c, cas)}><h3>${texteHtml(cas.titre)}</h3><p>${texteHtml(cas.consigne)}</p><p>${texteHtml(cas.suite)}</p></div>`;
}

/** Bloc d'un marqueur : du format 3 pour toutes les pages, ou celui que donne le modèle du type de page. */
function blocDuMarqueur(c: Contexte, marqueur: string, duType: BlocsDuType): string {
  if (estDuType(marqueur)) return duType[marqueur] ?? echec(c.page, `« {{${marqueur}}} » : ce type de page n'a pas ce bloc, ou la page n'a pas de quoi l'écrire`);
  if (marqueur === 'pannes') return pannesHtml(c);
  if (marqueur === 'voyants') return voyantsHtml(c);
  if (marqueur === 'visuel') return visuel(c, 'photo');
  if (marqueur === 'illustration') {
    if (c.site.photos?.get(c.page.id) === undefined) echec(c.page, '« {{illustration}} » : sans photo au registre, l\'illustration est déjà le visuel de la page');
    return illustrationHtml(c, 'texte');
  }
  return questionHtml(c, Number(marqueur.slice('cas:'.length)));
}

/** Texte rédigé : marqueurs remplacés par leurs blocs, chaque titre de niveau 2 et sa suite dans une section. */
function texteFormat3(c: Contexte, corpsHtml: string, rendu: RenduDuTexte, duType: BlocsDuType): { html: string; citations: readonly { source: string; emplacement: string }[] } {
  const blocs: string[] = [];
  const poses: string[] = [];
  const repere = (rang: number): string => `<!--da:${rang}-->`;
  // Un dessin de panneau routier et sa légende (« {{panneau:<fichier>|<texte alternatif>}} »), comme au format 2.
  const avecPanneaux = panneauxDuTexte(corpsHtml, c.site.illustrations, c.page.id);
  // Le bloc est posé après le rendu des références et la typographie du texte : il a déjà les siennes.
  const prepare = avecPanneaux.replace(MARQUEUR_FORMAT3, (_tout, marqueur: string) => {
    blocs.push(blocDuMarqueur(c, marqueur, duType));
    poses.push(marqueur);
    return repere(blocs.length - 1);
  });
  const manquants = Object.keys(duType).filter((m) => poses.filter((p) => p === m).length !== 1);
  if (manquants.length > 0) echec(c.page, `texte rédigé : « {{${manquants.join('}} », « {{')}}} » attendu une fois, seul dans son paragraphe`);
  const { html: rendue, citations } = rendu(prepare);
  // Longue liste à trois colonnes (« {{tableau:compact}} ») : au téléphone, la troisième passe sous la deuxième (charte-c.css) ; ses rôles restent écrits.
  const html = rendue.replace(/(<div class="tableau-corps tableau-compact"[^>]*>)(<table\b[\s\S]*?<\/table>)/g, (_tout, bloc: string, table: string) => `${bloc}${rolesDuTableau(table)}`);
  if (!html.startsWith(ENVELOPPE_DU_TEXTE)) echec(c.page, 'texte rédigé absent ou sans son enveloppe');
  let interieur = html.slice(ENVELOPPE_DU_TEXTE.length, html.lastIndexOf('</div>'));
  blocs.forEach((bloc, rang) => {
    if (interieur.split(repere(rang)).length !== 2) echec(c.page, `texte rédigé : bloc ${rang + 1} perdu ou doublé au rendu`);
    interieur = interieur.replace(repere(rang), () => bloc);
  });
  const reste = /\{\{[^}]*\}\}/.exec(interieur);
  if (reste !== null) echec(c.page, `texte rédigé : « ${reste[0]} » non remplacé (un marqueur du format 3 est seul dans son paragraphe)`);
  const parties = interieur.split(/(?=<h2\b)/).filter((p) => p.trim() !== '');
  return { html: `<div class="texte" data-corps>${parties.map((p) => (p.startsWith('<h2') ? `<section>${p}</section>` : p)).join('')}</div>`, citations };
}

// ---- Sommaire, suite, extraits, sources ------------------------------------------------------------------------------

/** Une entrée du sommaire : l'ancre du titre et son libellé (texte, sans HTML). */
export interface EntreeDuSommaire {
  ancre: string;
  libelle: string;
}

/** Bloc « Sur cette page » : `classe` « sommaire » au téléphone, vide dans la colonne de côté ; `suite` : HTML après la liste. */
export const navDuSommaire = (classe: '' | 'sommaire', entrees: readonly EntreeDuSommaire[], suite = ''): string =>
  `<nav${classe === '' ? '' : ` class="${classe}"`} aria-label="${attributHtml(FORMAT3.sommaire)}" data-sommaire><p>${texteHtml(FORMAT3.sommaire)}</p><ul>${entrees.map((e) => `<li><a href="#${attributHtml(e.ancre)}">${texteHtml(e.libelle)}</a></li>`).join('')}</ul>${suite}</nav>`;

/**
 * Sommaire « Sur cette page », au téléphone en tête du texte, sur ordinateur dans la colonne de côté, où il suit la lecture.
 * Il rappelle que le texte est rédigé par une IA : on peut arriver sur la page par un lien qui saute la signature.
 */
function sommaires(c: Contexte, texte: string): { enTete: string; deCote: string } {
  const titres = ancresDesTitres(texte);
  const entrees = c.format3.sommaire.map((e) => {
    const ancre = ancreDeLaPartie(c, e.vers, titres) ?? echec(c.page, `sommaire : aucun titre « ${e.vers} » dans la page`);
    return { ancre, libelle: e.libelle, horsTexte: ancre === ID_VOITURES };
  });
  const oublies = [...titres].filter(([, ancre]) => !entrees.some((e) => e.ancre === ancre)).map(([titre]) => titre);
  if (oublies.length > 0) echec(c.page, `sommaire : titre(s) du texte oublié(s) : ${oublies.join(' ; ')}`);
  const rappel = `<p class="rappel">${texteHtml(TEXTES_FORMAT3.rappel)} <a href="${attributHtml(adresseMethode(c.site.plan))}">${texteHtml(TEXTES_FORMAT3.lienRappel)}</a></p>`;
  return { enTete: navDuSommaire('sommaire', entrees.filter((e) => !e.horsTexte), rappel), deCote: `<aside class="cote">${navDuSommaire('', entrees, rappel)}</aside>` };
}

/** Pages liées dans le plan et construites (enfants et voisines), sans la page mère, déjà dans le fil d'Ariane. */
export function pagesASuivre(pageId: string, site: Pick<DonneesSite, 'plan' | 'libelles'>): string[] {
  const { voisins, enfants } = indexerPlan(site.plan);
  const mere = site.plan.get(pageId)?.parent;
  return [...new Set([...(enfants.get(pageId) ?? []), ...(voisins.get(pageId) ?? [])])].filter((id) => id !== mere && site.libelles.has(id));
}

/** « À lire ensuite » : chaque page liée, dite avec les mots du lecteur ; une page liée absente d'ici est liée dans le texte. */
function ensuiteHtml(c: Contexte, texte: string): string {
  const liees = pagesASuivre(c.page.id, c.site);
  const inconnues = Object.keys(c.format3.ensuite).filter((id) => !liees.includes(id));
  if (inconnues.length > 0) echec(c.page, `« ensuite » : page(s) non liée(s) dans le plan, ou non construite(s) : ${inconnues.join(', ')}`);
  // Page de tous les voyants : chaque rangée mène déjà à la page de son voyant.
  const parLaListe = new Set((c.format3.liste?.groupes ?? []).flatMap((g) => g.voyants.map((v) => c.site.voyants.get(v.voyant)?.page)));
  // Une situation peut mener au choix de la voiture d'une page de voyant : le lecteur y va déjà par là.
  const parUneSituation = new Set(c.format3.cas.flatMap((cas) => (cas.lien !== undefined && 'page' in cas.lien ? [cas.lien.page] : [])));
  const oubliees = liees.filter((id) => c.format3.ensuite[id] === undefined && !parLaListe.has(id) && !parUneSituation.has(id) && !texte.includes(`href="${c.site.plan.get(id)?.adresse ?? ''}"`));
  if (oubliees.length > 0) echec(c.page, `page(s) liée(s) dans le plan, ni dans « ensuite » ni dans le texte : ${oubliees.join(', ')}`);
  // Page mère : ses pages enfants portent leur repère dans la même liste (data-pages-enfants, contrôle PAGES-ENFANTS-ABSENTES).
  const enfants = new Set(indexerPlan(c.site.plan).enfants.get(c.page.id) ?? []);
  const liens = Object.entries(c.format3.ensuite).map(([id, libelle]) => `<li${enfants.has(id) ? ' data-pages-enfants' : ''}><a href="${attributHtml(c.site.plan.get(id)?.adresse ?? '')}">${texteHtml(libelle)}</a></li>`);
  if (liens.length === 0) return '';
  return `<section data-pages-liees aria-labelledby="${IDENTIFIANTS.liees}"><h2 id="${IDENTIFIANTS.liees}">${texteHtml(FORMAT3.ensuite)}</h2><ul class="suite">${liens.join('')}</ul></section>`;
}

interface ExtraitCite {
  source: string;
  emplacement: string;
  extrait: string;
}

/** Citations du témoin STOP pour les voitures dont la consigne porte ce libellé, par ligne de l'encadré. */
export function citationsStop(format3: Pick<Format3, 'voitures'>, voyants: DonneesSite['voyants']): { ligne: number; citation: ExtraitCite }[] {
  return (format3.voitures?.liste ?? []).flatMap((v) =>
    v.consignes.flatMap((k) => (k.libelle === 'STOP' ? (voyants.get(VOYANT_STOP)?.citations ?? []).filter((s) => s.source === v.notice).map((s) => ({ ligne: k.ligne, citation: s })) : [])),
  );
}

/**
 * Extraits à donner mot pour mot, par situation : toutes les citations d'une ligne saisie, et celles des voyants rattachés à
 * la page. Un voyant rattaché à une autre page garde ses extraits sur la sienne, liée depuis celle-ci (règle du tableau des
 * notices, livrable 6.4) ; ses pages restent dans « Sources ». Sur la page de tous les voyants, c'est le cas de tous sauf STOP, qui n'a pas
 * d'autre page.
 */
export function extraitsDeLaPage(page: Pick<PageEditoriale, 'id'>, format3: Pick<Format3, 'cas' | 'voitures' | 'liste'>, lignes: readonly LigneResolue[], voyants: DonneesSite['voyants']): { ligne?: number; titre: string; citations: ExtraitCite[] }[] {
  const stop = citationsStop(format3, voyants);
  const deLaListe = (format3.liste?.groupes ?? []).flatMap((g) => g.voyants).flatMap((l) => {
    const voyant = voyants.get(l.voyant);
    return voyant?.page === page.id ? [{ titre: l.titre, citations: [...voyant.citations] }] : [];
  });
  return [...deLaListe, ...format3.cas.flatMap((cas) => {
    const ligne = cas.ligne !== undefined ? lignes[cas.ligne - 1] : undefined;
    if (cas.ligne === undefined || ligne === undefined) return [];
    if (ligne.voyant !== undefined && voyants.get(ligne.voyant)?.page !== page.id) return [];
    return [{ ligne: cas.ligne, titre: cas.titre, citations: [...ligne.citations, ...stop.filter((s) => s.ligne === cas.ligne).map((s) => s.citation)] }];
  })];
}

/** Titre des extraits repliés : « chaque notice », « chaque texte officiel » si aucune notice n'est citée, « chaque source » si la page cite les deux. */
export function titreDesExtraits(groupes: readonly { citations: readonly Pick<ExtraitCite, 'source'>[] }[], sources: DonneesSite['sources']): string {
  const surNotice = groupes.flatMap((g) => g.citations).map((e) => sources.get(e.source)?.categorie === 'notice-constructeur');
  if (surNotice.every(Boolean)) return FORMAT3.extraits;
  return surNotice.some(Boolean) ? FORMAT3.extraitsMeles : FORMAT3.extraitsTextes;
}

/**
 * Nom d'une source suivi de l'endroit cité. Le registre nomme déjà l'article d'un texte officiel : « Code de la route, article R323-22 »
 * puis « I, 1° », jamais « article R323-22 » deux fois.
 */
export function sansArticleRepete(nom: string, emplacement: string): string {
  const article = /^article\s+[^\s,;]+/iu.exec(emplacement)?.[0];
  if (article === undefined || !nom.toLowerCase().endsWith(article.toLowerCase())) return emplacement;
  return emplacement.slice(article.length).replace(/^[\s,;]+/, '');
}

function extraitsHtml(c: Contexte): string {
  const groupes = extraitsDeLaPage(c.page, c.format3, c.lignes, c.site.voyants);
  if (groupes.length === 0) return '';
  const nom = (e: ExtraitCite): string => {
    const source = c.site.sources.get(e.source) ?? echec(c.page, `source « ${e.source} » absente du registre`);
    const court = nomCourtSource(source);
    const endroit = sansArticleRepete(court, pageCourte(e.emplacement));
    return `<span data-source-id="${attributHtml(e.source)}"><b>${texteHtml(court)}</b>${endroit === '' ? '' : `, ${texteHtml(endroit)}`}</span>`;
  };
  const html = groupes.map((g) => {
    // Deux notices au texte identique (Renault et Dacia, par exemple) : un seul extrait, sous leurs deux noms.
    const parTexte = new Map<string, ExtraitCite[]>();
    for (const e of g.citations) parTexte.set(e.extrait, [...(parTexte.get(e.extrait) ?? []), e]);
    return `<h3>${texteHtml(g.titre)}</h3><ul>${[...parTexte].map(([extrait, cites]) => `<li>${cites.map(nom).join(`${INSECABLE}; `)}${INSECABLE}: <span class="${CLASSE_CITATION_NOTICE}">${citation(extrait)}</span></li>`).join('')}</ul>`;
  });
  return `<details class="sources" data-extraits><summary>${texteHtml(titreDesExtraits(groupes, c.site.sources))}</summary>${html.join('')}</details>`;
}

/** Ce que compte le titre de « Sources » : « 6 notices, 6 sources officielles, 2 documents techniques, 5 relevés de prix ». */
export function decompteDesSources(ids: Iterable<string>, registre: ReadonlyMap<string, Pick<SourceDuRegistre, 'categorie' | 'nature'>>): string {
  const natures: { un: string; plusieurs: string; est: (s: Pick<SourceDuRegistre, 'categorie' | 'nature'>) => boolean }[] = [
    { un: 'notice', plusieurs: 'notices', est: (s) => s.categorie === 'notice-constructeur' },
    { un: 'source officielle', plusieurs: 'sources officielles', est: (s) => (s.categorie !== 'secondaire' && s.categorie !== 'notice-constructeur') || s.nature === 'administration' },
    { un: 'document technique', plusieurs: 'documents techniques', est: (s) => s.nature === 'document-technique' || s.nature === 'communication-constructeur' },
    { un: 'relevé de prix', plusieurs: 'relevés de prix', est: (s) => s.nature === 'releve-de-prix' },
  ];
  const sources = [...ids].flatMap((id) => registre.get(id) ?? []);
  const parties = natures.flatMap((n) => {
    const nombre = sources.filter(n.est).length;
    return nombre === 0 ? [] : [`${nombre}${INSECABLE}${nombre > 1 ? n.plusieurs : n.un}`];
  });
  return parties.join(', ');
}

/** Toutes les sources de la page et les pages citées : lignes, coûts, champs de la page, texte, renvois du format 3, témoin STOP. */
export function sourcesCiteesFormat3(page: PageEditoriale, site: Pick<DonneesSite, 'voyants' | 'couts'>, citationsDuTexte: readonly { source: string; emplacement: string }[]): Map<string, string[]> {
  const format3 = page.format3 ?? echec(page, 'champ « format3 » absent');
  const { lignes } = resoudreLignes(page.situations, site.voyants);
  const citees = sourcesDeLaPageCitees(page, lignes, site.couts, coutDeLaPage(page, lignes, site.couts));
  const ajouter = (source: string, emplacement: string): void => {
    const emplacements = citees.get(source) ?? [];
    if (!emplacements.includes(emplacement)) emplacements.push(emplacement);
    citees.set(source, emplacements);
  };
  const renvois: readonly Renvoi[] = [...(format3.renvois ?? []), ...(format3.gestes?.liste ?? []).flatMap((g) => (g.attente ?? []).flatMap((a) => a.renvois))];
  for (const s of citationsStop(format3, site.voyants)) ajouter(s.citation.source, s.citation.emplacement);
  // Page de tous les voyants : chaque voyant de la liste est affiché, ses pages lues sont dans « Sources ».
  for (const l of (format3.liste?.groupes ?? []).flatMap((g) => g.voyants)) for (const x of site.voyants.get(l.voyant)?.citations ?? []) ajouter(x.source, x.emplacement);
  for (const r of renvois) ajouter(r.source, r.page);
  for (const t of citationsDuTexte) ajouter(t.source, t.emplacement);
  return citees;
}

function sourcesHtml(c: Contexte, citationsDuTexte: readonly { source: string; emplacement: string }[]): string {
  const citees = new Map([...sourcesCiteesFormat3(c.page, c.site, citationsDuTexte)].map(([id, emplacements]) => [id, emplacementsSansRedite(emplacements)] as const));
  const absentes = [...citees.keys()].filter((id) => !c.site.sources.has(id));
  if (absentes.length > 0) echec(c.page, `source(s) absente(s) du registre : ${absentes.join(', ')}`);
  const signaler = `<!--email_off--><a href="${attributHtml(lienSignalement(c.site.plan.get(c.page.id)?.adresse))}" data-signaler-erreur-sources>${texteHtml(FORMAT3.signalerSources)}</a><!--/email_off-->`;
  return `<details class="sources" id="${IDENTIFIANTS.sources}" data-sources><summary>${texteHtml(`${FORMAT3.sources} : ${decompteDesSources(citees.keys(), c.site.sources)}`)}</summary><ul>${elementsDesSources(citees, c.site.sources).join('')}</ul><p class="source">${texteHtml(`${FORMAT3.relu} ${dateAffichee(c.page.date_revue)}.`)} ${signaler}</p></details>`;
}

/** Corps commun à tous les modèles : sommaire, texte, emplacement publicitaire, suite, extraits, sources, colonne de côté. */
export function corpsDePage(c: Contexte, corpsHtml: string, rendu: RenduDuTexte, duType: BlocsDuType = {}): string {
  const texte = texteFormat3(c, corpsHtml, rendu, duType);
  const { enTete, deCote } = sommaires(c, texte.html);
  return `<div class="l corps"><div>${enTete}${texte.html}${emplacementPub('fin-de-contenu', c.site.pubFactice === true)}${ensuiteHtml(c, texte.html)}${extraitsHtml(c)}${sourcesHtml(c, texte.citations)}</div>${deCote}</div>`;
}

/** Aucune situation validée n'est oubliée : chaque cas est posé, et chaque ligne de l'encadré a le sien. */
export function verifierTousPoses(c: Contexte): void {
  const oublies = c.format3.cas.filter((cas) => !c.poses.has(cas)).map((cas) => `« ${cas.titre} » (${cas.place})`);
  if (oublies.length > 0) echec(c.page, `cas jamais affiché(s) : ${oublies.join(', ')}`);
  const deLaListe = new Set((c.format3.liste?.groupes ?? []).flatMap((g) => g.voyants.map((v) => v.voyant)));
  const sansCas = c.lignes.flatMap((l, i) => (l.voyant !== undefined && deLaListe.has(l.voyant) ? [] : [i + 1])).filter((rang) => c.format3.cas.filter((cas) => cas.ligne === rang).length !== 1);
  if (sansCas.length > 0) echec(c.page, `ligne(s) de l'encadré sans cas, ou à plusieurs cas : ${sansCas.join(', ')}`);
}

export const filEtTitre = (c: Contexte): { fil: string; h1: string } => ({
  fil: filDAriane(cheminDAriane(c.page.id, c.site.plan, c.site.libelles), 'fil'),
  h1: `<h1>${texteHtml(c.page.h1)}</h1>`,
});

// ---- Ouverture sur des situations ----------------------------------------------------------------------------------------

/** Ce qui distingue l'ouverture d'un type de page : la bande du titre, l'image d'une situation, et ce qui s'y ajoute. */
export interface Ouverture {
  /** Couleur de la bande : celle du voyant, ou sombre (« neutre ») sur une page qui n'est pas celle d'un voyant. */
  bande: 'orange' | 'rouge' | 'neutre';
  /** Dessin de la bande au téléphone, décoratif (SVG). */
  enseigne?: string | undefined;
  /** Phrase entre la signature et la première situation : ce que veut dire un code, en clair. Elle ne porte aucune consigne. */
  enClair?: string | undefined;
  image: (cas: Cas) => string;
  /** Rangée de plus après les situations de l'encadré : code lu sans voyant allumé. */
  enPlus?: string | undefined;
  /** L'illustration est un schéma, avec des mots partout : sur ordinateur, sa légende se lit dessous, jamais par-dessus. */
  schema?: boolean;
}

/** Situations de place « haut », une à quatre, puis la consigne sur autoroute. `enPlus` : une rangée après celles de l'encadré. */
export function situationsHtml(c: Contexte, image: (cas: Cas) => string, enPlus?: string): string {
  const cas = casDePlace(c, 'haut');
  const nombre = cas.length + (enPlus !== undefined ? 1 : 0);
  if (cas.length === 0 || nombre > CAS_HAUT_MAX) echec(c.page, `une à ${CAS_HAUT_MAX} situations de place « haut » ; trouvé : ${nombre}`);
  const classe = classeDuNombre(nombre);
  return `<ul class="cas${classe === '' ? '' : ` ${classe}`}" role="list" data-encadre-decision aria-label="${attributHtml(typographier(c.page.question_decision))}">${cas.map((k) => casHtml(c, k, 'h2', image(k))).join('')}${enPlus ?? ''}${autorouteHtml(c, 'h2')}</ul>`;
}

/**
 * Haut des pages qui s'ouvrent sur des situations (voyant, code, panne, tutoriel, dossier) : fil d'Ariane et H1 dans la bande, signature
 * (mention IA), une à quatre situations, la consigne sur autoroute, puis la photo ou l'illustration.
 */
export function ouvertureHtml(c: Contexte, o: Ouverture): string {
  const { fil, h1 } = filEtTitre(c);
  return [
    `<div class="haut${o.bande === 'orange' ? '' : ` ${o.bande}`}${o.schema === true ? ' schema' : ''}">`,
    `<div class="bande">${fil}${h1}${o.enseigne !== undefined ? `<div class="enseigne">${pictogrammeDecoratif(o.enseigne)}</div>` : ''}</div>`,
    signatureFormat3(c.page, adresseMethode(c.site.plan), c.lignes, c.site.sources),
    o.enClair !== undefined ? `<p class="clair" data-en-clair>${texteHtml(o.enClair)}</p>` : '',
    situationsHtml(c, o.image, o.enPlus),
    visuel(c, 'vue'),
    '</div>',
  ].join('');
}

/** Fin de tout modèle : chaque situation est posée, les liens courts ne se coupent pas, les pages d'une notice gardent leur espace. */
export function pageFinie(c: Contexte, html: string): string {
  verifierTousPoses(c);
  return motsUnis(insecableApresPage(html));
}

// ---- Page voyant -------------------------------------------------------------------------------------------------------

/** Couleurs de bande dessinées dans la charte graphique, contraste du titre vérifié sur ce fond (tests/format3-voyants.test.ts). */
export const COULEURS_DE_BANDE: readonly string[] = ['orange', 'rouge'];

/**
 * Voyant qui donne à la bande du titre sa couleur et son dessin : celui que nomme la page (« enseigne »), sinon celui de la
 * première situation. C'est toujours un voyant de l'encadré : la bande n'annonce pas un voyant dont la page ne parle pas.
 */
export function enseigneDeLaPage(page: Pick<PageEditoriale, 'id' | 'format3'>, lignes: readonly Pick<LigneResolue, 'voyant'>[], voyants: DonneesSite['voyants']): { couleur: string; pictogramme: string } {
  const id = page.format3?.enseigne ?? lignes[0]?.voyant;
  const voyant = lignes.some((l) => l.voyant !== undefined && l.voyant === id) ? voyants.get(id ?? '') : undefined;
  if (voyant === undefined) return echec(page, `voyant de la bande « ${id ?? 'aucun'} » : la première situation, ou celle que nomme « enseigne », est un voyant de la base`);
  if (!COULEURS_DE_BANDE.includes(voyant.couleur)) return echec(page, `bande de couleur « ${voyant.couleur} » : la charte graphique dessine ${COULEURS_DE_BANDE.join(' et ')}`);
  return voyant;
}

export function pageVoyantFormat3(page: PageEditoriale, site: DonneesSite, corpsHtml: string, rendu: RenduDuTexte): string {
  const c = contexte(page, site, corpsHtml);
  return pageFinie(c, [ouvertureHtml(c, { ...bandeDuVoyant(c), image: (k) => lampeDuCas(c, k) }), voituresHtml(c), corpsDePage(c, corpsHtml, rendu)].join(''));
}

/** Bande d'une page qui s'ouvre sur un voyant : sa couleur et son dessin (page voyant, page d'un code). */
export function bandeDuVoyant(c: Contexte): Pick<Ouverture, 'bande' | 'enseigne'> {
  const { couleur, pictogramme } = enseigneDeLaPage(c.page, c.lignes, c.site.voyants);
  return { bande: couleur === 'rouge' ? 'rouge' : 'orange', enseigne: c.site.pictogrammes.get(pictogramme) ?? echec(c.page, `dessin « ${pictogramme} » introuvable`) };
}

// ---- Page fluide : niveau à lire sur une jauge ------------------------------------------------------------------------------

/**
 * Bas d'une jauge à huile, repères MAX et MIN, l'huile montant jusqu'à `haut` (repère du dessin : MAX à 70, MIN à 130). Dessin
 * décoratif : le titre et la phrase à côté disent la même chose. `rang` : identifiants uniques dans la page.
 */
export function jauge(haut: number, rang: number): string {
  const acier = `da-acier-${rang}`;
  const huile = `da-huile-${rang}`;
  const lame = `da-lame-${rang}`;
  return [
    '<svg class="jauge" viewBox="0 0 96 190" aria-hidden="true" focusable="false"><defs>',
    `<linearGradient id="${acier}" x1="0" x2="1"><stop offset="0" stop-color="#aeb4bb"/><stop offset=".45" stop-color="#e4e7ea"/><stop offset="1" stop-color="#8f969e"/></linearGradient>`,
    `<linearGradient id="${huile}" x1="0" x2="1"><stop offset="0" stop-color="#8a4f08"/><stop offset=".45" stop-color="#d58a1d"/><stop offset="1" stop-color="#7a4405"/></linearGradient>`,
    `<clipPath id="${lame}"><path d="M20 0h20v172q0 10-10 14q-10-4-10-14z"/></clipPath></defs>`,
    `<g clip-path="url(#${lame})"><rect x="20" width="20" height="190" fill="url(#${acier})"/><rect x="20" y="${haut}" width="20" height="${190 - haut}" fill="url(#${huile})"/><ellipse cx="30" cy="${haut}" rx="10" ry="3" fill="#e9b050"/><circle cx="30" cy="70" r="3.4" fill="#23272c"/><circle cx="30" cy="130" r="3.4" fill="#23272c"/></g>`,
    '<path d="M44 70h8M44 130h8" stroke="#16181b" stroke-width="2"/><text x="56" y="75" font-size="14" font-weight="700" fill="#16181b">MAX</text><text x="56" y="135" font-size="14" font-weight="700" fill="#16181b">MIN</text></svg>',
  ].join('');
}

/** Hauteur de l'huile sur le dessin de chaque lecture : sous MIN, entre les deux, au-dessus de MAX. */
const HUILE = { 'jauge-bas': 152, 'jauge-correct': 98, 'jauge-haut': 42 } as const;

/** Voitures d'une ligne du temps d'attente : celles des notices citées (« Peugeot 208, Citroën C3 »), charte éditoriale §2.5. */
export const voituresDesRenvois = (renvois: readonly Renvoi[], sources: ReadonlyMap<string, Pick<SourceDuRegistre, 'titre' | 'categorie'>>): string =>
  renvois
    .map((r) => {
      const source = sources.get(r.source);
      if (source === undefined || source.categorie !== 'notice-constructeur') throw new Error(`temps d'attente : « ${r.source} » n'est pas une notice du registre des sources`);
      return voitureDeLaNotice(source);
    })
    .join(', ');

/**
 * Sous les gestes : les voitures dont la notice est lue, chacune avec sa génération, et ce que fait le lecteur d'une autre
 * (charte éditoriale §2.5). Les temps d'attente du tableau et les consignes de la page ne valent que pour elles.
 */
export function noticesLues(gestes: NonNullable<Format3['gestes']>, sources: ReadonlyMap<string, Notice>): string {
  const ids = [...new Set(gestes.liste.flatMap((g) => (g.attente ?? []).flatMap((a) => a.renvois.map((r) => r.source))))];
  const voitures = ids.flatMap((id) => {
    const notice = sources.get(id);
    return notice === undefined ? [] : [`${voitureDeLaNotice(notice)} (${generationDeLaNotice(notice)})`];
  });
  return `${FORMAT3.noticesLues} ${voitures.join(', ')}. ${TEXTES_FORMAT3.modele}`;
}

function gestesHtml(c: Contexte): string {
  const gestes = c.format3.gestes ?? echec(c.page, 'page fluide sans « gestes »');
  const tableaux = gestes.liste.filter((g) => g.attente !== undefined).length;
  if (tableaux !== 1) echec(c.page, `un geste, et un seul, donne les temps d'attente par voiture (élément unique) : ${tableaux} trouvé(s)`);
  const liste = gestes.liste.map((g) => {
    const attente =
      g.attente !== undefined
        ? `<table class="attendre" data-element-unique="tableau" aria-label="${attributHtml(FORMAT3.attente)}"><tbody>${g.attente.map((a) => `<tr><th scope="row">${texteHtml(voituresDesRenvois(a.renvois, c.site.sources))}</th><td>${texteHtml(a.duree)}</td></tr>`).join('')}</tbody></table>`
        : '';
    return `<li><h3>${texteHtml(g.titre)}</h3><p>${texteHtml(g.texte)}</p>${attente}</li>`;
  });
  return `<div class="l"><h2 class="titre-gestes" id="${ID_GESTES}">${texteHtml(gestes.titre)}</h2><p class="materiel">${texteHtml(gestes.materiel)}</p><ol class="gestes" data-tutoriel-etapes role="list">${liste.join('')}</ol><p class="source" data-notices-lues>${texteHtml(noticesLues(gestes, c.site.sources))}</p></div>`;
}

function lectureHtml(c: Contexte): string {
  const lecture = c.format3.lecture ?? echec(c.page, 'page fluide sans « lecture » (lecture de la jauge)');
  const cas = (['jauge-bas', 'jauge-correct', 'jauge-haut'] as const).map((place, i) => {
    const trouve = casDePlace(c, place)[0] ?? echec(c.page, `cas « ${place} » absent`);
    return casHtml(c, trouve, 'h3', jauge(HUILE[place], i + 1));
  });
  return `<section class="lecture" data-encadre-decision aria-labelledby="${ID_LECTURE}"><div class="l"><h2 id="${ID_LECTURE}">${texteHtml(lecture.titre)}</h2><ul class="resultats" role="list">${cas.join('')}</ul></div></section>`;
}

export function pageNiveauFormat3(page: PageEditoriale, site: DonneesSite, corpsHtml: string, rendu: RenduDuTexte): string {
  const c = contexte(page, site, corpsHtml);
  const { fil, h1 } = filEtTitre(c);
  const reponse = page.reponse_directe ?? echec(page, 'réponse directe absente (page informative)');
  const html = [
    `<div class="sans-bande"><div class="l haut-huile">${fil}${h1}${signatureFormat3(page, adresseMethode(site.plan), c.lignes, site.sources)}<p class="reponse" data-reponse-directe>${texteHtml(reponse)}</p>${visuel(c, 'photo')}</div></div>`,
    gestesHtml(c),
    lectureHtml(c),
    corpsDePage(c, corpsHtml, rendu),
  ].join('');
  verifierTousPoses(c);
  return motsUnis(insecableApresPage(html));
}
