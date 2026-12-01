// IndexNow direct, demande de changement n° 48 : clé et son fichier (INDEXNOW-CONFIG, INDEXNOW-CLE), vérification en ligne
// (PROD-INDEXNOW-CLE), calcul des adresses à envoyer, corps de l'envoi, lecture des réponses, envoi sans réseau, recherche
// du dernier envoi réussi, et job « indexnow » de la CI.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { describe, test } from 'node:test';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { modeIndexation } from '../src/lib/indexation.ts';
import {
  ADRESSE_API_INDEXNOW,
  EMPREINTE_CLE_INDEXNOW,
  adresseFichierCle,
  adressesAEnvoyer,
  configIndexnow,
  corpsEnvoi,
  erreursConfigIndexnow,
  lireReponse,
} from '../src/lib/indexnow.ts';
import { genererPlanDuSite } from '../src/lib/site.ts';
import { ecrireFichierCle } from '../scripts/integration-indexnow.ts';
import { constatsFichierCle, constatsPublic, controlerIndexnow } from '../scripts/lib/indexnow.ts';
import { envoyerIndexnow, passageDuDernierEnvoi, type OptionsEnvoi } from '../scripts/lib/envoi-indexnow.ts';
import { verifierProduction, type Lire, type Reponse } from '../scripts/lib/production.ts';

const racine = join(dirname(fileURLToPath(import.meta.url)), '..');
const regles = (constats: readonly { regle: string }[]): string[] => constats.map((c) => c.regle);

describe('clé IndexNow (INDEXNOW-CONFIG)', () => {
  test('la clé du dépôt est valide, et ne change que par une demande de changement (empreinte figée)', async () => {
    const brut: unknown = JSON.parse(await readFile(join(racine, 'config/indexnow.json'), 'utf8'));
    assert.deepEqual(erreursConfigIndexnow(brut), []);
    const { cle } = configIndexnow(brut);
    assert.equal(createHash('sha256').update(cle).digest('hex'), EMPREINTE_CLE_INDEXNOW, 'clé changée sans mettre à jour EMPREINTE_CLE_INDEXNOW (demande de changement)');
  });

  test('format : 8 à 128 caractères parmi a-z, A-Z, 0-9 et le tiret ; une seule clé « cle »', () => {
    for (const cle of ['abcdefgh', 'A-1b-2C-3', 'x'.repeat(128)]) assert.deepEqual(erreursConfigIndexnow({ cle }), [], cle);
    for (const cle of ['abcdefg', 'x'.repeat(129), 'abc_defgh', 'abc defgh', 'clé-accentuée', 12345678]) assert.equal(erreursConfigIndexnow({ cle }).length, 1, String(cle));
    assert.equal(erreursConfigIndexnow({ cle: 'abcdefgh', autre: 1 }).length, 1);
    assert.ok(erreursConfigIndexnow(null).length > 0);
    assert.ok(erreursConfigIndexnow(['abcdefgh']).length > 0);
    assert.throws(() => configIndexnow({ cle: 'court' }), /config\/indexnow\.json/);
  });
});

describe('fichier de clé (INDEXNOW-CLE)', () => {
  const config = { cle: 'abcdef0123456789' };

  test('écrit à la construction à la racine, contenu : la clé seule', async () => {
    const dossier = await mkdtemp(join(tmpdir(), 'indexnow-'));
    try {
      await ecrireFichierCle(pathToFileURL(`${dossier}/`), config);
      assert.equal(await readFile(join(dossier, 'abcdef0123456789.txt'), 'utf8'), 'abcdef0123456789');
      assert.equal(adresseFichierCle(config.cle), '/abcdef0123456789.txt');
    } finally {
      await rm(dossier, { recursive: true, force: true });
    }
  });

  test('absent ou différent : INDEXNOW-CLE', () => {
    assert.deepEqual(constatsFichierCle('abcdef0123456789', config), []);
    assert.deepEqual(regles(constatsFichierCle(undefined, config)), ['INDEXNOW-CLE']);
    assert.deepEqual(regles(constatsFichierCle('abcdef0123456789\n', config)), ['INDEXNOW-CLE']);
    assert.deepEqual(regles(constatsFichierCle('autre', config)), ['INDEXNOW-CLE']);
  });

  test('public/ : aucun fichier .txt à la racine autre que robots.txt (les sous-dossiers ne sont pas visés)', () => {
    assert.deepEqual(constatsPublic(['robots.txt', '_headers', 'favicon.png', 'polices/inter.woff2', 'polices/outfit-OFL.txt']), []);
    assert.deepEqual(regles(constatsPublic(['robots.txt', 'abcdef0123456789.txt', 'CLE.TXT', 'sous/dossier.txt'])), ['INDEXNOW-CLE', 'INDEXNOW-CLE']);
  });

  test('le dépôt réel : public/ conforme ; un site construit sans fichier de clé est refusé', async () => {
    const dist = await mkdtemp(join(tmpdir(), 'indexnow-dist-'));
    try {
      assert.deepEqual(regles(await controlerIndexnow(racine, dist)), ['INDEXNOW-CLE']);
      await ecrireFichierCle(pathToFileURL(`${dist}/`), configIndexnow());
      assert.deepEqual(await controlerIndexnow(racine, dist), []);
    } finally {
      await rm(dist, { recursive: true, force: true });
    }
  });
});

