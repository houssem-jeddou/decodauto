// ---------------------------------------------------------------------------------------------
// Pages panne, tutoriel et dossier au format 3 (demandes de changement n° 49 et n° 51 ; premier emploi : « voiture qui tremble », demande
// n° 50, lot 3).
//
// Ordre : fil d'Ariane et H1 dans une bande sombre, avec le dessin de la première situation · signature (mention IA) · une à quatre
// situations, puis la consigne sur autoroute · photo ou illustration · sommaire · texte rédigé · à lire ensuite · extraits des notices ·
// sources. Dans le texte : l'arbre de décision d'une panne (élément unique) dans sa première partie ; les étapes d'un tutoriel, précédées
// de ce qu'il faut prévoir (marqueur {{tutoriel}}) ; l'historique d'un dossier (marqueur {{historique}}) ; le tableau des pannes et des
// prix ({{pannes}}).
//
// La bande n'a pas de couleur d'alerte : une panne n'est pas un voyant, et l'orange ou le rouge y diraient un niveau que seules les
// situations fixent. Une situation sans voyant porte un dessin au trait (`dessin`), blanc sur la tuile sombre : il dit où l'on sent
// la panne ou ce que l'on voit, jamais sa gravité.
// ---------------------------------------------------------------------------------------------
import { INSECABLE, texteHtml } from './html.ts';
import { modeleFicheTutoriel, type EntreeDuJournal } from './fiche-panne.ts';
import { casDePlace, contexte, corpsDePage, ouvertureHtml, pageFinie, voyantsDuCas, type BlocsDuType, type Contexte, type RenduDuTexte } from './format3.ts';
import { DESSINS_ORGANES, imageDuCas } from './format3-dessins.ts';
import type { DonneesSite } from './gabarit.ts';
import type { PageEditoriale } from '../schemas/pages.ts';

/** Dessin de la bande : celui de la première situation. Un voyant y est blanc : la couleur reste à la tuile du voyant allumé. */
function dessinDeLaBande(c: Contexte): string | undefined {
  const premier = casDePlace(c, 'haut')[0];
  if (premier === undefined) return undefined;
  if (premier.dessin !== undefined) return DESSINS_ORGANES[premier.dessin];
  const voyant = voyantsDuCas(premier, c.lignes[(premier.ligne ?? 0) - 1]?.voyant, c.site.voyants)?.[0];
  return voyant === undefined ? undefined : c.site.pictogrammes.get(voyant.pictogramme);
}

/** Avant les étapes d'un tutoriel (marqueur {{tutoriel}}) : ce qu'il faut, le temps, la difficulté, et quand laisser faire un garage. */
export function tutorielHtml(tutoriel: Parameters<typeof modeleFicheTutoriel>[0]): string {
  return `<dl class="fiche" data-fiche-tutoriel>${modeleFicheTutoriel(tutoriel).map((l) => `<div data-fiche-ligne><dt>${texteHtml(l.intitule)}</dt><dd>${texteHtml(l.valeur)}</dd></div>`).join('')}</dl>`;
}

const jour = (date: Date): string => date.toISOString().slice(0, 10);
/** Historique d'un dossier (marqueur {{historique}}) : ses modifications, de la plus récente à la plus ancienne. */
export function historiqueHtml(journal: readonly EntreeDuJournal[]): string {
  const entrees = [...journal].sort((a, b) => b.date.getTime() - a.date.getTime());
  return `<ul class="historique" data-historique-dossier>${entrees.map((e) => `<li data-historique-entree><time datetime="${jour(e.date)}">${jour(e.date).split('-').reverse().join('/')}</time>${INSECABLE}: ${texteHtml(e.resume)}</li>`).join('')}</ul>`;
}

/** Page panne, tutoriel ou dossier : voir l'ordre en tête de ce fichier. */
export function pagePanneFormat3(page: PageEditoriale, site: DonneesSite, corpsHtml: string, rendu: RenduDuTexte): string {
  const c = contexte(page, site, corpsHtml);
  const duType: BlocsDuType = {
    ...(page.tutoriel !== undefined && { tutoriel: tutorielHtml(page.tutoriel) }),
    ...('journal_modifications' in page && { historique: historiqueHtml(page.journal_modifications) }),
  };
  return pageFinie(c, [ouvertureHtml(c, { bande: 'neutre', enseigne: dessinDeLaBande(c), image: (cas) => imageDuCas(c, cas) }), corpsDePage(c, corpsHtml, rendu, duType)].join(''));
}
