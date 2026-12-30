// Empreintes à valider d'un lot : tout ce dont l'empreinte enregistrée ne correspond plus au contenu (lignes de la base voyants,
// pages, montants et prises en charge, charte, pages de test figées).
//   node travaux/etape-12/format-3/outils/empreintes-lot.ts <paquet.md>
//     écrit le tableau des empreintes dans le paquet, entre ses deux repères : c'est ce que Houssem valide.
//   node travaux/etape-12/format-3/outils/empreintes-lot.ts <paquet.md> --valide-par-houssem AAAA-MM-JJ
//     après la réponse de Houssem seulement : copie dans chaque fichier l'empreinte lue dans le paquet, jamais recalculée. Si un contenu
//     a bougé entre-temps, son empreinte ne correspond plus et le contrôle R4 le dit : c'est voulu.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { empreinteCharte, empreintePage, empreinteTexteDeCout, empreinteVoyant } from '../../../../src/lib/empreinte.ts';
import { DOSSIER_PICTOGRAMMES } from '../../../../src/lib/controle.ts';
import { BASE_EMPREINTE, REGISTRE_EMPREINTE, textesAffiches } from '../../../../src/lib/charte.ts';
import { lireFrontmatter } from '../../../../scripts/lib/charger.ts';
import { plageValidee, resoudreCout } from '../../../../src/lib/cout.ts';

const [paquet, option, jour] = process.argv.slice(2);
if (!paquet) throw new Error('Usage : empreintes-lot.ts <paquet.md> [--valide-par-houssem AAAA-MM-JJ]');
const DEBUT = '<!-- empreintes : début (empreintes-lot.ts) -->';
const FIN = '<!-- empreintes : fin -->';
const lire = (chemin: string): string => readFileSync(chemin, 'utf8');
const VOYANTS = 'data/voyants.json';
const COUTS = 'data/couts.json';
const CHARTE = 'data/charte-validation.json';

const base: any[] = JSON.parse(lire(VOYANTS));
const couts: any = JSON.parse(lire(COUTS));
const pieces = new Map<string, any>(couts.pieces.map((p: any) => [p.id, p]));
const lignes = new Map<string, any>(base.map((v) => [v.id, v]));

/** Une entrée du tableau : ce qui est validé, où l'empreinte s'enregistre, et l'empreinte du contenu présent. */
type Entree = { quoi: string; fichier: string; cle: string; ancienne: string | undefined; nouvelle: string };
const entrees: Entree[] = [];
for (const v of base) {
  const dessin = lire(join(DOSSIER_PICTOGRAMMES, `${v.pictogramme}.svg`));
  entrees.push({ quoi: `Base voyants : ${v.nom}`, fichier: VOYANTS, cle: v.id, ancienne: v.validation, nouvelle: empreinteVoyant(v, dessin) });
}
const dossiers = ['src/content', 'tests/pages-format2'];
const pages = dossiers.flatMap((d) => readdirSync(d, { withFileTypes: true, recursive: true }).filter((e) => e.isFile() && e.name.endsWith('.md')).map((e) => join(e.parentPath, e.name))).sort();
for (const fichier of pages) {
  const p: any = lireFrontmatter(lire(fichier));
  if (p.situations === undefined) continue;
  const resolu = resoudreCout({ outil: p.outil === true, causes: p.causes, cout: p.cout_probable }, { pieces, montants: new Map(), prises_en_charge: new Map() }, false);
  const quoi = fichier.startsWith('tests/') ? `Page de test figée (format 2) : ${p.libelle_court}` : `Page : ${p.libelle_court}`;
  entrees.push({ quoi, fichier, cle: p.id, ancienne: p.validation, nouvelle: empreintePage(p, lignes, plageValidee(resolu)) });
}
for (const m of [...couts.montants, ...couts.prises_en_charge]) {
  entrees.push({ quoi: `Montant ou prise en charge : ${m.id}`, fichier: COUTS, cle: m.id, ancienne: m.validation, nouvelle: empreinteTexteDeCout(m) });
}
entrees.push({ quoi: 'Charte éditoriale : textes affichés', fichier: CHARTE, cle: 'charte', ancienne: JSON.parse(lire(CHARTE)).validation, nouvelle: empreinteCharte(textesAffiches(REGISTRE_EMPREINTE, BASE_EMPREINTE)) });

const texte = lire(paquet);
const [avant, reste] = texte.split(DEBUT);
const apres = reste?.split(FIN)[1];
if (avant === undefined || reste === undefined || apres === undefined) throw new Error(`repères absents de ${paquet} : ${DEBUT} … ${FIN}`);

if (option === undefined) {
  const aValider = entrees.filter((e) => e.ancienne !== e.nouvelle);
  const tableau = ['| Élément | Fichier | Empreinte |', '|---|---|---|', ...aValider.map((e) => `| ${e.quoi} (\`${e.cle}\`) | \`${e.fichier}\` | \`${e.nouvelle}\` |`)].join('\n');
  writeFileSync(paquet, `${avant}${DEBUT}\n${tableau}\n${FIN}${apres}`);
  console.log(`${aValider.length} empreinte(s) à valider écrite(s) dans ${paquet} ; ${entrees.length - aValider.length} élément(s) inchangé(s).`);
} else {
  if (option !== '--valide-par-houssem' || !/^\d{4}-\d{2}-\d{2}$/.test(jour ?? '')) throw new Error('attendu : --valide-par-houssem AAAA-MM-JJ');
  let copiees = 0;
  for (const [, cle, fichier, empreinte] of reste.split(FIN)[0]!.matchAll(/\(`([^`]+)`\) \| `([^`]+)` \| `([0-9a-f]{64})` \|/g)) {
    const entree = entrees.find((e) => e.fichier === fichier && e.cle === cle);
    if (entree === undefined) throw new Error(`élément du paquet introuvable : ${cle} dans ${fichier}`);
    let contenu = lire(fichier!);
    if (fichier === CHARTE) {
      contenu = contenu.replace(/("validation": ")[0-9a-f]{64}/, `$1${empreinte}`).replace(/("valide_le": ")[\d-]+/, `$1${jour}`);
    } else if (fichier!.endsWith('.json')) {
      // Dans l'objet de cette clé seulement : la mise en forme du fichier ne bouge pas.
      const debut = contenu.search(new RegExp(`^( +)"id": "${cle}"`, 'm'));
      const retrait = /^ +/.exec(contenu.slice(debut))![0];
      const fin = contenu.indexOf(`\n${retrait.slice(2)}}`, debut);
      const objet = contenu.slice(debut, fin);
      const neuf = /"validation": "[0-9a-f]{64}"/.test(objet) ? objet.replace(/"validation": "[0-9a-f]{64}"/, `"validation": "${empreinte}"`) : `${objet},\n${retrait}"validation": "${empreinte}"`;
      contenu = contenu.slice(0, debut) + neuf + contenu.slice(fin);
    } else {
      if (!/^validation: \S*$/m.test(contenu)) throw new Error(`champ « validation » absent de ${fichier}`);
      contenu = contenu.replace(/^validation: \S*$/m, `validation: ${empreinte}`);
    }
    writeFileSync(fichier!, contenu);
    copiees += 1;
  }
  console.log(`${copiees} empreinte(s) copiée(s) depuis ${paquet}, validation du ${jour}.`);
}
