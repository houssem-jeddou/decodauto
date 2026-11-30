// Lot loi montagne (audit n° 2, P3) : maquette du tableau des départements, injectée dans la page construite
// /loi-montagne/ (règle 15 : dessin avant le code). Variables posées avant ce script :
//   window.__ETAT = 'court' (lignes déjà lues, données de la maquette, non validées) | 'long' (48 lignes simulées) | 'vide'
//   window.__VARIANTE = 'A' (tableau du texte : une carte par département sur téléphone) | 'B' (une seule carte, une rangée
//   par département, libellés sur la même ligne que la valeur : variante compacte, sur le modèle des cas par marque)
(() => {
  const etat = window.__ETAT || 'court';
  const variante = window.__VARIANTE || 'B';
  const SR = 'https://www.securite-routiere.gouv.fr/equipements-hivernaux-departements-et-communes';
  // 48 départements de la page de la Sécurité routière (relevé du 03/11/2026), par numéro.
  const TOUS = [['01', 'Ain'], ['03', 'Allier'], ['04', 'Alpes-de-Haute-Provence'], ['05', 'Hautes-Alpes'], ['06', 'Alpes-Maritimes'],
    ['07', 'Ardèche'], ['09', 'Ariège'], ['11', 'Aude'], ['12', 'Aveyron'], ['15', 'Cantal'], ['19', 'Corrèze'], ['2A', 'Corse-du-Sud'],
    ['2B', 'Haute-Corse'], ['21', 'Côte-d’Or'], ['23', 'Creuse'], ['25', 'Doubs'], ['26', 'Drôme'], ['30', 'Gard'], ['31', 'Haute-Garonne'],
    ['34', 'Hérault'], ['38', 'Isère'], ['39', 'Jura'], ['42', 'Loire'], ['43', 'Haute-Loire'], ['46', 'Lot'], ['48', 'Lozère'],
    ['54', 'Meurthe-et-Moselle'], ['57', 'Moselle'], ['58', 'Nièvre'], ['63', 'Puy-de-Dôme'], ['64', 'Pyrénées-Atlantiques'],
    ['65', 'Hautes-Pyrénées'], ['66', 'Pyrénées-Orientales'], ['67', 'Bas-Rhin'], ['68', 'Haut-Rhin'], ['69', 'Rhône'], ['70', 'Haute-Saône'],
    ['71', 'Saône-et-Loire'], ['73', 'Savoie'], ['74', 'Haute-Savoie'], ['81', 'Tarn'], ['82', 'Tarn-et-Garonne'], ['83', 'Var'],
    ['84', 'Vaucluse'], ['87', 'Haute-Vienne'], ['88', 'Vosges'], ['89', 'Yonne'], ['90', 'Territoire de Belfort']];
  // Lignes de la maquette : relevé des 10 et 11/11/2026 (branche etape-8/departements-loi-montagne), NON VALIDÉES ; seule
  // la Lozère a son arrêté lu en entier. Elles servent au dessin, jamais à la publication.
  const LUES = {
    '01': ['Communes listées', 'Arrêté du 05/07/2021, modifié le 20/09/2021', 'ain.gouv.fr'],
    '06': ['Communes listées', 'Arrêté du 04/10/2021, modifié le 10/10/2022', 'alpes-maritimes.gouv.fr'],
    '07': ['169 communes listées', 'Arrêté du 01/10/2021', 'ardeche.gouv.fr'],
    '38': ['Communes listées', 'Arrêté du 12/01/2026', 'isere.gouv.fr'],
    '48': ['Tout le département', 'Arrêté du 15/10/2021', 'lozere.gouv.fr'],
  };
  const PERIMETRES = ['Tout le département', 'Communes listées', 'Aucune commune'];
  const lignes = etat === 'vide' ? [] : TOUS.filter(([n]) => etat === 'long' || LUES[n]).map(([n, nom], i) => {
    const v = LUES[n] ?? [PERIMETRES[i % 3], 'Arrêté du JJ/MM/AAAA (exemple)', `${nom.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’ ]/g, '-')}.gouv.fr`];
    return [`${nom} (${n})`, ...v];
  });
  const restants = TOUS.filter(([n]) => !lignes.some((l) => l[0].endsWith(`(${n})`))).map(([, nom]) => nom);
  const titre = 'Dans quels départements les pneus hiver ou les chaînes sont-ils obligatoires ?';
  const ancre = 'dans-quels-départements-les-pneus-hiver-ou-les-chaînes-sont-ils-obligatoires-';
  const entetes = ['Département', 'Obligation', 'Arrêté en vigueur', 'Préfecture'];
  const rangee = (l) => `<tr role="row"><th scope="row" role="rowheader">${l[0]}</th>${l.slice(1).map((c, i) => `<td role="cell" data-libelle="${entetes[i + 1]}">${i === 2 ? `<a href="https://www.${c}/">${c}</a>` : c}</td>`).join('')}</tr>`;
  const tableau = lignes.length === 0 ? '' :
    `<div class="tableau tableau-corps tableau-cartes${variante === 'B' ? ' tableau-departements' : ''}" data-departements data-element-unique="tableau" role="region" aria-label="${titre}" tabindex="0"><table role="table"><thead role="rowgroup"><tr role="row">${entetes.map((e) => `<th scope="col" role="columnheader">${e}</th>`).join('')}</tr></thead><tbody role="rowgroup">${lignes.map(rangee).join('')}</tbody></table></div>`;
  const nb = lignes.length;
  const date = '<p>Arrêtés lus le 30/11/2026 sur les sites des préfectures' + (nb ? ` : ${nb} département${nb > 1 ? 's' : ''} sur 48.` : ' : relevé commencé, aucun département terminé.') + ' Un arrêté peut changer : la page de la préfecture fait foi.</p>';
  const enCours = restants.length === 0 ? '' :
    `<p class="liste-en-cours" data-liste-en-cours><strong>Liste en cours</strong> : ${restants.length === 48 ? 'les 48 départements' : `${restants.length} départements`} ${restants.length === 48 ? 'sont' : 'restent'} à relire ici (${restants.join(', ')}). Pour ${restants.length === 48 ? 'eux' : 'ceux-là'}, voyez <a href="${SR}">les arrêtés des préfets publiés par la Sécurité routière</a>, ou le panneau à l’entrée de la zone.</p>`;
  const section = `<h2 id="${ancre}">${titre}</h2>
<p>La Sécurité routière liste 48 départements de montagne où le préfet a pris un arrêté. Selon l’arrêté, l’obligation vaut dans tout le département, dans les communes qu’il liste, ou dans aucune commune.</p>
${date}${tableau}${enCours}`;
  const corps = document.querySelector('[data-corps]');
  const suivant = document.getElementById('quel-équipement-pour-la-loi-montagne-');
  // Le dernier paragraphe de la première section (liens de la Sécurité routière) passe dans la nouvelle section (« Liste en cours »).
  const p4 = suivant.previousElementSibling;
  if (p4 && p4.tagName === 'P' && p4.querySelector('a[href*="securite-routiere"]')) p4.remove();
  suivant.insertAdjacentHTML('beforebegin', section);
  // Le tableau des équipements reste un tableau du texte (l'élément unique passe au tableau des départements).
  const eq = corps.querySelector('[data-element-unique="tableau"]:not([data-departements])');
  if (eq && lignes.length) { eq.removeAttribute('data-element-unique'); eq.classList.remove('tableau-corps'); }
  // Sommaire : une pastille de plus, après la première section.
  const lis = document.querySelectorAll('[data-sommaire] li');
  if (lis[1]) lis[1].insertAdjacentHTML('afterend', `<li><a href="#${ancre}"><span>${titre}</span></a></li>`);
  if (variante === 'B') {
    const css = document.createElement('style');
    css.textContent = `
@media (max-width:40rem){
  :root .tableau-departements table{background:var(--surface);border:1px solid var(--bord);border-radius:12px}
  :root .tableau-departements tr{margin:0;padding:.6rem .85rem;border:0;border-radius:0;background:transparent}
  :root .tableau-departements tr+tr{border-top:1px solid var(--bord)}
  :root .tableau-departements th+td,:root .tableau-departements td+td{border-top:0}
  :root .tableau-departements td{padding:.05rem 0}
  :root .tableau-departements td::before{display:inline;content:attr(data-libelle) " : ";font-size:.8125rem}
  :root .tableau-departements tbody th{font-size:1rem;padding-bottom:.15rem}
}
:root .tableau-departements td:last-child a{white-space:nowrap}
.liste-en-cours{font-size:.9375rem}`;
    document.head.append(css);
  }
})();
