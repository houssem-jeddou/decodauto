// ---------------------------------------------------------------------------------------------
// FORMAT2-MESURES (lot F1, tâche F1.4) et FORMAT3-MESURES (demande de changement n° 49) : mesure, dans un vrai navigateur
// (Chromium ou Chrome, sans téléchargement : celui du système, CHROME_PATH), des pages aux formats 2 et 3 d'une construction
// (data-format sur html) : construction de démonstration (dist-demo-format2) ou recette des exemples (dist-exemples), où sont
// aussi toutes les pages du site. Jamais sur le site publié.
// Usage : CHROME_PATH=/chemin/vers/chrome node scripts/mesurer-format2.ts --dist dist-demo-format2 [--json sortie.json]
// Chaque page est mesurée à 320 × 640, 375 × 667 et 1366 × 800, police chargée (feuille servie en font-display: block,
// état d'un lecteur qui a la police en cache) et police de secours (/polices/ refusé). Évaluation : scripts/lib/mesures-format2.ts.
// Code de sortie 1 si une mesure échoue. Le serveur est intégré (fichiers de la construction, sans dépendance).
// ---------------------------------------------------------------------------------------------
import { createServer, type Server } from 'node:http';
import { readFile, writeFile } from 'node:fs/promises';
import { extname, join, normalize, relative, resolve } from 'node:path';
import { argv, env, exit } from 'node:process';
import puppeteer, { type Browser } from 'puppeteer-core';
import { listerFichiers } from './lib/charger.ts';
import { ENTETE_MESURES, HAUTEURS, HAUTEURS_BANDEAU, LARGEURS, LARGEURS_BANDEAU, evaluerBandeau, evaluerMesure, ligneMesure, regleMesure, signalerMesure, type MesureBandeau, type MesurePage } from './lib/mesures-format2.ts';

const option = (nom: string): string | undefined => {
  const i = argv.indexOf(nom);
  return i >= 0 ? argv[i + 1] : undefined;
};
const dist = resolve(option('--dist') ?? 'dist-demo-format2');
const sortieJson = option('--json');
const chrome = env['CHROME_PATH'];
if (chrome === undefined || chrome === '') {
  console.error('CHROME_PATH est obligatoire (chemin d’un Chromium ou d’un Chrome du système ; rien n’est téléchargé)');
  exit(2);
}

const TYPES: Record<string, string> = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain', '.json': 'application/json' };

/** Serveur des fichiers de la construction ; `police` : « chargee » (font-display: block) ou « secours » (/polices/ refusé). */
function serveur(police: 'chargee' | 'secours'): Promise<{ serveur: Server; base: string }> {
  const s = createServer((req, res) => {
    void (async () => {
      const chemin = decodeURIComponent((req.url ?? '/').split('?')[0] ?? '/');
      if (police === 'secours' && chemin.startsWith('/polices/')) {
        res.writeHead(404).end();
        return;
      }
      let fichier = normalize(join(dist, chemin));
      if (!fichier.startsWith(dist)) {
        res.writeHead(403).end();
        return;
      }
      if (chemin.endsWith('/')) fichier = join(fichier, 'index.html');
      try {
        let corps: Buffer | string = await readFile(fichier);
        const type = TYPES[extname(fichier)] ?? 'application/octet-stream';
        if (police === 'chargee' && /^text\/(html|css)/.test(type)) corps = corps.toString('utf8').replace(/font-display:\s*optional/g, 'font-display:block');
        res.writeHead(200, { 'content-type': type }).end(corps);
      } catch {
        res.writeHead(404).end();
      }
    })();
  });
  return new Promise((ok) => s.listen(0, '127.0.0.1', () => ok({ serveur: s, base: `http://127.0.0.1:${(s.address() as { port: number }).port}` })));
}

/**
 * Rangées du bandeau (exécuté par le navigateur) : éléments visibles de l'en-tête, groupés par recouvrement vertical. Au format 3,
 * chaque bouton de la barre des thèmes compte (la barre elle-même tiendrait sur une rangée en se repliant).
 */