describe('production : fichier de clé en ligne (PROD-INDEXNOW-CLE)', () => {
  const ROBOTS = 'User-agent: *\nAllow: /\n';
  const ok = (corps = '', extra: Partial<Reponse> = {}): Reponse => ({ statut: 200, location: null, robotsTag: null, typeContenu: 'text/html', corps, ...extra });
  const redirection = (location: string): Reponse => ({ statut: 301, location, robotsTag: null, typeContenu: null, corps: '' });
  const reseau = (cle: Reponse): Lire => {
    const table: Record<string, Reponse> = {
      'http://decodauto.com/': redirection('https://decodauto.com/'),
      'http://decodauto.com/voyants/?verification=1': redirection('https://decodauto.com/voyants/?verification=1'),
      'https://www.decodauto.com/': redirection('https://decodauto.com/'),
      'https://www.decodauto.com/voyants/?verification=1': redirection('https://decodauto.com/voyants/?verification=1'),
      'http://www.decodauto.com/': redirection('https://decodauto.com/'),
      'https://decodauto.com/': ok('<html><head><meta name="robots" content="max-image-preview:large"></head><a href="mailto:erreur@decodauto.com">Signaler une erreur</a></html>'),
      'https://decodauto.com/robots.txt': ok(ROBOTS, { typeContenu: 'text/plain' }),
      'https://decodauto.com/sitemap.xml': ok('<?xml version="1.0"?>', { typeContenu: 'application/xml' }),
      'https://decodauto.com/abcdef0123456789.txt': cle,
    };
    return async (url) => {
      const r = table[url];
      if (r === undefined) throw new Error(`adresse non prévue par le test : ${url}`);
      return r;
    };
  };
  const verifier = async (lire: Lire): Promise<string[]> => [...new Set(regles(await verifierProduction({ lire, robotsDepot: ROBOTS, indexable: true, indexnow: { cle: 'abcdef0123456789' } })))].sort();

  test('servi en 200, text/plain, avec exactement la clé (fins de ligne ignorées) : conforme', async () => {
    assert.deepEqual(await verifier(reseau(ok('abcdef0123456789\r\n', { typeContenu: 'text/plain; charset=utf-8' }))), []);
  });

  test('absent, mauvais type ou autre contenu : PROD-INDEXNOW-CLE', async () => {
    assert.deepEqual(await verifier(reseau(ok('', { statut: 404 }))), ['PROD-INDEXNOW-CLE']);
    assert.deepEqual(await verifier(reseau(ok('abcdef0123456789', { typeContenu: 'text/html' }))), ['PROD-INDEXNOW-CLE']);
    assert.deepEqual(await verifier(reseau(ok('autre', { typeContenu: 'text/plain' }))), ['PROD-INDEXNOW-CLE']);
  });
});

