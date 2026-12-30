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
import { pictogrammeDecoratif } from './composants.ts';
import { INSECABLE, texteHtml } from './html.ts';
import { modeleFicheTutoriel, type EntreeDuJournal } from './fiche-panne.ts';
import { casDePlace, contexte, corpsDePage, lampeDuCas, ouvertureHtml, pageFinie, voyantsDuCas, type BlocsDuType, type Contexte, type RenduDuTexte } from './format3.ts';
import type { DonneesSite } from './gabarit.ts';
import type { Cas, DessinOrgane } from '../schemas/format3.ts';
import type { PageEditoriale } from '../schemas/pages.ts';

const trait = (dedans: string): string => `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg">${dedans}</svg>`;
/** Dessins au trait des situations sans voyant (grille de 64, trait de 4, comme les pictogrammes du site), dessinés par nos soins. */
export const DESSINS_ORGANES: Readonly<Record<DessinOrgane, string>> = {
  volant: trait('<circle cx="32" cy="32" r="18"/><circle cx="32" cy="32" r="5"/><path d="M14 32h13M37 32h13M32 37v13"/><path d="M8 23q-3 9 0 18M56 23q3 9 0 18"/>'),
  pedale: trait('<path d="M32 8v24"/><rect x="18" y="32" width="28" height="18" rx="4"/><path d="M26 38v6M32 38v6M38 38v6"/><path d="M11 33q-3 8 0 16M53 33q3 8 0 16"/>'),
  moteur: trait('<path d="M15 26h6v-6h15v6h7l6 6h3v13h-4l-6 6H27l-6-6h-6z"/><path d="M15 32h-5v9h5"/><path d="M22 14h12M28 20v-6"/>'),
  cle: trait('<circle cx="19" cy="32" r="11"/><path d="M30 32h26M46 32v9M55 32v7"/><path d="M16 32h.1"/>'),
  batterie: trait('<rect x="8" y="22" width="48" height="30" rx="3"/><path d="M15 22v-7h10v7M39 22v-7h10v7M16 37h9M39 37h10M44 32v10"/>'),
  'batterie-abimee': trait('<path d="M29 22H11q-3 0-3 3v24q0 3 3 3h15M41 22h12q3 0 3 3v24q0 3-3 3H38"/><path d="M15 22v-7h10v7M39 22v-7h10v7"/><path d="M35 18l-7 13 9 5-9 20"/>'),
  cables: trait('<path d="M10 10l7 14 7-14M17 24v11q0 16 15 16t15-16V24M40 10l7 14 7-14"/><path d="M44 41h.1M20 41h.1"/>'),
  echappement: trait('<path d="M6 38h25v14H6"/><path d="M40 47q8-6 2-14t2-15M51 51q9-8 2-18t2-17"/>'),
  capot: trait('<path d="M8 52V41q0-4 5-5l8-2 6-8h10l6 8 8 2q5 1 5 5v11z"/><path d="M15 44h7M42 44h7"/><path d="M25 17q4-4 0-8M38 17q4-4 0-8"/>'),
  bocal: trait('<rect x="13" y="21" width="38" height="33" rx="6"/><path d="M25 21v-8h14v8M13 42h38"/><path d="M42 31h9"/>'),
  carburant: trait('<path d="M12 54V14q0-4 4-4h16q4 0 4 4v40zM8 54h32M18 18h12v10H18z"/><path d="M36 34h4q4 0 4 4v7q0 5 4.500 5t4.500-5V25l-8-9"/>'),
  jauge: trait('<circle cx="15" cy="14" r="7"/><path d="M20 19l26 31M36 30l-5 4M43 38l-5 4"/><path d="M53 45q-5 7-1 9t5-3q0-3-4-6z"/>'),
  cadran: trait('<path d="M9 46a24 24 0 1 1 46 0"/><path d="M32 42L45 24"/><path d="M16 33l3 1.500M32 17v4M48 33l-3 1.500"/><circle cx="32" cy="42" r="3"/>'),
  froid: trait('<path d="M32 8v48M11 20l42 24M53 20L11 44"/><path d="M26 13l6 6 6-6M26 51l6-6 6 6M12 29l8-2-2-8M52 35l-8 2 2 8M52 29l-8-2 2-8M12 35l8 2-2 8"/>'),
  rappel: trait('<rect x="8" y="15" width="48" height="35" rx="3"/><path d="M9 19l23 18 23-18"/>'),
};

/** Tuile d'une situation : le voyant de la base s'il y en a un, sinon le dessin au trait. */
function imageDuCas(c: Contexte, cas: Cas): string {
  if (cas.dessin === undefined) return lampeDuCas(c, cas);
  return `<span class="lampe organe" data-dessin="${cas.dessin}">${pictogrammeDecoratif(DESSINS_ORGANES[cas.dessin])}</span>`;
}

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
