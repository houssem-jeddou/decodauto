// Format 3 étendu aux pages informatives (demande de changement n° 51, lot 3) : niveaux et fluides, pneus et obligations. Les onze pages
// réelles, rendues avec les vraies données, passent tous leurs contrôles ; puis ce que ce lot ajoute est montré à une page fausse, qui
// doit être refusée : le texte officiel en bref (FORMAT3-LOI), la photo sous les situations et l'illustration dans le texte
// (FORMAT3-VISUEL, PHOTO-RENDU), le montant daté (FORMAT3-PRIX), le lien vers la page d'un voyant (FORMAT3-CAS), la signature d'une page
// sans notice (FORMAT3-SIGNATURE), les gestes de chaque action validée (FORMAT3-PRUDENCE), une norme absente des données (FORMAT3-NORME).
// Outils communs : tests/format3-commun.ts.
// Page « niveau d'huile » : tests/format3.test.ts ; pages du socle et page 404 : tests/format3-socle.test.ts.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { describe, test } from 'node:test';
import * as cheerio from 'cheerio';
import { resoudreLignes } from '../src/lib/calcul.ts';
import { TEXTES_FORMAT3 } from '../src/lib/charte.ts';
import { controlerPage } from '../src/lib/controle.ts';
import { montantDate } from '../src/lib/cout.ts';
import type { PageTexte } from '../src/lib/fiche-texte.ts';
import { horsDessins, rolesDuTableau } from '../src/lib/format2.ts';
import { FORMAT3, PLACES_PHOTO, adresseDuVoyant, motsUnis, sansArticleRepete, titreDesExtraits, voitureDeLaNotice } from '../src/lib/format3.ts';
import { DESSINS_ORGANES } from '../src/lib/format3-dessins.ts';
import { LIRE_LE_TEXTE, lignesDeLaLoi } from '../src/lib/format3-reponse.ts';
import { pageReponseF3 } from '../src/lib/modeles.ts';
import { DESSINS_ORGANE, type Cas, type DessinOrgane } from '../src/schemas/format3.ts';
import type { TypePage } from '../src/schemas/listes.ts';
import { lireFrontmatter } from '../scripts/lib/charger.ts';
import { adresse, avec, construire, construite, contexte, donnees, erreurs, modifie, pagesEcrites, racine, regles, site, type Champs, type Construite } from './format3-commun.ts';

const LOT_3: Readonly<Partial<Record<TypePage, readonly string[]>>> = {
  fluide: ['liquide-de-frein', 'huile-moteur', 'huile-5w30', 'huile-5w40', 'huile-10w40', 'liquide-de-refroidissement'],
  pneus: ['loi-montagne', 'pression-des-pneus', 'usure-des-pneus', 'contre-visite-controle-technique', 'controle-technique-voiture-neuve'],
};
const pages = await Promise.all((Object.entries(LOT_3) as [TypePage, readonly string[]][]).flatMap(([type, ids]) => ids.map((id) => construire(type, `src/content/${type}/${id}.md`))));
const page = (id: string): Construite => pages.find((p) => p.page.id === id) ?? assert.fail(`page « ${id} » hors du lot`);
const lignesDe = (p: Construite) => resoudreLignes(p.page.situations, site.voyants).lignes;
const lisible = (texte: string): string => texte.replace(/\s+/g, ' ').replace(/’/g, '\'').trim();
const refus = (p: Construite, f: (b: Champs) => void): string[] => regles(donnees(p, avec(p, f)));
const refusConstruite = (p: Construite, f: ($: cheerio.CheerioAPI) => void): string[] => regles(construite(p, modifie(p.html, f)));
const loi = page('loi-montagne');
const refroidissement = page('liquide-de-refroidissement');