describe('adresses à envoyer (demande n° 48, §3.2)', () => {
  const plan = (entrees: [string, string | undefined][]): string => genererPlanDuSite(entrees.map(([adresse, lastmod]) => ({ adresse, lastmod })));
  const avant = plan([['/', undefined], ['/a/', '2026-11-20'], ['/b/', '2026-11-20'], ['/c/', '2026-11-20']]);

  test('nouvelle, lastmod changé, retirée : envoyées ; lastmod inchangé : non ; accueil sans lastmod : seulement s’il est nouveau', () => {
    const apres = plan([['/', undefined], ['/a/', '2026-11-20'], ['/b/', '2026-12-01'], ['/d/', '2026-12-01']]);
    const r = adressesAEnvoyer(avant, apres);
    assert.equal(r.etat, 'liste');
    if (r.etat !== 'liste') return;
    assert.deepEqual(r.adresses, ['https://decodauto.com/b/', 'https://decodauto.com/d/', 'https://decodauto.com/c/']);
    assert.deepEqual([r.nouvelles, r.modifiees, r.retirees], [1, 1, 1]);
    const premier = adressesAEnvoyer(plan([['/a/', '2026-11-20']]), plan([['/', undefined], ['/a/', '2026-11-20']]));
    assert.deepEqual(premier.etat === 'liste' && premier.adresses, ['https://decodauto.com/']);
  });

  test('rien de changé : liste vide ; sans dernier envoi : aucune liste ; « tout envoyer » : tout le plan actuel', () => {
    const r = adressesAEnvoyer(avant, avant);
    assert.deepEqual(r.etat === 'liste' && r.adresses, []);
    assert.deepEqual(adressesAEnvoyer(undefined, avant), { etat: 'sans-reference' });
    const tout = adressesAEnvoyer(undefined, avant, true);
    assert.deepEqual(tout.etat === 'liste' && tout.adresses.length, 4);
  });

  test('plan illisible : aucune liste', () => {
    assert.deepEqual(adressesAEnvoyer(avant, '<html>'), { etat: 'plan-illisible', quel: 'plan actuel' });
    assert.deepEqual(adressesAEnvoyer('<html>', avant), { etat: 'plan-illisible', quel: 'dernier envoi' });
  });
});

describe('corps de l’envoi et lecture des réponses', () => {
  test('hôte et emplacement de la clé tirés de URL_SITE ; adresse hors hôte, liste vide ou trop longue refusées', () => {
    assert.deepEqual(corpsEnvoi('abcdef0123456789', ['https://decodauto.com/a/']), {
      host: 'decodauto.com',
      key: 'abcdef0123456789',
      keyLocation: 'https://decodauto.com/abcdef0123456789.txt',
      urlList: ['https://decodauto.com/a/'],
    });
    assert.throws(() => corpsEnvoi('abcdef0123456789', ['https://autre.example/a/']), /hors de/);
    assert.throws(() => corpsEnvoi('abcdef0123456789', ['http://decodauto.com/a/']), /hors de/);
    // Une adresse avec un retour à la ligne (commande de workflow injectée) repart normalisée, sans le retour à la ligne.
    assert.deepEqual(corpsEnvoi('abcdef0123456789', ['https://decodauto.com/a\n::notice::x']).urlList, ['https://decodauto.com/a::notice::x']);
    assert.throws(() => corpsEnvoi('abcdef0123456789', []), /aucune adresse/);
    assert.throws(() => corpsEnvoi('abcdef0123456789', Array.from({ length: 10_001 }, (_, i) => `https://decodauto.com/${i}/`)), /au plus 10000/);
    assert.equal(ADRESSE_API_INDEXNOW, 'https://api.indexnow.org/indexnow');
  });

  test('200 et 202 acceptés ; 400, 403, 422, 429 refusés sans nouvel essai ; erreur réseau : un nouvel essai', () => {
    assert.deepEqual([200, 202].map((s) => lireReponse(s).accepte), [true, true]);
    for (const s of [400, 403, 422, 429, 500]) assert.deepEqual([lireReponse(s).accepte, lireReponse(s).reessayer], [false, false], String(s));
    assert.match(lireReponse(429).sens, /10 minutes/);
    assert.deepEqual([lireReponse(0).accepte, lireReponse(0).reessayer], [false, true]);
  });
});

