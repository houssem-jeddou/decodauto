// ---------------------------------------------------------------------------------------------
// Contrôles des blocs propres à un type de page au format 3 (demande de changement n° 51, lot 2), appelés par controlerFormat3. Ils
// remplacent, à la même exigence, ceux que le format 2 fait sur ses fiches (CODE-*, FICHE-TUTORIEL-*, HISTORIQUE-*) :
//  - FORMAT3-CODE : une page de code dit, juste après la signature et avant toute consigne, ce que veut dire le code, en une phrase qui
//    n'est pas une consigne ; elle affiche son nom officiel, pour quelles marques et quels moteurs il vaut, la consigne d'un code lu sans
//    voyant allumé, au texte exact, après les situations de l'encadré, et chaque cas décrit par marque avec ses sources ;
//  - FORMAT3-TUTORIEL : un tutoriel du type panne affiche, avant ses étapes, ce qu'il faut, le temps, la difficulté et quand laisser
//    faire un garage ;
//  - FORMAT3-HISTORIQUE : un dossier affiche chaque entrée de son journal des modifications, de la plus récente à la plus ancienne ;
//  - FORMAT3-LOI : une page pneus et obligations affiche une fois, au texte exact, ce que dit le texte officiel : son nom, avec un lien
//    vers son adresse du registre, et selon la page la période, les zones, les défaillances, le délai (mêmes lignes que la fiche des
//    autres formats, FICHE-TEXTE-*) ;
//  - FORMAT3-ARBRE-VOYANT : dans l'arbre de décision, une réponse qui donne le verdict d'un voyant de la base nomme ce voyant, elle ou sa
//    question, et ce qui le distingue d'un autre au même dessin (couleur, fixe ou clignotant).
// Un de ces blocs sur un autre type de page est une erreur. Module testé par tests/format3-types.test.ts.
// ---------------------------------------------------------------------------------------------
import type * as cheerio from 'cheerio';
import { normaliserTexte } from './empreinte.ts';
import { MOTS_ACTION_ARBRE, MOTS_VERDICT_ARBRE, modeleFicheTutoriel } from './fiche-panne.ts';
import type { SourceDuRegistre } from './composants.ts';
import { SANS_VOYANT } from './format3-code.ts';
import { lignesDeLaLoi } from './format3-reponse.ts';
import type { PageEditoriale } from '../schemas/pages.ts';

type Signaler = (regle: string, message: string) => void;
type Registre = ReadonlyMap<string, SourceDuRegistre>;
const n = normaliserTexte;

/** Sur les données : ce que veut dire le code, en clair, sur une page de code et sur elle seule ; jamais une consigne. */
export function constatsEnClair(page: PageEditoriale, signaler: Signaler): void {
  const enClair = page.format3?.en_clair;
  if (!('code' in page)) {
    if (enClair !== undefined) signaler('FORMAT3-CODE', '« en_clair » est réservé à la page d\'un code défaut');
    return;
  }
  if (enClair === undefined) signaler('FORMAT3-CODE', 'une page de code dit ce que veut dire le code, en une phrase (« en_clair »)');
  else if (MOTS_VERDICT_ARBRE.test(n(enClair)) || MOTS_ACTION_ARBRE.test(n(enClair))) signaler('FORMAT3-CODE', `« en_clair » dit ce que veut dire le code, jamais quoi faire (les situations le disent, avec leur niveau) : « ${enClair} »`);
}

/** Mots qui disent pour quels moteurs vaut un code (champ « carburant »), attendus dans le texte de la page. */
const MOTEURS: Readonly<Record<string, readonly string[]>> = { essence: ['essence'], diesel: ['diesel'], 'essence et diesel': ['essence', 'diesel'] };

/**
 * Comment l'arbre de décision nomme un voyant dont une réponse donne le verdict (« {{verdict:<voyant>}} ») : son nom dans les mots du
 * lecteur, puis ce qui le distingue d'un autre voyant au même dessin. Textes comparés sans accents ni ponctuation (n). Un voyant qui
 * n'est pas ici s'y ajoute avant d'être cité dans un arbre.
 */
export const VOYANTS_DE_L_ARBRE: Readonly<Record<string, { nom: string; mots: readonly RegExp[] }>> = {
  'moteur-orange-fixe': { nom: 'voyant moteur orange, sans clignoter', mots: [/voyant moteur/, /orange/, /sans clignoter|fixe/] },
  'moteur-orange-clignotant': { nom: 'voyant moteur qui clignote', mots: [/voyant moteur/, /(?<!sans )clignot/] },
  'moteur-rouge': { nom: 'voyant moteur rouge', mots: [/voyant moteur/, /rouge/] },
  'temperature-rouge': { nom: 'voyant de température rouge', mots: [/voyant de temperature/, /rouge/] },
  'huile-pression-rouge': { nom: 'voyant d\'huile rouge', mots: [/voyant d huile/, /rouge/] },
  'batterie-rouge': { nom: 'voyant batterie', mots: [/voyant batterie/] },
  prechauffage: { nom: 'voyant de préchauffage', mots: [/voyant de prechauffage/] },
};