describe('format 3 : niveaux et fluides, pneus et obligations du lot 3, avec les vraies données (demande de changement n° 51)', () => {
  for (const p of pages) {
    test(`${p.page.id} : modèle du format 3 ; aucun constat, données et page construite (règles de validation à part)`, () => {
      assert.equal(p.modele, pageReponseF3);
      assert.deepEqual(erreurs(donnees(p)), []);
      assert.deepEqual(erreurs(construite(p)), []);
      assert.ok(!p.html.includes('{{') && !/<script/.test(p.html));
    });
  }

  test('ordre : titre, signature, réponse directe, situations, visuel, texte, extraits, sources ; page blanche, sans bande de couleur', () => {
    for (const p of pages) {
      const $ = cheerio.load(p.html);
      const ordre = $('main *').toArray();
      const rang = (selecteur: string): number => ordre.findIndex((el) => $(el).is(selecteur));
      const suite = ['h1', '[data-signature]', '[data-reponse-directe]', '[data-encadre-ligne]', 'figure[data-photo], figure[data-illustration]', '[data-corps]', '[data-tableau-notices], [data-extraits]', '[data-sources]'].map(rang).filter((r, i) => r >= 0 || ![6].includes(i));
      assert.ok(suite.every((r) => r >= 0), `${p.page.id} : ${JSON.stringify(suite)}`);
      assert.deepEqual([...suite].sort((a, b) => a - b), suite, p.page.id);
      assert.equal($('.haut').length, 0, `${p.page.id} : bande de couleur`);
      assert.equal(lisible($('[data-reponse-directe]').text()), lisible(p.page.reponse_directe ?? ''), p.page.id);
    }
  });

  test('chaque situation validée est affichée une fois, à son niveau ; en haut de page, avec le voyant de la base ou un dessin au trait, jamais les deux', () => {
    for (const p of pages) {
      const $ = cheerio.load(p.html);
      const lignes = lignesDe(p);
      const lues = $('[data-encadre-ligne]').toArray().map((el) => `${$(el).attr('data-ligne')} : ${$(el).attr('data-verdict')} / ${$(el).attr('data-urgence')}`);
      assert.deepEqual(lues.sort(), lignes.map((l, i) => `${i + 1} : ${l.verdict} / ${l.urgence}`).sort(), p.page.id);
      $('ul[data-encadre-decision] > [data-encadre-ligne]').each((_, el) => {
        const ligne = lignes[Number($(el).attr('data-ligne')) - 1];
        const dessins = $(el).find('[data-dessin]').length;
        assert.equal($(el).find('.lampe').length, 1, `${p.page.id} : une tuile par situation`);
        assert.equal(dessins, ligne?.voyant === undefined ? 1 : 0, `${p.page.id} : ${$(el).find('h2, h3').first().text()}`);
      });
    }
  });

  test('chaque geste d\'une action validée doit être dit : une consigne vide de sens est refusée dans chaque situation du lot (FORMAT3-PRUDENCE)', () => {
    for (const p of pages) {
      const lignes = lignesDe(p);
      (p.brut as Champs).format3.cas.forEach((cas: Champs, i: number) => {
        // Un fonctionnement normal (« oui », « aucune ») ne demande aucun geste.
        const ligne = lignes[cas.ligne - 1] ?? assert.fail(cas.titre);
        if (ligne.verdict === 'oui' && ligne.urgence === 'aucune') return;
        const constats = refus(p, (b) => {
          b.format3.cas[i].consigne = 'Regardez le bidon.';
          b.format3.cas[i].suite = 'Rien de plus.';
        });
        assert.ok(constats.includes('FORMAT3-PRUDENCE'), `${p.page.id} : « ${cas.titre} » : ${constats.join(', ')}`);
      });
    }
  });

  test('huile 5W30 et 5W40 : « ma notice la cite » ne suffit pas, la norme du bidon se dit aussi (FORMAT3-PRUDENCE)', () => {
    for (const id of ['huile-5w30', 'huile-5w40']) {
      const constats = refus(page(id), (b) => {
        const cite = b.format3.cas.find((c: Champs) => c.ligne === 1);
        cite.consigne = 'Vous pouvez en mettre.';
        cite.suite = 'Rien de plus.';
      });
      assert.deepEqual(constats, ['FORMAT3-PRUDENCE'], id);
    }
  });

  test('une norme affichée vient des données de la page : un grade ou une norme de trop est refusé, dans une situation comme dans la réponse directe (FORMAT3-NORME)', () => {
    const cinqW40 = page('huile-5w40');
    const premier = (b: Champs): Champs => b.format3.cas.find((c: Champs) => c.ligne === 1);
    assert.match(premier(cinqW40.brut as Champs).suite, /ACEA C3 et 9\.55535-S2/);
    assert.deepEqual(refus(cinqW40, (b) => (premier(b).suite = premier(b).suite.replace('ACEA C3', 'ACEA C2'))), ['FORMAT3-NORME']);
    assert.deepEqual(refus(cinqW40, (b) => (premier(b).suite = premier(b).suite.replace('9.55535-S2', '9.55535-S1'))), ['FORMAT3-NORME']);
    assert.deepEqual(refus(page('liquide-de-frein'), (b) => (b.format3.cas[0].suite += ' Prenez du DOT 5.')), ['FORMAT3-NORME']);
    // Des exemples entre parenthèses, finis par « … », montrent à quoi ressemble un grade ; sans les points de suspension, c'est un conseil.
    const moteur = page('huile-moteur');
    assert.match(moteur.page.reponse_directe ?? '', /\(5W30, 5W40…\)/);
    assert.deepEqual(refus(moteur, (b) => (b.reponse_directe = b.reponse_directe.replace('(5W30, 5W40…)', '(5W30, 5W40)'))), ['FORMAT3-NORME']);
    // « 5W-30 » de la notice et « 5W30 » du bidon sont le même grade.
    assert.deepEqual(refus(page('huile-5w30'), (b) => (b.format3.cas[0].suite += ' Grade 5W-30.')), []);
  });

  test('prix : la première colonne dit « Dépense », pas « Panne » : une vidange ou un contrôle n\'en est pas une', () => {
    for (const p of pages) {
      const $ = cheerio.load(p.html);
      const titres = $('.pannes thead th').toArray().map((th) => lisible($(th).text()));
      assert.equal(titres[0], FORMAT3.colonneDepense, p.page.id);
      assert.deepEqual([...titres.slice(1)].sort(), [...FORMAT3.colonnesPannes.slice(1)].sort(), p.page.id);
    }
  });
});