describe('envoi après une mise en ligne (scripts/lib/envoi-indexnow.ts)', () => {
  const plan = (dates: [string, string | undefined][]): string => genererPlanDuSite(dates.map(([adresse, lastmod]) => ({ adresse, lastmod })));
  const avant = plan([['/a/', '2026-11-20']]);
  const apres = plan([['/a/', '2026-12-01'], ['/b/', '2026-12-01']]);
  const options = (extra: Partial<OptionsEnvoi> & { reponses?: number[]; enLigne?: (string | undefined)[] } = {}): { o: OptionsEnvoi; envois: string[]; attentes: number[] } => {
    const envois: string[] = [];
    const attentes: number[] = [];
    const reponses = [...(extra.reponses ?? [200])];
    const enLigne = [...(extra.enLigne ?? [apres])];
    const o: OptionsEnvoi = {
      indexable: true,
      toutEnvoyer: false,
      cle: 'abcdef0123456789',
      planDeploye: apres,
      dernierEnvoi: avant,
      lirePlanEnLigne: async () => (enLigne.length > 1 ? enLigne.shift() : enLigne[0]),
      poster: async (corps) => {
        envois.push(corps);
        return { statut: reponses.shift() ?? 200, corps: '' };
      },
      attendre: async (ms) => {
        attentes.push(ms);
      },
      journal: () => undefined,
      ...extra,
    };
    return { o, envois, attentes };
  };

  test('mode non indexable (quatre combinaisons de la double clé) : rien n’est lu ni envoyé, sauf variable et drapeau à true', async () => {
    for (const [variable, drapeau] of [['true', true], ['true', false], ['false', true], [undefined, false]] as const) {
      const indexable = modeIndexation({ SITE_INDEXABLE: variable }, { indexable: drapeau }).indexable;
      const { o, envois } = options({ indexable });
      const r = await envoyerIndexnow(o);
      assert.equal(envois.length, indexable ? 1 : 0, `${variable} / ${drapeau}`);
      if (!indexable) assert.match(r.bilan, /non indexable/);
    }
  });

  test('accepté : adresses nouvelles et modifiées envoyées, plan en ligne gardé comme dernier envoi', async () => {
    const { o, envois } = options();
    const r = await envoyerIndexnow(o);
    assert.equal(r.envoye, true);
    assert.equal(r.planAGarder, apres);
    assert.deepEqual(JSON.parse(envois[0] ?? '{}').urlList, ['https://decodauto.com/a/', 'https://decodauto.com/b/']);
  });

  test('429 : aucun nouvel essai, avertissement, dernier envoi inchangé ; erreur réseau : un nouvel essai', async () => {
    const t429 = options({ reponses: [429] });
    const r = await envoyerIndexnow(t429.o);
    assert.deepEqual([t429.envois.length, r.envoye, r.planAGarder, r.avertissements.length], [1, false, undefined, 1]);
    const reseau = options({ reponses: [0, 202] });
    const r2 = await envoyerIndexnow(reseau.o);
    assert.deepEqual([reseau.envois.length, r2.envoye], [2, true]);
    const deuxFois = options({ reponses: [0, 0] });
    assert.equal((await envoyerIndexnow(deuxFois.o)).envoye, false);
    assert.equal(deuxFois.envois.length, 2);
  });

  test('propagation : attend que le plan en ligne soit celui du site déployé (4 lectures), sinon rien n’est envoyé', async () => {
    const tard = options({ enLigne: [avant, undefined, apres] });
    assert.equal((await envoyerIndexnow(tard.o)).envoye, true);
    assert.deepEqual(tard.attentes, [60_000, 60_000]);
    const jamais = options({ enLigne: [avant] });
    const r = await envoyerIndexnow(jamais.o);
    assert.deepEqual([r.envoye, jamais.envois.length, r.planAGarder], [false, 0, undefined]);
    assert.equal(jamais.attentes.length, 3);
  });

  test('sans dernier envoi : avertissement et rien n’est envoyé ; « tout envoyer » : tout le plan ; rien de changé : plan gardé sans envoi', async () => {
    const sans = options({ dernierEnvoi: undefined });
    const r = await envoyerIndexnow(sans.o);
    assert.deepEqual([r.envoye, sans.envois.length], [false, 0]);
    assert.match(r.avertissements[0] ?? '', /envoyer_tout/);
    const tout = options({ dernierEnvoi: undefined, toutEnvoyer: true });
    assert.equal((await envoyerIndexnow(tout.o)).envoye, true);
    assert.equal(JSON.parse(tout.envois[0] ?? '{}').urlList.length, 2);
    const rien = options({ dernierEnvoi: apres });
    const r3 = await envoyerIndexnow(rien.o);
    assert.deepEqual([r3.envoye, rien.envois.length, r3.planAGarder], [false, 0, apres]);
  });

  test('liste des artefacts illisible : avertissement propre, rien envoyé ; plus de 10 000 adresses : rien envoyé', async () => {
    const illisible = options({ dernierEnvoi: undefined, referenceIllisible: true });
    const r = await envoyerIndexnow(illisible.o);
    assert.deepEqual([r.envoye, illisible.envois.length], [false, 0]);
    assert.match(r.avertissements[0] ?? '', /illisible/);
    assert.doesNotMatch(r.avertissements[0] ?? '', /envoyer_tout »$/);
    const gros = plan(Array.from({ length: 10_001 }, (_, i): [string, string] => [`/p${i}/`, '2026-12-01']));
    const trop = options({ dernierEnvoi: undefined, toutEnvoyer: true, planDeploye: gros, enLigne: [gros] });
    const r2 = await envoyerIndexnow(trop.o);
    assert.deepEqual([r2.envoye, trop.envois.length], [false, 0]);
  });

  test('dernier envoi : l’artefact le plus récent, non expiré, produit sur main du dépôt lui-même (jamais d’un fork)', () => {
    const artefact = (id: number, cree: string, extra: Record<string, unknown> = {}) => ({ name: 'indexnow-dernier-envoi', expired: false, created_at: cree, workflow_run: { id, head_branch: 'main', repository_id: 7, head_repository_id: 7 }, ...extra });
    // Pull request venue de la branche « main » d'un fork : même nom, head_branch « main », mais dépôt de tête différent.
    assert.equal(passageDuDernierEnvoi([artefact(1, '2026-12-01T10:00:00Z'), artefact(9, '2026-12-05T10:00:00Z', { workflow_run: { id: 9, head_branch: 'main', repository_id: 7, head_repository_id: 99 } })]), 1);
    assert.equal(passageDuDernierEnvoi([artefact(9, '2026-12-05T10:00:00Z', { workflow_run: { id: 9, head_branch: 'main' } })]), undefined);
    assert.equal(passageDuDernierEnvoi([artefact(1, '2026-12-01T10:00:00Z'), artefact(2, '2026-12-02T10:00:00Z')]), 2);
    assert.equal(passageDuDernierEnvoi([artefact(1, '2026-12-01T10:00:00Z'), artefact(2, '2026-12-02T10:00:00Z', { expired: true })]), 1);
    assert.equal(passageDuDernierEnvoi([artefact(3, '2026-12-03T10:00:00Z', { workflow_run: { id: 3, head_branch: 'autre', repository_id: 7, head_repository_id: 7 } }), artefact(1, '2026-12-01T10:00:00Z', { name: 'site-verifie' })]), undefined);
    assert.equal(passageDuDernierEnvoi([]), undefined);
  });
});

