// Lot « politique de confidentialité » (choix V-B du registre, 01/12/2026) : captures de la section « Confidentialité »
// de /mentions-legales/ (règle 15), sur une construction servie à <base>.
// node capturer-section.cjs <base> <dossier> <nom>   (nom : « avant » ou « apres »)
// 375 × 667 et 1366 × 800, police chargée (font-display forcé à block) et police de secours (police du site bloquée) :
// zone changée (de « Quand vous contactez l'éditeur » à « Vos droits », exclu) et section entière (police chargée).
const { chromium } = require('playwright');
const fs = require('node:fs');
const path = require('node:path');
const [base, dossier, nom] = process.argv.slice(2);
(async () => {
  fs.mkdirSync(dossier, { recursive: true });
  const fichierMesures = path.join(dossier, 'mesures.json');
  const mesures = fs.existsSync(fichierMesures) ? JSON.parse(fs.readFileSync(fichierMesures, 'utf8')) : {};
  const nav = await chromium.launch();
  for (const [w, h] of [[375, 667], [1366, 800]]) for (const secours of [false, true]) {
    const p = await nav.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
    if (secours) await p.route(/\/polices\//, (r) => r.abort());
    else await p.route(/\/$|\.html$/, async (route) => { const rep = await route.fetch(); await route.fulfill({ response: rep, body: (await rep.text()).replace(/font-display:\s*optional/g, 'font-display:block') }); });
    await p.goto(`${base}/mentions-legales/`, { waitUntil: 'networkidle' });
    await p.evaluate(() => document.fonts.ready);
    const m = await p.evaluate(() => {
      const y = (e) => Math.round(e.getBoundingClientRect().top + scrollY);
      const debut = document.getElementById('quand-vous-contactez-léditeur');
      const fin = document.getElementById('vos-droits');
      const section = document.getElementById('confidentialite');
      let dernier = section; while (dernier.nextElementSibling) dernier = dernier.nextElementSibling;
      return { hautZone: y(debut), basZone: y(fin), hautSection: y(section),
        basSection: Math.round(dernier.getBoundingClientRect().bottom + scrollY),
        police: [...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family).join(',') || 'secours',
        debordement: document.documentElement.scrollWidth > innerWidth, hauteurPage: document.documentElement.scrollHeight };
    });
    const cle = `${nom}-${w}${secours ? '-secours' : ''}`;
    mesures[cle] = m;
    await p.screenshot({ path: path.join(dossier, `${cle}.png`), fullPage: true, clip: { x: 0, y: m.hautZone - 16, width: w, height: m.basZone - m.hautZone + 8 } });
    if (!secours) await p.screenshot({ path: path.join(dossier, `section-${cle}.png`), fullPage: true, clip: { x: 0, y: m.hautSection - 16, width: w, height: m.basSection - m.hautSection + 32 } });
    await p.close();
  }
  await nav.close();
  fs.writeFileSync(fichierMesures, JSON.stringify(mesures, null, 1) + '\n');
  console.log(JSON.stringify(mesures, null, 1));
})();