describe('format 3 : signature et titre des extraits, selon ce que la page cite', () => {
  test('« dans les textes officiels » seulement là où aucune situation ne cite une notice', () => {
    const surTextes = pages.filter((p) => lisible(cheerio.load(p.html)('[data-signature]').text()).includes(lisible(TEXTES_FORMAT3.signatureTextes))).map((p) => p.page.id);
    assert.deepEqual(surTextes, ['loi-montagne', 'contre-visite-controle-technique', 'controle-technique-voiture-neuve']);
    for (const p of pages) {
      const sansNotice = lignesDe(p).every((l) => l.sources.every((s) => site.sources.get(s)?.categorie !== 'notice-constructeur'));
      assert.equal(surTextes.includes(p.page.id), sansNotice, p.page.id);
    }
  });

  test('FORMAT3-SIGNATURE : une page de loi qui se dit vérifiée dans les notices, une page de notices qui se dit vérifiée dans les textes', () => {
    const echange = (p: Construite, de: string, vers: string): string[] => {
      const html = p.html.replace(de, vers);
      assert.notEqual(html, p.html);
      return regles(construite(p, html));
    };
    assert.deepEqual(echange(loi, 'dans les textes officiels', 'dans les notices'), ['FORMAT3-SIGNATURE']);
    assert.deepEqual(echange(refroidissement, 'dans les notices. Mis', 'dans les textes officiels. Mis'), ['FORMAT3-SIGNATURE']);
  });

  test('un texte officiel n\'est pas nommé deux fois devant son extrait : « Code de la route, article R323-22, I, 1° »', () => {
    assert.equal(sansArticleRepete('Code de la route, article R323-22', 'article R323-22, I, 1°'), 'I, 1°');
    assert.equal(sansArticleRepete('Code de la route, article R323-2', 'article R323-22, I'), 'article R323-22, I');
    assert.equal(sansArticleRepete('Code de la route, article R323-1', 'article R323-1'), '');
    assert.equal(sansArticleRepete('Notice Seat Ibiza', 'p. 305'), 'p. 305');
    for (const p of pages) {
      cheerio.load(p.html)('[data-tableau-notices] li, [data-extraits] li').each((_, li) => {
        const texte = lisible(cheerio.load(li).text()).split(' : ')[0] ?? '';
        const articles = texte.match(/article [A-Z]?[\d-]+/g) ?? [];
        assert.equal(new Set(articles).size, articles.length, `${p.page.id} : ${texte}`);
      });
    }
  });

  test('titre des extraits : des notices, des textes, ou les deux', () => {
    const [notice, texte] = [[...site.sources.values()].find((s) => s.categorie === 'notice-constructeur'), [...site.sources.values()].find((s) => s.categorie === 'legifrance')].map((s) => ({ source: s?.id ?? assert.fail() }));
    const titre = (...citations: (typeof notice)[]): string => titreDesExtraits([{ citations: citations.map((c) => c ?? assert.fail()) }], site.sources);
    assert.equal(titre(notice, notice), FORMAT3.extraits);
    assert.equal(titre(texte), FORMAT3.extraitsTextes);
    assert.equal(titre(notice, texte), FORMAT3.extraitsMeles);
    for (const p of pages) {
      const affiche = cheerio.load(p.html)('details > summary').toArray().map((s) => lisible(cheerio.load(s).text())).filter((t) => t.startsWith('Ce que dit chaque'));
      if (affiche.length > 0 && ['loi-montagne', 'contre-visite-controle-technique', 'controle-technique-voiture-neuve'].includes(p.page.id)) assert.deepEqual(affiche, [FORMAT3.extraitsTextes], p.page.id);
    }
    assert.ok(refusConstruite(loi, ($) => void $('details > summary').filter((_, s) => $(s).text().startsWith('Ce que dit chaque')).text(FORMAT3.extraits)).includes('FORMAT3-EXTRAITS'));
  });
});

