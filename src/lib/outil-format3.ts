// ---------------------------------------------------------------------------------------------
// Page de tous les voyants (outil) au format 3 (demandes de changement n° 49 et n° 51, lot 2).
//
// Ordre : fil d'Ariane, H1, signature (mention IA), une phrase d'aide · les dessins à toucher, rouges puis orange, les mêmes que sur
// l'accueil · la liste, élément unique et encadré de décision : chaque voyant de la base, ce qu'il veut dire, quoi faire, et le lien vers
// sa page, puis quoi faire d'un voyant qui n'y est pas · sommaire · texte rédigé, avec l'illustration · à lire ensuite · extraits du
// voyant STOP · sources.
//
// Rien n'est recopié : la consigne et la suite d'un voyant sont celles que donne sa page (`casDesVoyants`), son niveau vient de la base ;
// le nom dans les mots du lecteur et ce que le voyant veut dire sont dans la page (`format3.liste`), validés avec elle. Le filtre par
// couleur des formats 1 et 2 n'a plus lieu d'être : les deux groupes sont l'un sous l'autre, et toucher un dessin mène à sa rangée. Aucun
// script. Contrôles : FORMAT3-TOUS-VOYANTS et FORMAT3-DESSINS (src/lib/controle-outil-format3.ts).
// ---------------------------------------------------------------------------------------------
import { attributHtml, texteHtml, typographier } from './html.ts';
import { adresseMethode, sourcesDeLaLigne } from './composants.ts';
import { resoudreLignes, type LigneResolue } from './calcul.ts';
import { ancreLigneOutil } from './outil-voyants.ts';
import { GROUPES_ACCUEIL, dessinsDuGroupe, entreeDeDessin, groupeDeDessins, type EntreeDeGroupe, type GroupeDeVoyants } from './accueil-format3.ts';
import { ancreCas, contexte, corpsDePage, filEtTitre, lampe, motsUnis, signatureFormat3, verifierTousPoses, voyantsDuCas, type CasDeVoyant, type RenduDuTexte } from './format3.ts';
import { insecableApresPage } from './format2.ts';
import type { DonneesSite } from './gabarit.ts';
import { format3Schema, type Format3, type Lampe, type LigneDeListe } from '../schemas/format3.ts';
import type { PageEditoriale } from '../schemas/pages.ts';
import type { VoyantBase } from '../schemas/donnees.ts';

/** Fin du libellé du lien d'un voyant vers sa page : « Voyant batterie : causes et prix ». */
export const FIN_DU_LIEN = 'causes et prix';

/**
 * Un voyant qui n'est pas dans la liste, juste après elle : la consigne des formats 1 et 2 (`ABSENT_OUTIL`, src/lib/outil-textes.ts, validée
 * avec le livrable 8.1), dans les mots du format 3. C'est la règle du doute de la charte (§2.4), sans niveau nouveau : la liste n'autorise
 * jamais à rouler avec un voyant qu'elle ne donne pas.
 */
export const VOYANT_ABSENT = {
  titre: 'Votre voyant n’est pas dans la liste ?',
  consigne: 'Cherchez-le dans la notice de votre voiture.',
  suite: 'Dans le doute, demandez l’avis d’un garage avant de rouler : decodauto n’a pas de consigne vérifiée pour ce voyant.',
} as const;

/** Ce que l'on lit d'une page pour y trouver la consigne d'un voyant : page validée (construction) ou fichier brut (contrôle). */
type PageLue = { id?: unknown; format?: unknown; situations?: unknown; format3?: unknown };

/**
 * Consigne de chaque voyant de la base, telle que la donne sa page (celle que nomme la base) quand elle est au format 3 : une seule
 * écriture, lue ici par la page de tous les voyants. `ouvre` : la page s'ouvre sur lui, le lien n'a pas besoin d'ancre.
 */
