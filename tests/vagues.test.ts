// Vagues ouvertes à la publication (demande de changement n° 21, point 3) : config/vagues-ouvertes.json, contrôle
// VAGUE-NON-OUVERTE (scripts/lib/vagues.ts, appelé par scripts/lib/controler-site.ts) et refus par la règle de passage.
// Sans dépendance : ce fichier tourne sans installation.
import assert from 'node:assert/strict';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { after, describe, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { VAGUES } from '../src/schemas/listes.ts';
import { chargerPages } from '../scripts/lib/charger.ts';
import { verifierPassage } from '../scripts/lib/passage.ts';
import { FICHIER_LOTS_FORMAT2, FICHIER_VAGUES_OUVERTES, VAGUES_CONNUES, chargerLotsFormat2, chargerLotsFormat3, chargerVaguesOuvertes, controlerFormatDesVagues, controlerListeFormat3, controlerVaguesOuvertes, lireLotsFormat2, lireLotsFormat3, lireVaguesOuvertes } from '../scripts/lib/vagues.ts';

const racineDepot = join(dirname(fileURLToPath(import.meta.url)), '..');
const temporaires: string[] = [];
after(async () => {
  for (const d of temporaires) await rm(d, { recursive: true, force: true });
});

describe('liste des vagues ouvertes (config/vagues-ouvertes.json)', () => {
  test('les vagues connues sont celles du plan du site (src/schemas/listes.ts)', () => {
    assert.deepEqual([...VAGUES_CONNUES], [...VAGUES]);
  });

  test('le fichier du dépôt est lisible et ouvre la vague A', async () => {
    const ouvertes = await chargerVaguesOuvertes(racineDepot);
    assert.ok(ouvertes.includes('A'));
  });

  test('une liste non vide de vagues connues, sans doublon, est acceptée', () => {
    assert.deepEqual(lireVaguesOuvertes('["A"]'), ['A']);
    assert.deepEqual(lireVaguesOuvertes('["A", "B"]'), ['A', 'B']);
  });

  test('un JSON illisible, une liste vide, un objet, une vague inconnue ou en double sont refusés', () => {
    for (const texte of ['', '["A"', '[]', '{"vagues": ["A"]}', '["D"]', '["a"]', '[1]', '["A", "A"]']) {
      assert.throws(() => lireVaguesOuvertes(texte), new RegExp(FICHIER_VAGUES_OUVERTES.replace(/[.]/g, '\\.')), texte);
    }
  });
});

describe('contrôle VAGUE-NON-OUVERTE', () => {
  const plan = new Map([
    ['loi-montagne', 'A'],
    ['moteur-surchauffe', 'B'],
    ['liquide-de-frein', 'C'],
  ]);
  const vagueDe = (id: string): string | undefined => plan.get(id);

  test('une page de src/content d’une vague non ouverte est une erreur', () => {
    const constats = controlerVaguesOuvertes([{ id: 'moteur-surchauffe', fichier: 'src/content/panne/moteur-surchauffe.md' }], vagueDe, ['A']);
    assert.equal(constats.length, 1);
    assert.equal(constats[0]?.regle, 'VAGUE-NON-OUVERTE');
    assert.equal(constats[0]?.gravite, 'erreur');
    assert.equal(constats[0]?.fichier, 'src/content/panne/moteur-surchauffe.md');
    assert.match(constats[0]?.message ?? '', /vague B/);
  });

  test('une page de src/content d’une vague ouverte passe', () => {
    assert.deepEqual(controlerVaguesOuvertes([{ id: 'loi-montagne', fichier: 'src/content/pneus/loi-montagne.md' }], vagueDe, ['A']), []);
    assert.deepEqual(controlerVaguesOuvertes([{ id: 'moteur-surchauffe', fichier: 'src/content/panne/moteur-surchauffe.md' }], vagueDe, ['A', 'B']), []);
  });

  test('un exemple (exemples/) d’une vague non ouverte n’est pas concerné : la recette n’est jamais déployée', () => {
    assert.deepEqual(controlerVaguesOuvertes([{ id: 'liquide-de-frein', fichier: 'exemples/fluide/liquide-de-frein.md' }], vagueDe, ['A']), []);
  });

  test('une page hors du plan ou sans identifiant est laissée aux contrôles du plan', () => {
    assert.deepEqual(controlerVaguesOuvertes([{ id: 'inconnue', fichier: 'src/content/voyant/inconnue.md' }, { fichier: 'src/content/voyant/sans-id.md' }], vagueDe, ['A']), []);
  });

  test('le source du contrôle du site appelle ce contrôle (la construction de bout en bout est testée dans tests/controle.test.ts)', async () => {
    const source = await readFile(join(racineDepot, 'scripts/lib/controler-site.ts'), 'utf8');
    assert.match(source, /controlerVaguesOuvertes\(pagesPubliees,/);
    assert.match(source, /chargerVaguesOuvertes\(racine\)/);
  });
});

describe('règle de passage : une page d’une vague non ouverte ne passe pas', () => {
  async function depot(vagues: string): Promise<string> {
    const racine = await mkdtemp(join(tmpdir(), 'vagues-'));
    temporaires.push(racine);
    const fichiers: Record<string, string> = {
      'data/plan-du-site.json': JSON.stringify([{ id: 'moteur-surchauffe', type: 'panne', adresse: '/moteur-surchauffe/', vague: 'B' }]),
      'lighthouserc.json': '{"ci":{"collect":{"url":[]}}}\n',
      'exemples/panne/moteur-surchauffe.md': `---\nid: moteur-surchauffe\nauteur: houssem-jeddou\nvalidation: ${'a'.repeat(64)}\n---\nTexte\n`,
      'src/content/socle/a-propos.md': '---\nid: a-propos\nauteurs:\n  - id: houssem-jeddou\n---\nTexte\n',
      [FICHIER_VAGUES_OUVERTES]: vagues,
    };
    for (const [chemin, texte] of Object.entries(fichiers)) {
      await mkdir(dirname(join(racine, chemin)), { recursive: true });
      await writeFile(join(racine, chemin), texte);
    }
    return racine;
  }

  test('vague B fermée : refus', async () => {
    const racine = await depot('["A"]\n');
    const { erreurs } = await verifierPassage(racine, 'moteur-surchauffe', () => 'a'.repeat(64));
    assert.ok(erreurs.some((e) => /vague B/.test(e) && /n'est pas ouverte/.test(e)), erreurs.join('\n'));
  });

  test('vague B ouverte : la vague ne bloque plus', async () => {
    const racine = await depot('["A", "B"]\n');
    const { erreurs } = await verifierPassage(racine, 'moteur-surchauffe', () => 'a'.repeat(64));
    assert.deepEqual(erreurs, []);
  });

  test('liste absente : refus, annoncé comme absent', async () => {
    const racine = await depot('["A"]\n');
    await rm(join(racine, FICHIER_VAGUES_OUVERTES));
    const { erreurs } = await verifierPassage(racine, 'moteur-surchauffe', () => 'a'.repeat(64));
    assert.ok(erreurs.some((e) => e.includes(`${FICHIER_VAGUES_OUVERTES} introuvable`)), erreurs.join('\n'));
  });

  test('un retour anticipé (page déjà dans src/content) garde l’erreur de vague', async () => {
    const racine = await depot('["A"]\n');
    await mkdir(join(racine, 'src/content/panne'), { recursive: true });
    await writeFile(join(racine, 'src/content/panne/moteur-surchauffe.md'), await readFile(join(racine, 'exemples/panne/moteur-surchauffe.md'), 'utf8'));
    await rm(join(racine, 'exemples/panne/moteur-surchauffe.md'));
    const { erreurs } = await verifierPassage(racine, 'moteur-surchauffe', () => 'a'.repeat(64));
    assert.ok(erreurs.some((e) => /vague B/.test(e)), erreurs.join('\n'));
    assert.ok(erreurs.some((e) => /déjà dans src\/content/.test(e)), erreurs.join('\n'));
  });

  test('liste illisible : refus', async () => {
    const racine = await depot('A\n');
    const { erreurs } = await verifierPassage(racine, 'moteur-surchauffe', () => 'a'.repeat(64));
    assert.ok(erreurs.some((e) => e.includes(FICHIER_VAGUES_OUVERTES)), erreurs.join('\n'));
  });
});

describe('contrôle FORMAT2-VAGUE (demande de changement n° 30, F1.4)', () => {
  const vagues: Record<string, string> = { a1: 'A', a2: 'A', b1: 'B', c1: 'C' };
  const vagueDe = (id: string): string | undefined => vagues[id];
  const regles = (c: readonly { regle: string }[]): string[] => c.map((x) => x.regle);

  test('le fichier du dépôt est lisible et porte les lots F2 puis F3, chacun dans l\'ordre du plan : l\'accueil et les pages voyants de la vague A (la page 404, hors du plan, suit l\'accueil) ; les autres pages en ligne (socle, codes, pneus et obligations)', async () => {
    const plan = JSON.parse(await readFile(join(racineDepot, 'data/plan-du-site.json'), 'utf8')) as { id: string; type: string; vague: string }[];
    const lotF2 = ['accueil', ...plan.filter((l) => l.type === 'voyant' && l.vague === 'A').map((l) => l.id)];
    assert.equal(lotF2.length, 13);
    // « reutiliser » : page du socle de la vague A écrite d'emblée au format 2 (demande n° 47, lot N3), inscrite à sa place du plan.
    const F3 = new Set(['mentions-legales', 'a-propos', 'reutiliser', 'code-p0087', 'code-p0299', 'code-p0420', 'loi-montagne', 'pression-des-pneus']);
    const lotF3 = plan.filter((l) => F3.has(l.id)).map((l) => l.id);
    assert.equal(lotF3.length, 8);
    assert.deepEqual(await chargerLotsFormat2(racineDepot), [...lotF2, ...lotF3]);
    assert.deepEqual(JSON.parse(await readFile(join(racineDepot, FICHIER_LOTS_FORMAT2), 'utf8')), { pages: [...lotF2, ...lotF3] });
  });

  test('lecture : { "pages": [...] } sans doublon ; autre forme refusée', () => {
    assert.deepEqual(lireLotsFormat2('{"pages":["a1"]}'), ['a1']);
    for (const t of ['x', '[]', '{}', '{"pages":"a1"}', '{"pages":["a1","a1"]}', '{"pages":[""]}', '{"pages":[],"autre":1}']) assert.throws(() => lireLotsFormat2(t), t);
  });

  test('vagues B et C : au format 1 (format absent ou 1), où que soit la page, erreur ; au format 2, rien', () => {
    for (const fichier of ['src/content/panne/b1.md', 'exemples/panne/b1.md', 'tests/demo/format2/panne/b1.md']) {
      for (const format of [undefined, 1]) assert.deepEqual(regles(controlerFormatDesVagues([{ id: 'b1', fichier, format }], vagueDe, [], { demo: false })), ['FORMAT2-VAGUE'], `${fichier} ${format}`);
      assert.deepEqual(controlerFormatDesVagues([{ id: 'b1', fichier, format: 2 }], vagueDe, [], { demo: false }), []);
    }
    assert.match(controlerFormatDesVagues([{ id: 'c1', fichier: 'src/content/fluide/c1.md' }], vagueDe, [], { demo: false })[0]?.message ?? '', /vague C : elle est rédigée au format 2/);
  });

  test('vague A au format 2 dans src/content : seulement si son lot l\'inscrit ; la démonstration n\'est pas concernée', () => {
    const page = { id: 'a1', fichier: 'src/content/voyant/a1.md', format: 2 };
    const refus = controlerFormatDesVagues([page], vagueDe, [], { demo: false });
    assert.deepEqual(regles(refus), ['FORMAT2-VAGUE']);
    assert.match(refus[0]?.message ?? '', /seulement avec son lot \(F2 ou F3\)/);
    assert.deepEqual(controlerFormatDesVagues([page], vagueDe, ['a1'], { demo: false }), []);
    assert.deepEqual(controlerFormatDesVagues([page], vagueDe, [], { demo: true }), []);
    // Vague A au format 1 : la règle d'aujourd'hui.
    assert.deepEqual(controlerFormatDesVagues([{ id: 'a2', fichier: 'src/content/voyant/a2.md' }], vagueDe, [], { demo: false }), []);
  });

  test('page inscrite restée au format 1, page inscrite hors du plan ou d\'une autre vague : erreur', () => {
    assert.deepEqual(regles(controlerFormatDesVagues([{ id: 'a1', fichier: 'src/content/voyant/a1.md', format: 1 }], vagueDe, ['a1'], { demo: false })), ['FORMAT2-VAGUE']);
    assert.deepEqual(regles(controlerFormatDesVagues([], vagueDe, ['inconnue'], { demo: false })), ['FORMAT2-VAGUE']);
    assert.match(controlerFormatDesVagues([], vagueDe, ['b1'], { demo: false })[0]?.message ?? '', /vague B ; seules les pages de la vague A/);
  });

  test('une page au format 3 relève de sa propre liste, quelle que soit sa vague (FORMAT3-LISTE)', () => {
    for (const [id, fichier] of [['a1', 'src/content/voyant/a1.md'], ['c1', 'src/content/fluide/c1.md']] as const) {
      assert.deepEqual(controlerFormatDesVagues([{ id, fichier, format: 3 }], vagueDe, id === 'a1' ? ['a1'] : [], { demo: false }), [], id);
    }
  });

  test('le source du contrôle du site appelle ce contrôle', async () => {
    const source = await readFile(join(racineDepot, 'scripts/lib/controler-site.ts'), 'utf8');
    assert.match(source, /controlerFormatDesVagues\(/);
  });
});

describe('format 3 réservé aux pages de sa liste (config/lots-format3.json, FORMAT3-LISTE, demandes de changement n° 49 et 51)', () => {
  const regles = (c: readonly { regle: string }[]): string[] => c.map((x) => x.regle);
  const page = (id: string, format: unknown, dossier = 'src/content') => ({ id, fichier: `${dossier}/voyant/${id}.md`, format });

  test('le fichier du dépôt porte les trois pages de l\'essai (Houssem, 23/12/2026) puis, lot par lot, celles de l\'extension qu\'il a décidée le 30/12/2026 (demande n° 51)', async () => {
    const essai = ['accueil', 'voyant-moteur', 'niveau-huile'];
    const lot1 = ['huile', 'batterie', 'frein', 'adblue', 'fap', 'prechauffage', 'airbag', 'abs-esp', 'pression-pneus', 'direction'].map((v) => `voyant-${v}`);
    // « voiture-qui-tremble » : page nouvelle de la demande n° 50 (lot 3), écrite directement dans ce format.
    const pannes = ['voiture-qui-tremble', 'batterie-changer', 'batterie-recharger', 'batterie-voiture', 'nettoyer-fap', 'surchauffe-moteur', 'voiture-ne-demarre-pas', 'perte-de-puissance', 'voiture-qui-broute', 'bruit-moteur', 'fumee-echappement'];
    const lot2 = ['voyants', 'code-p0420', 'code-p0087', 'code-p0299', ...pannes, 'moteur-puretech'];
    const huiles = ['huile-moteur', 'huile-5w30', 'huile-5w40', 'huile-10w40'];
    const socle = ['a-propos', 'mentions-legales', 'reutiliser'];
    const lot3 = ['liquide-de-frein', ...huiles, 'liquide-de-refroidissement', 'loi-montagne', 'pression-des-pneus', 'usure-des-pneus', 'contre-visite-controle-technique', 'controle-technique-voiture-neuve', ...socle];
    const inscrites = await chargerLotsFormat3(racineDepot);
    assert.deepEqual(inscrites, [...essai, ...lot1, ...lot2, ...lot3]);
    // Avec le lot 3, toutes les pages du site sont dans le même style : aucune page publiée n'est au format 1 ou 2.
    const publiees = (await chargerPages(racineDepot)).map((p) => (p.brut as { id: string }).id);
    assert.deepEqual([...inscrites].sort(), [...publiees].sort());
    for (const t of ['x', '[]', '{}', '{"pages":["a","a"]}', '{"pages":[],"autre":1}']) assert.throws(() => lireLotsFormat3(t), /lots-format3/, t);
    assert.deepEqual(lireLotsFormat3('{"pages":[]}'), [], 'essai annulé : liste vide');
  });

  test('une page au format 3 hors de la liste, hors du site publié, ou inscrite sans être au format 3 : erreur', () => {
    assert.deepEqual(controlerListeFormat3([page('a', 3), page('b', 2)], ['a']), []);
    assert.deepEqual(regles(controlerListeFormat3([page('b', 3)], [])), ['FORMAT3-LISTE']);
    assert.deepEqual(regles(controlerListeFormat3([page('a', 3), page('a', 3, 'exemples')], ['a'])), ['FORMAT3-LISTE'], 'exemple');
    for (const format of [undefined, 1, 2]) assert.deepEqual(regles(controlerListeFormat3([page('a', format)], ['a'])), ['FORMAT3-LISTE'], String(format));
    assert.deepEqual(regles(controlerListeFormat3([], ['absente'])), ['FORMAT3-LISTE'], 'page inscrite sans fichier');
  });

  test('le source du contrôle du site appelle ce contrôle', async () => {
    const source = await readFile(join(racineDepot, 'scripts/lib/controler-site.ts'), 'utf8');
    assert.match(source, /controlerListeFormat3\(/);
  });
});