describe('format 3 : ce que dit le texte officiel (FORMAT3-LOI)', () => {
  const pneus = pages.filter((p) => p.type === 'pneus');

  test('chaque page pneus et obligations le dit une fois, avec un lien vers son adresse du registre à la place de « Où le lire »', () => {
    for (const p of pneus) {
      const texte = p.page as PageTexte;
      const $ = cheerio.load(p.html);
      const rangees = $('[data-texte-reference] [data-fiche-ligne]').toArray();
      const attendues = lignesDeLaLoi(texte, site.sources);
      assert.deepEqual(rangees.map((el) => lisible($(el).children('dt').text())), attendues.map((l) => lisible(l.intitule)), p.page.id);
      assert.ok(!$('[data-texte-reference]').text().includes('Où le lire'));
      const lien = $('[data-texte-reference] a');
      assert.equal(lien.length, 1, p.page.id);
      assert.equal(lien.attr('href'), site.sources.get(texte.texte_reference.source)?.url, p.page.id);
      assert.equal(lisible(lien.text()), LIRE_LE_TEXTE[texte.texte_reference.nature], p.page.id);
    }
  });

  test('ligne retirée, valeur changée, lien détourné ou perdu, bloc en double ou absent, bloc sur une page de fluide : refusés', () => {
    const p = page('contre-visite-controle-technique');
    const ligne = '[data-texte-reference] [data-fiche-ligne]';
    assert.deepEqual(refusConstruite(p, ($) => $(ligne).last().remove()), ['FORMAT3-LOI']);
    assert.deepEqual(refusConstruite(p, ($) => $(ligne).last().children('dd').text('Trois mois.')), ['FORMAT3-LOI']);
    assert.deepEqual(refusConstruite(p, ($) => $(`${ligne} a`).attr('href', 'https://www.legifrance.gouv.fr/')), ['FORMAT3-LOI']);
    assert.deepEqual(refusConstruite(p, ($) => $(`${ligne} a`).remove()), ['FORMAT3-LOI']);
    assert.ok(refusConstruite(p, ($) => $('[data-texte-reference]').after($('[data-texte-reference]').clone())).includes('FORMAT3-LOI'));
    assert.deepEqual(refusConstruite(p, ($) => $('[data-texte-reference]').remove()), ['FORMAT3-LOI']);
    assert.deepEqual(refusConstruite(refroidissement, ($) => $('[data-corps]').append('<dl class="fiche" data-texte-reference><div data-fiche-ligne><dt>Texte</dt><dd>Un texte.</dd></div></dl>')), ['FORMAT3-LOI']);
  });

  test('un texte sans adresse au registre fait échouer la construction', () => {
    const sans = { ...(loi.page as PageTexte), texte_reference: { ...(loi.page as PageTexte).texte_reference, source: 'inconnue' } };
    assert.throws(() => lignesDeLaLoi(sans, site.sources), /aucune adresse au registre/);
  });
});

