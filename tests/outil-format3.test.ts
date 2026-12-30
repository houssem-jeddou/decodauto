// Page de tous les voyants au format 3 (demande de changement n° 51, lot 2 ; src/lib/outil-format3.ts, contrôles dans
// src/lib/controle-outil-format3.ts). La page réelle, rendue avec les vraies données, passe tous ses contrôles ; puis chaque règle est
// montrée à une page fausse, qu'elle doit refuser. Outils communs : tests/format3-commun.ts.
import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import * as cheerio from 'cheerio';
import { GROUPES_ACCUEIL } from '../src/lib/accueil-format3.ts';
import { ancreCas } from '../src/lib/format3.ts';
import { pageOutilF3 } from '../src/lib/modeles.ts';
import { ancreLigneOutil } from '../src/lib/outil-voyants.ts';
import { VOYANT_ABSENT, rangeeDuVoyant } from '../src/lib/outil-format3.ts';
import { avec, construire, construite, donnees, erreurs, modifie, regles, site, type Champs } from './format3-commun.ts';

const p = await construire('voyant', 'src/content/voyant/voyants.md');
const frein = await construire('voyant', 'src/content/voyant/voyant-frein.md');
const $ = cheerio.load(p.html);
const liste = p.page.format3?.liste ?? assert.fail('la page outil n\'a pas de liste');
const lisible = (texte: string): string => texte.replace(/\s+/g, ' ').trim();
/** Règles qui refusent la page dont le frontmatter, ou la construction, est faussé. */
const refus = (f: (b: Champs) => void): string[] => regles(donnees(p, avec(p, f)));
const refusConstruite = (f: ($$: cheerio.CheerioAPI) => void): string[] => regles(construite(p, modifie(p.html, f)));

