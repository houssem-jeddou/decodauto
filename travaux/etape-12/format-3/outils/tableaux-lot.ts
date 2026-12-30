// Tableaux du paquet d'un lot du format 3, tirés des données du dépôt et jamais recopiés à la main : situations, consigne de chaque
// voiture face à l'extrait de sa notice, « Une autre voiture », pannes et prix, puis ce qui change dans la base voyants.
// Lot 2 : aussi la page de tous les voyants (une rangée par voyant), les textes d'une page de code, la question où s'affiche une
// situation, et les extraits de notice des situations écrites dans la page.
// Lot 3 : aussi la réponse directe, avant et après, et les données d'une page fluide, pneus ou obligation comparées à l'état d'avant ; la
// situation validée à côté de la situation affichée, pour voir d'un coup d'œil un titre plus étroit ou plus large que ce qui est validé.
// Usage (depuis le dépôt) : node travaux/etape-12/format-3/outils/tableaux-lot.ts [--avant <révision Git>] <fichier de sortie> <titre> <page> [<page>…]
// L'état d'avant est celui de la révision donnée (lot précédent quand il n'est pas encore en ligne), sinon celui de origin/main.
import { execFileSync } from 'node:child_process';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { LIBELLES_FOURCHETTES } from '../../../../src/schemas/cout.ts';
import { GRILLE_URGENCES, GRILLE_VERDICTS } from '../../../../src/schemas/grille.ts';
import { MARQUES_REFERENCE } from '../../../../src/schemas/listes.ts';
import { TEXTES_FORMAT3 } from '../../../../src/lib/charte.ts';
import { generationDeLaNotice, prixDeLaCause, texteDeLaConsigne } from '../../../../src/lib/format3.ts';
import { SANS_VOYANT } from '../../../../src/lib/format3-code.ts';
import { casDesVoyants, rangeeDuVoyant } from '../../../../src/lib/outil-format3.ts';

const yaml = createRequire(`${process.cwd()}/package.json`)('yaml') as { parse(texte: string): any };
const arguments_ = process.argv.slice(2);
const REVISION = arguments_[0] === '--avant' ? arguments_.splice(0, 2)[1]! : 'origin/main';
const [sortie, titre, ...pages] = arguments_;
if (!sortie || !titre || pages.length === 0) throw new Error('Usage : tableaux-lot.ts [--avant <révision>] <sortie> <titre> <page> [<page>…]');

const lire = (chemin: string): string => readFileSync(chemin, 'utf8');
const avant = (chemin: string): string => execFileSync('git', ['show', `${REVISION}:${chemin}`], { encoding: 'utf8', maxBuffer: 1e8 });
/** Une page nouvelle n'a pas d'état d'avant. */
const avantOuRien = (chemin: string): string | undefined => { try { return execFileSync('git', ['show', `${REVISION}:${chemin}`], { encoding: 'utf8', maxBuffer: 1e8, stdio: ['ignore', 'pipe', 'ignore'] }); } catch { return undefined; } };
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

// Page de tous les voyants : ses rangées sont calculées par le modèle du site, à partir des pages au format 3.
const fiches = [...chemins].map(([id, chemin]) => ({ id, ...fiche(lire(chemin)) }));
const voyantsParId = new Map<string, any>(base.map((v) => [v.id, v]));
const donneesListe = {
  voyants: voyantsParId,
  plan: new Map<string, any>(plan.map((x) => [x.id, x])),
  libelles: new Map<string, string>(fiches.map((x: any) => [x.id, x.libelle_court ?? x.h1])),
  casDesVoyants: casDesVoyants(fiches as any, voyantsParId),
};
/**
 * Niveau et action d'une ligne, comparés à l'état d'avant : la colonne « inchangé » est vérifiée, jamais supposée. Une ligne de la base se
 * compare à la base d'avant ; une situation écrite dans la page, aux situations de la page d'avant.
 */
