// Format 3 (demande de changement n° 49) : captures des trois pages de l'essai, sur le site construit servi en local.
//   node travaux/etape-12/format-3/outils/capturer.cjs <adresse du serveur> <dossier>
// Pour chaque page : premier écran et page entière, à 375 × 667 (téléphone) et 1366 × 800 (ordinateur), police chargée ; premier
// écran avec la police de secours (polices bloquées). Voyant moteur : une voiture choisie, « Une autre voiture », les extraits des
// notices dépliés. Menu ouvert, au téléphone et sur ordinateur. Les images différées sont chargées avant la capture d'une page entière.
const { chromium } = require('playwright');
const { mkdirSync } = require('node:fs');

const [base, dossier] = process.argv.slice(2);
const PAGES = [
  ['accueil', '/'],
  ['voyant-moteur', '/voyants/moteur/'],
  ['niveau-huile', '/huile-moteur/verifier-niveau/'],
];
const ECRANS = [
  { nom: 'telephone', largeur: 375, hauteur: 667, densite: 2, mobile: true },
  { nom: 'ordinateur', largeur: 1366, hauteur: 800, densite: 1, mobile: false },
];

async function ouvrir(navigateur, chemin, ecran, secours = false) {
  const contexte = await navigateur.newContext({
    viewport: { width: ecran.largeur, height: ecran.hauteur },
    deviceScaleFactor: ecran.densite,
    isMobile: ecran.mobile,
    hasTouch: ecran.mobile,
    reducedMotion: 'reduce',
  });
  const page = await contexte.newPage();
  if (secours) await page.route('**/*.woff2', (requete) => requete.abort());
  await page.goto(base + chemin, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(150);
  return page;
}

const image = (page, nom, options = {}) => page.screenshot({ path: `${dossier}/${nom}.jpg`, type: 'jpeg', quality: 80, ...options });

async function pageEntiere(page, nom) {
  await page.evaluate(async () => {
    for (const i of document.images) i.loading = 'eager';
    await Promise.all([...document.images].map((i) => i.decode().catch(() => undefined)));
  });
  await page.waitForTimeout(150);
  // À l'échelle de l'écran (un pixel par pixel de la page) : lisible, et quatre fois plus léger.
  await image(page, nom, { fullPage: true, scale: 'css' });
}

(async () => {
  mkdirSync(dossier, { recursive: true });
  const navigateur = await chromium.launch();
  const travaux = [];
  for (const [nom, chemin] of PAGES) {
    for (const ecran of ECRANS) {
      travaux.push(async () => {
        const page = await ouvrir(navigateur, chemin, ecran);
        await image(page, `${nom}-${ecran.nom}`);
        await pageEntiere(page, `${nom}-${ecran.nom}-entiere`);
        const debord = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
        console.log(`${nom} ${ecran.nom} : ${await page.evaluate(() => document.documentElement.scrollHeight)} px de haut, débordement ${debord}`);
        await page.context().close();
      });
      travaux.push(async () => {
        const page = await ouvrir(navigateur, chemin, ecran, true);
        await image(page, `${nom}-${ecran.nom}-secours`);
        await page.context().close();
      });
    }
  }
  for (const ecran of ECRANS) {
    for (const [voiture, nom] of [['da-m-peugeot', 'voiture-208'], ['da-m-autre', 'voiture-autre']]) {
      travaux.push(async () => {
        const page = await ouvrir(navigateur, '/voyants/moteur/', ecran);
        await page.locator(`label[for="${voiture}"]`).click();
        await page.locator('.voiture').scrollIntoViewIfNeeded();
        await page.waitForTimeout(100);
        await page.locator('.voiture').screenshot({ path: `${dossier}/voyant-moteur-${ecran.nom}-${nom}.jpg`, type: 'jpeg', quality: 82 });
        await page.context().close();
      });
    }
    travaux.push(async () => {
      const page = await ouvrir(navigateur, '/voyants/moteur/', ecran);
      const premiere = page.locator('details.sources').first();
      await premiere.evaluate((d) => (d.open = true));
      await premiere.scrollIntoViewIfNeeded();
      await page.waitForTimeout(100);
      await premiere.screenshot({ path: `${dossier}/voyant-moteur-${ecran.nom}-extraits.jpg`, type: 'jpeg', quality: 80, scale: 'css' });
      await page.context().close();
    });
    travaux.push(async () => {
      const page = await ouvrir(navigateur, '/', ecran);
      await page.locator(ecran.mobile ? '.menu > summary' : '.nav summary').first().click();
      await page.waitForTimeout(100);
      await image(page, `menu-${ecran.nom}`);
      await page.context().close();
    });
  }
  // Quatre à la fois : la machine de travail a quatre cœurs.
  await Promise.all([0, 1, 2, 3].map(async (k) => { for (let i = k; i < travaux.length; i += 4) await travaux[i](); }));
  await navigateur.close();
})().catch((erreur) => { console.error(erreur); process.exit(1); });