export function casDesVoyants(pages: Iterable<PageLue>, voyants: ReadonlyMap<string, Pick<VoyantBase, 'page'>>): Map<string, CasDeVoyant> {
  const trouves = new Map<string, CasDeVoyant>();
  for (const page of pages) {
    if (page.format !== 3 || typeof page.id !== 'string' || !Array.isArray(page.situations)) continue;
    const lu = format3Schema.safeParse(page.format3);
    if (!lu.success) continue;
    const lignes = page.situations as { voyant?: unknown }[];
    for (const cas of lu.data.cas) {
      const voyant = lignes[(cas.ligne ?? 0) - 1]?.voyant;
      if (typeof voyant !== 'string' || voyants.get(voyant)?.page !== page.id) continue;
      trouves.set(voyant, { page: page.id, ouvre: cas.ligne === 1, voitures: lu.data.voitures !== undefined, consigne: cas.consigne, suite: cas.suite, ...(cas.lampes !== undefined && { lampes: cas.lampes }) });
    }
  }
  return trouves;
}

/** Une rangée de la liste, prête à afficher et à contrôler. */
export interface Rangee {
  voyant: VoyantBase;
  ligne: LigneResolue;
  titre: string;
  sens: string;
  consigne: string;
  suite: string;
  lampes: readonly Lampe[] | undefined;
  /** Lien vers la page du voyant, si elle est construite ; le voyant STOP n'en a pas. */
  lien: { adresse: string; libelle: string } | undefined;
}

export interface DonneesDeLaListe extends Pick<DonneesSite, 'voyants' | 'plan' | 'libelles'> {
  casDesVoyants?: ReadonlyMap<string, CasDeVoyant> | undefined;
}

/** La rangée d'un voyant : textes de la liste, et ceux de sa page là où la liste n'en écrit pas. Une donnée absente est une erreur. */
export function rangeeDuVoyant(l: LigneDeListe, pageOutil: string, donnees: DonneesDeLaListe): Rangee {
  const voyant = donnees.voyants.get(l.voyant);
  const ligne = resoudreLignes([{ voyant: l.voyant }], donnees.voyants).lignes[0];
  if (voyant === undefined || ligne === undefined) throw new Error(`liste des voyants : « ${l.voyant} » n'est pas dans la base`);
  const cas = donnees.casDesVoyants?.get(l.voyant);
  const consigne = l.consigne ?? cas?.consigne;
  const suite = l.suite ?? cas?.suite;
  if (consigne === undefined || suite === undefined) throw new Error(`liste des voyants : « ${l.voyant} » : ni consigne dans la liste, ni situation de ce voyant sur la page « ${voyant.page} » au format 3`);
  const adresse = voyant.page !== pageOutil ? donnees.plan.get(voyant.page)?.adresse : undefined;
  const libelle = donnees.libelles.get(voyant.page);
  return {
    voyant,
    ligne,
    titre: l.titre,
    sens: l.sens,
    consigne,
    suite,
    lampes: cas?.lampes,
    lien: adresse === undefined || libelle === undefined ? undefined : { adresse: cas === undefined || cas.ouvre ? adresse : `${adresse}#${ancreCas(l.voyant)}`, libelle: `${libelle} : ${FIN_DU_LIEN}` },
  };
}

/** Tous les voyants de la liste d'une page, dans l'ordre d'affichage. */
export const voyantsDeLaListe = (format3: Pick<Format3, 'liste'>): string[] => (format3.liste?.groupes ?? []).flatMap((g) => g.voyants.map((v) => v.voyant));

/**
 * Dessins d'un groupe : chacun mène à la première rangée de ce dessin dans la liste. Les rangées d'un même dessin se suivent, la plus grave
 * d'abord (FORMAT3-TOUS-VOYANTS) : le lecteur arrive sur elle, les autres sont juste dessous.
 */
export function dessinsVersLaListe(groupe: GroupeDeVoyants, format3: Pick<Format3, 'liste'>, site: Pick<DonneesSite, 'voyants' | 'pictogrammes'>): EntreeDeGroupe[] {
  const ordre = voyantsDeLaListe(format3);
  return dessinsDuGroupe(groupe, [...site.voyants.values()]).map(({ pictogramme, siens }) => {
    const premiere = ordre.find((id) => siens.some((v) => v.id === id));
    if (premiere === undefined) throw new Error(`liste des voyants : aucune rangée ${groupe.couleur} pour le dessin « ${pictogramme} »`);
    return entreeDeDessin(`#${ancreLigneOutil(premiere)}`, pictogramme, site.pictogrammes);
  });
}

