// ---------------------------------------------------------------------------------------------
// Pages informatives au format 3 (demande de changement n° 51, lot 3) : niveaux et fluides, pneus et obligations.
//
// Le lecteur y vient avec une question (« quel liquide de frein mettre ? », « faut-il des pneus hiver ? »). La page y répond en une ou
// deux phrases sous le titre, puis dit quoi faire dans chaque situation. Elle est blanche, comme celle du niveau d'huile : la bande de
// couleur est réservée aux voyants, la bande sombre aux pannes.
//
// Ordre : fil d'Ariane, H1 · signature (mention IA) · réponse directe · une à quatre situations, puis la consigne sur autoroute · photo ou
// illustration, à droite du titre sur ordinateur · sommaire · texte rédigé · à lire ensuite · extraits des notices · sources.
// Dans le texte : le tableau de la page (élément unique, marqueur {{tableau}}) et, sur une page pneus et obligations, ce que dit le texte
// officiel (marqueur {{loi}}, mêmes lignes que la fiche des autres formats : src/lib/fiche-texte.ts).
// ---------------------------------------------------------------------------------------------
import { adresseMethode } from './composants.ts';
import { texteHtml } from './html.ts';
import { modeleFicheTexte, type FicheTexte } from './fiche-texte.ts';
import { contexte, corpsDePage, filEtTitre, pageFinie, signatureFormat3, situationsHtml, visuel, type BlocsDuType, type RenduDuTexte } from './format3.ts';
import { imageDuCas } from './format3-dessins.ts';
import type { DonneesSite } from './gabarit.ts';
import type { PageEditoriale } from '../schemas/pages.ts';

/** Le texte officiel en bref (marqueur {{loi}}) : son nom, où le lire, et selon la page la période, les zones, les défaillances, le délai. */
export const loiHtml = (fiche: FicheTexte): string =>
  `<dl class="fiche" data-texte-reference>${fiche.lignes.map((l) => `<div data-fiche-ligne><dt>${texteHtml(l.intitule)}</dt><dd>${texteHtml(l.valeur)}</dd></div>`).join('')}</dl>`;

/** Page niveaux et fluides, ou pneus et obligations : voir l'ordre en tête de ce fichier. */
export function pageReponseFormat3(page: PageEditoriale, site: DonneesSite, corpsHtml: string, rendu: RenduDuTexte): string {
  const c = contexte(page, site, corpsHtml);
  const { reponse_directe: reponse } = page;
  if (reponse === undefined) throw new Error(`page « ${page.id} » au format 3 : réponse directe absente (page informative)`);
  const { fil, h1 } = filEtTitre(c);
  const duType: BlocsDuType = { ...('texte_reference' in page && { loi: loiHtml(modeleFicheTexte(page, site.sources)) }) };
  return pageFinie(
    c,
    [
      `<div class="sans-bande"><div class="l haut-reponse">${fil}${h1}${signatureFormat3(page, adresseMethode(site.plan), c.lignes, site.sources)}<p class="reponse" data-reponse-directe>${texteHtml(reponse)}</p>`,
      situationsHtml(c, (cas) => imageDuCas(c, cas)),
      `${visuel(c, 'dessous')}</div></div>`,
      corpsDePage(c, corpsHtml, rendu, duType),
    ].join(''),
  );
}
