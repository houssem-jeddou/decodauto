// Lot loi montagne de l'audit n° 2 (P3 et P3b, formes validées par Houssem le 30/11/2026) : panneau dans le texte
// (« {{panneau:<fichier>|<texte alternatif>}} », variante de l'illustration) et tableau compact (« {{tableau:compact}} »,
// variante des tableaux du texte), tous deux dans la charte graphique (src/styles/charte-b.css).
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { describe, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { panneauxDuTexte, tableauxDuTexteFormat2 } from '../src/lib/format2.ts';
import { texteRedige } from '../src/lib/modeles.ts';

const racine = join(dirname(fileURLToPath(import.meta.url)), '..');
const DESSIN = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><circle cx="5" cy="5" r="4" fill="#1d47a1"/></svg>';
const dessins = new Map([['panneau-essai', DESSIN]]);

describe('panneau dans le texte (« {{panneau:…}} », lot loi montagne)', () => {
  test('le paragraphe devient une figure data-panneau : dessin nommé, légende, crédit des dessins du site', () => {
    const html = panneauxDuTexte('<p>Avant.</p>\n<p>{{panneau:panneau-essai|Disque bleu}} <strong>Panneau</strong> : sa légende.</p>', dessins, 'essai');
    assert.match(html, /^<p>Avant\.<\/p>\n<figure class="panneau-texte" data-panneau="panneau-essai"><svg [^>]*role="img" aria-label="Disque bleu" focusable="false">/);
    assert.match(html, /<figcaption><strong>Panneau<\/strong> : sa légende\. <span class="credit">Illustration decodauto\.<\/span><\/figcaption><\/figure>$/);
    assert.ok(!html.includes('data-illustration'), 'le panneau n’est pas l’illustration de la page (règle 2i)');
  });

  test('dessin inconnu, texte alternatif ou légende vides, marqueur hors du début d’un paragraphe : la construction échoue', () => {
    assert.throws(() => panneauxDuTexte('<p>{{panneau:inconnu|Alt}} Légende.</p>', dessins, 'essai'), /introuvable/);
    assert.throws(() => panneauxDuTexte('<p>{{panneau:panneau-essai| }} Légende.</p>', dessins, 'essai'), /sans texte alternatif/);
    assert.throws(() => panneauxDuTexte('<p>{{panneau:panneau-essai|Alt}} </p>', dessins, 'essai'), /sans légende/);
    assert.throws(() => panneauxDuTexte('<p>Texte {{panneau:panneau-essai|Alt}} légende.</p>', dessins, 'essai'), /en tête d'un paragraphe/);
  });

  test('texte alternatif : entités du Markdown décodées puis échappées une seule fois (revue du 30/11)', () => {
    const html = panneauxDuTexte('<p>{{panneau:panneau-essai|Panneau d&#39;obligation &amp; chaînes}} Légende.</p>', dessins, 'essai');
    assert.match(html, /aria-label="Panneau d&#39;obligation &amp; chaînes"/);
  });

  test('sur une page au format 1, le marqueur est refusé avec un message dédié', () => {
    const page = { id: 'essai', sources: [], situations: [], cout_probable: { pieces: [], base_de_calcul: '', sources: [] }, element_unique: 'tableau' } as unknown as Parameters<typeof texteRedige>[1];
    const site = { sources: new Map(), voyants: new Map(), couts: { montants: new Map() } } as unknown as Parameters<typeof texteRedige>[2];
    assert.throws(() => texteRedige('<p>{{panneau:panneau-essai|Alt}} Légende.</p>', page, site), /n'existe qu'au format 2/);
  });

  test('un dessin avec script ou ressource est refusé, comme une illustration', () => {
    const malsain = new Map([['panneau-essai', '<svg viewBox="0 0 1 1"><script>x</script></svg>']]);
    assert.throws(() => panneauxDuTexte('<p>{{panneau:panneau-essai|Alt}} Légende.</p>', malsain, 'essai'), /interdit/);
  });

  test('la charte porte la variante (carte sombre de l’illustration, dessin à gauche de sa légende)', async () => {
    const css = await readFile(join(racine, 'src', 'styles', 'charte-b.css'), 'utf8');
    assert.match(css, /\.panneau-texte\{display:flex;/);
    assert.match(css, /:root \.panneau-texte\{background:var\(--panneau\);border-radius:20px;/);
  });
});

describe('tableau compact (« {{tableau:compact}} », lot loi montagne)', () => {
  const page = { id: 'essai', sources: [], situations: [], cout_probable: { pieces: [], base_de_calcul: '', sources: [] }, element_unique: 'tableau' } as unknown as Parameters<typeof texteRedige>[1];
  const site = { sources: new Map(), voyants: new Map(), couts: { montants: new Map() } } as unknown as Parameters<typeof texteRedige>[2];
  const corps = '<h2>Départements</h2>\n<p>{{tableau:compact}}</p>\n<table><thead><tr><th>Département</th><th>Obligation</th><th>Source</th></tr></thead><tbody><tr><td>Ain (01)</td><td>Communes listées</td><td><a href="/x/">préfecture</a></td></tr></tbody></table>';

  test('élément unique dans la variante compacte, gardée au format 2 avec les cartes sur téléphone', () => {
    const { html } = texteRedige(corps, page, site, { tableauDuTexte: true });
    assert.match(html, /<div class="tableau-corps tableau-compact" data-element-unique="tableau" role="region" aria-label="Départements" tabindex="0"><table>/);
    const format2 = tableauxDuTexteFormat2(html);
    assert.match(format2, /<div class="tableau tableau-corps tableau-compact tableau-cartes" data-element-unique="tableau"/);
    assert.match(format2, /<td role="cell" data-libelle="Obligation">Communes listées<\/td>/);
  });

  test('« {{tableau}} » et « {{tableau:compact}} » ensemble : un seul élément unique par page', () => {
    assert.throws(() => texteRedige(`${corps}\n<p>{{tableau}}</p>\n<table><thead><tr><th>A</th></tr></thead><tbody><tr><td>1</td></tr></tbody></table>`, page, site, { tableauDuTexte: true }), /un seul tableau/);
  });

  test('la charte porte la variante (une seule carte sur téléphone, libellé sur la ligne de la valeur)', async () => {
    const css = await readFile(join(racine, 'src', 'styles', 'charte-b.css'), 'utf8');
    assert.match(css, /:root \.tableau-compact\.tableau-cartes td::before\{display:inline;content:attr\(data-libelle\) " : "/);
    // Revue du 30/11 : aucune règle de la variante hors des cartes (un tableau de deux colonnes n'a pas de libellés).
    assert.ok(!/:root \.tableau-compact (?:table|tr|td)\b(?![^{]*\ba\{)/.test(css.replace(/\.tableau-compact\.tableau-cartes/g, '')), 'règle de la variante compacte hors des cartes');
  });
});
