// Lot loi montagne (audit n° 2, P3b) : maquette du panneau B26 dessiné pour le site, injectée dans /loi-montagne/
// construite (règle 15). Variables posées avant ce script :
//   window.__B26_SVG : le dessin (travaux/etape-12/loi-montagne/dessins/panneau-b26.svg) ;
//   window.__B26_FOND = 'sombre' (carte de l'illustration, variante compacte) | 'clair' (carte blanche du corps).
(() => {
  const fond = window.__B26_FOND || 'sombre';
  const svg = window.__B26_SVG.replace('<svg ', '<svg role="img" aria-label="Panneau B26 : disque bleu, une roue équipée de chaînes à neige dessinée en blanc" focusable="false" ');
  const figure = `<figure class="panneau-texte panneau-texte-${fond}" data-panneau="b26">${svg}<figcaption><strong>Panneau B26</strong> : chaînes à neige obligatoires sur au moins deux roues motrices, sur route enneigée. <span class="credit">Dessin decodauto d’après le modèle officiel.</span></figcaption></figure>`;
  const p = [...document.querySelectorAll('[data-corps] p')].find((e) => /\(B26\)/.test(e.textContent));
  p.insertAdjacentHTML('afterend', figure);
  const css = document.createElement('style');
  css.textContent = `
.panneau-texte{display:flex;align-items:center;gap:.9rem;margin:.9rem 0;padding:.75rem .9rem;max-width:34rem}
.panneau-texte svg{flex:0 0 auto;width:5.5rem;height:5.5rem}
.panneau-texte figcaption{font-size:.875rem;line-height:1.45;margin:0}
.panneau-texte .credit{display:block;margin-top:.2rem}
:root .panneau-texte-sombre{background:var(--panneau);border-radius:20px;color:var(--nuit-doux)}
:root .panneau-texte-sombre strong{color:var(--nuit-texte)}
:root .panneau-texte-sombre .credit{color:var(--nuit-texte);font-weight:600}
:root .panneau-texte-clair{background:var(--surface);border:1px solid var(--bord);border-radius:16px;box-shadow:0 1px 3px rgba(18,24,32,.08);color:var(--texte)}
:root .panneau-texte-clair .credit{color:var(--texte-doux);font-weight:600}
@media (min-width:64rem){.panneau-texte svg{width:6.5rem;height:6.5rem}}`;
  document.head.append(css);
})();