const CHANGE = '**[changé : voir la fin de ce document]**';
const lignesAvant = (l: any, a: any): any[] => (l.voyant !== undefined ? baseAvant.filter((v) => v.id === l.voyant) : (a?.situations ?? []).filter((s: any) => s.voyant === undefined));
const niveauVerifie = (l: any, a: any): string => (lignesAvant(l, a).some((x) => x.verdict === l.verdict && x.urgence === l.urgence) ? niveau(l) : `${niveau(l)} ${CHANGE}`);
const actionVerifiee = (l: any, a: any): string => (lignesAvant(l, a).some((x) => x.action === l.action) ? l.action : `${l.action} ${CHANGE}`);
/** Titre de la partie du texte où `{{cas:n}}` affiche la situation de la ligne n de l'encadré. */
const questionDuCas = (texte: string, n: number): string => {
  const avantLeRepere = texte.split(`{{cas:${n}}}`);
  return avantLeRepere.length < 2 ? '' : [...avantLeRepere[0]!.matchAll(/^#{2,3} (.+)$/gm)].at(-1)?.[1] ?? '';
};
const place = (c: any, texte: string): string => {
  if (c.place === 'question') return `dans « ${questionDuCas(texte, c.ligne)} »`;
  return c.place === 'haut' ? 'en haut de la page' : `jauge, ${String(c.place).replace('jauge-', '')}`;
};

const out: string[] = [
  `# ${titre}`,
  '',
  '**Jamais validé** tant que le paquet du lot ne porte pas la réponse de Houssem. Tableaux tirés des données du dépôt par',
  '`travaux/etape-12/format-3/outils/tableaux-lot.ts` : ne pas les corriger ici, corriger la page ou la base, puis relancer l\'outil.',
  '',
  'Lecture : dans les tableaux de situations, les colonnes « Niveau » et « Action validée » sont comparées par l\'outil à l\'état d\'avant ; une',
  'case qui change porte la mention « changé ». Les deux dernières colonnes disent ce que la page affichera. Dans le tableau des voitures, le',
  'texte affiché est face à l\'extrait de la notice.',
];

pages.forEach((id, rang) => {
  const chemin = chemins.get(id) ?? (() => { throw new Error(`page inconnue : ${id}`); })();
  const texte = lire(chemin);
  const p = fiche(texte);
  const texteAvant = avantOuRien(chemin);
  const a = texteAvant === undefined ? undefined : fiche(texteAvant);
  const lignes: any[] = p.situations.map((s: any) => (s.voyant !== undefined ? { ...voyant(s.voyant), voyant: s.voyant } : s));
  const adresse = plan.find((x) => x.id === id)?.adresse ?? '';
  const f = p.format3;
  out.push('', `## ${rang + 1}. ${p.h1}`, '', `Adresse : \`${adresse}\` · fichier : \`${chemin}\``, '');
  out.push(`**Description pour Google** : « ${p.description} »${a === undefined ? ' (page nouvelle)' : p.description === a.description ? ' (inchangée)' : ` (avant : « ${a.description} »)`}`);
  if (a !== undefined) for (const [cle, nom] of [['title', 'Title'], ['h1', 'H1']] as const) if (p[cle] !== a[cle]) out.push('', `**${nom} changé** : « ${a[cle]} » → « ${p[cle]} »`);
  if (p.reponse_directe !== undefined) out.push('', `**Réponse directe, sous le titre** : « ${p.reponse_directe} »${a === undefined ? '' : p.reponse_directe === a.reponse_directe ? ' (inchangée)' : ` (avant : « ${a.reponse_directe ?? '–'} »)`}`);
  // Lot 3 : fiche d'une page fluide, pneus ou obligation. Ce qui bouge est montré ; le reste est dit inchangé, après comparaison.
  const DONNEES = { texte_reference: 'texte de référence', periode: 'période', zones: 'zones', defaillances: 'défaillances au contrôle technique', contre_visite: 'contre-visite', normes: 'normes', quand_changer: 'échéance de remplacement', comment_verifier: 'vérification du niveau' } as const;
  const presentes = Object.entries(DONNEES).filter(([k]) => p[k] !== undefined || a?.[k] !== undefined);
  if (a !== undefined && presentes.length > 0) {
    const bougees = presentes.filter(([k]) => JSON.stringify(p[k]) !== JSON.stringify(a[k]));
    out.push('', `**Données de la page, comparées à l'état d'avant** : ${presentes.filter(([k]) => !bougees.some(([b]) => b === k)).map(([, nom]) => nom).join(', ') || 'aucune'} : inchangé.${bougees.map(([k, nom]) => ` **${nom}, changé** : « ${JSON.stringify(a[k])} » → « ${JSON.stringify(p[k])} ».`).join('')}`);
  }
  if (f.en_clair !== undefined) out.push('', `**Sous le titre** : « ${f.en_clair} »`);
  if (f.liste !== undefined) {
    out.push('', `**Sous le titre** : « ${f.liste.aide} »`);
    for (const g of f.liste.groupes) {
      out.push('', `**${g.titre}**`, '');
      out.push(tableau(
        ['Voyant affiché', 'Ce qu\'il veut dire', 'Niveau validé', 'Action validée, dans la base', 'Consigne affichée en grand', 'Suite affichée'],
        g.voyants.map((l: any) => {
          const x = rangeeDuVoyant(l, id, donneesListe as any);
          const ligne = { ...(x.voyant as any), voyant: (x.voyant as any).id };
          return rangee(x.titre, x.sens, niveauVerifie(ligne, a), actionVerifiee(ligne, a), x.consigne, `${x.suite}${x.lien === undefined ? '' : ` [${x.lien.libelle}]`}`);
        }),
      ));
    }
  }
  if (f.cas.length > 0) out.push('', '**Les situations**', '');
  if (f.cas.length > 0) out.push(tableau(
    ['Où', 'Situation affichée', 'Situation validée, dans les données', 'Niveau validé', 'Action validée, dans les données', 'Consigne affichée en grand', 'Suite affichée'],
    f.cas.map((c: any) => rangee(
      place(c, texte),
      c.titre,
      c.ligne ? (lignes[c.ligne - 1].voyant !== undefined ? lignes[c.ligne - 1].nom : lignes[c.ligne - 1].situation) : '–',
      c.ligne ? niveauVerifie(lignes[c.ligne - 1], a) : '–',
      c.ligne ? actionVerifiee(lignes[c.ligne - 1], a) : '–',
      c.consigne,
      `${c.suite ?? ''}${c.lien ? ` [${c.lien.libelle}]` : ''}`,
    )),
  ));
  if (f.en_clair !== undefined) out.push('', `Puis, sur les trois pages de codes : « ${SANS_VOYANT.titre} » · « ${SANS_VOYANT.consigne} » · « ${SANS_VOYANT.suite} »`);
  const ecrites = lignes.filter((l) => l.voyant === undefined);
  if (ecrites.length > 0) {
    const dejaValidees = new Set<string>((a?.situations ?? []).flatMap((s: any) => (s.citations ?? []).map((c: any) => `${c.source}|${c.emplacement}|${c.extrait}|${c.verdict}|${c.urgence}`)));
    const estNouvelle = (c: any): boolean => !dejaValidees.has(`${c.source}|${c.emplacement}|${c.extrait}|${c.verdict}|${c.urgence}`);
    const combien = ecrites.flatMap((l) => l.citations).filter(estNouvelle).length;
    out.push('', `**Ce que disent les notices pour les situations sans voyant de la base** (${combien === 0 ? 'citations déjà validées, aucune changée' : `${combien} citation(s) nouvelle(s) ou changée(s), signalée(s)`})`, '');
    out.push(tableau(['Situation, dans les données', 'Notice', 'Où', 'Extrait, mot pour mot', 'Niveau tiré de cet extrait'], ecrites.flatMap((l) => l.citations.map((c: any, k: number) => rangee(k === 0 ? l.situation : '', nomDeNotice(c.source), c.emplacement, `« ${c.extrait} »${estNouvelle(c) ? ' **[nouvelle]**' : ''}`, niveau(c))))));
  }
  if ((p.precisions_par_marque ?? []).length > 0) {
    out.push('', '**Les cas décrits par une marque**', '');
    out.push(tableau(['Voiture', 'Ce que la page en dit', 'Avant', 'Document'], p.precisions_par_marque.map((m: any) => rangee(m.marque, m.precision, (a?.precisions_par_marque ?? []).filter((x: any) => x.sources.some((s: string) => m.sources.includes(s))).map((x: any) => `${x.marque} : ${x.precision}`).join(' // ') || '–', m.sources.map((s: string) => source(s).titre).join(' ; ')))));
  }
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
