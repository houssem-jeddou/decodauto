// Sources secondaires (demande de changement n° 31, acceptée par Houssem le 16/11/2026, section « Registre et contrôles ») :
//  - SOURCE-SECONDAIRE-NATURE : une source de catégorie « secondaire » porte une nature admise (document-technique,
//    communication-constructeur, administration, et releve-de-prix depuis la demande de changement n° 49) ; un forum, un
//    article de presse ou un blog n'entre pas au registre ; une autre catégorie ne porte pas de nature ;
//  - les 90 sources secondaires du registre ont leur nature : 33 documents techniques, 46 relevés de prix, 8 publications de
//    l'administration (deux réponses ministérielles, quatre fiches Service-public.fr, une page de la DGCCRF, une de la Commission
//    européenne) et 3 communications du constructeur ;
//  - SOURCE-PRIX (demande de changement n° 49) : un relevé de prix ne sert qu'à une fourchette de data/couts.json, jamais à une
//    panne, à une consigne ni au texte d'une page ; et chacun sert (demande n° 51).
// COUT-RISQUE-SOURCE renforcé (chaque citation du risque de première main) : pages de test `cout-risque-source-secondaire`
// et `cout-risque-sans-premiere-main` (tests/fixtures, tests/controle.test.ts).
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { describe, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { dateDesDonnees } from './date-des-donnees.ts';
import { construireContexte } from '../src/lib/controle.ts';
import { sourceSchema } from '../src/schemas/donnees.ts';
import { NATURES_SOURCE_SECONDAIRE } from '../src/schemas/listes.ts';
import { chargerDonnees } from '../scripts/lib/charger.ts';

const racine = join(dirname(fileURLToPath(import.meta.url)), '..');
const AUJOURDHUI = await dateDesDonnees(racine, ['data/sources.json']);
const registre = JSON.parse(await readFile(join(racine, 'data/sources.json'), 'utf8')) as { id: string; editeur: string; categorie: string; nature?: string }[];
const { pieces } = JSON.parse(await readFile(join(racine, 'data/couts.json'), 'utf8')) as { pieces: { fourchette?: { sources: string[] } }[] };
const base = { id: 'source-test', titre: 'Source de test', editeur: 'Éditeur de test', url: 'https://exemple.test/', date_consultation: '2026-10-01' };
const regles = (brut: unknown): string[] => {
  const r = sourceSchema.safeParse(brut);
  return r.success ? [] : r.error.issues.map((i) => (i as { params?: { regle?: string } }).params?.regle ?? i.code);
};

describe('sources secondaires : nature obligatoire (SOURCE-SECONDAIRE-NATURE, demande n° 31)', () => {
  test('natures admises : document technique, communication d\'un constructeur, administration, relevé de prix (demande n° 49)', () => {
    assert.deepEqual([...NATURES_SOURCE_SECONDAIRE], ['document-technique', 'communication-constructeur', 'administration', 'releve-de-prix']);
  });

  test('registre : les 90 sources secondaires ont une nature admise (33 documents techniques dont VARTA au lot B2, MAHLE au lot B4, ACEA au lot C5, deux fiches Hella au lot P4, deux avec la demande n° 49 et trois avec la n° 51, plus Motorservice, LuK et Elring ; 46 relevés de prix de cinq éditeurs, demandes n° 49 et 51 ; 8 administration dont trois fiches Service-public.fr avec la demande n° 50 et la DGCCRF avec la n° 51 ; 3 communications du constructeur, lots B1 et demande n° 51) ; aucune autre source n\'en a', () => {
    const secondaires = registre.filter((s) => s.categorie === 'secondaire');
    assert.equal(secondaires.length, 90);
    assert.ok(secondaires.every((s) => (NATURES_SOURCE_SECONDAIRE as readonly string[]).includes(s.nature ?? '')), secondaires.filter((s) => s.nature === undefined).map((s) => s.id).join(', '));
    const parNature = (n: string): string[] => secondaires.filter((s) => s.nature === n).map((s) => s.id);
    assert.equal(parNature('document-technique').length, 33);
    // Relevés de prix : cinq éditeurs, un identifiant « <éditeur>-prix-<pièce> », et chacun sert à une fourchette de data/couts.json.
    const releves = secondaires.filter((s) => s.nature === 'releve-de-prix');
    assert.equal(releves.length, 46);
    assert.deepEqual([...new Set(releves.map((s) => s.editeur))].sort(), ['Allopneus', 'Mister-Auto', 'Vroomly', 'idGarages', 'mecazen']);
    assert.ok(releves.every((s) => /^(allopneus|idgarages|mecazen|mister-auto|vroomly)-prix-[a-z-]+$/.test(s.id)), releves.map((s) => s.id).join(', '));
    const cites = new Set(pieces.flatMap((p) => p.fourchette?.sources ?? []));
    assert.deepEqual(releves.filter((s) => !cites.has(s.id)).map((s) => s.id), [], 'relevé sans fourchette');
    assert.deepEqual(parNature('communication-constructeur').sort(), ['peugeot-puretech-solutions', 'stellantis-puretech-indemnisation-2025', 'stellantis-reservoir-adblue']);
    assert.deepEqual(parNature('administration').sort(), ['commission-ue-reservoir-adblue', 'dgccrf-prix-controle-technique', 'reponse-ministerielle-an-2023-03-21', 'reponse-ministerielle-senat-2026-02-12', 'service-public-controle-technique', 'service-public-controle-technique-dispenses', 'service-public-depannage-autoroute', 'service-public-vente-controle-technique']);
    // Documents techniques : Hella 12 (disque de frein, demande n° 50 ; deux fiches Opel Insignia au lot P4 ; sonde lambda et vanne EGR, demande n° 49 ; manocontact
    // d'huile, bougies et relais de préchauffage, demande n° 51), Motorservice 1 (capteurs d'huile, demande n° 51), LuK 1 (embrayage qui broute) et Elring 1 (joint de culasse, demande n° 51, lot 2), Bosch 1, Ross-Tech 2, bulletins publiés par la NHTSA 12, VARTA 1 (lot B2), MAHLE 1 (lot B4),
    // ACEA 1 (lot C5 : séquences d'huiles 2023, classes C2, C3 et C4).
    const techniques = secondaires.filter((s) => s.nature === 'document-technique');
    assert.equal(techniques.filter((s) => /^Hella/.test(s.editeur)).length, 12);
    assert.deepEqual(techniques.filter((s) => /Motorservice/.test(s.editeur)).map((s) => s.id), ['motorservice-capteurs-huile']);
    assert.deepEqual(techniques.filter((s) => /Schaeffler|Elring/.test(s.editeur)).map((s) => s.id), ['luk-diagnostic-embrayage-2017', 'elring-joint-de-culasse-2024']);
    assert.equal(techniques.filter((s) => /Bosch/.test(s.editeur)).length, 1);
    assert.equal(techniques.filter((s) => /Ross-Tech/.test(s.editeur)).length, 2);
    assert.equal(techniques.filter((s) => /NHTSA/.test(s.editeur)).length, 12);
    assert.deepEqual(techniques.filter((s) => /VARTA/.test(s.editeur)).map((s) => s.id), ['varta-interpretation-tests']);
    assert.deepEqual(techniques.filter((s) => /MAHLE/.test(s.editeur)).map((s) => s.id), ['mahle-turbo-dommages-2024']);
    assert.deepEqual(techniques.filter((s) => /ACEA/.test(s.editeur)).map((s) => s.id), ['acea-oil-sequences-2023']);
    assert.ok(registre.filter((s) => s.categorie !== 'secondaire').every((s) => s.nature === undefined));
  });

  test('schéma : nature absente, hors liste (forum, presse, blog) ou donnée à une source de première main : SOURCE-SECONDAIRE-NATURE', () => {
    for (const nature of NATURES_SOURCE_SECONDAIRE) assert.deepEqual(regles({ ...base, categorie: 'secondaire', nature }), [], nature);
    assert.deepEqual(regles({ ...base, categorie: 'secondaire' }), ['SOURCE-SECONDAIRE-NATURE']);
    for (const nature of ['forum', 'presse', 'blog']) assert.deepEqual(regles({ ...base, categorie: 'secondaire', nature }), ['SOURCE-SECONDAIRE-NATURE'], nature);
    assert.deepEqual(regles({ ...base, categorie: 'legifrance', nature: 'administration' }), ['SOURCE-SECONDAIRE-NATURE']);
    assert.deepEqual(regles({ ...base, categorie: 'legifrance' }), []);
  });

  test('contrôle du site : une source secondaire sans nature dans le registre fait échouer la construction (code SOURCE-SECONDAIRE-NATURE)', async () => {
    const donnees = await chargerDonnees(racine);
    assert.deepEqual(construireContexte(donnees, AUJOURDHUI).constats.filter((c) => c.regle === 'SOURCE-SECONDAIRE-NATURE'), []);
    const sansNature = (donnees.sources as Record<string, unknown>[]).map((s) => (s['id'] === 'ross-tech-p0420' ? { ...s, nature: undefined } : s));
    const forum = { ...base, id: 'forum-de-test', categorie: 'secondaire', nature: 'forum' };
    const constats = construireContexte({ ...donnees, sources: [...sansNature, forum] }, AUJOURDHUI).constats.filter((c) => c.regle === 'SOURCE-SECONDAIRE-NATURE');
    assert.equal(constats.length, 2);
    assert.ok(constats.every((c) => c.gravite === 'erreur' && c.fichier === 'data/sources.json'), JSON.stringify(constats));
  });
});
