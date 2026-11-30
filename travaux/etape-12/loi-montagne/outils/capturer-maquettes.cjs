// Lot loi montagne : captures des maquettes (règle 15), sur la construction réelle servie à <base>.
// node capturer-maquettes.cjs <base> <dossier> <maquette.js> <cas…>   (cas : « etat:variante », ex. « court:B »)
// Pour chaque cas : 375 × 667 et 1366 × 800, police chargée (font-display forcé à block) et police de secours (police du
// site bloquée) ; capture de la zone (du titre de la section au paragraphe qui la suit), et mesures dans mesures.json.
const { chromium } = require('playwright');
const fs = require('node:fs');
const path = require('node:path');
const [base, dossier, fichierMaquette, ...cas] = process.argv.slice(2);
const maquette = fs.readFileSync(fichierMaquette, 'utf8');
const ancre = process.env.ANCRE || 'dans-quels-départements-les-pneus-hiver-ou-les-chaînes-sont-ils-obligatoires-';
const pageEntiere = process.env.PAGE_ENTIERE === '1';
(async () => {
  fs.mkdirSync(dossier, { recursive: true });
  const fichierMesures = path.join(dossier, 'mesures.json');
  const mesures = fs.existsSync(fichierMesures) ? JSON.parse(fs.readFileSync(fichierMesures, 'utf8')) : {};
  const nav = await chromium.launch();
  for (const c of cas) for (const [w, h] of [[375, 667], [1366, 800]]) for (const secours of [false, true]) {
    const [etat, variante] = c.split(':');
    const p = await nav.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
    if (secours) await p.route(/\/polices\//, (r) => r.abort());
    else await p.route(/\/$|\.html$/, async (route) => { const rep = await route.fetch(); await route.fulfill({ response: rep, body: (await rep.text()).replace(/font-display:\s*optional/g, 'font-display:block') }); });
    await p.goto(`${base}/loi-montagne/`, { waitUntil: 'networkidle' });
    await p.evaluate(() => document.fonts.ready);
    await p.evaluate(`window.__ETAT=${JSON.stringify(etat)};window.__VARIANTE=${JSON.stringify(variante)};`);
    await p.evaluate(maquette);
    await p.waitForTimeout(150);
    const m = await p.evaluate((id) => {
      const h2 = document.getElementById(id);
      let fin = h2; while (fin.nextElementSibling && fin.nextElementSibling.tagName !== 'H2') fin = fin.nextElementSibling;
      const haut = h2.getBoundingClientRect().top + scrollY;
      const bas = fin.getBoundingClientRect().bottom + scrollY;
      const t = document.querySelector('[data-departements]') ?? document.querySelector('.tableau-compact[data-element-unique="tableau"]');
      const rangees = [...(t ? t.querySelectorAll('tbody tr') : [])].map((r) => Math.round(r.getBoundingClientRect().height));
      const b26 = document.querySelector('[data-panneau]');
      return { hautSection: Math.round(haut), basSection: Math.round(bas), hauteurSection: Math.round(bas - haut),
        hauteurTableau: t ? Math.round(t.getBoundingClientRect().height) : 0, rangees: rangees.length,
        rangeeMoyenne: rangees.length ? Math.round(rangees.reduce((a, b) => a + b, 0) / rangees.length) : 0,
        hautB26: b26 ? Math.round(b26.getBoundingClientRect().top + scrollY) : null,
        police: document.fonts.check('16px "Inter"') + '/' + [...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family).join(','), debordement: document.documentElement.scrollWidth > innerWidth, hauteurPage: document.documentElement.scrollHeight };
    }, ancre);
    const nom = `${etat}-${variante}-${w}${secours ? '-secours' : ''}`;
    mesures[nom] = m;
    if (pageEntiere) await p.screenshot({ path: path.join(dossier, `page-${nom}.png`), fullPage: true });
    else await p.screenshot({ path: path.join(dossier, `${nom}.png`), fullPage: true, clip: { x: 0, y: Math.max(0, m.hautSection - 24), width: w, height: Math.min(m.hauteurSection + 48, 9000) } });
    await p.close();
  }
  await nav.close();
  fs.writeFileSync(fichierMesures, JSON.stringify(mesures, null, 1) + '\n');
  console.log(JSON.stringify(mesures, null, 1));
})();