/** Sur la page construite : chaque réponse de l'arbre qui donne le verdict d'un voyant le nomme, elle ou sa question. */
function constatsArbreVoyants($: ReturnType<typeof cheerio.load>, signaler: Signaler): void {
  $('[data-element-unique="arbre-de-decision"] [data-voyant-cite]').each((_, el) => {
    const id = $(el).attr('data-voyant-cite') ?? '';
    const reponse = $(el).closest('li');
    const question = reponse.parent().closest('li').clone();
    question.children('ul, ol').remove();
    const voulu = VOYANTS_DE_L_ARBRE[id];
    const dit = `${question.text()} ${reponse.text()}`.replace(/\s+/g, ' ').trim();
    if (voulu === undefined) signaler('FORMAT3-ARBRE-VOYANT', `le voyant « ${id} » est cité dans l'arbre sans que l'on sache comment le nommer : l'ajouter à VOYANTS_DE_L_ARBRE`);
    else if (!voulu.mots.every((mot) => mot.test(n(dit)))) signaler('FORMAT3-ARBRE-VOYANT', `une réponse de l'arbre donne le verdict d'un voyant que ni elle ni sa question ne nomment (${voulu.nom}) : « ${dit.slice(0, 120)} »`);
  });
}

/** Sur la page construite : les blocs du type de la page, au texte exact, et ceux-là seulement. */
export function constatsBlocsDuType(page: PageEditoriale, $: ReturnType<typeof cheerio.load>, sources: Registre, signaler: Signaler): void {
  constatsDuCode(page, $, signaler);
  constatsDeLaLoi(page, $, sources, signaler);
  constatsArbreVoyants($, signaler);

  const fiche = $('[data-fiche-tutoriel]');
  // La page « niveau d'huile » (type fluide) garde l'ouverture propre à son modèle : ce qu'il faut y est dit en tête des gestes.
  if (page.tutoriel === undefined || !('contexte' in page)) {
    if (fiche.length > 0) signaler('FORMAT3-TUTORIEL', 'ce qu\'il faut prévoir (data-fiche-tutoriel) est affiché sur une page qui n\'est pas un tutoriel');
  } else {
    const lues = fiche.find('[data-fiche-ligne]').toArray().map((el) => `${n($(el).children('dt').text())} : ${n($(el).children('dd').text())}`);
    const voulues = modeleFicheTutoriel(page.tutoriel).map((l) => `${n(l.intitule)} : ${n(l.valeur)}`);
    if (fiche.length !== 1 || lues.join('\n') !== voulues.join('\n')) signaler('FORMAT3-TUTORIEL', `un tutoriel affiche une fois, au texte exact, ce qu'il faut prévoir : ${modeleFicheTutoriel(page.tutoriel).map((l) => l.intitule).join(', ')}`);
    const ordre = $('*').toArray();
    const [ouFiche, ouEtapes] = [fiche[0], $('[data-tutoriel-etapes]')[0]].map((el) => (el === undefined ? -1 : ordre.indexOf(el)));
    if (ouFiche === undefined || ouEtapes === undefined || ouFiche < 0 || ouEtapes < 0 || ouFiche > ouEtapes) signaler('FORMAT3-TUTORIEL', 'ce qu\'il faut prévoir, et quand laisser faire un garage, se lit avant les étapes');
  }

  const historique = $('[data-historique-dossier]');
  if (!('journal_modifications' in page)) {
    if (historique.length > 0) signaler('FORMAT3-HISTORIQUE', 'historique (data-historique-dossier) affiché sur une page qui n\'est pas un dossier');
    return;
  }
  const lues = historique.find('[data-historique-entree]').toArray().map((el) => `${$(el).find('time').attr('datetime') ?? ''} ${n($(el).text())}`);
  const jour = (date: Date): string => date.toISOString().slice(0, 10);
  const voulues = [...page.journal_modifications].sort((a, b) => b.date.getTime() - a.date.getTime()).map((e) => `${jour(e.date)} ${n(`${jour(e.date).split('-').reverse().join('/')} : ${e.resume}`)}`);
  if (historique.length !== 1 || lues.join('\n') !== voulues.join('\n')) signaler('FORMAT3-HISTORIQUE', `un dossier affiche une fois son historique, ${voulues.length} entrée(s), de la plus récente à la plus ancienne (date et résumé)`);
}