describe('format 3 : photo sous les situations, illustration dans le texte (FORMAT3-VISUEL, PHOTO-RENDU)', () => {
  const avecPhoto = pages.filter((p) => site.photos?.has(p.page.id));

  test('la photo suit les situations et se charge en différé ; l\'illustration de la page, qui montre autre chose, est dans le texte, une fois', () => {
    assert.deepEqual(avecPhoto.map((p) => p.page.id), ['liquide-de-frein', 'liquide-de-refroidissement', 'loi-montagne', 'pression-des-pneus']);
    for (const p of avecPhoto) {
      const $ = cheerio.load(p.html);
      const figure = $('figure[data-photo]');
      assert.ok(figure.is('.photo.dessous') && figure.closest('[data-corps]').length === 0, p.page.id);
      assert.deepEqual([figure.find('img').attr('sizes'), figure.find('img').attr('loading'), figure.find('img').attr('fetchpriority')], [PLACES_PHOTO.dessous.tailles, 'lazy', undefined], p.page.id);
      assert.equal($('figure[data-illustration]').length, 1, p.page.id);
      const dansTexte = $('[data-corps] figure[data-illustration]');
      assert.equal(dansTexte.length, 1, p.page.id);
      assert.ok(dansTexte.is('.dans-texte'), `${p.page.id} : le dessin garde la largeur du texte`);
    }
  });

  test('sans photo, l\'illustration est le visuel de la page, hors du texte', () => {
    for (const p of pages.filter((x) => !avecPhoto.includes(x))) {
      const $ = cheerio.load(p.html);
      assert.equal($('figure[data-illustration]').length, 1, p.page.id);
      assert.equal($('[data-corps] figure[data-illustration]').length, 0, p.page.id);
    }
  });

  test('illustration à côté de la photo, ou deux fois dans le texte ; photo dans le texte, photo chargée la première alors qu\'elle suit les situations : refusées', () => {
    const dessin = 'figure[data-illustration]';
    const constats = (f: ($: cheerio.CheerioAPI) => void): string[] => refusConstruite(refroidissement, f);
    assert.deepEqual(constats(($) => $('figure[data-photo]').after($(dessin))), ['FORMAT3-VISUEL', 'PHOTO-RENDU']);
    assert.ok(constats(($) => $(dessin).after($(dessin).clone())).includes('FORMAT3-VISUEL'));
    assert.ok(constats(($) => $('[data-corps]').prepend($('figure[data-photo]'))).includes('PHOTO-RENDU'));
    assert.deepEqual(constats(($) => $('figure[data-photo] img').removeAttr('loading').attr('fetchpriority', 'high')), ['PHOTO-RENDU']);
    assert.ok(constats(($) => $('[data-reponse-directe]').after($('figure[data-photo]'))).includes('PHOTO-RENDU'), 'photo devenue image principale sans le dire');
  });
});

