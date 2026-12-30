// Format 3 étendu aux pages du socle (« à propos », mentions légales, « réutiliser ») et à la page 404 (demande de changement n° 51,
// lot 3 ; src/lib/format3-socle.ts). Les textes sont ceux des pages en ligne : ces tests vérifient leur place (H1, mention IA et date sur
// une ligne, sommaire, texte, fiche de l'auteur, « Méthode »), que rien n'est perdu, et que les contrôles des pages du socle refusent une
// page fausse. Modèle du format 1 : tests/socle.test.ts ; du format 2 : tests/format2-f3.test.ts.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { describe, test } from 'node:test';
import * as cheerio from 'cheerio';
import { ANCRE_CONFIDENTIALITE, ANCRE_METHODE, RESPONSABLE_EDITORIAL, sectionMethode } from '../src/lib/charte.ts';
import { sectionMethodeHtml } from '../src/lib/composants.ts';
import type { Constat } from '../src/lib/controle.ts';
import { MENTIONS_OBLIGATOIRES } from '../src/lib/editeur.ts';
import { FORMAT2 } from '../src/lib/format2.ts';
import { page404Format3, pageSocleFormat3 } from '../src/lib/format3-socle.ts';
import { pageSocle } from '../src/lib/modeles.ts';
import { LIEN_ACCUEIL_404, PHRASE_404, TITRE_404 } from '../src/lib/page-404.ts';
import { ADRESSE_SIGNALEMENT } from '../src/lib/site.ts';
import { schemasPage, type PageSaisie } from '../src/schemas/pages.ts';
import { lireFrontmatter, separerFrontmatter } from '../scripts/lib/charger.ts';
import {
  constatsExpressionsInterdites,
  constatsIdentifiants,
  constatsLienConfidentialite,
  constatsMentionEtSignalement,
  constatsMentionsLegales,
  constatsMenuEtPied,
  constatsPageAPropos,
  constatsRessourcesTierces,
  constatsTypographie,
} from '../scripts/lib/dist.ts';
import { A_PROPOS, MENTIONS, PAGES_DU_MENU, adresse, document, modifie, racine, site } from './format3-commun.ts';