describe('format 3 : page de tous les voyants, avec les vraies données (demande de changement n° 51, lot 2)', () => {
  test('modèle de l\'outil au format 3 ; aucun constat, données et page construite (règles de validation à part)', () => {
    assert.equal(p.modele, pageOutilF3);
    assert.deepEqual(erreurs(donnees(p)), []);
    assert.deepEqual(erreurs(construite(p)), []);
    assert.ok(!p.html.includes('{{') && !/<script/.test(p.html));
  });

  test('chaque voyant de la base, une fois : son niveau, sa consigne telle que la donne sa page, son lien ; rien de caché ni à filtrer', () => {
    const rangees = $('[data-outil-ligne]').toArray();
    assert.deepEqual(rangees.map((el) => $(el).attr('data-outil-ligne') ?? '').sort(), [...site.voyants.keys()].sort());
    for (const el of rangees) {
      const id = $(el).attr('data-outil-ligne') ?? '';
      const v = site.voyants.get(id) ?? assert.fail(id);
      assert.equal(`${$(el).attr('data-verdict')} / ${$(el).attr('data-urgence')}`, `${v.verdict} / ${v.urgence}`, id);
      const cas = site.casDesVoyants?.get(id);
      // Le voyant STOP n'a pas de page : sa consigne est la seule écrite dans la liste.
      assert.equal(cas === undefined, id === 'stop', id);
      if (cas === undefined) continue;
      assert.equal(lisible($(el).find('.fais').text()).replace(/’/g, '\''), lisible(cas.consigne).replace(/’/g, '\''), id);
      const adresse = site.plan.get(v.page)?.adresse ?? '';
      assert.equal($(el).find('a').attr('href'), cas.ouvre ? adresse : `${adresse}#${ancreCas(id)}`, id);
    }
    assert.equal($('[data-outil-voyants]').find('details, input, [hidden]').length, 0);
  });

  test('un voyant qui n\'est pas dans la liste : la notice, puis l\'avis d\'un garage avant de rouler, juste après la dernière rangée', () => {
    const absent = $('[data-outil-voyants]').children().last();
    assert.ok(absent.is('[data-voyant-absent]'));
    assert.deepEqual(absent.children().toArray().map((el) => lisible($(el).text())), [VOYANT_ABSENT.titre, VOYANT_ABSENT.consigne, VOYANT_ABSENT.suite].map(lisible));
    assert.match(VOYANT_ABSENT.suite, /avant de rouler/);
  });

  test('dessins à toucher : les mêmes que sur l\'accueil, chacun mène à la rangée la plus grave de ce dessin', () => {
    const groupes = $('[data-outil-index-groupe]').toArray();
    assert.deepEqual(groupes.map((el) => $(el).attr('data-outil-index-groupe')), GROUPES_ACCUEIL.map((g) => g.couleur));
    GROUPES_ACCUEIL.forEach((g, i) => assert.equal($(groupes[i]).find('a').length, g.pictogrammes.length, g.couleur));
    const vers = $('[data-outil-index] a').toArray().map((a) => ($(a).attr('href') ?? '').slice(1));
    assert.equal(new Set(vers).size, vers.length);
    assert.ok(vers.includes(ancreLigneOutil('moteur-orange-fixe')), 'le voyant moteur orange mène à sa rangée fixe, puis clignotante');
    for (const id of vers) assert.equal($(`[id="${id}"][data-outil-ligne]`).length, 1, id);
  });

  test('un voyant dont la page n\'est pas construite garde sa consigne, sans lien ; sans consigne nulle part, la construction échoue', () => {
    const ligne = liste.groupes[0]?.voyants.find((l) => l.voyant === 'batterie-rouge') ?? assert.fail();
    const { plan, voyants, libelles, casDesVoyants } = site;
    assert.equal(rangeeDuVoyant(ligne, 'voyants', { plan, voyants, casDesVoyants, libelles: new Map() }).lien, undefined);
    assert.throws(() => rangeeDuVoyant(ligne, 'voyants', { plan, voyants, libelles, casDesVoyants: new Map() }), /ni consigne dans la liste/);
    assert.throws(() => rangeeDuVoyant({ ...ligne, voyant: 'inconnu' }, 'voyants', { plan, voyants, libelles, casDesVoyants }), /n'est pas dans la base/);
  });
});

describe('format 3 : chaque règle refuse une liste des voyants fausse', () => {
  test('FORMAT3-TOUS-VOYANTS : un voyant oublié, en double, inconnu, ou dans le groupe d\'une autre couleur', () => {
    assert.deepEqual(refus((b) => { b.format3.liste.groupes[0].voyants.pop(); }), ['FORMAT3-TOUS-VOYANTS']);
    assert.ok(refus((b) => { b.format3.liste.groupes[0].voyants.push(structuredClone(b.format3.liste.groupes[0].voyants[1])); }).includes('FORMAT3-TOUS-VOYANTS'));
    assert.ok(refus((b) => { b.format3.liste.groupes[0].voyants[1].voyant = 'voyant-inconnu'; }).includes('FORMAT3-TOUS-VOYANTS'));
    assert.ok(refus((b) => { b.format3.liste.groupes[0].voyants.push(b.format3.liste.groupes[1].voyants.pop()); }).includes('FORMAT3-TOUS-VOYANTS'));
  });

  test('FORMAT3-TOUS-VOYANTS : ordre des dessins de l\'accueil, la rangée la plus grave d\'un dessin d\'abord', () => {
    assert.deepEqual(refus((b) => { const [a, c, ...reste] = b.format3.liste.groupes[0].voyants; b.format3.liste.groupes[0].voyants = [c, a, ...reste]; }), ['FORMAT3-TOUS-VOYANTS']);
    // Pression des pneus : le pneu sous-gonflé (« non ») avant la panne du système (« oui avec précautions »).
    const inversees = (b: Champs): void => {
      const oranges = b.format3.liste.groupes[1].voyants as { voyant: string }[];
      const i = oranges.findIndex((l) => l.voyant === 'pression-pneus');
      assert.equal(oranges[i + 1]?.voyant, 'pression-pneus-systeme');
      oranges.splice(i, 2, ...oranges.slice(i, i + 2).reverse());
    };
    assert.deepEqual(refus(inversees), ['FORMAT3-TOUS-VOYANTS']);
  });

  test('FORMAT3-TOUS-VOYANTS : une consigne ou une suite déjà écrite sur la page du voyant ne se récrit pas, un renvoi au cas voisin non plus', () => {
    const ligne = (b: Champs, id: string): Champs => b.format3.liste.groupes.flatMap((g: Champs) => g.voyants).find((l: Champs) => l.voyant === id);
    assert.deepEqual(refus((b) => { ligne(b, 'batterie-rouge').consigne = 'Arrêtez-vous dès que c\'est sans danger et coupez le contact.'; }), ['FORMAT3-TOUS-VOYANTS']);
    assert.ok(refus((b) => { ligne(b, 'batterie-rouge').suite = 'Appelez un garage ou l\'assistance.'; }).includes('FORMAT3-TOUS-VOYANTS'));
    assert.ok(refus((b) => { ligne(b, 'stop').suite = 'Appelez un garage ou l\'assistance. Voyez plus bas.'; }).includes('FORMAT3-TOUS-VOYANTS'));
  });

  test('FORMAT3-PRUDENCE vaut aussi pour une consigne écrite dans la liste : le voyant STOP dit de s\'arrêter et de ne pas redémarrer', () => {
    const stop = (b: Champs): Champs => b.format3.liste.groupes[0].voyants[0];
    assert.ok(refus((b) => { stop(b).consigne = 'Roulez doucement jusqu\'au garage.'; }).includes('FORMAT3-PRUDENCE'));
    assert.ok(refus((b) => { stop(b).consigne = 'Arrêtez-vous dès que c\'est sans danger, coupez le moteur.'; }).includes('FORMAT3-PRUDENCE'));
  });

  test('la liste n\'est que sur la page outil, et la page outil ne va pas sans elle', () => {
    const laListe = (b: Champs): void => { b.format3.liste = structuredClone((p.brut as Champs).format3.liste); };
    assert.deepEqual(regles(donnees(frein, avec(frein, laListe))), ['FORMAT3-CHAMP'], 'des situations et la liste');
    assert.ok(regles(donnees(frein, avec(frein, (b) => { laListe(b); b.format3.cas = []; delete b.format3.voitures; }))).includes('FORMAT3-TOUS-VOYANTS'));
    assert.deepEqual(refus((b) => { delete b.format3.liste; }), ['FORMAT3-CHAMP']);
  });
});

describe('format 3 : chaque règle refuse une page des voyants construite fausse', () => {
  const rangee = ($$: cheerio.CheerioAPI, id: string) => $$(`[data-outil-ligne="${id}"]`);

  test('une page relue puis réécrite sans modification reste sans constat', () => assert.deepEqual(refusConstruite(() => {}), []));

  test('FORMAT3-TOUS-VOYANTS : rangée retirée, niveau ou notices changés, consigne adoucie, dessin d\'une autre couleur, lien perdu, ancre changée', () => {
    const cas: Readonly<Record<string, ($$: cheerio.CheerioAPI) => void>> = {
      retirée: ($$) => void rangee($$, 'abs').remove(),
      niveau: ($$) => void rangee($$, 'batterie-rouge').attr('data-verdict', 'oui'),
      notices: ($$) => void rangee($$, 'batterie-rouge').attr('data-notices', '1'),
      consigne: ($$) => void rangee($$, 'batterie-rouge').find('.fais').text('Roulez doucement.'),
      dessin: ($$) => void rangee($$, 'batterie-rouge').find('.lampe').attr('data-couleur', 'orange'),
      lien: ($$) => void rangee($$, 'batterie-rouge').find('a').attr('href', '/voyants/huile/'),
      ancre: ($$) => void rangee($$, 'batterie-rouge').attr('id', 'ailleurs'),
      titre: ($$) => void $$('[data-outil-groupe="rouge"] > h2').text('Autre titre'),
      repli: ($$) => void $$('[data-outil-groupe="orange"]').append('<details><summary>Voir</summary></details>'),
      texte: ($$) => void $$('[data-outil-groupe="orange"]').append('<p>En plus.</p>'),
      'voyant absent, adouci': ($$) => void $$('[data-voyant-absent] .fais').text('Vous pouvez rouler.'),
      'voyant absent, sans la phrase du doute': ($$) => void $$('[data-voyant-absent] p').last().text('Ouvrez votre notice.'),
      'voyant absent, avant la liste': ($$) => void $$('[data-outil-voyants]').prepend($$('[data-voyant-absent]')),
    };
    for (const [nom, f] of Object.entries(cas)) assert.ok(refusConstruite(f).includes('FORMAT3-TOUS-VOYANTS'), nom);
  });

  test('FORMAT3-DESSINS : un dessin qui mène ailleurs, retiré, ou un groupe à un autre titre que sur l\'accueil', () => {
    assert.ok(refusConstruite(($$) => void $$('[data-outil-index] a').first().attr('href', '#ailleurs')).includes('FORMAT3-DESSINS'));
    assert.ok(refusConstruite(($$) => void $$('[data-outil-index] a').last().closest('li').remove()).includes('FORMAT3-DESSINS'));
    assert.ok(refusConstruite(($$) => void $$('[data-outil-index-groupe] h2').first().text('Rouge')).includes('FORMAT3-DESSINS'));
  });

  test('FORMAT3-ORDRE : du texte entre la signature et les dessins, la phrase d\'aide changée, la liste avant les dessins', () => {
    assert.ok(refusConstruite(($$) => void $$('[data-outil-index]').before('<p>Entre deux.</p>')).includes('FORMAT3-ORDRE'));
    assert.ok(refusConstruite(($$) => void $$('p.aide').text('Autre phrase.')).includes('FORMAT3-ORDRE'));
    assert.ok(refusConstruite(($$) => void $$('[data-outil-voyants]').after($$('[data-outil-index]'))).includes('FORMAT3-ORDRE'));
  });

  test('FORMAT3-MASQUE et PAGES-ENFANTS-ABSENTES : une rangée cachée ; toutes les pages de voyants atteintes par la liste', () => {
    assert.ok(refusConstruite(($$) => void rangee($$, 'frein-rouge').attr('hidden', '')).includes('FORMAT3-MASQUE'));
    assert.equal(p.enfants.length, 11);
    assert.ok(refusConstruite(($$) => void $$('[data-outil-voyants] a[href^="/voyants/direction/"]').removeAttr('href')).includes('PAGES-ENFANTS-ABSENTES'));
  });
});
