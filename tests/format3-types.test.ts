// Format 3 étendu aux codes défaut, aux pannes, aux tutoriels et au dossier (demande de changement n° 51, lot 2). Les pages réelles,
// rendues avec les vraies données, passent tous leurs contrôles ; puis les blocs propres à un type (FORMAT3-CODE, FORMAT3-TUTORIEL,
// FORMAT3-HISTORIQUE ; src/lib/controle-types-format3.ts) et la consigne unique d'un voyant (FORMAT3-CONSIGNE) sont montrés à une page
// fausse, qu'ils doivent refuser. Outils communs : tests/format3-commun.ts. Page de tous les voyants : tests/outil-format3.test.ts ;
// page « voiture qui tremble » : tests/format3-panne.test.ts.
import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import * as cheerio from 'cheerio';
import { resoudreLignes } from '../src/lib/calcul.ts';
import { VOYANTS_DE_L_ARBRE } from '../src/lib/controle-types-format3.ts';
import { SANS_VOYANT } from '../src/lib/format3-code.ts';
import { modeleFicheTutoriel } from '../src/lib/fiche-panne.ts';
import { pageCodeF3, pagePanneF3 } from '../src/lib/modeles.ts';
import type { TypePage } from '../src/schemas/listes.ts';
import { avec, construire, construite, donnees, erreurs, modifie, pagesEcrites, regles, site, type Champs, type Construite } from './format3-commun.ts';

const LOT_2: Readonly<Partial<Record<TypePage, readonly string[]>>> = {
  'code-defaut': ['code-p0420', 'code-p0087', 'code-p0299'],
  panne: ['batterie-voiture', 'batterie-changer', 'batterie-recharger', 'nettoyer-fap', 'surchauffe-moteur', 'voiture-ne-demarre-pas', 'perte-de-puissance', 'voiture-qui-broute', 'bruit-moteur', 'fumee-echappement'],
  dossier: ['moteur-puretech'],
};
const pages = await Promise.all((Object.entries(LOT_2) as [TypePage, readonly string[]][]).flatMap(([type, ids]) => ids.map((id) => construire(type, `src/content/${type}/${id}.md`))));
const page = (id: string): Construite => pages.find((p) => p.page.id === id) ?? assert.fail(`page « ${id} » hors du lot`);
const lisible = (texte: string): string => texte.replace(/\s+/g, ' ').replace(/’/g, '\'').trim();
const refus = (p: Construite, f: (b: Champs) => void): string[] => regles(donnees(p, avec(p, f)));
const refusConstruite = (p: Construite, f: ($: cheerio.CheerioAPI) => void): string[] => regles(construite(p, modifie(p.html, f)));

describe('format 3 : codes, pannes, tutoriels et dossier du lot 2, avec les vraies données (demande de changement n° 51)', () => {
  for (const p of pages) {
    test(`${p.page.id} : modèle du format 3 ; aucun constat, données et page construite (règles de validation à part)`, () => {
      assert.equal(p.modele, p.type === 'code-defaut' ? pageCodeF3 : pagePanneF3);
      assert.deepEqual(erreurs(donnees(p)), []);
      assert.deepEqual(erreurs(construite(p)), []);
      assert.ok(!p.html.includes('{{') && !/<script/.test(p.html));
    });
  }

  test('chaque situation validée est affichée une fois, à son niveau, qu\'elle soit en haut ou dans le texte', () => {
    for (const p of pages) {
      const $ = cheerio.load(p.html);
      const lignes = resoudreLignes(p.page.situations, site.voyants).lignes;
      const lues = $('[data-encadre-ligne]').toArray().map((el) => `${$(el).attr('data-ligne')} : ${$(el).attr('data-verdict')} / ${$(el).attr('data-urgence')}`);
      assert.deepEqual(lues.sort(), lignes.map((l, i) => `${i + 1} : ${l.verdict} / ${l.urgence}`).sort(), p.page.id);
    }
  });

  test('bande : la couleur du voyant sur une page de code, aucune couleur d\'alerte sur une panne, un tutoriel ou le dossier', () => {
    for (const p of pages) {
      const classe = cheerio.load(p.html)('.haut').attr('class');
      if (p.type === 'code-defaut') assert.equal(classe, 'haut schema', `${p.page.id} : l'orange du voyant moteur, sans autre couleur`);
      else assert.equal(classe, 'haut neutre', p.page.id);
    }
  });
});