describe('job « indexnow » de la CI', () => {
  test('après la production, jamais sur le contrôle du lundi, sans bloquer ; envoi manuel « envoyer_tout »', async () => {
    const workflow = await readFile(join(racine, '.github/workflows/ci.yml'), 'utf8');
    const debut = workflow.indexOf('\n  indexnow:\n');
    assert.ok(debut > 0, 'job indexnow absent');
    const job = workflow.slice(debut);
    assert.match(job, /needs: \[deploiement, production\]/);
    assert.match(job, /if: \$\{\{ !cancelled\(\) && github\.ref == 'refs\/heads\/main' && needs\.production\.result == 'success' && \(\(github\.event_name == 'push' && needs\.deploiement\.result == 'success'\) \|\| github\.event_name == 'workflow_dispatch'\) \}\}/);
    assert.ok(!/schedule/.test(job.split('\n').find((l) => l.trim().startsWith('if:')) ?? ''), 'le contrôle du lundi n’envoie rien');
    assert.match(job, /continue-on-error: true/);
    assert.match(job, /permissions:\n      contents: read\n      actions: read\n/);
    assert.ok(!/secrets\./.test(job), 'aucun secret');
    assert.match(job, /retention-days: 90/);
    assert.match(workflow, /workflow_dispatch:\n    inputs:\n      envoyer_tout:\n/);
    // Câblage : « tout envoyer » seulement sur un lancement manuel coché ; artefact téléchargé depuis le passage retrouvé ;
    // gardé seulement quand le script le demande ; lecture illisible transmise.
    assert.match(job, /ENVOYER_TOUT: \$\{\{ github\.event_name == 'workflow_dispatch' && inputs\.envoyer_tout && 'true' \|\| 'false' \}\}/);
    assert.match(job, /if: \$\{\{ steps\.dernier\.outputs\.passage != '' \}\}/);
    assert.match(job, /run-id: \$\{\{ steps\.dernier\.outputs\.passage \}\}/);
    assert.match(job, /LECTURE_DERNIER_ENVOI: \$\{\{ steps\.dernier\.outputs\.lecture \}\}/);
    assert.match(job, /if: \$\{\{ steps\.envoi\.outputs\.garder == 'true' \}\}\n        uses: actions\/upload-artifact@/);
    assert.match(job, /overwrite: true/);
    // Les valeurs passent par env, jamais par ${{ }} dans un run.
    for (const ligne of job.split('\n').filter((l) => l.trim().startsWith('run:'))) assert.ok(!ligne.includes('${{'), ligne);
  });
});

describe('vérification de la production : PROD-INDEXNOW-CLE branché', () => {
  test('scripts/verifier-production.ts passe la configuration IndexNow du dépôt', async () => {
    const script = await readFile(join(racine, 'scripts/verifier-production.ts'), 'utf8');
    assert.match(script, /verifierProduction\(\{[^}]*indexnow: configIndexnow\(\)[^}]*\}\)/);
  });
});