const regles = (constats: readonly Constat[]): string[] => [...new Set(constats.filter((c) => c.gravite === 'erreur').map((c) => c.regle))].sort();
const lisible = (texte: string): string => texte.replace(/\s+/g, ' ').replace(/’/g, '\'').trim();
const methode = sectionMethodeHtml(sectionMethode([...site.sources.values()], [...site.voyants.values()]));
/** Corps d'une page du socle, rendu simplement : titres (avec leur ancre), paragraphes, listes ; le vrai rendu est celui d'Astro. */
const enHtml = (markdown: string): string =>
  markdown
    .trim()
    .split(/\n{2,}/)
    .map((bloc) => {
      const titre = /^(#{2,3}) (.+)$/.exec(bloc.trim());
      if (titre !== null) {
        const ancre = (titre[2] ?? '').toLowerCase().replace(/[^\p{L}\p{N}\s-]/gu, '').trim().replace(/\s+/g, '-');
        return `<h${titre[1]?.length} id="${ancre}">${titre[2]}</h${titre[1]?.length}>`;
      }
      const texte = bloc.trim().replace(/\{\{contact\}\}/g, `<a href="mailto:${ADRESSE_SIGNALEMENT}">${ADRESSE_SIGNALEMENT}</a>`).replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>').replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
      return texte.startsWith('- ') ? `<ul>${texte.slice(2).split(/\n- /).map((i) => `<li>${i}</li>`).join('')}</ul>` : `<p>${texte}</p>`;
    })
    .join('');

async function construire(id: string) {
  const contenu = await readFile(join(racine, `src/content/socle/${id}.md`), 'utf8');
  const page = schemasPage.socle.parse(lireFrontmatter(contenu)) as PageSaisie<'socle'>;
  const corps = enHtml(separerFrontmatter(contenu).corps);
  const html = document(pageSocle(page, corps, id === 'a-propos' ? methode : undefined), page, adresse(id));
  return { page, corps, html, adressePage: adresse(id) };
}
const pages = { aPropos: await construire('a-propos'), mentions: await construire('mentions-legales'), reutiliser: await construire('reutiliser') };
type Construite = (typeof pages)['aPropos'];
/** Contrôles que chaque page du site passe, comme dans scripts/controle.ts. */
const communs = (p: Construite, html: string = p.html): string[] =>
  regles([
    ...constatsTypographie(html, 'x'),
    ...constatsIdentifiants(html, 'x'),
    ...constatsExpressionsInterdites(html, 'x'),
    ...constatsRessourcesTierces(html, 'x'),
    ...constatsMentionEtSignalement(html, 'x', p.adressePage),
    ...constatsMenuEtPied(html, 'x', { pages: PAGES_DU_MENU, aPropos: A_PROPOS }, p.adressePage),
    ...constatsLienConfidentialite(html, 'x', MENTIONS),
  ]);

describe('format 3 : pages du socle, avec les vrais textes (demande de changement n° 51, lot 3)', () => {
  test('les trois pages sont au format 3 et passent les contrôles de toute page du site', () => {
    for (const p of Object.values(pages)) {
      assert.equal(p.page.format, 3, p.page.id);
      assert.deepEqual(communs(p), [], p.page.id);
    }
  });

  test('ordre : le titre, une ligne avec la mention IA et la date, le sommaire, le texte ; ni situation, ni source, ni bande de couleur', () => {
    for (const p of Object.values(pages)) {
      const $ = cheerio.load(p.html);
      const ordre = $('main *').toArray();
      const rangs = ['h1', '[data-mention-ia]', 'nav.sommaire', '[data-corps]'].map((s) => ordre.findIndex((el) => $(el).is(s)));
      assert.ok(rangs.every((r) => r >= 0), `${p.page.id} : ${JSON.stringify(rangs)}`);
      assert.deepEqual([...rangs].sort((a, b) => a - b), rangs, p.page.id);
      const ligne = $('p.signature[data-socle-date]');
      const jour = p.page.date_modification.toISOString().slice(0, 10).split('-').reverse().join('/');
      assert.equal(ligne.length, 1);
      assert.ok(ligne.find('[data-mention-ia]').length === 1 && lisible(ligne.text()).endsWith(`Mis à jour le ${jour}.`), lisible(ligne.text()));
      assert.equal($('[data-encadre-decision], [data-sources], [data-illustration], [data-emplacement-pub], .haut').length, 0, p.page.id);
    }
  });

  test('sommaire : les titres de la page, dans l\'ordre, dans la colonne et au téléphone ; chaque ancre existe une fois', () => {
    for (const p of Object.values(pages)) {
      const $ = cheerio.load(p.html);
      const titres = $('main h2').toArray().map((h) => lisible($(h).text()));
      const sommaires = $('nav[data-sommaire], nav.sommaire, .cote nav').toArray();
      assert.equal(sommaires.length, 2, p.page.id);
      for (const nav of sommaires) {
        const liens = $(nav).find('a').toArray();
        assert.deepEqual(liens.map((a) => lisible($(a).text())), titres, p.page.id);
        for (const a of liens) assert.equal($(`[id="${($(a).attr('href') ?? '').slice(1)}"]`).length, 1, `${p.page.id} : ${$(a).attr('href')}`);
      }
    }
    assert.throws(() => pageSocleFormat3(pages.reutiliser.page, { corps: '<h2>Sans ancre</h2><p>Texte.</p>' }), /titre de niveau 2 avec son ancre/);
    assert.throws(() => pageSocleFormat3(pages.reutiliser.page, { corps: '<p>Texte sans titre.</p>' }), /titre de niveau 2 avec son ancre/);
  });

  test('« à propos » : le texte, la fiche de l\'auteur, puis « Méthode » ; une partie retirée est refusée', () => {
    const { html } = pages.aPropos;
    const rangs = ['data-corps', 'data-auteur ', 'data-methode'].map((m) => html.indexOf(m));
    assert.ok(rangs.every((r) => r >= 0), JSON.stringify(rangs));
    assert.deepEqual([...rangs].sort((a, b) => a - b), rangs);
    const $ = cheerio.load(html);
    assert.equal($(`#${ANCRE_METHODE}`).length, 1);
    assert.ok($('[data-auteur]').text().includes(RESPONSABLE_EDITORIAL));
    assert.deepEqual(regles(constatsPageAPropos(html, 'x')), []);
    assert.ok(regles(constatsPageAPropos(modifie(html, (_) => void _('[data-methode]').remove()), 'x')).includes('METHODE-SECTION'));
    assert.ok(regles(constatsPageAPropos(modifie(html, (_) => void _('[data-auteur]').remove()), 'x')).includes('AUTEUR-FICHE'));
  });

  test('mentions légales : chaque mention sur sa rangée, avant la politique de confidentialité ; une mention retirée est refusée', () => {
    const { html } = pages.mentions;
    const $ = cheerio.load(html);
    const rangees = $('[data-mentions-legales] dl.fiche > div').toArray();
    assert.ok(rangees.length >= 9, `${rangees.length} rangées`);
    for (const r of rangees) assert.deepEqual($(r).children().toArray().map((el) => el.tagName), ['dt', 'dd']);
    assert.equal($('[data-mentions-legales] [data-mention]').length, rangees.length, 'aucune mention hors d\'une rangée');
    assert.ok(html.indexOf('data-mentions-legales') < html.indexOf(`id="${ANCRE_CONFIDENTIALITE}"`));
    assert.deepEqual(regles(constatsMentionsLegales(html, 'x', true)), []);
    for (const { id: mention } of MENTIONS_OBLIGATOIRES) {
      assert.ok(regles(constatsMentionsLegales(modifie(html, (_) => void _(`[data-mention="${mention}"]`).parent().remove()), 'x', true)).includes('MENTIONS-LEGALES-CHAMP'), mention);
    }
  });

  test('mention IA ou date perdue, mention avant le titre : refusées', () => {
    const p = pages.reutiliser;
    assert.ok(communs(p, modifie(p.html, (_) => void _('main [data-mention-ia]').remove())).includes('MENTION-IA-ABSENTE'));
    assert.ok(communs(p, modifie(p.html, (_) => void _('main h1').before(_('p.signature')))).includes('MENTION-IA-POSITION'));
  });
});

describe('format 3 : page 404 (demande de changement n° 51, lot 3)', () => {
  test('le titre, la mention, la phrase, puis la liste des voyants et l\'accueil ; sans la page des voyants, l\'accueil seul', () => {
    const $ = cheerio.load(page404Format3({ adresseOutil: '/voyants/' }));
    assert.equal(lisible($('h1').text()), lisible(TITRE_404));
    assert.equal(lisible($('.reponse').text()), lisible(PHRASE_404));
    assert.equal($('[data-mention-ia]').length, 1);
    assert.deepEqual($('ul.suite a').toArray().map((a) => [$(a).attr('href'), lisible($(a).text()).toLowerCase()]), [['/voyants/', lisible(FORMAT2.boutonVoyant).toLowerCase()], ['/', lisible(LIEN_ACCUEIL_404)]]);
    assert.deepEqual(cheerio.load(page404Format3({}))('a').toArray().map((a) => a.attribs['href']), ['/']);
  });

  test('la phrase reste vraie sur un site en ligne ; la page passe les contrôles communs', () => {
    assert.doesNotMatch(PHRASE_404, /pas encore en ligne/);
    const html = document(page404Format3({ adresseOutil: '/voyants/' }), { title: 'Page introuvable', description: 'Page introuvable.' }, '/404/');
    assert.deepEqual(regles([...constatsTypographie(html, 'x'), ...constatsIdentifiants(html, 'x'), ...constatsMentionEtSignalement(html, 'x', '/404/'), ...constatsMenuEtPied(html, 'x', { pages: PAGES_DU_MENU, aPropos: A_PROPOS }, '/404/')]), []);
  });
});