describe('format 3 : un voyant, la même consigne sur toutes les pages (FORMAT3-CONSIGNE)', () => {
  test('sur chaque page au format 3, la consigne d\'un voyant de la base est celle de la page du voyant, mot pour mot', () => {
    let comparees = 0;
    for (const { brut } of pagesEcrites) {
      const b = brut as Champs | undefined;
      if (b?.format !== 3 || !Array.isArray(b.format3?.cas)) continue;
      for (const cas of b.format3.cas as Champs[]) {
        const reference = site.casDesVoyants.get(b.situations[(cas.ligne ?? 0) - 1]?.voyant);
        if (reference === undefined || reference.page === b.id) continue;
        assert.equal(cas.consigne, reference.consigne, `${b.id} : ${cas.titre}`);
        comparees += 1;
      }
    }
    assert.ok(comparees >= 15, `${comparees} situations comparées`);
  });

  test('une consigne réécrite, même prudente, est refusée ; la suite reste libre ; la page du voyant n\'est pas comparée à elle-même', () => {
    const p = page('voiture-qui-broute');
    const clignote = (b: Champs): Champs => b.format3.cas.find((c: Champs) => b.situations[c.ligne - 1]?.voyant === 'moteur-orange-clignotant') ?? assert.fail();
    assert.deepEqual(refus(p, (b) => { clignote(b).consigne = 'Levez le pied, puis arrêtez-vous dès que c\'est sans danger.'; }), ['FORMAT3-CONSIGNE']);
    assert.deepEqual(refus(p, (b) => { clignote(b).suite += ' Le pot catalytique chauffe trop.'; }), []);
  });
});

describe('format 3 : l\'arbre de décision nomme le voyant dont il donne le verdict (FORMAT3-ARBRE-VOYANT)', () => {
  const ARBRE = '[data-element-unique="arbre-de-decision"]';
  const cites = (p: Construite): string[] => cheerio.load(p.html)(`${ARBRE} [data-voyant-cite]`).toArray().map((el) => el.attribs['data-voyant-cite'] ?? '');
  // La réponse qui donne le verdict de ce voyant, récrite devant sa pastille.
  const reponseEcrite = (p: Construite, id: string, texte: string): string[] =>
    refusConstruite(p, ($) => {
      const reponse = $(`${ARBRE} [data-voyant-cite="${id}"]`).first().closest('li');
      reponse.html(`${texte} ${$.html(reponse.find('[data-voyant-cite]'))}`);
    });

  test('les arbres du lot citent des voyants, tous connus ; hors de l\'arbre, aucune pastille ne porte de voyant', () => {
    const lus = pages.flatMap(cites);
    assert.ok(lus.length >= 8, `${lus.length} voyants cités`);
    assert.deepEqual([...new Set(lus)].filter((id) => VOYANTS_DE_L_ARBRE[id] === undefined), []);
    for (const id of Object.keys(VOYANTS_DE_L_ARBRE)) assert.ok(site.voyants.has(id), `${id} n'est pas dans la base`);
    for (const p of pages) assert.equal(cheerio.load(p.html)('[data-voyant-cite]').not(`${ARBRE} [data-voyant-cite]`).length, 0, p.page.id);
  });

  test('« le voyant moteur est-il allumé ? » sans couleur est refusé : un voyant rouge y recevrait la consigne de l\'orange', () => {
    const p = page('perte-de-puissance');
    assert.ok(cites(p).includes('moteur-orange-fixe') && cites(p).includes('moteur-rouge'));
    assert.deepEqual(reponseEcrite(p, 'moteur-orange-fixe', 'Il est orange, sans clignoter.'), []);
    assert.deepEqual(reponseEcrite(p, 'moteur-orange-fixe', 'Il est allumé, sans clignoter.'), ['FORMAT3-ARBRE-VOYANT']);
    assert.deepEqual(reponseEcrite(p, 'moteur-orange-clignotant', 'Il est orange, sans clignoter.'), ['FORMAT3-ARBRE-VOYANT']);
    assert.deepEqual(reponseEcrite(p, 'moteur-rouge', 'Il est allumé.'), ['FORMAT3-ARBRE-VOYANT']);
  });

  test('un voyant que la table ne connaît pas est refusé, même s\'il est nommé', () => {
    const p = page('perte-de-puissance');
    assert.deepEqual(refusConstruite(p, ($) => $(`${ARBRE} [data-voyant-cite]`).first().attr('data-voyant-cite', 'frein-rouge')), ['FORMAT3-ARBRE-VOYANT']);
  });
});

