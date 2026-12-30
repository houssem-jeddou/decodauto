// Tableaux du paquet d'un lot du format 3, tirés des données du dépôt et jamais recopiés à la main : situations, consigne de chaque
// voiture face à l'extrait de sa notice, « Une autre voiture », pannes et prix, puis ce qui change dans la base voyants.
// Usage (depuis le dépôt) : node travaux/etape-12/format-3/outils/tableaux-lot.ts <fichier de sortie> <titre> <page> [<page>…]
// L'état d'avant est celui de origin/main.
import { execFileSync } from 'node:child_process';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { LIBELLES_FOURCHETTES } from '../../../../src/schemas/cout.ts';
import { GRILLE_URGENCES, GRILLE_VERDICTS } from '../../../../src/schemas/grille.ts';
import { MARQUES_REFERENCE } from '../../../../src/schemas/listes.ts';
import { TEXTES_FORMAT3 } from '../../../../src/lib/charte.ts';
import { generationDeLaNotice, prixDeLaCause, texteDeLaConsigne } from '../../../../src/lib/format3.ts';

const yaml = createRequire(`${process.cwd()}/package.json`)('yaml') as { parse(texte: string): any };
const [sortie, titre, ...pages] = process.argv.slice(2);
if (!sortie || !titre || pages.length === 0) throw new Error('Usage : tableaux-lot.ts <sortie> <titre> <page> [<page>…]');

const lire = (chemin: string): string => readFileSync(chemin, 'utf8');
const avant = (chemin: string): string => execFileSync('git', ['show', `origin/main:${chemin}`], { encoding: 'utf8', maxBuffer: 1e8 });
const fiche = (texte: string): any => yaml.parse(texte.split('\n---')[0]!.replace(/^---\n/, ''));
const plan: any[] = JSON.parse(lire('data/plan-du-site.json'));
const base: any[] = JSON.parse(lire('data/voyants.json'));
const baseAvant: any[] = JSON.parse(avant('data/voyants.json'));
const sources: any[] = JSON.parse(lire('data/sources.json'));
const couts: any = JSON.parse(lire('data/couts.json'));
const pieces = new Map<string, any>(couts.pieces.map((x: any) => [x.id, x.fourchette ? { ...x, fourchette: { ...x.fourchette, releve_le: new Date(x.fourchette.releve_le) } } : x]));
const source = (id: string): any => sources.find((s) => s.id === id) ?? { titre: id };
const voyant = (id: string): any => base.find((v) => v.id === id);
const minuscule = (s: string): string => s.charAt(0).toLowerCase() + s.slice(1);
const niveau = (x: { verdict: string; urgence: string }): string =>
  `${(GRILLE_VERDICTS as any)[x.verdict].libelle} · ${minuscule((GRILLE_URGENCES as any)[x.urgence].libelle)}`;
const cellule = (s: unknown): string => String(s ?? '').replace(/\|/g, '\\|').replace(/\s*\n\s*/g, ' ').trim();
const rangee = (...c: unknown[]): string => `| ${c.map(cellule).join(' | ')} |`;
const tableau = (entetes: string[], rangees: string[]): string => [rangee(...entetes), `|${entetes.map(() => '---').join('|')}|`, ...rangees].join('\n');
const nomDeNotice = (id: string): string => {
  const s = source(id);
  const marque = MARQUES_REFERENCE.find((m) => m.id === s.marque)?.nom ?? s.marque;
  return s.marque && s.modele ? `${marque} ${s.modele}` : s.titre;
};

