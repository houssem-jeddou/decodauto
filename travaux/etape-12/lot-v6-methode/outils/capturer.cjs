// Captures de la partie « Plusieurs marques pour les voyants » de la section « Méthode » (page « à propos ») pour le
// petit lot V6 : 375 × 667 et 1366 × 800, police chargée (font-display forcé à block) et police de secours (polices
// bloquées). Mesures : largeur de page (débordement), taille de la partie, polices chargées, phrase affichée.
// node capturer.cjs <base> <dossier> <sortie.json>
const { chromium } = require('playwright');
const fs = require('node:fs');
const [base, dossier, sortie] = process.argv.slice(2);
(async () => {
  const nav = await chromium.launch(); const res = [];
  for (const [w, h] of [[375, 667], [1366, 800]]) for (const secours of [false, true]) {
    const p = await nav.newPage({ viewport: { width: w, height: h } });
    if (secours) await p.route(/\/polices\//, (r) => r.abort());
    else await p.route(/\/$|\.html$/, async (route) => { const rep = await route.fetch(); await route.fulfill({ response: rep, body: (await rep.text()).replace(/font-display:\s*optional/g, 'font-display:block') }); });
    await p.goto(`${base}/a-propos/`, { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready);
    // Partie à plat dans la section (h3 puis ses deux paragraphes) : capture du h3 au bas du second paragraphe, avec 16 px de marge.
    const m = await p.evaluate(() => {
      const h = [...document.querySelectorAll('#methode h3')].find((e) => e.textContent.trim() === 'Plusieurs marques pour les voyants');
      const p1 = h.nextElementSibling; const p2 = p1.nextElementSibling;
      const haut = h.getBoundingClientRect().top + window.scrollY; const bas = p2.getBoundingClientRect().bottom + window.scrollY;
      const sec = document.querySelector('#methode').getBoundingClientRect();
      return { largeurPage: document.documentElement.scrollWidth, clip: { x: Math.max(0, sec.left - 16), y: haut - 16, width: Math.min(document.documentElement.clientWidth, sec.width + 32), height: bas - haut + 32 },
        partie: `${Math.round(sec.width)}×${Math.round(bas - haut)}`, phrase: (p1.textContent.match(/Notices citées aujourd’hui[^.]*\./) ?? [''])[0],
        policesChargees: [...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family) };
    });
    await p.screenshot({ path: `${dossier}/methode-marques-${w}${secours ? '-secours' : ''}.png`, fullPage: true, clip: m.clip });
    delete m.clip;
    res.push({ w, police: secours ? 'secours' : 'chargée', ...m }); await p.close();
  }
  await nav.close(); fs.writeFileSync(sortie, JSON.stringify(res, null, 1) + '\n');
  for (const r of res) console.log(r.w, r.police, '| page', r.largeurPage, '| partie', r.partie, '| polices', r.policesChargees.join(','), '|', r.phrase);
})();