describe('format 3 : blocs d\'une page de code (FORMAT3-CODE)', () => {
  const p = page('code-p0299');

  test('sous la signature, ce que veut dire le code ; après les situations, le code lu sans voyant allumé', () => {
    for (const code of pages.filter((x) => x.type === 'code-defaut')) {
      const $ = cheerio.load(code.html);
      assert.equal(lisible($('[data-en-clair]').text()), lisible(code.page.format3?.en_clair ?? ''), code.page.id);
      const ordre = ['data-signature', 'data-en-clair', 'data-encadre-ligne', 'data-sans-voyant', 'data-depannage'].map((m) => code.html.indexOf(m));
      assert.deepEqual([...ordre].sort((a, b) => a - b), ordre, code.page.id);
      assert.ok(ordre.every((i) => i > 0), code.page.id);
      const sans = $('[data-sans-voyant]');
      assert.deepEqual([sans.find('h2').text(), sans.find('.fais').text()].map(lisible), [SANS_VOYANT.titre, SANS_VOYANT.consigne].map(lisible), code.page.id);
      // Sans niveau : aucune notice lue ne traite ce cas.
      assert.equal(sans.attr('data-verdict'), undefined, code.page.id);
    }
  });

  test('données : la phrase en clair manque, donne une consigne, ou se trouve sur une autre page', () => {
    assert.deepEqual(refus(p, (b) => { delete b.format3.en_clair; }), ['FORMAT3-CODE']);
    assert.deepEqual(refus(p, (b) => { b.format3.en_clair = 'Le turbo manque d\'air : roulez doucement.'; }), ['FORMAT3-CODE']);
    assert.deepEqual(refus(page('bruit-moteur'), (b) => { b.format3.en_clair = 'Un bruit dit où chercher.'; }), ['FORMAT3-CODE']);
  });

  test('page construite : phrase changée, cas sans voyant adouci ou déplacé, nom officiel ou moteurs perdus, cas par marque retouché', () => {
    const cas: Readonly<Record<string, ($: cheerio.CheerioAPI) => void>> = {
      phrase: ($) => void $('[data-en-clair]').text('Autre phrase.'),
      'sans voyant': ($) => void $('[data-sans-voyant] .fais').text('Vous pouvez rouler.'),
      place: ($) => { const li = $('[data-sans-voyant]').remove(); $('[data-encadre-ligne]').first().before(li); },
      nom: ($) => void $('h1, [data-corps] p, [data-corps] h2, [data-corps] h3').each((_i, el) => void $(el).text($(el).text().replace(/suralimentation/gi, 'air'))),
      moteurs: ($) => void $('[data-corps] p').each((_i, el) => void $(el).text($(el).text().replace(/diesels?/gi, 'autres'))),
      marque: ($) => void $('[data-cas-marque] h3').first().text('Opel'),
      source: ($) => void $('[data-cas-marque] [data-source-id]').first().removeAttr('data-source-id'),
      retiré: ($) => void $('[data-cas-marque]').last().remove(),
    };
    for (const [nom, f] of Object.entries(cas)) assert.ok(refusConstruite(p, f).includes('FORMAT3-CODE'), nom);
    assert.ok(refusConstruite(page('bruit-moteur'), ($) => void $('[data-corps]').append('<p data-en-clair>Un bruit.</p>')).includes('FORMAT3-CODE'));
  });
});