const chemins = new Map<string, string>();
for (const type of readdirSync('src/content', { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name)) {
  for (const f of readdirSync(`src/content/${type}`)) if (f.endsWith('.md')) chemins.set(f.slice(0, -3), `src/content/${type}/${f}`);
}

const out: string[] = [
  `# ${titre}`,
  '',
  '**Jamais validé** tant que le paquet du lot ne porte pas la réponse de Houssem. Tableaux tirés des données du dépôt par',
  '`travaux/etape-12/format-3/outils/tableaux-lot.ts` : ne pas les corriger ici, corriger la page ou la base, puis relancer l\'outil.',
  '',
  'Lecture : la première ligne de chaque tableau de situations dit le niveau et l\'action déjà validés, qui ne changent pas ; les deux',
  'dernières colonnes disent ce que la page affichera. Dans le tableau des voitures, le texte affiché est face à l\'extrait de la notice.',
];

pages.forEach((id, rang) => {
  const chemin = chemins.get(id) ?? (() => { throw new Error(`page inconnue : ${id}`); })();
  const p = fiche(lire(chemin));
  const a = fiche(avant(chemin));
  const lignes: any[] = p.situations.map((s: any) => (s.voyant !== undefined ? { ...voyant(s.voyant), voyant: s.voyant } : s));
  const adresse = plan.find((x) => x.id === id)?.adresse ?? '';
  const f = p.format3;
  out.push('', `## ${rang + 1}. ${p.h1}`, '', `Adresse : \`${adresse}\` · fichier : \`${chemin}\``, '');
  out.push(`**Description pour Google** : « ${p.description} »${p.description === a.description ? ' (inchangée)' : ` (avant : « ${a.description} »)`}`);
  for (const [cle, nom] of [['title', 'Title'], ['h1', 'H1']] as const) if (p[cle] !== a[cle]) out.push('', `**${nom} changé** : « ${a[cle]} » → « ${p[cle]} »`);
  out.push('', '**Les situations**', '');
  out.push(tableau(
    ['Situation affichée', 'Niveau (inchangé)', 'Action validée, dans les données (inchangée)', 'Consigne affichée en grand', 'Suite affichée'],
    f.cas.map((c: any) => rangee(
      c.titre,
      c.ligne ? niveau(lignes[c.ligne - 1]) : '–',
      c.ligne ? lignes[c.ligne - 1].action : '–',
      c.consigne,
      `${c.suite ?? ''}${c.lien ? ` [${c.lien.libelle}]` : ''}`,
    )),
  ));
  if (f.voitures !== undefined) {
    const generations = f.voitures.liste.map((x: any) => `${x.marque} ${x.modele} (${generationDeLaNotice(source(x.notice))})`).join(', ');
    out.push('', `**La consigne de chaque voiture** (« ${f.voitures.titre} »). Introduction : « ${f.voitures.introduction} » Notices lues : ${generations}.`, '');
    out.push(tableau(
      ['Voiture', 'État', 'Ce que la page affiche', 'Extrait de la notice, mot pour mot', 'Où', 'Niveau tiré de cet extrait'],
      f.voitures.liste.flatMap((x: any) => x.consignes.map((k: any) => {
        const citations = lignes[k.ligne - 1].citations.filter((c: any) => c.source === x.notice);
        return rangee(
          `${x.marque} ${x.modele}`,
          k.libelle,
          k.texte ?? (k.voir !== undefined ? `*${texteDeLaConsigne(k, x.consignes, f.voitures.autre)}*` : `*${TEXTES_FORMAT3.casNonDecrit}* (puis la consigne d'« Une autre voiture »)`),
          citations.map((c: any) => `« ${c.extrait} »`).join(' // ') || '–',
          citations.map((c: any) => c.emplacement).join(' // ') || '–',
          citations.map((c: any) => niveau(c)).join(' // ') || '–',
        );
      })),
    ));
    out.push('', `**« Une autre voiture »** : « ${f.voitures.autre.introduction} »`, '');
    out.push(tableau(['État', 'Niveau (inchangé)', 'Ce que la page affiche'], f.voitures.autre.consignes.map((k: any) => rangee(k.libelle, niveau(lignes[k.ligne - 1]), k.texte))));
    out.push('', `Phrase de fin : « ${f.voitures.autre.fin} »`);
  }
  if ((p.causes ?? []).length > 0) {
    out.push('', '**Les pannes et leur prix**', '');
    out.push(tableau(
      ['Panne', 'Prix affiché', 'Ce que la page en dit', 'Prix relevé chez'],
      p.causes.map((c: any) => {
        const relevees = c.pieces.map((i: string) => pieces.get(i)).filter((x: any) => x?.fourchette?.pages?.includes(id));
        const chez = [...new Set(relevees.flatMap((x: any) => x.fourchette.sources.map((s: string) => source(s).editeur)))].join(', ');
        const prix = prixDeLaCause(c, pieces, id);
        return rangee(c.cause, prix, c.explication, Object.values(LIBELLES_FOURCHETTES).includes(prix as any) ? chez : '–');
      }),
    ));
    out.push('', `Sous le tableau : « ${f.note_prix ?? '–'} »`);
  }
});

// Base voyants : seulement ce qui change, ligne par ligne.
const nouvelles: string[] = [];
const changees: string[] = [];
const ecarts: string[] = [];
const autres: string[] = [];
const cle = (c: any): string => `${c.source}|${c.emplacement}|${c.extrait}`;
for (const v of base) {
  const w = baseAvant.find((x) => x.id === v.id);
  if (w === undefined) { autres.push(`- Ligne nouvelle : ${v.nom} (\`${v.id}\`)`); continue; }
  for (const c of v.citations) {
    const meme = w.citations.find((d: any) => cle(d) === cle(c));
    if (meme !== undefined) {
      if (meme.verdict !== c.verdict || meme.urgence !== c.urgence) autres.push(`- ${v.nom} : niveau tiré de la notice ${nomDeNotice(c.source)}, ${niveau(meme)} → ${niveau(c)}`);
      continue;
    }
    const ancienne = w.citations.find((d: any) => d.source === c.source && !v.citations.some((e: any) => cle(e) === cle(d)));
    (ancienne ? changees : nouvelles).push(rangee(v.nom, nomDeNotice(c.source), c.emplacement, `« ${c.extrait} »`, niveau(c)));
  }
  for (const champ of ['verdict', 'urgence', 'action', 'situation', 'couleur', 'nom'] as const) if (v[champ] !== w[champ]) autres.push(`- ${v.nom}, ${champ} : « ${w[champ]} » → « ${v[champ]} »`);
  for (const d of w.citations) if (!v.citations.some((c: any) => c.source === d.source)) autres.push(`- ${v.nom} : citation retirée (${nomDeNotice(d.source)})`);
  if ((v.ecart_court ?? '') !== (w.ecart_court ?? '')) ecarts.push(rangee(v.nom, w.ecart_court ?? '–', v.ecart_court ?? '–'));
}
const total = `${pages.length + 1}`;
out.push('', `## ${total}. Ce qui change dans la base des voyants`, '');
out.push(autres.length === 0
  ? 'Aucun verdict, aucune urgence, aucune action, aucune situation, aucune couleur et aucun nom ne change ; aucune citation n\'est retirée.'
  : autres.join('\n'));
out.push('', `**Citations ajoutées (${nouvelles.length})**`, '', tableau(['Voyant', 'Notice', 'Où', 'Extrait, mot pour mot', 'Niveau tiré de cet extrait'], nouvelles));
if (changees.length > 0) out.push('', `**Citations reprises autrement (${changees.length})** : même notice, passage raccourci ou complété`, '', tableau(['Voyant', 'Notice', 'Où', 'Extrait, mot pour mot', 'Niveau tiré de cet extrait'], changees));
out.push('', `**Ligne « Votre marque » de l'encadré (${ecarts.length})**, reprise par toutes les pages qui citent le voyant`, '', tableau(['Voyant', 'Aujourd\'hui', 'Après'], ecarts), '');
writeFileSync(sortie, out.join('\n'));
console.log(`${sortie} : ${pages.length} page(s), ${nouvelles.length} citation(s) ajoutée(s), ${changees.length} reprise(s), ${ecarts.length} ligne(s) d'écart, ${autres.length} autre(s) changement(s)`);
