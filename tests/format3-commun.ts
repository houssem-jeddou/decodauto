// Outils communs aux tests du format 3 (format3*.test.ts, outil-format3.test.ts ; demandes de changement n° 49 et n° 51) : les
// données réelles du site, une page construite avec le modèle de son type, et tous les contrôles qu'une page du site passe. Ce
// fichier n'est pas un test. Le vrai rendu Markdown est celui d'Astro (npm run build) : ici, le corps est converti par une fonction
// minimale.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as cheerio from 'cheerio';
import { dateDesDonnees } from './date-des-donnees.ts';
import { controlerPage, type Constat } from '../src/lib/controle.ts';
import { enteteFormat3, pagesASuivre, piedFormat3 } from '../src/lib/format3.ts';
import { pagesListees } from '../src/lib/accueil.ts';
import { PAGE_METHODE } from '../src/lib/charte.ts';
import { modeleDeLaPage } from '../src/lib/modeles.ts';
import { casDesVoyants } from '../src/lib/outil-format3.ts';
import { indexerPlan } from '../src/lib/plan.ts';
import type { TypePage } from '../src/schemas/listes.ts';
import { schemasPage, type PageEditoriale } from '../src/schemas/pages.ts';
import { AUTEUR_DES_EXEMPLES } from '../scripts/lib/controler-site.ts';
import { chargerPages, lireFrontmatter, separerFrontmatter } from '../scripts/lib/charger.ts';
import { donneesDuSite } from '../scripts/lib/donnees-site.ts';
import { constatsPhotoDeLaPage } from '../scripts/lib/photos.ts';
import {
  constatsExpressionsInterdites,
  constatsIdentifiants,
  constatsImages,
  constatsMaillage,
  constatsMentionEtSignalement,
  constatsMenuEtPied,
  constatsPartCitee,
  constatsRessourcesTierces,
  constatsTexteRedige,
  constatsTypographie,
} from '../scripts/lib/dist.ts';

export const racine = join(dirname(fileURLToPath(import.meta.url)), '..');
export const pagesEcrites = await chargerPages(racine);
/** Date du contrôle : la plus récente des données et des pages au format 3 (DATES-FUTUR). */
export const AUJOURDHUI = await dateDesDonnees(racine, ['data/sources.json', 'data/couts.json', ...pagesEcrites.filter((p) => (p.brut as { format?: unknown } | undefined)?.format === 3 && p.type !== 'socle').map((p) => p.fichier)]);
export const libelles = new Map(
  pagesEcrites.flatMap((p): [string, string][] => {
    const brut = p.brut as { id?: unknown; libelle_court?: unknown } | undefined;
    return p.type !== 'socle' && typeof brut?.id === 'string' && typeof brut.libelle_court === 'string' ? [[brut.id, brut.libelle_court]] : [];
  }),
);
const lu = await donneesDuSite(racine, libelles, AUJOURDHUI, [AUTEUR_DES_EXEMPLES]);
/** Consigne de chaque voyant sur sa page (« casDesVoyants »), comme la route des pages (src/pages/[...adresse].astro) et le contrôle du site. */
const consignesDesVoyants = casDesVoyants(pagesEcrites.flatMap((p) => (p.brut !== null && typeof p.brut === 'object' ? [p.brut] : [])), lu.site.voyants);
export const site = { ...lu.site, casDesVoyants: consignesDesVoyants };
export const contexte = { ...lu.contexte, casDesVoyants: consignesDesVoyants };
export const adresse = (id: string): string => site.plan.get(id)?.adresse ?? assert.fail(`page « ${id} » absente du plan`);
export const PAGES_DU_MENU = pagesListees(site.plan, libelles);
export const A_PROPOS = adresse(PAGE_METHODE);
export const MENTIONS = adresse('mentions-legales');

/**
 * Règles qui attendent la validation de Houssem (empreintes) : la construction les contrôle et elles ont leurs propres tests. Mises
 * à part ici, pour que ces tests disent la même chose avant et après la validation.
 */
const VALIDATIONS: readonly string[] = ['R4-EMPREINTE', 'R4-MONTANT-NON-VALIDE'];
const enErreur = (constats: readonly Constat[]): Constat[] => constats.filter((c) => c.gravite === 'erreur' && !VALIDATIONS.includes(c.regle));
/** Règles en erreur, triées, une fois chacune. */
export const regles = (constats: readonly Constat[]): string[] => [...new Set(enErreur(constats).map((c) => c.regle))].sort();
export const erreurs = (constats: readonly Constat[]): string[] => enErreur(constats).map((c) => `${c.regle} : ${c.message}`);

/** Pages enfants de chaque page dans le plan (batterie, tous les voyants). */
const { enfants: ENFANTS } = indexerPlan(site.plan);

