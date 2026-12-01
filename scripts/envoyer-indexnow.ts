// Envoi IndexNow après une mise en ligne (demande de changement n° 48) : lancé par le job « indexnow » de la CI, après le
// déploiement et la vérification de la production. Aucun secret : la clé est publique. Ne fait jamais échouer la CI (un
// échec laisse un avertissement INDEXNOW-ENVOI, et les adresses repartent au passage suivant).
// Variables : DIST (dossier déployé, « dist » par défaut), DERNIER_ENVOI (fichier du dernier plan envoyé avec succès, s'il
// existe), LECTURE_DERNIER_ENVOI (« echec » : la liste des artefacts n'a pas pu être lue), ENVOYER_TOUT (« true » : lancement manuel « tout envoyer »), SORTIE (dossier où écrire le plan à garder comme
// dernier envoi réussi, téléversé ensuite comme artefact).
import { appendFile, mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { env, stdout } from 'node:process';
import { modeIndexation } from '../src/lib/indexation.ts';
import { ADRESSE_API_INDEXNOW, configIndexnow } from '../src/lib/indexnow.ts';
import { FICHIER_PLAN_DU_SITE, URL_SITE } from '../src/lib/site.ts';
import { envoyerIndexnow } from './lib/envoi-indexnow.ts';

const lireFichier = async (chemin: string | undefined): Promise<string | undefined> => {
  if (chemin === undefined || chemin === '') return undefined;
  try {
    return await readFile(chemin, 'utf8');
  } catch {
    return undefined;
  }
};

const mode = modeIndexation();
const dist = env['DIST'] ?? 'dist';
const sortie = env['SORTIE'] ?? 'indexnow-sortie';
const resultat = await envoyerIndexnow({
  indexable: mode.indexable,
  toutEnvoyer: env['ENVOYER_TOUT'] === 'true',
  cle: configIndexnow().cle,
  planDeploye: await readFile(join(dist, FICHIER_PLAN_DU_SITE), 'utf8'),
  dernierEnvoi: await lireFichier(env['DERNIER_ENVOI']),
  referenceIllisible: env['LECTURE_DERNIER_ENVOI'] === 'echec',
  lirePlanEnLigne: async () => {
    try {
      const r = await fetch(`${URL_SITE}/${FICHIER_PLAN_DU_SITE}?indexnow=${Date.now()}`, { signal: AbortSignal.timeout(30_000), headers: { 'user-agent': 'decodauto-indexnow' } });
      return r.status === 200 ? await r.text() : undefined;
    } catch {
      return undefined;
    }
  },
  poster: async (corps) => {
    try {
      const r = await fetch(ADRESSE_API_INDEXNOW, { method: 'POST', body: corps, signal: AbortSignal.timeout(30_000), headers: { 'content-type': 'application/json; charset=utf-8', 'user-agent': 'decodauto-indexnow' } });
      return { statut: r.status, corps: await r.text() };
    } catch (e) {
      stdout.write(`Erreur réseau : ${e instanceof Error ? e.message : String(e)}\n`);
      return { statut: 0, corps: '' };
    }
  },
  attendre: (ms) => new Promise((fin) => setTimeout(fin, ms)),
  journal: (message) => stdout.write(`${message}\n`),
});

stdout.write(`Mode d'indexation du dépôt : ${mode.description}\n${resultat.bilan}\n`);
for (const a of resultat.adresses) stdout.write(`  ${a}\n`);
const enGitHub = env['GITHUB_ACTIONS'] === 'true';
for (const a of resultat.avertissements) stdout.write(enGitHub ? `::warning title=INDEXNOW-ENVOI::${a}\n` : `AVERTISSEMENT [INDEXNOW-ENVOI] ${a}\n`);
if (resultat.planAGarder !== undefined) {
  await mkdir(sortie, { recursive: true });
  await writeFile(join(sortie, FICHIER_PLAN_DU_SITE), resultat.planAGarder);
  await writeFile(join(sortie, 'date.txt'), `${new Date().toISOString()}\n`);
}
if (env['GITHUB_OUTPUT'] !== undefined) await appendFile(env['GITHUB_OUTPUT'], `garder=${resultat.planAGarder !== undefined}\n`);
if (env['GITHUB_STEP_SUMMARY'] !== undefined) {
  const lignes = [`### IndexNow`, '', resultat.bilan, ...resultat.avertissements.map((a) => `- ⚠️ ${a}`), ...resultat.adresses.map((a) => `- ${a}`), ''];
  await appendFile(env['GITHUB_STEP_SUMMARY'], `${lignes.join('\n')}\n`);
}
