// Version au format 1 d'une page passée au format 2 par son lot (lot F2 : pages voyants et outil ; lot F3 : codes, pneus et
// obligations, socle ; demande de changement n° 30). Les tests du modèle du format 1 (livrables 6.6 et 7.2 : ordre des
// blocs, références, outil, socle) le vérifient sur une vraie page : le modèle reste dans le code tant que la charte le
// garde. On retire ce que seul le format 2 connaît : le champ `format: 2`, le champ `illustration`, les repères
// (« {{repere:…}} », seuls dans leur paragraphe) et les panneaux dans le texte (« {{panneau:…}} » et leur légende, un
// paragraphe ; lot loi montagne, 30/11/2026). Le texte, l'encadré et les données ne changent pas. Une page du socle au format 3
// (demande de changement n° 51, lot 3) n'a pas de champ propre à ce format : seule sa ligne `format: 3` est retirée.

/** Contenu Markdown (frontmatter et corps) au format 1. */
export function versionFormat1(contenu: string): string {
  const lignes = contenu.split('\n');
  const sortie: string[] = [];
  let dansIllustration = false;
  for (const ligne of lignes) {
    if (dansIllustration) {
      if (/^\s+\S/.test(ligne)) continue;
      dansIllustration = false;
    }
    if (ligne === 'format: 2' || (ligne === 'format: 3' && !contenu.includes('\nformat3:\n'))) continue;
    if (ligne === 'illustration:') {
      dansIllustration = true;
      continue;
    }
    sortie.push(ligne);
  }
  return sortie.join('\n').replace(/\n\{\{repere:[^}]+\}\}\n\n/g, '\n').replace(/\n\{\{panneau:[^}]+\}\}[^\n]*\n\n/g, '\n');
}
