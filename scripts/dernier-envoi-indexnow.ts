// Retrouve le passage du dernier envoi IndexNow réussi (artefact « indexnow-dernier-envoi », produit sur main par le job
// « indexnow », demande de changement n° 48) : écrit son identifiant dans la sortie « passage » du pas, que l'étape suivante
// passe à actions/download-artifact. Sans artefact disponible (premier passage, ou expiré au-delà de 90 jours) : sortie vide,
// et le script d'envoi demande le lancement manuel « tout envoyer ». Lecture seule (permission actions: read).
import { appendFile } from 'node:fs/promises';
import { env, stdout } from 'node:process';
import { passageDuDernierEnvoi, type Artefact } from './lib/envoi-indexnow.ts';

let passage: number | undefined;
let lecture = 'ok';
try {
  // Toutes les pages (100 artefacts par page, 10 pages au plus) : l'ordre de l'API n'est pas documenté, le tri se fait ici.
  const artefacts: Artefact[] = [];
  for (let page = 1; page <= 10; page++) {
    const r = await fetch(`https://api.github.com/repos/${env['GITHUB_REPOSITORY'] ?? ''}/actions/artifacts?name=indexnow-dernier-envoi&per_page=100&page=${page}`, {
      headers: { authorization: `Bearer ${env['GITHUB_TOKEN'] ?? ''}`, accept: 'application/vnd.github+json', 'x-github-api-version': '2022-11-28' },
      signal: AbortSignal.timeout(30_000),
    });
    if (!r.ok) throw new Error(`réponse ${r.status}`);
    const lot = ((await r.json()) as { artifacts?: Artefact[] }).artifacts ?? [];
    artefacts.push(...lot);
    if (lot.length < 100) break;
  }
  passage = passageDuDernierEnvoi(artefacts);
} catch (e) {
  lecture = 'echec';
  stdout.write(`::warning title=INDEXNOW-ENVOI::lecture des artefacts impossible (${e instanceof Error ? e.message : String(e)}) : rien ne sera envoyé, les adresses restent en attente\n`);
}
stdout.write(passage === undefined ? 'Aucun dernier envoi IndexNow réussi retrouvé.\n' : `Dernier envoi IndexNow réussi : passage ${passage}.\n`);
if (env['GITHUB_OUTPUT'] !== undefined) await appendFile(env['GITHUB_OUTPUT'], `passage=${passage ?? ''}\nlecture=${lecture}\n`);
