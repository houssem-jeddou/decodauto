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
// officiel (marqueur {{loi}}, mêmes lignes que la fiche des autres formats : src/lib/fiche-texte.ts, avec un lien vers le texte).
// ---------------------------------------------------------------------------------------------
import { adresseMethode } from './composants.ts';
import { attributHtml, texteHtml } from './html.ts';
import type { SourceDuRegistre } from './composants.ts';
import { INTITULE_OU_LE_LIRE, modeleFicheTexte, type PageTexte } from './fiche-texte.ts';
import { contexte, corpsDePage, filEtTitre, pageFinie, signatureFormat3, situationsHtml, visuel, type BlocsDuType, type RenduDuTexte } from './format3.ts';
import { imageDuCas } from './format3-dessins.ts';
import type { DonneesSite } from './gabarit.ts';
import type { PageEditoriale } from '../schemas/pages.ts';

/** Libellé du lien vers le texte officiel, selon sa nature. */
export const LIRE_LE_TEXTE: Readonly<Record<PageTexte['texte_reference']['nature'], string>> = { legifrance: 'Lire sur Légifrance', 'arrete-prefectoral': 'Lire l\'arrêté' };

/** Une ligne du texte officiel en bref ; celle de son nom porte le lien vers le texte. */
export interface LigneDeLaLoi {
  intitule: string;
  valeur: string;
  lien?: { adresse: string; libelle: string };
}

/**
 * Le texte officiel en bref : les lignes de la fiche des autres formats (src/lib/fiche-texte.ts). « Où le lire » y répétait en entier le
 * nom du texte : un lien vers son adresse du registre, à la suite de ce nom, le remplace.
 */
export function lignesDeLaLoi(page: PageTexte, sources: ReadonlyMap<string, Pick<SourceDuRegistre, 'titre' | 'url'>>): LigneDeLaLoi[] {
  const { nature, source } = page.texte_reference;
  const adresse = sources.get(source)?.url;
  if (adresse === undefined) throw new Error(`texte officiel « ${source} » : aucune adresse au registre des sources (data/sources.json)`);
  return modeleFicheTexte(page, sources)
    .lignes.filter((l) => l.intitule !== INTITULE_OU_LE_LIRE)
    .map((l, i) => (i === 0 ? { ...l, lien: { adresse, libelle: LIRE_LE_TEXTE[nature] } } : l));
}

/** Le texte officiel en bref (marqueur {{loi}}) : son nom et son lien, puis selon la page la période, les zones, les défaillances, le délai. */
export const loiHtml = (lignes: readonly LigneDeLaLoi[]): string =>
  `<dl class="fiche" data-texte-reference>${lignes.map((l) => `<div data-fiche-ligne><dt>${texteHtml(l.intitule)}</dt><dd>${texteHtml(l.valeur)}${l.lien !== undefined ? ` <a class="uni" href="${attributHtml(l.lien.adresse)}" rel="noopener">${texteHtml(l.lien.libelle)}</a>` : ''}</dd></div>`).join('')}</dl>`;

/** Page niveaux et fluides, ou pneus et obligations : voir l'ordre en tête de ce fichier. */
export function pageReponseFormat3(page: PageEditoriale, site: DonneesSite, corpsHtml: string, rendu: RenduDuTexte): string {
  const c = contexte(page, site, corpsHtml);
  const { reponse_directe: reponse } = page;
  if (reponse === undefined) throw new Error(`page « ${page.id} » au format 3 : réponse directe absente (page informative)`);
  const { fil, h1 } = filEtTitre(c);
  const duType: BlocsDuType = { ...('texte_reference' in page && { loi: loiHtml(lignesDeLaLoi(page, site.sources)) }) };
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
