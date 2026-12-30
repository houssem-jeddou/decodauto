// ---------------------------------------------------------------------------------------------
// Dessins au trait des situations sans voyant, au format 3 (demandes de changement n° 49 à n° 51) : pages panne, tutoriel et dossier
// (src/lib/format3-panne.ts), pages niveaux et fluides, pneus et obligations (src/lib/format3-reponse.ts).
//
// Blancs sur la tuile sombre des voyants, dessinés par nos soins (grille de 64, trait de 4, comme les pictogrammes du site). Un dessin
// montre l'objet dont parle la situation : l'organe où l'on sent la panne, le bocal que l'on regarde, le document que l'on tient. Il ne
// dit jamais la gravité : ni couleur d'alerte, ni panneau de danger. Le titre de la situation le dit toujours en mots.
// ---------------------------------------------------------------------------------------------
import { pictogrammeDecoratif } from './composants.ts';
import { lampeDuCas, type Contexte } from './format3.ts';
import type { Cas, DessinOrgane } from '../schemas/format3.ts';

const trait = (dedans: string): string => `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg">${dedans}</svg>`;
/** Contours repris par plusieurs dessins : ce qui change entre eux est dedans. */
const BOCAL = '<rect x="13" y="21" width="38" height="33" rx="6"/><path d="M25 21v-8h14v8"/>';
const BIDON = '<path d="M14 56V20l8-8h13v8h9q6 0 6 6v30z"/>';
const LIVRE = '<path d="M32 18q-8-6-22-6v36q14 0 22 6 8-6 22-6V12q-14 0-22 6z"/><path d="M32 18v36"/>';
const FEUILLE = '<path d="M14 8h25l11 11v37H14z"/>';
/** Cinq écrous autour du moyeu : une roue sans branches, qui ne rappelle l'emblème d'aucune marque. */
const ecrous = (x: number, y: number, rayon: number): string => `<path d="${[0, 1, 2, 3, 4].map((i) => { const angle = ((-90 + 72 * i) * Math.PI) / 180; return `M${(x + rayon * Math.cos(angle)).toFixed(1)} ${(y + rayon * Math.sin(angle)).toFixed(1)}h.1`; }).join('')}"/>`;
const CALENDRIER = '<rect x="9" y="14" width="46" height="41" rx="4"/><path d="M9 26h46M21 8v11M43 8v11"/>';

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
  bocal: trait(`${BOCAL}<path d="M13 42h38"/><path d="M42 31h9"/>`),
  carburant: trait('<path d="M12 54V14q0-4 4-4h16q4 0 4 4v40zM8 54h32M18 18h12v10H18z"/><path d="M36 34h4q4 0 4 4v7q0 5 4.500 5t4.500-5V25l-8-9"/>'),
  jauge: trait('<circle cx="15" cy="14" r="7"/><path d="M20 19l26 31M36 30l-5 4M43 38l-5 4"/><path d="M53 45q-5 7-1 9t5-3q0-3-4-6z"/>'),
  cadran: trait('<path d="M9 46a24 24 0 1 1 46 0"/><path d="M32 42L45 24"/><path d="M16 33l3 1.500M32 17v4M48 33l-3 1.500"/><circle cx="32" cy="42" r="3"/>'),
  froid: trait('<path d="M32 8v48M11 20l42 24M53 20L11 44"/><path d="M26 13l6 6 6-6M26 51l6-6 6 6M12 29l8-2-2-8M52 35l-8 2 2 8M52 29l-8-2 2-8M12 35l8 2-2 8"/>'),
  rappel: trait('<rect x="8" y="15" width="48" height="35" rx="3"/><path d="M9 19l23 18 23-18"/>'),
  // Niveaux et fluides : ce que l'on lit sur le bocal, le bidon ou la notice.
  'bocal-bas': trait(`${BOCAL}<path d="M13 48h38"/><path d="M42 39h9M42 30h9"/>`),
  'bocal-vide': trait(`${BOCAL}<path d="M42 42h9M42 32h9"/>`),
  'bocal-baisse': trait(`${BOCAL}<path d="M13 45h38"/><path d="M32 26v12M27 33l5 5 5-5"/>`),
  goutte: trait('<path d="M32 8q-16 21-16 31a16 16 0 0 0 32 0q0-10-16-31z"/><path d="M25 40a7 7 0 0 0 7 7"/>'),
  bidon: trait(`${BIDON}<path d="M32 28q-7 9-7 13a7 7 0 0 0 14 0q0-4-7-13z"/>`),
  'bidon-doute': trait(`${BIDON}<path d="M26 33q0-6 6-6t6 5q0 4-6 7v3M32 48h.1"/>`),
  notice: trait(`${LIVRE}<path d="M38 32l4 4 7-8"/>`),
  'notice-non': trait(`${LIVRE}<path d="M39 27l8 8M47 27l-8 8"/>`),
  // Pneus et obligations : le pneu, ce qu'il faut dans le coffre, le panneau, le procès-verbal, la date.
  pneu: trait('<circle cx="32" cy="32" r="24"/><circle cx="32" cy="32" r="15"/>' + ecrous(32, 32, 7)),
  'pneu-hiver': trait('<circle cx="32" cy="32" r="25"/><path d="M32 18v28M19.900 25l24.200 14M44.100 25L19.900 39"/><path d="M28 20.500l4 4 4-4M28 43.500l4-4 4 4"/>'),
  chaines: trait('<path d="M28 36l8-8M22 30l-6 6a8.500 8.500 0 0 0 12 12l6-6M42 34l6-6a8.500 8.500 0 0 0-12-12l-6 6"/>'),
  'panneau-chaines': trait('<circle cx="32" cy="26" r="21"/><path d="M32 47v12"/><path d="M29.500 28.500l5-5M26 25l-3 3a5.300 5.300 0 0 0 7.500 7.500l3-3M38 27l3-3a5.300 5.300 0 0 0-7.500-7.500l-3 3"/>'),
  // Bande de roulement vue de face : le témoin d'usure barre les rainures.
  'pneu-use': trait('<rect x="17" y="6" width="30" height="52" rx="9"/><path d="M27 6v18M37 6v18M27 40v18M37 40v18"/><path d="M22 32h20"/>'),
  'pneu-abime': trait('<path d="M41 9.700a24 24 0 1 0 13.300 13.300"/><circle cx="31" cy="33" r="11"/><path d="M52 7l-9 10 8 2-9 9"/>'),
  trottoir: trait('<circle cx="22" cy="31" r="18"/><circle cx="22" cy="31" r="9"/><path d="M22 31h.1"/><path d="M4 54h33M37 54V42h23v12"/>'),
  'pv-s': trait(`${FEUILLE}<path d="M38 29q-1-4-6-4t-6 4.500q0 3.500 6 4.500t6 5q0 4.500-6 4.500t-6-4"/>`),
  'pv-r': trait(`${FEUILLE}<path d="M26 45V25h6q6 0 6 5.500T32 36h-6M32 36l7 9"/>`),
  calendrier: trait(`${CALENDRIER}<path d="M24 40l6 6 11-12"/>`),
  'calendrier-passe': trait(`${CALENDRIER}<path d="M25 34l14 13M39 34L25 47"/>`),
  sablier: trait('<path d="M16 9h32M16 55h32"/><path d="M20 9v7q0 7 12 16-12 9-12 16v7M44 9v7q0 7-12 16 12 9 12 16v7"/><path d="M27 50h10M32 41v2"/>'),
};

/** Tuile d'une situation : le voyant de la base s'il y en a un, sinon le dessin au trait. */
export function imageDuCas(c: Contexte, cas: Cas): string {
  if (cas.dessin === undefined) return lampeDuCas(c, cas);
  return `<span class="lampe organe" data-dessin="${cas.dessin}">${pictogrammeDecoratif(DESSINS_ORGANES[cas.dessin])}</span>`;
}