describe('format 3 : ce qu\'il faut prévoir avant les étapes d\'un tutoriel (FORMAT3-TUTORIEL)', () => {
  const tutoriels = pages.filter((p) => p.page.tutoriel !== undefined);
  const p = page('batterie-changer');

  test('trois tutoriels ; matériel, temps, difficulté et « laissez faire un garage si » se lisent avant les étapes', () => {
    assert.deepEqual(tutoriels.map((x) => x.page.id).sort(), ['batterie-changer', 'batterie-recharger', 'nettoyer-fap']);
    for (const x of tutoriels) {
      const $ = cheerio.load(x.html);
      const lignes = modeleFicheTutoriel(x.page.tutoriel ?? assert.fail());
      assert.deepEqual($('[data-fiche-tutoriel] [data-fiche-ligne] dd').toArray().map((el) => lisible($(el).text())), lignes.map((l) => lisible(l.valeur)), x.page.id);
      assert.ok(x.html.indexOf('data-fiche-tutoriel') < x.html.indexOf('data-tutoriel-etapes'), x.page.id);
      assert.ok($('ol[data-tutoriel-etapes] > li').length >= 4, x.page.id);
    }
  });

  test('une ligne changée, le bloc retiré, placé après les étapes, ou affiché sur une page qui n\'est pas un tutoriel', () => {
    assert.ok(refusConstruite(p, ($) => void $('[data-fiche-tutoriel] dd').first().text('Rien')).includes('FORMAT3-TUTORIEL'));
    assert.ok(refusConstruite(p, ($) => void $('[data-fiche-tutoriel]').remove()).includes('FORMAT3-TUTORIEL'));
    assert.ok(refusConstruite(p, ($) => void $('[data-tutoriel-etapes]').after($('[data-fiche-tutoriel]'))).includes('FORMAT3-TUTORIEL'));
    assert.ok(refusConstruite(page('bruit-moteur'), ($) => void $('[data-corps]').append('<dl data-fiche-tutoriel></dl>')).includes('FORMAT3-TUTORIEL'));
  });
});

describe('format 3 : dossier (FORMAT3-HISTORIQUE, tableau des rappels)', () => {
  const p = page('moteur-puretech');

  test('l\'historique dit chaque modification, de la plus récente à la plus ancienne', () => {
    const $ = cheerio.load(p.html);
    const dates = $('[data-historique-entree] time').toArray().map((el) => $(el).attr('datetime') ?? '');
    assert.deepEqual([...dates].sort().reverse(), dates);
    assert.equal(dates.length, ((p.brut as Champs).journal_modifications as unknown[]).length);
    assert.equal(dates[0], p.page.date_modification.toISOString().slice(0, 10));
  });

  test('une entrée retirée, un résumé changé, l\'historique absent, ou affiché sur une autre page', () => {
    assert.ok(refusConstruite(p, ($) => void $('[data-historique-entree]').last().remove()).includes('FORMAT3-HISTORIQUE'));
    assert.ok(refusConstruite(p, ($) => void $('[data-historique-entree]').first().append(' Et autre chose.')).includes('FORMAT3-HISTORIQUE'));
    assert.ok(refusConstruite(p, ($) => void $('[data-historique-dossier]').remove()).includes('FORMAT3-HISTORIQUE'));
    assert.ok(refusConstruite(page('bruit-moteur'), ($) => void $('[data-corps]').append('<ul data-historique-dossier></ul>')).includes('FORMAT3-HISTORIQUE'));
  });

  test('FORMAT3-MODELE : le tableau des rappels nomme les voitures visées par une fiche officielle ; ailleurs dans le dossier, une marque reste suivie du modèle de la notice', () => {
    const $ = cheerio.load(p.html);
    assert.match($('[data-element-unique="tableau"]').first().text(), /Peugeot[\s\S]*Citroën[\s\S]*Opel/);
    assert.ok(refusConstruite(p, ($$) => void $$('[data-corps] > * p, [data-corps] > p').first().text('La notice Peugeot demande de s\'arrêter.')).includes('FORMAT3-MODELE'));
  });
});
