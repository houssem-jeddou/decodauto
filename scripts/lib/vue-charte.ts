// Parties générées de la charte éditoriale (docs/10_charte_editoriale.md) : la mention en tête de page, la ligne de
// transparence, la signature et la section « Méthode » de la page « à propos », tirées de src/lib/charte.ts et des
// données (registre des sources et base voyants). Elles sont écrites entre deux marqueurs ; le reste de la charte est écrit à la
// main. Un test vérifie que la charte est à jour. Module sans dépendance à l'exécution.
import { LIGNE_TRANSPARENCE, MENTION_EN_TETE, TEXTES_FORMAT3, sectionMethode, signature, type LigneCitante, type NoticeLue } from '../../src/lib/charte.ts';

/** Chemin de la charte, depuis la racine du dépôt. */
export const FICHIER_CHARTE = 'docs/10_charte_editoriale.md';

type Bloc = 'transparence' | 'methode';
export const MARQUEURS_CHARTE: Readonly<Record<Bloc, readonly [string, string]>> = {
  transparence: ['<!-- vue-charte:transparence:debut (généré par npm run charte:vue : ne pas modifier à la main) -->', '<!-- vue-charte:transparence:fin -->'],
  methode: ['<!-- vue-charte:methode:debut (généré par npm run charte:vue : ne pas modifier à la main) -->', '<!-- vue-charte:methode:fin -->'],
};

/** Exemple de signature (dates fixes : la vue ne change pas d'un jour à l'autre). */
const EXEMPLE_SIGNATURE = signature(new Date('2026-11-02T00:00:00Z'), new Date('2026-11-02T00:00:00Z'));

const cellule = (texte: string): string => texte.replaceAll('|', '\\|');

export function genererVueCharte(registre: readonly NoticeLue[], base: readonly LigneCitante[]): Record<Bloc, string> {
  const transparence = [
    '| Texte | Où | Texte affiché |',
    '|---|---|---|',
    `| Mention en tête | Toutes les pages, avant le H1 | ${cellule(MENTION_EN_TETE)} |`,
    `| Signature (exemple de dates) | Pages éditoriales, juste après l'encadré de décision | ${cellule(EXEMPLE_SIGNATURE)} |`,
    `| Ligne de transparence | Pages éditoriales, sous la signature | ${cellule(LIGNE_TRANSPARENCE.texte)} [${LIGNE_TRANSPARENCE.libelleLien}] |`,
    // Format 3 (demandes de changement n° 49 et n° 51) : une seule ligne sous le H1 tient lieu des trois textes.
    `| Format 3 : signature (exemple de date) | Pages éditoriales au format 3, juste sous le H1, avant toute consigne | ${cellule(`${MENTION_EN_TETE}${TEXTES_FORMAT3.signature}`)} Mis à jour le 02/11/2026. [${TEXTES_FORMAT3.lienSignature}] |`,
    `| Format 3 : signature sans notice | Même place, sur une page dont aucune situation ne cite une notice (loi montagne, contrôle technique) | ${cellule(`${MENTION_EN_TETE}${TEXTES_FORMAT3.signatureTextes}`)} Mis à jour le 02/11/2026. [${TEXTES_FORMAT3.lienSignature}] |`,
    `| Format 3 : pages du socle et page 404 | Juste sous le H1 ; la date sur les pages du socle seulement | ${cellule(`${MENTION_EN_TETE}.`)} Mis à jour le 02/11/2026. |`,
    `| Format 3 : signature de l'accueil | Accueil, juste sous le H1 | ${cellule(`${MENTION_EN_TETE}${TEXTES_FORMAT3.signatureAccueil}`)} [${TEXTES_FORMAT3.lienSignature}] |`,
    `| Format 3 : rappel | Dans « Sur cette page » | ${cellule(TEXTES_FORMAT3.rappel)} [${TEXTES_FORMAT3.lienRappel}] |`,
    `| Format 3 : pied de page | Toutes les pages au format 3 | ${cellule(TEXTES_FORMAT3.pied)} |`,
    `| Format 3 : autre modèle | Sous les consignes de chaque voiture | ${cellule(TEXTES_FORMAT3.modele)} |`,
    `| Format 3 : cas absent de la notice | À la place de la consigne d'une voiture, suivi de celle d'« Une autre voiture » pour la même situation | ${cellule(TEXTES_FORMAT3.casNonDecrit)} |`,
    `| Format 3 : cas décrit avec un autre voyant | À la place de la consigne d'une voiture, suivi du nom de sa ligne qui la donne (« Avec le voyant moteur », par exemple) | ${cellule(TEXTES_FORMAT3.casAvecAutreVoyant)} |`,
  ].join('\n');
  const section = sectionMethode(registre, base);
  const lignes = [`### ${section.titre} (ancre \`#${section.ancre}\`)`, '', section.introduction];
  for (const bloc of section.blocs) {
    lignes.push('', `#### ${bloc.titre}`);
    for (const paragraphe of bloc.paragraphes) lignes.push('', paragraphe);
    if (bloc.liste !== undefined) lignes.push('', ...bloc.liste.map((element) => `- ${element}`));
    if (bloc.definitions !== undefined) {
      lignes.push('', '| Terme | Ce que cela veut dire |', '|---|---|', ...bloc.definitions.map((d) => `| ${cellule(d.terme)} | ${cellule(d.sens)} |`));
    }
  }
  return { transparence, methode: lignes.join('\n') };
}

export function insererVueCharte(document: string, vue: Record<Bloc, string>): string {
  let resultat = document;
  for (const bloc of Object.keys(MARQUEURS_CHARTE) as Bloc[]) {
    const [debut, fin] = MARQUEURS_CHARTE[bloc];
    const i = resultat.indexOf(debut);
    const j = resultat.indexOf(fin);
    if (i < 0 || j < i) throw new Error(`charte : marqueurs du bloc « ${bloc} » absents ou dans le désordre`);
    resultat = `${resultat.slice(0, i + debut.length)}\n${vue[bloc]}\n${resultat.slice(j)}`;
  }
  return resultat;
}