function constatsDeLaLoi(page: PageEditoriale, $: ReturnType<typeof cheerio.load>, sources: Registre, signaler: Signaler): void {
  const loi = $('[data-texte-reference]');
  if (!('texte_reference' in page)) {
    if (loi.length > 0) signaler('FORMAT3-LOI', 'ce que dit le texte officiel (data-texte-reference) est affiché sur une page qui n\'est pas une page pneus et obligations');
    return;
  }
  const lignes = lignesDeLaLoi(page, sources);
  const voulues = lignes.map((l) => `${n(l.intitule)} : ${n([l.valeur, l.lien?.libelle ?? ''].join(' '))} ${l.lien?.adresse ?? ''}`);
  const lues = loi.find('[data-fiche-ligne]').toArray().map((el) => `${n($(el).children('dt').text())} : ${n($(el).children('dd').text())} ${$(el).find('a').attr('href') ?? ''}`);
  if (loi.length !== 1 || lues.join('\n') !== voulues.join('\n')) signaler('FORMAT3-LOI', `une page pneus et obligations affiche une fois ({{loi}}), au texte exact, ce que dit le texte officiel, avec un lien vers ce texte : ${lignes.map((l) => l.intitule).join(', ')}`);
}

function constatsDuCode(page: PageEditoriale, $: ReturnType<typeof cheerio.load>, signaler: Signaler): void {
  const [enClair, sansVoyant, marques] = [$('[data-en-clair]'), $('[data-sans-voyant]'), $('[data-cas-par-marque]')];
  if (!('code' in page)) {
    if (enClair.length + sansVoyant.length + marques.length > 0) signaler('FORMAT3-CODE', 'bloc d\'une page de code (en clair, aucun voyant allumé, cas par marque) affiché sur un autre type de page');
    return;
  }
  if (enClair.length !== 1 || n(enClair.text()) !== n(page.format3?.en_clair ?? '')) signaler('FORMAT3-CODE', `sous la signature, ce que veut dire le code : « ${page.format3?.en_clair ?? ''} »`);
  const lu = sansVoyant.find('h2, p').toArray().map((el) => n($(el).text()));
  const apres = sansVoyant.prevAll('[data-encadre-ligne]').length === $('[data-encadre-ligne]').length;
  if (sansVoyant.length !== 1 || lu.join('|') !== [SANS_VOYANT.titre, SANS_VOYANT.consigne, SANS_VOYANT.suite].map(n).join('|') || !apres) {
    signaler('FORMAT3-CODE', `après les situations de l'encadré, le code lu sans voyant allumé : « ${SANS_VOYANT.titre} », « ${SANS_VOYANT.consigne} », « ${SANS_VOYANT.suite} »`);
  }
  // Nom officiel, marques et moteurs : ce que donnait la fiche du code au format 2, dit dans le titre ou dans le texte.
  const dit = `${n($('h1').text())} ¶ ${n($('[data-corps]').text())}`;
  if (!dit.includes(n(page.libelle))) signaler('FORMAT3-CODE', `la page affiche le nom officiel du code, dans son titre ou son texte : « ${page.libelle} »`);
  const portee = page.portee === 'generique' ? ['toutes les marques'] : (page.marques ?? []);
  const tus = [...portee, ...(MOTEURS[page.carburant] ?? [])].filter((mot) => !dit.includes(n(mot)));
  if (tus.length > 0) signaler('FORMAT3-CODE', `la page dit pour quelles marques et quels moteurs vaut le code ; il manque : ${tus.map((t) => `« ${t} »`).join(', ')}`);

  const voulus = page.precisions_par_marque ?? [];
  const rangees = marques.find('[data-cas-marque]').toArray().map((el) => {
    const li = $(el);
    return [n(li.children('h3').text()), n(li.children('p').not('.source').text()), li.find('[data-source-id]').toArray().map((s) => $(s).attr('data-source-id') ?? '').join(',')].join('¶');
  });
  if (marques.length !== (voulus.length > 0 ? 1 : 0) || rangees.join('¶¶') !== voulus.map((v) => [n(v.marque), n(v.precision), v.sources.join(',')].join('¶')).join('¶¶')) {
    signaler('FORMAT3-CODE', `chaque cas décrit par marque, dans l'ordre de la page, au texte exact et avec ses sources ; attendus : ${voulus.length}, trouvés : ${rangees.length}`);
  }
}
