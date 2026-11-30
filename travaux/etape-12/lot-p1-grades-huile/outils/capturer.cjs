// Lot N3 (demande de changement n° 47) : captures de la page « Réutiliser et citer », de la clause des mentions légales et
// du pied de page, avant et après, à 320 × 640, 375 × 667 et 1366 × 800, police chargée (font-display forcé à block) et
// police de secours (polices bloquées). Mesures : largeur de page (débordement), hauteur du pied, cibles du pied, titres.
// node capturer-n3.cjs <base> <dossier> <étiquette> <sortie.json> <mode: page|pied> [chemins…]
const { chromium } = require('playwright');
const fs = require('node:fs');
const [base, dossier, etiquette, sortie, mode, ...chemins] = process.argv.slice(2);
(async () => {
  const nav = await chromium.launch(); const res = [];
  for (const chemin of chemins) for (const [w, h] of [[320, 640], [375, 667], [1366, 800]]) for (const secours of [false, true]) {
    if (mode === 'page' && w === 320) continue;
    const p = await nav.newPage({ viewport: { width: w, height: h } });
    if (secours) await p.route(/\/polices\//, (r) => r.abort());
    else await p.route(/\/$|\.html$/, async (route) => { const rep = await route.fetch(); await route.fulfill({ response: rep, body: (await rep.text()).replace(/font-display:\s*optional/g, 'font-display:block') }); });
    await p.goto(base + chemin, { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready);
    const m = await p.evaluate(() => {
      const pied = document.querySelector('footer.pied');
      const liens = [...pied.querySelectorAll('[data-pied-nav] a')].map((a) => { const r = a.getBoundingClientRect(); return `${a.textContent} ${Math.round(r.width)}×${Math.round(r.height)}`; });
      const police = [...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family);
      return { largeurPage: document.documentElement.scrollWidth, hauteurPage: document.documentElement.scrollHeight, hauteurPied: Math.round(pied.getBoundingClientRect().height),
        liensPied: liens, titres: [...document.querySelectorAll('main h1, main h2')].map((t) => t.textContent.trim()), policesChargees: police,
        sommaire: document.querySelectorAll('nav.sommaire, [class*="sommaire"]').length > 0 };
    });
    const nom = `${etiquette}-${mode}-${chemin.replace(/\//g, '-').replace(/^-|-$/g, '') || 'accueil'}-${w}${secours ? '-secours' : ''}.png`;
    if (mode === 'pied') { const b = await (await p.$('footer.pied')).boundingBox(); await p.screenshot({ path: `${dossier}/${nom}`, fullPage: true, clip: { x: 0, y: b.y, width: w, height: b.height } }); }
    else { await p.screenshot({ path: `${dossier}/${nom.replace('.png', '-ecran1.png')}` }); await p.screenshot({ path: `${dossier}/${nom}`, fullPage: true }); }
    res.push({ chemin, w, police: secours ? 'secours' : 'chargée', ...m }); await p.close();
  }
  await nav.close(); fs.writeFileSync(sortie, JSON.stringify(res, null, 1) + '\n');
  for (const r of res) console.log(r.chemin, r.w, r.police, '| page', r.largeurPage, '×', r.hauteurPage, '| pied', r.hauteurPied, '|', r.liensPied.join(' / '), '| polices', r.policesChargees.join(','));
})();