export function pageOutilFormat3(page: PageEditoriale, site: DonneesSite, corpsHtml: string, rendu: RenduDuTexte): string {
  const c = contexte(page, site, corpsHtml);
  const { liste } = c.format3;
  if (liste === undefined) throw new Error(`page « ${page.id} » au format 3 : la page outil donne la liste de tous les voyants (« liste »)`);
  const { fil, h1 } = filEtTitre(c);
  const rangsDeLEncadre = new Map(c.lignes.map((l, i) => [l.voyant, i + 1] as const));

  const rangeeHtml = (l: LigneDeListe): string => {
    const r = rangeeDuVoyant(l, page.id, site);
    const allumes = voyantsDuCas({ lampes: r.lampes === undefined ? undefined : [...r.lampes] }, l.voyant, site.voyants) ?? [];
    const dessins = allumes.map((v) => {
      const dessin = site.pictogrammes.get(v.pictogramme);
      if (dessin === undefined) throw new Error(`liste des voyants : dessin « ${v.pictogramme} » introuvable (src/pictogrammes)`);
      return lampe(v, dessin);
    });
    const { notices } = sourcesDeLaLigne(r.ligne.sources, site.sources);
    const rang = rangsDeLEncadre.get(l.voyant);
    const attributs = [
      `id="${attributHtml(ancreLigneOutil(l.voyant))}" data-outil-ligne="${attributHtml(l.voyant)}"`,
      ...(rang !== undefined ? [`data-encadre-ligne data-ligne="${rang}"`] : []),
      `data-verdict="${attributHtml(r.ligne.verdict)}" data-urgence="${attributHtml(r.ligne.urgence)}" data-notices="${notices.length}"`,
    ].join(' ');
    const lien = r.lien !== undefined ? `<p class="voir"><a href="${attributHtml(r.lien.adresse)}">${texteHtml(r.lien.libelle)}</a></p>` : '';
    return `<li ${attributs}>${dessins.length === 1 ? dessins[0] : `<span class="paire">${dessins.join('')}</span>`}<div><h3>${texteHtml(r.titre)}</h3><p class="sens">${texteHtml(r.sens)}</p><p class="fais">${texteHtml(r.consigne)}</p><p>${texteHtml(r.suite)}</p>${lien}</div></li>`;
  };
  const groupes = liste.groupes.map((g) => `<section data-outil-groupe="${g.couleur}"><h2 id="da-voyants-${g.couleur}">${texteHtml(g.titre)}</h2><ul class="rangees" role="list">${g.voyants.map(rangeeHtml).join('')}</ul></section>`);

  const absent = `<section class="absent" data-voyant-absent><h2>${texteHtml(VOYANT_ABSENT.titre)}</h2><p class="fais">${texteHtml(VOYANT_ABSENT.consigne)}</p><p>${texteHtml(VOYANT_ABSENT.suite)}</p></section>`;

  const html = [
    `<div class="ouverture tous sans-bande"><div class="l"><div>${fil}${h1}</div><div>${signatureFormat3(page, adresseMethode(site.plan), c.lignes, site.sources)}<p class="aide">${texteHtml(liste.aide)}</p></div></div></div>`,
    `<section class="combine" id="voyants" data-outil-index><div class="l"><div class="deuxgroupes">${GROUPES_ACCUEIL.map((g) => groupeDeDessins(g, 'data-outil-index-groupe', dessinsVersLaListe(g, c.format3, site))).join('')}</div></div></section>`,
    `<div class="l liste" data-encadre-decision data-outil-voyants data-element-unique="outil" role="group" aria-label="${attributHtml(typographier(page.question_decision))}">${groupes.join('')}${absent}</div>`,
    corpsDePage(c, corpsHtml, rendu),
  ].join('');
  verifierTousPoses(c);
  return motsUnis(insecableApresPage(html));
}
