import type { AstroIntegration } from 'astro';
import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { adresseFichierCle, configIndexnow, contenuFichierCle, type ConfigIndexnow } from '../src/lib/indexnow.ts';

// Fichier de clé IndexNow (demande de changement n° 48) : écrit à la racine du site construit depuis config/indexnow.json,
// jamais à la main ni dans public/. Servi dans les deux modes d'indexation : il ne sert à rien tant que rien n'est envoyé.
export async function ecrireFichierCle(dossier: URL, config: ConfigIndexnow): Promise<void> {
  await writeFile(fileURLToPath(new URL(adresseFichierCle(config.cle).slice(1), dossier)), contenuFichierCle(config.cle));
}

export function indexnow(config: ConfigIndexnow = configIndexnow()): AstroIntegration {
  return {
    name: 'decodauto-indexnow',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        await ecrireFichierCle(dir, config);
      },
    },
  };
}
