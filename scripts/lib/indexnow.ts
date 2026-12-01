// Contrôles INDEXNOW-* du site construit (demande de changement n° 48 ; règles dans src/lib/indexnow.ts) :
// - INDEXNOW-CONFIG : config/indexnow.json suit son schéma (une seule clé « cle », 8 à 128 caractères a-z A-Z 0-9 -) ;
// - INDEXNOW-CLE : le fichier de clé « /<clé>.txt » est dans le site construit, avec exactement la clé ; public/ ne contient
//   aucun fichier .txt à sa racine autre que robots.txt (le fichier de clé, servi à la racine, est généré, jamais écrit à
//   la main ; les .txt des sous-dossiers, comme la licence de la police dans polices/, ne sont pas visés).
import { readFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';
import type { Constat } from '../../src/lib/controle.ts';
import { FICHIER_CONFIG_INDEXNOW, adresseFichierCle, configIndexnow, contenuFichierCle, erreursConfigIndexnow, type ConfigIndexnow } from '../../src/lib/indexnow.ts';

const erreur = (regle: string, message: string, fichier?: string): Constat => ({ regle, gravite: 'erreur', message, ...(fichier !== undefined && { fichier }) });

/** Configuration lue dans le dépôt, ou ses constats INDEXNOW-CONFIG. */
export async function lireConfigIndexnow(racine: string): Promise<{ config?: ConfigIndexnow; constats: Constat[] }> {
  let brut: unknown;
  try {
    brut = JSON.parse(await readFile(join(racine, FICHIER_CONFIG_INDEXNOW), 'utf8'));
  } catch (e) {
    return { constats: [erreur('INDEXNOW-CONFIG', `illisible : ${e instanceof Error ? e.message : String(e)}`, FICHIER_CONFIG_INDEXNOW)] };
  }
  const erreurs = erreursConfigIndexnow(brut);
  if (erreurs.length > 0) return { constats: erreurs.map((m) => erreur('INDEXNOW-CONFIG', m, FICHIER_CONFIG_INDEXNOW)) };
  return { config: configIndexnow(brut), constats: [] };
}

/** Le fichier de clé du site construit (undefined : absent) comparé au contenu attendu. */
export function constatsFichierCle(contenu: string | undefined, config: ConfigIndexnow): Constat[] {
  const adresse = adresseFichierCle(config.cle);
  if (contenu === undefined) return [erreur('INDEXNOW-CLE', `${adresse} absent du site construit (scripts/integration-indexnow.ts)`, adresse)];
  return contenu === contenuFichierCle(config.cle) ? [] : [erreur('INDEXNOW-CLE', `${adresse} doit contenir exactement la clé de ${FICHIER_CONFIG_INDEXNOW}`, adresse)];
}

/** Fichiers .txt à la racine de public/ autres que robots.txt : un fichier de clé écrit à la main y serait copié sans constat. */
export function constatsPublic(fichiers: readonly string[]): Constat[] {
  return fichiers
    .filter((f) => !f.includes('/') && f.toLowerCase().endsWith('.txt') && f !== 'robots.txt')
    .map((f) => erreur('INDEXNOW-CLE', `public/${f} : aucun fichier .txt à la racine de public/ autre que robots.txt ; le fichier de clé est généré depuis ${FICHIER_CONFIG_INDEXNOW}`, `public/${f}`));
}

export async function controlerIndexnow(racine: string, dist: string): Promise<Constat[]> {
  const { config, constats } = await lireConfigIndexnow(racine);
  if (config === undefined) return constats;
  let contenu: string | undefined;
  try {
    contenu = await readFile(join(dist, adresseFichierCle(config.cle).slice(1)), 'utf8');
  } catch {
    contenu = undefined;
  }
  constats.push(...constatsFichierCle(contenu, config));
  const publics = (await readdir(join(racine, 'public'), { withFileTypes: true, recursive: true })).filter((e) => e.isFile()).map((e) => join(e.parentPath, e.name).slice(join(racine, 'public').length + 1).split('\\').join('/'));
  constats.push(...constatsPublic(publics));
  return constats;
}
