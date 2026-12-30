// Captures et mesures d'un lot de pages au format 3, sur le site construit servi en local (demande de changement n° 51).
//   NODE_PATH=$(npm root -g) node travaux/etape-12/format-3/outils/capturer-lot.cjs <adresse du serveur> <dossier> <mesures.json> <chemin de page>…
// Pour chaque page, à 375 × 667 (téléphone) et 1366 × 800 (ordinateur) : premier écran et page entière, police chargée ; premier
// écran, police de secours (polices bloquées) ; la partie « votre voiture », chaque voiture choisie. Les mesures (hauteurs en pixels
// de la page) vont dans <mesures.json> : c'est de là que viennent les tableaux du paquet, jamais recopiés à la main.
// « - » à la place du dossier : mesures seules, sans aucune image (pages au format 2 comprises).
const { chromium } = require('playwright');
const { mkdirSync, writeFileSync } = require('node:fs');

const [base, dossier, sortie, ...chemins] = process.argv.slice(2);
const IMAGES = dossier !== '-';
const ECRANS = [
  { nom: 'telephone', largeur: 375, hauteur: 667, densite: 2, mobile: true },
  { nom: 'ordinateur', largeur: 1366, hauteur: 800, densite: 1, mobile: false },
];
const nomDe = (chemin) => chemin.replace(/^\/|\/$/g, '').replace(/\//g, '-') || 'accueil';

/** Ce qui se mesure dans la page : bas de la première situation, haut du visuel, longueur, mots visibles sans rien déplier. */
const mesurer = () => {
  const boite = (s) => document.querySelector(s)?.getBoundingClientRect();
  const bas = (s) => { const b = boite(s); return b ? Math.round(b.bottom + scrollY) : null; };
  const haut = (s) => { const b = boite(s); return b ? Math.round(b.top + scrollY) : null; };
  return {
    premiereSituation: bas('[data-encadre-decision] [data-encadre-ligne]') ?? bas('[data-encadre-ligne]'),
    voitures: haut('[data-voitures]'),
    visuel: haut('[data-illustration], figure[data-photo]'),
    longueur: document.documentElement.scrollHeight,
    mots: (document.querySelector('main')?.innerText.match(/[\p{L}\p{N}][\p{L}\p{N}'’.,-]*/gu) ?? []).length,
    deborde: document.documentElement.scrollWidth - innerWidth,
  };
};

(async () => {
  if (IMAGES) mkdirSync(dossier, { recursive: true });
  const navigateur = await chromium.launch();
  const mesures = {};
  const ouvrir = async (chemin, ecran, secours) => {
    const contexte = await navigateur.newContext({ viewport: { width: ecran.largeur, height: ecran.hauteur }, deviceScaleFactor: ecran.densite, isMobile: ecran.mobile, hasTouch: ecran.mobile, reducedMotion: 'reduce', locale: 'fr-FR' });
    const page = await contexte.newPage();
    if (secours) await page.route('**/*.woff2', (requete) => requete.abort());
    await page.goto(base + chemin, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    return page;
  };
  const image = (page, nom, options = {}) => (IMAGES ? page.screenshot({ path: `${dossier}/${nom}.jpg`, type: 'jpeg', quality: 78, ...options }) : undefined);
  const travaux = chemins.flatMap((chemin) =>
    ECRANS.flatMap((ecran) => [
      async () => {
        const nom = `${nomDe(chemin)}-${ecran.nom}`;
        const page = await ouvrir(chemin, ecran, false);
        (mesures[chemin] ??= {})[ecran.nom] = await page.evaluate(mesurer);
        await image(page, nom);
        if (IMAGES) {
          await page.evaluate(async () => { for (const i of document.images) i.loading = 'eager'; await Promise.all([...document.images].map((i) => i.decode().catch(() => undefined))); });
          await image(page, `${nom}-entiere`, { fullPage: true, scale: 'css' });
          const voitures = await page.locator('[data-voitures] input[type="radio"]').evaluateAll((l) => l.map((e) => e.id.replace(/^da-m-/, '')));
          for (const voiture of voitures) {
            await page.evaluate((id) => { document.getElementById(id).checked = true; }, `da-m-${voiture}`);
            await page.locator('[data-voitures]').screenshot({ path: `${dossier}/${nom}-voiture-${voiture}.jpg`, type: 'jpeg', quality: 78, scale: 'css' });
          }
        }
        await page.context().close();
      },
      async () => {
        const page = await ouvrir(chemin, ecran, true);
        (mesures[chemin] ??= {})[`${ecran.nom}-secours`] = await page.evaluate(mesurer);
        await image(page, `${nomDe(chemin)}-${ecran.nom}-secours`);
        await page.context().close();
      },
    ]),
  );
  // Quatre à la fois : la machine de travail a quatre cœurs.
  let rang = 0;
  await Promise.all([0, 1, 2, 3].map(async () => { while (rang < travaux.length) await travaux[rang++](); }));
  await navigateur.close();
  writeFileSync(sortie, `${JSON.stringify(Object.fromEntries(chemins.map((c) => [c, mesures[c]])), null, 2)}\n`);
  for (const chemin of chemins) {
    const { telephone: t, 'telephone-secours': s, ordinateur: o } = mesures[chemin];
    console.log(`${chemin.padEnd(30)} 1re situation ${t.premiereSituation} px (secours ${s.premiereSituation}) · visuel ${t.visuel} px · ${(t.longueur / 667).toFixed(1)} écrans · ${t.mots} mots · débordement ${Math.max(t.deborde, s.deborde, o.deborde)}`);
  }
})().catch((erreur) => { console.error(erreur); process.exit(1); });