function rangeesDuBandeau(): number | null {
  const bandeau = document.querySelector('.bandeau-int, .tete > .l');
  if (bandeau === null) return null;
  const boites = [...bandeau.children].flatMap((e) => (e.matches('nav.nav') ? [...e.children] : [e])).map((e) => e.getBoundingClientRect()).filter((r) => r.width > 0 && r.height > 0).sort((a, b) => a.top - b.top);
  let rangees = 0;
  let basRangee = Number.NEGATIVE_INFINITY;
  for (const r of boites) {
    if (r.top >= basRangee - 2) {
      rangees += 1;
      basRangee = r.bottom;
    } else basRangee = Math.max(basRangee, r.bottom);
  }
  return rangees;
}

/** Mesures prises dans la page (exécutées par le navigateur). */
function mesurerDansLaPage(): Omit<MesurePage, 'adresse' | 'largeur' | 'police' | 'format' | 'bandeauRangees'> {
  const format3 = document.documentElement.dataset['format'] === '3';
  const el = (s: string): Element | null => document.querySelector(s);
  const haut = (e: Element | null): number | null => (e === null ? null : Math.round(e.getBoundingClientRect().top + scrollY));
  const bas = (e: Element | null): number | null => (e === null ? null : Math.round(e.getBoundingClientRect().bottom + scrollY));
  const premiere = el('[data-encadre-decision] [data-encadre-ligne]');
  const basDe = (sels: string[]): number | null => {
    if (premiere === null) return null;
    const v = sels.map((s) => premiere.querySelector(s)).filter((e): e is Element => e !== null).map((e) => bas(e) ?? 0);
    return v.length === 0 ? null : Math.max(...v);
  };
  // Blocs qui défilent d'eux-mêmes (tableaux, sommaire) : leur contenu peut dépasser le bord, la page non.
  const defilant = (e: Element): boolean => e.closest('.tableau, .sommaire, .vh, [data-tableau-notices] .t-notices') !== null;
  const W = document.documentElement.clientWidth;
  const debordements = [...document.querySelectorAll('body *')]
    .filter((e) => {
      const r = e.getBoundingClientRect();
      return r.width > 0 && r.right > W + 0.5 && !defilant(e);
    })
    .map((e) => `${e.tagName.toLowerCase()}${typeof e.className === 'string' && e.className !== '' ? `.${e.className.split(' ')[0]}` : ''} (${Math.round(e.getBoundingClientRect().right)})`);
  // Grille des dessins : chaque morceau d'un libellé (mot, ou partie jusqu'à un trait d'union conditionnel, avec son tiret)
  // tient dans la largeur utile de sa tuile ; sinon il déborde, ou overflow-wrap le coupe sans tiret (revue du lot U2).
  const tuilesDebordantes: string[] = [];
  for (const a of document.querySelectorAll('.grille-voyants a, .lampes a')) {
    const libelle = a.querySelector(':scope > span:not(.tuile):not(.cas)');
    const style = getComputedStyle(a);
    const utile = a.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
    if (libelle === null || a.getBoundingClientRect().width === 0) continue;
    const police = getComputedStyle(libelle);
    const essai = document.createElement('span');
    essai.style.cssText = 'position:absolute;visibility:hidden;white-space:nowrap';
    essai.style.fontFamily = police.fontFamily;
    essai.style.fontSize = police.fontSize;
    essai.style.fontWeight = police.fontWeight;
    essai.style.fontStyle = police.fontStyle;
    essai.style.letterSpacing = police.letterSpacing;
    document.body.appendChild(essai);
    const morceaux = (libelle.textContent ?? '').split(/\s+/).filter((m) => m !== '').flatMap((mot) => mot.split('\u00ad').map((p, i, t) => (i < t.length - 1 ? `${p}-` : p)));
    const trop = morceaux.map((m) => {
      essai.textContent = m;
      return { m, l: essai.getBoundingClientRect().width };
    }).filter((x) => x.l > utile + 0.5);
    essai.remove();
    if (trop.length > 0 || a.scrollWidth > a.clientWidth + 0.5) {
      tuilesDebordantes.push(`« ${(libelle.textContent ?? '').replace(/\u00ad/g, '')} » (${trop.map((x) => `${x.m} ${x.l.toFixed(1)}`).join(', ') || `${a.scrollWidth}`} pour ${utile.toFixed(1)})`);
    }
  }
  // Format 3 : le visuel est une illustration ou une photo, à la même place.
  const figure = el(format3 ? 'figure[data-illustration], figure[data-photo]' : 'figure[data-illustration]');
  const arbre = el('[data-element-unique="arbre-de-decision"], ol[data-tutoriel-etapes]');
  // Page de tous les voyants au format 3 : les dessins à toucher ouvrent la page (première rangée : ceux qui ont le haut du premier).
  const dessins = format3 ? [...document.querySelectorAll('[data-outil-index] .lampes a')] : [];
  const rang = dessins.filter((a) => Math.abs(a.getBoundingClientRect().top - (dessins[0]?.getBoundingClientRect().top ?? 0)) < 2).map((a) => bas(a) ?? 0);
  // Page informative : la consigne de la première situation suit la réponse, sauf quand les gestes viennent d'abord (niveau d'huile).
  const gestesDAbord = arbre !== null && premiere !== null && (arbre.compareDocumentPosition(premiere) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0;
  return {
    policeChargee: [...document.fonts].some((f) => f.status === 'loaded'),
    largeurPage: document.documentElement.scrollWidth,
    debordements,
    tuilesDebordantes,
    encadre: el('[data-encadre-decision]') !== null,
    basSignature: format3 ? bas(el('.signature')) : null,
    basReponse: bas(el('[data-reponse-directe]')),
    basConsigne: format3 && !gestesDAbord ? bas(premiere?.querySelector('.fais') ?? null) : null,
    basPremierRang: rang.length === 0 ? null : Math.max(...rang),
    basVerdictUrgence: basDe(['.situation', '.verdict', '.urgence']),
    basPremiereSituation: format3 ? bas(premiere) : basDe(['.situation', '.verdict', '.urgence', '.action']),
    basEncadre: bas(el('[data-encadre-decision]')),
    hautIllustration: haut(figure),
    // Bloc du visuel (demande de changement n° 42) : l'illustration ouvre `data-visuel` quand la page a une photo.
    illustrationApresProvenance: figure !== null && ((figure.parentElement?.matches('[data-visuel]') === true && figure.previousElementSibling === null ? figure.parentElement : figure).previousElementSibling?.matches('[data-provenance]') === true),
    hautPhoto: haut(el('figure[data-photo]')),
    hautArbre: haut(arbre),
    lignesEncadre: document.querySelectorAll('[data-encadre-decision] [data-encadre-ligne]').length,
    hauteurPage: document.documentElement.scrollHeight,
    sommaireAttendu: el('[data-ligne-transparence], [data-signature], .colonne.socle') !== null,
    sommaire: el('[data-sommaire]') !== null,
  };
}

interface PageMesuree {
  adresse: string;
  format: 2 | 3;
}

/** Pages de la construction aux formats 2 et 3, par adresse. */
async function pagesMesurees(): Promise<PageMesuree[]> {
  const pages: PageMesuree[] = [];
  for (const chemin of await listerFichiers(dist, '.html')) {
    const format = /<html\b[^>]*\sdata-format="([23])"/.exec(await readFile(chemin, 'utf8'))?.[1];
    if (format === undefined) continue;
    const rel = relative(dist, chemin).split('\\').join('/');
    const adresse = rel === 'index.html' ? '/' : rel.endsWith('/index.html') ? `/${rel.slice(0, -'index.html'.length)}` : `/${rel}`;
    pages.push({ adresse, format: format === '3' ? 3 : 2 });
  }
  return pages.sort((a, b) => (a.adresse < b.adresse ? -1 : 1));
}

async function mesurer(navigateur: Browser, base: string, { adresse, format }: PageMesuree, largeur: (typeof LARGEURS)[number], police: 'chargee' | 'secours'): Promise<MesurePage> {
  const page = await navigateur.newPage();
  try {
    await page.setViewport({ width: largeur, height: HAUTEURS[largeur], deviceScaleFactor: 1 });
    await page.goto(base + adresse, { waitUntil: 'networkidle0' });
    // Police chargée : une seconde visite, la police étant en cache (état d'un lecteur qui revient).
    if (police === 'chargee') await page.reload({ waitUntil: 'networkidle0' });
    await page.evaluate(() => document.fonts.ready.then(() => undefined));
    const mesure = await page.evaluate(mesurerDansLaPage);
    const bandeauRangees = await page.evaluate(rangeesDuBandeau);
    return { adresse, largeur, police, format, ...mesure, bandeauRangees };
  } finally {
    await page.close();
  }
}

/** Bandeau seul à une largeur de LARGEURS_BANDEAU (demande de changement n° 40). */
async function mesurerBandeau(navigateur: Browser, base: string, { adresse, format }: PageMesuree, largeur: (typeof LARGEURS_BANDEAU)[number], police: 'chargee' | 'secours'): Promise<MesureBandeau> {
  const page = await navigateur.newPage();
  try {
    await page.setViewport({ width: largeur, height: HAUTEURS_BANDEAU[largeur], deviceScaleFactor: 1 });
    await page.goto(base + adresse, { waitUntil: 'networkidle0' });
    if (police === 'chargee') await page.reload({ waitUntil: 'networkidle0' });
    await page.evaluate(() => document.fonts.ready.then(() => undefined));
    return { adresse, largeur, police, format, bandeauRangees: await page.evaluate(rangeesDuBandeau) };
  } finally {
    await page.close();
  }
}

const pages = await pagesMesurees();
const auFormat = (format: 2 | 3): PageMesuree[] => pages.filter((p) => p.format === format);
console.log(`FORMAT2-MESURES, FORMAT3-MESURES : ${auFormat(2).length} page(s) au format 2 et ${auFormat(3).length} au format 3 dans ${relative(process.cwd(), dist) || '.'}`);
// Bandeau aux largeurs de plus : accueil, outil, 404, une page éditoriale au format 2 qui porte le bouton « Trouver mon voyant »
// (la page du voyant de l'huile, sinon la première ; revue du lot U1, M4 : c'était « à propos », puis le voyant moteur, passé
// depuis au format 3), et chaque page au format 3, dont le bandeau est différent.
const COMMUNES: readonly string[] = ['/', '/voyants/', '/404.html'];
const editoriales2 = auFormat(2).filter((p) => !COMMUNES.includes(p.adresse));
const editoriale2 = editoriales2.find((p) => p.adresse === '/voyants/huile/') ?? editoriales2[0];
const pourLeBandeau = pages.filter((p) => p.format === 3 || COMMUNES.includes(p.adresse) || p === editoriale2);
const navigateur = await puppeteer.launch({ executablePath: chrome, headless: true, args: ['--no-sandbox', '--disable-dev-shm-usage', '--font-render-hinting=none'] });
const mesures: MesurePage[] = [];
const bandeaux: MesureBandeau[] = [];
try {
  for (const police of ['chargee', 'secours'] as const) {
    const { serveur: s, base } = await serveur(police);
    try {
      for (const p of pages) for (const largeur of LARGEURS) mesures.push(await mesurer(navigateur, base, p, largeur, police));
      for (const p of pourLeBandeau) for (const largeur of LARGEURS_BANDEAU) bandeaux.push(await mesurerBandeau(navigateur, base, p, largeur, police));
    } finally {
      s.close();
    }
  }
} finally {
  await navigateur.close();
}
const constats = [...mesures.flatMap(evaluerMesure), ...bandeaux.flatMap(evaluerBandeau)];
console.log(ENTETE_MESURES);
for (const m of mesures) console.log(ligneMesure(m));
console.log(`Bandeau (demande n° 40) : ${bandeaux.map((b) => `${b.adresse} ${b.largeur} px ${b.police === 'chargee' ? 'chargée' : 'secours'} : ${b.bandeauRangees ?? '–'}`).join(' ; ')}`);
const signalements = mesures.flatMap((m) => signalerMesure(m).map((t) => `[${regleMesure(m)}] ${t}`));
for (const t of signalements) console.log(`SIGNALÉ ${t}`);
for (const c of constats) console.log(`ERREUR [${c.regle}] ${c.message}`);
console.log(`Mesures : ${pages.length} page(s), ${mesures.length} mesure(s), ${constats.length} erreur(s), ${signalements.length} signalement(s) à reprendre dans le paquet.`);
if (sortieJson !== undefined) await writeFile(sortieJson, `${JSON.stringify({ mesures, bandeaux, constats, signalements }, null, 2)}\n`);
exit(constats.length > 0 ? 1 : 0);