describe('format 3 : montant fixé par un texte (FORMAT3-PRIX)', () => {
  test('donné une fois dans le texte, avec sa date ; la date retirée, ou le montant écrit deux fois, sont refusés', () => {
    let lus = 0;
    for (const p of pages) {
      const $ = cheerio.load(p.html);
      for (const id of ((p.page.cout_probable as { montants?: string[] } | undefined)?.montants ?? []).filter((m) => m.startsWith('amende'))) {
        const montant = site.couts.montants.get(id) ?? assert.fail(id);
        const attendu = lisible(montantDate(montant));
        assert.match(attendu, /\((?:vérifié|revu) le \d{2}\/\d{2}\/\d{4}.*\)$/, id);
        assert.equal(lisible($('[data-corps]').text()).split(attendu).length, 2, `${p.page.id} : ${attendu}`);
        lus += 1;
        const date = attendu.slice(attendu.lastIndexOf('('));
        const sansDate = p.html.replace(/\s+/g, ' ').replace(` ${date}`, '');
        assert.notEqual(sansDate, p.html.replace(/\s+/g, ' '), `${p.page.id} : ${date}`);
        assert.ok(regles(construite(p, sansDate)).includes('FORMAT3-PRIX'), p.page.id);
      }
    }
    assert.ok(lus >= 3, `${lus} montants lus`);
  });
});

describe('format 3 : lien d\'une situation vers la page d\'un voyant (FORMAT3-CAS)', () => {
  const surchauffe = 'surchauffe-moteur';
  const cible = (id: string) => ({ page: id, adresse: adresse(id) });
  const dessine = [{ dessin: 'bocal' }] as unknown as Cas[];

  test('le choix de la voiture quand la page l\'a ; la page seule pour la surchauffe, depuis son propre voyant et une page sans voyant en tête ; sinon rien', () => {
    assert.equal(adresseDuVoyant(cible('voyant-frein'), 'frein-rouge', dessine, site.casDesVoyants), `${adresse('voyant-frein')}#da-votre-voiture`);
    assert.equal(adresseDuVoyant(cible(surchauffe), 'temperature-rouge', dessine, site.casDesVoyants), adresse(surchauffe));
    assert.equal(adresseDuVoyant(cible(surchauffe), 'huile-pression-rouge', dessine, site.casDesVoyants), undefined, 'le voyant d\'une autre page');
    assert.equal(adresseDuVoyant(cible(surchauffe), undefined, dessine, site.casDesVoyants), undefined, 'une situation sans voyant');
    assert.equal(adresseDuVoyant(cible(surchauffe), 'temperature-rouge', [{}] as unknown as Cas[], site.casDesVoyants), undefined, 'une page qui s\'ouvre sur le voyant');
  });

  test('liquide de refroidissement : la situation du voyant de température mène à la page de la surchauffe ; un autre lien est refusé', () => {
    const lien = `[data-encadre-ligne] a[href="${adresse(surchauffe)}"]`;
    assert.equal(cheerio.load(refroidissement.html)(lien).length, 1);
    assert.ok(refusConstruite(refroidissement, ($) => $(lien).attr('href', `${adresse(surchauffe)}#da-votre-voiture`)).includes('FORMAT3-CAS'));
  });
});

