// ---------------------------------------------------------------------------------------------
// Pages du socle au format 3 (« à propos », mentions légales, « réutiliser ») et page 404 : demande de changement n° 51,
// lot 3. Le même en-tête, le même pied et les mêmes filets que les autres pages ; ni encadré, ni situation, ni source. Le H1,
// une ligne (mention IA et date de mise à jour), le sommaire « Sur cette page », puis le texte. Les textes viennent de la page,
// de editeur.ts, de charte.ts et de page-404.ts : ce module les place et ne les récrit pas.
// ---------------------------------------------------------------------------------------------
import { attributHtml, decoderEntites, texteHtml } from './html.ts';
import { dateAffichee } from './cout.ts';
import { FORMAT2, insecableApresPage, titresDesSections } from './format2.ts';
import { mentionFormat3, motsUnis, navDuSommaire } from './format3.ts';
import { LIEN_ACCUEIL_404, PHRASE_404, TITRE_404 } from './page-404.ts';
import type { PageSaisie } from '../schemas/pages.ts';

/** Le texte rédigé, une section par titre de niveau 2, comme sur les pages de conseil. */
const sections = (html: string): string =>
  html
    .split(/(?=<h2\b)/)
    .filter((partie) => partie.trim() !== '')
    .map((partie) => (partie.startsWith('<h2') ? `<section>${partie}</section>` : partie))
    .join('');

/** Ce que le modèle du socle place : les blocs générés avant et après le texte rédigé, déjà rendus. */
export interface ContenuDuSocle {
  avant?: string;
  corps: string;
  apres?: string;
}

/** H1, puis la mention IA et la date sur la même ligne : au format 3, rien ne sépare la mention du titre (MENTION-IA-POSITION). */
const ouverture = (titre: string, suite: string): string => `<div class="sans-bande"><div class="l"><h1>${texteHtml(titre)}</h1>${suite}</div></div>`;

export function pageSocleFormat3(page: Pick<PageSaisie<'socle'>, 'id' | 'title' | 'date_modification'>, contenu: ContenuDuSocle): string {
  const texte = [
    contenu.avant === undefined ? '' : `<div class="texte">${contenu.avant}</div>`,
    `<div class="texte" data-corps>${sections(contenu.corps)}</div>`,
    contenu.apres === undefined ? '' : `<div class="texte">${contenu.apres}</div>`,
  ].join('');
  const entrees = titresDesSections(texte).map((t) => ({ ancre: t.ancre, libelle: decoderEntites(t.titreHtml) }));
  if (entrees.length === 0 || entrees.some((e) => e.ancre === '')) throw new Error(`page « ${page.id} » : chaque partie du texte a un titre de niveau 2 avec son ancre, pour le sommaire`);
  const signature = `<p class="signature" data-socle-date>${mentionFormat3()}. ${texteHtml(`Mis à jour le ${dateAffichee(page.date_modification)}.`)}</p>`;
  return motsUnis(insecableApresPage(`${ouverture(page.title, signature)}<div class="l corps"><div>${navDuSommaire('sommaire', entrees)}${texte}</div><aside class="cote">${navDuSommaire('', entrees)}</aside></div>`));
}

/** Contenu de la page 404 au format 3 : le titre, la phrase, puis la liste des voyants (si elle est construite) et l'accueil. */
export function page404Format3(entree: { adresseOutil?: string | undefined }): string {
  const lien = (adresse: string, libelle: string): string => `<li><a href="${attributHtml(adresse)}">${texteHtml(libelle)}</a></li>`;
  const accueil = LIEN_ACCUEIL_404.charAt(0).toUpperCase() + LIEN_ACCUEIL_404.slice(1);
  const liens = [...(entree.adresseOutil === undefined ? [] : [lien(entree.adresseOutil, FORMAT2.boutonVoyant)]), lien('/', accueil)];
  return `<div class="introuvable">${ouverture(TITRE_404, `<p class="signature">${mentionFormat3()}.</p><p class="reponse">${texteHtml(PHRASE_404)}</p><ul class="suite">${liens.join('')}</ul>`)}</div>`;
}
