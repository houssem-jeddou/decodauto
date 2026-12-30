// Recette de l'étape 9, navigation au clavier : Tab sur toute la page, contour de focus réellement visible (comparaison de
// deux captures, avec et sans le focus), ordre de lecture, élément jamais caché, boutons des voitures aux flèches, parties
// dépliables à Entrée. Usage : node recette-clavier.cjs <port> <dossier de sortie> <adresse>...
const { chromium } = require('playwright');
const { mkdirSync, writeFileSync } = require('node:fs');
const [port, out, ...adresses] = process.argv.slice(2);
mkdirSync(out, { recursive: true });

const DIFFERENCE = `async ([a, b]) => {
  const lire = async (d) => { const i = await createImageBitmap(await (await fetch('data:image/png;base64,' + d)).blob()); const c = new OffscreenCanvas(i.width, i.height); const x = c.getContext('2d'); x.drawImage(i, 0, 0); return x.getImageData(0, 0, i.width, i.height); };
  const [p, q] = [await lire(a), await lire(b)];
  let n = 0, x0 = 1e9, y0 = 1e9, x1 = -1, y1 = -1, max = 0;
  for (let i = 0; i < p.data.length; i += 4) {
    const d = Math.abs(p.data[i] - q.data[i]) + Math.abs(p.data[i + 1] - q.data[i + 1]) + Math.abs(p.data[i + 2] - q.data[i + 2]);
    if (d > 90) { n++; const k = i / 4, x = k % p.width, y = (k - x) / p.width; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); max = Math.max(max, d); }
  }
  return { n, zone: n ? [x0, y0, x1, y1] : null, max };
}`;

(async () => {
  const nav = await chromium.launch();
  const outil = await (await nav.newContext()).newPage();
  await outil.goto('about:blank');
  const resultat = {};
  for (const [forme, vue] of [['ordinateur', { width: 1366, height: 800 }], ['telephone', { width: 375, height: 667 }]]) {
    for (const adresse of adresses) {
      const ctx = await nav.newContext({ viewport: vue, reducedMotion: 'reduce', deviceScaleFactor: 1 });
      const page = await ctx.newPage();
      await page.goto(`http://127.0.0.1:${port}${adresse}`, { waitUntil: 'networkidle' });
      await page.evaluate(() => document.fonts.ready);
      const vus = [];
      const clesVues = new Set();
      for (let i = 0; i < 260; i++) {
        await page.keyboard.press('Tab');
        const info = await page.evaluate(() => {
          const e = document.activeElement;
          if (!e || e === document.body || e === document.documentElement) return null;
          e.dataset.rang ??= String((window.__rang = (window.__rang ?? 0) + 1));
          const cible = e.matches('input') ? (e.labels?.[0] ?? e) : e;
          const r = cible.getBoundingClientRect();
          return { rang: e.dataset.rang, tag: e.tagName + (e.type ? ':' + e.type : ''), nom: (e.getAttribute('aria-label') ?? cible.textContent ?? '').trim().replace(/\s+/g, ' ').slice(0, 60), haut: r.top + scrollY, x: r.left, larg: r.width, h: r.height, dansVue: r.bottom > 0 && r.top < innerHeight };
        });
        if (!info) { if (vus.length) break; continue; }
        if (clesVues.has(info.rang)) break;
        clesVues.add(info.rang);
        const avec = (await page.screenshot()).toString('base64');
        await page.evaluate(() => { window.__actif = document.activeElement; window.__y = scrollY; document.activeElement.blur(); });
        const sans = (await page.screenshot()).toString('base64');
        const d = await outil.evaluate(`(${DIFFERENCE})(${JSON.stringify([avec, sans])})`);
        await page.evaluate(() => { window.__actif.focus({ preventScroll: true, focusVisible: true }); });
        vus.push({ ...info, pixels: d.n, zone: d.zone, contraste: d.max });
      }
      const sansContour = vus.filter((v) => v.pixels < 40);
      const horsVue = vus.filter((v) => !v.dansVue);
      let retours = 0;
      for (let i = 1; i < vus.length; i++) if (vus[i].haut < vus[i - 1].haut - 60) retours++;
      resultat[`${forme} ${adresse}`] = { elements: vus.length, sansContour, horsVue, retours, liste: vus };
      console.log(`${forme} ${adresse} : ${vus.length} éléments, ${sansContour.length} sans contour visible, ${horsVue.length} hors de l'écran, ${retours} retour(s) en arrière`);
      for (const v of [...sansContour, ...horsVue]) console.log('   ', v.tag, '|', v.nom, '|', v.pixels, v.zone);
      await ctx.close();
    }
  }
  writeFileSync(`${out}/clavier.json`, JSON.stringify(resultat, null, 1));

  // Boutons des voitures : flèches du clavier ; parties dépliables : Entrée.
  const ctx = await nav.newContext({ viewport: { width: 375, height: 667 }, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  await page.goto(`http://127.0.0.1:${port}${adresses[0]}`, { waitUntil: 'networkidle' });
  const radios = page.locator('input[type=radio]');
  console.log('boutons radio :', await radios.count());
  if (await radios.count() > 0) await radios.first().focus(); // une page de panne ou de code n'a pas de choix de voiture
  const visibles = [];
  for (let i = 0; i < await radios.count(); i++) {
    visibles.push(await page.evaluate(() => [...document.querySelectorAll('main h3')].filter((h) => h.offsetParent !== null && h.getClientRects().length).map((h) => h.textContent.trim().replace(/\s+/g, ' ')).slice(0, 3).join(' / ') + ' ← ' + (document.activeElement.labels?.[0]?.textContent.trim().replace(/\s+/g, ' ') ?? '?') + (document.activeElement.checked ? ' (coché)' : '')));
    await page.keyboard.press('ArrowRight');
  }
  for (const v of visibles) console.log('   ', v);
  const resumes = page.locator('main summary');
  for (let i = 0; i < await resumes.count(); i++) {
    await resumes.nth(i).focus();
    const avant = await resumes.nth(i).evaluate((e) => e.parentElement.open);
    await page.keyboard.press('Enter');
    const apres = await resumes.nth(i).evaluate((e) => e.parentElement.open);
    console.log('    partie dépliable', (await resumes.nth(i).textContent()).trim().replace(/\s+/g, ' ').slice(0, 60), avant, '→', apres);
  }
  await nav.close();
})();