/** Conversion minimale du corps Markdown d'une page : titres, paragraphes, listes à puces et numérotées, tableaux, liens, gras. */
function enHtml(markdown: string): string {
  const enLigne = (t: string): string => t.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>').replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/\s*\n\s*/g, ' ');
  /** Question d'un arbre de décision, suivie de ses réponses en liste à puces ; sinon, le texte seul. */
  const avecReponses = (t: string): string => {
    const [question = '', ...reponses] = t.split(/\n {3}- /);
    return reponses.length === 0 ? enLigne(t) : `${enLigne(question)}<ul>${reponses.map((r) => `<li>${enLigne(r)}</li>`).join('')}</ul>`;
  };
  /** Tableau : la rangée des titres, celle des tirets, puis les rangées. */
  const tableau = (t: string): string => {
    const [titres = [], , ...rangees] = t.split('\n').map((rangee) => rangee.trim().replace(/^\||\|$/g, '').split('|').map((cellule) => enLigne(cellule.trim())));
    const cellules = (balise: string, rangee: readonly string[]): string => `<tr>${rangee.map((x) => `<${balise}>${x}</${balise}>`).join('')}</tr>`;
    return `<table><thead>${cellules('th', titres)}</thead><tbody>${rangees.map((x) => cellules('td', x)).join('')}</tbody></table>`;
  };
  const ancre = (t: string): string => t.toLowerCase().replace(/[^\p{L}\p{N}\s-]/gu, '').trim().replace(/\s+/g, '-');
  return markdown
    .trim()
    .split(/\n{2,}/)
    .map((bloc) => {
      const texte = bloc.trim();
      const titre = /^(#{2,3}) (.+)$/.exec(texte);
      if (titre !== null) return `<h${titre[1]?.length} id="${ancre(titre[2] ?? '')}">${titre[2]}</h${titre[1]?.length}>`;
      if (texte.startsWith('- ')) return `<ul>${texte.slice(2).split(/\n- /).map((i) => `<li>${enLigne(i)}</li>`).join('')}</ul>`;
      if (/^1\. /.test(texte)) return `<ol>${texte.slice(3).split(/\n\d+\. /).map((i) => `<li>${avecReponses(i)}</li>`).join('')}</ol>`;
      if (/^\|.*\|\n\|[\s:|-]+\|\n/.test(texte)) return tableau(texte);
      assert.doesNotMatch(texte, /^(?:\*(?!\*)|[\d#>|])/, `bloc non pris en charge par la conversion minimale : ${texte.slice(0, 40)}`);
      return `<p>${enLigne(texte)}</p>`;
    })
    .join('');
}

/** Document complet, comme Base.astro au format 3 : en-tête, contenu, pied. */
export const document = (contenu: string, tetes: { title: string; description: string }, adressePage: string): string =>
  [
    `<!doctype html><html lang="fr" data-format="3"><head><title>${tetes.title}</title><meta name="description" content="${tetes.description.replace(/"/g, '&quot;')}"></head>`,
    `<body><header class="tete">${enteteFormat3({ pages: PAGES_DU_MENU, adressePage, aPropos: A_PROPOS })}</header><main>${contenu}</main>`,
    `<footer class="pied">${piedFormat3({ adressePage, adresseConfidentialite: MENTIONS, aPropos: A_PROPOS })}</footer></body></html>`,
  ].join('');

export async function construire(type: TypePage, fichier: string) {
  const contenu = await readFile(join(racine, fichier), 'utf8');
  const brut = lireFrontmatter(contenu) as Record<string, unknown>;
  const page = schemasPage[type].parse(brut) as PageEditoriale;
  const choix = modeleDeLaPage(type, page);
  assert.ok('modele' in choix, JSON.stringify(choix));
  const corps = enHtml(separerFrontmatter(contenu).corps);
  const adressePage = adresse(page.id);
  const html = document(choix.modele(page, site, corps), page, adressePage);
  const mere = site.plan.get(page.id)?.parent;
  const enfants = (ENFANTS.get(page.id) ?? []).filter((id) => libelles.has(id)).map(adresse);
  return { type, fichier, brut, page, modele: choix.modele, corps, adressePage, html, enfants, mere: mere !== undefined && libelles.has(mere) ? adresse(mere) : undefined };
}
export type Construite = Awaited<ReturnType<typeof construire>>;
/** Contrôles des données de la page (frontmatter), sans page construite. */
export const donnees = (p: Construite, brut: Record<string, unknown> = p.brut): Constat[] => controlerPage({ type: p.type, brut, fichier: p.fichier }, contexte).constats;
/** Tous les contrôles d'une page construite : ses blocs, puis ceux que chaque page du site passe. */
export const construite = (p: Construite, html: string = p.html): Constat[] => [
  ...controlerPage({ type: p.type, brut: p.brut, fichier: p.fichier }, { ...contexte, pagesEcrites: site.libelles }, html).constats,
  ...constatsTypographie(html, p.fichier),
  ...constatsIdentifiants(html, p.fichier),
  ...constatsExpressionsInterdites(html, p.fichier),
  ...constatsTexteRedige(html, p.fichier),
  ...constatsPartCitee(html, p.fichier),
  ...constatsImages(html, p.fichier),
  ...constatsRessourcesTierces(html, p.fichier),
  ...constatsMentionEtSignalement(html, p.fichier, p.adressePage),
  ...constatsMenuEtPied(html, p.fichier, { pages: PAGES_DU_MENU, aPropos: A_PROPOS }, p.adressePage),
  ...constatsMaillage(html, p.fichier, { parent: p.mere, enfants: p.enfants, liees: pagesASuivre(p.page.id, site).map(adresse).filter((a) => !p.enfants.includes(a)) }),
  ...constatsPhotoDeLaPage(html, p.fichier, site.photos?.get(p.page.id)),
];

/** Copie du frontmatter, modifiée. */
export type Champs = Record<string, any>;
export const avec = (p: Construite, f: (brut: Champs) => void): Record<string, unknown> => {
  const copie = structuredClone(p.brut) as Champs;
  f(copie);
  return copie;
};
export const modifie = (html: string, f: ($: cheerio.CheerioAPI) => void): string => {
  const $ = cheerio.load(html);
  f($);
  return $.html();
};
