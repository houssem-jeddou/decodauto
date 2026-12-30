// Numéros de page des notices et des textes, lus dans un emplacement (« p. 15, « Système d'autodiagnostic moteur » ; renvoi (3)
// p. 13 »), et leur écriture en liste. Communs au modèle du format 3 (« Sources » : chaque page une fois) et à ses contrôles.

const etendue = (de: number, a: number | undefined): number[] => (a === undefined || a < de ? [de] : Array.from({ length: a - de + 1 }, (_x, i) => de + i));

/** Pages annoncées sous le nom d'une voiture : « pages 9 à 11 (édition 01-20) » : 9, 10, 11 ; la parenthèse n'en donne pas. */
export function pagesDuReleve(releve: string): number[] {
  return [...releve.replace(/\([^)]*\)/g, ' ').matchAll(/(\d+)(?:\s*(?:à|-)\s*(\d+))?/g)].flatMap((m) => etendue(Number(m[1]), m[2] === undefined ? undefined : Number(m[2])));
}

/**
 * Numéros de page d'un renvoi : « p. 15, « … » ; renvoi (3) p. 13 » : 15, 13 ; « p. 292-293 » : 292, 293 ; « p. 13, 17 et 20 » :
 * 13, 17, 20. Un numéro de rubrique n'en est pas une (« p. 292-293, 7.2.4 » : 292, 293).
 */
export function pagesDuRenvoi(emplacement: string): number[] {
  return [...emplacement.matchAll(/\bp\.\s*(\d+(?:\s*-\s*\d+)?(?:(?:\s*,|\s+et)\s+\d+(?:\s*-\s*\d+)?(?!\d|\.\d))*)/g)].flatMap((m) => pagesDuReleve(m[1] ?? ''));
}

/** « p. 13, 17 et 20 », « p. 116 à 118 » : trois pages qui se suivent, ou plus, s'écrivent de la première à la dernière. */
export function listeDePages(pages: readonly number[]): string {
  const suites: [number, number][] = [];
  for (const p of [...new Set(pages)].sort((x, y) => x - y)) {
    const derniere = suites.at(-1);
    if (derniere !== undefined && p === derniere[1] + 1) derniere[1] = p;
    else suites.push([p, p]);
  }
  const morceaux = suites.flatMap(([de, a]) => (a - de >= 2 ? [`${de} à ${a}`] : a === de ? [`${de}`] : [`${de}`, `${a}`]));
  const dernier = morceaux.pop() ?? '';
  return `p. ${morceaux.length > 0 ? `${morceaux.join(', ')} et ${dernier}` : dernier}`;
}

/** Ce qui reste d'un emplacement une fois ôtés ses numéros de page (« p. 14 et p. 17 », « p. 14 ; renvois p. 13 ») : rien, ou un titre de chapitre. */
const horsNumeros = (emplacement: string): string => emplacement.replace(/\b(?:renvois?|et|p)\b\.?|\(\d+\)|[\d\s,;à-]+/g, '');

/**
 * Emplacements d'une source tels que « Sources » les affiche : les passages nommés (chapitre, renvoi), puis, une fois chacune et
 * dans l'ordre, les pages que ces passages ne disent pas déjà. Une page citée par trois consignes ne s'écrit pas trois fois.
 */
export function emplacementsSansRedite(emplacements: readonly string[]): string[] {
  const nommes = emplacements.filter((e) => horsNumeros(e) !== '');
  const dites = new Set(nommes.flatMap(pagesDuRenvoi));
  const pages = emplacements.filter((e) => horsNumeros(e) === '').flatMap(pagesDuRenvoi).filter((p) => !dites.has(p));
  return pages.length > 0 ? [...nommes, listeDePages(pages)] : nommes;
}
