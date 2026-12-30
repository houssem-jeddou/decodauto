// ---------------------------------------------------------------------------------------------
// Page d'un code défaut au format 3 (demande de changement n° 51, lot 2).
//
// Ordre : fil d'Ariane et H1 dans une bande à la couleur du voyant qui s'allume avec le code, avec son dessin · signature (mention IA) ·
// le code en clair, une phrase (`format3.en_clair`) · les situations : voyant fixe, voyant qui clignote, puis aucun voyant allumé · la
// consigne sur autoroute · illustration · sommaire · texte rédigé, avec le tableau des pannes et des prix ({{pannes}}, élément unique) et les
// cas décrits par marque ({{marques}}) · à lire ensuite · extraits des notices · sources.
//
// Une page de code ne redonne pas la consigne de chaque voiture : elle mène au choix de la voiture sur la page du voyant (`lien.page`).
// Contrôle : FORMAT3-CODE (src/lib/controle-types-format3.ts).
// ---------------------------------------------------------------------------------------------
import { pictogrammeDecoratif, nomCourtSource } from './composants.ts';
import { INSECABLE, attributHtml, texteHtml } from './html.ts';
import { bandeDuVoyant, contexte, corpsDePage, lampeDuCas, ouvertureHtml, pageFinie, type RenduDuTexte } from './format3.ts';
import type { DonneesSite } from './gabarit.ts';
import type { PageEditoriale } from '../schemas/pages.ts';

/**
 * Code lu sans voyant allumé : la règle du doute de la charte (§2.4), sans niveau nouveau (décision 5 du paquet 6.6b, validée par Houssem le
 * 03/11/2026 : « Demandez l'avis d'un professionnel »), dans les mots du format 3. Aucune notice lue ne traite ce cas.
 */
export const SANS_VOYANT = {
  titre: 'Aucun voyant allumé',
  consigne: 'Demandez l’avis d’un garage.',
  suite: 'Les notices lues ici ne disent pas si vous pouvez rouler dans ce cas.',
} as const;

/** Un cas décrit par un document technique : marque, texte, sources ; dans l'ordre de la page (`precisions_par_marque`). */
type CasParMarque = { marque: string; precision: string; sources: readonly string[] };

/** Cas décrits par marque (marqueur {{marques}}) : la marque, ce que dit le document, son nom. */
export function marquesHtml(cas: readonly CasParMarque[], sources: DonneesSite['sources']): string {
  const nom = (id: string): string => {
    const source = sources.get(id);
    if (source === undefined) throw new Error(`cas par marque : source « ${id} » absente du registre`);
    return `<span data-source-id="${attributHtml(id)}">${texteHtml(nomCourtSource(source))}</span>`;
  };
  return `<ul class="marques" role="list" data-cas-par-marque>${cas.map((k) => `<li data-cas-marque><h3>${texteHtml(k.marque)}</h3><p>${texteHtml(k.precision)}</p><p class="source">${k.sources.map(nom).join(`${INSECABLE}; `)}</p></li>`).join('')}</ul>`;
}

export function pageCodeFormat3(page: PageEditoriale, site: DonneesSite, corpsHtml: string, rendu: RenduDuTexte): string {
  if (!('code' in page)) throw new Error(`page « ${page.id} » au format 3 : page d'un code défaut attendue`);
  const c = contexte(page, site, corpsHtml);
  const bande = bandeDuVoyant(c);
  const enClair = c.format3.en_clair;
  if (enClair === undefined) throw new Error(`page « ${page.id} » au format 3 : ce que veut dire le code, en une phrase (« en_clair »)`);
  const eteint = `<li data-sans-voyant><span class="lampe eteinte">${pictogrammeDecoratif(bande.enseigne ?? '')}</span><div><h2>${texteHtml(SANS_VOYANT.titre)}</h2><p class="fais">${texteHtml(SANS_VOYANT.consigne)}</p><p>${texteHtml(SANS_VOYANT.suite)}</p></div></li>`;
  const marques = page.precisions_par_marque ?? [];
  return pageFinie(c, [
    ouvertureHtml(c, { ...bande, enClair, image: (cas) => lampeDuCas(c, cas), enPlus: eteint, schema: true }),
    corpsDePage(c, corpsHtml, rendu, marques.length > 0 ? { marques: marquesHtml(marques, site.sources) } : {}),
  ].join(''));
}
