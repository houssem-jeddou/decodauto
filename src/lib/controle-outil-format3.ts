// ---------------------------------------------------------------------------------------------
// Contrôles de la page de tous les voyants au format 3 (demande de changement n° 51, lot 2 ; modèle : src/lib/outil-format3.ts). Ils
// remplacent les contrôles OUTIL-* des formats 1 et 2, dont ils gardent les règles : chaque voyant de la base une fois, son niveau, ses
// notices, son dessin dans sa couleur, une consigne jamais moins prudente que celle validée, un lien seulement vers une page construite,
// rien de caché, aucun script. Appelés par controle-format3.ts.
//
// Sur les données (constatsDeLaListe) :
//  - FORMAT3-TOUS-VOYANTS : la page outil, et elle seule, donne la liste ; chaque voyant de la base y est une fois, dans le groupe de sa
//    couleur, rouge puis orange ; les dessins sont dans l'ordre de l'accueil (GROUPES_ACCUEIL), les rangées d'un même dessin se suivent,
//    la plus grave d'abord ; une consigne ne s'écrit dans la liste que si aucune page ne la donne, une suite que si celle de la page
//    renvoie à la situation voisine ;
//  - FORMAT3-PRUDENCE : mêmes règles que pour une situation (arrêt dit en grand, gestes de l'action validée, urgence).
// Sur la page construite (constatsListeAffichee) :
//  - FORMAT3-ORDRE : signature, phrase d'aide, dessins, liste, sans rien entre eux ;
//  - FORMAT3-TOUS-VOYANTS : groupes, titres et rangées au texte exact, niveau, notices, dessins, lien vers la page du voyant ; après la
//    dernière rangée, quoi faire d'un voyant qui n'est pas dans la liste, au texte exact ;
//  - FORMAT3-DESSINS : deux groupes aux textes de l'accueil, chaque dessin mène à la première rangée de ce dessin.
// ---------------------------------------------------------------------------------------------
import * as cheerio from 'cheerio';
import { normaliserTexte } from './empreinte.ts';
import { sourcesDeLaLigne, type SourceDuRegistre } from './composants.ts';
import { GROUPES_ACCUEIL, LIGNES_SANS_ENTREE, dessinsDuGroupe } from './accueil-format3.ts';
import { ancreLigneOutil } from './outil-voyants.ts';
import { voyantsDuCas } from './format3.ts';
import { VOYANT_ABSENT, dessinsVersLaListe, rangeeDuVoyant, voyantsDeLaListe, type DonneesDeLaListe, type Rangee } from './outil-format3.ts';
import type { Format3 } from '../schemas/format3.ts';
import type { PageEditoriale } from '../schemas/pages.ts';
import { rangUrgence, rangVerdict } from '../schemas/listes.ts';

type Selection = ReturnType<ReturnType<typeof cheerio.load>>;
export type Signaler = (regle: string, message: string) => void;

const n = normaliserTexte;
export const estLaPageOutil = (page: PageEditoriale): boolean => 'outil' in page && page.outil === true;

/** Suite qui renvoie à la situation d'à côté : vraie sur la page du voyant, fausse dans la liste, où les voisines sont d'autres voyants. */
const RENVOI_AU_VOISIN = /\b(?:cas (?:suivant|precedent)|situation (?:suivante|precedente)|ci dessous|ci dessus|plus bas|plus haut)\b/;

/** Rangées de la liste, prêtes à contrôler ; celle qu'on ne peut pas écrire (page ou consigne absente) est signalée. */
export function rangeesDeLaListe(page: PageEditoriale, format3: Pick<Format3, 'liste'>, donnees: DonneesDeLaListe, signaler: Signaler): Rangee[] {
  return (format3.liste?.groupes ?? []).flatMap((g) => g.voyants).flatMap((l) => {
    try {
      return [rangeeDuVoyant(l, page.id, donnees)];
    } catch (raison) {
      signaler('FORMAT3-TOUS-VOYANTS', raison instanceof Error ? raison.message : String(raison));
      return [];
    }
  });
}