describe('format 3 : ce que le lecteur peut avoir à payer (FORMAT3-CHAMP)', () => {
  test('« causes » sur une page fluide ou pneus et obligations : au format 3 seulement, les autres formats ne l\'affichent pas', async () => {
    const ancienne = lireFrontmatter(await readFile(join(racine, 'tests/pages-format2/loi-montagne.md'), 'utf8')) as Champs;
    const constats = (brut: Champs): string[] => regles(controlerPage({ type: 'pneus', brut, fichier: 'x' }, contexte).constats);
    assert.deepEqual(constats(ancienne), []);
    assert.ok(constats({ ...ancienne, causes: (loi.brut as Champs).causes }).includes('FORMAT3-CHAMP'));
  });
});

describe('format 3 : dessins, tableaux et mots', () => {
  test('chaque dessin au trait sert sur une page du site, sans couleur d\'alerte ni texte', () => {
    const utilises = new Set(pagesEcrites.flatMap((p) => ((p.brut as Champs).format3?.cas ?? []).flatMap((c: Champs) => (c.dessin === undefined ? [] : [c.dessin as string]))));
    // « pedale » ne sert qu'à la page « voiture qui tremble », dont la validation est à part (demande n° 50, lot 3).
    assert.deepEqual(DESSINS_ORGANE.filter((d) => !utilises.has(d) && d !== 'pedale'), []);
    for (const nom of utilises) {
      const svg = DESSINS_ORGANES[nom as DessinOrgane];
      assert.ok(svg !== undefined, nom);
      assert.ok(svg.includes('stroke="currentColor"') && !/#[0-9a-f]{3,6}\b|<text|fill="(?!none)/i.test(svg), nom);
    }
  });

  test('tableau en variante compacte : chaque rangée garde son titre, chaque cellule son rôle (lecteur d\'écran au téléphone)', () => {
    for (const p of [loi, page('pression-des-pneus')]) {
      const $ = cheerio.load(p.html);
      const table = $('.tableau-compact table');
      assert.equal(table.attr('role'), 'table', p.page.id);
      table.find('tbody tr').each((_, tr) => {
        assert.equal($(tr).children('th[scope="row"][role="rowheader"]').length, 1, p.page.id);
        assert.equal($(tr).children('td').length, $(tr).children('td[role="cell"]').length, p.page.id);
      });
    }
    const brut = '<table><thead><tr><th>A</th><th>B</th></tr></thead><tbody><tr><td>1</td><td>2</td></tr></tbody></table>';
    assert.ok(rolesDuTableau(brut).includes('<th scope="row" role="rowheader">1</th><td role="cell">2</td>'));
    assert.ok(rolesDuTableau(brut, ['A', 'B']).includes('<td role="cell" data-libelle="B">2</td>'));
  });

  test('un dessin n\'est jamais retouché : ni ses mots insécables, ni ses numéros de page', () => {
    const svg = '<svg role="img" aria-label="Panneau"><title>Arrêtez-vous</title><text>Arrêtez-vous</text></svg>';
    assert.equal(motsUnis(`<p>Arrêtez-vous.</p>${svg}`), `<p><span class="uni">Arrêtez-vous</span>.</p>${svg}`);
    assert.equal(horsDessins(`<p>a</p>${svg}<p>a</p>`, (m) => m.replace(/a/g, 'b')).includes(svg), true);
  });

  test('voiture d\'une notice : marque et modèle, sans la phase ni la génération entre parenthèses', () => {
    const nom = (titre: string): string => voitureDeLaNotice({ titre, categorie: 'notice-constructeur' });
    const lues = [...new Set([...site.sources.values()].filter((s) => s.categorie === 'notice-constructeur').map((s) => nom(s.titre)))];
    assert.ok(lues.includes('Fiat Panda') && lues.includes('Renault Clio 5') && lues.includes('Seat Ibiza'), lues.join(', '));
    assert.deepEqual(lues.filter((v) => /[()]|phase/.test(v)), []);
  });
});
