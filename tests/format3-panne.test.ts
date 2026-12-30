// Format 3, page panne (demande de changement n° 50, lot 3 : « voiture qui tremble » ; demande n° 49 pour le format). La page réelle,
// rendue avec les vraies données, passe tous ses contrôles ; puis ce que le modèle panne ajoute : la bande sans couleur d'alerte, les
// dessins d'organes, l'arbre de décision dans la première partie du texte. Outils communs : tests/format3-commun.ts.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { describe, test } from 'node:test';
import * as cheerio from 'cheerio';
import { resoudreLignes } from '../src/lib/calcul.ts';
import { controlerPictogramme } from '../src/lib/controle.ts';
import { DESSINS_ORGANES } from '../src/lib/format3-dessins.ts';
import { pagePanneF3 } from '../src/lib/modeles.ts';
import { DESSINS_ORGANE } from '../src/schemas/format3.ts';
import { avec, construire, construite, donnees, erreurs, modifie, racine, regles, site } from './format3-commun.ts';

const p = await construire('panne', 'src/content/panne/voiture-qui-tremble.md');
const $ = cheerio.load(p.html);

describe('format 3 : page panne, « voiture qui tremble » (demande de changement n° 50, lot 3)', () => {
  test('modèle panne du format 3 ; aucun constat, données et page construite (règles de validation à part)', () => {
    assert.equal(p.modele, pagePanneF3);
    assert.deepEqual(erreurs(donnees(p)).filter((e) => !e.startsWith('R4-VALIDATION-ABSENTE')), []);
    assert.deepEqual(erreurs(construite(p)).filter((e) => !e.startsWith('R4-VALIDATION-ABSENTE')), []);
    assert.ok(!p.html.includes('{{') && !/<script/.test(p.html));
  });

  test('bande sans couleur d\'alerte ; chaque situation sans voyant porte son dessin, celle du voyant sa lampe', () => {
    assert.equal($('.haut').attr('class'), 'haut neutre');
    const cas = $('[data-encadre-decision] > [data-encadre-ligne]').toArray();
    const haut = (p.page.format3?.cas ?? []).filter((c) => c.place === 'haut');
    assert.equal(cas.length, haut.length);
    haut.forEach((c, i) => assert.equal($(cas[i]).find('[data-dessin]').attr('data-dessin'), c.dessin, c.titre));
    assert.ok(haut.some((c) => c.dessin === undefined) && haut.some((c) => c.dessin !== undefined));
  });

  test('toutes les situations sont affichées à leur niveau, et l\'arbre ne donne que ces niveaux', () => {
    const lignes = resoudreLignes(p.page.situations, site.voyants).lignes;
    const niveaux = $('[data-encadre-ligne]').toArray().map((e) => `${$(e).attr('data-verdict')} / ${$(e).attr('data-urgence')}`);
    assert.deepEqual([...niveaux].sort(), lignes.map((l) => `${l.verdict} / ${l.urgence}`).sort());
    const arbre = $('[data-element-unique="arbre-de-decision"]');
    assert.equal(arbre.length, 1);
    assert.equal(arbre.find('ol > li').length, 3);
    assert.equal(arbre.find('[data-verdict-cite]').length, lignes.length);
  });

  test('dessins d\'organes : pictogrammes admis, un par nom', () => {
    assert.deepEqual(Object.keys(DESSINS_ORGANES).sort(), [...DESSINS_ORGANE].sort());
    for (const [nom, svg] of Object.entries(DESSINS_ORGANES)) assert.deepEqual(controlerPictogramme({ id: nom, contenu: svg }), [], nom);
  });

  test('dessin d\'organe hors d\'une page panne, ou à la place d\'un voyant de la base : FORMAT3-CHAMP', async () => {
    const frein = await construire('voyant', 'src/content/voyant/voyant-frein.md');
    assert.ok(regles(donnees(frein, avec(frein, (b) => { delete b.format3.voitures; b.format3.cas.find((c: { place: string }) => c.place === 'haut').dessin = 'pedale'; }))).includes('FORMAT3-CHAMP'));
    assert.deepEqual(regles(donnees(p, avec(p, (b) => { b.format3.cas[2].dessin = 'moteur'; }))).filter((r) => r === 'FORMAT3-CHAMP'), ['FORMAT3-CHAMP']);
  });

  test('impression : titre, dessins et niveaux de l\'arbre en noir sur le papier', async () => {
    const css = await readFile(join(racine, 'src/styles/charte-c.css'), 'utf8');
    const papier = css.slice(css.lastIndexOf('@media print'));
    assert.match(papier, /\.haut\.neutre\{--sur-bande:#111\}/);
    assert.match(papier, /\.lampe\.organe,\.lampe\.eteinte,\.arbre \.verdict-cite \.forme\{color:#111\}/);
  });

  test('un dessin d\'organe ne va qu\'à une situation de place « haut », sans lampe ; une situation retirée de la page se voit', () => {
    assert.ok(regles(donnees(p, avec(p, (b) => { b.format3.cas.find((c: { place: string }) => c.place !== 'haut').dessin = 'volant'; }))).length > 0);
    assert.ok(regles(donnees(p, avec(p, (b) => { b.format3.cas[0].lampes = [{ voyant: 'moteur-orange-fixe' }]; }))).length > 0);
    assert.ok(regles(construite(p, modifie(p.html, ($$) => { $$('[data-encadre-decision] > [data-encadre-ligne]').first().remove(); }))).length > 0);
  });
});