export function constatsDeLaListe(page: PageEditoriale, format3: Pick<Format3, 'liste'>, donnees: DonneesDeLaListe, signaler: Signaler): void {
  const { liste } = format3;
  if ((liste !== undefined) !== estLaPageOutil(page)) {
    signaler('FORMAT3-TOUS-VOYANTS', liste === undefined ? 'la page outil donne la liste de tous les voyants (« format3.liste »)' : 'la liste de tous les voyants n\'est que sur la page outil');
    return;
  }
  if (liste === undefined) return;
  const e = (message: string): void => signaler('FORMAT3-TOUS-VOYANTS', message);

  const ids = voyantsDeLaListe(format3);
  const manquants = [...donnees.voyants.keys()].filter((id) => !ids.includes(id));
  const inconnus = ids.filter((id) => !donnees.voyants.has(id));
  const doubles = ids.filter((id, i) => ids.indexOf(id) !== i);
  if (manquants.length + inconnus.length + doubles.length > 0) e(`chaque voyant de la base, une fois ; manquants : ${manquants.join(', ') || 'aucun'} ; inconnus : ${inconnus.join(', ') || 'aucun'} ; en double : ${doubles.join(', ') || 'aucun'}`);
  if (liste.groupes.map((g) => g.couleur).join(',') !== GROUPES_ACCUEIL.map((g) => g.couleur).join(',')) e(`les groupes sont ceux de l'accueil, dans l'ordre : ${GROUPES_ACCUEIL.map((g) => g.couleur).join(', puis ')}`);

  for (const g of liste.groupes) {
    const siens = g.voyants.flatMap((l) => donnees.voyants.get(l.voyant) ?? []);
    const ailleurs = siens.filter((v) => v.couleur !== g.couleur);
    if (ailleurs.length > 0) e(`groupe « ${g.couleur} » : ${ailleurs.map((v) => `« ${v.id} » (${v.couleur})`).join(', ')} : chaque voyant est dans le groupe de sa couleur`);
    // Ordre des dessins : celui de l'accueil. Deux voyants allumés ensemble n'y ont pas de dessin à eux : leur place est libre, sauf la première.
    if (siens[0] !== undefined && LIGNES_SANS_ENTREE.includes(siens[0].id)) e(`groupe « ${g.couleur} » : « ${siens[0].id} » n'ouvre pas la liste`);
    const avecDessin = siens.filter((v) => !LIGNES_SANS_ENTREE.includes(v.id));
    const dessins = avecDessin.map((v) => v.pictogramme).filter((p, i, tous) => p !== tous[i - 1]);
    const voulus = GROUPES_ACCUEIL.find((x) => x.couleur === g.couleur)?.pictogrammes ?? [];
    if (dessins.join(',') !== voulus.join(',')) e(`groupe « ${g.couleur} » : les dessins sont dans l'ordre de l'accueil, les rangées d'un même dessin à la suite ; attendu : ${voulus.join(', ')} ; écrit : ${dessins.join(', ')}`);
    avecDessin.forEach((v, i) => {
      const avant = avecDessin[i - 1];
      if (avant === undefined || avant.pictogramme !== v.pictogramme) return;
      const ecart = rangVerdict(avant.verdict) - rangVerdict(v.verdict) || rangUrgence(avant.urgence) - rangUrgence(v.urgence);
      if (ecart < 0) e(`« ${v.id} » est plus grave que « ${avant.id} », au même dessin : la rangée la plus grave vient d'abord, le dessin y mène`);
    });
  }

  for (const l of liste.groupes.flatMap((g) => g.voyants)) {
    const cas = donnees.casDesVoyants?.get(l.voyant);
    if (l.consigne !== undefined && cas !== undefined) e(`« ${l.voyant} » : sa consigne est déjà sur sa page (« ${cas.page} »), elle ne se récrit pas ici`);
    if (cas !== undefined) {
      const renvoie = RENVOI_AU_VOISIN.test(n(cas.suite));
      if (renvoie !== (l.suite !== undefined)) e(`« ${l.voyant} » : ${renvoie ? `la suite de sa page renvoie à la situation d'à côté, qui n'est pas là dans la liste : en écrire une ici ; sur la page : « ${cas.suite} »` : `la suite est déjà sur sa page (« ${cas.page} »), elle ne se récrit pas ici`}`);
    }
    if (l.suite !== undefined && RENVOI_AU_VOISIN.test(n(l.suite))) e(`« ${l.voyant} » : sa suite renvoie à la situation d'à côté : « ${l.suite} »`);
  }
}

