// ---------------------------------------------------------------------------------------------
// Page panne au format 3 (demandes de changement n° 49 et n° 51 ; premier emploi : « voiture qui tremble », demande n° 50, lot 3).
//
// Ordre : fil d'Ariane et H1 dans une bande sombre, avec le dessin de ce que le lecteur sent · signature (mention IA) · une à
// quatre situations, puis la consigne sur autoroute · photo ou illustration · sommaire · texte rédigé (l'arbre de décision, élément
// unique, dans sa première partie ; tableau des pannes) · à lire ensuite · extraits des notices · sources.
//
// La bande n'a pas de couleur d'alerte : une panne n'est pas un voyant, et l'orange ou le rouge y diraient un niveau que seules les
// situations fixent. Une situation sans voyant porte un dessin d'organe (`dessin`), blanc sur la tuile sombre : il dit où l'on sent
// la panne, jamais sa gravité.
// ---------------------------------------------------------------------------------------------
import { adresseMethode, pictogrammeDecoratif } from './composants.ts';
import { attributHtml, typographier } from './html.ts';
import { insecableApresPage } from './format2.ts';
import { autorouteHtml, casDePlace, casHtml, contexte, corpsDePage, filEtTitre, lampeDuCas, motsUnis, signatureFormat3, verifierTousPoses, visuel, type Contexte, type RenduDuTexte } from './format3.ts';
import type { DonneesSite } from './gabarit.ts';
import { CAS_HAUT_MAX, type Cas, type DessinOrgane } from '../schemas/format3.ts';
import type { PageEditoriale } from '../schemas/pages.ts';

const trait = (dedans: string): string => `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg">${dedans}</svg>`;
/** Dessins d'organes, au trait des pictogrammes du site (grille de 64, trait de 4), dessinés par nos soins. */
export const DESSINS_ORGANES: Readonly<Record<DessinOrgane, string>> = {
  volant: trait('<circle cx="32" cy="32" r="18"/><circle cx="32" cy="32" r="5"/><path d="M14 32h13M37 32h13M32 37v13"/><path d="M8 23q-3 9 0 18M56 23q3 9 0 18"/>'),
  pedale: trait('<path d="M32 8v24"/><rect x="18" y="32" width="28" height="18" rx="4"/><path d="M26 38v6M32 38v6M38 38v6"/><path d="M11 33q-3 8 0 16M53 33q3 8 0 16"/>'),
  moteur: trait('<path d="M15 26h6v-6h15v6h7l6 6h3v13h-4l-6 6H27l-6-6h-6z"/><path d="M15 32h-5v9h5"/><path d="M22 14h12M28 20v-6"/>'),
};

/** Tuile d'une situation : le voyant de la base s'il y en a un, sinon le dessin de l'organe. */
function imageDuCas(c: Contexte, cas: Cas): string {
  if (cas.dessin === undefined) return lampeDuCas(c, cas);
  return `<span class="lampe organe" data-dessin="${cas.dessin}">${pictogrammeDecoratif(DESSINS_ORGANES[cas.dessin])}</span>`;
}

export function pagePanneFormat3(page: PageEditoriale, site: DonneesSite, corpsHtml: string, rendu: RenduDuTexte): string {
  const c = contexte(page, site, corpsHtml);
  const { fil, h1 } = filEtTitre(c);
  const cas = casDePlace(c, 'haut');
  const premier = cas[0];
  if (premier === undefined || cas.length > CAS_HAUT_MAX) throw new Error(`page « ${page.id} » au format 3 : une à ${CAS_HAUT_MAX} situations de place « haut » ; trouvé : ${cas.length}`);
  const enseigne = premier.dessin !== undefined ? `<div class="enseigne">${pictogrammeDecoratif(DESSINS_ORGANES[premier.dessin])}</div>` : '';
  const classe = cas.length === 3 ? '' : ` n${cas.length}`;
  const html = [
    '<div class="haut neutre">',
    `<div class="bande">${fil}${h1}${enseigne}</div>`,
    signatureFormat3(page, adresseMethode(site.plan)),
    `<ul class="cas${classe}" role="list" data-encadre-decision aria-label="${attributHtml(typographier(page.question_decision))}">${cas.map((k) => casHtml(c, k, 'h2', imageDuCas(c, k))).join('')}${autorouteHtml(c, 'h2')}</ul>`,
    visuel(c, 'vue'),
    '</div>',
    corpsDePage(c, corpsHtml, rendu),
  ].join('');
  verifierTousPoses(c);
  return motsUnis(insecableApresPage(html));
}