/** Page construite. `attendus` : les données du site, et les pages écrites (`libelles`). */
export function constatsListeAffichee(page: PageEditoriale, format3: Pick<Format3, 'liste'>, $: ReturnType<typeof cheerio.load>, attendus: DonneesDeLaListe & { sources: ReadonlyMap<string, SourceDuRegistre> }, signaler: Signaler): void {
  const { liste } = format3;
  if (liste === undefined) return;
  const e = (message: string): void => signaler('FORMAT3-TOUS-VOYANTS', message);
  const texte = (el: Selection): string => n(el.text());

  // Haut de la page : signature, phrase d'aide, dessins, liste.
  const aide = $('[data-signature]').next();
  const index = $('[data-outil-index]');
  const blocs = $('[data-outil-voyants]');
  const ouverture = aide.closest('.ouverture');
  if (!aide.is('p.aide') || texte(aide) !== n(liste.aide) || aide.next().length > 0 || index.length !== 1 || !ouverture.next().is(index) || blocs.length !== 1 || !index.next().is(blocs)) {
    signaler('FORMAT3-ORDRE', `la phrase d'aide (« ${liste.aide} ») suit la signature, puis viennent les dessins à toucher, puis la liste, sans rien entre eux`);
  }
  if (blocs.length !== 1 || !blocs.is('[data-element-unique="outil"][data-encadre-decision]')) {
    e(`une seule liste (data-outil-voyants), à la fois élément unique et encadré de décision ; trouvé : ${blocs.length}`);
    return;
  }
  if (blocs.find('script, style, template, iframe, details, input').length > 0) e('la liste n\'a ni script, ni style, ni partie repliée, ni filtre : tout y est affiché');

  // Groupes, titres et rangées.
  const groupes = blocs.children('[data-outil-groupe]').toArray().map((el) => $(el) as Selection);
  const titres = groupes.map((g) => `${g.attr('data-outil-groupe') ?? ''} : ${texte(g.children('h2'))}`);
  const absent = blocs.children('[data-voyant-absent]');
  const ditAbsent = absent.children().toArray().map((el) => n($(el).text())).join('|');
  if (absent.length !== 1 || !absent.is(':last-child') || ditAbsent !== [VOYANT_ABSENT.titre, VOYANT_ABSENT.consigne, VOYANT_ABSENT.suite].map(n).join('|') || texte(absent.find('.fais')) !== n(VOYANT_ABSENT.consigne)) {
    e(`la liste finit par ce qu'il faut faire d'un voyant qui n'y est pas : « ${VOYANT_ABSENT.titre} », « ${VOYANT_ABSENT.consigne} », « ${VOYANT_ABSENT.suite} »`);
  }
  if (titres.join('|') !== liste.groupes.map((g) => `${g.couleur} : ${n(g.titre)}`).join('|') || blocs.children().length !== groupes.length + absent.length) e(`deux groupes, aux titres de la page : ${liste.groupes.map((g) => `« ${g.titre} »`).join(', ')}`);
  liste.groupes.forEach((g, i) => {
    const lus = groupes[i]?.find('[data-outil-ligne]').toArray().map((el) => $(el).attr('data-outil-ligne') ?? '') ?? [];
    if (lus.join(',') !== g.voyants.map((v) => v.voyant).join(',')) e(`groupe « ${g.couleur} » : une rangée par voyant, dans l'ordre de la page ; affiché : ${lus.join(', ') || 'rien'}`);
    const reste = groupes[i]?.clone();
    reste?.find('h2, [data-outil-ligne]').remove();
    if ((reste?.text() ?? '').trim() !== '') e(`groupe « ${g.couleur} » : du texte hors des rangées : « ${reste?.text().trim().slice(0, 80) ?? ''} »`);
  });
  for (const r of rangeesDeLaListe(page, format3, attendus, () => {})) {
    const siennes = blocs.find(`[data-outil-ligne="${r.voyant.id}"]`);
    if (siennes.length !== 1) continue; // déjà signalé avec son groupe
    const li = siennes.first();
    const probleme = (quoi: string): void => e(`« ${r.titre} » (${r.voyant.id}) : ${quoi}`);
    if (li.attr('id') !== ancreLigneOutil(r.voyant.id)) probleme(`ancre « ${ancreLigneOutil(r.voyant.id)} » (l'accueil et d'autres pages y mènent)`);
    if (li.attr('data-verdict') !== r.ligne.verdict || li.attr('data-urgence') !== r.ligne.urgence) probleme(`niveau de la base : « ${r.ligne.verdict} », « ${r.ligne.urgence} »`);
    const { notices } = sourcesDeLaLigne(r.ligne.sources, attendus.sources);
    if (li.attr('data-notices') !== String(notices.length)) probleme(`data-notices doit valoir ${notices.length}`);
    const ecrit = li.find('h3, p').toArray().map((el) => n($(el).text()));
    const voulu = [r.titre, r.sens, r.consigne, r.suite, ...(r.lien !== undefined ? [r.lien.libelle] : [])].map(n);
    const hors = li.clone();
    hors.find('h3, p, svg').remove();
    if (ecrit.join('|') !== voulu.join('|') || texte(li.find('.fais')) !== n(r.consigne) || hors.text().trim() !== '') probleme(`affiche exactement son nom, ce qu'il veut dire, sa consigne en grand, la suite et son lien : ${voulu.map((t) => `« ${t} »`).join(', ')}`);
    const allumes = voyantsDuCas({ lampes: r.lampes === undefined ? undefined : [...r.lampes] }, r.voyant.id, attendus.voyants) ?? [];
    const etat = (pictogramme: string, couleur: string, cligne: boolean): string => `${pictogramme} ${couleur}${cligne ? ' clignotant' : ''}`;
    const dessines = li.find('.lampe').toArray().map((el) => etat($(el).attr('data-pictogramme') ?? '', $(el).attr('data-couleur') ?? '', $(el).is('.cligne')));
    const attendusDessins = allumes.map((v) => etat(v.pictogramme, v.couleur, /\bclignotant\b/i.test(v.nom)));
    if (dessines.join('|') !== attendusDessins.join('|') || li.find('.lampe').toArray().some((el) => $(el).find('svg, img').length !== 1)) probleme(`dessin du voyant tel qu'il s'allume : ${attendusDessins.join(', ')} ; affiché : ${dessines.join(', ') || 'aucun'}`);
    const liens = li.find('a').toArray().map((a) => $(a).attr('href') ?? '');
    if (liens.join('|') !== (r.lien?.adresse ?? '')) probleme(r.lien === undefined ? `aucun lien : sa page n'est pas construite, ou c'est celle-ci ; trouvé : ${liens.join(', ')}` : `un lien, vers ${r.lien.adresse} ; trouvé : ${liens.join(', ') || 'aucun'}`);
  }

  // Dessins à toucher (FORMAT3-DESSINS).
  const d = (message: string): void => signaler('FORMAT3-DESSINS', message);
  if (index.find('[data-outil-index-groupe]').toArray().map((el) => $(el).attr('data-outil-index-groupe') ?? '').join(',') !== GROUPES_ACCUEIL.map((g) => g.couleur).join(',')) d(`les groupes de dessins sont ceux de l'accueil : ${GROUPES_ACCUEIL.map((g) => g.couleur).join(', puis ')}`);
  for (const g of GROUPES_ACCUEIL) {
    const bloc = index.find(`[data-outil-index-groupe="${g.couleur}"]`).first();
    if (texte(bloc.find('h2')) !== n(g.titre) || texte(bloc.find('.quoi')) !== n(g.consigne)) d(`« ${g.titre} » : même titre et même consigne que sur l'accueil (« ${g.consigne} »)`);
    // Sans les dessins (contrôlés par PICTO-*) : leur libellé et la rangée où ils mènent.
    const pictogrammes = new Map(dessinsDuGroupe(g, [...attendus.voyants.values()]).map((x) => [x.pictogramme, ''] as const));
    const voulues = dessinsVersLaListe(g, format3, { voyants: attendus.voyants, pictogrammes });
    const lues = bloc.find('a').toArray().map((a) => ({ adresse: $(a).attr('href') ?? '', libelle: texte($(a) as Selection), dessin: $(a).find('svg[aria-hidden="true"], img[alt=""]').length }));
    if (lues.map((x) => `${x.libelle} ${x.adresse}`).join('|') !== voulues.map((x) => `${n(x.libelle)} ${x.adresse}`).join('|') || lues.some((x) => x.dessin !== 1)) {
      d(`« ${g.titre} » : un dessin par voyant de la base, qui mène à sa rangée ; attendu : ${voulues.map((x) => `${x.libelle} (${x.adresse})`).join(', ')}`);
    }
    const perdus = voulues.filter((x) => $(`[id="${x.adresse.slice(1)}"]`).length !== 1);
    if (perdus.length > 0) d(`rangée absente de la page : ${perdus.map((x) => x.adresse).join(', ')}`);
  }
}
